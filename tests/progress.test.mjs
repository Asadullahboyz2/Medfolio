import test from 'node:test';
import assert from 'node:assert/strict';
import {normalize,mergeProgress,mergeImport,importPayload,fingerprint,ProgressConflict,cleanBankSession} from '../accounts/progress-model.mjs';
import {createCloudStorage} from '../accounts/cloud-progress.mjs';
const key='mf:medi4303:v1';
const state=x=>normalize(key,x);
const session=(id,ids=['1.1','1.2'])=>({sessionId:id,ids,pos:0,mode:'Practice',picks:{},marked:{}});
test('concurrent bookmarks, results and session log are merged without overwriting unrelated items',()=>{
 const base=state({saved:['old'],results:{old:{choice:0,ok:true}}});
 const local=state({...base,saved:['A'],results:{...base.results,A:{choice:1,ok:false}},log:[{date:2,mode:'Practice',correct:1,total:2}]});
 const remote=state({...base,saved:['old','B'],results:{...base.results,B:{choice:0,ok:true}},log:[{date:1,mode:'Timed',correct:2,total:2}]});
 const merged=mergeProgress(base,local,remote);
 assert.deepEqual(merged.saved,['B','A']);assert.deepEqual(Object.keys(merged.results).sort(),['A','B','old']);assert.equal(merged.log.length,2);
});
test('same unfinished quiz merges answers from different devices',()=>{
 const base=state({session:session('one')});
 const local=state({session:{...base.session,picks:{'1.1':1}}});
 const remote=state({session:{...base.session,picks:{'1.2':2}}});
 assert.deepEqual(mergeProgress(base,local,remote).session.picks,{'1.1':1,'1.2':2});
});
test('different simultaneous quizzes require explicit conflict resolution',()=>{
 const base=state({session:session('base')});
 const local=state({session:session('local')});
 const remote=state({session:session('remote')});
 assert.throws(()=>mergeProgress(base,local,remote),ProgressConflict);
 assert.equal(mergeProgress(base,local,remote,'cloud').session.sessionId,'remote');
 assert.equal(mergeProgress(base,local,remote,'local').session.sessionId,'local');
});
test('imports keep existing account records, merge distinct IDs and never overwrite current session',()=>{
 const existing=state({saved:['A'],results:{A:{choice:0,ok:true}},session:session('new')});
 const incoming=state({saved:['B'],results:{A:{choice:1,ok:false},B:{choice:0,ok:true}},session:session('old')});
 const {state:merged,conflicts}=mergeImport(existing,incoming);
 assert.deepEqual(merged.saved,['A','B']);assert.equal(merged.results.A.ok,true);assert.equal(merged.results.B.ok,true);
 assert.equal(merged.session.sessionId,'new');assert.deepEqual(conflicts,['session']);
});
test('malicious import fields and unknown keys are not written',async()=>{
 const payload={format:'medfolio-progress-v1',progress:{[key]:{saved:['A'],password:'do not import'},'unrelated-token':{x:'secret'}}};
 const data=importPayload(payload);assert.deepEqual(Object.keys(data),[key]);assert.equal(data[key].password,undefined);
 assert.throws(()=>state(JSON.parse('{"results":{"__proto__":{"ok":true}}}')));
 assert.throws(()=>state({session:{...session('x'),mode:'<img onerror=alert(1)>'}}));
 assert.throws(()=>state({log:[{date:1,mode:'Practice',correct:'<img>',total:1}]}));
 assert.equal(await fingerprint(data),await fingerprint(importPayload(payload)));
});
test('unknown or removed question IDs cannot crash resumed sessions',()=>{
 const user=state({session:session('x',['old','1.1'])});
 cleanBankSession(user,key,{'1.1':{id:'1.1'}});
 assert.deepEqual(user.session.ids,['1.1']);assert.equal(user.session.pos,0);
 cleanBankSession(user,key,{});assert.equal(user.session,undefined);
});
class MemoryStorage{m=new Map();get length(){return this.m.size}key(i){return [...this.m.keys()][i]}getItem(k){return this.m.get(k)??null}setItem(k,v){this.m.set(k,String(v))}removeItem(k){this.m.delete(k)}}
test('offline writes stay queued, resync on reconnect, and are isolated by UID',async()=>{
 let online=true,current='A';const cloud=new Map(),sessionStorage=new MemoryStorage();
 const remote={load:async()=>new Map(cloud),save:async(k,b,l,choice)=>{if(!online)throw Error('Offline');const value=mergeProgress(b,l,cloud.get(k)||state({}),choice);cloud.set(k,value);return value}};
 const store=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=>current});
 await store.load();store.setItem(key,JSON.stringify({saved:['A']}));
 online=false;await assert.rejects(store.flushAll());assert.equal(store.hasPending(),true);
 online=true;await store.flushAll();assert.deepEqual(cloud.get(key).saved,['A']);
 current='B';assert.throws(()=>store.getItem(key));store.close();
 assert.equal(sessionStorage.length,0);
});
test('multiple device writes do not remove remotely merged records on subsequent local saves',async()=>{
 const remoteMap=new Map();const sessionStorage=new MemoryStorage();
 const remote={load:async()=>new Map(remoteMap),save:async(k,b,l,c)=>{const value=mergeProgress(b,l,remoteMap.get(k)||state({}),c);remoteMap.set(k,value);return value}};
 const a=createCloudStorage({uid:'A',sessionStorage,remote,getCurrentUid:()=> 'A'});await a.load();
 a.setItem(key,JSON.stringify({saved:['A']}));await a.flushAll();
 remoteMap.set(key,state({saved:['A','B']}));
 a.setItem(key,JSON.stringify({saved:['A','C']}));await a.flushAll();
 a.setItem(key,JSON.stringify({saved:['A','C','D']}));await a.flushAll();
 assert.deepEqual(remoteMap.get(key).saved,['A','B','C','D']);a.close();
});
