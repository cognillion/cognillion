const $ = id => document.getElementById(id);
const phone=$('phone'), entry=$('answer'), paper=$('reading');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const t=(en,he)=>rtl?he:en;
let rtl=false, night=true, owls=false, h=380, shortHeight=380;
let mode, scene, page, chosen, known, active, lives, used, reply, second, example, previous, justFound;
const strings={
  book:'M12 6C9 3 5 3 2 4V19C6 18 9 18 12 21C15 18 18 18 22 19V4C19 3 15 3 12 6V21',
  replay:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  scissors:'M9 9L21 3M9 15l12 6M9 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 9l6 3M9 15l6-3',
  tree:'M12 2v4M4 15c0-8 8-3 8-9 0 6 8 1 8 9M1 16h6v5H1zM17 16h6v5h-6z',
  back:'M4 12H20M12 4L4 12L12 20'
};
const icon=key=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon '+key+'"><path d="'+strings[key]+'"/></svg>';
const leaf='<svg class="hintleaf" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M3 19Q0 3 22 2Q22 22 6 20L16 9 3 21Z"/></svg>';
const code=(action,label,style='')=>'<button type="button" class="'+style+'" data-do="'+action+'">'+label+'</button>';
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const word=i=>example.list[i][0];
const dir=()=>rtl?'rtl':'ltr';
const picked=()=>chosen<0?[example.word,-1,example.origin,example.path]:example.list[chosen];
const nextClue=()=>example.clues.find(([i])=>!known.includes(i)&&!active.includes(i));
function setSize(value){
  h=value;
  if(h!==690)shortHeight=h;
}
function preset(key,next=false){
  second=next;
  example=(second?nextSamples:examples)[+rtl];
  scene=key;
  mode=key==='review'?'review':key==='last'?'last':'play';
  page=key==='review'||key==='right'?'def':'clues';
  known=key==='start'||key==='wrong'?[]:key==='right'?[8]:[0,1,2,3,4,5,6,7];
  chosen=known.at(-1)??-1;
  active=key==='wrong'?[8]:['busy','last'].includes(key)?[8,9,10,11]:[];
  lives=key==='last'?0:key==='busy'?1:key==='wrong'||key==='right'?4:5;
  used=false;reply=key==='busy'||key==='wrong'?'miss':'';
  justFound=key==='right';
  previous=null;
  entry.value='';
  render(key==='right'?'light':key==='wrong'?'fall':'');
}
function setGroup(id,i){
  [...$(id).children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
}
function controls(){
  setGroup('heights',[380,443,690].indexOf(h));
  setGroup('lang',+rtl); setGroup('theme',+night); setGroup('day',+owls);
  for(const b of $('scenes').children)b.setAttribute('aria-pressed',String(b.dataset.scene===scene));
  $('caption').textContent='412 × '+h+' CSS px  ·  '+(h===690?'Keyboard closed':h===380?'Keyboard and autofill open':'Keyboard open');
  const right=example.list.findIndex((_,i)=>!known.includes(i));
  $('hint').textContent=mode==='play'&&right>=0?
    'Try “'+word(active[0]??nextClue()?.[0]??right)+'” or “'+example.miss+'”. Read closes the simulated keyboard. Tap the field to type again.':
    'These presets simulate the available screen area. Try a word on the tree or in the list.';
}
function header(){
  const quit=code('quit',t('Give up','לוותר'),'quit');
  const read=code('read',icon('book')+t('Read','קריאה'),'read');
  const dots='<span class="pips" role="img" aria-label="'+(second?t('Third round','סיבוב שלישי'):t('Second round','סיבוב שני'))+'"><i></i><i'+(second?' style="background:var(--ink)"':'')+'></i><i'+(second?' style="background:var(--hot);box-shadow:none"':'')+'></i></span>';
  const total='<span class="total">76 '+t('pts','נק׳')+'</span>';
  const count='<span class="count" aria-label="'+(lives===1?t('One leaf left','עלה אחרון'):lives+' '+t('leaves','עלים'))+'">'+lives+leaf+'</span>';
  const tree=code('path',icon('tree')+t('Tree','עץ'));
  if(page==='path')return (mode==='play'?quit:'')+code('back',icon('back')+t('Back','חזרה'),'back');
  if(mode==='review')return '<h2>'+t('Look back','מבט לאחור')+'</h2>'+tree+code('next',t('Next word','המילה הבאה'),'solid');
  if(h<690)return quit+'<b class="puzzle">'+example.word+'</b>'+count+read;
  return quit+dots+total+tree;
}
function canopy(){
  const expand=page==='path';
  const short=h<690&&!expand;
  const root='<div class="root"><b>'+example.root+'</b><span>“'+example.gloss+'”</span></div>';
  const backdrop='<svg class="land" viewBox="0 0 1000 725" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="'+LAND+'"/></svg>'+
    '<svg class="bands" viewBox="0 0 412 210" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 65Q82 36 192 66T430 57V230H-10ZM-10 122Q140 139 266 115T430 125V230H-10ZM-10 159Q100 140 214 170T430 153V230H-10Z"/></svg><div class="glow"></div>';
  if(short)return backdrop+root+(h===443?'<div class="chain">'+example.path.map(s=>'<span>'+s+'</span>').join('<i></i>')+'</div>':'')+
    '<svg class="flow small" viewBox="0 0 412 8" preserveAspectRatio="none" aria-hidden="true"><path class="lit" pathLength="1" d="M206 0C206 8 310 4 410 5M206 0C206 8 102 4 2 5"/></svg>';
  const twin=chosen>=0;
  const path=(label,steps,index)=>'<div class="path"><div class="steps">'+steps.map(s=>'<span>'+s+'</span>').join('')+'</div>'+code('pick'+index,label,'tip'+(index===chosen?' chosen':''))+'</div>';
  const link=(x,lit)=>'<path class="'+(lit?'lit':'')+'" pathLength="1" d="M206 42C206 62 '+x+' 45 '+x+' 70V164"/>';
  return backdrop+root+'<svg class="flow" viewBox="0 0 412 212" preserveAspectRatio="none" aria-hidden="true">'+
    (twin?link(rtl?309:103,false)+link(rtl?103:309,true):link(206,true))+'</svg><div class="paths">'+
    path(example.word,example.path,-1)+(twin?path(word(chosen),picked()[3],chosen):'')+'</div>';
}
function nav(){
  if(mode==='last'||page==='path')return '';
  const items=mode==='play'?[['clues',t('Clues','רמזים'),active.length],['def',t('Definition','פירוש')],['found',t('Found','מצאתם'),known.length]]:
    [['def',t('Definition','פירוש')],['found',t('All words','כל המילים')]];
  return items.map(([key,label,n])=>'<button aria-pressed="'+(page===key)+'" data-do="'+key+'">'+label+(n?' <b>'+n+'</b>':'')+'</button>').join('');
}
function status(){
  if(!reply)return '';
  const lines={
    miss:'<strong>× '+example.miss+'</strong> '+t('isn’t a relative.','אינה קרובת משפחה.')+' '+example.reason,
    duplicate:t('Already on your shelf. You keep the leaf.','כבר מצאתם את המילה. העלה נשאר.'),
    sample:t('This is a sample round. Try ','זהו סיבוב לדוגמה. נסו את ')+(nextClue()?word(nextClue()[0]):example.word)+'.',
    empty:t('Type a word to try it.','הקלידו מילה כדי לנסות.'),
    recovered:t('A leaf grew back.','עלה צמח מחדש.')
  };
  return '<p class="reply">'+lines[reply]+'</p>';
}
function content(effect){
  const [name,rank,copy]=picked();
  if(page==='path'){
    const groups=new Map();
    const ids=mode==='review'?example.list.map((_,i)=>i):known;
    for(const i of [-1,...ids]){
      const via=(i<0?example.path:example.list[i][3])[0]||example.root;
      if(!groups.has(via))groups.set(via,[]);
      groups.get(via).push(i);
    }
    return '<div class="title"><h3>'+t('Branches','ענפים')+'</h3>'+code('replay',icon('replay')+t('Replay','שוב'),'replay')+'</div>'+
      [...groups].map(([via,ids])=>'<div class="shelf via"><h3>'+via+'</h3><div>'+ids.map(i=>code('pick'+i,i<0?example.word:word(i),i===chosen?'current':'')).join('')+'</div></div>').join('');
  }
  if(mode==='last'){
    const answer=example.list.findIndex((_,i)=>!known.includes(i));
    return status()+'<h3 class="intro">'+t('Last chance','הזדמנות אחרונה')+'</h3><p>'+t('Which word is related? Get it right to grow a leaf.','איזו מילה קרובה? תשובה נכונה תצמיח עלה.')+'</p><div class="choices">'+
      code('fail',example.distractors[0])+code('win'+answer,word(answer))+code('fail',example.distractors[1])+'</div>'+
      (active.length?'<ul class="clues"><li>'+leaf+'<span>'+example.clues.find(c=>c[0]===active[0])[1]+'</span></li></ul>':'');
  }
  if(page==='found'){
    if(!known.length&&mode==='play')return '<p class="intro">'+t('Your finds will appear here, grouped by rarity.','המילים שמצאתם יופיעו כאן לפי מידת הנדירות.')+'</p>';
    const ids=mode==='review'?example.list.map((_,i)=>i):known;
    return (mode==='review'?'<p class="sub">'+t('Your finds are in bold.','המילים שמצאתם מודגשות.')+'</p>':'')+
      [3,2,1,0].map(rank=>{
        const group=ids.filter(i=>example.list[i][1]===rank);
        return group.length?'<div class="shelf"><h3>'+example.tiers[rank]+'</h3><div>'+group.map(i=>code('pick'+i,word(i),(i===chosen?'current ':'')+(known.includes(i)?'':'unseen'))).join('')+'</div></div>':'';
      }).join('');
  }
  if(page==='def'){
    const tag=rank===-1?t('Starting word','מילת הפתיחה'):rank===3?t('Hidden gem','פנינה נסתרת'):rtl?['מוכרת','לא שכיחה','נדירה'][rank]:example.tiers[rank];
    const gloss=chosen===7&&!second?'<p class="tagline">'+t('“under a lord’s command”','״דבר מגולגל, מחוז״')+'</p>':'';
    const check=justFound&&mode==='play'?'<span class="tick">✓</span>':'';
    return (reply==='recovered'?status():'')+'<div class="title"><h3>'+check+name+'</h3><span class="rarity '+(rank>=2?'high':'')+'">'+tag+'</span>'+
      code(h===690?'replay':'path',h===690?icon('replay')+t('Replay','שוב'):icon('tree')+t('Tree','עץ'),'replay')+
      '</div>'+gloss+'<p class="copy">'+copy+'</p>';
  }
  if(!active.length)return status()+'<p class="intro">'+t('Which English words share this root?','אילו מילים בעברית צמחו מאותו שורש?')+'</p><p class="sub">'+t('Try the old forms aloud. A wrong guess or a clue costs one leaf.','נסו לומר את הצורות בקול. ניחוש שגוי או רמז עולים עלה אחד.')+'</p>';
  return status()+'<ul class="clues '+(effect==='fall'?'fresh':'')+'">'+active.map(i=>'<li>'+leaf+'<span>'+example.clues.find(c=>c[0]===i)[1]+'</span></li>').join('')+'</ul>';
}
function animal(){
  const shape='<path fill="var(--leaf)" d="M0 0C-9-7-6-15 0-20C7-15 9-6 0 0"/><path d="M0 0V-13" stroke="#fffee4" stroke-width="1.2"/>';
  const leaves=seq(lives,i=>'<g transform="translate('+(155+22*i)+' 34) rotate('+(i%2?34:16)+')">'+shape+'</g>');
  const total=known.length;
  const owlsArt=()=>'<path d="M12 33Q98 39 259 31" fill="none" stroke="var(--stem)" stroke-width="4" stroke-linecap="round"/>'+leaves+
    seq(total,i=>'<g transform="translate('+(14+i*115/Math.max(6,total))+' '+(i%2?20:23)+')"><path d="M-7 9V-10L-3-7Q0-9 3-7L7-10V9Z" fill="#34737a"/><path d="M-5 5V-1Q-6-7 0-4Q6-7 5-1V5Z" fill="#ffefd0"/><circle cx="-2.7" cy="-1.5" r="1.5" fill="#132e33"/><circle cx="2.7" cy="-1.5" r="1.5" fill="#132e33"/><path d="M-2 1H2L0 4Z" fill="#b7812e"/></g>')+
    '<ellipse cx="'+(14+total*115/Math.max(6,total))+'" cy="25" rx="6" ry="9" fill="#f5ecda" stroke="var(--stem)"/><path d="M2 28Q69 34 142 28C137 50 12 50 2 28" fill="#a97141"/><path d="M8 32Q65 42 136 31M35 33L75 41L116 32" fill="none" stroke="#e6bd86" stroke-width="2.5"/>';
  const radishArt=()=>'<path d="M6 41H265" stroke="var(--stem)" stroke-width="2" stroke-linecap="round"/>'+
    '<g transform="translate(67 '+(32-3*Math.min(total,5))+')">'+seq(lives,i=>'<g transform="rotate('+[0,-33,33,-64,64][i]+') scale(.79)">'+shape+'</g>')+
    '<path d="M0-1C-26-3-19 17-5 23L2 29L0 23C19 19 26-3 0-1" fill="#d8908f"/><path d="M-14 14Q0 11 14 14Q11 20 0 24L2 29L-7 22Z" fill="#ffe2bd"/><circle cx="-6" cy="8" r="2.1"/><circle cx="6" cy="8" r="2.1"/><path d="M-3 10Q0 13 3 10" fill="none" stroke="#3d2826" stroke-width="1.5"/></g>'+
    seq(Math.max(0,total-5),i=>'<g transform="translate('+(99+i*18)+' 33)"><circle r="7" fill="#d8908f"/><circle cx="-2" r="1"/><circle cx="2" r="1"/></g>');
  return '<span>'+t(lives===1?'1 leaf left':lives+' leaves left',lives===1?'עלה אחרון':'נותרו '+lives+' עלים')+'</span><svg aria-hidden="true" viewBox="0 0 270 46">'+(owls?owlsArt():radishArt())+'</svg>';
}
function render(effect='',offset=0){
  controls();
  phone.dir=dir();phone.lang=t('en','he');
  phone.style.setProperty('--h',h+'px');
  phone.className=[night?'dark':'',h<690?'short':'',h===380?'tiny':'',mode,lives===1?'low':'',$('calm').checked?'calm':'',page==='path'?'inspect':''].join(' ');
  $('top').innerHTML=header();
  $('canopy').className=effect==='light'?'trip':'';
  $('canopy').innerHTML=canopy();
  $('tabs').innerHTML=nav();
  $('tabs').hidden=!$('tabs').children.length;
  $('tabs').setAttribute('aria-label',t('Round','סיבוב'));
  paper.innerHTML=content(effect);
  paper.scrollTop=offset;
  $('dock').hidden=mode!=='play'||page==='path';
  $('carrier').hidden=$('dock').hidden||h<690;
  $('carrier').innerHTML=$('carrier').hidden?'':animal();
  $('trade').innerHTML=icon('scissors')+t('Clue','רמז');
  $('trade').disabled=!nextClue();
  $('trade').setAttribute('aria-label',t('Clue for one leaf','רמז תמורת עלה'));
  $('guess').textContent=t('Guess','ניחוש');
  entry.placeholder=t('An English word','מילה בעברית');
  entry.setAttribute('aria-label',entry.placeholder);
  $('spoken').textContent=paper.innerText.slice(0,170)+' '+t('Leaves left ','עלים שנותרו ')+lives;
}
function inspect(){
  previous={page,h,offset:paper.scrollTop};
  page='path';setSize(690);entry.blur();render('light');
}
function review(){
  entry.blur();mode='review';scene='review';page='def';reply='';setSize(690);
  render();
}
function choose(i,play=true){
  chosen=i;page='def';reply='';scene='';justFound=false;render(play?'light':'');
}
function hit(i,rescue=false){
  if(known.includes(i)){reply='duplicate';page='clues';render();return;}
  known.push(i);
  justFound=true;
  active=active.filter(k=>k!==i);
  const grow=rescue||example.list[i][1]===3&&lives<5;
  if(grow)lives++;
  mode='play';page='def';reply=grow?'recovered':'';chosen=i;
  if(known.length===example.list.length){review();return;}
  render('light');
}
function lose(buy){
  const clue=nextClue();
  if(buy&&!clue)return;
  if(clue)active.unshift(clue[0]);
  justFound=false;lives--;reply=buy?'':'miss';page='clues';
  if(!lives){
    if(used){review();return;}
    mode='last';entry.blur();setSize(690);
  }
  render('fall');
}
$('dock').onsubmit=e=>{
  e.preventDefault();
  if(mode!=='play'||page==='path')return;
  const typed=entry.value.trim().toLowerCase();
  const i=example.list.findIndex(row=>row[0]===typed);
  entry.value='';scene='';
  if(i>=0)hit(i);
  else if(typed===example.miss)lose(false);
  else{reply=typed?'sample':'empty';page='clues';render();}
  if(mode==='play')entry.focus({preventScroll:true});
};
function openField(){
  if(h!==690||mode!=='play'||page==='path')return;
  setSize(shortHeight);render('',paper.scrollTop);
}
entry.addEventListener('focus',openField);
entry.addEventListener('click',openField);
$('trade').onclick=()=>{scene='';lose(true);if(mode==='play'&&h<690)entry.focus({preventScroll:true});};
phone.addEventListener('pointerdown',e=>{
  if(h<690&&document.activeElement===entry&&e.target.closest('button'))e.preventDefault();
});
phone.addEventListener('click',e=>{
  const k=e.target.closest('[data-do]')?.dataset.do;
  if(!k)return;
  if(k==='quit'||k==='fail'){review();return;}
  if(k==='next'){setSize(690);preset('start',!second);return;}
  if(k==='read'){entry.blur();setSize(690);render('',paper.scrollTop);return;}
  if(k==='path'){inspect();return;}
  if(k==='back'){
    page=previous.page;setSize(previous.h);render('',previous.offset);
    if(h<690&&mode==='play')entry.focus({preventScroll:true});
    return;
  }
  if(k==='replay'){render('light',paper.scrollTop);return;}
  if(k.startsWith('pick')){choose(Number(k.slice(4)));return;}
  if(k.startsWith('win')){used=true;hit(Number(k.slice(3)),true);return;}
  if(reply==='recovered')reply='';
  page=k;render();
});
$('heights').onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn)return;
  if(page==='path')page=previous.page;
  setSize(+btn.dataset.h);render('',paper.scrollTop);
};
$('scenes').onclick=e=>{
  if(!e.target.dataset.scene)return;
  preset(e.target.dataset.scene);
};
for(const id of ['lang','theme','day']){
  [...$(id).children].forEach((b,i)=>b.onclick=()=>{
    if(id==='lang'){rtl=!!i;example=(second?nextSamples:examples)[i];entry.value='';}
    if(id==='theme')night=!!i;
    if(id==='day'){owls=!!i;if(h<690&&mode==='play')setSize(690);}
    render('',paper.scrollTop);
  });
}
function motion(){
  $('calm').disabled=reduced.matches;$('calm').checked=reduced.matches;
  phone.classList.toggle('calm',reduced.matches);
}
reduced.onchange=motion;
$('calm').onchange=()=>phone.classList.toggle('calm',$('calm').checked);
motion();
preset('busy');
