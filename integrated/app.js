'use strict';
const $=id=>document.getElementById(id),main=$('main'),viewer=$('viewer');
const paths={
arrow:'M4 12h16m-7-7 7 7-7 7',
back:'M20 12H4m7-7-7 7 7 7',
right:'m9 6 6 6-6 6',
left:'m15 6-6 6 6 6',
filter:'M3 7h5m4 0h9M3 17h9m4 0h5M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m4 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
device:'M5 5h14v12H5zM2 20h20',
bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-2.7M15 7.5Q16.5 6 19 6h2m-3-3 3 3-3 3',
flag:'M5 21V4c6-4 8 4 15 0v11c-7 4-9-4-15 0',
target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0m-5 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
pin:'M4 14 14 4m-4-1 11 11M3 21l6-6m-7-3 10 10M12 5 5 12m14 0-7 7',
anatomy:'M9 4c1 3 1 7-1 10s-5 0-6 6m4 1q0-3 3-3C18 23 23 9 20 6q-3-4-6-1-1 1-1-2M11 17q6-1 7-7',
histology:'M5 21h15M8 21v-3m-5-1h10M14 2l4 2-5 10-4-2zM9 15l1-2m6-3a5 5 0 1 1-3 9',
pathology:'M9 3h6m-5 0v6l-6 10q-1 2 1 2h14q2 0 1-2L14 9V3M8 13q2-1 4 0t4 0m-3 4h.1',
microbiology:'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 6V2m-1 0h2m3 6 3-3m-1 7h4m0-1v2m-6 3 3 3m-7-1v4m-1 0h2m-5-6-3 3m1-7H2m0-1v2m6-5L5 5m5 7h.1m3.5-2h.1m-1.2 4h.1',

spot:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
layers:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5M2 16l10 5 10-5',
list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
chart:'M4 20v-7m8 7V4m8 16V9',
save:'M7 3h10a2 2 0 0 1 2 2v17l-7-5-7 5V5a2 2 0 0 1 2-2z',
moon:'M20.5 14a9 9 0 1 1-10.5-11A8 8 0 0 0 20.5 14z',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
cap:'m2 9 10-5 10 5-10 5z M6 11v5q6 5 12 0v-5M22 9v7',
paper:'M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M13 2v6h6M8 12h7M8 16h5',
slide:'M2 4h20M4 4v12h16V4m-8 12v5m-4 0 4-3 4 3',
play:'M6 4a1 1 0 0 1 1.5-.9l13 8a1 1 0 0 1 0 1.8l-13 8A1 1 0 0 1 6 20z',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
down:'m6 9 6 6 6-6',
repeat:'M19 7a8 8 0 1 0 1 9M19 3v5h-5',
x:'M6 6l12 12M6 18 18 6',
mistake:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v6m0 3v.3',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
check:'M4 12l5 5L20 6',pen:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zm10-10 4 4',
zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6M7 10h6m-3-3v6'
};
function ic(n,fill=false){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[n]+'" '+(fill?'fill="currentColor"':'')+'/></svg>'}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>n.toLocaleString('en-US'), letter=n=>String.fromCharCode(65+n);
const key='mf:medi4301:v1', P=['Final 2019','Final 2021','Final 2022','ICA 2013','ICA 2018','ICA 2020','ICA 2021','ICA practice · Mohammed','ICA guidance','ICA 2022','Integrated ICA 1','Final practice · Mohammed'];
const by=Object.fromEntries(Q.map(q=>[q.id,q])),kind=q=>q.o?'MCQ':'SAQ',series=q=>[7,11].includes(q.p)?'Practice':q.p<3?'Final':'ICA', unique=a=>[...new Set(a)];
const papers=unique(Q.map(q=>q.p)),units=Object.keys(D).sort((a,b)=>Number(+b>=50&&+b<60)-Number(+a>=50&&+a<60)),course=i=>i<100?'Integrated':i<200?'Alimentary':i<400?'Uro':'Nutrition';
// Main cases for Integrated Module II, in the course's teaching order.
// Each paper uses its own case numbering. Assign by stable question ID within
// the paper, keeping the original wording, detailed search terms and keys.
const mainCases=['Vomiting','Abdominal Pain','Urinary Retention','Failure to Thrive','Pregnancy','Cachexia'];
const caseOf=new Map();
function assignCases(p,groups){
 for(const [caseIndex,ranges] of groups.entries()){
  if(!ranges)continue;
  for(const span of ranges.split(',')){
   const [start,end=start]=span.split('-').map(Number);
   for(let n=start;n<=end;n++){
    const id=p+'-'+n;
    if(!by[id]||caseOf.has(id))throw Error('Check Integrated assignment '+id);
    caseOf.set(id,caseIndex)
   }
  }
 }
}
// Finals 2019, 2021, 2022
assignCases(0,['9-11','', '20-22','12-19','1-8,34-39','23-33,40-47,50']);
assignCases(1,['20,23,29','21,25-28','22,30-31','5,7-8,24','2-3,14-19','4,9-13,33']);
assignCases(2,['37,46','41-42','10-14,43-45','30-34,38-40','1-9,20-26','47-48']);
// ICA papers, with case changes where a patient re-presents for another problem.
assignCases(3,['7-15','16-20,26-30','','21,23-25']);
assignCases(4,['10-11,16-17','12-15,18','1-9']);
assignCases(5,['2-4,8','1','5-7,9']);
assignCases(6,['3,6','1,4','','','','2,5']);
assignCases(9,['3-5,8-9,17-18','1-2,6,10-11','12-16','','','7']);
assignCases(10,['5-9','10,12-18','19-25','','','11']);
// Student practice papers
assignCases(7,['1,10,16,18-19,22,25-32,61-63','3-4,6,8-9,12,14,23-24,52-60,66-68','2,11,13,17,21,33-48,64']);
assignCases(11,['','','','1-38','39-76','77-101']);
const caseName=q=>mainCases[caseOf.get(q.id)]||'';
const caseQuestions=Q.filter(q=>caseOf.has(q.id));

let user={saved:[],results:{},night:false,s:null},lost=false;
try{Object.assign(user,JSON.parse(localStorage.getItem(key)||'{}'))}catch{lost=true}
const init=()=>({scope:'All',type:'Both',p:[],cases:[],r:[],state:'All questions',search:''});
let f=init(),limit='10',random=true,route,page=0,origin='study';
const b=(action,label,cls='outline',extra='')=>'<button type="button" data-do="'+esc(action)+'" class="'+cls+'" '+extra+'>'+label+'</button>';
const heading=(name,label)=>'<h2 class="section-title">'+ic(name)+label+'</h2>';
const whenever=(ok,s)=>ok?s:'',hide=ok=>ok?'disabled':'',sum=a=>a.reduce((x,y)=>x+y,0);
const fullname=q=>esc(P[q.p]+' · '+q.n),markLabel=n=>n+' mark'+(n===1?'':'s'),max=q=>q.unscored?0:q.m?q.marks:1;
const title=i=>course(+i)+' · '+D[i];
const both=a=>a.filter(q=>q.m).length+' SAQs · '+a.filter(q=>q.o).length+' MCQs';
const saved=id=>user.saved.includes(id);
const state=q=>!(q.id in user.results)?'Unseen':user.results[q.id].score===null?'Reviewed':user.results[q.id].score===max(q)?'Full marks':'Needs work';
const tags={layers:'Practice',list:'Question bank',book:'Lectures',chart:'Progress'};
const fullBook=i=>Number(i)>=50&&Number(i)<60;
const allPages=i=>Object.keys(slideIndex).filter(r=>r.startsWith(i+'.'));
const hasQuestions=i=>Q.some(q=>q.r.some(r=>r.startsWith(i+'.')));
const cachedSlides=new Map();
async function readSlide(id){
 const pack=slideIndex[id];
 if(!cachedSlides.has(pack)){
  const response=await fetch('integrated/slides/'+pack+'.json');
  if(!response.ok)throw Error('Page file unavailable');
  const pages=await response.json();
  if(cachedSlides.size>=4)cachedSlides.delete(cachedSlides.keys().next().value);
  cachedSlides.set(pack,pages)
 }
 const content=cachedSlides.get(pack)[id];
 if(!content)throw Error('Page missing');
 return 'data:image/webp;base64,'+content
}
if(user.schemeVersion!==2){
 for(const id of ['7-16','11-39']){
  const prior=user.s?.data?.[id];
  if(prior?.done&&prior.pick!=null){
    prior.score=+(prior.pick===by[id].a);
    user.results[id]={score:prior.score}
  }else delete user.results[id]
 }
 user.schemeVersion=2;write()
}
function write(){try{localStorage.setItem(key,JSON.stringify(user));lost=false}catch{lost=true;$('toast').textContent='Storage unavailable. Keep this tab open to retain your answers.';$('toast').className='show'}}
function header(){
 document.documentElement.classList.toggle('dark',user.night);
 $('theme').innerHTML=ic(user.night?'sun':'moon');
 $('saved').innerHTML=ic('save',route==='saved')+'Saved <b>'+user.saved.length+'</b>';
 $('nav').innerHTML=['study','bank','lectures','progress'].map((k,i)=>'<a href="#'+k+'" class="'+((route===k||k==='study'&&['session','results'].includes(route))?'active':'')+'">'+ic(Object.keys(tags)[i])+Object.values(tags)[i]+'</a>').join('');
}
// Standalone items stay available when studying a paper, lecture or saved list.
function includeStandalone(){return f.p.length||f.r.length||route==='saved'||f.state==='Saved'||route==='bank'&&f.review&&['Needs work','Unseen'].includes(f.state)}
function match(q,ignoreCase=false){
 if(!ignoreCase){
  if(f.cases.length&&!f.cases.includes(caseOf.get(q.id)))return false;
  if(!f.cases.length&&!includeStandalone()&&!caseOf.has(q.id))return false;
 }
 return (route!=='saved'||saved(q.id))&&(f.scope==='All'||f.scope===series(q))&&(f.type==='Both'||kind(q)===f.type)&&(!f.p.length||f.p.includes(q.p))&&(!f.r.length||q.r.some(r=>f.r.includes(r.split('.')[0])))&&(f.state==='All questions'||f.state==='Saved'&&saved(q.id)||state(q)===f.state)&&(!f.search||[q.c,q.q,q.t,caseName(q),P[q.p],q.n,...(q.o||[])].join(' ').toLowerCase().includes(f.search.toLowerCase().trim()))
}
const pool=()=>Q.filter(q=>match(q)),options=(a,v)=>a.map(x=>'<option '+(v===x?'selected':'')+'>'+esc(x)+'</option>').join('');
const labels={p:'Papers',r:'Lectures & readings'},choices={p:papers,r:units},label=(k,v)=>k==='p'?P[v]:k==='r'?title(v):v;
function tabs(k,a){return '<div class="tabs">'+a.map(v=>b('set:'+k+':'+v,v,f[k]===v?'selected':'','aria-pressed="'+(f[k]===v)+'"')).join('')+'</div>'}
function renderCases(){
 const counts=mainCases.map(()=>0);
 for(const q of Q)if(caseOf.has(q.id)&&match(q,true))counts[caseOf.get(q.id)]++;
 const scope=includeStandalone()&&!f.cases.length?'All matching questions':f.cases.length?f.cases.length+' selected':'All six cases';
 return '<div class="split"><h3 id="caseTitle">Main cases</h3><small>'+scope+'</small></div><div class="casegrid" role="group" aria-labelledby="caseTitle">'+mainCases.map((name,i)=>{
  const on=f.cases.includes(i);
  return b('case:'+i,'<span>'+name+'</span><span class="casecount">'+counts[i]+'</span>','casebtn','aria-pressed="'+on+'" aria-label="'+name+', '+counts[i]+' questions" '+hide(!on&&!counts[i]))
 }).join('')+'</div>'
}
function caseProgress(){
 return '<section class="card stack impapers">'+heading('layers','Main cases')+mainCases.map((name,i)=>{
  const items=caseQuestions.filter(q=>caseOf.get(q.id)===i);
  const done=items.filter(q=>q.id in user.results).length;
  return '<div><div class="split">'+b('browseCase:'+i,name,'link')+'<small>'+done+' / '+items.length+'</small></div>'+bar(done,items.length)+'</div>'
 }).join('')+'</section>'
}

function filters(){
 return '<div id="casePicker">'+renderCases()+'</div><div class="imfilters">'+tabs('scope',['All','ICA','Final','Practice'])+tabs('type',['Both','MCQ','SAQ'])+'</div><div class="impicks">'+Object.keys(labels).map(k=>b('pick:'+k,ic({p:'paper',r:'book'}[k])+esc(f[k].length===0?labels[k]:f[k].length===1?label(k,f[k][0]):labels[k]+' ('+f[k].length+')')+ic('down'),'outline'+(f[k].length?' chosen':''))).join('')+'</div><div class="split"><select aria-label="Filter by progress" id="state">'+options(['All questions','Unseen','Needs work','Full marks','Reviewed','Saved'],f.state)+'</select>'+b('clear','Clear filters','link')+'</div>'+whenever(f.search&&route==='study','<small>Search · '+esc(f.search)+'</small>')
}
function pick(k){
 const dlg=$('subjectDialog'),a=choices[k].filter(i=>(k!=='r'||hasQuestions(i))&&(k!=='p'||f.scope==='All'||f.scope===series({p:i})));
 dlg.innerHTML='<div class="split"><h2 id="subjectTitle">'+labels[k]+'</h2>'+b('close',ic('x'),'iconbtn','aria-label="Close"')+'</div><input id="match" class="imfind" type="search" placeholder="Search" aria-label="Search filters"><div class="picklist">'+a.map((v,i)=>'<label><input type="checkbox" value="'+i+'" '+(f[k].includes(v)?'checked':'')+'>'+esc(label(k,v))+'</label>').join('')+'</div><div class="split">'+b('deselect','Clear selection','link')+b('apply','Apply','primary')+'</div>';
 dlg.querySelector('#match').oninput=e=>dlg.querySelectorAll('label').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
 dlg.querySelector('[data-do="deselect"]').onclick=()=>dlg.querySelectorAll('input:checked').forEach(i=>i.checked=false);
 dlg.querySelector('[data-do="apply"]').onclick=()=>{f[k]=[...dlg.querySelectorAll('input:checked')].map(i=>a[i.value]);dlg.close();page=0;draw()};
 dlg.showModal()
}
function artwork(){return `<svg class="imart" aria-hidden="true" viewBox="0 0 440 206" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="clip" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#9a84e4"/><stop offset="1" stop-color="#544197"/></linearGradient><linearGradient id="silver"><stop stop-color="#eeeaff"/><stop offset=".47" stop-color="#afa5d8"/><stop offset="1" stop-color="#7e70b5"/></linearGradient><filter id="sh"><feDropShadow dx="2" dy="6" stdDeviation="5" flood-color="#503b92" flood-opacity=".22"/></filter></defs>
<g stroke="#9385cc" opacity=".45" stroke-width="1"><ellipse cx="230" cy="110" rx="167" ry="70" transform="rotate(-14 230 110)"/><ellipse cx="220" cy="100" rx="185" ry="86" transform="rotate(14 220 100)" stroke-dasharray="4 5"/></g>
<path d="M16 109h46l10-18 10 40 13-66 15 50 7-6h290" stroke="#9481d4" stroke-width="2"/>
<g transform="rotate(-10 207 106)" filter="url(#sh)"><rect x="136" y="18" width="142" height="180" rx="14" fill="url(#clip)" stroke="#6048aa"/><rect x="145" y="26" width="124" height="161" rx="7" fill="#fffdf9" stroke="none"/><rect x="178" y="13" width="58" height="22" rx="6" fill="url(#silver)" stroke="#7668ac"/><circle cx="207" cy="19" r="6" fill="#e5ddfe" stroke="#7668ac"/>
<path d="M169 49v21m-10-10h20" stroke="#795bd2" stroke-width="7"/><path d="M193 55h57m-57 10h40M185 91h60m-60 21h46m-46 21h57m-57 21h32" stroke="#cbc4e3" stroke-width="5"/>
<path d="M160 90l4 5 9-11m-13 27 4 5 9-11m-13 27 4 5 9-11m-13 27 4 5 9-11" stroke="#308e82" stroke-width="3.5"/></g>
<g transform="rotate(14 319 100)" filter="url(#sh)"><path d="M324 123c0 73-68 83-78 38-6-27 28-43 13-67" stroke="#463675" stroke-width="10"/><path d="M324 122c0 73-68 83-78 38-6-27 28-43 13-67" stroke="#7861bb" stroke-width="4"/>
<path d="M308 31c-39-21-17 97 16 91s56-107 20-91" stroke="#645399" stroke-width="8"/><path d="M308 31c-34-18-18 47-11 58m47-58c30-13 13 47 6 58" stroke="url(#silver)" stroke-width="6"/><path d="M304 29l7 3m37-3-7 3" stroke="#41306e" stroke-width="11"/><circle cx="258" cy="87" r="21" fill="url(#silver)" stroke="#574687"/><circle cx="258" cy="87" r="15" fill="#7363a8" stroke="#fff"/><circle cx="258" cy="87" r="8" fill="url(#silver)" stroke="#4d3e80"/></g></svg>`}
const bar=(v,total)=>'<div class="imbar"><div style="width:'+100*v/(total||1)+'%"></div></div>';
function study(){
 let a=pool(),s=user.s,done=Q.filter(q=>q.id in user.results).length;
 main.innerHTML='<section class="hero">'+artwork()+'<div class="label">'+ic('cap')+' MEDI 4301</div><h1>Integrated Module II</h1><div class="imdata"><span>'+ic('layers')+Q.length+' questions</span><span>'+ic('list')+Q.filter(q=>q.o).length+' MCQs</span><span>'+ic('pen')+Q.filter(q=>q.m).length+' SAQs</span></div></section>'+
 (s&&!s.finished?'<div class="card split imresume"><div><b>Continue practice</b><p class="muted">Question '+(s.at+1)+' of '+s.ids.length+'</p></div>'+b('resume','Resume '+ic('arrow'),'outline')+'</div>':'')+
 '<div class="grid"><section class="card stack"><div class="split">'+heading('filter','Build a session')+'<span class="imchip">'+a.length+' available</span></div>'+filters()+
 '<div class="split imsize"><label>Questions <select id="limit">'+options(['5','10','20','30','50','All'],limit)+'</select></label><label><input id="random" type="checkbox" '+(random?'checked':'')+'> Shuffle</label></div>'+
 b('start',ic('play')+' Start practice · '+(limit==='All'?a.length:Math.min(+limit,a.length)),'primary',hide(!a.length))+
 '<small>'+(!a.length?'No questions match these filters.':both(a)+' available'+(f.scope==='Practice'?' · Student-written practice sets':''))+'</small></section>'+
 '<div class="side"><section class="card stack"><div class="split">'+heading('chart','Your progress')+b('progress',ic('right'),'iconbtn','aria-label="See progress"')+'</div><div><div class="split"><span><strong>'+done+'</strong> <small>of '+Q.length+' reviewed</small></span><b class="active">'+(done&&done*100<Q.length?'&lt;1':Math.round(done*100/Q.length))+'%</b></div>'+bar(done,Q.length)+'</div><div class="split">'+b('focus:SAQ',ic('pen')+' SAQs only','link')+b('focus:Needs work','Needs work '+ic('right'),'link')+'</div></section>'+
 '<section class="card stack">'+heading('book','Short answers')+'<p class="muted">Write your answer, then reveal the marking scheme. Tick each point you covered. Paper totals are labelled, and the remaining marks are for practice.</p>'+b('info','Read the ICA guidance '+ic('right'),'link')+b('library',ic('book')+' Browse 10 course PDFs','outline')+'</section></div></div>'+
 '<section class="card stack impapers">'+heading('paper','Browse papers')+'<small>Full papers include standalone questions outside the six main cases.</small>'+'<div class="implist">'+papers.map(p=>{let z=Q.filter(q=>q.p===p);return b('paper:'+p,'<span>'+esc(P[p])+'<small>'+both(z)+'</small></span>'+ic('right'),'outline')}).join('')+'</div><small>ICA 2022 skips Q17 in the scan. Final 2022 contains 34 MCQs and 14 SAQs. Student recalls may have incomplete wording. Open the original page after answering to compare.</small></section>'
}
function list(){
 const a=pool(),at=page*20;
 $('found').innerHTML='<div class="split"><b>'+a.length+(a.length===1?' question':' questions')+'</b>'+b('all','Practise selection '+ic('play'),'outline',hide(!a.length))+'</div>'+a.slice(at,at+20).map(q=>b('open:'+q.id,'<span><small>'+fullname(q)+' · '+kind(q)+(caseName(q)?' · '+esc(caseName(q)):'')+'</small>'+esc(q.q)+'<small>'+state(q)+(saved(q.id)?' · Saved':'')+'</small></span>'+ic('right'),'imline')).join('')+(a.length?'<div class="split">'+b('page:-1','Previous','outline',hide(!page))+'<small>Page '+(page+1)+' of '+Math.ceil(a.length/20)+'</small>'+b('page:1','Next','outline',hide(at+20>=a.length))+'</div>':'<p class="muted">No matches. '+(route==='saved'?'Use the bookmark on a question to save it.':'Try clearing your filters.')+'</p>')
}
function bank(){
 main.innerHTML='<div class="sectionhead"><h1>'+(route==='saved'?'Saved questions':'Question bank')+'</h1></div><div class="card stack"><input class="imfind" id="search" placeholder="Search cases, questions or options" aria-label="Search questions" type="search" value="'+esc(f.search)+'">'+filters()+'</div><div class="card stack impapers" id="found"></div>';list();
 $('search').oninput=e=>{f.search=e.target.value;page=0;$('casePicker').innerHTML=renderCases();list()}
}
function lectures(){
 main.innerHTML='<div class="sectionhead"><div><h1>Lectures & readings</h1><p>Browse 10 complete Integrated PDFs and the pages linked to questions across all four courses.</p></div></div><section class="card stack"><input type="search" id="search" class="imfind" placeholder="Search teaching materials" aria-label="Search teaching materials"><div id="lect"></div></section>';
 function show(){let html='';for(let i of units){
  if(!title(i).toLowerCase().includes($('search').value.toLowerCase()))continue;
  let a=Q.filter(q=>q.r.some(r=>r.startsWith(i+'.'))),refs=unique(a.flatMap(q=>q.r).filter(r=>r.startsWith(i+'.'))).sort((x,y)=>+x.split('.')[1]-y.split('.')[1]);
  const complete=fullBook(i);
  html+='<div class="split imlecture"><div><small>'+course(i)+' · '+(complete?allPages(i).length+' pages · Complete PDF':refs.length+' linked page'+(refs.length===1?'':'s'))+'</small><h3>'+esc(D[i])+'</h3></div><div class="row">'+(complete?b('full:'+i,'Open PDF','link'):'')+(refs.length?b('docs:'+i,complete?'Linked pages':'View pages','link')+b('lec:'+i,a.length+(a.length===1?' question':' questions'),'outline'):'<small>Reading only</small>')+'</div></div>'
 }$('lect').innerHTML=html||'No matching materials.'}
 $('search').oninput=show;show()
}
function refs(q){
 const groups=unique(q.r.map(r=>r.split('.')[0]));
 return '<section class="stack imrefs"><h3>Supporting material</h3>'+groups.map(u=>{
  let links=q.r.filter(r=>r.startsWith(u+'.'));
  const note=fullBook(u)?' · Slides & notes':Number(u)<50&&!localPages?' · Local file':'';
  return '<div class="imgroup"><div><small>'+course(u)+note+'</small><h3>'+esc(D[u])+'</h3></div><div class="row">'+links.map(r=>b('view:'+q.r.indexOf(r),'Page '+r.split('.')[1],'imref','aria-label="'+esc(D[u])+' page '+r.split('.')[1]+'"')).join('')+'</div></div>'
 }).join('')+(q.r.length?'':'<small>No matching teaching slide identified. Use the paper and any additional reading below.</small>')+
 (q.links||[]).map((url,i)=>'<a class="imsource" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+ic('book')+'<span><small>Additional reading '+(i+1)+'</small>'+esc(new URL(url).hostname.replace(/^www\./,''))+'</span>↗</a>').join('')+
 b('original',ic('paper')+'<span><small>Original paper · Page '+q.page+(localPages?'':' · Local file')+'</small>'+esc(P[q.p])+'</span>'+ic('right'),'imsource')+'</section>'
}
function scheme(q,z){
 let unit=q.marks/q.m.length;
 return '<div class="imfeedback stack"><div class="split"><h2>Marking scheme</h2><b class="active" id="score">'+(z.ticks||[]).length*unit+' / '+q.marks+'</b></div><small>'+(q.printed?'Paper total · Suggested point breakdown':'Suggested practice marks')+' · Tick the points you covered. Equivalent wording counts.</small>'+
 '<div>'+q.m.map((m,i)=>'<label class="impoint"><input type="checkbox" data-mark="'+i+'" '+(z.ticks.includes(i)?'checked':'')+'><span>'+esc(m)+'</span><b>+'+unit+'</b></label>').join('')+'</div><div><h3>Explanation</h3><p>'+esc(q.x)+'</p></div>'+
 (q.unscored?'<small>Review only. Marks here do not count towards the session score.</small>':'')+
 (z.done?'<small>Marked · You can still adjust the points.</small>':b('grade',q.unscored?'Mark as reviewed':'Save marks','primary'))+'</div>'
}
const current=()=>by[user.s.ids[user.s.at]],record=()=>user.s.data[current().id]||={ticks:[]};
const accepted=q=>q.accepted||[q.a];
const correct=(q,z)=>accepted(q).includes(z.pick);
function mcq(q,z){
 return '<div class="imopts">'+q.o.map((o,i)=>{
  let result=z.done&&!q.unscored?(accepted(q).includes(i)?' good':z.pick===i?' bad':''):z.pick===i?' chosen':'';
  return b('opt:'+i,'<b>'+letter(i)+'</b><span>'+esc(o)+'</span>'+(z.pick===i?ic('check'):''),'imopt'+result,hide(z.done)+' aria-pressed="'+(z.pick===i)+'"')
 }).join('')+'</div>'+(z.done?'<section class="imfeedback"><h3 class="'+(q.unscored?'':correct(q,z)?'positive':'negative')+'">'+(q.unscored?'Review only':(correct(q,z)?'Correct':'Incorrect')+' · '+accepted(q).map(i=>letter(i)+'. '+esc(q.o[i])).join(' or '))+'</h3><p>'+esc(q.x)+'</p></section>':b('check',q.unscored?'Show explanation':'Check answer','primary',hide(z.pick==null&&!q.unscored)))
}
function session(){
 let s=user.s,q=current(),z=record(),shown=z.done||z.reveal,marked=s.ids.filter(id=>s.data[id]?.done).length;
 main.innerHTML='<div class="split imtop">'+b('exit',ic('back')+' Leave session','link')+'<small>Question '+(s.at+1)+' of '+s.ids.length+'</small>'+b('finish','End session','link')+'</div>'+bar(s.at+1,s.ids.length)+
 '<div class="impractice"><section class="card stack"><div class="split"><div class="row"><span class="imchip">'+kind(q)+'</span><small>'+fullname(q)+'</small></div>'+b('save',ic('save',saved(q.id)),'iconbtn'+(saved(q.id)?' active':''),'aria-label="Bookmark question" aria-pressed="'+saved(q.id)+'"')+'</div>'+
 (q.note||q.unscored?'<small class="imnote">'+esc(q.note||'Review only · Uncertain question or key')+'</small>':'')+
 (q.c?'<div class="imcase">'+esc(q.c)+'</div>':'')+'<h2 class="imprompt">'+esc(q.q)+'</h2>'+
 (q.m?'<label class="stack"><span class="split"><b>Your answer</b><small>'+markLabel(q.marks)+(q.printed?' · Paper total':' · Practice')+'</small></span><textarea id="answer" rows="6" placeholder="Write your key points here…" '+(shown?'readonly':'')+'>'+esc(z.text)+'</textarea></label>'+
 (shown?scheme(q,z):b('reveal',ic('list')+' Reveal marking scheme','primary')):mcq(q,z))+
 (shown?refs(q)+b('redo',ic('repeat')+' Try again','link'):'')+
 '<div class="split imfoot">'+b('move:-1',ic('left')+' Previous','outline',hide(!s.at))+b('move:1',s.at===s.ids.length-1?'Review session':(z.done||z.ticks?.length?'Next':'Skip')+ic('right'),'primary')+'</div></section>'+
 '<aside class="card stack"><div class="split"><h3>Session</h3><small>'+marked+' / '+s.ids.length+' marked</small></div><div class="imnums">'+s.ids.map((id,i)=>{
 let v=s.data[id];return b('jump:'+i,''+(i+1),'imnum'+(s.at===i?' here':'')+(v?.done?v.score===null?' neutral':v.score===max(by[id])?' good':' bad':''),'aria-label="Question '+(i+1)+'"')
 }).join('')+'</div><small>'+(lost?'Storage unavailable. Keep this tab open.':'Answers and progress saved on this device.')+'</small></aside></div>';
 let answer=$('answer');if(answer)answer.oninput=()=>{z.text=answer.value;write()};
 const here=main.querySelector('.here');here.parentElement.scrollTop=Math.max(0,here.offsetTop-110)
}
function commit(){
 const q=current(),z=record();
 z.done=true;z.score=q.unscored?null:q.m?z.ticks.length*q.marks/q.m.length:+correct(q,z);
 user.results[q.id]={score:z.score};write()
}
function advance(i){
 if(current().m&&record().reveal&&!record().done&&record().ticks.length)commit();
 if(i>=user.s.ids.length)return go('results');
 user.s.at=Math.max(0,i);write();go('session')
}
function launch(a,at=0){
 if(!a.length)return;
 if(user.s&&!user.s.finished&&Object.keys(user.s.data).some(id=>{const z=user.s.data[id];return z.done||z.reveal||z.text||z.pick!=null})&&!confirm('Start a new session? Your marked scores and bookmarks will stay. This replaces the current session and its draft answers.'))return;
 origin=route;user.s={ids:a.map(q=>q.id),at,data:{},finished:false};write();go('session')
}
function progress(inSession=false){
 const s=user.s,res=inSession?s.data:user.results,qs=inSession?s.ids.map(id=>by[id]):Q;
 const done=qs.filter(q=>inSession?res[q.id]?.done:!!res[q.id]),scored=done.filter(q=>!q.unscored),got=sum(scored.map(q=>res[q.id].score)),total=sum(scored.map(max)),miss=qs.filter(q=>!res[q.id]||inSession&&!res[q.id].done),wrong=scored.filter(q=>res[q.id].score<max(q));
 main.innerHTML='<div class="sectionhead"><h1>'+(inSession?'Session review':'Your progress')+'</h1></div><div class="card stack"><div class="split"><h2>'+done.length+' of '+qs.length+' reviewed</h2><b class="active">'+got+' / '+total+' marks</b></div>'+bar(done.length,qs.length)+'<small>Scores include marked attempts only. '+(done.length-scored.length)+' review-only questions excluded. '+(inSession?'':'Your latest result for each question is saved on this device.')+'</small><div class="row">'+
 (inSession?(miss.length?b('jump:'+qs.indexOf(miss[0]),'Continue unanswered','outline'):'')+b('complete','Finish session','primary'):b('focus:Needs work','Practise missed questions','primary',hide(!wrong.length))+b('focus:Unseen','Unseen questions','outline',hide(!miss.length)))+'</div></div>'+
 (inSession?'':caseProgress())+'<div class="card stack impapers">'+(inSession?qs.map((q,i)=>b('jump:'+i,'<span><small>'+fullname(q)+' · '+(res[q.id]?.done?q.unscored?'Reviewed':res[q.id].score+' / '+max(q):'Unmarked')+'</small>'+esc(q.q)+'</span>'+ic('right'),'imline')).join(''):heading('paper','Papers')+papers.map(p=>{
 const a=qs.filter(q=>q.p===p),z=done.filter(q=>q.p===p);return '<div><div class="split">'+b('paper:'+p,esc(P[p]),'link')+'<small>'+z.length+' / '+a.length+'</small></div>'+bar(z.length,a.length)+'</div>'
 }).join(''))+'</div>'
}
let gallery=[],slide=0,localPages=null;
let backRefs=null;
function showPages(a,i=0){backRefs=null;gallery=a;slide=i;showPage()}
function openFull(u,n=1){
 if(viewer.open&&!backRefs&&gallery.length!==allPages(u).length)backRefs={gallery,slide};
 if(!viewer.open)backRefs=null;
 gallery=allPages(u);slide=n-1;showPage()
}
function showPage(){
 const id=gallery[slide],[u,n]=id.split('.'),isPaper=u[0]==='p',caption=isPaper?P[+u.slice(1)]:title(u);
 viewer.innerHTML='<div class="split"><h3>'+esc(caption)+' · Page '+n+'</h3>'+b('close',ic('x'),'iconbtn','aria-label="Close viewer"')+'</div><div class="viewer" id="surface"></div><div class="split">'+b('turn:-1',ic('left'),'outline','aria-label="Previous page" '+hide(!slide))+'<small>'+(slide+1)+' / '+gallery.length+'</small>'+b('zoom',ic('zoom')+' Zoom','outline')+b('turn:1',ic('right'),'outline','aria-label="Next page" '+hide(slide===gallery.length-1))+'</div>';
 if(!viewer.open)viewer.showModal();
 const box=$('surface'),img=new Image();img.alt=caption+' · Page '+n;
 img.onclick=()=>box.classList.toggle('zoom');
 img.onerror=()=>{box.textContent='Page unavailable. See '+caption+', page '+n+'.'};
 if(+u>=100){let [prefix,offset]=+u>=400?['nutrition/',400]:+u>=200?['uro/',200]:['',100];img.src=prefix+'pages/'+(+u-offset)+'-'+n+'.webp';box.append(img);return}
 if(fullBook(u)){
  const all=allPages(u);
  const header=viewer.querySelector('h3');
  const buttons=document.createElement('div');
  buttons.className='row imreading';
  buttons.innerHTML='<label>PDF page <select id="readPage" aria-label="Go to PDF page">'+options(all.map(k=>k.split('.')[1]),n)+'</select> of '+all.length+'</label>'+(gallery.length!==all.length?b('full:'+u+':'+n,'Browse full PDF','link'):'')+(backRefs?b('backrefs','Back to references','link'):'');
  header.parentElement.after(buttons);
  $('readPage').onchange=e=>openFull(u,+e.target.value);
  box.innerHTML='<p class="imwait">Opening page…</p>';
  readSlide(id).then(src=>{if(!box.isConnected)return;img.src=src;box.replaceChildren(img)}).catch(()=>{box.innerHTML='<p class="imwait">This page could not load. '+b('retry','Retry','link')+'</p>'});
  return
 }
 const data=localPages?.[id];
 if(data){img.src='data:image/webp;base64,'+data;box.append(img);return}
 viewer.querySelector('[data-do="zoom"]').hidden=true;
 box.innerHTML='<section class="stack imprivate"><h3>'+esc(caption)+'</h3><strong>Page '+n+'</strong><p>To view the original images here, choose Medfolio-Integrated-Pages.json. The file stays in this tab on your device.</p><button class="outline" id="chooseFile">Choose page file</button><input id="file" type="file" accept=".json" hidden><small id="loaderror" role="status"></small></section>';
 $('chooseFile').onclick=()=>$('file').click();
 $('file').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;let data=JSON.parse(await file.text());if(!Object.keys(plates).every(k=>typeof data[k]==='string'&&data[k].startsWith('UklGR')))throw Error();localPages=data;showPage()}catch{$('loaderror').textContent='Choose the matching Integrated page file.'}}
}
function draw(){
 route=location.hash.slice(1)||'study';
 if(!['bank','lectures','progress','session','results','saved','study'].includes(route)||['session','results'].includes(route)&&!user.s)route='study';
 if(route==='session'&&user.s.finished)route='results';
 if(['saved','bank'].includes(route)&&page*20>=pool().length)page=0;
 header();({study,bank,lectures,saved:bank,session,results:()=>progress(true),progress:()=>progress()})[route]();
 if($('limit'))$('limit').onchange=e=>limit=e.target.value;
 if($('random'))$('random').onchange=e=>random=e.target.checked;
 if($('state'))$('state').onchange=e=>{f.state=e.target.value;page=0;draw()}
}
function routeChange(){if(viewer.open)viewer.close();$('subjectDialog').close();draw();window.scrollTo(0,0)}
function go(k){if(location.hash==='#'+k)routeChange();else location.hash=k}
function reset(){page=0;f=init()}
$('theme').onclick=()=>{user.night=!user.night;write();header()};
$('saved').onclick=()=>{reset();go('saved')};
window.addEventListener('hashchange',routeChange);
document.addEventListener('change',e=>{
 if(e.target.dataset.mark===undefined)return;
 const z=record(),v=+e.target.dataset.mark,q=current();
 z.ticks=e.target.checked?[...z.ticks,v]:z.ticks.filter(i=>i!==v);
 $('score').textContent=(z.ticks.length*q.marks/q.m.length)+' / '+q.marks;
 if(z.done)commit();else write();
 const next=main.querySelector('[data-do="move:1"]');
 if(next&&user.s.at!==user.s.ids.length-1)next.innerHTML=(z.done||z.ticks.length?'Next':'Skip')+ic('right')
});
document.addEventListener('keydown',e=>{
 if(!viewer.open||e.target.tagName==='SELECT'||e.target.tagName==='INPUT')return;
 if((e.key==='ArrowRight'&&slide+1<gallery.length)||(e.key==='ArrowLeft'&&slide>0)){
  e.preventDefault();slide+=e.key==='ArrowRight'?1:-1;showPage()
 }
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-do]');if(!el||el.disabled)return;
 const [action,v,w]=el.dataset.do.split(':'),s=user.s;
 const refresh=()=>{write();session()};
 switch(action){
 case 'close':el.closest('dialog').close();break;
 case 'zoom':$('surface').classList.toggle('zoom');break;
 case 'turn':slide+=Number(v);showPage();break;
 case 'original':{let q=current();showPages(Array.from({length:paperPages[q.p]},(_,i)=>'p'+q.p+'.'+(i+1)),+q.page-1);break}
 case 'info':{
 const d=$('subjectDialog');
 d.innerHTML='<section class="stack iminfo"><div class="split"><h2 id="subjectTitle">Writing an SAQ</h2>'+b('close',ic('x'),'iconbtn','aria-label="Close"')+'</div><p>The uploaded ICA guidance recommends brief keywords and arrows for mechanism questions. Include each link in the chain.</p><ul><li>Start with the trigger in the case.</li><li>Name the relevant mediator or receptor.</li><li>Trace the pathway to the target.</li><li>Connect the response to the clinical finding.</li></ul><p>For example, gut irritation → serotonin release → vagal 5-HT₃ signalling → medullary vomiting network → vomiting.</p><small>ICA Information · pp. 2–3. Format and coverage can vary by year.</small>'+b('guide','View original guidance','outline')+'</section>';
 d.showModal();break}
 case 'guide':$('subjectDialog').close();showPages(['p8.1','p8.2','p8.3']);break;
 case 'view':showPages(current().r,+v);break;
 case 'full':openFull(v,Number(w)||1);break;
 case 'retry':showPage();break;
 case 'backrefs':showPages(backRefs.gallery,backRefs.slide);break;
 case 'docs':showPages(unique(Q.flatMap(q=>q.r).filter(r=>r.startsWith(v+'.'))).sort((x,y)=>+x.split('.')[1]-y.split('.')[1]));break;
 case 'case':{
  const i=Number(v);
  f.cases=f.cases.includes(i)?f.cases.filter(j=>j!==i):[...f.cases,i];
  page=0;draw();break
 }
 case 'browseCase':reset();f.cases=[+v];go('bank');break;
 case 'set':f[v]=w;if(v==='scope')f.p=[];page=0;draw();break;
 case 'pick':pick(v);break;
 case 'clear':reset();draw();break;
 case 'paper':reset();f.p=[+v];go('bank');break;
 case 'lec':reset();f.r=[v];go('bank');break;
 case 'focus':reset();if(v==='SAQ')f.type=v;else{f.state=v;f.review=true}go('bank');break;
 case 'page':page+=+v;list();window.scrollTo(0,0);break;
 case 'progress':go('progress');break;
 case 'library':go('lectures');break;
 case 'start':{let a=pool();if(random)for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}launch(a.slice(0,limit==='All'?a.length:+limit));break}
 case 'all':launch(pool());break;
 case 'open':{let a=pool();launch(a,a.indexOf(by[v]));break}
 case 'resume':go('session');break;
 case 'exit':go(origin);break;
 case 'opt':record().pick=+v;refresh();break;
 case 'check':commit();session();break;
 case 'reveal':record().reveal=true;refresh();main.querySelector('.imfeedback').scrollIntoView({block:'nearest'});break;
 case 'grade':commit();session();break;
 case 'save':{let id=current().id;user.saved=saved(id)?user.saved.filter(x=>x!==id):[...user.saved,id];write();header();el.innerHTML=ic('save',saved(id));el.classList.toggle('active',saved(id));el.setAttribute('aria-pressed',saved(id));break}
 case 'redo':delete s.data[current().id];refresh();window.scrollTo(0,0);break;
 case 'move':advance(s.at+Number(v));break;
 case 'jump':s.finished=false;advance(+v);break;
 case 'finish':advance(s.ids.length);break;
 case 'complete':s.finished=true;write();reset();go('study');break;
 }
});
draw();
