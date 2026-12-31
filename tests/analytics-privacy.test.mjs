import test from 'node:test';
import assert from 'node:assert/strict';
import {createAnalyticsController} from '../accounts/analytics.mjs';
import {readFileSync} from 'node:fs';
const connection={app:{}};
const deferred=()=>{let resolve;const promise=new Promise(r=>{resolve=r});return {promise,resolve}};
function fixture({initial=null,supported=async()=>true,delay=null}={}){
 let stored=initial,loads=0,initializations=0;
 const events=[];
 const sdk={isSupported:supported,initializeAnalytics:(app,options)=>{initializations++;events.push(['initialize',options]);return {}},setConsent:c=>events.push(['consent',c]),setAnalyticsCollectionEnabled:(_,on)=>events.push(['collection',on])};
 const controller=createAnalyticsController({read:()=>stored,write:v=>{stored=v},load:async()=>{loads++;if(delay)await delay.promise;return sdk}});
 return {controller,events,loads:()=>loads,initializations:()=>initializations,stored:()=>stored,external:v=>{stored=v}};
}
test('no Analytics SDK load or collection until explicit opt-in',async()=>{
 const f=fixture();
 assert.equal(f.controller.enabled(),false);
 await f.controller.refresh(connection);await f.controller.set(connection,false);
 assert.equal(f.loads(),0);assert.equal(f.initializations(),0);assert.equal(f.stored(),'no');
});
test('opt-out during delayed SDK loading prevents initialization',async()=>{
 const delay=deferred(),f=fixture({delay});
 const first=f.controller.set(connection,true);
 await f.controller.set(connection,false);delay.resolve();await first;
 assert.equal(f.initializations(),0);assert.equal(f.controller.enabled(),false);
});
test('opt-out during the support check prevents initialization too',async()=>{
 const support=deferred(),f=fixture({supported:()=>support.promise});
 const first=f.controller.set(connection,true);await Promise.resolve();
 await f.controller.set(connection,false);support.resolve(true);await first;
 assert.equal(f.initializations(),0);
});
test('opt-in, repeated activation and cross-tab opt-out honor latest preference without advertising',async()=>{
 const f=fixture();
 await Promise.all([f.controller.set(connection,true),f.controller.set(connection,true)]);
 assert.equal(f.initializations(),1);
 assert.deepEqual(f.events[0],['initialize',{config:{allow_google_signals:false,allow_ad_personalization_signals:false}}]);
 assert.deepEqual(f.events[1],['consent',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}]);
 f.external('no');await f.controller.refresh(connection);
 assert.deepEqual(f.events.slice(-2),[['collection',false],['consent',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}]]);
 assert.equal(f.controller.enabled(),false);
});
test('all course pages allow the exact Analytics tag source, without unsafe script directives',()=>{
 for(const name of ['index.html','uro.html','nutrition.html','integrated.html']){
  const html=readFileSync(new URL('../'+name,import.meta.url),'utf8');
  const script=html.match(/script-src ([^;]+);/)?.[1]||'';
  assert.ok(script.split(' ').includes('https://www.googletagmanager.com'),name);
  assert.doesNotMatch(script,/unsafe-inline|unsafe-eval|\*/);
 }
});
