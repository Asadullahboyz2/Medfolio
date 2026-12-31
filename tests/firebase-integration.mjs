// Real Firebase SDK, real local Auth and Firestore emulators. No production configuration or credentials.
import assert from 'node:assert/strict';
import {initializeApp,deleteApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendEmailVerification,applyActionCode,reload,getIdToken,updateProfile,sendPasswordResetEmail,confirmPasswordReset,signOut,deleteUser} from 'firebase/auth';
import * as sdk from 'firebase/firestore';
import {createCloudStorage,firestoreRemote} from '../accounts/cloud-progress.mjs';
const project='demo-medfolio';
function endpoint(name){
 const match=/^(127\.0\.0\.1|localhost):([0-9]{1,5})$/.exec(process.env[name]||'');
 if(!match||+match[2]<1||+match[2]>65535)throw Error(name+' must point to a loopback test emulator');
 return {host:match[1],port:+match[2]};
}
const ae=endpoint('FIREBASE_AUTH_EMULATOR_HOST'),fe=endpoint('FIRESTORE_EMULATOR_HOST');
const authUrl='http://'+ae.host+':'+ae.port;
const config={projectId:project,apiKey:'demo-medfolio-fake-api-key',appId:'1:123456789:web:demo',authDomain:project+'.firebaseapp.com'};
const devices=[];
function device(name){
 const app=initializeApp(config,name),auth=getAuth(app);
 connectAuthEmulator(auth,authUrl,{disableWarnings:true});
 const db=sdk.getFirestore(app);sdk.connectFirestoreEmulator(db,fe.host,fe.port);
 const d={app,auth,db};devices.push(d);return d;
}
async function oob(email,type){
 const response=await fetch(authUrl+'/emulator/v1/projects/'+project+'/oobCodes');
 assert.equal(response.ok,true);
 const codes=(await response.json()).oobCodes.filter(x=>x.email===email&&x.requestType===type);
 assert.ok(codes.length,'Expected an emulator-only action code');
 return codes.at(-1).oobCode;
}
const key='mf:medi4303:v1';
class MemoryStorage{
 m=new Map();get length(){return this.m.size}key(i){return [...this.m.keys()][i]}
 getItem(k){return this.m.get(k)??null}setItem(k,v){this.m.set(k,String(v))}removeItem(k){this.m.delete(k)}
}
function remote(d,uid){return firestoreRemote({sdk,db:d.db},uid,()=>d.auth.currentUser?.uid===uid&&d.auth.currentUser?.emailVerified)}
function store(d,uid){
 return createCloudStorage({uid,sessionStorage:new MemoryStorage(),remote:remote(d,uid),getCurrentUid:()=>d.auth.currentUser?.uid});
}
const email='qa-'+crypto.randomUUID()+'@example.test',pass='Medfolio!Test2026',newPass='NewMedfolio!Test2026';
const a=device('desktop'),b=device('laptop'),other=device('other-student');
const stores=[];
try{
 const first=await createUserWithEmailAndPassword(a.auth,email,pass),uid=first.user.uid;
 assert.equal(first.user.emailVerified,false);
 await updateProfile(first.user,{displayName:'Synthetic QA student'});
 const doc=sdk.doc(a.db,'users',uid,'progress',key);
 await assert.rejects(sdk.getDocFromServer(doc),e=>e.code==='permission-denied');
 await sendEmailVerification(first.user);
 await applyActionCode(a.auth,await oob(email,'VERIFY_EMAIL'));
 await reload(first.user);await getIdToken(first.user,true);
 assert.equal(first.user.emailVerified,true);
 console.log('Real Auth SDK: signup, profile, verification and verified-token rules passed');

 const left=store(a,uid);stores.push(left);await left.load();
 console.log('Saving first device progress');
 left.setItem(key,JSON.stringify({saved:['A'],session:{sessionId:'example',ids:['A','B'],pos:1,picks:{A:0},mode:'Practice'}}));await left.flushAll();
 console.log('First save committed; signing in on second client');
 const signed=await signInWithEmailAndPassword(b.auth,email,pass);
 assert.equal(signed.user.uid,uid);assert.equal(signed.user.displayName,'Synthetic QA student');
 const right=store(b,uid);stores.push(right);await right.load();
 const state=JSON.parse(right.getItem(key));assert.deepEqual(state.saved,['A']);assert.equal(state.session.pos,1);
 right.setItem(key,JSON.stringify({...state,saved:['A','B']}));
 const desktop=JSON.parse(left.getItem(key));
 left.setItem(key,JSON.stringify({...desktop,results:{A:{choice:0,ok:true}}}));
 console.log('Running concurrent saves with strict revisions');
 await Promise.all([left.flushAll(),right.flushAll()]);
 console.log('Concurrent saves committed');
 const merged=JSON.parse((await remote(a,uid).load()).get(key));
 assert.deepEqual(merged.saved,['A','B']);assert.equal(merged.results.A.ok,true);
 console.log('Testing transactional import');
 const payload={format:'medfolio-progress-v1',progress:{[key]:{saved:['legacy']}}};
 assert.equal((await left.migrate(payload)).duplicate,false);
 assert.equal((await left.migrate(payload)).duplicate,true);
 assert.ok(JSON.parse((await remote(a,uid).load()).get(key)).saved.includes('legacy'));
 console.log('Real Firestore SDK: independent clients, resumed exam, concurrent transactions, deduplicated migration passed');

 const second=await createUserWithEmailAndPassword(other.auth,'other-'+crypto.randomUUID()+'@example.test',pass);
 await sendEmailVerification(second.user);await applyActionCode(other.auth,await oob(second.user.email,'VERIFY_EMAIL'));
 await reload(second.user);await getIdToken(second.user,true);
 await assert.rejects(sdk.getDocFromServer(sdk.doc(other.db,'users',uid,'progress',key)),e=>e.code==='permission-denied');
 await assert.rejects(sdk.getDocsFromServer(sdk.collection(other.db,'users',uid,'progress')),e=>e.code==='permission-denied');
 left.close();right.close();await signOut(a.auth);await signOut(b.auth);
 await sendPasswordResetEmail(a.auth,email);
 await confirmPasswordReset(a.auth,await oob(email,'PASSWORD_RESET'),newPass);
 await assert.rejects(signInWithEmailAndPassword(a.auth,email,pass));
 const reset=await signInWithEmailAndPassword(a.auth,email,newPass);
 assert.equal(reset.user.uid,uid);
 await signInWithEmailAndPassword(b.auth,email,newPass);
 const deleting=store(a,uid);stores.push(deleting);await deleting.load();
 await deleting.deleteAll();
 assert.equal((await sdk.getDocsFromServer(sdk.collection(a.db,'users',uid,'progress'))).size,0);
 assert.equal((await sdk.getDocsFromServer(sdk.collection(a.db,'users',uid,'imports'))).size,0);
 await assert.rejects(remote(a,uid).load(),e=>e.code==='medfolio/deletion-pending');
 await assert.rejects(sdk.setDoc(sdk.doc(b.db,'users',uid,'progress',key),{v:1,data:'{}',revision:1,updatedAt:sdk.serverTimestamp()}),e=>e.code==='permission-denied');
 await assert.rejects(remote(b,uid).save(key,{}, {saved:['stale']},null),e=>e.code==='medfolio/deletion-pending');
 await deleteUser(reset.user);
 await assert.rejects(signInWithEmailAndPassword(a.auth,email,newPass));
 await deleteUser(second.user);
 console.log('Real Auth/Firestore SDK: cross-account denial, password reset and data/account deletion passed');
}finally{
 stores.forEach(s=>s.close());
 await Promise.all(devices.map(async d=>{await sdk.terminate(d.db);await deleteApp(d.app)}));
}
