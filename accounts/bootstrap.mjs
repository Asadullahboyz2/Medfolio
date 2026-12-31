import {connectFirebase} from './firebase-config.mjs';
import {createStudyStorage} from './storage.mjs';
import {mountAccount} from './auth-ui.mjs';
const scripts = [...document.querySelectorAll('script[data-medfolio-src]')];
const timeout = (p,ms)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(new Error('Account service unavailable')),ms);
  p.then(v=>{clearTimeout(timer);resolve(v)},e=>{clearTimeout(timer);reject(e)});
});
let connection=null, initialUser=null;
try { connection=await timeout(connectFirebase(),4000);initialUser=connection.auth.currentUser; }catch{}
const uid=initialUser?.uid||null;
const unavailableStorage={getItem(){return null},setItem(){throw new Error('Browser storage unavailable')},get length(){return 0},key(){return null},removeItem(){}};
function browserStorage(name){try{return window[name]}catch{return unavailableStorage}}
const browserSession=browserStorage('sessionStorage');
const storage=createStudyStorage({uid,guestStorage:browserStorage('localStorage'),sessionStorage:browserSession});
// The legacy application only receives its current account's storage adapter.
window.MedfolioStorage=storage;
const ui=mountAccount({connection,initialUser,
  onBeforeSignOut:async()=>{},
  onDelete:async()=>{}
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
