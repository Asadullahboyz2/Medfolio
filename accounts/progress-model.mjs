import {isCourseKey,courseKeys} from './storage.mjs';
export const PROGRESS_KEYS=Object.freeze([...courseKeys,...[0,1,2].map(i=>'mf:medi4304:mock-v1:'+i)]);
export const MAX_BYTES=600000;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&[Object.prototype,null].includes(Object.getPrototypeOf(x));
const canonical=x=>Array.isArray(x)?x.map(canonical):plain(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const safeKey=k=>typeof k==='string'&&k.length<=100&&/^[A-Za-z0-9_.:-]+$/.test(k)&&!['__proto__','constructor','prototype'].includes(k);
const safeId=x=>typeof x==='string'&&safeKey(x);
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const modes=new Set(['Practice','Timed','Mock 1','Mock 2','Mock 3','Mock 4','Mock 5']);
const fields={
 written:new Set(['saved','results','log','night','session','last','keyRevision','nutritionWording','nutritionWording5','finals','mockMinutes']),
 spot:new Set(['seen','star','last','set']),
 integrated:new Set(['saved','results','night','s','schemeVersion']),
 mock:new Set(['current','last','best','tries','version'])
};
function walk(x,depth=0) {
 if(depth>14)throw Error('Progress nesting is invalid');
 if(x===null||typeof x==='boolean')return x;
 if(typeof x==='number'){if(!Number.isFinite(x)||Math.abs(x)>1e15)throw Error('Invalid number');return x}
 if(typeof x==='string'){if(x.length>16000)throw Error('Progress text is too long');return x}
 if(Array.isArray(x)){if(x.length>15000)throw Error('Too many records');return x.map(v=>walk(v,depth+1))}
 if(!plain(x))throw Error('Invalid progress data');
 const out={};
 for(const [k,v] of Object.entries(x)){
  if(!safeKey(k))throw Error('Invalid progress field');
  if(k==='mode'&&!modes.has(v))throw Error('Invalid session mode');
  if(['score','correct','total','date','duration','end','pos','at','mock','best','tries','version','choice','pick','reviewedVersion','keyRevision','schemeVersion','mockMinutes'].includes(k)&&v!==null&&typeof v!=='number')throw Error('Invalid numeric progress field');
  if(['ok','night','complete','finished','done','reveal','reviewed','self','single','expired','updated','nutritionWording5'].includes(k)&&v!==null&&typeof v!=='boolean')throw Error('Invalid boolean progress field');
  if(k==='sessionId'&&!safeId(v))throw Error('Invalid session ID');
  out[k]=walk(v,depth+1);
 }
 return out;
}
function ids(x){return Array.isArray(x)?[...new Set(x.filter(safeId))]:[]}
function map(x){return plain(x)?x:{}}
function standardSession(s) {
 if(!plain(s))return undefined;
 const a=ids(s.ids);if(!a.length)return undefined;
 return {...s,ids:a,pos:Math.max(0,Math.min(a.length-1,Number.isInteger(s.pos)?s.pos:0)),
 mode:modes.has(s.mode)?s.mode:'Practice',picks:map(s.picks),marked:map(s.marked),flags:map(s.flags)};
}
function integratedSession(s){
 if(!plain(s))return null;const a=ids(s.ids);if(!a.length)return null;
 const data=map(s.data);for(const [id,z] of Object.entries(data)){if(!plain(z))delete data[id];else z.ticks=Array.isArray(z.ticks)?z.ticks.filter(Number.isInteger):[]}
 return {...s,ids:a,at:Math.max(0,Math.min(a.length-1,Number.isInteger(s.at)?s.at:0)),data};
}
function mockAttempt(s){if(!plain(s))return undefined;return {...s,picks:map(s.picks),flags:map(s.flags),pos:Math.max(0,Number.isInteger(s.pos)?s.pos:0)}}
export function normalize(key,value) {
 if(!PROGRESS_KEYS.includes(key)||!isCourseKey(key))throw Error('Unknown Medfolio course');
 if(typeof value==='string'){if(new TextEncoder().encode(value).length>MAX_BYTES)throw Error('Progress is too large');value=JSON.parse(value)}
 if(!plain(value))throw Error('Invalid progress data');
 const type=key.includes(':spot:')?'spot':key.includes(':mock-')?'mock':key.includes('4301')?'integrated':'written';
 const clean=walk(value);const out={};
 for(const k of fields[type])if(own(clean,k))out[k]=clean[k];
 if(type==='spot'){out.seen=map(out.seen);out.star=ids(out.star);out.set=ids(out.set);out.last=safeId(out.last)?out.last:''}
 else if(type==='mock'){for(const k of ['current','last']){const a=mockAttempt(out[k]);if(a)out[k]=a;else delete out[k]}}
 else{
  out.saved=ids(out.saved);out.results=map(out.results);out.night=out.night===true;
  if(type==='integrated')out.s=integratedSession(out.s);
  else{
   out.log=Array.isArray(out.log)?out.log.filter(r=>plain(r)&&Number.isFinite(r.date)&&modes.has(r.mode)&&Number.isFinite(r.correct)&&Number.isFinite(r.total)).slice(0,100):[];
   for(const k of ['session','last']){const s=standardSession(out[k]);if(s)out[k]=s;else delete out[k]}
   if(out.finals){out.finals=map(out.finals);for(const [i,v] of Object.entries(out.finals)){const a=standardSession(v);if(a&&/^[1-5]$/.test(i))out.finals[i]=a;else delete out.finals[i]}}
  }
 }
 for(const k of ['results','seen'])if(out[k])for(const [id,v] of Object.entries(out[k]))if(!plain(v))delete out[k][id];
 if(new TextEncoder().encode(JSON.stringify(out)).length>MAX_BYTES)throw Error('Progress is too large');
 return out;
}
export class ProgressConflict extends Error{constructor(field){super('Concurrent session changes: '+field);this.name='ProgressConflict';this.field=field}}
const isSet=path=>['saved','star'].includes(path.at(-1));
const atomicRecord=path=>path.length===2&&['results','seen'].includes(path[0]);
const sessionField=path=>path.length===1&&['session','s','current','last','set'].includes(path[0])||path.length===2&&path[0]==='finals';
function merge(base,local,remote,path,choice) {
 if(eq(local,base))return clone(remote);
 if(eq(remote,base)||eq(local,remote))return clone(local);
 if(atomicRecord(path))return clone(local);
 if(isSet(path)&&Array.isArray(local)&&Array.isArray(remote)){
  const prev=new Set(Array.isArray(base)?base:[]),now=new Set(local);
  return [...new Set([...remote.filter(id=>!prev.has(id)||now.has(id)),...local.filter(id=>!prev.has(id))])];
 }
 if(path.at(-1)==='log'&&Array.isArray(local)&&Array.isArray(remote)){
  const items=new Map([...remote,...local].map(r=>[JSON.stringify([r.date,r.mode,r.correct,r.total]),r]));
  return [...items.values()].sort((a,b)=>b.date-a.date).slice(0,100);
 }
 if(sessionField(path)){
  // Distinct sessions must not be accidentally spliced together or discarded.
  if(!plain(local)||!plain(remote)||!plain(base)||!eq(local.ids,remote.ids)||!eq(local.ids,base.ids)||!eq(local.sessionId,remote.sessionId)||!eq(local.sessionId,base.sessionId)){
   if(choice==='local')return clone(local);if(choice==='cloud')return clone(remote);
   throw new ProgressConflict(path.join('.'));
  }
 }
 if(plain(local)&&plain(remote)&&(plain(base)||base===undefined)){
  const out={};for(const k of new Set([...Object.keys(base||{}),...Object.keys(local),...Object.keys(remote)])){
   const v=merge(base?.[k],local[k],remote[k],[...path,k],choice);if(v!==undefined)out[k]=v;
  }return out;
 }
 return clone(local);
}
export function mergeProgress(base,local,remote,choice=null){return merge(base,local,remote,[],choice)}
export function mergeImport(existing,incoming) {
 const merged={...incoming,...existing},conflicts=[];
 const hasExisting=Object.keys(existing.results||existing.seen||{}).length>0||!!(existing.session||existing.s||existing.current||existing.last)||Object.keys(existing.finals||{}).length>0;
 const incompatible=hasExisting&&['keyRevision','schemeVersion'].some(k=>Number.isFinite(existing[k])&&(incoming[k]||0)!==existing[k]);
 if(incompatible)conflicts.push('earlier answer-key revision: open the old course to update before retrying');
 for(const k of ['saved','star'])if(existing[k]||incoming[k])merged[k]=[...new Set([...(existing[k]||[]),...(incoming[k]||[])])];
 for(const k of ['results','seen','finals'])if(existing[k]||incoming[k])merged[k]=incompatible?existing[k]||{}:{...incoming[k],...existing[k]};
 if(existing.log||incoming.log)merged.log=[...new Map([...(incoming.log||[]),...(existing.log||[])].map(r=>[JSON.stringify([r.date,r.mode,r.correct,r.total]),r])).values()].sort((a,b)=>b.date-a.date).slice(0,100);
 for(const k of ['session','s','current','last','set']){
  const has=v=>Array.isArray(v)?v.length>0:!!v;
  if(incompatible){if(own(existing,k))merged[k]=existing[k];else delete merged[k]}
  else if(!has(existing[k])&&has(incoming[k]))merged[k]=incoming[k];
  else if(has(existing[k])&&has(incoming[k])&&!eq(existing[k],incoming[k]))conflicts.push(k);
 }
 if(!hasExisting){
  for(const k of ['keyRevision','schemeVersion','nutritionWording5'])if(own(incoming,k))merged[k]=incoming[k];else delete merged[k];
 }
 return {state:merged,conflicts};
}
export function cleanBankSession(user,key,bank) {
 const available=new Set(Object.keys(bank));
 function clean(s,at='pos'){
  if(!s)return null;
  if(!Array.isArray(s.ids))return null;const prior=s.ids[s[at]],filtered=s.ids.filter(id=>available.has(id));
  if(!filtered.length)return null;
  const index=filtered.indexOf(prior);s.ids=filtered;s[at]=index>=0?index:Math.min(s[at]||0,filtered.length-1);
  for(const k of ['picks','marked','previous','previousText','originalPicks','data','flags'])if(plain(s[k]))for(const id of Object.keys(s[k]))if(!available.has(id))delete s[k][id];
  return s;
 }
 if(key.includes('4301'))user.s=clean(user.s,'at');else for(const k of ['session','last'])if(user[k]&&!clean(user[k]))delete user[k];
 return user;
}
export function importPayload(value){
 if(!plain(value)||value.format!=='medfolio-progress-v1'||!plain(value.progress))throw Error('Invalid migration file');
 const out={};for(const [k,v] of Object.entries(value.progress)){if(!PROGRESS_KEYS.includes(k))continue;out[k]=normalize(k,v)}
 if(!Object.keys(out).length)throw Error('No recognised Medfolio progress was found');
 return out;
}
export async function fingerprint(value){
 const sort=x=>Array.isArray(x)?x.map(sort):plain(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,sort(x[k])])):x;
 const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(sort(value))));
 return Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
}
