import test from 'node:test';
import assert from 'node:assert/strict';
import {createCloudStorage,firestoreRemote} from '../accounts/cloud-progress.mjs';
import {accountKey} from '../accounts/storage.mjs';
import {normalize,mergeProgress,PROGRESS_KEYS,importPayload,fingerprint} from '../accounts/progress-model.mjs';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const key='mf:medi4303:v1';
class MemoryStorage{m=new Map();get length(){return this.m.size}key(i){return [...this.m.keys()][i]}getItem(k){return this.m.get(k)??null}setItem(k,v){this.m.set(k,String(v))}removeItem(k){this.m.delete(k)}}
const deferred=()=>{let resolve,reject;const promise=new Promise((r,j)=>{resolve=r;reject=j});return{promise,resolve,reject}};
const normalized=x=>normalize(key,x);
test('offline reload displays the newest queued snapshot, even with a stale ordinary cache',async()=>{
 const sessionStorage=new MemoryStorage();
 const base=normalized({saved:['before']}),local=normalized({saved:['before','new']});
 sessionStorage.setItem(accountKey('A',key),JSON.stringify(base));
 sessionStorage.setItem(accountKey('A','pending'),JSON.stringify([[key,{base,local}]]));
 const remote={load:async()=>{throw Error('offline')},save:async()=>{throw Error('offline')}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await a.load();assert.deepEqual(JSON.parse(a.getItem(key)).saved,['before','new']);
 assert.equal(a.hasPending(),true);a.close();
});
test('late network completion after sign-out cannot restore private session cache',async()=>{
 const sessionStorage=new MemoryStorage(),save=deferred();let current='A';
 const remote={load:async()=>new Map(),save:()=>save.promise};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=>current});
 await a.load();a.setItem(key,JSON.stringify({saved:['private']}));
 const flushing=a.flushAll();
 current='B';a.close();
 save.resolve(normalized({saved:['private']}));
 await assert.rejects(flushing,/Account changed/);
 assert.equal(sessionStorage.length,0);
});
test('account data deletion clears persistent session cache and disables stale writes',async()=>{
 const sessionStorage=new MemoryStorage(),items=new Map([[key,normalized({saved:['private']})]]);
 const remote={load:async()=>new Map(items),deleteAll:async()=>{items.clear()}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await a.load();assert.equal(sessionStorage.length,2);
 await a.deleteAll();
 assert.equal(items.size,0);assert.equal(sessionStorage.length,0);
 assert.throws(()=>a.setItem(key,JSON.stringify({saved:['private']})));
 const refreshed=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await refreshed.load();assert.equal(refreshed.getItem(key),null);assert.equal(refreshed.hasPending(),false);refreshed.close();
});
test('new changes during an in-flight save are retained and synced after that save',async()=>{
 const sessionStorage=new MemoryStorage(),first=deferred(),items=new Map();let writes=0;
 const remote={load:async()=>new Map(items),save:async(k,b,l,c)=>{if(++writes===1)await first.promise;const value=mergeProgress(b,l,items.get(k)||normalized({}),c);items.set(k,value);return value}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await a.load();
 a.setItem(key,JSON.stringify({saved:['first']}));
 const flush=a.flushAll();
 a.setItem(key,JSON.stringify({saved:['first','second']}));
 first.resolve();await flush;assert.deepEqual(items.get(key).saved,['first','second']);assert.equal(a.hasPending(),false);a.close();
});
function fakeFirestore(){
 const records=new Map(),ops=[];
 const snapshot=(path)=>({exists:()=>records.has(path),data:()=>records.get(path)});
 const sdk={
  collection:(_,...path)=>path.join('/'),doc:(prefix,id)=>prefix+'/'+id,
  serverTimestamp:()=>'<serverTimestamp>',getDocFromServer:async p=>snapshot(p),
  getDocsFromServer:async prefix=>({docs:[...records.keys()].filter(p=>p.startsWith(prefix+'/')).map(p=>({id:p.split('/').at(-1),ref:p,data:()=>records.get(p)}))}),
  runTransaction:async(_,fn)=>{const writes=[];const result=await fn({get:async p=>{if(writes.length)throw Error('Read after write');return snapshot(p)},set:(p,v)=>writes.push([p,v])});for(const[p,v]of writes){records.set(p,v);ops.push(p)}return result},
  writeBatch:()=>{const paths=[];return{delete:p=>paths.push(p),commit:async()=>paths.forEach(p=>records.delete(p))}}
 };
 return {records,ops,sdk};
}
test('Firestore adapter isolates UID paths, increments revisions, and deduplicates transactional imports',async()=>{
 const {records,ops,sdk}=fakeFirestore();let active=true;
 const r=firestoreRemote({sdk,db:{}},'A',()=>active);
 await r.save(key,normalized({}),normalized({saved:['A']}),null);
 const path='users/A/progress/'+key;
 assert.equal(records.get(path).revision,1);
 const payload={format:'medfolio-progress-v1',progress:{[key]:{saved:['B']}}};
 const incoming=importPayload(payload),id=await fingerprint(incoming);
 const imported=await r.import(incoming,id);
 assert.equal(imported.duplicate,false);
 assert.deepEqual(JSON.parse(records.get(path).data).saved,['A','B']);
 assert.equal(records.get(path).revision,2);
 assert.ok(records.has('users/A/imports/'+id));
 assert.deepEqual(await r.import(incoming,id),{duplicate:true,conflicts:[]});
 assert.equal(records.get(path).revision,2);
 assert.ok(ops.every(p=>p.startsWith('users/A/')));
 active=false;await assert.rejects(r.save(key,{}, {},null),/Account changed/);
});
const bridgeSource=readFileSync(new URL('../migration-bridge/medfolio-transfer.js',import.meta.url),'utf8');
function bridgeSetup({nonce='12345678-aaaa-4bbb-8ccc-123456789abc',opener=true,entries={}}={}){
 const sent=[],nodes=new Map(),storage=new MemoryStorage();
 for(const [k,v]of Object.entries(entries))storage.setItem(k,JSON.stringify(v));
 const node=id=>{if(!nodes.has(id))nodes.set(id,{disabled:false,textContent:''});return nodes.get(id)};
 const context={document:{getElementById:node},window:{opener:opener?{postMessage:(data,target)=>sent.push({data,target})}:null},location:{hash:'#'+nonce},localStorage:storage,TextEncoder,Blob,URL,setTimeout};
 vm.runInNewContext(bridgeSource,context);
 return {sent,node,storage};
}
test('legacy bridge exports known study data only, after explicit consent, to the exact destination',()=>{
 const source={};for(const k of PROGRESS_KEYS)source[k]=k.includes(':spot:')?{star:['1.S'],seen:{}}:k.includes(':mock-')?{tries:2,best:22}:k.includes('4301')?{saved:['7-16'],results:{}}:{saved:['3.1'],results:{}};
 source[key].password='must-not-transfer';source['firebase:authUser:private']={accessToken:'must-not-transfer'};
 const b=bridgeSetup({entries:source});
 assert.equal(b.sent.length,0);assert.equal(b.node('send').disabled,false);
 b.node('send').onclick();
 assert.equal(b.sent.length,1);assert.equal(b.sent[0].target,'https://asadullahboyz2.github.io');
 const transferred=JSON.parse(JSON.stringify(b.sent[0].data.payload));
 assert.deepEqual(Object.keys(transferred.progress).sort(),[...PROGRESS_KEYS].sort());
 assert.equal(transferred.progress[key].password,undefined);
 assert.equal(transferred.progress['firebase:authUser:private'],undefined);
 assert.ok(b.storage.getItem(key));assert.equal(b.node('send').disabled,true);
 assert.equal(Object.keys(importPayload(transferred)).length,8);
});
test('legacy bridge blocks direct transfer when nonce or requesting window is missing',()=>{
 for(const options of [{nonce:'invalid'},{opener:false}]){
  const b=bridgeSetup({...options,entries:{[key]:{saved:['1.1']}}});
  assert.equal(b.node('send').disabled,true);
  b.node('send').onclick();assert.equal(b.sent.length,0);
 }
});
test('every course uses the shared bootstrap and retains its course-specific scripts',()=>{
 const paths=['index.html','uro.html','nutrition.html','integrated.html'];
 for(const path of paths){
  const html=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.match(html,/accounts\/bootstrap\.mjs/);
  assert.match(html,/accounts\/account\.css/);
  assert.match(html,/Content-Security-Policy/);
  const matches=[...html.matchAll(/data-medfolio-src="([^"?#]+)/g)];
  assert.ok(matches.length>0,path);
  for(const [,script]of matches)assert.ok(readFileSync(new URL('../'+script,import.meta.url)).length>0,script);
 }
});
test('a server deletion lock purges pending and cached data on reload and prevents new writes',async()=>{
 const sessionStorage=new MemoryStorage();
 sessionStorage.setItem(accountKey('A',key),JSON.stringify(normalized({saved:['private']})));
 const remote={load:async()=>{throw Object.assign(Error('Account deletion pending'),{code:'medfolio/deletion-pending'})},save:async()=>{throw Error('must not save')},deleteAll:async()=>{}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await a.load();assert.equal(a.isDeletionPending(),true);assert.equal(a.getItem(key),null);
 assert.equal(sessionStorage.length,0);assert.throws(()=>a.setItem(key,JSON.stringify({saved:['private']})),/deletion pending/i);
 await a.deleteAll();await a.deleteAll(); // safe retry after Auth deletion failed
 assert.equal(sessionStorage.length,0);
});
test('deletion sets the lock before deleting cloud data and cannot re-create it on retry',async()=>{
 const {records,ops,sdk}=fakeFirestore();
 const r=firestoreRemote({sdk,db:{}},'A',()=>true);
 await r.save(key,normalized({}),normalized({saved:['private']}),null);
 await r.deleteAll();
 const lock='users/A/account/deletion';assert.ok(records.has(lock));assert.equal(records.size,1);
 assert.equal(ops.at(-1),lock);
 await assert.rejects(r.save(key,normalized({}),normalized({saved:['old']}),null),e=>e.code==='medfolio/deletion-pending');
 await assert.rejects(r.load(),e=>e.code==='medfolio/deletion-pending');
 await r.deleteAll();assert.equal(ops.filter(x=>x===lock).length,1);
});
test('deletion does not upload unsynced changes or permit a late save to restore session cache',async()=>{
 const sessionStorage=new MemoryStorage(),save=deferred();let writes=0;
 const remote={load:async()=>new Map(),save:()=>{writes++;return save.promise},deleteAll:async()=>{}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});
 await a.load();a.setItem(key,JSON.stringify({saved:['private']}));
 const flushing=a.flushAll();await a.deleteAll();
 save.resolve(normalized({saved:['private']}));await assert.rejects(flushing);
 assert.equal(writes,1);assert.equal(sessionStorage.length,0);assert.equal(a.hasPending(),false);
});
test('strict revision denial retries only after proving a competing server revision changed',async()=>{
 const {records,sdk}=fakeFirestore(),path='users/A/progress/'+key;
 const r=firestoreRemote({sdk,db:{}},'A',()=>true);
 const base=normalized({saved:['base']});
 await r.save(key,normalized({}),base,null);
 const original=sdk.runTransaction;
 let attempts=0;
 sdk.runTransaction=async(db,fn)=>{
  if(++attempts>1)return original(db,fn);
  await fn({get:async p=>({exists:()=>records.has(p),data:()=>records.get(p)}),set:()=>{}});
  records.set(path,{v:1,data:JSON.stringify(normalized({saved:['base','remote']})),revision:2,updatedAt:0});
  throw Object.assign(Error('permission-denied'),{code:'permission-denied'});
 };
 const result=await r.save(key,base,normalized({saved:['base','local']}),null);
 assert.equal(attempts,2);assert.deepEqual(result.saved,['base','remote','local']);assert.equal(records.get(path).revision,3);
 attempts=0;sdk.runTransaction=async(db,fn)=>{
  attempts++;await fn({get:async p=>({exists:()=>records.has(p),data:()=>records.get(p)}),set:()=>{}});
  throw Object.assign(Error('permission-denied'),{code:'permission-denied'});
 };
 await assert.rejects(r.save(key,result,normalized({saved:['base','remote','local','bad']}),null),/permission-denied/);
 assert.equal(attempts,1);
});
