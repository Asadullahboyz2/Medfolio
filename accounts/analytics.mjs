import {SDK_ROOT} from './firebase-config.mjs';
const key='mf:analytics-consent:v1';
let service=null,sdk=null;
export function analyticsEnabled(){try{return localStorage.getItem(key)==='yes'}catch{return false}}
export async function setAnalyticsPreference(connection,enabled){
 try{localStorage.setItem(key,enabled?'yes':'no')}catch{}
 if(!connection)return;
 if(enabled&&!service){
  sdk=await import(SDK_ROOT+'firebase-analytics.js');
  if(await sdk.isSupported())service=sdk.getAnalytics(connection.app);
 }
 if(service)sdk.setAnalyticsCollectionEnabled(service,enabled);
}
