import {importPayload,PROGRESS_KEYS,MAX_BYTES} from './progress-model.mjs';
export const LEGACY_ORIGIN='https://medfolio-alimentary-26.asad-6523.chatgpt.site';
const oldPath='/medfolio-transfer.html';
const create=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el};
export function openMigration({user,storage,isCurrentUser}) {
 if(!user?.emailVerified||!isCurrentUser())return;
 const dialog=create('dialog');dialog.className='mf-account-dialog mf-migration';dialog.setAttribute('aria-label','Migrate existing progress');
 const title=create('h2','Migrate your Medfolio progress'),info=create('p','Use the same browser and profile where you studied on the ChatGPT-hosted website. Only Medfolio study progress is transferred; no passwords or ChatGPT credentials.');
 const status=create('p');status.setAttribute('role','status');status.className='mf-feedback';
 const actions=create('div');actions.className='mf-account-form';
 const btn=(text,fn,cls='outline')=>{const b=create('button',text);b.type='button';b.className=cls;b.onclick=fn;return b};
 let popup=null,nonce=null,expires=0,staged=null,busy=false,closed=false,completed=false,generation=0;
 const preview=create('div');
 function clearPreview(){staged=null;preview.replaceChildren();submit.hidden=true;submit.disabled=true}
 function current(){return !closed&&!completed&&isCurrentUser()}
 const submit=btn('Import into my account',async()=>{
  if(busy||!staged||!current())return;busy=true;submit.disabled=true;file.disabled=true;transfer.disabled=true;closeButton.disabled=true;status.textContent='Importing progress…';
  try{
   const result=await storage.migrate(staged);
   status.textContent=result.duplicate?'This exact progress was already imported.':result.conflicts.length?'Imported compatible study records. Where sessions or older answer-key versions conflicted, existing cloud data was retained. Keep your original progress or backup; open the old course to update its records before retrying.':'Progress imported successfully.';
   completed=true;clearPreview();
   actions.append(btn('Refresh to see your progress',()=>{location.reload()},'primary'));
  }catch(e){status.textContent='Import could not finish. Your original progress is unchanged. Retry when connected.';submit.disabled=false}
  finally{busy=false;closeButton.disabled=false;file.disabled=completed;transfer.disabled=completed}
 },'primary');submit.hidden=true;
 function stage(payload){
  if(!current()||busy)return;
  try{
   const data=importPayload(payload);staged={format:'medfolio-progress-v1',progress:data};
   preview.replaceChildren(create('strong','Review your import'),create('p','Destination: '+user.email));
   const list=create('ul');
   for(const [key,v] of Object.entries(data)){
    const names={'4303':'Alimentary','4304':'Uro-Reproductive','4305':'Nutrition','4301':'Integrated'};
    const name=names[key.match(/430[1345]/)?.[0]]||key;
    list.append(create('li',name+(key.includes('spot')?' Spotter':key.includes('mock')?' practice final':'')+': '+Object.keys(v.results||v.seen||{}).length+' reviewed, '+(v.saved||v.star||[]).length+' saved'));
   }
   preview.append(list,create('p','Only import progress that belongs to you. Existing account progress will not be overwritten by older records.'));
   submit.hidden=false;submit.disabled=false;status.textContent='Ready to import.';
  }catch{clearPreview();status.textContent='This is not a valid Medfolio progress export.'}
 }
 function receive(e){
  if(e.origin!==LEGACY_ORIGIN||e.source!==popup||!nonce||Date.now()>expires||e.data?.type!=='medfolio-progress-v1'||e.data?.nonce!==nonce||!current()||busy)return;
  nonce=null;generation++;clearPreview();stage(e.data.payload);
 }
 window.addEventListener('message',receive);
 const transfer=btn('Open original Medfolio',()=>{
  if(busy||!current())return;generation++;clearPreview();nonce=crypto.randomUUID();expires=Date.now()+5*60*1000;
  popup=window.open(LEGACY_ORIGIN+oldPath+'#'+encodeURIComponent(nonce),'medfolioTransfer','popup,width=630,height=740');
  status.textContent=popup?'Confirm the transfer on the original website, then return here.':'Pop-up blocked. Allow pop-ups or use an exported backup file.';
 });
 const file=create('input');file.type='file';file.accept='.json,application/json';file.setAttribute('aria-label','Import Medfolio backup file');
 file.onchange=async()=>{
  if(busy||!current())return;
  const selection=++generation;nonce=null;clearPreview();status.textContent='Reading backup…';
  try{
   const f=file.files[0];if(!f||f.size>PROGRESS_KEYS.length*MAX_BYTES+10000)throw Error();
   const payload=JSON.parse(await f.text());
   if(selection===generation&&current()&&!busy)stage(payload);
  }catch{if(selection===generation&&current()){clearPreview();status.textContent='Unable to read this progress file.'}}
  finally{if(selection===generation)file.value=''}
 };
 const closeButton=btn('Close',()=>{if(!busy)dialog.close()},'link');
 actions.append(transfer,create('p','Alternatively, import a Medfolio progress backup file.'),file,preview,submit,closeButton);
 dialog.append(title,info,status,actions);document.body.append(dialog);
 dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 dialog.addEventListener('close',()=>{closed=true;generation++;window.removeEventListener('message',receive);nonce=null;staged=null;try{popup?.close()}catch{}dialog.remove()});
 dialog.showModal();
}
