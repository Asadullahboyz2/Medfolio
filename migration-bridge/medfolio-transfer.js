'use strict';
// Deploy these three files on the ORIGINAL Medfolio origin only after approval.
const target='https://asadullahboyz2.github.io';
const keys=['mf:medi4303:v1','mf:medi4303:spot:v1','mf:medi4304:v1','mf:medi4305:v1','mf:medi4301:v1',...Array.from({length:3},(_,i)=>'mf:medi4304:mock-v1:'+i)];
const $=id=>document.getElementById(id);const progress={};let readError=false;
for(const key of keys){try{const raw=localStorage.getItem(key);if(raw&&new TextEncoder().encode(raw).length<=600000)progress[key]=JSON.parse(raw)}catch{readError=true}}
const count=Object.keys(progress).length;
const payload={format:'medfolio-progress-v1',progress};
let nonce='';try{nonce=decodeURIComponent(location.hash.slice(1))}catch{}
const validNonce=/^[0-9a-f-]{36}$/i.test(nonce);
$('summary').textContent=count?count+' study data sets found in this browser.'+(readError?' Some data could not be read.':''):'No recognised study progress was found in this browser. Use the browser where you studied.';
$('send').disabled=!(count&&window.opener&&validNonce);
$('download').disabled=!count;
$('send').onclick=()=>{if(!window.opener||!validNonce)return;window.opener.postMessage({type:'medfolio-progress-v1',nonce,payload},target);$('send').disabled=true;$('status').textContent='Transfer sent. Return to the new Medfolio tab and confirm the import.'};
$('download').onclick=()=>{const blob=new Blob([JSON.stringify(payload)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='medfolio-progress-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='Backup created. Keep it private and import it into your Medfolio account.'};
