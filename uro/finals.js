'use strict';
const mockExam = (() => {
  const storeKey = i => 'mf:medi4304:mock-v1:'+i;
  const states = mockPapers.map((_,i)=>{
    try { return JSON.parse(window.MedfolioStorage.getItem(storeKey(i)))||{} } catch { return {} }
  });
  let paper, questions, state, attempt, mode, position, filter, lost=false;
  const letters = 'ABCDE';
  const answered = a => Object.keys(a.picks).length;
  const correct = (a,i) => a.picks[i]===questions[i].ans;
  const count = fn => questions.filter((q,i)=>fn(i)).length;
  const flagCount = a => Object.keys(a.flags).length;
  const name = i => 'Practice final '+(i+1);
  const control = (text,cmd,cl='outline',attr='')=>'<button type="button" class="'+cl+'" data-mock="'+cmd+'" '+attr+'>'+text+'</button>';
  const toPaper = i => control(name(i)+ic('right'),'open:'+i);
  function saveState(){
    try{ window.MedfolioStorage.setItem(storeKey(paper),JSON.stringify(state)) }
    catch{lost=true; notify('Device storage unavailable. Keep this tab open.')}
  }
  const percent = a => Math.round(100*a.score/questions.length)+'%';
  const summary = a => a.score+' / '+questions.length+' · '+percent(a);
  const others = () => '<div class="row otherPapers">'+mockPapers.map((p,i)=>i===paper?'':toPaper(i)).join('')+'</div>';
  const home = () => `<section class="mockBanner card"><div class="row"><span class="ico">${ic('paper')}</span><div><h2>Practice finals</h2><div class="tiny">One best answer · Answers after submission</div></div></div><div class="row">${mockPapers.map((items,i)=>control(name(i)+'<small>'+items.length+' questions</small>'+ic('right'),'open:'+i)).join('')}</div></section>`;
  function open(id){
    paper=['1','2','3'].includes(id)?Number(id)-1:0;
    state=states[paper];questions=mockPapers[paper];attempt=state.current;
    filter='all';position=attempt?.pos??0;mode='intro';
    // Never apply a previous choice to a different question. Keep completed scores as earned.
    if(!state.version){
      const retired=questions.flatMap((q,i)=>q.replaced?[i]:[]);
      for (const a of [state.current,state.last]){
        if(!a||!retired.length)continue;
        const reset=[...retired];
        if(paper===0&&a.picks[16]===2)reset.push(16);
        a.previousPicks={};
        for(const i of reset){
          if(i in a.picks)a.previousPicks[i]=a.picks[i];
          delete a.picks[i];delete a.flags[i];
        }
        if(a===state.last)a.retired=reset;
        else a.updated=true;
      }
      state.version=2;
      if(state.current||state.last)saveState();
    }
    if(attempt?.end && Date.now()>=attempt.end)return submit(true);
    draw();
  }
  function intro(){
    const a=state.current, last=state.last;
    return `<div class="split sessionbar">${control(ic('back')+'Uro practice','home','link')}${others()}</div>
      <section class="card mockIntro">
       <div class="label">${ic('cap')} MEDI 4304 · Uro-Reproductive System</div>
       <h1>${name(paper)}</h1>
       <p>${questions.length} questions · ${questions.length} marks · One best answer</p>
       <p class="muted">These questions follow the eLearning format. You can change answers, flag questions and return to them before submitting. Unanswered questions score zero.</p>
       ${a?.updated?'<p class="tiny">The exam was updated. Replaced questions are unanswered. Your other selections are saved.</p>':''}
       ${a?`<h2>${answered(a)} of ${questions.length} answered</h2><p>${a.end?'Time remaining '+clockText():'Untimed'} · ${flagCount(a)} flagged</p>${control('Resume exam'+ic('arrow'),'resume','primary')}`:
        `<div class="row">${control(ic('play')+(last?'Retake untimed':'Start untimed'),'start:0','primary')}${control(ic('clock')+'Start timed · 90 min','start:90')}</div>`}
       <p class="tiny">${lost?'Storage is unavailable on this device.':'Your answers are saved separately from the question bank.'} The timer continues if you leave a timed exam.</p>
       ${last?`<hr><div class="split"><div><b>Last score · ${summary(last)}</b><div class="tiny">Best ${state.best} / ${questions.length} · ${state.tries} completed</div></div>${control('Review answers','results')}</div>`:''}
      </section>`;
  }
  function clockText(){
    const t=Math.max(0,Math.ceil((state.current.end-Date.now())/1000));
    return '<b id="mock-clock">'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'</b>'
  }
  function tick(){
    if(!state.current?.end||route!=='finals')return;
    if(Date.now()>=state.current.end){submit(true);return}
    const c=$('mock-clock'); if(c)c.outerHTML=clockText();
  }
  function bar(){
    return `<div class="split sessionbar">${control(ic('back')+(mode==='take'||mode==='check'?'Save & exit':'Exam home'),'intro','link')}<b>${name(paper)}</b><span class="row">${mode==='take'||mode==='check'?(attempt.end?ic('clock')+clockText():'Untimed'):summary(attempt)}</span></div>`
  }
  function status(i,review){
    return !(i in attempt.picks)?'Unanswered':review?(correct(attempt,i)?'Correct':'Incorrect'):'Answered'
  }
  function grid(review){
    const a=attempt;
    return '<div class="mockGrid">'+questions.map((q,i)=>{
      if(review&&a.retired?.includes(i))return control(i+1,'retired','retired','disabled aria-label="Question '+(i+1)+' replaced"');
      let isHere=(mode==='take'||mode==='review')&&i===position;
      const mark=status(i,review), flagged=a.flags[i];
      return control(i+1,'jump:'+i,mark+(isHere?' here':'')+(flagged?' flagged':''),'aria-label="Question '+(i+1)+', '+mark+(flagged?', flagged':'')+'"'+(isHere?' aria-current="step"':''))
    }).join('')+'</div>'
  }
  function matches(i){
    if(mode==='review'&&attempt.retired?.includes(i))return false;
    return filter==='missed'?!correct(attempt,i):filter==='flags'?!!attempt.flags[i]:true;
  }
  function adjacent(step){
    let i=position+step;
    while(i>=0&&i<questions.length&&!matches(i))i+=step;
    return i;
  }
  function question(review){
    const q=questions[position],a=attempt,p=a.picks[position],flag=a.flags[position];
    const nav=adjacent(1)<questions.length?control('Next question'+ic('right'),'next','primary'):
       control(review?'Results':'Finish attempt',review?'results':'check','primary');
    return `${bar()}<div class="mockLayout">
     <section class="card mockBody">
       <div class="split"><b>Question ${position+1} of ${questions.length}</b>${review?tag(status(position,true),correct(a,position)?'good':'bad'):control(ic('flag',flag)+(flag?'Flagged':'Flag question'),'flag','link'+(flag?' marked':''),'aria-pressed="'+!!flag+'"')}</div>
       <div class="tiny">${review?esc(q.subject):(p==null?'Not yet answered':'Answer saved')+' · Marked out of 1.00'}</div>
       <div class="eSheet"><fieldset class="mockSheet"><legend>${esc(q.s)}</legend>
        <div class="ePrompt">Select one:</div>
        ${q.o.map((o,i)=>`<label class="mockChoice ${review&&q.ans===i?'good':review&&p===i?'bad':''}"><input type="radio" name="mockOption" value="${i}" ${p===i?'checked':''} ${review?'disabled':''}><span>${letters[i]}.</span><span>${esc(o)}</span>${review&&(q.ans===i||p===i)?ic(q.ans===i?'check':'x'):''}</label>`).join('')}
       </fieldset>
       ${review?'':control('Clear my choice','clear','link clearChoice',p==null?'disabled':'')}</div>
       ${review?`<section class="feedback"><b>Correct answer · ${letters[q.ans]}. ${esc(q.o[q.ans])}</b><p>${esc(q.ex)}</p>${btn(ic('slide')+esc(D[q.lec].name)+' · Slide '+q.slide,'view:'+q.lec+':'+q.slide,'link')}</section>`:''}
       <hr><div class="split">${control('Previous','prev','outline',adjacent(-1)<0?'disabled':'')}${nav}</div>
     </section>
     <aside class="card mockAside"><h2>${review?'Review':'Quiz navigation'}</h2><p class="tiny">${answered(a)} answered · ${flagCount(a)} flagged</p>
       ${grid(review)}${control(review?'Back to results':'Finish attempt',review?'results':'check','outline wide')}
     </aside></div>`
  }
  function check(){
    const a=attempt, skipped=questions.length-answered(a);
    return `${bar()}<section class="card mockIntro"><h1>Summary of attempt</h1>
     <p>${answered(a)} answered · ${skipped} unanswered · ${flagCount(a)} flagged</p>${grid(false)}
     <p>Select a number to revisit a question. Submitting ends this attempt and reveals the answers.</p>
     <div class="row">${control('Return to attempt','resume')}${control('Submit all and finish','submit','primary')}</div></section>`
  }
  function results(){
    const a=attempt;
    const active=i=>!a.retired?.includes(i);
    const topics=[...new Set(questions.filter((q,i)=>active(i)).map(q=>q.subject))];
    const nCorrect=count(i=>active(i)&&correct(a,i)), nActive=count(active);
    return `${bar()}<div class="mockLayout"><section class="card mockBody">
     <div class="label">${a.expired?'Time expired':'Exam submitted'}</div><h1>${a.score} out of ${questions.length} · ${percent(a)}</h1>
     ${a.retired?'<p>Your score is from the previous version. Review covers the '+nActive+' unchanged questions. Replaced items are unavailable.</p>':''}
     <p>${answered(a)-nCorrect} incorrect · ${nActive-answered(a)} unanswered · ${flagCount(a)} flagged</p>
     <div class="row">${control('Review all','review:all','primary')}${nCorrect<nActive?control('Review missed','review:missed'):''}${flagCount(a)?control('Review flagged','review:flags'):''}</div>
     <hr><h2>By subject</h2>
     ${topics.map(t=>{
       const ids=questions.map((q,i)=>active(i)&&q.subject===t?i:-1).filter(i=>i>=0), n=ids.filter(i=>correct(a,i)).length;
       return '<div class="mockStat"><span>'+esc(t)+'</span><progress max="'+ids.length+'" value="'+n+'"></progress><b>'+n+' / '+ids.length+'</b></div>'
     }).join('')}</section><aside class="card mockAside"><h2>Answer key</h2><p class="tiny">Select a question to see its explanation and lecture slide.</p>${grid(true)}${others()}</aside></div>`
  }
  function draw(scroll=true){
    clearInterval(timer);
    main.className='wrap view-finals';
    document.title=name(paper)+' · Uro · Medfolio';
    main.innerHTML=mode==='intro'?intro():mode==='results'?results():mode==='check'?check():question(mode==='review');
    if(state.current?.end)timer=setInterval(tick,1000);
    if(scroll){window.scrollTo(0,0);main.focus({preventScroll:true})}
  }
  function submit(expired=false){
    if(!state.current)return;
    attempt=state.current;
    attempt.score=count(i=>correct(attempt,i));attempt.expired=expired;
    state.best=Math.max(state.best||0,attempt.score);state.tries=(state.tries||0)+1;
    state.last=attempt;delete state.current;
    saveState();mode='results';draw()
  }
  function overdue(){
    if(state.current?.end&&Date.now()>=state.current.end){submit(true);return true}
    return false
  }
  function pick(value){
    if(mode!=='take'||overdue())return;
    if(value==null)delete attempt.picks[position];else attempt.picks[position]=value;
    saveState();draw(false);
    main.querySelector('input[value="'+(value??0)+'"]')?.focus({preventScroll:true});
  }
  document.addEventListener('change',e=>{
    if(route==='finals'&&e.target.name==='mockOption')pick(+e.target.value)
  });
  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-mock]');if(!el)return;
    const [cmd,v]=el.dataset.mock.split(':');
    if(cmd==='open')return go('finals/'+(+v+1));
    if(route!=='finals'||overdue())return;
    if(cmd==='home')return go('study');
    if(cmd==='intro')return open(String(paper+1));
    if(cmd==='start'&&!state.current){
      state.current={sessionId:crypto.randomUUID(),picks:{},flags:{},pos:0,end:+v?Date.now()+60000*(+v):null};saveState()
    }
    if(cmd==='start'||cmd==='resume'){
      attempt=state.current;position=attempt.pos;mode='take';filter='all'
    }
    if(cmd==='clear')return pick(null);
    if(cmd==='flag'){
      if(attempt.flags[position])delete attempt.flags[position];else attempt.flags[position]=true;
      saveState();return draw(false)
    }
    if(cmd==='results'){attempt=state.last;mode='results'}
    if(cmd==='review'){mode='review';filter=v;position=questions.findIndex((_,i)=>matches(i))}
    if(cmd==='check')mode='check';
    if(cmd==='submit')return submit();
    if(cmd==='jump'){if(attempt.retired?.includes(+v))return;filter='all';position=+v;mode=mode==='results'||mode==='review'?'review':'take'}
    if(cmd==='next'||cmd==='prev')position=adjacent(cmd==='prev'?-1:1);
    if(mode==='take'){attempt.pos=position;saveState()}
    draw()
  });
  return {open,home};
})();
