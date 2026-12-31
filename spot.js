'use strict';
const spotKey='mf:medi4303:spot:v1', indexSpot=Object.fromEntries(stations.map(x=>[x.id,x]));
let spot={seen:{},star:[],last:'',set:[]}, spotFilter=newSpotFilter(), spotNow=null;
try{Object.assign(spot,JSON.parse(window.MedfolioStorage.getItem(spotKey)||'{}'))}catch{}
function saveSpot(){try{window.MedfolioStorage.setItem(spotKey,JSON.stringify(spot))}catch{notify('Storage unavailable. Progress will last only in this tab.')}}
const sb=(label,command,cls='outline',attr='')=>`<button class="${cls}" data-s="${command}" ${attr}>${label}</button>`;
const spotName=x=>x.num?'Q'+x.num:'p. '+x.page;
// Keep earlier self-reviews available without treating them as graded attempts.
const previousReview=x=>!!spot.seen[x.id]?.self;
const spDone=x=>!previousReview(x)&&(typeof spot.seen[x.id]?.ok==='boolean'||spot.seen[x.id]?.reviewed===true);
const spScored=x=>spDone(x)&&!x.ungraded;
const validAnswer=(x,i)=>(x.accepted||[x.ans]).includes(i);
// Use the stored choice for a corrected key. A prior attempt at a rewritten
// prompt keeps its historical grade until the student retries it.
const spCorrect=x=>{
 const attempt=spot.seen[x.id];
 return x.change==='Key corrected'&&Number.isInteger(attempt?.choice)?validAnswer(x,attempt.choice):attempt?.ok;
};
const spReview=x=>spScored(x)&&!spCorrect(x), spStar=x=>spot.star.includes(x.id);
const priorWording=x=>!!x.change&&x.change!=='Key corrected'&&x.change!=='Topic corrected'&&spScored(x)&&(spot.seen[x.id].reviewedVersion||0)<(x.revision||1);
const spPaper=i=>stations.filter(x=>x.doc===i);
const spBar=(n,total)=>`<div class="slim"><i style="width:${100*n/total}%"></i></div>`;
function spotProgress(){
 const inScope=route==='spotter'?spPool({...spotFilter,status:''}):stations;
 const scored=stations.filter(spScored),n=stations.filter(spDone).length,previous=inScope.filter(previousReview).length;
 return `<section class="card"><div class="split"><h2>Spotter progress</h2><b>${n} / ${stations.length}</b></div>${spBar(n,stations.length)}
 <div class="split"><span class="muted">MCQs correct</span><b>${scored.filter(x=>!spReview(x)).length} / ${scored.length}</b></div>
 ${n>scored.length?'<p class="tiny spfoot">'+(n-scored.length)+' disputed station'+(n-scored.length===1?'':'s')+' reviewed without a score.</p>':''}
 ${previous?`<div class="tiny spfoot">You previously self-marked ${previous} ${previous===1?'station':'stations'}. Answer ${previous===1?'it':'them'} as MCQs to include ${previous===1?'it':'them'} in this score.</div>${route==='spotter'?sb('Practise these stations','previousReview','link spfoot'):''}`:''}
 ${route==='spotter'&&inScope.some(priorWording)?'<div class="tiny spfoot">Some attempts used earlier wording. Their scores are kept until you retry.</div>'+sb('Retry revised questions · '+inScope.filter(priorWording).length,'priorWording','link spfoot'):''}
 <hr>${route==='spotter'?sb('Review again · '+inScope.filter(spReview).length,'review','link',inScope.some(spReview)?'':'disabled'):btn('Open Spotter','spotter','link')}
 <p class="tiny spfoot">Station results are saved separately in this browser.</p></section>`
}
const sourceType={image:'Same image',conflict:'Same image · different context',topic:'Topic',comparison:'Comparison',background:'Background only'};
const samePicture=t=>t==='image'||t==='conflict';
const spMatch=x=>x.evidence.includes('image');
function spSources(x,show){
 if(!x.links.length)return '<div>'+tag('Paper only','warn')+'<p class="tiny spfoot">No matching practical or lecture page was found. The original question and student key are available below.</p></div>';
 const body=x.links.map(([i,p],j)=>{
 const t=x.evidence[j],source=i===91?'Study guide':i===81?'Manual':i>=82?'Practical':'Lecture';
 return `<div class="spref">
 <div class="row">${tag(sourceType[t],t==='conflict'?'warn':t==='image'?'purple':'')}<small>${source}</small></div>
 ${btn(esc(D[i].name)+' · p. '+p,'view:'+i+':'+p,'link splink')}
 ${samePicture(t)?sb(ic('spot')+'Compare images','compare:'+j,'outline spcompare'):''}</div>`
 }).join('');
 const warning=x.evidence.includes('conflict')?`<p class="tiny spwarning">${esc(x.note)}</p>`:'';
 return show?body:`<details class="spdetails"><summary>Show course pages (${x.links.length})</summary><div class="tiny spfoot">Page titles and images may reveal the answer.</div>${warning+body}</details>`
}
function compareStation(x,j){
 const [i,p]=x.links[j];
 viewDoc=null;
 viewer.innerHTML=`<div class="split"><h3>${esc(D[x.doc].name)} · ${spotName(x)} · Compare images</h3>${iconbtn('x','close','Close viewer')}</div>
 ${x.evidence[j]==='conflict'?'<p class="spwarning">'+esc(x.note)+'</p>':''}
 <div class="spimages"><section><b>Question image</b><img src="${x.img}?v=checked" alt="Station figure">${btn(ic('paper')+'Original paper · p. '+x.page,'view:'+x.doc+':'+x.page,'outline')}</section>
 <section><b>${esc(D[i].name)} · p. ${p}</b><img src="pages/${i}-${p}.webp" alt="Matching course page">${btn(ic('zoom')+'Open course page','view:'+i+':'+p,'outline')}</section></div>`;
 viewer.showModal()
}

const spotPapers=[89,88,87,86,90],spotTopics=['Anatomy','Histology','Pathology','Microbiology'];
const practicalNames={
 1:'Gross anatomy', 2:'Histology of the GIT I', 3:'Histology of the GIT II',
 4:'Oesophagus & stomach pathology', 5:'Cross sections & imaging',
 6:'Liver pathology', 7:'Intestinal parasites', 8:'Laboratory diagnosis',
 9:'Intestinal & colonic pathology'
};
const practicalName=id=>'P'+id+' · '+practicalNames[id];
const focusGroup=Object.fromEntries(stations.map(x=>[x.focus,practicalName(x.practical)]));
const focusOptions=Object.keys(focusGroup).sort((a,b)=>focusGroup[a].localeCompare(focusGroup[b])||a.localeCompare(b));
const sourceLabel=x=>x.written?'Original prompt · added options':x.paperWording?'Original MCQ':x.sourceIncomplete?'Reconstructed stem':'Reconstructed MCQ';
const stationGroup=x=>x.topic+' · P'+x.practical+(x.tentative?' (tentative)':'');
const stationContext=x=>'<div class="spcontext">'+esc(practicalName(x.practical))+' · '+esc(x.focus)+(x.tentative?' (tentative)':'')+'</div>';
const readingAid=x=>x.reading?'<details class="spReading" data-for="'+x.id+'"><summary>Clarified wording</summary><p>'+esc(x.reading)+'</p></details>':'';
function newSpotFilter(){return {paper:[],topic:[],lec:[],focus:[],practical:[],status:''}}
const spFiltered=()=>!!(spotFilter.focus.length||spotFilter.practical.length||spotFilter.paper.length||spotFilter.topic.length||spotFilter.lec?.length||spotFilter.status);
const isKey=()=>location.hash.split('/')[1]==='key';
const updatesKey=()=>location.hash==='#spotter/key/updates';
const updatedRows=stations.filter(x=>x.change);
const sessionKey=()=>location.hash==='#spotter/key/set'&&spot.set.length>0;
function spPool(filters=spotFilter){
 const {paper,topic,status,lec}=filters;
 return stations.filter(x=>matchesId(paper,x.doc)&&(!topic.length||topic.includes(x.topic))&&
  matchesId(filters.practical,x.practical)&&matchesId(filters.focus,x.focus)&&
  (!lec?.length||x.links.some(([id])=>matchesId(lec,id)))&&
  (!status||({original:!!x.paperWording,written:!!x.written,reconstructed:!x.paperWording&&!x.written,provisional:keyType(x)==='Provisional answer',conflicts:!!x.sourceConflict,tentative:!!x.tentative,disputed:!!x.ungraded,new:!spDone(x),adapted:!!x.adapted,updates:!!x.change,limited:!!x.limited&&!!x.links.length,suggested:keyType(x)==='Suggested',review:spReview(x),star:spStar(x),repeat:x.repeat.length>0,match:spMatch(x),practical:x.links.some(([d],j)=>d>=82&&d<=85&&x.evidence[j]==='image'),background:x.bg,unlinked:!x.links.length})[status]))
}
function spFilterControls(key=false){
 return `<div class="spfilters ${key?'keyFilters':''}">
 ${pickerButton(spotFilter,'paper')}${key?pickerButton(spotFilter,'topic'):''}${pickerButton(spotFilter,'practical')}${pickerButton(spotFilter,'focus')}${selectLec(spotFilter)}
 ${sel('spStatus','Progress or source',[['new','Unanswered'],['original','Original MCQs'],['written','Original written prompts'],['reconstructed','Reconstructed questions'],['disputed','Ungraded questions'],['provisional','Provisional answers'],['conflicts','Paper image conflicts'],['tentative','Tentative grouping'],['updates','Revised questions'],['limited','Partial support'],['suggested','Suggested answers'],['adapted','Adapted MCQs'],['review','Review again'],['star','Saved · '+spot.star.length],['repeat','Repeated'],['match','Same image'],['practical','Same practical image'],['background','Background only'],['unlinked','Paper only']],spotFilter.status,'All stations')}</div>
 ${selectedTags(spotFilter,key?['paper','topic','practical','focus','lec']:['paper','practical','focus','lec'])}`
}
function spRefresh(){if(isKey())spAnswerKey();else spHome()}
function wireSpotFilters(){
 $('spStatus').onchange=e=>{spotFilter.status=e.target.value;spRefresh();$('spStatus').focus({preventScroll:true})}
}
const keyType=x=>x.ungraded?'Disputed · ungraded':x.provisional||x.change==='Needs confirmation'?'Provisional answer':x.change==='Key corrected'?'Corrected key':x.adapted?'Practice key':x.doc===90?'Paper key':'Suggested';
const keyAnswer=x=>x.id==='9-14'?'B. Recto-anal or C. Gastro-oesophageal junction · unconfirmed (not scored)':x.ungraded?(x.doc===90?'Student paper key: ':'Suggested answer: ')+letter(x.ans)+'. '+esc(x.o[x.ans])+' (not scored)':(x.accepted||[x.ans]).map(i=>letter(i)+'. '+esc(x.o[i])).join(' / ');
const reviewLabels=x=>(x.change?tag(x.change,x.change==='Needs confirmation'?'warn':x.change==='Key corrected'||x.change==='Image corrected'?'good':'purple'):'')+
 (x.limited?tag(x.links.length?'Partial support':'Paper only','warn'):'')+(x.sourceIncomplete?tag('Source cropped','warn'):'')+(x.sourceConflict?tag('Paper image conflict','warn'):'');
const keyNote=x=>(x.note?'<p>'+esc(x.note)+'</p>':'')+(x.supplement?'<p><a class="link" href="'+esc(x.supplement[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x.supplement[0])+'</a></p>':'');
function showStationKey(x){
 viewDoc=null;
 viewer.innerHTML=`<div class="split"><h2>Answer key</h2>${iconbtn('x','close','Close viewer')}</div>
 <div class="meta spfoot">${tag(D[x.doc].name,'purple')}<b>${spotName(x)}</b>${tag(keyType(x))}${reviewLabels(x)}</div>
 <div class="peekAnswer"><b>${keyAnswer(x)}</b>${keyNote(x)}</div>
 <p class="tiny spfoot">Viewing this answer leaves your score unchanged.</p>`;
 viewer.showModal();
}
function stationImage(x){
 viewDoc=null;
 viewer.innerHTML=`<div class="split"><h3>${esc(D[x.doc].name)} · ${spotName(x)}</h3>${iconbtn('x','close','Close viewer')}</div><div class="viewer"><img data-a="zoom" alt="${x.replacementImage?'Replacement course image':'Original station image'}" src="${x.img}?v=checked"></div>${iconbtn('zoom','zoom','Toggle zoom')}`;
 viewer.showModal()
}
let keySearch='';
function spAnswerKey(){
 spotNow=null;
 document.title='Spotter answer key · Medfolio';
 const updates=updatesKey(),scoped=sessionKey()||updates;
 main.innerHTML=`<div class="sectionhead"><div><h1>${updates?'Spotter key updates':'Spotter answer key'}</h1>
 <p>${updates?'Audit corrections, image and reference updates, and questions needing confirmation.':(scoped?'Answers for your last set. ':'')+'Browse answers without changing your score.'}</p></div>
 ${btn(ic('spot')+'Spotter practice','spotter','outline')}</div>
 <section class="card stack keyTools">
 <div class="row"><label class="search">${ic('search')}<input id="keySearch" type="search" value="${esc(keySearch)}" placeholder="Search the key" title="Search by question, answer or number" aria-label="Search the answer key"></label>
 ${sb(scoped?'All '+stations.length+' answers':'Clear filters','keyClear','link')}</div>
 ${scoped?'':spFilterControls(true)}
 <div class="reviewTools">${scoped?'':sb(ic('list')+'Review '+updatedRows.length+' updates','updates','link')}
 <details class="keyGuide"><summary>Where do the answers come from?</summary>
 <p><b>Original MCQ</b> uses the paper’s question and visible choices. Some spelling and punctuation in the options is normalized. <b>Original prompt · added options</b> retains the written question with choices added for practice. <b>Reconstructed</b> means the paper supplied only a recall or cropped the prompt. <b>Disputed · ungraded</b> means the supplied question cannot be graded reliably. <b>Provisional answer</b> means the answer still needs confirmation. <b>Paper key</b> comes from the supplied student paper. <b>Practice key</b> marks an adapted question. <b>Suggested</b> identifies a study answer based on the available material. <b>Partial support</b> means the course helps with part of the question but does not confirm every detail, such as an arrow, a clinical association or a precise anatomical level. <b>Paper only</b> means no course page was found. These are revision answers, not an official marking scheme.</p></details></div>
 </section>
 <div class="keyBar split"><span id="keyCount" role="status"></span><div id="jumpPapers" class="row"></div></div>
 <div id="answerList"></div>`;
 if(!scoped)wireSpotFilters();
 $('keySearch').oninput=e=>{keySearch=e.target.value;keyList()};
 keyList();
}
function keyRow(x){
 const source=keyType(x),answer=keyAnswer(x);
 const image=x.img?sb('<img loading="lazy" alt="" src="'+x.img+'?v=checked">','keyImage:'+x.id,'keyThumb','aria-label="Enlarge '+esc(D[x.doc].name)+' '+spotName(x)+'"'):'';
 return `<article class="keyRow" data-key="${x.id}">
 <div class="keyNumber"><b>${spotName(x)}</b>${image}</div>
 <div class="keyBody"><div class="keyStem">${stationContext(x)}${esc(x.s)}</div>
 <div class="keySolution"><strong>${answer}</strong></div>
 <div class="keyMeta">${tag(x.topic)}${tag(sourceLabel(x))}${tag(source,x.adapted?'purple':'')}${reviewLabels(x)}</div>
 <details class="keyDetails" ${updatesKey()?'open':''}><summary>${x.note?'Notes & sources':'Sources'}</summary>
 ${readingAid(x)}${keyNote(x)}
 <ol type="A" class="paperChoices">${x.o.map((o,i)=>'<li class="'+(!x.ungraded&&validAnswer(x,i)?'good':'')+'">'+esc(o)+'</li>').join('')}</ol><div class="keyLinks">
 ${btn(ic('paper')+'Original paper · p. '+x.page,'view:'+x.doc+':'+x.page,'link splink')}
 ${x.links.map(([d,p],j)=>btn(ic('book')+esc(D[d].name)+' · p. '+p+' · '+esc(sourceType[x.evidence[j]]),'view:'+d+':'+p,'link splink')).join('')}
 </div></details></div></article>`
}
let keyHits=[];
function searchKeys(rows){
 const query=keySearch.trim().toLowerCase();
 return rows.filter(x=>!query||(/^q?\d+$/.test(query)?String(x.num)===query.replace(/^q/,''):
  [x.s,x.o[x.ans],spotName(x),x.topic,practicalName(x.practical),x.focus,sourceLabel(x),x.reading,D[x.doc].name,keyType(x),x.change,x.limited?'partial support':''].join(' ').toLowerCase().includes(query)));
}
function keyList(){
 const rows=updatesKey()?updatedRows:sessionKey()?spot.set.map(id=>indexSpot[id]).filter(Boolean):spPool();
 const hits=searchKeys(rows);
 keyHits=hits;
 const groups=spotPapers.map(id=>[id,hits.filter(x=>x.doc===id)]).filter(([,items])=>items.length);
 $('keyCount').textContent=hits.length+' of '+((sessionKey()||updatesKey())?rows.length:stations.length)+' answers';
 $('jumpPapers').innerHTML=groups.length>1?sel('keyJump','Jump to paper',groups.map(([id])=>[id,D[id].name]),'','Jump to paper'):'';
 if(groups.length>1)$('keyJump').onchange=e=>{
  if(e.target.value){const target=$('keyPaper'+e.target.value);target.focus({preventScroll:true});target.scrollIntoView({block:'start'});e.target.value=''}
 };
 $('answerList').innerHTML=groups.map(([id,items])=>`<section class="card keyPaper">
 <div class="split keyPaperTitle"><h2 tabindex="-1" id="keyPaper${id}">${esc(D[id].name)}</h2><small>${items.length} ${items.length===1?'answer':'answers'}</small></div>
 ${items.map(keyRow).join('')}
 <div class="split keyFoot">${sb('Back to filters','keyTop','link')}${sb('Practise '+items.length+(items.length===1?' station':' stations'),'keyPractice:'+id,'outline')}</div>
 </section>`).join('')||'<div class="card empty"><h2>No matching answers</h2><p>Try a different search or clear the filters.</p>'+sb('Show all answers','keyClear','outline')+'</div>';
}
function spHome(){
 spotNow=null;
 const pool=spPool(),last=spFiltered()?null:indexSpot[spot.last];
 const papers=spotPapers.filter(i=>pool.some(x=>x.doc===i));
 const byTopic=spPool({...spotFilter,topic:[]});
 main.innerHTML=`<div class="sectionhead"><div><h1>Spotter practice</h1><p>Alimentary System · ${stations.length} MCQs across five papers</p></div>
 <div class="row keyActions">${sb(ic('list')+'Answer key','keys','outline keyAction')}
 ${last?sb(ic('play')+'Resume '+esc(D[last.doc].name)+' · '+spotName(last),'resume','outline'):''}</div></div>
 <div class="grid spotgrid"><div class="stack">
 <section class="card stack spotbuilder"><div class="split"><h2>Choose your stations</h2>${spFiltered()?sb('Clear filters','clear','link'):''}</div>
 <div class="topics" role="group" aria-label="Choose one or more subjects">${spotTopics.map(t=>{
 const selected=spotFilter.topic.includes(t);
 const n=byTopic.filter(x=>x.topic===t).length;
 return sb(ic(t.toLowerCase())+'<span>'+t+'</span><small>'+n+'</small>','topic:'+t,'topic '+(selected?'selected':''),'aria-pressed="'+selected+'" aria-label="'+t+'"'+(!n&&!selected?' disabled':''))
 }).join('')}</div>
 ${spFilterControls()}
  <div class="row launchspot">${sb(pool.length?'Practise '+pool.length+(pool.length===1?' station':' stations')+ic('arrow'):'No matching stations','start','primary',pool.length?'':'disabled')}
 ${sb(ic('shuffle')+'Shuffle '+Math.min(pool.length,10),'shuffle','outline',pool.length?'':'disabled')}</div>
 ${spFiltered()&&pool.length?`<div class="spmatches">${pool.map(x=>sb(esc(D[x.doc].name)+' · '+spotName(x)+' · P'+x.practical+' · '+esc(x.focus)+ic('right'),'pool:'+x.id,'spmatch')).join('')}</div>`:''}
 </section>
 ${papers.length?`<section class="card"><h2>${spFiltered()?'Matching papers':'Past papers'}</h2>${papers.map(i=>{
 const xs=pool.filter(x=>x.doc===i),n=xs.filter(spDone).length;
 return sb(`<img alt="" src="${(spFiltered()&&xs.find(x=>x.img)?.img)||indexSpot[['9-3','8-10','7-12','6-17','10-45'][spotPapers.indexOf(i)]].img}"><div><h3>${esc(D[i].name)}</h3><small>${xs.length} ${xs.length===1?'station':'stations'}${spFiltered()?' in selection':''}</small>${spBar(n,xs.length)}</div><span class="tiny">${n} / ${xs.length}</span>`,'paper:'+i,'spcard')}).join('')}</section>`:'<section class="card"><h2>No matching stations</h2><p>Remove a filter to broaden your selection.</p></section>'}</div>
 <aside class="side">${spotProgress()}<section class="card stack resources"><h2>Practical resources</h2>
 ${[81,82,83,84,85,91].map(i=>btn(ic('book')+esc(D[i].name),'view:'+i+':'+(i===91?37:1),'link splink')).join('')}</section>
 <details class="card"><summary>About these papers</summary><p>Same image means a course page contains the exam figure, sometimes with different cropping, rotation or annotations. A comparison uses another example. Topic pages cover the question, and background pages give partial context. A matched image does not validate the paper key.</p><p>The printed question appears first, including any unusual grammar. Where available, open Clarified wording for a reading aid. The 2015 paper supplies the prompts, and the choices are added for practice. The 2021 recall contains three original MCQs. Its other 17 questions and the two cropped 2020 prompts are reconstructed. The visible paper choices keep their order, with spelling and formatting corrections.</p><p>P1–P9 follow the 2026 study guide. Topic assignments reflect the skill tested and include tentative labels where the specimen or practical is unclear. The course files filter includes linked comparisons and background reading. Disputed questions without a reliable answer are ungraded. A corrected key uses your saved choice to recalculate the result when the choice order is unchanged. Attempts on revised wording keep earlier grades until you retry, except ungraded stations are excluded from the score.</p><p>2020 uses visible question numbers or source pages. Mohammed’s paper jumps from Q33 to Q43. Its keys are student supplied. Check the original pages for wording and annotations.</p><p>Most stations have one best answer; where two original choices are valid, either is accepted. Disputed stations without a defensible answer are reviewed but not scored. Scores use the latest checked choice for each station. Repeat links refer to the original questions. Related images may have different questions.</p></details></aside></div>`;
 wireSpotFilters()
}
function spotRender(id){
 if(id==='key')return spAnswerKey();
 keySearch='';
 if(!indexSpot[id])return spHome();
 const x=indexSpot[id];
 if(!spot.set.includes(id))spot.set=spPaper(x.doc).map(y=>y.id);
 spot.last=id;saveSpot();
 spotNow={x,pick:null,show:false};
 spDraw()
}
function spDraw(){
 const readingOpen=main.querySelector('.spReading[open]')?.dataset.for===spotNow.x.id;
 const {x,pick,show}=spotNow,ids=spot.set,k=ids.indexOf(x.id),end=k===ids.length-1,star=spStar(x);
 const count=ids.filter(i=>spDone(indexSpot[i])).length;
 const ref=(list,name)=>list.length?`<div class="sprefs"><b>${name}</b>${list.map(id=>sb(esc(D[indexSpot[id].doc].name)+' · '+spotName(indexSpot[id]),'related:'+id,'link splink')).join('')}</div>`:'';
 const status=sourceLabel(x);
 const next=sb(end?'Finish':'Next station','next','primary');
 const options=x.o.map((s,i)=>sb(`<span class="letter">${letter(i)}</span><span>${esc(s)}</span>${show&&!x.ungraded&&(validAnswer(x,i)||pick===i)?ic(validAnswer(x,i)?'check':'x'):''}`,'pick:'+i,'answer '+(show&&!x.ungraded?(validAnswer(x,i)?'good':pick===i?'bad':''):i===pick?'pick':''),(show?'disabled ':'')+'aria-pressed="'+(pick===i)+'"')).join('');
 const out=show?`<section class="feedback" role="status"><div class="split">
 <b class="${x.ungraded?'muted':validAnswer(x,pick)?'good':'bad'}">${x.ungraded?'Reviewed · not scored':x.provisional||x.change==='Needs confirmation'?(validAnswer(x,pick)?'Matches suggested answer':'Does not match suggested answer'):(validAnswer(x,pick)?'Correct':'Incorrect')}</b>${tag(keyType(x))}</div>
 <p><b>${keyAnswer(x)}</b></p>${x.limited||x.change?'<div class="meta spfoot">'+reviewLabels(x)+'</div>':''}${keyNote(x)}</section>`:'';
 main.innerHTML=`<div class="split sessionbar"><div class="row">${btn(ic('back')+'Spotter','spotter','link')}<b>${k+1} / ${ids.length}</b></div><div class="row">${btn(ic('book')+'Sources','sourcejump','link phone')}
 ${sb(ic('save',star)+(star?'Saved':'Save station'),'star','link','aria-pressed="'+star+'"')}</div></div>
 <div class="grid quiz"><article class="card spquestion"><div class="meta">${tag(D[x.doc].name,'purple')}<b>${spotName(x)}</b>${tag(stationGroup(x))}${tag(status)}${x.change?tag(x.change==='Needs confirmation'?'Needs confirmation':'Updated',x.change==='Needs confirmation'?'warn':'purple'):''}${x.limited?tag(x.links.length?'Partial support':'Paper only','warn'):''}${x.ungraded?tag('Not scored','warn'):''}${x.sourceIncomplete?tag('Source cropped','warn'):''}${x.sourceConflict?tag('Paper image conflict','warn'):''}</div>
 <h2 class="spStem">${esc(x.s)}</h2>${readingAid(x)}
 ${x.img?sb(`<img src="${x.img}?v=checked" alt="${x.replacementImage?'Replacement course image':'Exam figure'} for ${esc(D[x.doc].name)} ${spotName(x)}"><span>${ic('zoom')}${x.replacementImage?'Course image (replaces original) · Enlarge':'Enlarge image'}</span>`,'zoom','spfigure','aria-label="Enlarge station image"'):''}
 <div>${options}</div>${out}<hr><div class="split spactions">${sb('Previous','prev','outline',k?'':'disabled')}
 <div class="row">${show?sb('Retry','retry','link')+next:sb(end?'Finish':'Skip','next','link')+sb(x.ungraded?'Review answer':'Check answer','check','primary',pick===null?'disabled':'')}</div></div>
 <div class="spKeyAccess">${sb(ic('list')+'Answer key','peek','link')}${keysHint(x.o.length)}</div></article>
 <aside class="side"><section class="card stack sources">${heading('book','Study sources')}
 ${show?stationContext(x):''}${spSources(x,show)}
 ${btn(ic('paper')+'Original paper · p. '+x.page,'view:'+x.doc+':'+x.page,'outline')}
 ${ref(x.repeat,'Repeated in')+ref(x.similar,'Related stations')}${btn('Back to question','returnquestion','link phone')}</section>
 <section class="card"><div class="split"><h2>Stations</h2><small>${count} completed</small></div>${spBar(count,ids.length)}
 <div class="matrix">${ids.map((id,i)=>sb(i+1,'jump:'+id,(i===k?'here ':'')+(spScored(indexSpot[id])?(spCorrect(indexSpot[id])?'good':'bad'):spDone(indexSpot[id])?'reviewed':''),'title="'+esc(D[indexSpot[id].doc].name)+' · '+spotName(indexSpot[id])+'"')).join('')}</div></section></aside></div>`;
 if(readingOpen&&main.querySelector('.spReading'))main.querySelector('.spReading').open=true;
 const e=main.querySelector('.here');if(e)e.parentNode.scrollTop=Math.max(0,e.offsetTop-e.parentNode.firstElementChild.offsetTop-85)
}
function spOpen(xs,id){
 if(!xs.length)return;
 spot.set=xs.map(x=>x.id);
 go('spotter/'+(id||spot.set[0]))
}
function spEnd(){
 const xs=spot.set.map(id=>indexSpot[id]),done=xs.filter(spDone),scored=xs.filter(spScored),miss=scored.filter(spReview);
 main.innerHTML=`<section class="card stack"><h1>Spotter review</h1><p>Latest results for these ${xs.length} stations on this device</p>
 <h2>${done.length} completed · ${miss.length} to review</h2>
 <div>${scored.length?scored.length-miss.length+' / '+scored.length+' MCQs correct · ':''}${done.length-scored.length?done.length-scored.length+' ungraded reviewed · ':''}${xs.length-done.length} unanswered</div>
 <div class="row">${miss.length?sb('Review again','miss','primary'):''}${xs.length>done.length?sb('Practise unanswered','left','outline'):''}${sb(ic('list')+'Answer key','setKeys','outline')}${btn('All Spotters','spotter','outline')}</div></section>`;
 spotNow=null;spot.last='';saveSpot();scrollTo(0,0)
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('[data-s]');if(!el||route!=='spotter'||viewer.open)return;
 const [a,b]=el.dataset.s.split(':');
 if(a==='updates'){keySearch='';return go('spotter/key/updates')}
 if(a==='keys'||a==='setKeys')return go(a==='keys'?'spotter/key':'spotter/key/set');
 if(a==='keyClear'){
  keySearch='';spotFilter=newSpotFilter();
  if(sessionKey()||updatesKey())return go('spotter/key');
  spAnswerKey();scrollTo(0,0);return
 }
 if(a==='keyTop'){scrollTo(0,0);$('keySearch').focus({preventScroll:true});return}
 if(a==='keyImage')return stationImage(indexSpot[b]);
 if(a==='keyPractice')return spOpen(keyHits.filter(x=>x.doc===+b));
 if(a==='start'||a==='pool')return spOpen(spPool(),b);
 if(a==='shuffle'){const arr=spPool();for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return spOpen(arr.slice(0,10))}
 if(a==='topic'){spotFilter.topic=spotFilter.topic.includes(b)?spotFilter.topic.filter(t=>t!==b):[...spotFilter.topic,b];spHome();main.querySelector('[data-s="topic:'+b+'"]')?.focus({preventScroll:true});return}
 if(a==='paper')return spOpen(spPool().filter(x=>x.doc===+b));
 if(a==='review'||a==='clear'){spotFilter=a==='review'?{...spotFilter,status:'review'}:newSpotFilter();spHome();scrollTo(0,0);return}
 if(a==='priorWording')return spOpen(spPool({...spotFilter,status:''}).filter(priorWording));
 if(a==='previousReview')return spOpen(spPool({...spotFilter,status:''}).filter(previousReview));
 if(a==='resume')return go('spotter/'+spot.last);
 if(a==='miss'||a==='left')return spOpen(spot.set.map(i=>indexSpot[i]).filter(x=>a==='miss'?spReview(x):!spDone(x)));
 if(!spotNow)return;
 const s=spotNow,x=s.x,k=spot.set.indexOf(x.id);
 if(a==='compare')return compareStation(x,+b);
 if(a==='zoom')return stationImage(x);
 if(a==='peek')return showStationKey(x);
 if(a==='related'&&!spot.set.includes(b)){
  const x=indexSpot[b];
  viewDoc=null;
  viewer.innerHTML=`<div class="split"><h3>${esc(D[x.doc].name)} · ${spotName(x)}</h3>${iconbtn('x','close','Close viewer')}</div>
  <div class="meta spfoot">${tag(stationGroup(x))}${tag(sourceLabel(x))}</div>
  <h3 class="spStem spfoot">${esc(x.s)}</h3>
  ${x.img?'<div class="spfigure spfoot"><img src="'+x.img+'?v=checked" alt="Related question image"></div>':''}
  <details class="keyDetails"><summary>Answer and notes</summary><p><b>${keyAnswer(x)}</b></p>${keyNote(x)}</details>
  <div class="split spfoot">${btn('Original paper · p. '+x.page,'view:'+x.doc+':'+x.page,'link')}${btn('Back to session','close','outline')}</div>`;
  viewer.showModal();return
 }
 if(a==='jump'||a==='related')return go('spotter/'+b);
 if(a==='next'||a==='prev'){const id=spot.set[k+(a==='next'?1:-1)];if(id)return go('spotter/'+id);if(a==='next')return spEnd();return}
 if(a==='retry')return spotRender(x.id);
 if(a==='star')spot.star=spStar(x)?spot.star.filter(i=>i!==x.id):[...spot.star,x.id];
 if(a==='pick'&&!s.show&&Object.hasOwn(x.o,b))s.pick=+b;
 if(a==='check'){
  if(s.show||!Number.isInteger(s.pick)||s.pick<0||s.pick>=x.o.length)return;
  s.show=true;
  spot.seen[x.id]={ok:x.ungraded?null:validAnswer(x,s.pick),reviewed:true,choice:s.pick,self:false,reviewedVersion:x.revision||1};
 }
 saveSpot();if(a==='star')header();spDraw();
 if(a==='pick')main.querySelector('[data-s="pick:'+b+'"]')?.focus({preventScroll:true});
 if(a==='check')main.querySelector('.feedback')?.scrollIntoView({block:'nearest'})
});
