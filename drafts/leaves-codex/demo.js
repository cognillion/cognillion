const $ = id => document.getElementById(id);
const panel = $('panel');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 600px)');
const samples = [
  ['soot','saddle','chair','niche','ersatz','banana','moon'],
  ['רכב','מרכבה','רכבל','הרכב','תרכובת','בננה','ירח']
];
let he=false, phone=narrow.matches, dark=matchMedia('(prefers-color-scheme: dark)').matches;
let goal=5, answers=[], gems=[], leaves=5, used=false, stopped=false, manualCalm=false;
let message='', cleanup;
const t=(en,heb)=>he?heb:en;
const words=()=>samples[Number(he)];
const over=()=>answers.length===goal||stopped;
const last=()=>!leaves&&!over();
const free=()=>[0,1,2,3,4].find(i=>!answers.includes(i));
function pressed(id,value){
  Array.from($(id).children).forEach((el,i)=>el.setAttribute('aria-pressed',i===value));
}
function render(action=''){
  clearTimeout(cleanup);
  const calm = reduced.matches||manualCalm;
  const state = {leaves,found:answers.length,goal,gem:gems,end:over(),used};
  document.documentElement.classList.toggle('dark',dark);
  panel.lang=t('en','he');
  panel.dir=t('ltr','rtl');
  panel.classList.toggle('phone',phone);
  panel.classList.toggle('low',leaves===1&&!over());
  panel.classList.toggle('calm',calm);
  $('theme').querySelector('span').textContent=dark?'Light':'Dark';
  $('theme').querySelector('path').setAttribute('d',dark?'M17 12a5 5 0 1 0-10 0a5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1':'M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z');
  $('language').textContent=t('עברית','English');
  $('language').lang=t('he','en');
  $('motion').checked=calm;
  $('motion').disabled=reduced.matches;
  pressed('goal',goal-3);
  pressed('size',Number(phone));
  $('label').textContent=t('Relatives of','קרובות משפחה של');
  $('word').textContent=t('nest','רכבת');
  $('found').textContent=answers.length?t('Found','מצאתם'):'';
  for(const index of answers){
    const b=document.createElement('b');
    b.textContent=words()[index];
    $('found').append(b);
  }
  const desc=t((leaves===1?'1 leaf left':leaves+' leaves left')+'. '+answers.length+' of '+goal+' found.',
    (leaves===1?'נותר עלה אחד':'נותרו '+leaves+' עלים')+'. נמצאו '+answers.length+' מתוך '+goal+'.');
  const art=$('art');
  art.setAttribute('aria-label',desc);
  art.className=(over()&&action?'finish ':'')+action;
  art.innerHTML=Branch.draw(state,phone,dark,calm?'':action);
  if(action&&!calm)cleanup=setTimeout(()=>{
    art.querySelectorAll('.fall,.cut,.cap').forEach(node=>node.remove());
    art.className='';
  },1300);
  $('trade').querySelector('span').textContent=t('Clue','רמז');
  $('trade').setAttribute('aria-label',t('A clue for one leaf','רמז תמורת עלה'));
  $('guess').textContent=t('Guess','ניחוש');
  $('input').placeholder=t('An English word','מילה בעברית');
  $('input').setAttribute('aria-label',$('input').placeholder);
  $('input').form.hidden=over()||last();
  $('choices').hidden=!last();
  if(last()){
    $('choices').replaceChildren();
    for(const i of [5,free(),6]){
      const btn=document.createElement('button');
      btn.textContent=words()[i];
      btn.onclick=()=>step(i<5?'right':'wrong',i);
      $('choices').append(btn);
    }
  }
  $('again').hidden=!over();
  $('replay').textContent=t('Start over','התחלה מחדש');
  for(const id of ['clue','gem','trade']) $(id).disabled=over()||last();
  for(const id of ['right','wrong']) $(id).disabled=over();
  $('feedback').textContent=over()?t('Round complete','הסיבוב הושלם'):last()?t('Last chance','הזדמנות אחרונה'):
    message==='trade'?t('One leaf for a clue','עלה תמורת רמז'):message==='miss'?t('A leaf becomes a clue','עלה הופך לרמז'):
    message==='growth'?t('A leaf grew back','עלה צמח מחדש'):message==='gem'?t('Hidden gem','תגלית נדירה'):
    message==='repeat'?t('Already found','כבר מצאתם'):message==='sample'?t('Try one of the example words','נסו אחת ממילות הדוגמה'):'';
  $('spoken').textContent=desc;
}
function step(type,index){
  if(over() || last()&&['clue','gem'].includes(type))return;
  let action;
  message='';
  if(type==='wrong'||type==='clue'){
    if(last()){stopped=true;used=true;action='settle';}
    else{
      leaves--;
      action=type==='clue'?'snip':'loss';
      message=type==='clue'?'trade':'miss';
      if(leaves===0&&used)stopped=true;
    }
  }else{
    const choice=last();
    if(choice)used=true;
    if(type==='gem')gems.push(answers.length);
    answers.push(index??(type==='gem'&&!answers.includes(4)?4:free()));
    action='hatch';
    if(choice||type==='gem'){
      if(leaves<5){leaves++;action='grow';message='growth';}
      else{action='gem';message='gem';}
    }
  }
  $('input').value='';
  render(action);
}
function jump(stage=0){
  const count=[0,Math.ceil(goal/2),goal-1,goal-1,goal][stage];
  answers=Array.from({length:count},(_,i)=>i);
  leaves=[5,3,1,0,2][stage];
  gems=stage===4?[count-1]:[];
  used=stopped=false;
  message='';
  $('input').value='';
  render();
}
$('input').form.onsubmit=e=>{
  e.preventDefault();
  const i=words().indexOf($('input').value.trim().toLowerCase());
  if(i===-1||answers.includes(i)){
    message=i<0?'sample':'repeat';
    render();
    $('input').select();
    return;
  }
  step(i>=5?'wrong':i===4?'gem':'right',i);
};
for(const name of ['right','wrong','clue','gem'])$(name).onclick=()=>step(name);
$('trade').onclick=()=>step('clue');
$('reset').onclick=$('replay').onclick=()=>jump();
$('theme').onclick=()=>{dark=!dark;render()};
$('language').onclick=()=>{he=!he;$('input').value='';render()};
$('motion').onchange=e=>{manualCalm=e.target.checked;render()};
reduced.onchange=()=>render();
narrow.onchange=e=>{phone=e.matches;render()};
document.querySelectorAll('nav button').forEach((btn,i)=>btn.onclick=()=>jump(i));
document.querySelectorAll('#goal button').forEach((btn,i)=>btn.onclick=()=>{goal=i+3;jump()});
document.querySelectorAll('#size button').forEach((btn,i)=>btn.onclick=()=>{phone=i===1;render()});
document.querySelectorAll('#trade svg,#clue svg').forEach(svg=>svg.innerHTML=Branch.scissors);
for(const device of ['computer','phone'])for(const theme of ['light','dark']){
  const figure=document.createElement('figure');
  if(theme==='dark')figure.className='night';
  const caption=document.createElement('figcaption');
  caption.textContent=(device==='phone'?'Phone · 45 px':'Computer · 90 px')+' · '+theme;
  figure.append(caption);
  for(const stage of ['start','halfway','last-leaf','finished']){
    const a=document.createElement('a'),img=document.createElement('img');
    a.href=img.src=device+'-'+theme+'-'+stage+'.svg';
    img.alt=device+', '+theme+', '+stage.replace('-',' ');
    a.append(img);
    figure.append(a);
  }
  $('gallery').append(figure);
}
render();
