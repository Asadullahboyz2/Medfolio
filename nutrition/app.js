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
const btn=(label,action,cls='',attr='')=>'<button class="'+cls+'" data-a="'+action+'" '+attr+'>'+label+'</button>';
const iconbtn=(name,a,text,fill=false)=>btn(ic(name,fill),a,'iconbtn'+(fill?' active':''),'aria-label="'+text+'" title="'+text+'"');
const pages={study:['Practice','layers'],mocks:['Mocks','cap'],bank:['Question bank','list'],lectures:['Lectures','book'],progress:['Progress','chart']};
const key='mf:medi4305:v1';
let D,Q,by,session,route,bankList=[],bankPage=0,lectureSearch='',timer,viewDoc,viewPage,zoom=false,unavailable=false;
let user={saved:[],results:{},log:[],night:false},cfg={exam:'All exams',doc:[],lec:[],subjects:[],size:10,mode:'Practice',shuffle:true,minutes:15};
const filter=()=>({exam:'All exams',doc:[],lec:[],subjects:[],state:'',text:''});
let f=filter(),noticeTimer,bankOrigin=null;
function notify(s){$('toast').textContent=s;$('toast').className='show';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').className='',3600)}
try{Object.assign(user,JSON.parse(localStorage.getItem(key)||'{}'))}catch{unavailable=true}
function save(){try{localStorage.setItem(key,JSON.stringify(user))}catch{unavailable=true;notify('Storage is unavailable. Keep this tab open to retain progress.')}}
function header(){
 const n=user.saved.length;
 const section=['mock','answers'].includes(route)?'mocks':['session','results','review'].includes(route)?'study':route==='question'?'bank':route;
 document.documentElement.classList.toggle('dark',user.night);
 $('theme').innerHTML=ic(user.night?'sun':'moon');
 $('theme').title=user.night?'Switch to light mode':'Switch to dark mode';
 $('saved').innerHTML=ic('save',route==='saved')+'Saved <b>'+n+'</b>';
 $('saved').className=route==='saved'?'active':'';
 $('saved').ariaLabel='Saved items ('+n+')';
 $('nav').innerHTML=Object.entries(pages).map(([k,[label,i]])=>
  `<a href="#${k}" ${k===section?'class="active" aria-current="page"':''}>${ic(i)}${k==='bank'?'<span class="full">Question bank</span><span class="short">Bank</span>':label}</a>`
 ).join('');
}
$('theme').onclick=()=>{user.night=!user.night;save();header()};
$('saved').onclick=()=>go('saved');
function go(url){if(location.hash===('#'+url))router();else location.hash=url}
function router(){
 if(!Q)return;
 if(viewer.open)viewer.close();
 if($('subjectDialog').open)$('subjectDialog').close();
 clearInterval(timer);
 const [page,id]=location.hash.slice(1).split('/');
 const comingBack=route==='question'&&bankOrigin&&bankOrigin.url===location.hash;
 if(page!=='question'&&!comingBack)bankOrigin=null;
 route=page||'study';header();
 if(route==='bank'&&['restored','source','recon','opts','four','linked','background','unlinked','uncertain','cross','supplement','repeat'].includes(id)&&!comingBack){
  f=filter();f.state=id;bankPage=0;
  history.replaceState(history.state,'','#bank')
 }else if(id&&['study','bank'].includes(route)){
  const subject=subjectNames().find(name=>encodeURIComponent(name)===id);
  if(subject){
   if(route==='bank'){f=filter();bankPage=0;bankOrigin=null}
   else Object.assign(cfg,{exam:'All exams',doc:[],lec:[]});
   chosenState().subjects=[subject];
   history.replaceState(history.state,'','#'+route)
  }
 }
 document.title=(pages[route]?.[0]||({mock:'Mock final',answers:'Mock review',question:'Question',saved:'Saved',session:'Session',results:'Results',review:'Review'})[route]||'Clinical Nutrition')+' · Nutrition · Medfolio';
 main.className='wrap view-'+(pages[route]||['question','session','review','results','saved'].includes(route)?route:'study');
 if(route==='mocks')mockHome();
 else if(['mock','answers'].includes(route)&&/^[123]$/.test(id||''))mockRoute(+id,route==='answers');
 else if(route==='session'&&user.session){session=user.session;renderQuiz()}
 else if(route==='review'&&user.last){session=user.last;renderQuiz()}
 else if(route==='question'&&by[id]){session={ids:[id],pos:0,picks:{},marked:{},single:true};renderQuiz()}
 else if(route==='bank'||route==='saved'){if(route==='saved'&&!comingBack){f=filter();bankPage=0}bank()}
 else if(route==='lectures')lectures();
 else if(route==='progress')progress();
 else if(route==='results'&&user.last)results();
 else{route='study';header();study()}
 window.scrollTo(0,comingBack?bankOrigin.offset:0);
 if(comingBack){main.querySelector('[data-a="q:'+bankOrigin.id+'"]')?.focus({preventScroll:true});bankOrigin=null}
}
const type=q=>D[q.doc].exam;
const years=i=>D[i].name;
const examTypes=['All exams','ICA','Final','Book','Other'];
const sortedLectures=()=>D.map((d,i)=>i).filter(i=>i>=2&&i<=36&&D[i]).sort((a,b)=>D[a].name.localeCompare(D[b].name,'en',{numeric:true}));
// Each question has one primary discipline, independent of its linked source.
const subjectNames=()=>[...new Set(Q.map(q=>q.subject))].sort();
const inSubjects=(row,selected)=>!selected?.length||selected.includes(row.subject);
const keys=q=>q.ans<0?[]:q.accepted||[q.ans];
const isCorrect=(q,choice)=>choice!=null&&keys(q).includes(choice);
const eligible=(q,c)=>c.mode!=='Timed'||q.ans>=0;
const sessionPool=c=>Q.filter(q=>eligible(q,c)&&val(q,c));
// A blank group includes every option. Each question enters the result at most once.
const values=v=>Array.isArray(v)?v:v===''||v==null?[]:[String(v)];
const matchesId=(v,id)=>Array.isArray(v)?!v.length||v.includes(String(id)):v===''||v==null||String(v)===String(id);
const courseIds=q=>[...new Set([q.lec,...(q.extra||[]).map(([d])=>d)].filter(Boolean))];
const matchesLecture=(q,v)=>!v||!v.length||values(v).some(id=>id==='none'?!q.slide:id==='background'?!!q.bg:id==='course'?!!q.slide&&!q.bg:courseIds(q).includes(+id));
const val=(q,c)=>inSubjects(q,c.subjects)&&(c.exam==='All exams'||c.exam===type(q))&&matchesId(c.doc,q.doc)&&matchesLecture(q,c.lec);
const libraryFilters={subjects:[],lec:[]};
const chosenState=()=>route==='spotter'?spotFilter:route==='study'?cfg:route==='lectures'?libraryFilters:f;
const sourceNames={course:'Course page',background:'Background only',none:'No course page'};
const pickerName=(kind,id)=>kind==='practical'?practicalName(id):['subjects','topic','focus'].includes(kind)?id:sourceNames[id]||D[id].name;
const pickerTitle=kind=>({subjects:'topics',topic:'subjects',practical:'practicals',focus:'topics',doc:'papers',paper:'papers',lec:route==='spotter'?'course files':route==='lectures'?'course files':'lectures'})[kind];
const pickerIcon=kind=>({practical:'spot',focus:'target',doc:'paper',paper:'paper',lec:'book',subjects:'layers',topic:'layers'})[kind];
function pickerButton(state,kind){
 const chosen=values(state[kind]),title=pickerTitle(kind);
 const label=!chosen.length?'All '+title:chosen.length===1?pickerName(kind,chosen[0]):chosen.length+' '+title;
 const description=chosen.map(id=>pickerName(kind,id)).join(', ');
 return btn(ic(pickerIcon(kind))+'<span>'+esc(label)+'</span>'+ic('down'),'choose:'+kind,'subjectButton'+(chosen.length?' chosen':''),
  'id="'+kind+'" aria-haspopup="dialog" aria-label="Choose '+title+', '+esc(label)+'" title="'+esc(description||'Choose one or more '+title)+'"')
}
const subjectButton=c=>pickerButton(c,'subjects'),selectPaper=c=>pickerButton(c,'doc'),selectLec=c=>pickerButton(c,'lec');
function selectedTags(c,kinds=['subjects','doc','lec']){
 const chips=kinds.flatMap(kind=>values(c[kind]).map((id,i)=>{
  const title=esc(pickerName(kind,id));
  return btn(ic(pickerIcon(kind))+'<span>'+title+'</span>'+ic('x'),'removeChoice:'+kind+':'+i,'subjectTag','aria-label="Remove '+title+'" title="'+title+'"')
 }));
 if(!chips.length)return '';
 return '<div class="chosenGroup"><div class="selectedTags">'+chips.join('')+'</div>'+
 (chips.length>1&&route!=='spotter'?btn('Clear selections','resetChoices','link'):'')+'</div>';
}
function refreshSelection(kind){
 if(route==='study')study();
 else if(route==='lectures')lectures();
 else if(route==='spotter')spRefresh();
 else {bankPage=0;bank()}
 $(kind)?.focus({preventScroll:true});
}
function pickerPool(c){
 if(route==='spotter')return isKey()?searchKeys(spPool(c)):spPool(c);
 return route==='study'?sessionPool(c):route==='lectures'?libraryFiles(c):bankMatches(c)
}
const getDocs=c=>[...new Set(Q.filter(q=>inSubjects(q,c.subjects)&&eligible(q,c)&&(c.exam==='All exams'||type(q)===c.exam)).map(q=>q.doc))].sort((a,b)=>years(b).localeCompare(years(a),'en',{numeric:true}));
function pickerOptions(kind){
 const c=chosenState(),selected=values(c[kind]),base={...c,[kind]:[]};
 const isSpot=route==='spotter',files=route==='lectures';
 const rows=pickerPool(base),counts=new Map();
 for(const row of rows){
  let ids;
  if(kind==='lec'){
   if(isSpot)ids=[...new Set(row.links.map(([i])=>i))];
   else if(files)ids=[row];
   else ids=[...courseIds(row),row.bg?'background':row.slide?'course':'none'];
  }else if(kind==='doc'||kind==='paper')ids=[row.doc];
  else if(isSpot)ids=[row[kind]];
  else ids=[files?D[row].subject:row.subject];
  for(const id of ids)counts.set(String(id),(counts.get(String(id))||0)+1);
 }
 let ids;
 if(kind==='paper')ids=spotPapers;
 else if(kind==='doc'){
  const order=['ICA','Final','Book','Other'];
  ids=getDocs({...base,subjects:[]}).sort((a,b)=>order.indexOf(type({doc:a}))-order.indexOf(type({doc:b})));
 }
 else if(kind==='lec')ids=sortedLectures().concat(files||isSpot?[]:['course','background','none']);
 else if(isSpot&&kind==='practical')ids=Object.keys(practicalNames);
 else if(isSpot&&kind==='focus')ids=focusOptions;
 else if(isSpot)ids=spotTopics;
 else ids=files?[...new Set(sortedLectures().map(i=>D[i].subject))].sort():subjectNames();
 return [...new Set([...ids.map(String),...selected])].map(id=>({
  id,name:pickerName(kind,id),n:counts.get(id)||0,selected:selected.includes(id),
  group:kind==='focus'?focusGroup[id]:kind==='lec'?sourceNames[id]?'Reference type':fileKind(+id):kind==='doc'?type({doc:+id}):''
 })).filter(item=>item.n||item.selected||!['lec','focus','practical'].includes(kind));
}
const subjectOptions=()=>pickerOptions('subjects');
let currentPicker;
function openPicker(kind){
 const dlg=$('subjectDialog'),items=pickerOptions(kind),title=pickerTitle(kind);
 currentPicker=kind;
 const files=route==='lectures',isSpot=route==='spotter';
 const unit=files?'file':isSpot?'station':'question';
 const search=['lec','doc','focus','subjects'].includes(kind);
 const help=kind==='practical'?'P1–P9 follow the study guide. Stations are grouped by the skill tested. Counts reflect your other filters.':
  kind==='focus'?'Choose one or more topics. Each station belongs to one main topic.':
  kind==='lec'&&isSpot?'Select any linked lecture or practical. Each station counts once.':
  kind==='lec'&&!files?'Choose one or more lectures or tutorials.':
  kind==='doc'&&chosenState().exam!=='All exams'?'Choose one or more papers. Use All exams to mix exam types.':
  'Choose one or more. Counts reflect your other filters.';
 const groups=new Map();
 for(const item of items){
  if(!groups.has(item.group))groups.set(item.group,[]);
  groups.get(item.group).push(item);
 }
 dlg.innerHTML=`<div class="split"><h2 id="subjectTitle">Choose ${title}</h2>${iconbtn('x','cancelPicker','Close '+title)}</div>
 <p class="muted">${help}</p>
 ${search?'<label class="search pickSearch">'+ic('search')+'<input type="search" placeholder="Search '+title+'" aria-label="Search '+title+'" autocomplete="off"></label>':''}
 <div class="pickerList">
 ${[...groups].map(([group,opts])=>`<section class="pickSection">${group?'<h3>'+esc(group)+'</h3>':''}
 <div class="subjectChoices ${['lec','practical','focus'].includes(kind)?'longList':''}">${opts.map(({id,name,n,selected})=>`<label class="subjectChoice"><input type="checkbox" value="${esc(id)}" aria-label="${esc(name)}" ${selected?'checked':''} ${!n&&!selected?'disabled':''}><span>${esc(name)}</span><b>${num(n)}</b></label>`).join('')}</div></section>`).join('')}
 <p class="muted pickEmpty" hidden>No matching ${title}. Try another search or clear a filter.</p>
 </div>
 <div class="split pickerFoot">${btn('All '+title,'resetPicker','link')}${btn('Apply','applyPicker','primary','id="applyPicker"')}</div>`;
 const inputs=[...dlg.querySelectorAll('input[type=checkbox]')],searchBox=dlg.querySelector('input[type=search]');
 const update=()=>{
  const picks=inputs.filter(el=>el.checked).map(el=>el.value);
  const n=pickerPool({...chosenState(),[kind]:picks}).length;
  $('applyPicker').textContent='Apply · '+num(n)+' '+unit+(n===1?'':'s');
  $('subjectTitle').textContent='Choose '+title+(picks.length?' ('+picks.length+')':'');
 };
 const filterList=()=>{
  const term=searchBox?.value.trim().toLowerCase()||'';
  let visible=false;
  for(const section of dlg.querySelectorAll('section')){
   let found=false;
   for(const label of section.querySelectorAll('label')){
    label.hidden=!(label.querySelector('span').textContent+' '+(section.querySelector('h3')?.textContent||'')).toLowerCase().includes(term);
    if(!label.hidden)visible=found=true;
   }
   section.hidden=!found;
  }
  dlg.querySelector('.pickEmpty').hidden=visible;
  dlg.querySelector('.pickerList').scrollTop=0;
 };
 dlg.onchange=update;
 if(searchBox)searchBox.oninput=filterList;
 update();filterList();dlg.showModal();
}
function commitPicker(){
 const dialog=$('subjectDialog');
 chosenState()[currentPicker]=[...dialog.querySelectorAll('input[type=checkbox]:checked')].map(el=>el.value);
 dialog.close();
 refreshSelection(currentPicker);
}
function changeExam(c,exam){
 c.exam=exam;
 if(exam!=='All exams')c.doc=values(c.doc).filter(id=>type({doc:+id})===exam);
}
function sel(id,label,opts,value,placeholder=''){return '<div class="select"><select aria-label="'+label+'" id="'+id+'">'+(placeholder?'<option value="">'+placeholder+'</option>':'')+opts.map(([k,v])=>'<option value="'+k+'" '+(String(k)===String(value)?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select>'+ic('down')+'</div>'}
const field=(s,x,id)=>'<div class="field"><label for="'+id+'">'+s+'</label>'+x+'</div>';
const choose=(list,k,cls='chooser')=>'<div class="'+cls+'">'+list.map(x=>btn((x==='Practice'?ic('pen'):x==='Timed'?ic('clock'):'')+x,'cfg:'+k+':'+x,x===cfg[k]?'selected':'','aria-pressed="'+(x===cfg[k])+'"')).join('')+'</div>';
const saved=q=>user.saved.includes(q.id),missed=q=>user.results[q.id]?.ok===false;
function studied(){return Q.filter(q=>user.results[q.id])}
function stats(){
 const done=studied(),correct=done.filter(q=>user.results[q.id].ok===true).length,graded=correct+done.filter(missed).length;
 const pct=100*done.length/Q.length;
 const score=pct>0&&pct<1?'<1':pct>99&&pct<100?'99':Math.round(pct);
 return `<div class="progress">
 <div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53"/><circle cx="60" cy="60" r="53" pathLength="100" stroke-dasharray="${pct} 100" opacity="${pct?1:0}"/></svg>
 <div><strong>${score}%</strong><small>Complete</small></div></div>
 <div class="numbers">${[['Answered',num(done.length)],['Remaining',num(Q.length-done.length)],['Accuracy',graded?Math.round(100*correct/graded)+'%':'—']].map(([a,b])=>`<div class="split"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>`
}
const shortcut=(i,c,l,n,a)=>btn(`<span class="ico ${c}">${ic(i)}</span>${l}<b>${num(n)}</b>${ic('right')}`,a,'shortcut');
const heading=(i,label)=>`<h2 class="section-title">${ic(i)}${label}</h2>`;
const localNote=()=>`<div class="localnote">${ic('device')}${unavailable?'Storage unavailable on this device':'Progress saved in this browser'}</div>`;
function about(){return `<details class="card sourceinfo" style="margin-top:22px"><summary>About the Clinical Nutrition questions</summary>
<p>These 18 sets include ICA and Final papers, student recalls, practice sets and textbook exercises. The year comes from the filename. Some files also mention a different cohort year. Questions with missing or restarted numbering use their position in the file. Letters distinguish parts of the same question.</p>
<p>Every question has four choices. Adapted choices means the options were added, shortened, replaced or reordered for practice. Answer letters may differ from the original paper. Options completed means we supplied missing choices. Reconstructed marks a fragment or short-answer prompt converted for practice. Restored marks a change from the earlier bank. Transcribed questions include corrections to technical terms. Where available, open Earlier wording after answering to compare versions.</p><p>Open Original paper to compare a question with the source. A paper key is the answer marked in a supplied set. Suggested answers are for revision. When a marking is unclear or conflicts with the course, review the note after answering. Ungraded items do not affect your score and are excluded from timed sessions.</p>
<p>Page numbers count pages in the file, including cover pages. Background pages discuss a related topic and may omit the specific answer. Repeated questions include variants with different numbers or choices. Always use the details in the current question.</p></details>`}
function study(){
 const pool=sessionPool(cfg), n=cfg.size==='All'?pool.length:Math.min(pool.length,cfg.size);
 const old=user.session,timed=cfg.mode==='Timed';
 main.innerHTML=`<section class="hero">
 <div class="art" aria-hidden="true"><div class="orbits"></div>
 <img src="nutrition/fruit.svg" fetchpriority="high" alt="">
 <svg viewBox="0 0 500 210" class="plates"><path d="M252 69 215 32H101M325 137l30 29h75"/><circle cx="252" cy="69" r="3"/><circle cx="325" cy="137" r="3"/></svg></div>
 <div class="label">${ic('cap')} MEDI 4305</div>
 <h1>Clinical <span>Nutrition</span></h1><div class="data">
 ${btn(ic('layers')+num(Q.length)+' questions','filter:')}
 ${btn(ic('book')+sortedLectures().length+' course files','lectures')}
 </div></section>
 ${old?`<div class="card split resume"><div class="row"><span class="ico">${ic(old.mode==='Timed'?'clock':'pen')}</span><div><b>${old.mode} in progress</b><div class="tiny">${Object.keys(old.picks).length} of ${old.ids.length} answered</div></div></div>${btn('Resume '+ic('arrow'),'resume','outline')}</div>`:''}
 <section class="card mockentry"><div>${heading('cap','Final mock exams')}<p>3 papers · 50 questions · 60 marks each</p></div>${btn('View mocks','mocks','outline')}</section>
 <div class="grid home">
 <section class="card builder">
 <div class="split">${heading('filter','New session')}${choose(['Practice','Timed'],'mode','tabs')}</div>
 <div class="field"><div class="legend">Exam type</div>${choose(examTypes,'exam','chooser examchoices')}</div>
 <div class="pair chooseSource"><div class="field chooseSubject"><div class="split"><label for="subjects">Topics</label>${(cfg.subjects.length||cfg.doc.length||cfg.lec.length)?'<small role="status">'+num(pool.length)+' available</small>':''}</div>${subjectButton(cfg)}</div>${field('Papers',selectPaper(cfg),'doc')}${field('Lectures',selectLec(cfg),'lec')}</div>
 ${selectedTags(cfg)}
 <div class="field"><div class="split"><div class="legend">Number of questions</div>${btn('Shuffle<i></i>','shuffle','switch '+(cfg.shuffle?'on':''),'role="switch" aria-checked="'+cfg.shuffle+'"')}</div>${choose([10,20,30,50,'All'],'size')}</div>
 ${timed?`<div class="field split time"><label for="minutes">Time limit <span class="muted">(minutes)</span></label><input type="number" min="1" max="1440" id="minutes" value="${cfg.minutes}"></div><small>Answers appear after submission. Ungraded questions are excluded.</small>`:''}
 ${btn(n?'Start '+(timed?'timed exam':'practice')+' <span>·</span> '+num(n)+' question'+(n===1?'':'s')+ic('arrow'):'No questions match','start','primary wide launch',n?'':'disabled')}
 </section>
 <aside class="side"><section class="card summary"><div class="split"><h2>Your progress</h2>${btn('View details'+ic('right'),'progress','link')}</div>${stats()}${localNote()}</section>
 <section class="card quickstart"><h2>Quick review</h2>
 ${shortcut('mistake','red','Incorrect answers',Q.filter(missed).length,'filter:missed')}
 ${shortcut('save','gold','Saved items',user.saved.length,'saved')}
 ${shortcut('repeat','purple','Repeated questions',Q.filter(q=>q.related).length,'filter:repeat')}
 ${shortcut('book','green','Ungraded items',Q.filter(q=>q.ans<0).length,'filter:uncertain')}
 </section></aside></div>${about()}`;
 if($('minutes'))$('minutes').onchange=e=>{cfg.minutes=Math.min(1440,Math.max(1,Math.round(+e.target.value)||15));e.target.value=cfg.minutes}
 if(unavailable)notify('Storage is unavailable. Progress lasts only while this tab is open.');
}
let bankExpanded=false;
const savedTabs=()=>'';
function reviewBar(){
 const groups=[['restored','Restored',q=>q.restored],['cross','In multiple papers',q=>q.related?.some(id=>by[id].doc!==q.doc)],['linked','Course pages',q=>q.slide&&!q.bg],['background','Background only',q=>q.bg],['unlinked','No slide',q=>!q.slide],['uncertain','Ungraded',q=>q.ans<0]];
 const note={cross:'Compare versions using the paper links on each question.',background:'These pages cover related concepts. Check the original paper for the specific question.',unlinked:'Each item links to its paper. Some also have supplemental references in the feedback.',uncertain:'These items have no reliable single answer. They are excluded from scores and timed sessions.'}[f.state];
 return '<div class="auditbar" role="group" aria-label="Source filters">'+groups.map(([key,label,test])=>btn(label+' <b>'+Q.filter(test).length+'</b>','audit:'+key,'auditbtn','aria-pressed="'+(key===f.state)+'"')).join('')+'</div>'+(note?'<p class="auditnote">'+note+'</p>':'')
}
function bank(){
 let isSaved=route==='saved';
 const filters=[f.doc.length,f.lec.length,f.state,f.exam!=='All exams'].filter(Boolean).length;
 main.innerHTML=`<div class="sectionhead"><div><h1>${isSaved?'Saved items':'Question bank'}</h1>${isSaved?savedTabs(false):'<p>Browse questions from 18 papers and practice sets.</p>'}</div>
 <div class="row">${btn(ic('play')+'Practice selection','selection','primary','id="selection"')}</div></div>
 <section class="card filterbox"><div class="controls">
 <label class="search">${ic('search')}<input type="search" placeholder="Search questions" aria-label="Search questions" id="search" value="${esc(f.text)}"></label>
 ${subjectButton(f)}
 ${btn(ic('filter')+'Filters'+(filters?' ('+filters+')':''),'filters','outline showfilters','aria-expanded="'+bankExpanded+'" aria-controls="filterrow"')}
 </div>
 <div class="controls filterrow ${bankExpanded?'expanded':''}" id="filterrow">
 ${sel('exam','Exam',[...examTypes].map(x=>[x,x]),f.exam)}${selectPaper(f)}${selectLec(f)}
 ${sel('state','Review filter',[['restored','Restored wording or choices'],['source','Original or transcribed'],['new','Unanswered'],['saved','Saved'],['missed','Incorrect'],['repeat','Repeated'],['cross','In multiple papers'],['four','Four-option edits'],['opts','Options completed'],['recon','Reconstructed'],['linked','Course page'],['background','Background only'],['unlinked','No slide'],['uncertain','Ungraded'],['key','Paper key'],['book','Book practice'],['suggest','Suggested answer'],['conflict','Source notes'],['supplement','Supplemental references']],f.state,'All statuses')}
 </div>${selectedTags(f)}${isSaved?"":reviewBar()}</section>
 <div class="split listcount"><span id="count" role="status"></span>${btn(ic('repeat')+'Clear filters','clear','link')}</div><div id="list"></div>`;
 for(const id of ['state','exam'])$(id).onchange=e=>{
  if(id==='exam')changeExam(f,e.target.value);else f.state=e.target.value;
  bankPage=0;bank();$(id).focus({preventScroll:true})
 };
 $('search').oninput=e=>{f.text=e.target.value;bankPage=0;listing()};listing()
}
const bm=q=>iconbtn('save','bm:'+q.id,saved(q)?'Unsave question':'Save question',saved(q));
const tag=(s,c='')=>'<span class="tag '+c+'">'+esc(s)+'</span>';
function repeatList(q,compact=false){
 if(!q.related?.length)return '';
 const papers=new Map();
 for(const id of q.related){
  const x=by[id];
  if(!papers.has(x.doc))papers.set(x.doc,[]);
  papers.get(x.doc).push(x)
 }
 const rows=[...papers].map(([doc,items])=>{
  const name=doc===q.doc?'Same paper':years(doc);
  const refs=items.map(x=>{
   const number='Q'+x.num+(x.ambiguous?' · p. '+x.page:'');
   const title=years(doc)+' · Q'+x.num+' · p. '+x.page;
   return '<a href="#question/'+x.id+'" title="'+esc(D[doc].file+' · p. '+x.page)+'" aria-label="'+esc('Open '+title)+'">'+esc(number)+'</a>'
  }).join(' ');
  return '<span class="paperref"><span>'+esc(name)+'</span> '+refs+'</span>'
 }).join('');
 return '<div class="repeats '+(compact?'compact':'')+'"><b>'+ic('repeat')+'Repeated in</b>'+rows+'</div>'
}
const labels=q=>'<div class="meta">'+tag(years(q.doc),'purple')+'<span>Q'+esc(q.num)+(q.ambiguous?' · p. '+q.page:'')+'</span>'+tag(q.map4?'Adapted choices':q.kind)+(q.restored?tag('Restored','purple'):'')+(q.ans<0?tag('Ungraded','warn'):q.changed?tag('Key updated','purple'):q.rechecked?tag('Rechecked','purple'):'')+(q.newref?tag('New reference','purple'):'')+'</div>';
function bankMatches(f){
 const sub=f.text.trim().toLowerCase();
 return Q.filter(q=>(route!=='saved'||saved(q))&&val(q,f)&&(!sub||q.query.includes(sub))&&(!f.state||({restored:!!q.restored,source:!q.map4&&['Original','Transcribed'].includes(q.kind),new:!user.results[q.id],saved:saved(q),missed:missed(q),repeat:!!q.related,cross:q.related?.some(id=>by[id].doc!==q.doc),linked:q.slide&&!q.bg,background:q.bg,unlinked:!q.slide,book:q.credit==='Book practice',rechecked:!!q.rechecked,newref:!!q.newref,changed:!!q.changed,adapted:!!q.restored,supplement:!!q.support,lecturekey:q.credit==='Lecture key',suppkey:q.credit==='Supplemental key',conflict:!!(q.keyNote||q.keynote),recon:q.kind==='Reconstructed',four:!!q.map4,opts:q.kind==='Options completed',uncertain:q.ans<0,key:q.credit==='Paper key',suggest:q.credit==='Suggested'})[f.state]));
}
function listing(){
 bankList=bankMatches(f);
 const n=bankList.length,max=Math.max(1,Math.ceil(n/16));bankPage=Math.min(bankPage,max-1);
 $('count').textContent=num(n)+' of '+num(route==='saved'?user.saved.length:Q.length)+(route==='saved'&&user.saved.length===1?' question':' questions');$('selection').disabled=!n;
 $('list').innerHTML=n?bankList.slice(bankPage*16,bankPage*16+16).map(q=>{
 const result=user.results[q.id];
 return `<article class="card item"><div class="bankbody">
 <div class="split"><div class="row">${labels(q)}${f.subjects.length===1?'':tag(q.subject,'subject')}</div>${bm(q)}</div>
 ${btn(esc(q.s),'q:'+q.id,'stem')}
 <div class="row source-row">${q.slide?btn(ic('slide')+esc(D[q.lec].name)+' · p. '+q.slide+(q.bg?' · Background only':''),'view:'+q.lec+':'+q.slide,'source-link'):btn(ic('paper')+'Original paper · p. '+q.page,'view:'+q.doc+':'+q.page,'source-link')}
 ${result?tag(result.revised?'Revised since attempt':missed(q)?'Incorrect':result.ok?'Correct':'Reviewed',missed(q)?'bad':result.ok?'good':''):''}</div>
 ${repeatList(q,true)}</div></article>`
 }).join('')+(max>1?`<div class="row pager">${btn(ic('left')+'Previous','prev','outline',bankPage?'':'disabled')}${sel('bankpage','Go to page',Array.from({length:max},(_,i)=>[i,'Page '+(i+1)+' / '+max]),bankPage)}${btn('Next'+ic('right'),'next','outline',bankPage+1<max?'':'disabled')}</div>`:''):`<div class="empty">${ic(route==='saved'?'save':'search')}<h2>${route==='saved'&&!user.saved.length?'No saved questions yet':'No matching questions'}</h2><p>${route==='saved'&&!user.saved.length?'Use the bookmark beside a question to save it for review.':'Try a different search or clear your filters.'}</p>${btn('Browse all questions','filter:','outline')}</div>`;
 if(max>1)$('bankpage').onchange=e=>{bankPage=+e.target.value;listing();scrollTo(0,0)}
}
let courseGroup='All files';
function lectures(){
 main.innerHTML=`<div class="sectionhead"><div><h1>Lectures</h1><p>Search all 34 course files by title or slide text.</p></div><div id="fileQuestions"></div></div>
 <div class="library">
 <div class="tabs">${['All files','Lectures','Tutorials'].map(k=>btn(k,'library:'+k,k===courseGroup?'selected':'','aria-pressed="'+(k===courseGroup)+'"')).join('')}</div>
 ${subjectButton(libraryFilters)}${selectLec(libraryFilters)}
 <label class="search">${ic('search')}<input type="search" id="search" aria-label="Search lectures" placeholder="Search titles and slide text" value="${esc(lectureSearch)}"></label>
 </div>
 ${selectedTags(libraryFilters)}
 <p class="listcount" id="filecount" role="status"></p>
 <div class="papers" id="list"></div>`;
 $('search').oninput=e=>{lectureSearch=e.target.value;lectureList()};lectureList()
}
const fileKind=i=>i>=16?'Tutorials':'Lectures';
function fileMatch(i){
 const term=lectureSearch.trim().toLowerCase(),d=D[i];
 if(courseGroup!=='All files'&&courseGroup!==fileKind(i))return -1;
 return d.name.toLowerCase().includes(term)?(d.subset?.[0]||1)-1:d.text.findIndex((x,p)=>(!d.subset||d.subset.includes(p+1))&&x.toLowerCase().includes(term));
}
function libraryFiles(c){
 return sortedLectures().filter(i=>matchesId(c.lec,i)&&inSubjects(D[i],c.subjects)&&fileMatch(i)>=0)
}
function lectureList(){
 const term=lectureSearch.trim().toLowerCase();
 const files=libraryFiles(libraryFilters),count=files.length;
 const total=Q.filter(q=>courseIds(q).some(d=>files.includes(d))).length;
 $('fileQuestions').innerHTML=libraryFilters.lec.length&&total?btn(ic('list')+'View '+num(total)+' question'+(total===1?'':'s'),'fileBank','outline'):'';
 $('list').innerHTML=files.map(i=>{
  const d=D[i],kind=fileKind(i),j=fileMatch(i);
  const n=Q.filter(q=>courseIds(q).includes(i)).length;
  return `<article class="card paper">
  ${btn(`<img loading="lazy" src="nutrition/pages/${i}-${j+1}.webp" alt="">`,'view:'+i+':'+(j+1),'cover','aria-label="Open '+esc(d.name)+'"')}
  <div class="meta">${tag(kind.slice(0,-1),kind==='Practicals'?'good':kind==='Tutorials'?'warn':'purple')}${(d.subset?.length||d.pages)} pages${term&&j?' · p. '+(j+1):''}</div>
  <h3>${esc(d.name)}</h3><div class="split">${btn('Open file'+ic('arrow'),'view:'+i+':'+(j+1),'link')}${n?btn(n+' question'+(n===1?'':'s'),'topic:'+i,'outline'):''}</div></article>`
 }).join('')||'<div class="empty"><h2>No matching files</h2><p>Try a different phrase or browse all files.</p>'+btn('View all files','allfiles','outline')+'</div>';
 $('filecount').textContent=count+' matching file'+(count===1?'':'s')
}
function view(i,p=1){
 viewDoc=+i;const range=D[i].subset;
 viewPage=range&&!range.includes(+p)?(+p<range[0]?range[0]:+p>range.at(-1)?range.at(-1):+p<36?19:37):Math.max(1,Math.min(D[i].pages,+p));zoom=false;
 const d=D[i],j=viewPage;
 viewer.innerHTML='<div class="split"><h3>'+esc(d.name)+'</h3>'+iconbtn('x','close','Close viewer')+'</div><div class="tiny">'+esc(d.file)+'</div><div class="viewer"><img data-a="zoom" alt="'+esc(d.name)+' page '+j+'" src="nutrition/pages/'+i+'-'+j+'.webp"></div><div class="split">'+btn(ic('left')+'<span>Previous</span>','vp','outline',"aria-label=Previous "+(j===(range?.[0]||1)?'disabled':''))+sel('page','Page number',(range||Array.from({length:d.pages},(_,n)=>n+1)).map(n=>[n,'Page '+n+(range?'':' / '+d.pages)]),j)+iconbtn('zoom','zoom','Toggle zoom')+btn('<span>Next</span>'+ic('right'),'vn','outline','aria-label=Next '+(j===(range?.at(-1)||d.pages)?'disabled':''))+'</div>';
 $('page').onchange=e=>view(i,e.target.value);
 if(!viewer.open)viewer.showModal()
}
function stepView(dir){const r=D[viewDoc].subset;if(!r)view(viewDoc,viewPage+dir);else view(viewDoc,r[r.indexOf(viewPage)+dir]||viewPage)}
let progressGroup='lecture';
function progress(){
 const bySubject=progressGroup==='subject';
 const groups=bySubject?subjectNames():sortedLectures();
 main.innerHTML='<div class="sectionhead"><div><h1>Your progress</h1><p>Your latest results on this device</p></div>'+btn('Review mistakes','filter:missed','outline')+'</div><div class="grid dashboard"><div class="stack"><div class="card"><div class="split"><div class="tabs progressTabs">'+btn('By lecture','group:lecture',!bySubject?'selected':'','aria-pressed="'+!bySubject+'"')+btn('By topic','group:subject',bySubject?'selected':'','aria-pressed="'+bySubject+'"')+'</div><button class="link" data-a="progressfilter" aria-pressed="false">In progress only</button></div><p class="tiny nolectures" hidden>Nothing in progress. Start a session to track your results here.</p>'+groups.map(i=>{
 const list=Q.filter(q=>bySubject?q.subject===i:courseIds(q).includes(i)),answered=list.filter(q=>user.results[q.id]),right=answered.filter(q=>user.results[q.id].ok).length,total=answered.filter(q=>user.results[q.id].ok!==null).length;
 if(!list.length)return '';
 return '<div class="lecturestat'+(answered.length&&answered.length<list.length?' underway':'')+'"><hr><div class="split"><b>'+esc(bySubject?i:D[i].name)+'</b><small>'+answered.length+' / '+list.length+'</small></div><div class="slim"><i style="width:'+answered.length/list.length*100+'%"></i></div><div class="split"><small>'+(total?Math.round(100*right/total)+'% accuracy':'No score yet')+'</small>'+btn('Questions',(bySubject?'bySubject:':'topic:')+i,'link')+'</div></div>'
 }).join('')+'</div></div><aside class="side"><div class="card"><h2>Written questions</h2>'+stats()+'<hr>'+btn('Practice unanswered','filter:new','link')+'</div>'+'<div class="card"><h2>Recent sessions</h2>'+(user.log.length?user.log.slice(0,10).map((r,i)=>'<hr><div class="split"><b>'+r.mode+'</b><span>'+r.correct+' / '+r.total+'</span></div><small>'+new Date(r.date).toLocaleString()+'</small>'+(i===0&&user.last?'<div>'+btn('See results','results','link')+'</div>':'')).join(''):'<p class="muted" style="margin-top:10px">Finish a practice session or timed exam to see your results.</p>')+'</div></aside></div>'
}
function confirmAction(title,desc,action,label){
 viewDoc=null;
 viewer.innerHTML='<h2>'+title+'</h2><p style="margin:15px 0 25px">'+desc+'</p><div class="row">'+btn('Cancel','close','outline')+btn(label,action,'primary')+'</div>';viewer.showModal()
}
let pending;
function start(list,mode='Practice',shuffle=false,size='All'){
 if(!list.length)return;
 const ids=list.map(q=>q.id);
 if(shuffle)for(let i=ids.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 pending={ids:ids.slice(0,size==='All'?ids.length:+size),pos:0,mode,picks:{},marked:{},duration:mode==='Timed'?cfg.minutes*60000:0};
 if(user.session)confirmAction('Start a new session?','This replaces the session in progress. Answers you already checked are saved.','replace','Start new session');
 else replace()
}
function replace(){
 viewer.close();user.session=pending;pending=null;
 if(user.session.duration)user.session.end=Date.now()+user.session.duration;
 save();go('session')
}
function record(q,choice){user.results[q.id]={choice,ok:q.ans<0?null:isCorrect(q,choice)}}
function current(){
 if(session.mock)return mockItems[session.ids[session.pos]];
 const q=by[session.ids[session.pos]];
 // A previously saved choice must still display the question it answered.
 if(session.originalPicks?.[q.id] && q.before && !q.map4)
  return {...q,...q.before,tableFrom:null,before:null,kind:'Earlier wording'};
 return q
}
function stemHtml(q){
 if(!q.tableFrom)return '<h2>'+esc(q.s)+'</h2>';
 const [stem,table]=q.s.split('\n\n');
 const rows=table.split('\n').map(row=>row.split(/ {2,}/));
 const cells=(row,tag)=>row.map(value=>'<'+tag+'>'+esc(value)+'</'+tag+'>').join('');
 return '<h2>'+esc(stem)+'</h2><table class="examdata"><thead><tr>'+cells(rows[0],'th')+'</tr></thead><tbody>'+
 rows.slice(1).map(r=>'<tr>'+cells(r,'td')+'</tr>').join('')+'</tbody></table>'
}
function revealed(){return !!(session.complete||session.marked[current().id])}
function clock(){
 if(!session.end||session.complete)return;
 const left=Math.ceil((session.end-Date.now())/1000);
 if(left<=0){finish();return}
 if($('clock'))$('clock').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
function questionAttrs(index,state,current=false){
 const label=({good:'Correct',bad:'Incorrect',done:'Answered'})[state]||'Unanswered';
 return 'aria-label="Question '+(index+1)+' · '+label+'" title="'+label+'"'+(current?' aria-current="step"':'')
}
function keysHint(count,single=false){
 return '<div class="keys"><kbd>1</kbd>–<kbd>'+Math.min(count,9)+'</kbd> Choose an answer'+(single?'':'<kbd>←</kbd><kbd>→</kbd> Navigate')+'</div>'
}
function previousText(q){
 if(!q.before||!revealed())return '';
 const {s,o}=q.before;
 return '<details class="earlier"><summary>Earlier wording</summary><p>'+esc(s)+'</p><ol type="A">'+o.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><small>This was the earlier practice version. Your current answer is checked against the question above.</small></details>'
}
function externalSources(q){
 return !q.support?'':'<div class="morepages external"><small>Supplemental references</small>'+q.support.map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+' <span aria-hidden="true">↗</span></a>').join('')+'</div>'
}
function renderQuiz(){
 clearInterval(timer);
 let s=session,q=current(),prior=s.previous?.[q.id],p=s.picks[q.id],show=revealed(),timed=!!(s.mock||s.mode==='Timed')&&!s.complete,known=q.ans>=0,ok=known&&isCorrect(q,p),last=s.pos===s.ids.length-1,d=D[q.lec],src='view:'+q.doc+':'+q.page,link=d?'view:'+q.lec+':'+(q.slide||1):'lectures';
 const n=Object.keys(s.picks).length;
 let out='';
 if(show){
  out='<section class="feedback" role="status"><div class="split"><b class="'+(!known?'':ok?'good':'bad')+'">'+(prior!=null&&p==null?'Revised since attempt':!known?'Ungraded':ok?'Correct':p==null?'Unanswered':'Incorrect')+'</b>'+tag(q.credit)+'</div>'+
  (known?'<p><b>'+keys(q).map(i=>(q.letters?.[i]||letter(i))+'. '+esc(q.o[i])).join('<br>')+'</b></p>':'<p>This item is excluded from your score. Refer to the source note or original paper.</p>')+
  (q.keyNote?'<p class="keynote"><b>Source note</b><br>'+esc(q.keyNote)+'</p>':'')+
  (q.conflict?'<p class="keynote"><b>Compare the paper key with the slide</b><br>'+esc(q.conflict)+'</p>':'')+
  (q.diff?'<p class="keynote"><b>Paper comparison</b><br>The supplied paper or recall marks '+esc(q.diff)+'. '+(q.before?'This practice version uses revised wording or choices.':'See the original paper for comparison.')+'</p>':'')+
  (q.ex?'<p>'+esc(q.ex)+'</p>':'')+
  (q.bg&&q.note&&q.note!==q.ex?'<p>'+esc(q.note)+'</p>':'')+
  (prior!=null&&p==null?'<p>Your earlier selection was '+letter(prior)+'. '+esc(s.previousText?.[q.id]||q.before?.o[prior]||'earlier choice')+'. This option has changed since your attempt.</p>':'')+
  (q.snippet?'<div style="margin-top:15px" class="tiny">Related slide text</div><div class="quote">'+esc(q.snippet)+'</div>':'')+
  '</section>'
 }
 let next=last?(s.complete?'Back to results':'Finish session'):'Next question';
 let action=s.single&&show?btn(ic('back')+'Go back','back','outline'):s.complete?btn(next,last?(s.mock?'mock/'+s.mock:'results'):'advance','primary'):timed?btn(last?'Submit exam':'Next question',last?'finish':'advance','primary'):show?btn(next,last?'finish':'advance','primary'):btn(known?'Check answer':'Review source','check','primary',p==null?'disabled':'');
 let sources='<section class="card stack sources">'+heading('book','Study sources');
 if(q.slide) sources+='<div><small>'+(q.bg?'Background only':'Course page')+' · Page '+q.slide+'</small><h3 style="margin-top:5px">'+esc(d.name)+'</h3>'+(q.bg?'<p class="tiny">'+esc(q.support?'This slide gives context. A separate reference supports the review.':'This page covers part of the topic. See the paper for the original question.')+'</p>':'')+(show?btn('<img src="nutrition/pages/'+q.lec+'-'+q.slide+'.webp" alt="Open linked lecture page">',link,'preview'):'')+'</div>'+btn(ic('slide')+(q.bg?'View background page':'View lecture slide'),link,'outline');
 else sources+='<p class="muted">'+('No matching course page found for '+esc(q.missing)+'. The original paper is available below.')+'</p>'+btn(ic('book')+(d?'Browse lecture':'Search lectures'),link,'outline');
 if(q.extra) sources+='<div class="morepages"><small>Also in the course</small>'+q.extra.map(([i,p])=>btn(esc(D[i].name)+' · p. '+p,'view:'+i+':'+p,'link')).join('')+'</div>';
 if(q.support)sources+=show?externalSources(q):'<span class="tiny muted">Supplemental references appear with feedback.</span>';
 if(q.doc===66||q.doc===67)sources+=show?btn(ic('book')+'Original answer key','view:'+q.doc+':'+(q.doc===66?6:parseInt(q.num)<82?1:2),'outline'):'';
 if(q.tableFrom&&show)sources+=btn(ic('paper')+'Table source · ICA 1 A · p. '+q.tableFrom[1],'view:'+q.tableFrom.join(':'),'outline');
 if(q.clip)sources+=btn(ic('zoom')+'Original screenshot','clip','outline');
 sources+=(s.mock?'':btn(ic('paper')+'Original paper · p. '+q.page,src,'outline'))+btn('Back to question','returnquestion','link phone')+'</section>';
 main.innerHTML='<div class="split sessionbar"><div class="row">'+btn(ic('back')+(s.single?'Back':s.complete?'Results':'Save & exit'),s.mock?(s.complete?'mock/'+s.mock:'mocks'):s.single?'back':s.complete?'results':'study','link')+'<span class="muted">'+(s.single?'Question bank':s.complete?'Review':s.mode)+'</span></div><div class="row">'+(timed?(s.end?ic('clock')+'<b id="clock"></b>':''):btn(ic('book')+'Sources','sourcejump','link phone'))+(s.single?'':'<b>'+(s.pos+1)+' / '+num(s.ids.length)+'</b>')+'</div></div><div class="grid quiz"><section class="card question"><div class="split">'+(s.mock?mockLabels(q,s):labels(q)+bm(q))+'</div>'+(q.context?'<p class="casecontext">'+esc(q.context)+'</p>':'') +stemHtml(q)+(prior!=null&&!show?'<p class="auditnote">This question changed since your last selection. Choose again to score the revised version.</p>':'')+(timed?'':previousText(q)+repeatList(q))+
 (q.img?'<img class="figure" src="'+"nutrition/"+q.img+'" data-a="figure" alt="Nutrition information from the original paper">':'')+
 (keys(q).length>1&&!show?'<p class="auditnote">More than one answer is accepted. Choose any one.</p>':'')+'<div>'+q.o.map((o,i)=>btn('<span class="letter">'+(q.letters?.[i]||letter(i))+'</span><span>'+esc(o)+'</span>'+(show&&known&&(isCorrect(q,i)||p===i)?ic(isCorrect(q,i)?'check':'x'):''),'pick:'+i,'answer '+(show&&known?(isCorrect(q,i)?'good':p===i?'bad':''):p===i?'pick':''),(show?'disabled ':'')+'aria-pressed="'+(p===i)+'"')).join('')+'</div>'+out+'<hr><div class="split qactions">'+
 (s.single?(show?btn('Try again','retry','outline'):'<span></span>'):btn('Previous','previous','outline',s.pos?'':'disabled'))+'<div class="row">'+(!timed&&!s.complete&&!s.single&&!show?btn(last?'Finish':'Skip',last?'finish':'advance','link'):'')+action+'</div></div>'+keysHint(q.o.length,s.single)+'</section><aside class="side">'+
 (s.single?'':'<div class="card"><div class="split"><h2>Questions</h2><small>'+n+' answered</small></div><div class="slim"><i style="width:'+n/s.ids.length*100+'%"></i></div><div class="matrix">'+s.ids.map((id,i)=>{
 const row=s.mock?mockItems[id]:by[id];const state=!(id in s.picks)?'':(s.complete||s.marked[id])&&row.ans>=0?(isCorrect(row,s.picks[id])?'good':'bad'):'done';
 return btn(i+1,'jump:'+i,(i===s.pos?'here ':'')+state+(s.flags?.[id]?' flagged':''),questionAttrs(i,state,i===s.pos))
 }).join('')+'</div>'+(!s.complete?btn(timed?'Submit exam':'Finish session','finish','outline wide finish'):'')+'</div>')+
 (timed?'<div class="card muted">Answers and sources unlock after you submit.'+(s.end?' The clock continues if you leave this page.':' Your answers are saved on this device.')+'</div>':sources)+'</aside></div>';
 const here=main.querySelector('.here');if(here)here.parentNode.scrollTop=Math.max(0,here.offsetTop-here.parentNode.firstElementChild.offsetTop-105);
 if(timed&&s.end){timer=setInterval(clock,1000);clock()}
}
function jump(i){session.pos=Math.max(0,Math.min(i,session.ids.length-1));save();renderQuiz();scrollTo(0,0)}
function finish(){
 if(session.complete||session.single)return;if(session.mock){finishMock();return}clearInterval(timer);viewer.close();
 const s=session;s.complete=true;
 for(const id of s.ids)if(id in s.picks)record(by[id],s.picks[id]);
 const total=s.ids.filter(id=>by[id].ans>=0&&s.previous?.[id]==null&&(s.mode==='Timed'||id in s.picks)).length,correct=s.ids.filter(id=>isCorrect(by[id],s.picks[id])).length;
 s.correct=correct;s.total=total;user.last=s;user.log.unshift({date:Date.now(),mode:s.mode,correct,total});user.log.length=Math.min(20,user.log.length);delete user.session;save();go('results')
}
function results(){
 const s=user.last,answered=Object.keys(s.picks).length,priorCount=Object.keys(s.previous||{}).length;session=s;
 main.innerHTML='<div class="sectionhead"><h1>Session results</h1>'+btn('New session','study','outline')+'</div><div class="card scorecard"><div class="split"><div><h2>'+(s.total?Math.round(100*s.correct/s.total)+'% · '+s.correct+' of '+s.total+' correct':'No graded answers')+'</h2><p class="muted">'+answered+' answered · '+(s.ids.length-answered-priorCount)+' skipped · '+(priorCount?priorCount+' revised since attempt · ':'')+s.ids.filter(id=>by[id].ans<0).length+' ungraded</p></div>'+btn('Review','review:0','primary')+'</div><hr><div class="matrix">'+s.ids.map((id,i)=>{
 const state=!(id in s.picks)?'':by[id].ans<0?'done':isCorrect(by[id],s.picks[id])?'good':'bad';
 return btn(i+1,'review:'+i,state,questionAttrs(i,state))
 }).join('')+'</div><hr><div class="row resultkey"><span class="tag good">Correct</span><span class="tag bad">Incorrect</span><span class="tag purple">Ungraded</span><span class="tag">Skipped</span></div><small>Skipped questions count toward your score in timed exams only.</small></div>'
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-a]');if(!el||!Q)return;
 const [a,b,c]=el.dataset.a.split(':'),q=session&&current();
 if(session?.mock&&!session.complete&&session.end&&session.end<=Date.now()&&['mock','answers'].includes(route)){finishMock();return}
 if(a==='openmock')go('mock/'+b);
 else if(a==='mflag'){if(session.flags[q.id])delete session.flags[q.id];else session.flags[q.id]=true;save();renderQuiz();main.querySelector('[data-a="mflag"]')?.focus({preventScroll:true})}
 else if(a==='mreview'){session.pos=+b;save();go('answers/'+session.mock)}
 else if(a==='retakemock')confirmAction('Retake mock '+session.mock+'?', 'This replaces your answers and score for this mock. '+(user.mockMinutes?'The new time limit is '+user.mockMinutes+' minutes.':'There is no time limit.'),'restartmock','Retake');
 else if(a==='restartmock'){viewer.close();const n=session.mock;newMock(n);go('mock/'+n)}
 else if(a==='cfg'){
  if(b==='exam')changeExam(cfg,c);else cfg[b]=b==='size'&&c!=='All'?+c:c;
  study();main.querySelector('[data-a="'+el.dataset.a+'"]')?.focus({preventScroll:true})
 }
 else if(a==='choose')openPicker(b);
 else if(a==='applyPicker')commitPicker();
 else if(a==='resetPicker'){
  const dlg=$('subjectDialog');
  for(const input of dlg.querySelectorAll('input[type=checkbox]'))input.checked=false;
  const search=dlg.querySelector('input[type=search]');
  if(search){search.value='';search.oninput()}
  dlg.onchange()
 }
 else if(a==='cancelPicker')$('subjectDialog').close();
 else if(a==='removeChoice'){
  const state=chosenState();
  state[b]=values(state[b]).filter((_,i)=>i!==+c);
  refreshSelection(b)
 }
 else if(a==='resetChoices'){
  const state=chosenState();
  for(const kind of ['subjects','doc','lec'])if(kind in state)state[kind]=[];
  refreshSelection('subjects')
 }
 else if(a==='fileBank'){
  f=filter();f.lec=libraryFiles(libraryFilters).map(String);bankPage=0;bankOrigin=null;go('bank')
 }
 else if(a==='shuffle'){cfg.shuffle=!cfg.shuffle;study();main.querySelector('[data-a="shuffle"]')?.focus({preventScroll:true})}
 else if(a==='start')start(sessionPool(cfg),cfg.mode,cfg.shuffle,cfg.size);
 else if(a==='replace')replace();
 else if(a==='group'){progressGroup=b;progress()}
 else if(a==='bySubject'){f=filter();f.subjects=[b];bankPage=0;bankOrigin=null;go('bank')}
 else if(a==='progressfilter'){
  const on=el.getAttribute('aria-pressed')==='false';
  el.setAttribute('aria-pressed',on);el.textContent=on?'Show all lectures':'In progress only';
  main.querySelectorAll('.lecturestat:not(.underway)').forEach(row=>row.hidden=on);
  main.querySelector('.nolectures').hidden=!on||!!main.querySelector('.underway')
 }
 else if(a==='filters'){bankExpanded=!bankExpanded;el.setAttribute('aria-expanded',bankExpanded);$('filterrow').classList.toggle('expanded',bankExpanded)}
 else if(a==='library'||a==='allfiles'){courseGroup=b||'All files';if(a==='allfiles'){lectureSearch='';libraryFilters.subjects=[];libraryFilters.lec=[]}lectures()}
 else if(a==='sourcejump'){main.querySelector('.sources')?.scrollIntoView({block:'start'})}
 else if(a==='returnquestion'){main.querySelector('.sessionbar')?.scrollIntoView({block:'start'})}
 else if(a==='resume')go('session');
 else if(a==='selection')start(bankList);
 else if(a==='filter'||a==='topic'){bankOrigin=null;f=filter();if(a==='filter')f.state=b||'';else f.lec=[b];bankPage=0;go('bank')}
 else if(a==='next'||a==='prev'){bankPage+=a==='next'?1:-1;listing();scrollTo(0,0)}
 else if(a==='audit'){bankPage=0;f.state=f.state===b?'':b;bank();main.querySelector('[data-a="audit:'+b+'"]')?.focus({preventScroll:true})}
 else if(a==='clear'){bankPage=0;f=filter();bank()}
 else if(a==='q'){bankOrigin={id:b,offset:window.scrollY,url:location.hash};go('question/'+b)}
 else if(a==='bm'){let exists=user.saved.includes(b);user.saved=exists?user.saved.filter(i=>i!==b):[...user.saved,b];save();header();if(route==='bank'||route==='saved')listing();else el.outerHTML=bm(by[b]);notify(exists?'Removed from saved questions':'Question saved')}
 else if(a==='pick'&&!revealed()){if(session.previous)delete session.previous[q.id];if(session.previousText)delete session.previousText[q.id];if(session.originalPicks)delete session.originalPicks[q.id];session.picks[q.id]=+b;save();renderQuiz();main.querySelector('[data-a="pick:'+b+'"]')?.focus({preventScroll:true})}
 else if(a==='check'&&!revealed()&&q.id in session.picks){session.marked[q.id]=true;record(q,session.picks[q.id]);save();renderQuiz();main.querySelector('.feedback')?.scrollIntoView({block:'nearest'})}
 else if(a==='retry'){session.picks={};session.marked={};renderQuiz()}
 else if(a==='jump')jump(+b);
 else if(a==='advance'||a==='previous')jump(session.pos+(a==='advance'?1:-1));
 else if(a==='finish'){let left=session.ids.length-Object.keys(session.picks).length;confirmAction('Finish this session?',left?left+' unanswered questions remain.'+((session.mock||session.mode==='Timed')?' They will count as incorrect.':' They will be excluded from the score.'):'Your answers will be scored and saved on this device.','confirm','Finish')}
 else if(a==='confirm')finish();
 else if(a==='review'){user.last.pos=+b;go('review')}
 else if(a==='back'){if(history.state?.inside)history.back();else go('bank')}
 else if(a==='view')view(b,c);
 else if(a==='figure'||a==='clip'){viewer.innerHTML='<div class="split"><h3>Question image</h3>'+iconbtn('x','close','Close viewer')+'</div><div class="viewer"><img data-a="zoom" src="'+(a==='clip'?'nutrition/'+q.clip:'nutrition/'+q.img)+'" alt="Original exam figure"></div>';viewDoc=null;viewer.showModal()}
 else if(a==='vp'||a==='vn')stepView((a==='vn'?1:-1));
 else if(a==='zoom'){viewer.querySelector('.viewer').classList.toggle('zoom')}
 else if(a==='close')viewer.close();
 else go(a)
});
window.addEventListener('keydown',e=>{
 if($('subjectDialog').open||e.target.matches('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(viewer.open){if(viewDoc!=null&&['ArrowLeft','ArrowRight'].includes(e.key))stepView((e.key==='ArrowLeft'?-1:1));return}
 if((route==='bank'||route==='lectures'||route==='saved')&&e.key==='/'&&$('search')){e.preventDefault();$('search').focus();return}
 if(!session||!['session','question','review','mock','answers'].includes(route)||route==='mock'&&session.complete)return;
 if(/^[1-4]$/.test(e.key))main.querySelector('[data-a="pick:'+(+e.key-1)+'"]')?.click();
 if(e.key==='ArrowRight')jump(session.pos+1);
 if(e.key==='ArrowLeft')jump(session.pos-1);
});
window.addEventListener('hashchange',e=>{if(location.hash.startsWith('#question/')&&e.oldURL)history.replaceState({inside:true},'');router()});
const mockBank=[[{"form":1,"lec":27,"slide":19,"s":"A child has low serum ferritin with normal hemoglobin, MCV and transferrin saturation. Which stage of iron deficiency is most likely?","o":["Latent iron deficiency","Iron deficiency anemia","Normal iron status","Prelatent iron deficiency"],"ex":"Ferritin falls as stores decline. Normal transferrin saturation with a normal hemoglobin level favors the prelatent stage.","ica":false,"id":"m1.1","num":1,"ans":3,"credit":"Mock final"},{"form":1,"lec":3,"slide":24,"s":"Which of the following pairs consists of insoluble dietary fibers?","o":["Cellulose and lignin","Gums and mucilages","Pectin and cellulose","Lignin and pectin"],"ex":"Cellulose and lignin are insoluble. Pectin, gums and mucilages are soluble fibers.","ica":true,"id":"m1.2","num":2,"ans":0,"credit":"Mock final"},{"form":1,"lec":14,"slide":11,"s":"Which of the following describes the uptake of glucose and fructose from the intestinal lumen, respectively?","o":["Active transport and simple diffusion","Simple diffusion and facilitated diffusion","Active transport and facilitated diffusion","Facilitated diffusion and active transport"],"ex":"Glucose enters by secondary active transport, while fructose enters by facilitated diffusion.","ica":false,"id":"m1.3","num":3,"ans":2,"credit":"Mock final"},{"form":1,"lec":9,"slide":36,"s":"Synthesis of which breast milk constituent accounts most directly for the increased carbohydrate requirement during lactation?","o":["Triglyceride","Lactose","Lactoferrin","Casein"],"ex":"The mammary gland uses glucose to synthesize lactose, the main carbohydrate in breast milk.","ica":false,"id":"m1.4","num":4,"ans":1,"credit":"Mock final"},{"form":1,"lec":12,"slide":21,"s":"An elderly patient with atrophic gastritis develops anemia and numbness in both feet. Which vitamin deficiency is most likely?","o":["Riboflavin","Pyridoxine","Cobalamin","Folate"],"ex":"Atrophic gastritis impairs the absorption of vitamin B12, also called cobalamin. Deficiency can cause both anemia and neurological symptoms.","ica":false,"id":"m1.5","num":5,"ans":2,"credit":"Mock final"},{"form":1,"lec":27,"slide":28,"s":"A schoolgirl with iron deficiency has a persistent craving for laundry starch. What is this form of pica called?","o":["Geophagia","Pagophagia","Amylophagia","Trichophagia"],"ex":"Amylophagia refers to the ingestion of starch. Geophagia refers to earth or clay and pagophagia to ice.","ica":false,"id":"m1.6","num":6,"ans":2,"credit":"Mock final"},{"form":1,"lec":3,"slide":5,"s":"A 300 g breakfast provides 450 kcal. How much of a second breakfast with an energy density of 2.5 kcal/g would provide the same energy?","o":["180 g","200 g","120 g","270 g"],"ex":"The energy required is 450 kcal. Dividing by 2.5 kcal/g gives 180 g.","ica":true,"id":"m1.7","num":7,"ans":0,"credit":"Mock final"},{"form":1,"lec":14,"slide":14,"s":"A 2-year-old boy who previously tolerated milk develops abdominal distension and watery diarrhea after drinking milk. He had gastroenteritis two weeks ago. What is the most likely cause?","o":["Secondary lactase deficiency","Congenital lactase deficiency","Primary adult-type hypolactasia","Congenital sucrase deficiency"],"ex":"Damage to the small intestinal mucosa following infection can cause a temporary loss of lactase activity.","ica":false,"id":"m1.8","num":8,"ans":0,"credit":"Mock final"},{"form":1,"lec":11,"slide":3,"s":"Which of the following can be counted as a free vegetable in a diabetic meal plan?","o":["Green peas","Sweet potato","Sweet corn","Cucumber"],"ex":"Cucumber belongs to the free vegetable group, with less than 4 g of carbohydrate per serving.","extra":[[11,2]],"ica":false,"id":"m1.9","num":9,"ans":3,"credit":"Mock final"},{"form":1,"lec":10,"slide":8,"s":"Compared with colostrum, which change is expected in breast milk on the tenth day after delivery?","o":["Lower lactose and higher immunoglobulin content","Higher lactose and lower immunoglobulin content","Lower lactose and lower immunoglobulin content","Higher lactose and higher immunoglobulin content"],"ex":"Transitional milk contains more lactose and fat but less total protein and fewer immunoglobulins than colostrum.","ica":false,"id":"m1.10","num":10,"ans":1,"credit":"Mock final"},{"form":1,"lec":4,"slide":30,"s":"A patient receives adequate protein but too few calories after surgery. Why does increasing his carbohydrate and fat intake improve the use of dietary protein for tissue repair?","o":["Fewer amino acids enter the circulation","More amino acids are deaminated in the liver","More amino acids are converted to glucose","Fewer amino acids are oxidized for energy"],"ex":"Adequate energy from other nutrients spares amino acids for protein synthesis and tissue repair.","protein":true,"ica":true,"id":"m1.11","num":11,"ans":3,"credit":"Mock final"},{"form":1,"lec":24,"slide":5,"s":"A child weaned onto a low-protein cereal diet presents with bilateral pitting edema and an enlarged fatty liver. Which laboratory finding best explains the edema?","o":["Decreased serum transferrin","Decreased plasma glucose","Decreased plasma albumin","Decreased blood hemoglobin"],"ex":"In kwashiorkor, hypoalbuminemia reduces plasma oncotic pressure and contributes to edema.","ica":true,"id":"m1.12","num":12,"ans":2,"credit":"Mock final"},{"form":1,"lec":23,"slide":2,"s":"A 2-year-old boy has a weight-for-height z-score of −2.6 and a height-for-age z-score of −0.4. There is no edema. How would you classify his nutritional status using these measurements?","o":["Severe wasting","Severe stunting","Moderate stunting","Moderate wasting"],"ex":"Weight-for-height between −3 and −2 indicates moderate wasting. His height-for-age is within the normal range.","ica":true,"id":"m1.13","num":13,"ans":3,"credit":"Mock final"},{"form":1,"lec":9,"slide":9,"s":"A woman weighed 72 kg before pregnancy and is 1.60 m tall. What is the recommended total weight gain for her singleton pregnancy?","o":["5–9 kg","11.5–16 kg","7–11.5 kg","12.5–18 kg"],"ex":"Her pre-pregnancy BMI was 72 ÷ 1.60² = 28.1 kg/m². The recommended gain for a BMI of 25–29.9 is 7–11.5 kg.","ica":false,"id":"m1.14","num":14,"ans":2,"credit":"Mock final"},{"form":1,"lec":8,"slide":23,"s":"A patient has a persistently low calcium intake but a normal serum calcium level. Which change helps maintain the serum level at the expense of skeletal mass?","o":["Increased bone mineralization","Increased bone resorption","Increased urinary calcium loss","Decreased parathyroid hormone release"],"ex":"Calcium can be mobilized from bone to maintain the blood calcium concentration despite inadequate intake.","ica":true,"id":"m1.15","num":15,"ans":1,"credit":"Mock final"},{"form":1,"lec":31,"slide":5,"s":"A patient on insulin becomes sweaty, shaky and hungry after missing lunch. What is the most likely metabolic disturbance?","o":["Hyperosmolarity","Hyperglycemia","Ketoacidosis","Hypoglycemia"],"ex":"Missing a meal after taking insulin can lead to a fall in blood glucose. Sweating, tremor and hunger are typical warning signs.","ica":false,"id":"m1.16","num":16,"ans":3,"credit":"Mock final"},{"form":1,"lec":28,"slide":27,"s":"A healthy woman planning her first pregnancy has no risk factors for neural tube defects. Which daily dose of folic acid is recommended starting one month before conception?","o":["4.0 mg","0.4 mg","0.1 mg","1.0 mg"],"ex":"For an average-risk pregnancy, the recommended daily supplement is 400 micrograms, equivalent to 0.4 mg.","ica":false,"id":"m1.17","num":17,"ans":1,"credit":"Mock final"},{"form":1,"lec":33,"slide":5,"s":"A child with cystic fibrosis has bulky, oily stools despite a good appetite. Which stool test most directly assesses exocrine pancreatic function?","o":["Fecal elastase","Fecal occult blood","Fecal calprotectin","Fecal reducing sugars"],"ex":"Fecal elastase reflects pancreatic enzyme secretion. It is used to investigate pancreatic insufficiency.","ica":false,"id":"m1.18","num":18,"ans":0,"credit":"Mock final"},{"form":1,"lec":5,"slide":6,"s":"Which of the following changes is expected with increased hypothalamic neuropeptide Y activity?","o":["Increased food intake and decreased energy expenditure","Decreased food intake and increased energy expenditure","Decreased food intake and decreased energy expenditure","Increased food intake and increased energy expenditure"],"ex":"Neuropeptide Y promotes eating and decreases energy expenditure, favoring fat storage.","ica":true,"id":"m1.19","num":19,"ans":0,"credit":"Mock final"},{"form":1,"lec":10,"slide":17,"s":"A 6-month-old infant is starting complementary feeding. If his daily energy requirement is 650 kcal, approximately how much should come from complementary foods?","o":["325 kcal","260 kcal","130 kcal","65 kcal"],"ex":"At six months, complementary foods provide about 20% of energy. This is 0.20 × 650 = 130 kcal.","ica":false,"id":"m1.20","num":20,"ans":2,"credit":"Mock final"},{"form":1,"lec":11,"slide":8,"s":"A patient with diabetes eats breakfast at 7 am and has lunch at 3 pm because of his work. If he cannot change his meal times, which adjustment best follows the meal-spacing advice?","o":["Include a planned midmorning snack","Add his morning snack to breakfast","Divide his evening meal into two portions","Move his afternoon snack to bedtime"],"ex":"The eight-hour interval exceeds the recommended four to six hours. A snack during this gap helps limit fluctuations in blood glucose.","ica":false,"id":"m1.21","num":21,"ans":0,"credit":"Mock final"},{"form":1,"lec":35,"slide":1,"s":"A boy develops wheezing and generalized urticaria within minutes of eating a biscuit containing peanuts. Which event directly triggers histamine release?","o":["Binding of IgG to neutrophils","Activation of mucosal T lymphocytes","Deposition of IgA in the mucosa","Cross-linking of IgE on mast cells"],"ex":"The allergen cross-links specific IgE on mast cells and basophils, triggering release of preformed mediators.","ica":false,"id":"m1.22","num":22,"ans":3,"credit":"Mock final"},{"form":1,"lec":21,"slide":4,"s":"A child on repeated courses of oral glucocorticoids has gained weight while his height percentile has fallen. Which pattern is expected if his condition is due to suppression of the hypothalamic–pituitary–adrenal axis?","o":["Low ACTH and high endogenous cortisol","High ACTH and low endogenous cortisol","Low ACTH and low endogenous cortisol","High ACTH and high endogenous cortisol"],"ex":"Exogenous glucocorticoids suppress ACTH secretion, reducing endogenous cortisol production.","ica":true,"id":"m1.23","num":23,"ans":2,"credit":"Mock final"},{"form":1,"lec":7,"slide":7,"s":"A patient receiving long-term intravenous nutrition develops impaired glucose tolerance. The trace element omitted from his solution normally enhances insulin action. Which element is it?","o":["Chromium","Manganese","Copper","Selenium"],"ex":"Chromium enhances insulin action. Deficiency can produce a diabetes-like disturbance of glucose tolerance.","ica":true,"id":"m1.24","num":24,"ans":0,"credit":"Mock final"},{"form":1,"lec":32,"slide":12,"s":"Which growth factor is increased in the proposed link between obesity, hyperinsulinemia and cancer?","o":["Vascular endothelial growth factor","Insulin-like growth factor 1","Transforming growth factor beta","Platelet-derived growth factor"],"ex":"The proposed pathway links hyperinsulinemia to increased IGF-1 and activation of growth-related signaling pathways.","ica":false,"id":"m1.25","num":25,"ans":1,"credit":"Mock final"},{"form":1,"lec":22,"slide":2,"s":"A woman with central obesity has increased hepatic VLDL production. Which change in LDL particles is most likely to accompany her hypertriglyceridemia?","o":["Smaller size and lower density","Larger size and lower density","Larger size and higher density","Smaller size and higher density"],"ex":"Remodeling of lipoproteins in the presence of excess VLDL favors the formation of small, dense LDL.","ica":true,"id":"m1.26","num":26,"ans":3,"credit":"Mock final"},{"form":1,"lec":29,"slide":18,"s":"A 20-year-old student has weekly episodes for six months of eating large amounts of food with loss of control. She fasts the following day to avoid gaining weight. Her self-esteem depends on her weight. Her BMI is 22 kg/m². What is the most likely diagnosis?","o":["Bulimia nervosa","Anorexia nervosa","Avoidant restrictive food intake disorder","Binge eating disorder"],"ex":"Recurrent binges followed by compensatory fasting suggest bulimia nervosa. Vomiting is only one possible compensatory behavior.","ica":false,"id":"m1.27","num":27,"ans":0,"credit":"Mock final"},{"form":1,"lec":31,"slide":4,"s":"A man with poorly controlled type 2 diabetes has high serum triglycerides. Failure of insulin to suppress which process increases the supply of fatty acids to his liver?","o":["Gluconeogenesis in the liver","Lipolysis in adipose tissue","Glycogenolysis in the liver","Lipogenesis in adipose tissue"],"ex":"Adipose triglyceride breakdown releases fatty acids. The liver uses these to synthesize triglycerides.","ica":false,"id":"m1.28","num":28,"ans":1,"credit":"Mock final"},{"form":1,"lec":11,"slide":9,"s":"A diabetic patient is allowed 4 carbohydrate exchanges at lunch. He has already consumed 30 g of carbohydrate. How much more can he take at this meal?","o":["45 g","30 g","60 g","15 g"],"ex":"Four exchanges provide 4 × 15 = 60 g. After 30 g, two exchanges remain.","ica":false,"id":"m1.29","num":29,"ans":1,"credit":"Mock final"},{"form":1,"lec":4,"slide":19,"s":"Lecithin keeps oil droplets dispersed in a salad dressing. To which class of lipids does it belong?","o":["Phospholipids","Cholesteryl esters","Sterols","Triglycerides"],"ex":"Lecithin is a phospholipid. Its affinity for both water and fat allows it to act as an emulsifier.","ica":true,"id":"m1.30","num":30,"ans":0,"credit":"Mock final"},{"form":1,"lec":9,"slide":27,"s":"Which adaptation helps the mother meet the increased fetal demand for calcium in the third trimester?","o":["Increased renal calcium excretion","Increased intestinal calcium absorption","Reduced intestinal phosphate absorption","Reduced placental calcium transfer"],"ex":"Maternal calcium absorption increases to meet the demands of fetal skeletal mineralization.","ica":false,"id":"m1.31","num":31,"ans":1,"credit":"Mock final"},{"form":1,"lec":36,"slide":5,"s":"A patient receives 1 L of 15% dextrose and 500 mL of 8% amino acids daily. If both provide 4 kcal/g, how much energy is supplied per day?","o":["760 kcal","1,040 kcal","600 kcal","920 kcal"],"ex":"The solutions supply 150 g of dextrose and 40 g of amino acids. Together they provide 190 × 4 = 760 kcal.","ica":false,"id":"m1.32","num":32,"ans":0,"credit":"Mock final"},{"form":1,"lec":28,"slide":43,"s":"At 17 weeks of gestation, ultrasound suggests an open neural tube defect. Which maternal serum marker is most likely to be elevated?","o":["Inhibin","Alpha-fetoprotein","Human chorionic gonadotropin","Unconjugated estriol"],"ex":"An open neural tube defect can raise maternal serum alpha-fetoprotein during the second trimester.","ica":false,"id":"m1.33","num":33,"ans":1,"credit":"Mock final"},{"form":1,"lec":13,"slide":9,"s":"A patient with impaired bile secretion develops steatorrhea. Which of the following would be most readily absorbed?","o":["Medium-chain triglycerides","Cholesterol esters","Long-chain triglycerides","Long-chain fatty acids"],"ex":"Medium-chain triglycerides depend less on bile for absorption and supply energy in fat malabsorption.","ica":false,"id":"m1.34","num":34,"ans":0,"credit":"Mock final"},{"form":1,"lec":4,"slide":34,"s":"A vegetarian who relies mainly on beans adds rice to her meals. Which amino acid in rice helps to improve the protein quality of this combination?","o":["Tryptophan","Threonine","Lysine","Methionine"],"ex":"Beans are relatively low in methionine. Rice supplies more of this amino acid, making the two foods complementary.","protein":true,"ica":true,"id":"m1.35","num":35,"ans":3,"credit":"Mock final"},{"form":1,"lec":32,"slide":8,"s":"Which component of red meat has been implicated in the association between high red meat intake and colorectal cancer?","o":["Muscle glycogen","Branched-chain amino acids","Dietary creatine","Heme iron"],"ex":"Heme iron is among the proposed contributors to the association between red meat and colorectal cancer.","ica":false,"id":"m1.36","num":36,"ans":3,"credit":"Mock final"},{"form":1,"lec":34,"slide":6,"s":"A student with seasonal allergic rhinitis complains of itching of the lips and palate immediately after eating a raw apple. He tolerates cooked apple. What is the most likely diagnosis?","o":["Fructose malabsorption","Oral allergy syndrome","Eosinophilic gastroenteritis","Food protein-induced enterocolitis"],"ex":"Rapid oral symptoms with raw fruit in a pollen-sensitive individual suggest cross-reactivity between pollen and food proteins.","ica":false,"id":"m1.37","num":37,"ans":1,"credit":"Mock final"},{"form":1,"lec":15,"slide":12,"s":"A patient with a poor gag reflex is being fed through a gastric tube. Which of the following measures reduces the risk of aspiration?","o":["Place the patient flat on the right side","Place the patient flat on the left side","Elevate the head of the bed to 40°","Elevate the foot of the bed to 30°"],"ex":"Raising the head of the bed above 30° during feeding helps reduce aspiration risk.","ica":false,"id":"m1.38","num":38,"ans":2,"credit":"Mock final"},{"form":1,"lec":16,"slide":1,"s":"A child with chronic liver disease has ascites and an enlarged spleen. Which change resulting from portal hypertension directly favors fluid accumulation in the peritoneal cavity?","o":["Decreased portal hydrostatic pressure","Increased portal hydrostatic pressure","Increased plasma oncotic pressure","Decreased peritoneal oncotic pressure"],"ex":"Portal hypertension raises hydrostatic pressure in the portal circulation, favoring movement of fluid into the peritoneal cavity.","ica":false,"id":"m1.39","num":39,"ans":1,"credit":"Mock final"},{"form":1,"lec":12,"slide":20,"s":"A 50-year-old man requires 2,600 kcal/day. Assuming a similar activity level, what is his approximate daily requirement at age 60?","o":["2,470 kcal","2,730 kcal","2,340 kcal","2,535 kcal"],"ex":"Using a 5% reduction per decade, his requirement falls by 130 kcal/day to 2,470 kcal/day.","ica":false,"id":"m1.40","num":40,"ans":0,"credit":"Mock final"},{"form":1,"lec":36,"slide":15,"s":"Two days after parenteral feeding is started in a severely malnourished patient, an arrhythmia develops. Which set of serum electrolyte changes suggests refeeding syndrome?","o":["Low phosphate, low potassium, high magnesium","High phosphate, low potassium, low magnesium","Low phosphate, low potassium, low magnesium","Low phosphate, high potassium, low magnesium"],"ex":"The rise in insulin after refeeding can lower serum phosphate, potassium and magnesium, predisposing to arrhythmias.","ica":false,"id":"m1.41","num":41,"ans":2,"credit":"Mock final"},{"form":1,"lec":15,"slide":14,"s":"A patient has poor digestion and absorption of intact protein. Which type of enteral formula supplies nitrogen as free amino acids?","o":["Modular","Monomeric","Polymeric","Oligomeric"],"ex":"A monomeric formula supplies amino acids that do not require further protein digestion.","ica":false,"id":"m1.42","num":42,"ans":1,"credit":"Mock final"},{"form":1,"lec":34,"slide":7,"s":"A well breastfed infant passes small amounts of blood and mucus in the stool. He is gaining weight and has no fever or vomiting. Which food-related disorder is most likely?","o":["Food protein-induced enterocolitis","Congenital lactase deficiency","Allergic proctocolitis","Food protein-induced enteropathy"],"ex":"Blood in the stool of an otherwise well young infant is characteristic of food protein-induced allergic proctocolitis.","ica":false,"id":"m1.43","num":43,"ans":2,"credit":"Mock final"},{"form":1,"lec":14,"slide":24,"s":"A child with chronic diarrhea and poor weight gain has positive anti-endomysial antibodies. Which finding is expected on small intestinal biopsy?","o":["Short villi with shallow crypts","Tall villi with deep crypts","Tall villi with shallow crypts","Short villi with deep crypts"],"ex":"Celiac disease causes villous atrophy with crypt hyperplasia. This reduces the absorptive surface.","extra":[[35,2]],"ica":false,"id":"m1.44","num":44,"ans":3,"credit":"Mock final"},{"form":1,"lec":29,"slide":8,"s":"Which combination of findings is most typical of prolonged starvation in anorexia nervosa?","o":["Hyperglycemia and hyperthermia","Hyperglycemia and hypothermia","Hypoglycemia and hyperthermia","Hypoglycemia and hypothermia"],"ex":"Low blood glucose and reduced body temperature are typical physical findings in severe dietary restriction.","ica":false,"id":"m1.45","num":45,"ans":3,"credit":"Mock final"},{"form":1,"lec":36,"slide":13,"s":"A white precipitate appears in a parenteral nutrition bag after the minerals are added. Which two components most likely reacted?","o":["Calcium and chloride","Sodium and phosphate","Calcium and phosphate","Potassium and chloride"],"ex":"Calcium and phosphate can combine to form an insoluble calcium phosphate precipitate.","ica":false,"id":"m1.46","num":46,"ans":2,"credit":"Mock final"},{"form":1,"lec":6,"slide":9,"s":"A patient whose diet consists mainly of maize develops diarrhea, a scaly rash and memory loss. The deficient vitamin is needed for the synthesis of which coenzymes?","o":["FAD and FMN","NAD and NADP","TPP and PLP","THF and DHF"],"ex":"The findings suggest pellagra. Niacin is required to form NAD and NADP.","ica":true,"id":"m1.47","num":47,"ans":1,"credit":"Mock final"},{"form":1,"lec":13,"slide":20,"s":"A patient develops recurrent bacterial overgrowth following extensive small bowel resection. Loss of which of the following structures is most likely responsible?","o":["Ileocecal valve","Hepatic flexure","Duodenojejunal flexure","Pyloric sphincter"],"ex":"Loss of the ileocecal valve allows colonic bacteria to enter the small intestine.","ica":false,"id":"m1.48","num":48,"ans":0,"credit":"Mock final"},{"form":1,"lec":32,"slide":29,"s":"A patient with esophageal cancer weighed 80 kg six months ago and now weighs 68 kg. What is his percentage weight loss?","o":["8.5%","12.0%","17.6%","15.0%"],"ex":"Divide the weight lost by the usual weight. The patient lost 12 kg, or 12 ÷ 80 × 100 = 15%.","ica":false,"id":"m1.49","num":49,"ans":3,"credit":"Mock final"},{"form":1,"lec":13,"slide":14,"s":"The usual energy requirement of a child is 1,600 kcal/day. Which of the following falls within the recommended energy range for a child of the same age with cystic fibrosis?","o":["2,560 kcal/day","1,760 kcal/day","2,200 kcal/day","1,840 kcal/day"],"ex":"The course recommends 20–50% above the usual requirement. For 1,600 kcal, this gives 1,920–2,400 kcal/day.","ica":false,"id":"m1.50","num":50,"ans":2,"credit":"Mock final"}],[{"form":2,"lec":35,"slide":3,"s":"An infant with confirmed cow’s milk protein allergy continues to react to an extensively hydrolyzed formula. Which formula provides nitrogen without intact milk proteins or peptides?","o":["Partially hydrolyzed whey formula","Lactose-free cow’s milk formula","Casein hydrolysate formula","Amino acid-based formula"],"ex":"An elemental formula uses individual amino acids. Removing lactose alone leaves the milk proteins in the formula.","ica":false,"id":"m2.1","num":1,"ans":3,"credit":"Mock final"},{"form":2,"lec":27,"slide":18,"s":"Following the breakdown of old red blood cells, which protein carries the released iron in plasma to the bone marrow?","o":["Haptoglobin","Ferritin","Transferrin","Hemopexin"],"ex":"Iron released by macrophages binds to transferrin for delivery to developing erythroid cells in the marrow.","ica":false,"id":"m2.2","num":2,"ans":2,"credit":"Mock final"},{"form":2,"lec":15,"slide":3,"s":"Following surgery, a patient will require feeding directly into the jejunum for three months. Which route is most suitable?","o":["Nasojejunal tube","Jejunostomy","Nasoduodenal tube","Gastrostomy"],"ex":"Jejunostomy provides long-term jejunal access. A nasal tube is generally used for less than four weeks.","ica":false,"id":"m2.3","num":3,"ans":1,"credit":"Mock final"},{"form":2,"lec":4,"slide":36,"s":"Whipping egg white and exposing a protein to gastric acid can both cause which of the following changes?","o":["Removal of amino groups from amino acids","Alteration of the folded protein structure","Hydrolysis of the peptide backbone","Rearrangement of the amino acid sequence"],"ex":"Mechanical force and acid can both denature a protein by changing its shape without changing the amino acid sequence.","protein":true,"ica":true,"id":"m2.4","num":4,"ans":1,"credit":"Mock final"},{"form":2,"lec":36,"slide":5,"s":"A parenteral nutrition prescription provides 60 g of amino acids in 750 mL. What is the amino acid concentration by weight per volume?","o":["6%","8%","7.5%","12.5%"],"ex":"The solution contains 60 ÷ 750 × 100 = 8 g per 100 mL, giving an 8% solution.","ica":false,"id":"m2.5","num":5,"ans":1,"credit":"Mock final"},{"form":2,"lec":10,"slide":20,"s":"A pubertal boy and his sister have both entered their growth spurt. She has started menstruating. What are their respective daily iron requirements?","o":["11 mg and 15 mg","8 mg and 11 mg","11 mg and 18 mg","15 mg and 11 mg"],"ex":"The course gives 11 mg/day for pubertal boys and 15 mg/day for pubertal girls. Menstrual losses add to the iron needed for growth.","ica":false,"id":"m2.6","num":6,"ans":0,"credit":"Mock final"},{"form":2,"lec":34,"slide":5,"s":"Several people develop flushing, headache and abdominal cramps shortly after sharing improperly refrigerated tuna. They have previously eaten tuna without symptoms. What is the most likely explanation?","o":["Food-dependent exercise anaphylaxis","Food protein-induced enterocolitis","Scombroid poisoning","IgE-mediated fish allergy"],"ex":"A cluster of rapid reactions to poorly stored fish suggests scombroid poisoning, a nonimmune reaction.","ica":false,"id":"m2.7","num":7,"ans":2,"credit":"Mock final"},{"form":2,"lec":4,"slide":26,"s":"After a fat-rich meal, labeled long-chain fatty acids enter intestinal cells and are incorporated into triglycerides. Which lipoprotein initially transports most of these triglycerides?","o":["HDL","Chylomicrons","LDL","VLDL"],"ex":"Intestinal cells package dietary triglycerides into chylomicrons for transport to peripheral tissues.","ica":true,"id":"m2.8","num":8,"ans":1,"credit":"Mock final"},{"form":2,"lec":3,"slide":15,"s":"Hydrolysis of one mole of sucrose and one mole of maltose gives which of the following products?","o":["3 moles of glucose and 1 mole of fructose","2 moles of glucose and 2 moles of fructose","2 moles of glucose and 2 moles of galactose","3 moles of glucose and 1 mole of galactose"],"ex":"Sucrose yields one glucose and one fructose. Maltose yields two more glucose molecules.","ica":true,"id":"m2.9","num":9,"ans":0,"credit":"Mock final"},{"form":2,"lec":12,"slide":27,"s":"An older man with gout is reviewing the protein sources in his diet. Which food is associated with a lower serum uric acid level?","o":["Beef steak","Grilled sardines","Chicken liver","Plain yogurt"],"ex":"Milk products are associated with lower uric acid levels. Meat and seafood supply purines that are converted to uric acid.","ica":false,"id":"m2.10","num":10,"ans":3,"credit":"Mock final"},{"form":2,"lec":13,"slide":22,"s":"A patient with short bowel syndrome has an intact colon and persistent steatorrhea. Which diet is most appropriate?","o":["Low complex carbohydrate, high fat","High simple sugar, low fat","High simple sugar, high fat","High complex carbohydrate, low fat"],"ex":"With an intact colon, a diet rich in complex carbohydrates and low in fat may improve steatorrhea. Concentrated sugars can worsen diarrhea.","ica":false,"id":"m2.11","num":11,"ans":3,"credit":"Mock final"},{"form":2,"lec":4,"slide":35,"s":"A cereal protein provides 70% of the lysine, 85% of the methionine, 95% of the threonine and 110% of the tryptophan required for growth. All other essential amino acids are adequate. Which is the first limiting amino acid?","o":["Threonine","Tryptophan","Methionine","Lysine"],"ex":"Lysine is supplied in the smallest proportion relative to the requirement and therefore limits protein synthesis first.","protein":true,"ica":true,"id":"m2.12","num":12,"ans":3,"credit":"Mock final"},{"form":2,"lec":28,"slide":41,"s":"A woman planning pregnancy is being assessed for neural tube defect risk. Long-term use of which group of drugs is particularly relevant?","o":["H₂ receptor antagonists","Inhaled bronchodilators","Antiepileptic drugs","Second-generation antihistamines"],"ex":"Maternal exposure to certain antiepileptic drugs increases the risk of neural tube defects.","ica":false,"id":"m2.13","num":13,"ans":2,"credit":"Mock final"},{"form":2,"lec":14,"slide":16,"s":"An infant with diarrhea following milk feeds has acidic stools. Which product of bacterial fermentation of unabsorbed lactose accounts for this finding?","o":["Uric acid","Carbonic acid","Lactic acid","Hydrochloric acid"],"ex":"Bacterial fermentation of unabsorbed lactose produces organic acids, including lactic acid, which lower stool pH.","ica":false,"id":"m2.14","num":14,"ans":2,"credit":"Mock final"},{"form":2,"lec":32,"slide":35,"s":"Laboratory studies suggest that a ketogenic diet may slow tumor growth. Why is this finding insufficient to recommend the diet routinely for patients with cancer?","o":["Ketosis consistently raises circulating insulin","Fat oxidation falls during nutritional ketosis","Clinical benefit in humans remains uncertain","Tumor growth accelerates in animal studies"],"ex":"Cell and animal studies do not establish a clinical benefit in patients. The course describes no clear guidelines for routine use.","ica":false,"id":"m2.15","num":15,"ans":2,"credit":"Mock final"},{"form":2,"lec":7,"slide":5,"s":"A patient has anemia and bone abnormalities despite an adequate iron intake. Which trace mineral is required for the absorption and utilization of iron in hemoglobin formation?","o":["Selenium","Chromium","Manganese","Copper"],"ex":"Copper-dependent enzymes participate in iron metabolism. Copper deficiency may cause anemia and bone abnormalities.","ica":true,"id":"m2.16","num":16,"ans":3,"credit":"Mock final"},{"form":2,"lec":5,"slide":7,"s":"A volunteer is resting in a warm room. His energy expenditure rises shortly after a meal despite no change in physical activity. Which component accounts for this rise?","o":["Adaptive thermogenesis","Activity-related thermogenesis","Basal energy expenditure","Diet-induced thermogenesis"],"ex":"Digestion and processing of a meal require energy, producing diet-induced thermogenesis.","ica":true,"id":"m2.17","num":17,"ans":3,"credit":"Mock final"},{"form":2,"lec":31,"slide":4,"s":"A previously sedentary man with type 2 diabetes starts exercising regularly. Which combination of changes is expected?","o":["Decreased insulin sensitivity and increased triglycerides","Decreased insulin sensitivity and decreased triglycerides","Increased insulin sensitivity and decreased triglycerides","Increased insulin sensitivity and increased triglycerides"],"ex":"Regular physical activity improves insulin sensitivity and tends to reduce circulating triglycerides.","ica":false,"id":"m2.18","num":18,"ans":2,"credit":"Mock final"},{"form":2,"lec":14,"slide":18,"s":"A patient with severe lactose intolerance excludes milk and dairy products. In addition to calcium and vitamin D, which vitamin should be considered when planning replacement?","o":["Pyridoxine","Niacin","Riboflavin","Thiamine"],"ex":"The lecture identifies calcium, vitamin D and riboflavin as nutrients to consider when dairy intake is restricted.","ica":false,"id":"m2.19","num":19,"ans":2,"credit":"Mock final"},{"form":2,"lec":12,"slide":14,"s":"Two women aged 25 and 70 have the same thigh circumference. Which change is most likely on a cross section of the older woman’s thigh if she has been physically inactive?","o":["Less muscle and less fat","More muscle and more fat","Less muscle and more fat","More muscle and less fat"],"ex":"The loss of muscle with aging can be masked by an increase in fat, leaving the external circumference unchanged.","ica":false,"id":"m2.20","num":20,"ans":2,"credit":"Mock final"},{"form":2,"lec":11,"slide":11,"s":"A cereal label gives 36 g total carbohydrate per 60 g serving, including 6 g of fibre. How much available carbohydrate is provided by 90 g of the cereal?","o":["30 g","54 g","48 g","45 g"],"ex":"Each serving provides 36 − 6 = 30 g available carbohydrate. A 90 g portion is 1.5 servings, providing 45 g.","extra":[[11,12]],"ica":false,"id":"m2.21","num":21,"ans":3,"credit":"Mock final"},{"form":2,"lec":6,"slide":29,"s":"Which compound in the skin is converted to previtamin D₃ on exposure to ultraviolet light?","o":["1,25-Dihydroxycholecalciferol","25-Hydroxycholecalciferol","7-Dehydrocholesterol","Cholecalciferol"],"ex":"Ultraviolet light acts on 7-dehydrocholesterol in the skin to produce previtamin D₃.","ica":true,"id":"m2.22","num":22,"ans":2,"credit":"Mock final"},{"form":2,"lec":15,"slide":10,"s":"Which advantage of enteral feeding over parenteral feeding is related to preservation of the intestinal mucosa?","o":["Reduced gastric acid secretion","Reduced intestinal blood flow","Reduced pancreatic enzyme secretion","Reduced bacterial translocation"],"ex":"Enteral feeding helps maintain the intestinal barrier, limiting movement of bacteria across the mucosa.","ica":false,"id":"m2.23","num":23,"ans":3,"credit":"Mock final"},{"form":2,"lec":32,"slide":20,"s":"A patient with pancreatic cancer continues to lose skeletal muscle despite adequate conventional nutritional support. Fat mass is relatively preserved. Which condition best explains this finding?","o":["Uncomplicated starvation","Treatment-related anorexia","Cancer-associated cachexia","Isolated fat malabsorption"],"ex":"Cancer cachexia involves progressive muscle loss, with or without fat loss, that conventional nutritional support cannot fully reverse.","ica":false,"id":"m2.24","num":24,"ans":2,"credit":"Mock final"},{"form":2,"lec":28,"slide":14,"s":"A woman with inadequate folate intake delivers a baby with anencephaly. Which developmental event failed to occur?","o":["Fusion of the vertebral arches","Closure of the rostral neuropore","Fusion of the palatal shelves","Closure of the caudal neuropore"],"ex":"Anencephaly follows failure of the rostral neuropore to close early in embryonic development.","ica":false,"id":"m2.25","num":25,"ans":1,"credit":"Mock final"},{"form":2,"lec":14,"slide":32,"s":"A woman with irritable bowel syndrome develops bloating after eating foods rich in FODMAPs. What do these dietary components have in common?","o":["Poor emulsification in the duodenum","Resistance to digestion by pepsin","Dependence on bile salts for uptake","Poor absorption in the small intestine"],"ex":"FODMAPs are fermentable short-chain carbohydrates that are poorly absorbed in the small intestine.","ica":false,"id":"m2.26","num":26,"ans":3,"credit":"Mock final"},{"form":2,"lec":9,"slide":25,"s":"A pregnant woman met her pre-pregnancy protein requirement of 50 g/day. Using the additional protein allowance in the course, what is her new daily target?","o":["75 g","65 g","85 g","60 g"],"ex":"The course adds 25 g of protein per day during pregnancy. Her total is 50 + 25 = 75 g/day.","ica":false,"id":"m2.27","num":27,"ans":0,"credit":"Mock final"},{"form":2,"lec":11,"slide":15,"s":"Using the hand method for estimating portions, which measure corresponds to approximately one cup of cooked pasta?","o":["A small palm","Two cupped hands","One whole thumb","A small fist"],"ex":"A small fist estimates a cup of grains or pasta. The palm is used for meat and the thumb for cheese.","ica":false,"id":"m2.28","num":28,"ans":3,"credit":"Mock final"},{"form":2,"lec":10,"slide":3,"s":"A mother produces enough milk but has difficulty with milk ejection during suckling. Reduced release of which hormone would best explain this finding?","o":["Oxytocin","Prolactin","Estrogen","Progesterone"],"ex":"Oxytocin mediates milk ejection, while prolactin stimulates milk production.","ica":false,"id":"m2.29","num":29,"ans":0,"credit":"Mock final"},{"form":2,"lec":6,"slide":12,"s":"A patient with very little fruit or vegetable intake has bleeding gums and poor wound healing. Which process is most directly impaired by the likely deficiency?","o":["DNA synthesis","Fibrin formation","Collagen formation","Heme synthesis"],"ex":"Vitamin C acts as a cofactor in collagen formation. Deficiency weakens connective tissue and impairs wound healing.","ica":true,"id":"m2.30","num":30,"ans":2,"credit":"Mock final"},{"form":2,"lec":8,"slide":4,"s":"A man has a total body water volume of 45 L. Approximately how much of this water is in the interstitial fluid and plasma combined?","o":["30 L","10 L","15 L","22.5 L"],"ex":"About two-thirds of total body water is intracellular. The remaining third, 15 L, is distributed between interstitial fluid and plasma.","ica":true,"id":"m2.31","num":31,"ans":2,"credit":"Mock final"},{"form":2,"lec":35,"slide":2,"s":"A child has an equivocal reaction during an open food challenge. Which supervised test best distinguishes a true reaction from a response to an expected allergen?","o":["Double-blind placebo-controlled food challenge","Measurement of food-specific serum IgE","Skin prick testing with a fresh food sample","Repeat open challenge with the same food"],"ex":"Blinding both the patient and observer to the food and placebo reduces bias when an open challenge is difficult to interpret.","ica":false,"id":"m2.32","num":32,"ans":0,"credit":"Mock final"},{"form":2,"lec":36,"slide":11,"s":"A patient with intestinal failure requires prolonged intravenous nutrition and has a strict fluid restriction. Which regimen best meets these requirements?","o":["Dilute solution through a peripheral vein","Concentrated solution through a central vein","Dilute solution through a central vein","Concentrated solution through a peripheral vein"],"ex":"Rapid dilution in a central vein permits more concentrated solutions, allowing nutritional needs to be met in a smaller volume.","ica":false,"id":"m2.33","num":33,"ans":1,"credit":"Mock final"},{"form":2,"lec":23,"slide":1,"s":"Which child has primary malnutrition?","o":["A child whose family has insufficient food at home","A child with nutrient losses due to chronic diarrhea","A child with increased energy needs after extensive burns","A child with impaired nutrient absorption from celiac disease"],"ex":"Primary malnutrition results from inadequate food quantity or quality. Increased requirements, losses or impaired utilization are secondary causes.","ica":true,"id":"m2.34","num":34,"ans":0,"credit":"Mock final"},{"form":2,"lec":27,"slide":32,"s":"A toddler presents with pallor, a low MCV and a low serum ferritin level. Which combination of iron studies is expected?","o":["High TIBC and low transferrin saturation","High TIBC and high transferrin saturation","Low TIBC and low transferrin saturation","Low TIBC and high transferrin saturation"],"ex":"In iron deficiency anemia, total iron-binding capacity rises while less circulating iron is available to saturate transferrin.","ica":false,"id":"m2.35","num":35,"ans":0,"credit":"Mock final"},{"form":2,"lec":22,"slide":2,"s":"Compared with large, buoyant LDL, which combination of properties makes small, dense LDL more atherogenic?","o":["Greater susceptibility to oxidation and faster clearance","Greater susceptibility to oxidation and slower clearance","Lower susceptibility to oxidation and faster clearance","Lower susceptibility to oxidation and slower clearance"],"ex":"Small, dense LDL is more readily oxidized and persists longer in plasma. It also crosses the endothelium more easily.","ica":true,"id":"m2.36","num":36,"ans":1,"credit":"Mock final"},{"form":2,"lec":24,"slide":4,"s":"A 10-month-old infant has been fed severely diluted formula for several months. He is irritable, feeds eagerly and has marked loss of fat from the thighs and buttocks without edema. Which diagnosis is most likely?","o":["Marasmic kwashiorkor","Marasmus","Isolated nutritional stunting","Kwashiorkor"],"ex":"Prolonged energy deprivation with marked loss of subcutaneous fat, a strong appetite and no edema is characteristic of marasmus.","ica":true,"id":"m2.37","num":37,"ans":1,"credit":"Mock final"},{"form":2,"lec":21,"slide":1,"s":"Two women have the same BMI. One has a waist circumference of 102 cm and a hip circumference of 96 cm. The other has measurements of 84 cm and 105 cm, respectively. Which conclusion is most appropriate?","o":["The first woman has more gluteofemoral fat relative to her waist","The first woman has greater central adiposity","The two women have similar abdominal fat distribution","The second woman has greater central adiposity"],"ex":"Their waist-to-hip ratios are 1.06 and 0.80. The higher ratio indicates more central fat distribution without directly measuring visceral fat.","ica":true,"id":"m2.38","num":38,"ans":1,"credit":"Mock final"},{"form":2,"lec":14,"slide":30,"s":"Which combination of foods is most suitable for a patient with newly diagnosed celiac disease?","o":["Barley and brown rice","Quinoa and bulgur wheat","Rye and amaranth","Brown rice and quinoa"],"ex":"Rice and quinoa are gluten-free. Wheat, barley and rye contain gluten proteins.","extra":[[14,22]],"ica":false,"id":"m2.39","num":39,"ans":3,"credit":"Mock final"},{"form":2,"lec":32,"slide":32,"s":"A patient receiving chemotherapy reports early satiety and weight loss. Swallowing is normal. Which change in meal pattern is most appropriate?","o":["Small, frequent meals rich in energy and protein","Small, frequent meals rich in water and fiber","Three large meals with extra fluids before meals","Three large meals low in protein and fat"],"ex":"Small, energy- and protein-dense meals help meet nutritional needs when a patient feels full quickly.","ica":false,"id":"m2.40","num":40,"ans":0,"credit":"Mock final"},{"form":2,"lec":33,"slide":5,"s":"A 4-year-old boy with pancreatic insufficiency is prescribed pancreatic enzyme replacement. Which combination is found in the preparation?","o":["Lipase, lactase and amylase","Sucrase, protease and lipase","Lipase, protease and amylase","Lactase, maltase and protease"],"ex":"Pancreatic preparations supply enzymes for digestion of fats, proteins and starch. Lactase, maltase and sucrase are brush-border enzymes.","ica":false,"id":"m2.41","num":41,"ans":2,"credit":"Mock final"},{"form":2,"lec":13,"slide":7,"s":"A man develops profuse watery diarrhea after eating contaminated food. His diarrhea persists during fasting. Which mechanism is most likely?","o":["Increased intestinal chloride secretion","Retention of undigested sugars in the lumen","Increased osmotic load from ingested salts","Reduced digestion of dietary triglycerides"],"ex":"Secretory diarrhea continues during fasting because the intestine actively secretes electrolytes and water.","ica":false,"id":"m2.42","num":42,"ans":0,"credit":"Mock final"},{"form":2,"lec":16,"slide":1,"s":"A child with chronic liver disease has poor linear growth despite improved energy intake. Reduced hepatic production of which mediator of growth hormone action may contribute?","o":["Fibroblast growth factor 21","Hepatocyte growth factor","Insulin-like growth factor 2","Insulin-like growth factor 1"],"ex":"Impaired liver function can reduce production of IGF-1, a mediator of linear growth.","ica":false,"id":"m2.43","num":43,"ans":3,"credit":"Mock final"},{"form":2,"lec":5,"slide":14,"s":"A researcher needs separate estimates of fat mass, lean tissue and bone mineral in a group of athletes. Which method is most suitable?","o":["Dual-energy X-ray absorptiometry","Underwater weighing","Waist-to-hip ratio measurement","Skinfold thickness measurement"],"ex":"Dual-energy X-ray absorptiometry distinguishes fat, lean tissue and bone. Underwater weighing estimates fat from body density.","ica":true,"id":"m2.44","num":44,"ans":0,"credit":"Mock final"},{"form":2,"lec":34,"slide":7,"s":"An infant has repeated episodes of profuse vomiting, diarrhea and lethargy a few hours after rice cereal. There is no urticaria or wheezing. What is the most likely diagnosis?","o":["Pollen-food allergy syndrome","Food protein-induced enterocolitis","Food protein-induced proctocolitis","Immediate IgE-mediated allergy"],"ex":"Delayed vomiting with lethargy and diarrhea is characteristic of food protein-induced enterocolitis, a non-IgE-mediated reaction.","ica":false,"id":"m2.45","num":45,"ans":1,"credit":"Mock final"},{"form":2,"lec":9,"slide":15,"s":"A woman required 2,100 kcal/day before pregnancy. Her weight gain and activity are appropriate. What is her estimated daily requirement at 22 weeks of gestation?","o":["2,100 kcal","2,440 kcal","2,550 kcal","2,600 kcal"],"ex":"At 22 weeks she is in her second trimester. Adding 340 kcal to her baseline gives 2,440 kcal/day.","ica":false,"id":"m2.46","num":46,"ans":1,"credit":"Mock final"},{"form":2,"lec":29,"slide":16,"s":"A severely malnourished girl develops muscle weakness and a fall in serum phosphate shortly after feeding is restarted. Increased secretion of which hormone initiates these metabolic changes?","o":["Cortisol","Insulin","Growth hormone","Glucagon"],"ex":"Refeeding increases insulin secretion, promoting intracellular shifts of phosphate, potassium and magnesium.","ica":false,"id":"m2.47","num":47,"ans":1,"credit":"Mock final"},{"form":2,"lec":13,"slide":10,"s":"A patient with a blind loop after gastric surgery develops bacterial overgrowth and macrocytic anemia. Which deficiency is most likely?","o":["Cobalamin","Thiamine","Pyridoxine","Riboflavin"],"ex":"Small intestinal bacterial overgrowth can lead to vitamin B12 deficiency and macrocytic anemia.","ica":false,"id":"m2.48","num":48,"ans":0,"credit":"Mock final"},{"form":2,"lec":29,"slide":22,"s":"For five months, a woman has eaten large quantities of food rapidly and in secret several times a week for six months. She feels unable to stop and is distressed afterwards. She denies fasting, purging or excessive exercise. What is the most likely diagnosis?","o":["Rumination disorder","Anorexia nervosa","Bulimia nervosa","Binge eating disorder"],"ex":"Recurrent distressing binges with loss of control and no regular compensatory behavior are characteristic of binge eating disorder.","ica":false,"id":"m2.49","num":49,"ans":3,"credit":"Mock final"},{"form":2,"lec":9,"slide":30,"s":"A pregnant woman develops fever after eating soft cheese made from unpasteurized milk. Which organism is of particular concern because of the risk of fetal loss?","o":["Listeria monocytogenes","Campylobacter jejuni","Staphylococcus aureus","Toxoplasma gondii"],"ex":"Unpasteurized dairy products are a recognized source of Listeria monocytogenes, which can cause miscarriage or stillbirth.","ica":false,"id":"m2.50","num":50,"ans":0,"credit":"Mock final"}],[{"form":3,"lec":6,"slide":38,"s":"A patient with longstanding fat malabsorption develops loss of coordination, reduced reflexes and increased red cell hemolysis. Which vitamin is most likely deficient?","o":["Vitamin K","Vitamin D","Vitamin B12","Vitamin E"],"ex":"Vitamin E deficiency can cause nerve damage, impaired coordination and hemolysis of red blood cells.","ica":true,"id":"m3.1","num":1,"ans":3,"credit":"Mock final"},{"form":3,"lec":28,"slide":32,"s":"A couple has one child affected by a neural tube defect. Which approximate recurrence risk was quoted in the folic acid tutorial for a subsequent pregnancy?","o":["1 in 10","1 in 40","1 in 100","1 in 1,000"],"ex":"After one affected pregnancy, a recurrence risk of about 2.5% is equivalent to 1 in 40.","ica":false,"id":"m3.2","num":2,"ans":1,"credit":"Mock final"},{"form":3,"lec":36,"slide":8,"s":"Which complication is identified as the most common risk of parenteral nutrition in the tutorial?","o":["Catheter-related infection","Catheter-related thrombosis","Hepatic dysfunction","Metabolic bone disease"],"ex":"All four can complicate parenteral nutrition. The tutorial identifies catheter infection as the most common risk.","ica":false,"id":"m3.3","num":3,"ans":0,"credit":"Mock final"},{"form":3,"lec":10,"slide":12,"s":"Which modification of cow’s milk is used in the preparation of standard fortified infant formula?","o":["Reducing protein and removing carbohydrates","Reducing protein and adding vegetable oils","Increasing protein and removing carbohydrates","Increasing protein and adding vegetable oils"],"ex":"Standard formula uses less protein than cow’s milk, with added vegetable oils and carbohydrates.","ica":false,"id":"m3.4","num":4,"ans":1,"credit":"Mock final"},{"form":3,"lec":3,"slide":26,"s":"An athlete wants a rapid rise in blood glucose immediately after strenuous exercise. Four snacks provide equal amounts of available carbohydrate. Which glycemic index would best meet this aim?","o":["35","85","50","65"],"ex":"With equal amounts of available carbohydrate, the highest glycemic index is expected to give the most rapid rise in blood glucose.","ica":true,"id":"m3.5","num":5,"ans":1,"credit":"Mock final"},{"form":3,"lec":29,"slide":20,"s":"A 19-year-old student has recurrent episodes of binge eating followed by self-induced vomiting. Which pair of findings is most likely to result from repeated vomiting?","o":["Dental erosion and chronic sore throat","Lanugo hair and reduced bone density","Muscle wasting and loss of body fat","Hypothermia and sinus bradycardia"],"ex":"Repeated exposure to gastric acid damages dental enamel and irritates the throat in patients who purge by vomiting.","ica":false,"id":"m3.6","num":6,"ans":0,"credit":"Mock final"},{"form":3,"lec":11,"slide":10,"s":"Which pair of glucose readings is within the general targets in the diabetes lecture for a nonpregnant adult, before a meal and two hours after it, respectively?","o":["8 and 9 mmol/L","8 and 12 mmol/L","6 and 9 mmol/L","6 and 12 mmol/L"],"ex":"The course gives general targets of 4–7 mmol/L before meals and 5–10 mmol/L two hours after meals.","ica":false,"id":"m3.7","num":7,"ans":2,"credit":"Mock final"},{"form":3,"lec":9,"slide":8,"s":"A woman with a pre-pregnancy BMI of 17.8 kg/m² has gained 9 kg by 32 weeks of a singleton pregnancy. How much more weight would bring her to the lower limit of the recommended total gain at term?","o":["3.5 kg","7.0 kg","9.0 kg","2.5 kg"],"ex":"The recommended total gain for an underweight woman is 12.5–18 kg. She needs another 12.5 − 9 = 3.5 kg to reach the lower limit.","ica":false,"id":"m3.8","num":8,"ans":0,"credit":"Mock final"},{"form":3,"lec":5,"slide":4,"s":"A student estimates a subject’s energy expenditure by measuring oxygen consumption at rest. Which method is being used?","o":["Hydrodensitometry","Direct calorimetry","Indirect calorimetry","Bomb calorimetry"],"ex":"Oxygen consumption reflects nutrient oxidation and provides an indirect estimate of energy expenditure. Direct calorimetry measures heat.","ica":true,"id":"m3.9","num":9,"ans":2,"credit":"Mock final"},{"form":3,"lec":8,"slide":27,"s":"Which mineral is a structural component of nucleic acids and membrane phospholipids and also participates in energy transfer in ATP?","o":["Magnesium","Potassium","Phosphorus","Calcium"],"ex":"Phosphate groups form part of DNA, RNA, phospholipids and ATP.","ica":true,"id":"m3.10","num":10,"ans":2,"credit":"Mock final"},{"form":3,"lec":34,"slide":7,"s":"A child develops chronic diarrhea, malabsorption and villous atrophy after cow’s milk protein is introduced. Celiac disease has been excluded. Which non-IgE-mediated reaction best fits these findings?","o":["Food protein-induced acute enterocolitis","Food-dependent exercise anaphylaxis","Food protein-induced proctocolitis","Food protein-induced enteropathy"],"ex":"Enteropathy causes chronic diarrhea and malabsorption with villous damage. Proctocolitis more often presents with blood in the stool.","ica":false,"id":"m3.11","num":11,"ans":3,"credit":"Mock final"},{"form":3,"lec":11,"slide":9,"s":"A woman is prescribed 1,800 kcal per day, with 50% of her energy from carbohydrate. How many carbohydrate exchanges does this provide per day?","o":["15","12","18","20"],"ex":"900 kcal from carbohydrate gives 225 g at 4 kcal/g. Dividing by 15 g per exchange gives 15 exchanges.","extra":[[14,4]],"ica":false,"id":"m3.12","num":12,"ans":0,"credit":"Mock final"},{"form":3,"lec":12,"slide":5,"s":"Over 50 years, the average number of years lived by people in a country rises while the maximum attainable age remains unchanged. Which measure has increased?","o":["Life expectancy","Chronological age","Life span","Physiological age"],"ex":"Life expectancy describes the average duration of life in a population. Life span refers to the maximum attainable age.","ica":false,"id":"m3.13","num":13,"ans":0,"credit":"Mock final"},{"form":3,"lec":32,"slide":23,"s":"Which combination of metabolic changes is characteristic of cancer-associated cachexia?","o":["Decreased lipolysis and increased insulin resistance","Increased lipolysis and decreased insulin resistance","Increased lipolysis and increased insulin resistance","Decreased lipolysis and decreased insulin resistance"],"ex":"Cancer-associated cachexia features inflammation, insulin resistance, increased fat breakdown and loss of muscle.","ica":false,"id":"m3.14","num":14,"ans":2,"credit":"Mock final"},{"form":3,"lec":13,"slide":5,"s":"A patient with poorly controlled diabetes loses weight despite an adequate food intake. Which finding accounts for a direct loss of calories?","o":["Polydipsia","Polyuria","Glycosuria","Hyperglycemia"],"ex":"Glucose lost in urine carries energy that would otherwise be available to the body.","ica":false,"id":"m3.15","num":15,"ans":2,"credit":"Mock final"},{"form":3,"lec":15,"slide":13,"s":"A fluid-restricted patient needs 1,800 kcal daily and can receive at most 1,200 mL of enteral formula. What is the minimum caloric density required?","o":["1.5 kcal/mL","2.0 kcal/mL","1.2 kcal/mL","1.8 kcal/mL"],"ex":"Caloric density must account for fluid restriction. Dividing 1,800 kcal by 1,200 mL gives 1.5 kcal/mL.","ica":false,"id":"m3.16","num":16,"ans":0,"credit":"Mock final"},{"form":3,"lec":28,"slide":27,"s":"A woman’s previous child was born with spina bifida. How much folic acid per day is recommended before her next conception in the course protocol?","o":["800 micrograms","1,000 micrograms","4,000 micrograms","400 micrograms"],"ex":"A previous pregnancy affected by a neural tube defect places her in the high-risk group. The tutorial assigns 4 mg/day, equivalent to 4,000 micrograms.","ica":false,"id":"m3.17","num":17,"ans":2,"credit":"Mock final"},{"form":3,"lec":31,"slide":4,"s":"A man with insulin resistance drinks several cups of heavily sweetened tea daily. Which hepatic change most directly contributes to his raised plasma triglycerides?","o":["Increased LDL receptor uptake","Decreased fatty acid delivery","Increased VLDL secretion","Decreased triglyceride synthesis"],"ex":"Excess sugar promotes hepatic triglyceride production and export in VLDL.","ica":false,"id":"m3.18","num":18,"ans":2,"credit":"Mock final"},{"form":3,"lec":11,"slide":5,"s":"A patient with diabetes and raised serum cholesterol is advised to increase soluble fibre. Which combination is most suitable?","o":["Brown rice and rice cakes","Oat bran and lentils","Wheat bran and corn flakes","Wheat bran and brown rice"],"ex":"Oat bran and legumes provide soluble fibre, which helps control blood glucose and reduce cholesterol.","ica":false,"id":"m3.19","num":19,"ans":1,"credit":"Mock final"},{"form":3,"lec":13,"slide":19,"s":"A patient with active Crohn’s disease is losing weight and has frequent loose stools. Which dietary plan provides extra nutrients while reducing stool bulk?","o":["Low energy, high protein, low residue","High energy, low protein, high residue","High energy, high protein, low residue","Low energy, low protein, high residue"],"ex":"Energy- and protein-rich meals address weight loss, while a low-residue diet reduces stool bulk.","ica":false,"id":"m3.20","num":20,"ans":2,"credit":"Mock final"},{"form":3,"lec":27,"slide":21,"s":"A toddler has iron deficiency anemia. Above which daily volume is cow’s milk intake specifically identified as excessive in the iron deficiency tutorial?","o":["750 mL","250 mL","1,250 mL","500 mL"],"ex":"Excessive cow’s milk intake, particularly above 750 mL/day, is a risk factor for iron deficiency in toddlers.","ica":false,"id":"m3.21","num":21,"ans":0,"credit":"Mock final"},{"form":3,"lec":34,"slide":6,"s":"A student develops wheezing and hypotension during football practice after eating wheat bread. He tolerates the bread at rest and can exercise when fasting. Which diagnosis best explains this pattern?","o":["Exercise-induced bronchoconstriction","Pollen-related oral allergy syndrome","Food protein-induced enteropathy","Food-dependent exercise-induced anaphylaxis"],"ex":"The reaction follows the combination of a particular food and exercise. Either exposure alone is tolerated.","ica":false,"id":"m3.22","num":22,"ans":3,"credit":"Mock final"},{"form":3,"lec":4,"slide":31,"s":"Of the 20 amino acids commonly used to make human proteins, how many are classified as essential in a healthy adult?","o":["8","9","10","11"],"ex":"Nine amino acids are essential in healthy adults and must be supplied by the diet.","protein":true,"ica":true,"id":"m3.23","num":23,"ans":1,"credit":"Mock final"},{"form":3,"lec":9,"slide":34,"s":"A woman at 30 weeks of gestation complains of heartburn after meals. Which change contributes most directly to her reflux?","o":["Increased lower esophageal sphincter tone","Reduced lower esophageal sphincter tone","Reduced pressure on the stomach","Increased gastric emptying rate"],"ex":"Progesterone relaxes gastrointestinal smooth muscle. Reduced sphincter tone and pressure from the enlarging uterus favor reflux.","ica":false,"id":"m3.24","num":24,"ans":1,"credit":"Mock final"},{"form":3,"lec":35,"slide":2,"s":"A child has early satiety, poor growth and recurrent abdominal pain. A gastric biopsy shows marked eosinophilic infiltration. Which diagnosis is most likely?","o":["Food protein-induced proctocolitis","Gluten-sensitive enteropathy","Primary lactase deficiency","Eosinophilic gastroenteritis"],"ex":"Eosinophilic infiltration of the gut with symptoms such as early satiety and poor growth suggests eosinophilic gastroenteritis.","ica":false,"id":"m3.25","num":25,"ans":3,"credit":"Mock final"},{"form":3,"lec":32,"slide":21,"s":"A patient with lung cancer has lost 3% of his weight in six months. His BMI is 19 kg/m², and he remains active and responds to treatment. Which stage of cancer-associated wasting best fits these findings?","o":["Refractory cachexia","No evidence of wasting","Precachexia","Cachexia"],"ex":"With a BMI below 20 kg/m², weight loss above 2% meets the criteria for cachexia. Treatment response and preserved activity argue against the refractory stage.","ica":false,"id":"m3.26","num":26,"ans":3,"credit":"Mock final"},{"form":3,"lec":21,"slide":5,"s":"A drug activates CB1 receptors in the brain. Which effect on eating behavior would be expected?","o":["Reduced energy intake between meals","Increased appetite and food reward","Reduced interest in palatable foods","Increased satiation during meals"],"ex":"Central CB1 receptor activation enhances appetite and the rewarding effects of food, which can increase energy intake.","ica":true,"id":"m3.27","num":27,"ans":1,"credit":"Mock final"},{"form":3,"lec":34,"slide":8,"s":"Which childhood food allergy is least likely to resolve with age?","o":["Cow’s milk allergy","Tree nut allergy","Hen’s egg allergy","Wheat allergy"],"ex":"Tree nut allergy tends to persist. Milk, egg and wheat allergies are more often outgrown.","ica":false,"id":"m3.28","num":28,"ans":1,"credit":"Mock final"},{"form":3,"lec":7,"slide":4,"s":"A patient taking high doses of a mineral supplement develops brittle nails, hair loss and a garlic odor on the breath. Which mineral is most likely responsible?","o":["Iodine","Zinc","Copper","Selenium"],"ex":"Excess selenium causes brittle hair and nails, hair loss and a characteristic garlic odor on the breath.","ica":true,"id":"m3.29","num":29,"ans":3,"credit":"Mock final"},{"form":3,"lec":10,"slide":7,"s":"A breast milk sample is rich in antibodies and has a whey-to-casein ratio of 80 to 20. When was it most likely collected?","o":["Day 10 after delivery","Month 10 after delivery","Month 3 after delivery","Day 3 after delivery"],"ex":"The combination of abundant antibodies and a high whey proportion is typical of colostrum in the first week.","ica":false,"id":"m3.30","num":30,"ans":3,"credit":"Mock final"},{"form":3,"lec":14,"slide":16,"s":"A patient with bloating is given an oral dose of lactose. Which change in expired air supports lactose malabsorption?","o":["Decreased hydrogen","Decreased carbon dioxide","Increased hydrogen","Increased oxygen"],"ex":"Bacteria ferment unabsorbed lactose, producing hydrogen that can be detected in expired air.","ica":false,"id":"m3.31","num":31,"ans":2,"credit":"Mock final"},{"form":3,"lec":36,"slide":5,"s":"A patient receives 250 mL of a 20% intravenous lipid emulsion. Using 9 kcal per gram of fat, how much energy comes from the fat alone?","o":["450 kcal","500 kcal","225 kcal","900 kcal"],"ex":"The emulsion contains 20 g of fat per 100 mL, so 250 mL supplies 50 g of fat. Fat alone contributes 50 × 9 = 450 kcal.","ica":false,"id":"m3.32","num":32,"ans":0,"credit":"Mock final"},{"form":3,"lec":4,"slide":34,"s":"Two foods supply equal amounts of protein per serving. Which two factors are most useful in comparing their protein quality?","o":["Energy density and essential amino acid composition","Digestibility and essential amino acid composition","Energy density and total nitrogen content","Digestibility and total nitrogen content"],"ex":"Protein quality depends on how well the protein is digested and how closely its essential amino acid pattern meets requirements.","protein":true,"ica":true,"id":"m3.33","num":33,"ans":1,"credit":"Mock final"},{"form":3,"lec":6,"slide":10,"s":"A patient has megaloblastic anemia and progressive sensory loss. Which deficiency may be masked if folic acid alone corrects the anemia?","o":["Cobalamin","Thiamin","Pyridoxine","Riboflavin"],"ex":"Folate may correct the anemia of cobalamin deficiency while the neurological injury continues.","ica":true,"id":"m3.34","num":34,"ans":0,"credit":"Mock final"},{"form":3,"lec":3,"slide":27,"s":"A person continues to consume excess carbohydrate after liver and muscle glycogen stores are full. In which form is the additional energy stored over the long term?","o":["Amino acids in the liver","Triglycerides in adipose tissue","Free glucose in the circulation","Glycogen in skeletal muscle"],"ex":"Once glycogen stores are full, excess carbohydrate can be converted to fat for long-term storage.","ica":true,"id":"m3.35","num":35,"ans":1,"credit":"Mock final"},{"form":3,"lec":24,"slide":9,"s":"A health worker divides a child’s mid-upper arm circumference by the occipitofrontal head circumference. Which index is being calculated?","o":["Gomez classification","Waterlow classification","Kanawati index","Cole index"],"ex":"The Kanawati index is the ratio of mid-upper arm circumference to head circumference. Gomez uses weight-for-age and Waterlow uses weight-for-height for wasting.","ica":true,"id":"m3.36","num":36,"ans":2,"credit":"Mock final"},{"form":3,"lec":27,"slide":17,"s":"In which two forms do macrophages store the iron recovered from hemoglobin?","o":["Transferrin and ferritin","Hemosiderin and hepcidin","Hepcidin and transferrin","Ferritin and hemosiderin"],"ex":"Reticuloendothelial macrophages store recycled iron as ferritin and hemosiderin.","ica":false,"id":"m3.37","num":37,"ans":3,"credit":"Mock final"},{"form":3,"lec":9,"slide":24,"s":"By how much does the daily carbohydrate allowance increase when a nonpregnant woman becomes pregnant?","o":["55 g","25 g","45 g","35 g"],"ex":"The carbohydrate allowance increases from 130 to 175 g/day, a difference of 45 g/day.","ica":false,"id":"m3.38","num":38,"ans":2,"credit":"Mock final"},{"form":3,"lec":23,"slide":2,"s":"A 4-year-old girl has a height-for-age z-score of −2.7 and a weight-for-height z-score of −0.3. Which interpretation best fits her growth pattern?","o":["Stunting without wasting","Wasting without stunting","Both wasting and stunting","Normal height and weight for age"],"ex":"Low height-for-age with preserved weight-for-height indicates impaired linear growth due to chronic undernutrition.","ica":true,"id":"m3.39","num":39,"ans":0,"credit":"Mock final"},{"form":3,"lec":15,"slide":8,"s":"Which of the following patients has a contraindication to enteral feeding?","o":["A patient with impaired swallowing after a stroke","A patient with complete intestinal obstruction","A patient with reduced appetite after a fracture","A patient with increased needs after a burn"],"ex":"Complete obstruction prevents passage of enteral feeds. Patients with inadequate oral intake can often use tube feeding if the gut is functional.","ica":false,"id":"m3.40","num":40,"ans":1,"credit":"Mock final"},{"form":3,"lec":14,"slide":22,"s":"Which two protein fractions make up wheat gluten?","o":["Gliadin and casein","Albumin and globulin","Glutenin and albumin","Gliadin and glutenin"],"ex":"Gliadin and glutenin are the two main protein fractions of wheat gluten.","ica":false,"id":"m3.41","num":41,"ans":3,"credit":"Mock final"},{"form":3,"lec":4,"slide":9,"s":"Two oils are stored under identical conditions. Oil X has a higher proportion of polyunsaturated fatty acids than oil Y. Which property is expected of oil X?","o":["Greater susceptibility to oxidative rancidity","Higher melting point at a similar chain length","Greater firmness at room temperature","Greater stability during exposure to oxygen"],"ex":"Polyunsaturated fatty acids oxidize more readily, making the oil more prone to rancidity.","ica":true,"id":"m3.42","num":42,"ans":0,"credit":"Mock final"},{"form":3,"lec":22,"slide":1,"s":"A man has central obesity, hypertension, high triglycerides and low HDL cholesterol. Which metabolic abnormality most commonly links these findings?","o":["Increased tissue sensitivity to insulin","Reduced pancreatic glucagon secretion","Reduced intestinal absorption of glucose","Reduced tissue sensitivity to insulin"],"ex":"Insulin resistance is the hallmark of metabolic syndrome associated with visceral obesity.","ica":true,"id":"m3.43","num":43,"ans":3,"credit":"Mock final"},{"form":3,"lec":29,"slide":12,"s":"An adolescent with anorexia nervosa has lost considerable weight over the past year. Which combination of cardiac findings is associated with this disorder?","o":["Sinus tachycardia and a prolonged QT interval","Sinus tachycardia and a shortened QT interval","Sinus bradycardia and a prolonged QT interval","Sinus bradycardia and a shortened QT interval"],"ex":"Sinus bradycardia and QT prolongation are both recognized cardiac complications of anorexia nervosa.","ica":false,"id":"m3.44","num":44,"ans":2,"credit":"Mock final"},{"form":3,"lec":14,"slide":29,"s":"A patient with celiac disease and secondary lactose intolerance is now asymptomatic after dietary treatment. Which restriction should be maintained for life?","o":["Lactose alone","Both gluten and lactose","Both gluten and sucrose","Gluten alone"],"ex":"Gluten exclusion is lifelong in celiac disease. Lactose tolerance may return as the intestinal mucosa heals.","ica":false,"id":"m3.45","num":45,"ans":3,"credit":"Mock final"},{"form":3,"lec":16,"slide":1,"s":"A child remains jaundiced after surgery for biliary atresia. Poor delivery of bile acids to the intestine most directly impairs absorption of which nutrient?","o":["Long-chain fatty acids","Monosaccharides","Free amino acids","Medium-chain fatty acids"],"ex":"Persistent cholestasis reduces the bile acids available for micelle formation and impairs long-chain fat absorption.","extra":[[13,9]],"ica":false,"id":"m3.46","num":46,"ans":0,"credit":"Mock final"},{"form":3,"lec":33,"slide":10,"s":"An infant with persistent diarrhea has been rehydrated and is tolerating breast milk. Which feeding plan is most appropriate during recovery?","o":["Replace breast milk with diluted formula until recovery","Dilute breast milk and restrict total fluid intake","Suspend breastfeeding and give oral rehydration solution alone","Continue breastfeeding and replace ongoing fluid losses"],"ex":"Oral rehydration replaces fluid and electrolyte losses. Breastfeeding should continue whenever tolerated to maintain nutrient intake.","ica":false,"id":"m3.47","num":47,"ans":3,"credit":"Mock final"},{"form":3,"lec":4,"slide":32,"s":"A diet supplies adequate energy and total nitrogen but lacks tryptophan. How can the body initially obtain tryptophan for synthesis of vital proteins?","o":["Breakdown of existing body proteins","Conversion of excess dietary lysine","De novo synthesis from fatty acids","Transamination of a glucose derivative"],"ex":"Tryptophan is essential. If it is absent from the diet, breakdown of existing proteins can temporarily supply it.","protein":true,"ica":true,"id":"m3.48","num":48,"ans":0,"credit":"Mock final"},{"form":3,"lec":13,"slide":8,"s":"Why is a commercial sports drink generally unsuitable as a replacement for oral rehydration solution in a child with diarrhea?","o":["Its sodium concentration is too high","Its glucose concentration is too low","Its potassium concentration is too high","Its sodium concentration is too low"],"ex":"Sports drinks usually contain too little sodium to replace diarrheal sodium losses effectively.","ica":false,"id":"m3.49","num":49,"ans":3,"credit":"Mock final"},{"form":3,"lec":12,"slide":15,"s":"An elderly man has atrophic gastritis. Which pair of gastric secretions is most likely to be reduced?","o":["Gastrin and somatostatin","Hydrochloric acid and intrinsic factor","Gastrin and intrinsic factor","Hydrochloric acid and gastrin"],"ex":"Atrophic gastritis reduces secretion of both hydrochloric acid and intrinsic factor by gastric parietal cells.","ica":false,"id":"m3.50","num":50,"ans":1,"credit":"Mock final"}]];
const mockItems=Object.fromEntries(mockBank.flat().map(q=>[q.id,q]));
const attempts=()=>user.finals??={};
const mark60=s=>Number((60*s.correct/s.ids.length).toFixed(1));
function mockHome(){
 const cards=mockBank.map((qs,index)=>{
  const n=index+1,s=attempts()[n],done=s?.complete,count=Object.keys(s?.picks||{}).length;
  const a=qs.filter(q=>q.ica).length;
  return '<section class="card stack mockcard"><div class="split"><h2>Mock '+n+'</h2>'+tag(done?'Completed':s?'In progress':'Not started',done?'good':s?'purple':'')+'</div>'+
   '<p>'+a+' ICA · '+(50-a)+' post-ICA</p><div class="mixbar" aria-hidden="true"><i style="width:'+a*2+'%"></i></div>'+
   '<div class="muted">'+(done?'<strong>'+mark60(s)+' / 60</strong> · '+s.correct+' correct':s?count+' of 50 answered'+(s.end&&s.end<=Date.now()?' · Time up':''):'50 questions · 60 marks')+'</div>'+
   btn(done?'View results':s?s.end&&s.end<=Date.now()?'See score':'Resume mock':'Start mock '+n,'openmock:'+n,'primary wide')+'</section>'
 }).join('');
 main.innerHTML='<div class="sectionhead"><div><h1>Nutrition mock finals</h1><p>Choose one answer per question. Answers, explanations and slides unlock after submission.</p></div></div>'+
 '<div class="split mocksettings"><div class="row"><b>Time limit</b>'+sel('mockTime','Time limit for new mock exams',[[0,'No limit'],[50,'50 minutes'],[60,'60 minutes'],[75,'75 minutes'],[90,'90 minutes']],user.mockMinutes||0)+'</div><span class="muted">Applies to new attempts only</span></div>'+
 '<div class="mockgrid">'+cards+'</div><section class="card stack mockscope">'+heading('book','Exam coverage')+
 '<p>Each mock includes proteins. The ICA portion covers L2–L6, T2 and T3. Overlapping topics count once, according to the main source for each question.</p>'+
 '<p>Lecture 1, alcohol and the vitamin A material in the lecture and tutorial are excluded.</p>'+
 '<p>Every correct answer earns 1.2 marks. Incorrect and unanswered questions earn zero. Each mock saves separately on this device.</p></section>';
 $('mockTime').onchange=e=>{user.mockMinutes=+e.target.value;save()}
}
function newMock(n){
 const ids=mockBank[n-1].map(q=>q.id),duration=(user.mockMinutes||0)*60000;
 attempts()[n]={mock:n,ids,pos:0,mode:'Mock '+n,picks:{},marked:{},flags:{},duration,end:duration?Date.now()+duration:0};
 save()
}
function mockRoute(n,review){
 if(!attempts()[n])newMock(n);
 session=attempts()[n];
 if(!session.complete&&session.end&&Date.now()>=session.end){finishMock();return}
 if(session.complete&&!review)mockScore();
 else renderQuiz()
}
function finishMock(){
 const s=session;
 clearInterval(timer);viewer.close();
 s.complete=true;s.correct=s.ids.filter(id=>isCorrect(mockItems[id],s.picks[id])).length;
 s.total=s.ids.length;s.pos=0;save();
 if(route==='answers')go('mock/'+s.mock);
 else{mockScore();window.scrollTo(0,0)}
}
function mockScore(){
 const s=session,skipped=s.ids.length-Object.keys(s.picks).length;
 const section=ica=>{
  const ids=s.ids.filter(id=>mockItems[id].ica===ica);
  return '<div><b>'+(ica?'ICA':'Post-ICA')+'</b> '+ids.filter(id=>isCorrect(mockItems[id],s.picks[id])).length+' / '+ids.length+'</div>'
 };
 const matrix=s.ids.map((id,i)=>{
  const state=!(id in s.picks)?'':isCorrect(mockItems[id],s.picks[id])?'good':'bad';
  return btn(i+1,'mreview:'+i,state+(s.flags[id]?' flagged':''),questionAttrs(i,state))
 }).join('');
 const first=s.ids.findIndex(id=>!isCorrect(mockItems[id],s.picks[id]));
 main.innerHTML='<div class="sectionhead"><h1>Mock '+s.mock+' results</h1>'+btn('All mocks','mocks','outline')+'</div>'+
  '<section class="card stack"><h2>'+mark60(s)+' / 60 marks · '+s.correct*2+'%</h2><p>'+s.correct+' correct · '+(50-s.correct-skipped)+' incorrect · '+skipped+' unanswered</p>'+
  '<div class="row mocksplit">'+section(true)+section(false)+'</div><div class="row">'+btn('Review all','mreview:0','primary')+(first>=0?btn('First missed question','mreview:'+first,'outline'):'')+'</div>'+
  '<div class="matrix">'+matrix+'</div><div class="row resultkey">'+tag('Correct','good')+tag('Incorrect','bad')+tag('Unanswered')+(Object.keys(s.flags).length?tag('Flagged','warn'):'')+'</div>'+
  '<div class="split"><span class="muted">Select a question to see its explanation and course page.</span>'+btn('Retake mock','retakemock','link')+'</div></section>'
}
function mockLabels(q,s){
 return '<div class="meta">'+tag('Mock '+s.mock,'purple')+'<span>Q'+q.num+'</span>'+(s.complete?tag(q.ica?'ICA':'Post-ICA'):'')+'</div>'+
 btn(ic('flag')+(s.flags[q.id]?'Flagged':'Flag'),'mflag','link'+(s.flags[q.id]?' flagon':''),'aria-pressed="'+!!s.flags[q.id]+'"')
}

header();
// Preserve existing progress. Never infer the student's selection from a letter after a reorder.
function updateKeys(){
 if(user.keyRevision>=5)return;
 const legacy=(user.keyRevision||0)<4;
 const prior=(q,p)=>legacy&&q.choiceMap?(q.choiceMap[p]??-1):p;
 const remap=(q,p)=>{
  const i=prior(q,p);
  return q.map4?(q.map4[i]??-1):i
 };
 const earlier=(q,p)=>(legacy&&q.oldOptions?.[p])||q.removed4?.[prior(q,p)]||q.before?.o[p];
 for(const [id,result] of Object.entries(user.results)){
  const q=by[id];
  if(!q||result.choice==null||result.revised)continue;
  const choice=remap(q,result.choice);
  if(choice<0||legacy&&user.keyRevision!==3&&q.legacyReview){
   result.earlierChoice=earlier(q,result.choice);
   result.revised=true;if(legacy)result.ok=null;
  }else{
   result.choice=choice;result.ok=q.ans<0?null:isCorrect(q,choice)
  }
 }
 for(const s of [user.session,user.last]){
  if(!s?.picks)continue;
  for(const id of Object.keys(s.picks)){
   const q=by[id];if(!q)continue;
   const old=s.picks[id],mapped=remap(q,old);
   if(mapped>=0&&!(legacy&&user.keyRevision!==3&&q.legacyReview)){s.picks[id]=mapped;continue}
   (s.previous??={})[id]=old;
   (s.previousText??={})[id]=earlier(q,old);
   delete s.picks[id];if(s.marked)delete s.marked[id];
  }
  if(legacy&&s===user.last){
   s.correct=s.ids.filter(id=>by[id]&&isCorrect(by[id],s.picks[id])).length;
   s.total=s.ids.filter(id=>by[id]?.ans>=0&&s.previous?.[id]==null&&(s.mode==='Timed'||id in s.picks)).length
  }
 }
 user.keyRevision=5;
 if(user.last||user.session||Object.keys(user.results).length)save()
}
fetch('nutrition/data.json?v=nutrition6').then(r=>r.json()).then(data=>{
 [D,Q]=data;by=Object.fromEntries(Q.map(q=>[q.id,q]));
 updateKeys();
 if(!user.nutritionWording5){
  for(const attempt of [user.session,user.last]){
   for(const id of Object.keys(attempt?.picks||{})){
    if(by[id]?.before&&!by[id].map4)(attempt.originalPicks??={})[id]=true
   }
  }
  user.nutritionWording5=true;
  if(user.session||user.last)save()
 }
 const numbers=new Map();
 Q.forEach(q=>{const k=q.doc+'/'+q.num;numbers.set(k,(numbers.get(k)||0)+1)});
 Q.forEach(q=>q.ambiguous=numbers.get(q.doc+'/'+q.num)>1);
 Q.forEach(q=>q.query=[q.s,q.context,...q.o,q.subject,q.before?.s,...(q.before?.o||[]),D[q.doc].name,...courseIds(q).map(id=>D[id]?.name),...(q.related||[]).map(x=>years(by[x].doc))].join(' ').toLowerCase());
 router()
}).catch(e=>{console.error(e);main.innerHTML='<div class="card empty">Could not load the question bank. Refresh this page to try again.</div>'});
