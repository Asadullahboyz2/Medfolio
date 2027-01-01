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
const pages={study:['Practice','layers'],spotter:['Spotter','spot'],bank:['Question bank','list'],lectures:['Lectures','book'],progress:['Progress','chart']};
const key='mf:medi4303:v1';
let D,Q,by,session,route,bankList=[],bankPage=0,lectureSearch='',timer,viewDoc,viewPage,zoom=false,unavailable=false;
let user={saved:[],results:{},log:[],night:false},cfg={exam:'All exams',doc:[],lec:[],subjects:[],size:10,mode:'Practice',shuffle:true,minutes:15};
const filter=()=>({exam:'All exams',doc:[],lec:[],subjects:[],state:'',text:''});
let f=filter(),noticeTimer,bankOrigin=null;
function notify(s){$('toast').textContent=s;$('toast').className='show';clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').className='',3600)}
try{Object.assign(user,JSON.parse(localStorage.getItem(key)||'{}'))}catch{unavailable=true}
function save(){try{localStorage.setItem(key,JSON.stringify(user))}catch{unavailable=true;notify('Storage is unavailable. Keep this tab open to retain progress.')}}
function header(){
 const n=user.saved.length+spot.star.length;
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
 const [page,id,ids]=location.hash.slice(1).split('/');
 const comingBack=route==='question'&&bankOrigin&&bankOrigin.url===location.hash;
 if(page!=='question'&&!comingBack)bankOrigin=null;
 route=page||'study';header();
 if(route==='bank'&&id==='lecture'&&!comingBack){
  const valid=sortedLectures().map(String);
  f=filter();bankPage=0;
  f.lec=[...new Set((ids||'').split(',').filter(x=>valid.includes(x)))];
 }else if(id&&['study','bank'].includes(route)){
  const subject=subjectNames().find(name=>encodeURIComponent(name)===id);
  if(subject){
   if(route==='bank'){f=filter();bankPage=0;bankOrigin=null}
   else Object.assign(cfg,{exam:'All exams',doc:[],lec:[]});
   chosenState().subjects=[subject];
   history.replaceState(history.state,'','#'+route)
  }
 }
 document.title=(pages[route]?.[0]||({question:'Question',saved:'Saved',session:'Session',results:'Results',review:'Review'})[route]||'Alimentary System')+' · Medfolio';
 main.className='wrap view-'+(pages[route]||['question','session','review','results','saved'].includes(route)?route:'study');
 if(route==='session'&&user.session){session=user.session;renderQuiz()}
 else if(route==='review'&&user.last){session=user.last;renderQuiz()}
 else if(route==='question'&&by[id]){session={ids:[id],pos:0,picks:{},marked:{},single:true};renderQuiz()}
 else if(route==='saved'&&(id==='spotter'||(!id&&!user.saved.length&&spot.star.length)))savedStations();
 else if(route==='bank'||route==='saved'){if(route==='saved'&&!comingBack){f=filter();bankPage=0}bank()}
 else if(route==='spotter'){session=null;spotRender(id)}
 else if(route==='lectures')lectures();
 else if(route==='progress')progress();
 else if(route==='results'&&user.last)results();
 else{route='study';header();study()}
 window.scrollTo(0,comingBack?bankOrigin.offset:0);
 if(comingBack){main.querySelector('[data-a="q:'+bankOrigin.id+'"]')?.focus({preventScroll:true});bankOrigin=null}
}
// Alimentary only. Keep original paper IDs, stems and keys intact.
function alimentarySources(){
 const papers=new Map(Q.map(q=>[q.id,q]));
 function add(ids,i,p,detail){
  for(const id of ids.split(' ')){
   const q=papers.get(id);
   if(!q||(q.lec===i&&q.slide===p)||q.extra?.some(([d,n])=>i===d&&n===p))continue;
   (q.extra??=[]).push(detail?[i,p,detail]:[i,p])
  }
 }
 add('55.21 57.21 59.67 63.5',45,12,'Secretory diarrhea and VIPoma');
 add('61.14 62.25 63.15 74.43 78.5',45,12,'Osmotic laxatives');
 add('79.16',45,9,'Fasting response');
 add('72.24',45,28,'Colonic fermentation');
 add('73.20 78.4 79.12',45,34,'Hydrogen breath test');
 add('55.68 57.66 73.7',45,42,'IBS features and red flags');
 add('55.68 57.66 73.7',45,40,'Stress and the gut–brain axis');
 add('61.5 62.5 73.3',40,12,'Loperamide');
 add('74.36',40,13,'Diphenoxylate');
 add('58.14 76.6',40,12,'Background on loperamide');
 add('60.43',40,16,'Background on bismuth subsalicylate');
 // T10 quick checks and team challenge, with the question slide separate from the explanation.
 const tutorial=[
  {"page": 24, "s": "Salim stopped eating bread 6 weeks ago and feels better. His celiac antibody test is now normal.  What will be the next step?", "o": ["Reassure him: celiac disease is excluded", "Start a lifelong gluten-free diet now", "Reintroduce gluten, then repeat the tests", "Order an IgG food-intolerance panel", "Arrange a hydrogen breath test"], "ans": 2, "slide": 21, "extra": [], "ex": "The antibody test can be falsely normal after six weeks without gluten. The tutorial describes testing while eating gluten."},
  {"page": 35, "s": "H₂ rose from 8 to 62 ppm, with cramps during the test. Best interpretation?", "o": ["Lactose malabsorption with intolerance", "Normal test: no malabsorption", "Diagnostic of celiac disease", "Confirms cow's milk protein allergy"], "ans": 0, "slide": 33, "extra": [[45, 34], [45, 28]], "ex": "Hydrogen rose by 54 ppm, above the 20 ppm threshold for malabsorption. Cramps during the test indicate symptomatic intolerance."},
  {"page": 45, "s": "At follow-up, which new finding in Mary most strongly justifies a colonoscopy?", "o": ["Her pain eases after opening her bowels", "Symptoms are worse during exams", "Undigested food particles in her stool", "Waking at night to open bowels + iron deficiency", "Bloating that is worse in the evenings"], "ans": 3, "slide": 42, "extra": [[45, 43], [45, 38], [93, 4]], "ex": "Nocturnal stools and iron deficiency are alarm features. The tutorial recommends further investigation when they appear."},
  {"page": 47, "s": "A 45-year-old man has 3 months of large-volume watery diarrhea. Which finding most suggests a secretory rather than an osmotic cause?", "o": ["Bloating and gas", "It stops when he fasts", "It continues overnight and during fasting", "It started after eating sugar-free sweets", "It improves on a lactose-free diet"], "ans": 2, "slide": 9, "extra": [[45, 12], [45, 10]], "ex": "Secretory diarrhea can continue during fasting. Osmotic diarrhea improves when the responsible solute is removed."},
  {"page": 48, "s": "A 62-year-old female on an NSAID and a PPI; 3 months of watery diarrhea; colonoscopy looks normal. What investigation would you order?", "o": ["Nothing", "Random biopsies from right and left colon", "Stool culture from the caecum", "Repeat colonoscopy in 1 year", "CT colonography"], "ans": 1, "slide": 43, "extra": [[45, 12]], "ex": "Microscopic colitis can cause watery diarrhea even when the colon looks normal. Biopsies from both sides of the colon can reveal the inflammation."},
  {"page": 49, "s": "A 22-year-old male student has had abdominal pain and loose stools for 6 months. Which feature in his history does NOT support a diagnosis of IBS?", "o": ["His pain eases after he opens his bowels", "He opens his bowels more often during attacks", "His stools become looser during attacks", "He wakes at night to open his bowels", "Pain on at least 1 day a week for 3 months"], "ans": 3, "slide": 42, "extra": [[45, 41], [93, 4]], "ex": "Waking from sleep to pass stool is an alarm feature. Pain related to defecation and changes in stool frequency or form support IBS."},
  {"page": 50, "s": "An 8-year-old boy complains of abdominal pain after drinking milk. Which feature in his history points to cow's milk allergy rather than lactose intolerance?", "o": ["He bloats after a large glass of milk", "His lips swell and he gets hives within minutes", "A little milk in his tea causes no problem", "His loose stools stop when he skips meals", "Lactase tablets prevent his symptoms"], "ans": 1, "slide": 29, "extra": [[45, 30]], "ex": "Hives and lip swelling within minutes suggest an immediate allergic reaction to milk protein. Lactose intolerance causes digestive symptoms."},
  {"page": 51, "s": "A 30-year-old woman's breath test confirms lactose intolerance. She asks how to manage it. What is the best advice?", "o": ["Avoid all dairy for life", "Hard cheese and yogurt are usually well tolerated", "Carry an adrenaline auto-injector", "Take lactase tablets 2 hours after eating", "Stop taking calcium supplements"], "ans": 1, "slide": 36, "extra": [], "ex": "The tutorial recommends reducing lactose to a tolerated amount. Hard cheese and yogurt are often better tolerated than milk."},
  {"page": 52, "s": "A 28-year-old woman with type 1 diabetes mellitus has bulky, pale, floating stools, weight loss and iron-deficiency anaemia. Which mechanism best explains her diarrhea?", "o": ["Unabsorbed sugar holding water in the gut", "Active chloride secretion by the gut lining", "Malabsorption from flattened villi", "Rapid transit from gut–brain dysfunction", "Inflamed colon leaking blood and mucus"], "ans": 2, "slide": 19, "extra": [[45, 18], [45, 20]], "ex": "Celiac disease can flatten small intestinal villi and reduce absorption. Fat malabsorption explains the bulky, pale stools, and iron malabsorption accounts for the anaemia."}
 ];
 for(const q of tutorial)Q.push({...q,id:'45.'+q.page,doc:45,lec:45,subject:D[45].subject,
  num:q.page<47?[24,35,45].indexOf(q.page)+1:q.page-46,kind:q.page<47?'Tutorial · Quick check':'Tutorial · Team challenge',credit:'Suggested'});
}
const normalizeSource=s=>String(s).toLowerCase().replace(/diarrhoea/g,'diarrhea').replace(/non[ _–-]*infectious/g,'noninfectious')
 .replace(/\(\d+\)(?=\.(pdf|pptx))/g,'').replace(/[_.·–—-]+/g,' ').replace(/\s+/g,' ').trim();
const aliases={40:'Pharmacology of diarrhea and constipation Prof Aly',45:'T10 non-infectious diarrhea FAMCO',93:'IBS tutorial Dr Zubaida irritable bowel syndrome'};
const sourceText=i=>normalizeSource([D[i]?.name,D[i]?.file,aliases[i]].join(' '));
function bankSources(q){
 const seen=new Set(),links=[];
 for(const [i,p,detail] of [[q.lec,q.slide],...(q.extra||[])]){
  if(!p||seen.has(i))continue;
  if(i!==q.lec&&!f.lec.includes(String(i))&&!(f.text.trim()&&sourceText(i).includes(normalizeSource(f.text))))continue;
  seen.add(i);
  const bg=i===q.lec?q.bg:detail?.startsWith('Background');
  links.push(btn(ic('slide')+esc(D[i].name)+' · p. '+p+(bg?' · Background only':''),'view:'+i+':'+p,'source-link'))
 }
 return links.join('')
}
const type=q=>q.doc===45?'Tutorial':q.doc<65?'Final':q.doc===76?'ICA review':q.doc<72||q.doc===77?'ICA 1':'ICA 2';
const years=i=>D[i].name;
const examTypes=['All exams','ICA 1','ICA 2','Final','Tutorial'];
const sortedLectures=()=>D.map((d,i)=>i).filter(i=>(i<55||(i>=81&&i<=85)||i===91||D[i]?.tutorial)&&D[i]).sort((a,b)=>D[a].name.localeCompare(D[b].name,'en',{numeric:true}));
// Each question has one primary discipline, independent of its linked source.
const subjectNames=()=>[...new Set(Q.map(q=>q.subject))].sort();
const inSubjects=(row,selected)=>!selected?.length||selected.includes(row.subject);
const eligible=(q,c)=>c.mode!=='Timed'||q.ans>=0;
const sessionPool=c=>Q.filter(q=>eligible(q,c)&&val(q,c));
// A blank group includes every option. Each question enters the result at most once.
const values=v=>Array.isArray(v)?v:v===''||v==null?[]:[String(v)];
const matchesId=(v,id)=>Array.isArray(v)?!v.length||v.includes(String(id)):v===''||v==null||String(v)===String(id);
const courseIds=q=>[...new Set([q.lec,...(q.extra||[]).map(([i])=>i)].filter(i=>i!=null))];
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
  const order=['ICA 1','ICA 2','ICA review','Final','Tutorial'];
  ids=getDocs({...base,subjects:[]}).sort((a,b)=>order.indexOf(type({doc:a}))-order.indexOf(type({doc:b})));
 }
 else if(kind==='lec')ids=sortedLectures().concat(files||isSpot?[]:['course','background']);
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
 const search=['lec','doc','focus'].includes(kind);
 const help=kind==='practical'?'P1–P9 follow the study guide. Stations are grouped by the skill tested. Counts reflect your other filters.':
  kind==='focus'?'Choose one or more topics. Each station belongs to one main topic.':
  kind==='lec'&&isSpot?'Select any linked lecture or practical. Each station counts once.':
  kind==='lec'&&!files?'Choose one or more linked lectures, tutorials or practicals.':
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
    const id=label.querySelector('input').value;
    const labelText=label.querySelector('span').textContent+' '+(section.querySelector('h3')?.textContent||'');
    label.hidden=!labelText.toLowerCase().includes(term)&&!(kind==='lec'&&D[id]&&sourceText(id).includes(normalizeSource(term)));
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
function about(){return '<details class="card" style="margin-top:22px"><summary>About this question bank and its sources</summary><p>The bank includes student recalls, practice sets and repeated questions. Source wording may include transcription and spelling corrections. Reconstructed items have rewritten stems or choices. Use Original paper to compare the supplied page. The 2020 screenshot numbers follow import order. The answer selected in a screenshot may be incorrect.</p><p>Paper key means the supplied file included an answer. Suggested answers are study aids. Neither is an official marking scheme. Check source items are ungraded and excluded from timed sessions. Scores use the displayed answers. Repeated questions include reworded versions that test the same point. Each reference opens that occurrence, including repeats within a paper. The question number follows the supplied paper where available. For sets that restart numbering, use the page number too.</p><p>Course pages address the question topic. Background only means the page covers part of the topic and may leave out the tested detail. A link does not certify the answer key. Page numbers follow the file, including handouts with multiple slides per page. Tutorial questions come directly from T10 and have suggested answers. They are separate from ICA and Final papers. This is an exam revision tool.</p></details>'}
function study(){
 const pool=sessionPool(cfg), n=cfg.size==='All'?pool.length:Math.min(pool.length,cfg.size);
 const old=user.session,timed=cfg.mode==='Timed';
 main.innerHTML=`<section class="hero">
 <div class="art" aria-hidden="true"><div class="orbits"></div>
 <img src="stomach.webp" fetchpriority="high" alt="">
 <svg viewBox="0 0 500 210" class="plates"><path d="M252 69 215 32H101M325 137l30 29h75"/><circle cx="252" cy="69" r="3"/><circle cx="325" cy="137" r="3"/></svg><em>Fig. 01</em></div>
 <div class="label">${ic('cap')} MEDI 4303</div>
 <h1>Alimentary System</h1><div class="data">
 ${btn(ic('layers')+num(Q.length)+' questions','filter:')}
 ${btn(ic('spot')+stations.length+' stations','spotter')}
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
 ${shortcut('save','gold','Saved items',user.saved.length+spot.star.length,'saved')}
 ${shortcut('repeat','purple','Repeated questions',Q.filter(q=>q.related).length,'filter:repeat')}
 ${shortcut('spot','green','Spotter practice',stations.length,'spotter')}
 </section></aside></div>${about()}`;
 if($('minutes'))$('minutes').onchange=e=>{cfg.minutes=Math.min(1440,Math.max(1,Math.round(+e.target.value)||15));e.target.value=cfg.minutes}
 if(unavailable)notify('Storage is unavailable. Progress lasts only while this tab is open.');
}
let bankExpanded=false;
const savedTabs=isSpot=>`<div class="savedtabs tabs">${btn(ic('layers')+'Questions ('+user.saved.length+')','saved/questions',!isSpot?'selected':'','aria-pressed="'+!isSpot+'"')}${btn(ic('spot')+'Stations ('+spot.star.length+')','saved/spotter',isSpot?'selected':'','aria-pressed="'+isSpot+'"')}</div>`;
function savedStations(){
 const list=spot.star.map(id=>indexSpot[id]).filter(Boolean);
 main.innerHTML=`<div class="sectionhead"><div><h1>Saved items</h1>${savedTabs(true)}</div>${btn(ic('play')+'Practise saved stations','stars','primary',list.length?'':'disabled')}</div>
 <section class="card station-list">${list.map(x=>`<div class="savedrow">
 ${btn((x.img?'<img src="'+x.img+'?v=checked" alt="">':'<span class="ico">'+ic('spot')+'</span>')+'<div>'+tag(D[x.doc].name,'purple')+' '+spotName(x)+' · '+esc(x.topic)+' · P'+x.practical+'<strong>'+esc(x.s)+'</strong></div>','stars:'+x.id,'staropen')}
 ${iconbtn('save','unstar:'+x.id,'Remove saved station',true)}</div>`).join('')||`<div class="empty">${ic('save')}<h2>No saved stations yet</h2><p>Choose Save station while you practise to keep it here.</p>${btn('Browse Spotter','spotter','outline')}</div>`}</section>`;
}
function bank(){
 let isSaved=route==='saved';
 const filters=[f.doc.length,f.lec.length,f.state,f.exam!=='All exams'].filter(Boolean).length;
 main.innerHTML=`<div class="sectionhead"><div><h1>${isSaved?'Saved items':'Question bank'}</h1>${isSaved?savedTabs(false):'<p>Browse 26 written papers and 9 T10 tutorial questions.</p>'}</div>
 <div class="row">${btn(ic('play')+'Practice selection','selection','primary','id="selection"')}</div></div>
 <section class="card filterbox"><div class="controls">
 <label class="search">${ic('search')}<input type="search" placeholder="Search questions" aria-label="Search questions" id="search" value="${esc(f.text)}"></label>
 ${subjectButton(f)}
 ${btn(ic('filter')+'Filters'+(filters?' ('+filters+')':''),'filters','outline showfilters','aria-expanded="'+bankExpanded+'" aria-controls="filterrow"')}
 </div>
 <div class="controls filterrow ${bankExpanded?'expanded':''}" id="filterrow">
 ${sel('exam','Exam',[...examTypes,'ICA review'].map(x=>[x,x]),f.exam)}${selectPaper(f)}${selectLec(f)}
 ${sel('state','Review filter',[['new','Unanswered'],['saved','Saved'],['missed','Incorrect'],['repeat','Repeated'],['cross','In multiple papers'],['conflict','Key differs from slide'],['recon','Reconstructed'],['opts','Options completed'],['uncertain','Check source'],['key','Paper key'],['suggest','Suggested answer']],f.state,'All statuses')}
 </div>${selectedTags(f)}
 ${!isSaved&&!filters&&!f.subjects.length?'<div class="row source-row"><small>Recently linked</small>'+[[93,'IBS tutorial'],[40,'Diarrhea and constipation drugs'],[45,'T10 · Non-infectious diarrhea']].map(([i,name])=>btn(name,'topic:'+i,'link')).join('')+'</div>':''}</section>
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
const labels=q=>'<div class="meta">'+tag(years(q.doc),'purple')+'<span>Q'+esc(q.num)+(q.ambiguous?' · p. '+q.page:'')+'</span>'+tag(q.kind)+(q.ans<0?tag('Check source','warn'):'')+(q.conflict?tag('Check paper key','warn'):'')+'</div>';
function bankMatches(f){
 const sub=f.text.trim().toLowerCase(),normalized=normalizeSource(sub);
 return Q.filter(q=>(route!=='saved'||saved(q))&&val(q,f)&&(!sub||q.query.includes(sub)||(normalized&&q.sources.includes(normalized)))&&(!f.state||({new:!user.results[q.id],saved:saved(q),missed:missed(q),repeat:!!q.related,cross:q.related?.some(id=>by[id].doc!==q.doc),conflict:!!q.conflict,recon:q.kind==='Reconstructed',opts:q.kind==='Options completed',uncertain:q.ans<0,key:q.credit==='Paper key',suggest:q.credit==='Suggested'})[f.state]));
}
function listing(){
 if(route==='bank'&&location.hash.startsWith('#bank/lecture/')&&
   (location.hash!=='#bank/lecture/'+f.lec.join(',')||f.text||f.doc.length||f.subjects.length||f.state||f.exam!=='All exams'))
  history.replaceState(history.state,'','#bank');
 bankList=bankMatches(f);
 const n=bankList.length,max=Math.max(1,Math.ceil(n/16));bankPage=Math.min(bankPage,max-1);
 $('count').textContent=num(n)+' of '+num(route==='saved'?user.saved.length:Q.length)+(route==='saved'&&user.saved.length===1?' question':' questions');$('selection').disabled=!n;
 $('list').innerHTML=n?bankList.slice(bankPage*16,bankPage*16+16).map(q=>{
 const result=user.results[q.id];
 return `<article class="card item"><div class="bankbody">
 <div class="split"><div class="row">${labels(q)}${f.subjects.length===1?'':tag(q.subject,'subject')}</div>${bm(q)}</div>
 ${btn(esc(q.s),'q:'+q.id,'stem')}
 <div class="row source-row">${bankSources(q)}
 ${result?tag(missed(q)?'Incorrect':result.ok?'Correct':'Reviewed',missed(q)?'bad':result.ok?'good':''):''}</div>
 ${repeatList(q,true)}</div></article>`
 }).join('')+(max>1?`<div class="row pager">${btn(ic('left')+'Previous','prev','outline',bankPage?'':'disabled')}${sel('bankpage','Go to page',Array.from({length:max},(_,i)=>[i,'Page '+(i+1)+' / '+max]),bankPage)}${btn('Next'+ic('right'),'next','outline',bankPage+1<max?'':'disabled')}</div>`:''):`<div class="empty">${ic(route==='saved'?'save':'search')}<h2>${route==='saved'&&!user.saved.length?'No saved questions yet':'No matching questions'}</h2><p>${route==='saved'&&!user.saved.length?'Use the bookmark beside a question to save it for review.':'Try a different search or clear your filters.'}</p>${btn('Browse all questions','filter:','outline')}</div>`;
 if(max>1)$('bankpage').onchange=e=>{bankPage=+e.target.value;listing();scrollTo(0,0)}
}
let courseGroup='All files';
function lectures(){
 main.innerHTML=`<div class="sectionhead"><div><h1>Lectures</h1><p>Find slides, tutorials and practical resources.</p></div><div id="fileQuestions"></div></div>
 <div class="library">
 <div class="tabs">${['All files','Lectures','Tutorials','Practicals'].map(k=>btn(k,'library:'+k,k===courseGroup?'selected':'','aria-pressed="'+(k===courseGroup)+'"')).join('')}</div>
 ${subjectButton(libraryFilters)}${selectLec(libraryFilters)}
 <label class="search">${ic('search')}<input type="search" id="search" aria-label="Search lectures" placeholder="Search titles and slide text" value="${esc(lectureSearch)}"></label>
 </div>
 ${selectedTags(libraryFilters)}
 <p class="listcount" id="filecount" role="status"></p>
 <div class="papers" id="list"></div>`;
 $('search').oninput=e=>{lectureSearch=e.target.value;lectureList()};lectureList()
}
const fileKind=i=>D[i]?.tutorial?'Tutorials':i>=81?'Practicals':/^T\d+/.test(D[i].name)?'Tutorials':'Lectures';
function fileMatch(i){
 const term=lectureSearch.trim().toLowerCase(),d=D[i];
 if(courseGroup!=='All files'&&courseGroup!==fileKind(i))return -1;
 return sourceText(i).includes(normalizeSource(term))?(d.subset?.[0]||1)-1:d.text.findIndex((x,p)=>(!d.subset||d.subset.includes(p+1))&&x.toLowerCase().includes(term));
}
function libraryFiles(c){
 return sortedLectures().filter(i=>matchesId(c.lec,i)&&inSubjects(D[i],c.subjects)&&fileMatch(i)>=0)
}
function lectureList(){
 const term=lectureSearch.trim().toLowerCase();
 const files=libraryFiles(libraryFilters),count=files.length;
 const total=Q.filter(q=>courseIds(q).some(i=>files.includes(i))).length;
 $('fileQuestions').innerHTML=libraryFilters.lec.length&&total?btn(ic('list')+'View '+num(total)+' question'+(total===1?'':'s'),'fileBank','outline'):'';
 $('list').innerHTML=files.map(i=>{
  const d=D[i],kind=fileKind(i),j=fileMatch(i);
  const n=Q.filter(q=>courseIds(q).includes(i)).length;
  return `<article class="card paper">
  ${btn(`<img loading="lazy" src="${GIReadings.image(i,j+1)}" alt="">`,'view:'+i+':'+(j+1),'cover','aria-label="Open '+esc(d.name)+'"')}
  <div class="meta">${tag(kind.slice(0,-1),kind==='Practicals'?'good':kind==='Tutorials'?'warn':'purple')}${(d.subset?.length||d.pages)} pages${term&&j?' · p. '+(j+1):''}</div>
  <h3>${esc(d.name)}</h3><div class="split">${btn('Open file'+ic('arrow'),'view:'+i+':'+(j+1),'link')}${n?btn(n+' question'+(n===1?'':'s'),'topic:'+i,'outline'):''}</div></article>`
 }).join('')||'<div class="empty"><h2>No matching files</h2><p>Try a different phrase or browse all files.</p>'+btn('View all files','allfiles','outline')+'</div>';
 $('filecount').textContent=count+' matching file'+(count===1?'':'s')
}
function view(i,p=1){
 viewDoc=+i;const range=D[i].subset;
 viewPage=range&&!range.includes(+p)?(+p<range[0]?range[0]:+p>range.at(-1)?range.at(-1):+p<36?19:37):Math.max(1,Math.min(D[i].pages,+p));zoom=false;
 const d=D[i],j=viewPage;
 viewer.innerHTML='<div class="split"><h3>'+esc(d.name)+(GIReadings.labels[i+'.'+j]?' · '+GIReadings.labels[i+'.'+j]:'')+'</h3>'+iconbtn('x','close','Close viewer')+'</div><div class="tiny">'+esc(d.file)+'</div><div class="viewer"><img data-a="zoom" alt="'+esc(d.name)+' page '+j+'" src="'+GIReadings.image(i,j)+'"></div><div class="split">'+btn(ic('left')+'<span>Previous</span>','vp','outline',"aria-label=Previous "+(j===(range?.[0]||1)?'disabled':''))+sel('page','Page number',(range||Array.from({length:d.pages},(_,n)=>n+1)).map(n=>[n,'Page '+n+(range?'':' / '+d.pages)]),j)+iconbtn('zoom','zoom','Toggle zoom')+btn('<span>Next</span>'+ic('right'),'vn','outline','aria-label=Next '+(j===(range?.at(-1)||d.pages)?'disabled':''))+'</div>';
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
 }).join('')+'</div></div><aside class="side"><div class="card"><h2>Written questions</h2>'+stats()+'<hr>'+btn('Practice unanswered','filter:new','link')+'</div>'+spotProgress()+'<div class="card"><h2>Recent sessions</h2>'+(user.log.length?user.log.slice(0,10).map((r,i)=>'<hr><div class="split"><b>'+r.mode+'</b><span>'+r.correct+' / '+r.total+'</span></div><small>'+new Date(r.date).toLocaleString()+'</small>'+(i===0&&user.last?'<div>'+btn('See results','results','link')+'</div>':'')).join(''):'<p class="muted" style="margin-top:10px">Finish a practice session or timed exam to see your results.</p>')+'</div></aside></div>'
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
function record(q,choice){user.results[q.id]={choice,ok:q.ans<0?null:choice===q.ans}}
function current(){return by[session.ids[session.pos]]}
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
function renderQuiz(){
 clearInterval(timer);
 let s=session,q=current(),p=s.picks[q.id],show=revealed(),timed=s.mode==='Timed'&&!s.complete,known=q.ans>=0,ok=known&&q.ans===p,last=s.pos===s.ids.length-1,d=D[q.lec],src='view:'+q.doc+':'+q.page,link=d?'view:'+q.lec+':'+(q.slide||1):'lectures';
 const n=Object.keys(s.picks).length;
 let out='';
 if(show){
  out='<section class="feedback" role="status"><div class="split"><b class="'+(!known?'':ok?'good':'bad')+'">'+(!known?'Ungraded':ok?'Correct':p==null?'Unanswered':'Incorrect')+'</b>'+tag(q.credit)+'</div>'+
  (known?'<p><b>'+letter(q.ans)+'. '+esc(q.o[q.ans])+'</b></p>':'<p>The source needs verification. This item is excluded from your score.</p>')+
  (q.conflict?'<p class="keynote"><b>Compare the paper key with the slide</b><br>'+esc(q.conflict)+'</p>':'')+
  (q.diff?'<p>The supplied key lists '+q.diff+'. Compare the paper with the course material.</p>':'')+
  (q.ex?'<p>'+esc(q.ex)+'</p>':'')+
  (q.snippet?'<div style="margin-top:15px" class="tiny">Related slide text</div><div class="quote">'+esc(q.snippet)+'</div>':'')+
  '</section>'
 }
 let next=last?(s.complete?'Back to results':'Finish session'):'Next question';
 let action=s.single&&show?btn(ic('back')+'Go back','back','outline'):s.complete?btn(next,last?'results':'advance','primary'):timed?btn(last?'Submit exam':'Next question',last?'finish':'advance','primary'):show?btn(next,last?'finish':'advance','primary'):btn(known?'Check answer':'Review source','check','primary',p==null?'disabled':'');
 let sources='<section class="card stack sources">'+heading('book','Study sources');
 if(q.slide) sources+='<div><small>'+(q.bg?'Background only':'Course page')+' · Page '+q.slide+'</small><h3 style="margin-top:5px">'+esc(d.name)+'</h3>'+(GIReadings.labels[q.lec+'.'+q.slide]?'<small>'+GIReadings.labels[q.lec+'.'+q.slide]+'</small>':'')+(q.bg?'<p class="tiny">'+esc(show&&q.note?q.note:'This page covers the topic only in part. Check the original paper for context.')+'</p>':'')+(show?btn('<img src="'+GIReadings.image(q.lec,q.slide)+'" alt="Open linked lecture page">',link,'preview'):'')+'</div>'+btn(ic('slide')+(q.bg?'View background page':'View lecture slide'),link,'outline');
 else sources+='<p class="muted">'+('No matching course page found for '+esc(q.missing.toLowerCase())+'. The original paper is available below.')+'</p>'+btn(ic('book')+(d?'Browse lecture':'Search lectures'),link,'outline');
 if(q.extra?.length) sources+='<div class="morepages"><small>Additional course pages</small>'+q.extra.map(([i,p,detail])=>btn(esc(D[i].name)+' · p. '+p+(GIReadings.labels[(i>=100?i-100:i)+'.'+p]?' · '+GIReadings.labels[(i>=100?i-100:i)+'.'+p]:'')+(detail?' · '+esc(detail):''),'view:'+i+':'+p,'link')).join('')+'</div>';
 if(q.clip)sources+=btn(ic('zoom')+'Original screenshot','clip','outline');
 sources+=btn(ic('paper')+(q.doc===45?'Original question · p. ':'Original paper · p. ')+q.page,src,'outline')+btn('Back to question','returnquestion','link phone')+'</section>';
 main.innerHTML='<div class="split sessionbar"><div class="row">'+btn(ic('back')+(s.single?'Back':s.complete?'Results':'Save & exit'),s.single?'back':s.complete?'results':'study','link')+'<span class="muted">'+(s.single?'Question bank':s.complete?'Review':s.mode)+'</span></div><div class="row">'+(timed?ic('clock')+'<b id="clock"></b>':btn(ic('book')+'Sources','sourcejump','link phone'))+(s.single?'':'<b>'+(s.pos+1)+' / '+num(s.ids.length)+'</b>')+'</div></div><div class="grid quiz"><section class="card question"><div class="split">'+labels(q)+bm(q)+'</div><h2>'+esc(q.s)+'</h2>'+(timed?"":repeatList(q))+
 (q.img?'<img class="figure" src="'+q.img+'" data-a="figure" alt="Liver function test table supplied with the question">':'')+
 '<div>'+q.o.map((o,i)=>btn('<span class="letter">'+letter(i)+'</span><span>'+esc(o)+'</span>'+(show&&known&&(q.ans===i||p===i)?ic(q.ans===i?'check':'x'):''),'pick:'+i,'answer '+(show&&known?(q.ans===i?'good':p===i?'bad':''):p===i?'pick':''),(show?'disabled ':'')+'aria-pressed="'+(p===i)+'"')).join('')+'</div>'+out+'<hr><div class="split qactions">'+
 (s.single?(show?btn('Try again','retry','outline'):'<span></span>'):btn('Previous','previous','outline',s.pos?'':'disabled'))+'<div class="row">'+(!timed&&!s.complete&&!s.single&&!show?btn(last?'Finish':'Skip',last?'finish':'advance','link'):'')+action+'</div></div>'+keysHint(q.o.length,s.single)+'</section><aside class="side">'+
 (s.single?'':'<div class="card"><div class="split"><h2>Questions</h2><small>'+n+' answered</small></div><div class="slim"><i style="width:'+n/s.ids.length*100+'%"></i></div><div class="matrix">'+s.ids.map((id,i)=>{
 const state=!(id in s.picks)?'':(s.complete||s.marked[id])&&by[id].ans>=0?(s.picks[id]===by[id].ans?'good':'bad'):'done';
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
 const total=s.ids.filter(id=>by[id].ans>=0&&(s.mode==='Timed'||id in s.picks)).length,correct=s.ids.filter(id=>by[id].ans===s.picks[id]).length;
 s.correct=correct;s.total=total;user.last=s;user.log.unshift({date:Date.now(),mode:s.mode,correct,total});user.log.length=Math.min(20,user.log.length);delete user.session;save();go('results')
}
function results(){
 const s=user.last,answered=Object.keys(s.picks).length;session=s;
 main.innerHTML='<div class="sectionhead"><h1>Session results</h1>'+btn('New session','study','outline')+'</div><div class="card scorecard"><div class="split"><div><h2>'+(s.total?Math.round(100*s.correct/s.total)+'% · '+s.correct+' of '+s.total+' correct':'No graded answers')+'</h2><p class="muted">'+answered+' answered · '+(s.ids.length-answered)+' skipped · '+s.ids.filter(id=>by[id].ans<0).length+' ungraded</p></div>'+btn('Review','review:0','primary')+'</div><hr><div class="matrix">'+s.ids.map((id,i)=>{
 const state=!(id in s.picks)?'':by[id].ans<0?'done':by[id].ans===s.picks[id]?'good':'bad';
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
 else if(a==='stars')spOpen(spot.star.map(id=>indexSpot[id]).filter(Boolean),b);
 else if(a==='unstar'){spot.star=spot.star.filter(id=>id!==b);saveSpot();header();savedStations();notify('Station removed from saved items')}
 else if(a==='sourcejump'){main.querySelector('.sources')?.scrollIntoView({block:'start'})}
 else if(a==='returnquestion'){main.querySelector('.sessionbar')?.scrollIntoView({block:'start'})}
 else if(a==='resume')go('session');
 else if(a==='selection')start(bankList);
 else if(a==='topic')go('bank/lecture/'+b);
 else if(a==='filter'){bankOrigin=null;f=filter();f.state=b||'';bankPage=0;go('bank')}
 else if(a==='next'||a==='prev'){bankPage+=a==='next'?1:-1;listing();scrollTo(0,0)}
 else if(a==='clear'){bankPage=0;f=filter();bank()}
 else if(a==='q'){bankOrigin={id:b,offset:window.scrollY,url:location.hash};go('question/'+b)}
 else if(a==='bm'){let exists=user.saved.includes(b);user.saved=exists?user.saved.filter(i=>i!==b):[...user.saved,b];save();header();if(route==='bank'||route==='saved')listing();else el.outerHTML=bm(by[b]);notify(exists?'Removed from saved questions':'Question saved')}
 else if(a==='pick'&&!revealed()){session.picks[q.id]=+b;save();renderQuiz();main.querySelector('[data-a="pick:'+b+'"]')?.focus({preventScroll:true})}
 else if(a==='check'&&!revealed()&&q.id in session.picks){session.marked[q.id]=true;record(q,session.picks[q.id]);save();renderQuiz();main.querySelector('.feedback')?.scrollIntoView({block:'nearest'})}
 else if(a==='retry'){session.picks={};session.marked={};renderQuiz()}
 else if(a==='jump')jump(+b);
 else if(a==='advance'||a==='previous')jump(session.pos+(a==='advance'?1:-1));
 else if(a==='finish'){let left=session.ids.length-Object.keys(session.picks).length;confirmAction('Finish this session?',left?left+' unanswered questions remain.'+(session.mode==='Timed'?' They will count as incorrect.':' They will be excluded from the score.'):'Your answers will be scored and saved on this device.','confirm','Finish')}
 else if(a==='confirm')finish();
 else if(a==='review'){user.last.pos=+b;go('review')}
 else if(a==='back'){if(history.state?.inside)history.back();else go('bank')}
 else if(a==='view')view(b,c);
 else if(a==='figure'||a==='clip'){viewer.innerHTML='<div class="split"><h3>Question image</h3>'+iconbtn('x','close','Close viewer')+'</div><div class="viewer"><img data-a="zoom" src="'+(a==='clip'?q.clip:q.img)+'" alt="Original exam figure"></div>';viewDoc=null;viewer.showModal()}
 else if(a==='vp'||a==='vn')stepView((a==='vn'?1:-1));
 else if(a==='zoom'){viewer.querySelector('.viewer').classList.toggle('zoom')}
 else if(a==='close')viewer.close();
 else go(a)
});
window.addEventListener('keydown',e=>{
 if($('subjectDialog').open||e.target.matches('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(viewer.open){if(viewDoc!=null&&['ArrowLeft','ArrowRight'].includes(e.key))stepView((e.key==='ArrowLeft'?-1:1));return}
 if((route==='bank'||route==='lectures'||route==='saved')&&e.key==='/'&&$('search')){e.preventDefault();$('search').focus();return}
 if(route==='spotter'&&spotNow){
  if(/^[1-9]$/.test(e.key))main.querySelector('[data-s="pick:'+(+e.key-1)+'"]')?.click();
  if(e.key==='ArrowRight'&&spotNow.x.id!==spot.set.at(-1))main.querySelector('[data-s="next"]')?.click();
  if(e.key==='ArrowLeft')main.querySelector('[data-s="prev"]')?.click();
  return
 }
 if(!session||!['session','question','review'].includes(route))return;
 if(/^[1-9]$/.test(e.key))main.querySelector('[data-a="pick:'+(+e.key-1)+'"]')?.click();
 if(e.key==='ArrowRight')jump(session.pos+1);
 if(e.key==='ArrowLeft')jump(session.pos-1);
});
window.addEventListener('hashchange',e=>{if(location.hash.startsWith('#question/')&&e.oldURL)history.replaceState({inside:true},'');router()});
header();
fetch('data.json?v=topics1').then(r=>r.json()).then(data=>{
 [D,Q]=data;GIReadings.alim(D,Q,stations);alimentarySources();by=Object.fromEntries(Q.map(q=>[q.id,q]));
 const numbers=new Map();
 Q.forEach(q=>{const k=q.doc+'/'+q.num;numbers.set(k,(numbers.get(k)||0)+1)});
 Q.forEach(q=>q.ambiguous=numbers.get(q.doc+'/'+q.num)>1);
 Q.forEach(q=>q.query=[q.s,...q.o,D[q.doc].name,...courseIds(q).map(i=>D[i]?.name),...(q.related||[]).map(x=>years(by[x].doc))].join(' ').toLowerCase());
 Q.forEach(q=>q.sources=courseIds(q).map(sourceText).join(' | '));
 Q.sort((a,b)=>Number([71,75].includes(b.doc))-Number([71,75].includes(a.doc))||b.doc-a.doc||(a.doc===64?Number(a.num)-Number(b.num):Number(a.id.split('.')[1])-Number(b.id.split('.')[1])));
 router()
}).catch(e=>{console.error(e);main.innerHTML='<div class="card empty">Could not load the question bank. Refresh this page to try again.</div>'});
