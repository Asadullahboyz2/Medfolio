import {connectFirebase} from './firebase-config.mjs';
import {createStudyStorage} from './storage.mjs';
import {mountAccount} from './auth-ui.mjs';
import {connectProgress,createCloudStorage,firestoreRemote} from './cloud-progress.mjs';
import {openMigration} from './migration.mjs';
import {analyticsEnabled,refreshAnalyticsPreference,ANALYTICS_KEY} from './analytics.mjs';
import {cleanBankSession} from './progress-model.mjs';
const scripts = [...document.querySelectorAll('script[data-medfolio-src]')];
const timeout = (p,ms)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Account service unavailable')),ms);
  p.then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
});
let connection=null, initialUser=null;
try { connection=await timeout(connectFirebase(),4000);initialUser=connection.auth.currentUser; }catch{}
if(connection){
 if(analyticsEnabled())refreshAnalyticsPreference(connection).catch(()=>{});
 window.addEventListener('storage',event=>{
  if(event.key===ANALYTICS_KEY||event.key===null)refreshAnalyticsPreference(connection).catch(()=>{});
 });
}
const uid=initialUser?.uid||null;
const unavailableStorage={getItem(){return null},setItem(){throw new Error('Browser storage unavailable')},get length(){return 0},key(){return null},removeItem(){}};
function browserStorage(name){try{return window[name]}catch{return unavailableStorage}}
const browserSession=browserStorage('sessionStorage');
let storage=createStudyStorage({uid,guestStorage:browserStorage('localStorage'),sessionStorage:browserSession});
let cloud=null,accountDraft=null,cloudDeletionComplete=false;
let syncNotice=null;
function showSyncStatus(text){
  if(!syncNotice){syncNotice=document.createElement('div');syncNotice.className='mf-sync-notice';syncNotice.setAttribute('role','status');document.querySelector('main')?.before(syncNotice)}
  const warning=/unavailable|not yet synced|conflict|another device|verify your email|deletion pending|storage is unavailable/i.test(text);
  syncNotice.hidden=!warning;syncNotice.textContent=warning?text:'';
}
const isCurrent=()=>connection?.auth.currentUser?.uid===uid;
if(initialUser?.emailVerified){
  try {
    const backend=await timeout(connectProgress(connection),4000);
    cloud=createCloudStorage({uid,sessionStorage:browserSession,
      getCurrentUid:()=>connection.auth.currentUser?.uid,statusChange:showSyncStatus,
      remote:firestoreRemote(backend,uid,()=>isCurrent()&&connection.auth.currentUser?.emailVerified)});
    await cloud.load();storage=cloud;
  }catch{showSyncStatus('Cloud connection unavailable. Account progress is stored only for this session until you reconnect.') }
}
// Before email verification or when the Firestore SDK cannot start, keep
// explicit pending drafts in the same per-UID queue. Never infer unsynced
// edits from a merely cached snapshot. Verification/reload can safely merge
// these drafts even if a cloud record already exists.
if(uid&&!cloud){
  accountDraft=createCloudStorage({uid,sessionStorage:browserSession,remote:null,
    getCurrentUid:()=>connection.auth.currentUser?.uid,statusChange:showSyncStatus});
  storage=accountDraft;
  showSyncStatus(initialUser.emailVerified?'Cloud unavailable — changes stay in this tab until you reconnect.':'Verify your email to sync progress. Until then, changes stay in this tab.');
}
const activeProgress=cloud||accountDraft;
window.MedfolioCleanBankSession=cleanBankSession;
if(cloud){
  // Loading a remote snapshot behind an already-rendered legacy course
  // would put its in-memory quiz state out of step with the merge baseline.
  window.addEventListener('online',()=>{if(cloud.hasPending())cloud.flushAll().catch(()=>{})});
}
if(activeProgress)window.addEventListener('beforeunload',event=>{if(activeProgress.hasPending()){event.preventDefault();event.returnValue=''}});

// The legacy application only receives its current account's storage adapter.
window.MedfolioStorage=storage;
window.MedfolioAccountMode=!!uid;
const ui=mountAccount({connection,initialUser,
  getSyncStatus:()=>cloud?.status()||(initialUser?.emailVerified?'Cloud service unavailable. Refresh when connected; study progress is currently only in this browser session.':null),
  onRetry:cloud?async()=>{await timeout(cloud.retry(),12000);location.reload()}:null,
  hasConflict:()=>cloud?.hasConflict(),
  isDeletionPending:()=>cloud?.isDeletionPending(),
  onConflict:cloud?async selection=>{await timeout(cloud.resolve(selection),12000);location.reload()}:null,
  onBeforeSignOut:async()=>{if(activeProgress?.hasPending())try{await timeout(activeProgress.flushAll(),10000)}catch{if(!confirm('Some progress is not synced. Sign out anyway and discard these unsynced changes?'))throw {code:'medfolio/unsynced'}}},
  onDelete:async user=>{
    const token=await connection.authSdk.getIdTokenResult(user);
    if(Date.now()-new Date(token.authTime).getTime()>5*60*1000)throw {code:'auth/requires-recent-login'};
    if(user.emailVerified&&!cloud)throw {code:'medfolio/cloud-unavailable'};
    if(cloud&&!cloudDeletionComplete){await timeout(cloud.deleteAll(),20000);cloudDeletionComplete=true;}
    if(accountDraft)accountDraft.close();
  },
  onMigration:cloud?user=>{if(!cloud.isDeletionPending())openMigration({user,storage:cloud,isCurrentUser:isCurrent})}:null
});
if(connection){
  let changing=false;
  connection.authSdk.onAuthStateChanged(connection.auth,(next)=>{
    if((next?.uid||null)!==uid){
      if(!changing){changing=true;const switchAccount=()=>{if(ui?.isBusy()){setTimeout(switchAccount,50);return}if(uid){try{storage.close()}catch{}}location.reload()};switchAccount()}
      return;
    }
    ui?.update(next);
  });
}
for(const placeholder of scripts){
  await new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src=placeholder.dataset.medfolioSrc;script.async=false;
    script.onload=resolve;script.onerror=reject;placeholder.replaceWith(script);
  }).catch(()=>{const main=document.querySelector('main');if(main)main.textContent='Could not load the course. Refresh to try again.';});
}
