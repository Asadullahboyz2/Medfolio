import test from 'node:test';
import assert from 'node:assert/strict';
import {passwordChecks,validPassword,authMessage} from '../accounts/auth-policy.mjs';
import {createStudyStorage,isCourseKey,accountKey} from '../accounts/storage.mjs';
class MemoryStorage {
  m=new Map();
  get length(){return this.m.size}
  key(i){return [...this.m.keys()][i]??null}
  getItem(k){return this.m.get(k)??null}
  setItem(k,v){this.m.set(k,String(v))}
  removeItem(k){this.m.delete(k)}
}
test('password matches configured policy',()=>{
  assert.equal(validPassword('Medfolio!x'),true);
  for(const p of ['short!A','abcdefghij!','ABCDEFGHIJ!','NoSpecial1','abcdefgh A'])assert.equal(validPassword(p),false,p);
  assert.deepEqual(passwordChecks('abcdefghij!'),[true,false,true,true]);
});
test('authentication errors do not disclose account existence',()=>{
  const wrong=authMessage({code:'auth/wrong-password'});
  assert.equal(wrong,authMessage({code:'auth/user-not-found'}));
  assert.equal(wrong,authMessage({code:'auth/invalid-credential'}));
  assert.equal(authMessage({code:'auth/internal-error',message:'SECRET'}).includes('SECRET'),false);
});
test('guest and two accounts cannot read each other’s study data; logout clears only its session',()=>{
  const guestStorage=new MemoryStorage(),sessionStorage=new MemoryStorage(),key='mf:medi4303:v1';
  const guest=createStudyStorage({guestStorage,sessionStorage}),a=createStudyStorage({uid:'A',guestStorage,sessionStorage}),b=createStudyStorage({uid:'B',guestStorage,sessionStorage});
  guest.setItem(key,'guest');a.setItem(key,'A');b.setItem(key,'B');
  assert.equal(guest.getItem(key),'guest');assert.equal(a.getItem(key),'A');assert.equal(b.getItem(key),'B');
  const next=createStudyStorage({uid:'A',guestStorage,sessionStorage});assert.equal(next.getItem(key),'A');
  a.close();assert.equal(sessionStorage.getItem(accountKey('A',key)),null);assert.equal(guest.getItem(key),'guest');assert.equal(b.getItem(key),'B');assert.throws(()=>a.getItem(key));
});
test('unknown keys including tokens or unrelated storage are rejected',()=>{
  const s=createStudyStorage({guestStorage:new MemoryStorage(),sessionStorage:new MemoryStorage()});
  for(const k of ['password','firebase:authUser','unrelated','mf:medi4304:mock-v1:xyz']){assert.equal(isCourseKey(k),false);assert.throws(()=>s.setItem(k,'secret'))}
  assert.equal(isCourseKey('mf:medi4304:mock-v1:0'),true);
});
