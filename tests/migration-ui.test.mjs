import test from 'node:test';
import assert from 'node:assert/strict';
import {openMigration,LEGACY_ORIGIN} from '../accounts/migration.mjs';
const key='mf:medi4303:v1';
const payload=id=>({format:'medfolio-progress-v1',progress:{[key]:{saved:[id]}}});
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r});return{promise,resolve}};
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.listeners=new Map();this.textContent='';this.hidden=false;this.disabled=false;}
 append(...nodes){this.children.push(...nodes);for(const n of nodes)n.parent=this;}
 replaceChildren(...nodes){this.children=[];this.append(...nodes)}
 setAttribute(){}
 addEventListener(name,fn){this.listeners.set(name,fn)}
 showModal(){this.open=true}
 close(){this.open=false;this.listeners.get('close')?.()}
 remove(){this.parent.children=this.parent.children.filter(n=>n!==this)}
 find(fn){if(fn(this))return this;for(const c of this.children){const found=c.find(fn);if(found)return found}}
}
function setup(t,{verified=true,importer}={}){
 const previous={document:globalThis.document,window:globalThis.window};
 const body=new Node('body'),events=new Map(),popup={close(){}};
 let url,active=true;const calls=[];
 globalThis.document={body,createElement:tag=>new Node(tag)};
 globalThis.window={addEventListener:(name,fn)=>events.set(name,fn),removeEventListener:name=>events.delete(name),open:u=>{url=u;return popup}};
 t.after(()=>{Object.assign(globalThis,previous)});
 openMigration({user:{email:'student@example.test',emailVerified:verified},isCurrentUser:()=>active,storage:{migrate:async p=>{calls.push(p);return importer?importer(p):{duplicate:false,conflicts:[]}}}});
 return {
  body,calls,popup,events,button:name=>body.find(n=>n.tag==='button'&&n.textContent===name),
  async choose(value){const node=body.find(n=>n.tag==='input');node.files=[{size:100,text:()=>typeof value==='string'?Promise.resolve(value):value}];await node.onchange()},
  send({origin=LEGACY_ORIGIN,source=popup,nonce=url?.split('#')[1],data=payload('direct')}={}){
   events.get('message')?.({origin,source,data:{type:'medfolio-progress-v1',nonce,payload:data}})
  },
  switchAccount(){active=false}
 };
}
test('migration UI does not mount for an unverified user',t=>{
 const fixture=setup(t,{verified:false});assert.equal(fixture.body.children.length,0);
});
test('invalid file selection cancels a previously valid import preview',async t=>{
 const f=setup(t),submit=f.button('Import into my account');
 await f.choose(JSON.stringify(payload('first')));assert.equal(submit.hidden,false);
 await f.choose('not-json');assert.equal(submit.hidden,true);
 await submit.onclick();assert.equal(f.calls.length,0);
});
test('slow previous file reads cannot replace a newer selected backup',async t=>{
 const f=setup(t),a=deferred();const slow=f.choose(a.promise);
 await f.choose(JSON.stringify(payload('newest')));a.resolve(JSON.stringify(payload('old')));await slow;
 await f.button('Import into my account').onclick();
 assert.deepEqual(f.calls[0].progress[key].saved,['newest']);
});
test('popup requires exact origin, exact window and single-use nonce, then separate import consent',async t=>{
 const f=setup(t),submit=f.button('Import into my account');f.button('Open original Medfolio').onclick();
 f.send({origin:'https://untrusted.example'});assert.equal(submit.hidden,true);
 f.send({source:{}});assert.equal(submit.hidden,true);
 f.send({nonce:'invalid'});assert.equal(submit.hidden,true);
 f.send();assert.equal(submit.hidden,false);assert.equal(f.calls.length,0);
 f.send({data:payload('replay')});await submit.onclick();await submit.onclick();
 assert.equal(f.calls.length,1);assert.deepEqual(f.calls[0].progress[key].saved,['direct']);
});
test('closing the dialog or switching account during a backup read prevents import',async t=>{
 const f=setup(t),a=deferred(),slow=f.choose(a.promise);
 f.switchAccount();a.resolve(JSON.stringify(payload('private')));await slow;
 const submit=f.button('Import into my account');assert.equal(submit.hidden,true);await submit.onclick();assert.equal(f.calls.length,0);
 f.button('Close').onclick();assert.equal(f.events.has('message'),false);assert.equal(f.body.children.length,0);
});
test('an in-flight import cannot be duplicated or dismissed by the close button',async t=>{
 const pending=deferred(),f=setup(t,{importer:()=>pending.promise});
 await f.choose(JSON.stringify(payload('first')));
 const submit=f.button('Import into my account'),first=submit.onclick();
 await submit.onclick();f.button('Close').onclick();assert.equal(f.calls.length,1);assert.equal(f.body.children.length,1);
 pending.resolve({duplicate:false,conflicts:[]});await first;
 assert.equal(submit.hidden,true);f.button('Close').onclick();assert.equal(f.body.children.length,0);
});
