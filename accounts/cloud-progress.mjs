import {SDK_ROOT} from './firebase-config.mjs';
import {accountKey,clearAccountSession} from './storage.mjs';
import {PROGRESS_KEYS,normalize,mergeProgress,mergeImport,importPayload,fingerprint,ProgressConflict} from './progress-model.mjs';
const deletionError=()=>Object.assign(Error('Account deletion pending'),{code:'medfolio/deletion-pending'});
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const timeout=(p,ms)=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Cloud connection timed out')),ms);p.then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)})});
export async function connectProgress(connection) {
 const sdk=await import(SDK_ROOT+'firebase-firestore.js');
 const db=sdk.getFirestore(connection.app); // memory cache only; never enable persistent Firestore disk cache
 return {sdk,db};
}
export function createCloudStorage({uid,sessionStorage,remote,getCurrentUid,statusChange=()=>{}}){
 const view=new Map(),pending=new Map();
 const pendingKey=accountKey(uid,'pending');
 let status=remote?'Loading account progress…':'Progress is saved only in this tab until cloud sync is available.',timer=null,inFlight=null,closed=false,conflict=null,choice=null,deletionPending=false,deletionComplete=false;
 const tell=x=>{if(!closed&&getCurrentUid()===uid){status=x;statusChange(x)}};
 function ensure(){if(closed||getCurrentUid()!==uid)throw Error('Account changed; progress is not accessible')}
 function editable(){ensure();if(deletionPending)throw deletionError()}
 function markDeletion(){
  deletionPending=true;clearTimeout(timer);view.clear();pending.clear();conflict=null;choice=null;
  try{clearAccountSession(sessionStorage,uid)}catch{}
  tell('Account deletion pending — open Account to finish deleting your account. Study data will not be synced.');
 }
 function readCache(key){try{const s=sessionStorage.getItem(accountKey(uid,key));return s?normalize(key,s):null}catch{return null}}
 function retain(){
  // A late network response must not restore private cache after an account switch.
  if(closed||deletionPending||getCurrentUid()!==uid)return false;
  try{
   sessionStorage.setItem(pendingKey,JSON.stringify([...pending]));
   for(const [k,v] of view)sessionStorage.setItem(accountKey(uid,k),JSON.stringify(v));
   return true;
  }catch{tell('Browser storage is unavailable. Keep this tab open until progress is synced.');return false}
 }
 try{
  for(const [key,p] of JSON.parse(sessionStorage.getItem(pendingKey)||'[]')){
   if(PROGRESS_KEYS.includes(key)&&p?.local)pending.set(key,{base:normalize(key,p.base||{}),local:normalize(key,p.local)});
  }
 }catch{}
 for(const key of PROGRESS_KEYS){const cached=readCache(key);if(cached)view.set(key,cached)}
 // A pending snapshot is newer than an ordinary cache and must survive offline reload.
 for(const [key,p] of pending)view.set(key,p.local);
 async function load(){
  ensure();
  if(!remote||deletionPending)return;
  try{
   const items=await timeout(remote.load(),5500);editable();
   for(const key of PROGRESS_KEYS){
    if(pending.has(key)){view.set(key,pending.get(key).local);continue}
    if(items.has(key))view.set(key,normalize(key,items.get(key)));
    // A cache is not evidence of an unsynced edit. Only explicit pending
    // drafts can be uploaded; a missing server record must not be resurrected.
    else {view.delete(key);try{sessionStorage.removeItem(accountKey(uid,key))}catch{}}
   }
   tell(pending.size?'Saving progress…':'Progress synced');
  }catch(e){if(e?.code==='medfolio/deletion-pending')markDeletion();else tell('Cloud unavailable — showing cached progress only. Reconnect and retry.')}
  retain();if(pending.size)schedule();
 }
 function schedule(){if(closed||deletionPending||conflict||!remote)return;clearTimeout(timer);timer=setTimeout(()=>{flush().catch(()=>{})},650)}
 async function flush(){
  editable();if(inFlight)return inFlight;
  if(conflict&&!choice)throw new ProgressConflict(conflict);
  clearTimeout(timer);
  if(!pending.size)return;
  if(!remote)throw Error('Cloud sync unavailable');
  inFlight=(async()=>{
   try{
    for(const [key,p] of [...pending]){
     editable();tell('Saving progress…');
     const selection=choice;choice=null;
     const saved=await remote.save(key,p.base,p.local,selection);
     editable();const newest=pending.get(key);
     if(newest===p){pending.delete(key);if(selection==='cloud')view.set(key,saved)}
     else if(newest){pending.set(key,{base:p.local,local:newest.local})}
     conflict=null;retain();
    }
    tell(pending.size?'Progress queued':'Progress synced');
    if(pending.size)schedule();
   }catch(e){
    if(e?.code==='medfolio/deletion-pending')markDeletion();
    else if(e instanceof ProgressConflict){conflict=e.field;tell('Another device changed this session. Open Account to resolve the conflict.')}
    else tell('Progress not yet synced — reconnect and retry.');retain();throw e;
   }finally{inFlight=null}
  })();
  return inFlight;
 }
 async function flushAll(){
  clearTimeout(timer);
  while(pending.size){await flush();if(conflict)throw new ProgressConflict(conflict)}
 }
 async function resolve(selection){
  if(!['local','cloud'].includes(selection)||!conflict)return;
  choice=selection;conflict=null;await flushAll();
 }
 function setItem(key,raw){
  editable();const next=normalize(key,raw),prior=view.get(key)||normalize(key,{});
  if(equal(prior,next))return;
  view.set(key,next);const old=pending.get(key);
  pending.set(key,{base:old?.base||prior,local:next});
  if(retain())tell(!remote?'Cloud sync unavailable — progress is saved in this tab until you reconnect and verify your email.':conflict?'Session conflict — resolve from Account':'Changes waiting to sync');
  schedule();
 }
 function getItem(key){ensure();if(!PROGRESS_KEYS.includes(key))throw Error('Unknown course');return view.has(key)?JSON.stringify(view.get(key)):null}
 async function migrate(payload){
  editable();await flushAll();
  const data=importPayload(payload);const id=await fingerprint(data);
  let result;
  try{result=await remote.import(data,id)}catch(e){if(e?.code==='medfolio/deletion-pending')markDeletion();throw e}
  editable();
  // Source remains intact. Reload only after committed transaction.
  return result;
 }
 async function deleteAll(){
  if(deletionComplete&&getCurrentUid()===uid)return;
  ensure();if(!remote)throw Error('Cloud sync unavailable');
  // Deletion is an explicit irreversible request. Do not flush pending
  // study changes before wiping; block new local writes immediately.
  markDeletion();await remote.deleteAll();ensure();
  // Purge previously cached snapshots before deleting Firebase Auth. If the
  // Auth deletion needs retrying, refreshing must not recreate deleted data.
  tell('Cloud progress deleted');deletionComplete=true;close();
 }
 function close(){closed=true;clearTimeout(timer);view.clear();pending.clear();try{clearAccountSession(sessionStorage,uid)}catch{}}
 return {load,getItem,setItem,close,flushAll,resolve,migrate,deleteAll,
  status:()=>status,hasPending:()=>pending.size>0,hasConflict:()=>!!conflict,isDeletionPending:()=>deletionPending,retry:()=>pending.size?flushAll():load()};
}
export function firestoreRemote({sdk,db},uid,stillOwner) {
 const progress=sdk.collection(db,'users',uid,'progress'),imports=sdk.collection(db,'users',uid,'imports');
 const deletion=sdk.doc(sdk.collection(db,'users',uid,'account'),'deletion');
 const check=()=>{if(!stillOwner())throw Error('Account changed')};
 const checkLock=s=>{if(s.exists())throw deletionError()};
 const ref=k=>sdk.doc(progress,k);
 const decode=(key,snapshot)=>snapshot.exists()?normalize(key,snapshot.data().data):normalize(key,{});
 const revision=snapshot=>snapshot.exists()?(snapshot.data()?.revision??1):0;
 // Firestore normally retries transaction contention. A strict revision
 // rule can instead surface PERMISSION_DENIED if the server observes a
 // competing commit first. Retry only after a fresh, authorised read proves
 // a revision actually changed; never retry an unchanged permission denial.
 async function transact(work){
  for(let attempt=0;attempt<3;attempt++){
   const reads=new Map();
   try{return await sdk.runTransaction(db,async tx=>{
    reads.clear();
    const get=async ref=>{const snapshot=await tx.get(ref);reads.set(ref,revision(snapshot));return snapshot};
    return work(tx,get);
   })}catch(e){
    if(e?.code!=='permission-denied'||attempt===2||!reads.size)throw e;
    check();
    const changed=await Promise.all([...reads].map(async([ref,before])=>revision(await sdk.getDocFromServer(ref))!==before));
    check();if(!changed.some(Boolean))throw e;
   }
  }
 }
 function write(tx,key,snapshot,state){tx.set(ref(key),{v:1,data:JSON.stringify(normalize(key,state)),revision:snapshot.exists()?snapshot.data().revision+1:1,updatedAt:sdk.serverTimestamp()})}
 return {
  async load(){
   check();const [lock,s]=await Promise.all([sdk.getDocFromServer(deletion),sdk.getDocsFromServer(progress)]);check();checkLock(lock);
   return new Map(s.docs.filter(d=>PROGRESS_KEYS.includes(d.id)).map(d=>[d.id,d.data().data]));
  },
  async save(key,base,local,choice){
   check();return transact(async(tx,get)=>{
    check();const lock=await get(deletion);checkLock(lock);const s=await get(ref(key));check();
    const merged=mergeProgress(base,local,decode(key,s),choice);write(tx,key,s,merged);return merged;
   });
  },
  async import(data,id){
   check();return transact(async(tx,get)=>{
    check();const lock=await get(deletion);checkLock(lock);const marker=sdk.doc(imports,id),seen=await get(marker);
    if(seen.exists())return {duplicate:true,conflicts:[]};
    const keys=Object.keys(data),snapshots=await Promise.all(keys.map(k=>get(ref(k))));check();
    const conflicts=[];
    keys.forEach((key,i)=>{
     const s=snapshots[i],result=s.exists()?mergeImport(decode(key,s),data[key]):{state:data[key],conflicts:[]};
     result.conflicts.forEach(f=>conflicts.push(key+' / '+f));write(tx,key,s,result.state);
    });
    tx.set(marker,{v:1,createdAt:sdk.serverTimestamp()});return {duplicate:false,conflicts};
   })
  },
  async deleteAll(){
   check();
   // Set a persistent server-side lock first. Transactions started by
   // another device cannot create/update progress once this commits.
   await transact(async(tx,get)=>{
    check();const lock=await get(deletion);check();if(!lock.exists())tx.set(deletion,{v:1,requestedAt:sdk.serverTimestamp()});
   });
   check();const markers=await sdk.getDocsFromServer(imports);check();
   const refs=[...PROGRESS_KEYS.map(ref),...markers.docs.map(d=>d.ref)];
   for(let i=0;i<refs.length;i+=400){const batch=sdk.writeBatch(db);refs.slice(i,i+400).forEach(r=>batch.delete(r));await batch.commit();check()}
  }
 };
}
