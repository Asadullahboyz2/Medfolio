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
GIReadings.im(D,Q);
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
 $('theme').title=user.night?'Switch to light mode':'Switch to dark mode';
 $('saved').className=route==='saved'?'active':'';
 $('saved').ariaLabel='Saved items ('+user.saved.length+')';
 $('nav').innerHTML=['study','bank','lectures','progress'].map((k,i)=>{
  const active=route===k||k==='study'&&['session','results'].includes(route);
  return '<a href="#'+k+'" '+(active?'class="active" aria-current="page"':'')+'>'+ic(Object.keys(tags)[i])+(k==='bank'?'<span class="full">Question bank</span><span class="short">Bank</span>':Object.values(tags)[i])+'</a>'
 }).join('');
}
// Standalone items stay available when studying a paper, lecture or saved list.
function includeStandalone(f){return route==='bank'&&f.all||f.p.length||f.r.length||route==='saved'||f.state==='Saved'||route==='bank'&&f.review&&['Needs work','Unseen'].includes(f.state)}
function match(q,filters=f){
  if(filters.cases.length&&!filters.cases.includes(caseOf.get(q.id)))return false;
  if(!filters.cases.length&&!includeStandalone(filters)&&!caseOf.has(q.id))return false;
 return (route!=='saved'||saved(q.id))&&(filters.scope==='All'||filters.scope===series(q))&&(filters.type==='Both'||kind(q)===filters.type)&&(!filters.p.length||filters.p.includes(q.p))&&(!filters.r.length||q.r.some(r=>filters.r.includes(r.split('.')[0])))&&(filters.state==='All questions'||filters.state==='Saved'&&saved(q.id)||state(q)===filters.state)&&(!filters.search||[q.c,q.q,q.t,caseName(q),P[q.p],q.n,...(q.o||[])].join(' ').toLowerCase().includes(filters.search.toLowerCase().trim()))
}
const pool=()=>Q.filter(q=>match(q)),options=(a,v)=>a.map(x=>'<option '+(v===x?'selected':'')+'>'+esc(x)+'</option>').join('');
const groups={cases:mainCases.map((_,i)=>i),p:papers,r:units.filter(hasQuestions)};
const captions={cases:'cases',p:'papers',r:'lectures'};
const icons={cases:'layers',p:'paper',r:'book'};
const optionName=(k,v)=>k==='cases'?mainCases[v]:k==='p'?P[v]:title(v);
const groupKeys=Object.keys(groups);
const exams=['All','ICA','Final','Practice'],types=['Both','MCQ','SAQ'],states=['All questions','Unseen','Needs work','Full marks','Reviewed','Saved'];
const display=v=>v==='All'?'All exams':v;
const selectBox=(key,name,values,val)=>'<div class="select"><select id="'+key+'" aria-label="'+name+'">'+values.map(v=>'<option value="'+v+'" '+(v===val?'selected':'')+'>'+display(v)+'</option>').join('')+'</select>'+ic('down')+'</div>';
const choose=(k,values,cls='chooser')=>'<div class="'+cls+'">'+values.map(v=>b('set:'+k+':'+v,k==='scope'?display(v):v,f[k]===v?'selected':'','aria-pressed="'+(f[k]===v)+'"')).join('')+'</div>';
function picker(k){
 const a=f[k],t=captions[k],name=a.length===1?optionName(k,a[0]):(a.length||'All')+' '+t;
 return b('pick:'+k,ic(icons[k])+'<span>'+esc(name)+'</span>'+ic('down'),'subjectButton'+(a.length?' chosen':''),'id="'+k+'" aria-haspopup="dialog" aria-label="Choose '+t+', '+esc(name)+'" title="'+esc(a.map(v=>optionName(k,v)).join(', ')||'Choose one or more '+t)+'"')
}
function chips(){
 const tags=groupKeys.flatMap(k=>f[k].map((v,i)=>{
  const name=esc(optionName(k,v));
  return b('remove:'+k+':'+i,ic(icons[k])+'<span>'+name+'</span>'+ic('x'),'subjectTag','aria-label="Remove '+name+'" title="'+name+'"')
 }));
 if(route==='study'&&f.search)tags.push(b('remove:search',ic('search')+esc(f.search)+ic('x'),'subjectTag','aria-label="Remove search"'));
 return tags.length?'<div class="chosenGroup"><div class="selectedTags">'+tags.join('')+'</div>'+(tags.length>1?b('remove:all','Clear selections','link'):'')+'</div>':''
}
const questionCount=n=>num(n)+' question'+(n===1?'':'s');
function pick(k){
 const dlg=$('subjectDialog'),t=captions[k],a=groups[k].filter(i=>k!=='p'||f.scope==='All'||f.scope===series({p:i}));
 const count=selected=>{const filters={...f,[k]:selected};return Q.filter(q=>match(q,filters)).length};
 dlg.innerHTML=`<div class="split"><h2 id="subjectTitle">Choose ${t}</h2>${b('close',ic('x'),'iconbtn','aria-label="Close '+t+'"')}</div>
 <p class="muted">Choose one or more. Counts reflect your other filters.</p>
 ${k==='cases'?'':'<label class="search pickSearch">'+ic('search')+'<input type="search" placeholder="Search '+t+'" aria-label="Search '+t+'"></label>'}
 <div class="pickerList"><section class="pickSection"><div class="subjectChoices ${k==='r'?'longList':''}">${a.map((v,i)=>{
  const on=f[k].includes(v),n=count([v]),name=esc(optionName(k,v));
  return '<label class="subjectChoice"><input type="checkbox" value="'+i+'" aria-label="'+name+'" '+(on?'checked':'')+' '+hide(!on&&!n)+'><span>'+name+'</span><b>'+n+'</b></label>'
 }).join('')}</div></section><p class="muted pickEmpty" hidden>No matching ${t}.</p></div>
 <div class="split pickerFoot">${b('deselect','All '+t,'link')}${b('apply','Apply','primary','id="applyPicker"')}</div>`;
 const inputs=[...dlg.querySelectorAll('input[type=checkbox]')],selected=()=>inputs.filter(i=>i.checked).map(i=>a[i.value]);
 const update=()=>{const picks=selected();$('subjectTitle').textContent='Choose '+t+(picks.length?' ('+picks.length+')':'');$('applyPicker').textContent='Apply · '+questionCount(count(picks))};
 inputs.forEach(input=>input.onchange=update);
 const search=dlg.querySelector('input[type=search]');
 if(search)search.oninput=()=>{inputs.forEach(i=>i.parentElement.hidden=!i.parentElement.textContent.toLowerCase().includes(search.value.trim().toLowerCase()));dlg.querySelector('.pickEmpty').hidden=inputs.some(i=>!i.parentElement.hidden)};
 dlg.querySelector('[data-do="deselect"]').onclick=()=>{inputs.forEach(i=>i.checked=false);update()};
 $('applyPicker').onclick=()=>{f[k]=selected();dlg.close();page=0;draw();$(k)?.focus({preventScroll:true})};
 update();dlg.showModal()
}
const missed=q=>state(q)==='Needs work';
function stats(){
 const done=Q.filter(q=>q.id in user.results),graded=done.filter(q=>!q.unscored),correct=graded.filter(q=>!missed(q)).length;
 const pct=100*done.length/Q.length;
 const score=pct>0&&pct<1?'<1':pct>99&&pct<100?'99':Math.round(pct);
 return `<div class="progress">
 <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${pct} 100" opacity="${pct?1:0}"/></svg>
 <div><strong>${score}%</strong><small>Complete</small></div></div>
 <div class="numbers">${[['Answered',num(done.length)],['Remaining',num(Q.length-done.length)],['Accuracy',graded.length?Math.round(100*correct/graded.length)+'%':'—']].map(([a,b])=>`<div class="split"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>`
}
const shortcut=(i,c,l,n,a)=>b(a,`<span class="ico ${c}">${ic(i)}</span>${l}<b>${num(n)}</b>${ic('right')}`,'shortcut');
const localNote=()=>`<div class="localnote">${ic('device')}${lost?'Storage unavailable on this device':'Progress saved in this browser'}</div>`;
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
 const a=pool(),s=user.s,n=limit==='All'?a.length:Math.min(+limit,a.length),hasFilter=f.state!=='All questions'||f.search||f.scope!=='All'||f.type!=='Both'||groupKeys.some(k=>f[k].length);
 main.innerHTML=`<section class="hero">${artwork()}<div class="label">${ic('cap')} MEDI 4301</div>
 <h1>Integrated <span>Module II</span></h1><div class="data">${b('browse',ic('layers')+questionCount(Q.length),'')}${b('library',ic('book')+units.length+' course files','')}</div></section>
 ${s&&!s.finished?'<div class="card split resume"><div class="row"><span class="ico">'+ic('pen')+'</span><div><b>Practice in progress</b><div class="tiny">'+s.ids.filter(id=>s.data[id]?.done).length+' of '+s.ids.length+' answered</div></div></div>'+b('resume','Resume '+ic('arrow'),'outline')+'</div>':''}
 <div class="grid home"><section class="card builder">
 <div class="split">${heading('filter','New session')}${choose('type',types,'tabs')}</div>
 <div class="field"><div class="legend">Exam type</div>${choose('scope',exams,'chooser examchoices')}</div>
 <div class="pair chooseSource">
 <div class="field chooseSubject"><div class="split"><label for="cases">Main cases</label><small role="status">${a.length} available</small></div>${picker('cases')}</div>
 <div class="field"><label for="p">Papers</label>${picker('p')}</div>
 <div class="field"><label for="r">Lectures</label>${picker('r')}</div></div>${chips()}
 <div class="field"><div class="split"><div class="legend">Number of questions</div>${b('shuffle','Shuffle<i></i>','switch '+(random?'on':''),'role="switch" aria-checked="'+random+'"')}</div>
 <div class="chooser">${['5','10','20','30','50','All'].map(v=>b('size:'+v,v,limit===v?'selected':'','aria-pressed="'+(limit===v)+'"')).join('')}</div></div>
 <div class="split imreview">${selectBox('state','Filter by progress',states,f.state)}${hasFilter?b('clear',ic('repeat')+'Clear filters','link'):'<small>'+both(a)+'</small>'}</div>
 ${b('start',n?'Start practice <span>·</span> '+questionCount(n)+ic('arrow'):'No questions match','primary wide launch',hide(!n))}
 </section>
 <aside class="side"><section class="card summary"><div class="split"><h2>Your progress</h2>${b('progress','View details'+ic('right'),'link')}</div>${stats()}${localNote()}</section>
 <section class="card quickstart"><h2>Quick review</h2>
 ${shortcut('mistake','red','Needs work',Q.filter(missed).length,'focus:Needs work')}
 ${shortcut('save','gold','Saved items',user.saved.length,'saved')}
 ${shortcut('pen','purple','Short answers',caseQuestions.filter(q=>q.m).length,'focus:SAQ')}
 ${shortcut('book','green','Unanswered',Q.filter(q=>state(q)==='Unseen').length,'focus:Unseen')}</section></aside></div>
 <details class="card impapers"><summary>Browse papers</summary><p>Full papers include standalone questions outside the six main cases.</p><div class="implist">${papers.map(p=>b('paper:'+p,'<span>'+esc(P[p])+'<small>'+both(Q.filter(q=>q.p===p))+'</small></span>'+ic('right'),'outline')).join('')}</div></details>
 <details class="card impapers"><summary>About these questions and short answers</summary><p>Write your answer, reveal the marking scheme and tick each point you covered. Paper totals are labelled. Other marks are for practice.</p>${b('info','Read the ICA guidance '+ic('right'),'link')}<p>ICA 2022 skips Q17 in the scan. Final 2022 contains 34 MCQs and 14 SAQs. Student recalls may have incomplete wording. Open the original page after answering to compare.</p></details>`
}
let expanded=false;
const tag=(s,c='')=>'<span class="tag '+c+'">'+esc(s)+'</span>';
const meta=q=>'<div class="meta">'+tag(P[q.p],'purple')+'<span>'+esc(q.n)+'</span>'+tag(kind(q))+(caseName(q)?tag(caseName(q),'subject'):'')+'</div>';
const bookmark=q=>b('save:'+q.id,ic('save',saved(q.id)),'iconbtn'+(saved(q.id)?' active':''),'aria-label="'+(saved(q.id)?'Unsave':'Save')+' question" aria-pressed="'+saved(q.id)+'"');
function list(){
 const a=pool(),at=page*20,n=a.length;
 $('selection').disabled=!n;
 $('count').textContent= n+' of '+questionCount(route==='saved'?user.saved.length:Q.length);
 $('found').innerHTML=a.slice(at,at+20).map(q=>{
  const result=state(q);
  return '<article class="card item"><div class="bankbody"><div class="split">'+meta(q)+bookmark(q)+'</div>'+b('open:'+q.id,esc(q.q),'stem')+
  '<div class="row source-row">'+(q.r.length?b('sources:'+q.id,ic('slide')+q.r.length+' linked page'+(q.r.length===1?'':'s'),'source-link'):'')+(result==='Unseen'?'':tag(result,missed(q)?'bad':result==='Full marks'?'good':''))+'</div></div></article>'
 }).join('')+(n>20?'<div class="row pager">'+b('page:-1',ic('left')+'Previous','outline',hide(!page))+'<div class="select"><select id="bankpage" aria-label="Go to page">'+Array.from({length:Math.ceil(n/20)},(_,i)=>'<option value="'+i+'" '+(i===page?'selected':'')+'>Page '+(i+1)+' / '+Math.ceil(n/20)+'</option>').join('')+'</select>'+ic('down')+'</div>'+b('page:1','Next'+ic('right'),'outline',hide(at+20>=n))+'</div>':n?'':'<div class="empty">'+ic('search')+'<h2>No matching questions</h2><p>'+(route==='saved'?'Use the bookmark on a question to save it.':'Try clearing your filters.')+'</p></div>');
 if(n>20)$('bankpage').onchange=e=>{page=+e.target.value;list();window.scrollTo(0,0)}
}
function bank(){
 const count=[f.scope!=='All',f.type!=='Both',f.p.length,f.r.length,f.state!=='All questions'].filter(Boolean).length;
 main.innerHTML=`<div class="sectionhead"><div><h1>${route==='saved'?'Saved items':'Question bank'}</h1><p>${route==='saved'?'Questions saved on this device.':f.all?'All papers, including standalone questions.':'Browse six main cases. Full papers also include standalone questions.'}</p></div>
 ${b('all',ic('play')+'Practice selection','primary','id="selection"')}</div>
 <section class="card filterbox"><div class="controls"><label class="search">${ic('search')}<input type="search" id="search" aria-label="Search questions" placeholder="Search questions" value="${esc(f.search)}"></label>
 ${picker('cases')}${b('expand',ic('filter')+'Filters'+(count?' ('+count+')':''),'outline showfilters','aria-expanded="'+expanded+'" aria-controls="filterrow"')}</div>
 <div class="controls filterrow ${expanded?'expanded':''}" id="filterrow">${selectBox('scope','Exam type',exams,f.scope)}${picker('p')}${picker('r')}${selectBox('type','Question format',types,f.type)}${selectBox('state','Filter by progress',states,f.state)}</div>${chips()}</section>
 <div class="split listcount"><span id="count" role="status"></span>${b('clear',ic('repeat')+'Clear filters','link')}</div><div id="found"></div>`;
 list();$('search').oninput=e=>{f.search=e.target.value;page=0;list()};
 for(const k of ['scope','type'])$(k).onchange=e=>{f[k]=e.target.value;if(k==='scope')f.p=[];page=0;bank();$(k).focus()}
}
function lectures(){
 const categories=['All files','Complete PDFs','Linked pages'];let selected=0;
 main.innerHTML='<div class="sectionhead"><div><h1>Lectures</h1><p>Browse 10 complete Integrated PDFs and linked pages from all four courses.</p></div></div><div class="library imlibrary"><div class="tabs">'+categories.map((c,i)=>'<button type="button" aria-pressed="'+(!i)+'" class="'+(i?'':'selected')+'">'+c+'</button>').join('')+'</div><label class="search">'+ic('search')+'<input type="search" id="search" placeholder="Search teaching materials" aria-label="Search lectures"></label></div><p class="listcount" id="filecount" role="status"></p><div class="papers" id="lect"></div>';
 let observer;
 function show(){
  observer?.disconnect();let count=0,html='';
  for(const i of units){
   const complete=fullBook(i);
   if(!title(i).toLowerCase().includes($('search').value.toLowerCase())||(selected===1&&!complete)||(selected===2&&complete))continue;
   const a=Q.filter(q=>q.r.some(r=>r.startsWith(i+'.'))),links=unique(a.flatMap(q=>q.r).filter(r=>r.startsWith(i+'.'))).sort((x,y)=>+x.split('.')[1]-y.split('.')[1]);
   if(!complete&&!links.length)continue;
   const id=complete?allPages(i)[0]:links[0],open=(complete?'full:':'docs:')+i;
   count++;
   html+='<article class="card paper">'+b(open,'<span class="imcover" data-src="'+id+'">'+ic('book')+'</span>','cover','aria-label="Open '+esc(D[i])+'"')+
   '<div class="meta">'+tag(course(i),'purple')+(complete?allPages(i).length+' pages · Complete PDF':links.length+' linked page'+(links.length===1?'':'s'))+'</div><h3>'+esc(D[i])+'</h3><div class="split">'+b(open,(complete?'Open PDF':'View pages')+ic('arrow'),'link')+(a.length?b('lec:'+i,questionCount(a.length),'outline'):'<small>Reading only</small>')+'</div>'+(complete&&links.length?b('docs:'+i,'Linked pages','link'):'')+'</article>'
  }
  $('filecount').textContent=count+' matching file'+(count===1?'':'s');
  $('lect').innerHTML=html||'<div class="empty">No matching materials.</div>';
  observer=new IntersectionObserver(entries=>entries.forEach(async entry=>{
    if(!entry.isIntersecting)return;
    const box=entry.target,id=box.dataset.src,[u,n]=id.split('.');
    observer.unobserve(box);
    const img=new Image();img.alt='';img.onload=()=>box.replaceChildren(img);
    if(+u>=100)img.src=externalSlide(+u,n);
    else if(fullBook(u)){try{img.src=await readSlide(id)}catch{}}
    else if(localPages?.[id])img.src='data:image/webp;base64,'+localPages[id];
    else box.append('Local file')
  }));
  $('lect').querySelectorAll('[data-src]').forEach(x=>observer.observe(x))
 }
 const tabs=[...main.querySelectorAll('.imlibrary button')];
 tabs.forEach((el,i)=>el.onclick=()=>{selected=i;tabs.forEach(t=>{t.classList.toggle('selected',t===el);t.setAttribute('aria-pressed',t===el)});show()});
 $('search').oninput=show;show()
}
function externalSlide(u,n){
 if(+u===192)return GIReadings.image(92,n);
 const [prefix,offset]=u>=400?['nutrition/',400]:u>=200?['uro/',200]:['',100];
 return prefix+'pages/'+(u-offset)+'-'+n+'.webp'
}
function refs(q){
 const groups=unique(q.r.map(r=>r.split('.')[0]));
 return '<section class="card stack sources imrefs">'+heading('book','Study sources')+'<small>Supporting material</small>'+groups.map(u=>{
  let links=q.r.filter(r=>r.startsWith(u+'.'));
  const note=fullBook(u)?' · Slides & notes':Number(u)<50&&!localPages?' · Local file':'';
  return '<div class="imgroup"><div><small>'+course(u)+note+'</small><h3>'+esc(D[u])+'</h3>'+(links.length===1&&q.pageNotes?.[links[0]]?'<small>'+esc(q.pageNotes[links[0]])+'</small>':'')+'</div><div class="row">'+links.map(r=>b('view:'+q.r.indexOf(r),'Page '+r.split('.')[1]+(q.pageNotes?.[r]&&links.length>1?' · '+esc(q.pageNotes[r]):''),'imref','style="white-space:normal;text-align:left" aria-label="'+esc(D[u])+' page '+r.split('.')[1]+'"')).join('')+'</div></div>'
 }).join('')+(q.r.length?'':'<small>No matching teaching slide identified. Use the paper and any additional reading below.</small>')+
 (q.links||[]).map((url,i)=>'<a class="imsource" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+ic('book')+'<span><small>Additional reading '+(i+1)+'</small>'+esc(new URL(url).hostname.replace(/^www\./,''))+'</span>↗</a>').join('')+
 b('original',ic('paper')+'<span><small>Original paper · Page '+q.page+(localPages?'':' · Local file')+'</small>'+esc(P[q.p])+'</span>'+ic('right'),'imsource')+b('returnquestion','Back to question','link phone')+'</section>'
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
 return '<div>'+q.o.map((o,i)=>{
  const marked=z.done&&!q.unscored,right=accepted(q).includes(i),picked=z.pick===i;
  return b('opt:'+i,'<span class="letter">'+letter(i)+'</span><span>'+esc(o)+'</span>'+(marked&&(right||picked)?ic(right?'check':'x'):''),'answer '+(marked?right?'good':picked?'bad':'':picked?'pick':''),hide(z.done)+' aria-pressed="'+picked+'"')
 }).join('')+'</div>'+(z.done?'<section class="feedback" role="status"><div class="split"><b class="'+(q.unscored?'':correct(q,z)?'good':'bad')+'">'+(q.unscored?'Review only':correct(q,z)?'Correct':'Incorrect')+'</b></div>'+(q.unscored?'':'<p><b>'+accepted(q).map(i=>letter(i)+'. '+esc(q.o[i])).join(' or ')+'</b></p>')+'<p>'+esc(q.x)+'</p></section>':'')
}
function session(){
 const s=user.s,q=current(),z=record(),shown=z.done||z.reveal,last=s.at===s.ids.length-1,marked=s.ids.filter(id=>s.data[id]?.done).length;
 const next=b('move:1',last?'Review session':'Next question','primary');
 const action=shown?next:q.m?b('reveal','Reveal marking scheme','primary'):b('check',q.unscored?'Review source':'Check answer','primary',hide(z.pick==null&&!q.unscored));
 main.innerHTML=`<div class="split sessionbar"><div class="row">${b('exit',ic('back')+'Save & exit','link')}<span class="muted">Practice</span></div><div class="row">${shown?b('sourcejump',ic('book')+'Sources','link phone'):''}<b>${s.at+1} / ${s.ids.length}</b></div></div>
 <div class="grid quiz"><section class="card question"><div class="split">${meta(q)}${bookmark(q)}</div>
 ${q.note||q.unscored?'<p class="imnote">'+esc(q.note||'Review only · Uncertain question or key')+'</p>':''}
 ${q.c?'<div class="imcase">'+esc(q.c)+'</div>':''}<h2 class="imprompt">${esc(q.q)}</h2>
 ${q.m?'<label class="stack"><span class="split"><b>Your answer</b><small>'+markLabel(q.marks)+(q.printed?' · Paper total':' · Practice')+'</small></span><textarea id="answer" rows="6" placeholder="Write your key points here…" '+(shown?'readonly':'')+'>'+esc(z.text)+'</textarea></label>'+(shown?scheme(q,z):''):mcq(q,z)}
 <hr><div class="split qactions">${b('move:-1','Previous','outline',hide(!s.at))}<div class="row">${shown?b('redo','Try again','link'):b('move:1',last?'Finish':'Skip','link')}${action}</div></div></section>
 <aside class="side"><div class="card"><div class="split"><h2>Questions</h2><small>${marked} marked</small></div><div class="slim"><i style="width:${100*marked/s.ids.length}%"></i></div>
 <div class="matrix">${s.ids.map((id,i)=>{
 const v=s.data[id],state=v?.done?v.score===null?'done':v.score===max(by[id])?'good':'bad':v?.pick!=null||v?.text||v?.reveal?'done':'';
 return b('jump:'+i,''+(i+1),(s.at===i?'here ':'')+state,'aria-label="Question '+(i+1)+'" '+(s.at===i?'aria-current="step"':''))
 }).join('')}</div>${b('finish','Finish session','outline wide finish')}</div>
 ${shown?refs(q):'<section class="card stack sources">'+heading('book','Study sources')+'<p class="muted">Supporting material and the original paper appear when you '+(q.m?'reveal the marking scheme.':'check your answer.')+'</p></section>'}</aside></div>`;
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
let progressKey='cases',onlyActive=false;
function dashboard(){
 const items=groups[progressKey],names={cases:'Main cases',p:'Papers',r:'Lectures'};
 const done=Q.filter(q=>user.results[q.id]&&!q.unscored);
 let rows='';
 for(const i of items){
  const a=Q.filter(q=>progressKey==='cases'?caseOf.get(q.id)===i:progressKey==='p'?q.p===i:q.r.some(r=>r.startsWith(i+'.')));
  const marked=a.filter(q=>user.results[q.id]),scored=marked.filter(q=>!q.unscored);
  if(onlyActive&&(!marked.length||marked.length===a.length))continue;
  rows+='<div class="lecturestat"><hr><div class="split"><b>'+esc(optionName(progressKey,i))+'</b><small>'+marked.length+' / '+a.length+'</small></div><div class="slim"><i style="width:'+100*marked.length/a.length+'%"></i></div><div class="split"><small>'+(scored.length?sum(scored.map(q=>user.results[q.id].score))+' / '+sum(scored.map(max))+' marks':'No score yet')+'</small>'+b(({cases:'browseCase',p:'paper',r:'lec'})[progressKey]+':'+i,'Questions','link')+'</div></div>'
 }
 main.innerHTML=`<div class="sectionhead"><div><h1>Your progress</h1><p>Your latest results on this device</p></div>${b('focus:Needs work','Review mistakes','outline')}</div>
 <div class="grid dashboard"><div class="card"><div class="split improgress"><div class="tabs progressTabs">${groupKeys.map(k=>b('group:'+k,names[k],progressKey===k?'selected':'','aria-pressed="'+(progressKey===k)+'"')).join('')}</div>${b('underway',onlyActive?'Show all':'In progress only','link','aria-pressed="'+onlyActive+'"')}</div>${rows||'<p class="tiny">Nothing in progress.</p>'}</div>
 <aside class="side"><div class="card"><h2>Written questions</h2>${stats()}<hr>${b('focus:Unseen','Practice unanswered','link')}</div><div class="card stack"><h2>Marks</h2><b>${sum(done.map(q=>user.results[q.id].score))} / ${sum(done.map(max))} marks</b><p class="muted">Marks include partial credit for short answers. Accuracy counts fully correct answers. Review-only questions are excluded from both.</p></div></aside></div>`
}
function progress(inSession=false){
 if(!inSession)return dashboard();
 const s=user.s,res=s.data,qs=s.ids.map(id=>by[id]),done=qs.filter(q=>res[q.id]?.done),scored=done.filter(q=>!q.unscored),miss=qs.filter(q=>!res[q.id]?.done);
 main.innerHTML='<div class="sectionhead"><h1>Session review</h1></div><div class="card stack"><div class="split"><h2>'+done.length+' of '+qs.length+' reviewed</h2><b class="active">'+sum(scored.map(q=>res[q.id].score))+' / '+sum(scored.map(max))+' marks</b></div>'+bar(done.length,qs.length)+'<small>Scores include marked attempts only. '+(done.length-scored.length)+' review-only questions excluded.</small><div class="row">'+
 (miss.length?b('jump:'+qs.indexOf(miss[0]),'Continue unanswered','outline'):'')+b('complete','Finish session','primary')+'</div></div><div class="card stack impapers">'+qs.map((q,i)=>b('jump:'+i,'<span><small>'+fullname(q)+' · '+(res[q.id]?.done?q.unscored?'Reviewed':res[q.id].score+' / '+max(q):'Unmarked')+'</small>'+esc(q.q)+'</span>'+ic('right'),'imline')).join('')+'</div>'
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
 if(+u>=100){img.src=externalSlide(+u,n);box.append(img);return}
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
 if(route==='study'){f.all=false;f.review=false}
 if(route==='session'&&user.s.finished)route='results';
 if(['saved','bank'].includes(route)&&page*20>=pool().length)page=0;
 header();({study,bank,lectures,saved:bank,session,results:()=>progress(true),progress:()=>progress()})[route]();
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
 case 'sources':showPages(by[v].r);break;
 case 'sourcejump':main.querySelector('.sources').scrollIntoView();break;
 case 'returnquestion':main.querySelector('.question').scrollIntoView();break;
 case 'expand':expanded=!expanded;bank();break;
 case 'group':progressKey=v;dashboard();break;
 case 'underway':onlyActive=!onlyActive;dashboard();break;
 case 'shuffle':random=!random;study();break;
 case 'size':limit=v;study();break;
 case 'remove':if(v==='all'){groupKeys.forEach(k=>f[k]=[]);f.search=''}else if(v==='search')f.search='';else f[v].splice(+w,1);page=0;draw();break;
 case 'saved':reset();go('saved');break;
 case 'browse':reset();f.all=true;go('bank');break;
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
 case 'save':{
  user.saved=saved(v)?user.saved.filter(x=>x!==v):[...user.saved,v];write();header();
  if(route==='session'){el.outerHTML=bookmark(by[v])}else draw();
  break
 }
 case 'redo':delete s.data[current().id];refresh();window.scrollTo(0,0);break;
 case 'move':advance(s.at+Number(v));break;
 case 'jump':s.finished=false;advance(+v);break;
 case 'finish':advance(s.ids.length);break;
 case 'complete':s.finished=true;write();reset();go('study');break;
 }
});
draw();
