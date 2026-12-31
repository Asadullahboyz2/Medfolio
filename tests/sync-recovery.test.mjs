import test from 'node:test';
import assert from 'node:assert/strict';
import {createCloudStorage} from '../accounts/cloud-progress.mjs';
import {accountKey} from '../accounts/storage.mjs';
import {normalize,mergeProgress} from '../accounts/progress-model.mjs';
const key='mf:medi4303:v1';
const uid='student';
const norm=x=>normalize(key,x);
class MemoryStorage{m=new Map();get length(){return this.m.size}key(i){return [...this.m.keys()][i]}getItem(k){return this.m.get(k)??null}setItem(k,v){this.m.set(k,String(v))}removeItem(k){this.m.delete(k)}}
function backend(items=new Map()){
 return {items,load:async()=>new Map(items),save:async(k,b,l,c)=>{const v=mergeProgress(b,l,items.get(k)||normalize(k,{}),c);items.set(k,v);return v}};
}
const store=(sessionStorage,remote)=>createCloudStorage({uid,sessionStorage,remote,getCurrentUid:()=>uid});
const read=s=>JSON.parse(s.getItem(key));
test('pre-verification drafts become pending cloud edits and merge even with an existing remote record',async()=>{
 const sessionStorage=new MemoryStorage(),draft=store(sessionStorage,null);
 draft.setItem(key,JSON.stringify({saved:['before-verification'],results:{Q1:{choice:1,ok:true}}}));
 assert.equal(draft.hasPending(),true);
 await assert.rejects(draft.flushAll(),/unavailable/);
 const cloud=backend(new Map([[key,norm({saved:['other-device'],results:{Q2:{choice:0,ok:true}}})]]));
 // Navigation after verification recreates the adapter using the same tab's session storage.
 const verified=store(sessionStorage,cloud);await verified.load();await verified.flushAll();
 assert.deepEqual(cloud.items.get(key).saved,['other-device','before-verification']);
 assert.deepEqual(Object.keys(cloud.items.get(key).results).sort(),['Q1','Q2']);
 assert.equal(verified.hasPending(),false);verified.close();
});
test('a stale cached snapshot is removed if the server record was deleted; it is never re-uploaded',async()=>{
 const sessionStorage=new MemoryStorage();
 sessionStorage.setItem(accountKey(uid,key),JSON.stringify(norm({saved:['deleted-on-another-device']})));
 const cloud=backend(),verified=store(sessionStorage,cloud);
 await verified.load();assert.equal(verified.getItem(key),null);assert.equal(verified.hasPending(),false);
 assert.equal(sessionStorage.getItem(accountKey(uid,key)),null);await verified.flushAll();assert.equal(cloud.items.size,0);verified.close();
});
test('offline or unverified drafts do not enter guest storage or another account session',()=>{
 const sessionStorage=new MemoryStorage(),draft=store(sessionStorage,null);
 draft.setItem(key,JSON.stringify({saved:['private']}));
 const other=createCloudStorage({uid:'other',sessionStorage,remote:null,getCurrentUid:()=> 'other'});
 assert.equal(other.getItem(key),null);assert.equal(other.hasPending(),false);
 other.close();assert.deepEqual(read(draft).saved,['private']);draft.close();
 assert.equal(sessionStorage.length,0);
});
test('before verification, a new unfinished session is preserved after a reload',async()=>{
 const sessionStorage=new MemoryStorage(),draft=store(sessionStorage,null);
 draft.setItem(key,JSON.stringify({session:{ids:['Q1','Q2'],sessionId:'draft',pos:1,mode:'Practice',picks:{Q1:1}}}));
 const cloud=backend(),verified=store(sessionStorage,cloud);
 await verified.load();await verified.flushAll();
 assert.equal(cloud.items.get(key).session.pos,1);
 assert.equal(cloud.items.get(key).session.picks.Q1,1);verified.close();
});
