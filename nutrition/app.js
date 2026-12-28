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
const pages={study:['Practice','layers'],bank:['Question bank','list'],lectures:['Lectures','book'],progress:['Progress','chart']};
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
 const section=['session','results','review'].includes(route)?'study':route==='question'?'bank':route;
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
 document.title=(pages[route]?.[0]||({question:'Question',saved:'Saved',session:'Session',results:'Results',review:'Review'})[route]||'Clinical Nutrition')+' · Nutrition · Medfolio';
 main.className='wrap view-'+(pages[route]||['question','session','review','results','saved'].includes(route)?route:'study');
 if(route==='session'&&user.session){session=user.session;renderQuiz()}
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
 let s=session,q=current(),prior=s.previous?.[q.id],p=s.picks[q.id],show=revealed(),timed=s.mode==='Timed'&&!s.complete,known=q.ans>=0,ok=known&&isCorrect(q,p),last=s.pos===s.ids.length-1,d=D[q.lec],src='view:'+q.doc+':'+q.page,link=d?'view:'+q.lec+':'+(q.slide||1):'lectures';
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
 let action=s.single&&show?btn(ic('back')+'Go back','back','outline'):s.complete?btn(next,last?'results':'advance','primary'):timed?btn(last?'Submit exam':'Next question',last?'finish':'advance','primary'):show?btn(next,last?'finish':'advance','primary'):btn(known?'Check answer':'Review source','check','primary',p==null?'disabled':'');
 let sources='<section class="card stack sources">'+heading('book','Study sources');
 if(q.slide) sources+='<div><small>'+(q.bg?'Background only':'Course page')+' · Page '+q.slide+'</small><h3 style="margin-top:5px">'+esc(d.name)+'</h3>'+(q.bg?'<p class="tiny">'+esc(q.support?'This slide gives context. A separate reference supports the review.':'This page covers part of the topic. See the paper for the original question.')+'</p>':'')+(show?btn('<img src="nutrition/pages/'+q.lec+'-'+q.slide+'.webp" alt="Open linked lecture page">',link,'preview'):'')+'</div>'+btn(ic('slide')+(q.bg?'View background page':'View lecture slide'),link,'outline');
 else sources+='<p class="muted">'+('No matching course page found for '+esc(q.missing)+'. The original paper is available below.')+'</p>'+btn(ic('book')+(d?'Browse lecture':'Search lectures'),link,'outline');
 if(q.extra) sources+='<div class="morepages"><small>Also in the course</small>'+q.extra.map(([i,p])=>btn(esc(D[i].name)+' · p. '+p,'view:'+i+':'+p,'link')).join('')+'</div>';
 if(q.support)sources+=show?externalSources(q):'<span class="tiny muted">Supplemental references appear with feedback.</span>';
 if(q.doc===66||q.doc===67)sources+=show?btn(ic('book')+'Original answer key','view:'+q.doc+':'+(q.doc===66?6:parseInt(q.num)<82?1:2),'outline'):'';
 if(q.tableFrom&&show)sources+=btn(ic('paper')+'Table source · ICA 1 A · p. '+q.tableFrom[1],'view:'+q.tableFrom.join(':'),'outline');
 if(q.clip)sources+=btn(ic('zoom')+'Original screenshot','clip','outline');
 sources+=btn(ic('paper')+'Original paper · p. '+q.page,src,'outline')+btn('Back to question','returnquestion','link phone')+'</section>';
 main.innerHTML='<div class="split sessionbar"><div class="row">'+btn(ic('back')+(s.single?'Back':s.complete?'Results':'Save & exit'),s.single?'back':s.complete?'results':'study','link')+'<span class="muted">'+(s.single?'Question bank':s.complete?'Review':s.mode)+'</span></div><div class="row">'+(timed?ic('clock')+'<b id="clock"></b>':btn(ic('book')+'Sources','sourcejump','link phone'))+(s.single?'':'<b>'+(s.pos+1)+' / '+num(s.ids.length)+'</b>')+'</div></div><div class="grid quiz"><section class="card question"><div class="split">'+labels(q)+bm(q)+'</div>'+(q.context?'<p class="casecontext">'+esc(q.context)+'</p>':'') +stemHtml(q)+(prior!=null&&!show?'<p class="auditnote">This question changed since your last selection. Choose again to score the revised version.</p>':'')+(timed?'':previousText(q)+repeatList(q))+
 (q.img?'<img class="figure" src="'+"nutrition/"+q.img+'" data-a="figure" alt="Nutrition information from the original paper">':'')+
 (keys(q).length>1&&!show?'<p class="auditnote">More than one answer is accepted. Choose any one.</p>':'')+'<div>'+q.o.map((o,i)=>btn('<span class="letter">'+(q.letters?.[i]||letter(i))+'</span><span>'+esc(o)+'</span>'+(show&&known&&(isCorrect(q,i)||p===i)?ic(isCorrect(q,i)?'check':'x'):''),'pick:'+i,'answer '+(show&&known?(isCorrect(q,i)?'good':p===i?'bad':''):p===i?'pick':''),(show?'disabled ':'')+'aria-pressed="'+(p===i)+'"')).join('')+'</div>'+out+'<hr><div class="split qactions">'+
 (s.single?(show?btn('Try again','retry','outline'):'<span></span>'):btn('Previous','previous','outline',s.pos?'':'disabled'))+'<div class="row">'+(!timed&&!s.complete&&!s.single&&!show?btn(last?'Finish':'Skip',last?'finish':'advance','link'):'')+action+'</div></div>'+keysHint(q.o.length,s.single)+'</section><aside class="side">'+
 (s.single?'':'<div class="card"><div class="split"><h2>Questions</h2><small>'+n+' answered</small></div><div class="slim"><i style="width:'+n/s.ids.length*100+'%"></i></div><div class="matrix">'+s.ids.map((id,i)=>{
 const state=!(id in s.picks)?'':(s.complete||s.marked[id])&&by[id].ans>=0?(isCorrect(by[id],s.picks[id])?'good':'bad'):'done';
 return btn(i+1,'jump:'+i,(i===s.pos?'here ':'')+state,questionAttrs(i,state,i===s.pos))
 }).join('')+'</div>'+(!s.complete?btn(timed?'Submit exam':'Finish session','finish','outline wide finish'):'')+'</div>')+
 (timed?'<div class="card muted">Answers and sources unlock after you submit. The clock continues if you leave this page.</div>':sources)+'</aside></div>';
 const here=main.querySelector('.here');if(here)here.parentNode.scrollTop=Math.max(0,here.offsetTop-here.parentNode.firstElementChild.offsetTop-105);
 if(timed){timer=setInterval(clock,1000);clock()}
}
function jump(i){session.pos=Math.max(0,Math.min(i,session.ids.length-1));save();renderQuiz();scrollTo(0,0)}
function finish(){
 if(session.complete||session.single)return;clearInterval(timer);viewer.close();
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
 if(a==='cfg'){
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
 else if(a==='finish'){let left=session.ids.length-Object.keys(session.picks).length;confirmAction('Finish this session?',left?left+' unanswered questions remain.'+(session.mode==='Timed'?' They will count as incorrect.':' They will be excluded from the score.'):'Your answers will be scored and saved on this device.','confirm','Finish')}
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
 if(!session||!['session','question','review'].includes(route))return;
 if(/^[1-4]$/.test(e.key))main.querySelector('[data-a="pick:'+(+e.key-1)+'"]')?.click();
 if(e.key==='ArrowRight')jump(session.pos+1);
 if(e.key==='ArrowLeft')jump(session.pos-1);
});
window.addEventListener('hashchange',e=>{if(location.hash.startsWith('#question/')&&e.oldURL)history.replaceState({inside:true},'');router()});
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
