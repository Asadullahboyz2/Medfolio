// Only the known course keys belong to Medfolio. Never copy other localStorage
// entries or credentials to an account, especially on a shared computer.
export const courseKeys = Object.freeze([
  'mf:medi4303:v1','mf:medi4303:spot:v1','mf:medi4304:v1',
  'mf:medi4305:v1','mf:medi4301:v1'
]);
export const isCourseKey = key => courseKeys.includes(key) ||
  /^mf:medi4304:mock-v1:[0-9]{1,3}$/.test(key);
const prefix = 'mf:account-session:';
export function accountKey(uid,key) { return prefix + encodeURIComponent(uid) + ':' + key; }
export function clearAccountSession(storage,uid) {
  if (!uid) return;
  const start = prefix + encodeURIComponent(uid) + ':';
  for (let i=storage.length-1;i>=0;i--) {
    const k = storage.key(i); if (k?.startsWith(start)) storage.removeItem(k);
  }
}
export function createStudyStorage({uid=null,guestStorage,sessionStorage}) {
  const mem = new Map();
  let closed=false;
  function validate(key) {
    if (!isCourseKey(key)) throw new Error('Unknown Medfolio progress key');
    if (closed) throw new Error('This study session has ended');
  }
  return Object.freeze({
    getItem(key) {
      validate(key);
      if (!uid) return guestStorage.getItem(key);
      if (mem.has(key)) return mem.get(key);
      return sessionStorage.getItem(accountKey(uid,key));
    },
    setItem(key,value) {
      validate(key);
      if (!uid) return guestStorage.setItem(key,String(value));
      mem.set(key,String(value));
      sessionStorage.setItem(accountKey(uid,key),String(value));
    },
    close() {
      closed=true; mem.clear();
      if(uid) clearAccountSession(sessionStorage,uid);
    }
  });
}
