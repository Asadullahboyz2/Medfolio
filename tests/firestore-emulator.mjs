// Run only against the local Firestore emulator (instructions in accounts/README.md).
import {readFileSync} from 'node:fs';
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDoc,deleteDoc,collection,getDocs,serverTimestamp} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-medfolio',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8')}});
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
 await assertSucceeds(setDoc(ref(a),data(2)));await assertFails(deleteDoc(ref(b)));await assertSucceeds(deleteDoc(ref(a)));
 const marker=doc(a,'users','alice','imports','a'.repeat(64));
 await assertSucceeds(setDoc(marker,{v:1,createdAt:serverTimestamp()}));
 await assertFails(setDoc(marker,{v:1,createdAt:serverTimestamp()}));
 await assertFails(getDoc(doc(b,'users','alice','imports','a'.repeat(64))));
 console.log('Firestore emulator ownership, verification, validation, revision and import-marker checks passed.');
}finally{await env.cleanup()}
