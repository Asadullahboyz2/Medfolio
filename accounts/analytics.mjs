import {SDK_ROOT} from './firebase-config.mjs';
export const ANALYTICS_KEY='mf:analytics-consent:v1';
const getStored=()=>{try{return localStorage.getItem(ANALYTICS_KEY)}catch{return null}};
const putStored=v=>{try{localStorage.setItem(ANALYTICS_KEY,v)}catch{}};
const consent=enabled=>({analytics_storage:enabled?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
// Consent is browser-wide, opt-in, and independent of study data or account identity.
export function createAnalyticsController({read=getStored,write=putStored,load=()=>import(SDK_ROOT+'firebase-analytics.js')}={}){
 let enabled=read()==='yes',service=null,sdk=null,initializing=null;
 function apply(){
  if(!service)return;
  // Disable first when revoking consent so a delayed operation cannot
  // re-enable collection. Never grant advertising consent.
  if(!enabled)sdk.setAnalyticsCollectionEnabled(service,false);
  sdk.setConsent(consent(enabled));
  if(enabled)sdk.setAnalyticsCollectionEnabled(service,true);
 }
 async function reconcile(connection){
  if(!connection)return;
  if(service){apply();return}
  if(!enabled)return;
  if(!initializing){
   initializing=(async()=>{
    const module=await load();
    if(!enabled||!await module.isSupported()||!enabled)return;
    sdk=module;
    service=module.initializeAnalytics(connection.app,{config:{allow_google_signals:false,allow_ad_personalization_signals:false}});
    apply();
   })().finally(()=>{initializing=null});
  }
  await initializing;
 }
 function set(connection,value){enabled=value===true;write(enabled?'yes':'no');return reconcile(connection)}
 function refresh(connection){enabled=read()==='yes';return reconcile(connection)}
 return {enabled:()=>enabled,set,refresh};
}
const controller=createAnalyticsController();
export const analyticsEnabled=controller.enabled;
export const setAnalyticsPreference=controller.set;
export const refreshAnalyticsPreference=controller.refresh;
