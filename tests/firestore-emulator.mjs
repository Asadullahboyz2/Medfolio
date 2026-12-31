// Run only against the local Firestore emulator (instructions in accounts/README.md).
import {readFileSync} from 'node:fs';
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDoc,deleteDoc,collection,getDocs,serverTimestamp} from 'firebase/firestore';
// Fail closed if invoked outside a loopback demo emulator. Never connect to production.
const emulator=process.env.FIRESTORE_EMULATOR_HOST||'';
const endpoint=/^(127\.0\.0\.1|localhost):([0-9]{1,5})$/.exec(emulator);
if(!endpoint||Number(endpoint[2])<1||Number(endpoint[2])>65535)throw Error('Start the local Firestore demo emulator first');
const env=await initializeTestEnvironment({projectId:'demo-medfolio',firestore:{host:endpoint[1],port:Number(endpoint[2]),rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8')}});
const a=env.authenticatedContext('alice',{email_verified:true}).firestore();
const b=env.authenticatedContext('bob',{email_verified:true}).firestore();
const u=env.authenticatedContext('alice',{email_verified:false}).firestore();
const g=env.unauthenticatedContext().firestore();
const key='mf:medi4303:v1',ref=(db,uid='alice',k=key)=>doc(db,'users',uid,'progress',k);
const data=(revision=1)=>({v:1,data:'{"saved":[]}',revision,updatedAt:serverTimestamp()});
try {
 await env.clearFirestore();
 await assertFails(setDoc(ref(g),data()));await assertFails(setDoc(ref(u),data()));await assertFails(setDoc(ref(b),data()));
 await assertSucceeds(setDoc(ref(a),data()));await assertSucceeds(getDoc(ref(a)));
 await assertFails(getDoc(ref(b)));await assertFails(getDoc(ref(u)));await assertFails(getDoc(ref(g)));
 await assertFails(getDocs(collection(b,'users','alice','progress')));
 await assertFails(setDoc(ref(a,'alice','invalid'),data()));await assertFails(setDoc(ref(a),data(4)));
 await assertFails(setDoc(ref(a),{...data(2),extra:'bad'}));
 await assertFails(setDoc(ref(a),{...data(2),data:{saved:[]}}));
 await assertFails(setDoc(ref(a),{...data(2),data:'x'.repeat(600001)}));
 await assertFails(setDoc(ref(a),{...data(2),v:2}));
 await assertFails(setDoc(ref(a),{...data(2),updatedAt:new Date(0)}));
 await assertFails(setDoc(doc(a,'users','alice'),{admin:true}));
 await assertFails(setDoc(doc(a,'users','alice','private','secret'),{v:1}));
 await assertSucceeds(getDocs(collection(a,'users','alice','progress')));
 await assertFails(getDocs(collection(u,'users','alice','progress')));
 await assertSucceeds(setDoc(ref(a),data(2)));await assertFails(deleteDoc(ref(b)));await assertSucceeds(deleteDoc(ref(a)));
 const marker=doc(a,'users','alice','imports','a'.repeat(64));
 await assertSucceeds(setDoc(marker,{v:1,createdAt:serverTimestamp()}));
 await assertFails(setDoc(marker,{v:1,createdAt:serverTimestamp()}));
 await assertFails(getDoc(doc(b,'users','alice','imports','a'.repeat(64))));
 await assertFails(getDoc(doc(u,'users','alice','imports','a'.repeat(64))));
 await assertFails(setDoc(doc(a,'users','alice','imports','bad-id'),{v:1,createdAt:serverTimestamp()}));
 await assertFails(setDoc(doc(b,'users','alice','imports','b'.repeat(64)),{v:1,createdAt:serverTimestamp()}));
 await assertFails(deleteDoc(doc(b,'users','alice','imports','a'.repeat(64))));
 await assertSucceeds(deleteDoc(marker));
 console.log('Firestore emulator ownership, verification, validation, revision and import-marker checks passed.');
}finally{await env.cleanup()}
