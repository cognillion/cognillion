(()=>{
'use strict';
const $=id=>document.getElementById(id), stage=$('garden'), modal=$('modal');
const params=new URLSearchParams(location.search);
const tr=(en,he)=>lang==='he'?he:en;
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ink=s=>escapeHtml(s).replace(/\*([^*]+)\*/g,'<b>$1</b>');
const button=(action,title,cls='card',value='')=>`<button class="${cls}" data-act="${action}" data-value="${escapeHtml(value)}">${title}</button>`;
const icon=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true">${p}</svg>`;
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\p{M}\p{P}\s]/gu,'');
const same=(a,b)=>clean(a)===clean(b);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const today=new Date(),dayKey=[today.getFullYear(),today.getMonth()+1,today.getDate()].join('-');
const saveKey='cognillion:woodcut:01:'+dayKey;
let lang=params.get('lang')==='he'?'he':'en',mode=['easy','normal','advanced'].includes(params.get('mode'))?params.get('mode'):'normal',night=params.has('dark'),sound=false;
let historyDay={en:{},he:{}};
try{historyDay=JSON.parse(localStorage.getItem(saveKey))||historyDay}catch{}
let idx,word,a,b,n,phase,attempts,miss,helped,hint,first,seen,digs,previous,busy=false,letter=0,early='',timer=0,context;
const isDeep=()=>phase==='deep'||phase==='depth';
const solved=()=>['win','deep','depth','remembered','friendAnswer'].includes(phase);
const shown=()=>mode==='easy'&&phase!=='memory'&&phase!=='friend';
const choose=v=>typeof v==='object'&&!Array.isArray(v)?v[shown()?'shown':'hidden']:v;
const known=()=>phase==='friend'||phase==='memory'?false:solved()||shown();
const query=()=>isDeep()?word.deep:word.steps[n];
const storage=()=>historyDay[lang][a];
function storeDay(){if(params.has("test"))return;try{localStorage.setItem(saveKey,JSON.stringify(historyDay))}catch{}}
function ping(kind){
 if(!sound||!window.AudioContext)return;
 context??=new AudioContext();context.resume();
 const t=context.currentTime,seconds=kind==='pull'?.63:kind==='no'?.13:.22;
 const g=context.createGain();g.connect(context.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.085,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+seconds);
 if(kind==='pull'){
  const buf=context.createBuffer(1,Math.floor(context.sampleRate*seconds),context.sampleRate);
  const data=buf.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(.7+.3*Math.cos(i*.002));
  const src=context.createBufferSource();src.buffer=buf;const flt=context.createBiquadFilter();flt.frequency.value=1750;src.connect(flt);flt.connect(g);src.start()
 }else{
  const tone=context.createOscillator();tone.frequency.setValueAtTime(kind==='no'?210:530,t);tone.frequency.exponentialRampToValueAtTime(kind==='no'?130:790,t+seconds*.55);tone.connect(g);tone.start();tone.stop(t+seconds);
 }
}
function header(){
 document.documentElement.lang=lang;document.documentElement.dir=tr('ltr','rtl');
 $('language').textContent=tr('עברית','English');
 $('audio').innerHTML=icon('<path d="M3 9h4l5-4v14l-5-4H3Z"/>'+(sound?'<path d="M16 9q3 3 0 6m3-9q6 6 0 12"/>':'<path d="M16 9l6 6m0-6-6 6"/>'));
 $('audio').ariaLabel=sound?tr('Mute','להשתיק'):tr('Turn sound on','להפעיל צליל');
 $('options').innerHTML=icon('<path d="M3 6h4m5 0h9M3 17h10m5 0h3"/><circle cx="9.5" cy="6" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>');
 $('options').ariaLabel=tr('Game settings','הגדרות משחק');$('logo').ariaLabel=tr('Cognillion · Today’s pairs','קוגניליון · הזוגות של היום')
}
function start(index,how='ask'){
 cancel();if(modal.open)modal.close();idx=index;a=DAYS[lang][idx];word=PAIRS[lang][a];b=word.b.parts.join('');
 phase=how;n=how==='ask'?0:2;digs=0;early='';first=[];seen=[];
 if(how==='win'){first=storage()?.first?.slice()||[];seen=storage()?.seen?.slice()||[]}
 resetStep();render()
}
function resetStep(){attempts=[];miss='';helped=false;hint='';letter=0}
function cancel(){clearTimeout(timer);busy=false;stage.classList.remove('pulling');stage.inert=false}
function fitPanel(){
 const panel=$('round');
 stage.style.removeProperty('height');
 stage.classList.toggle('result',solved());
 stage.classList.remove('compact');
 const room=()=>panel.scrollHeight-panel.clientHeight;
 if(room()>2){
  stage.classList.add('compact');
  if(room()>1){
   const mobile=getComputedStyle(panel).display==='flex';
   stage.style.height=Math.ceil(stage.clientHeight+(room()+14)/(mobile?.44:.46))+'px';
  }
 }
}
function animateDiscovery(){
 if(reduced.matches)return;
 const streams=document.querySelectorAll('.stream');
 streams.forEach(p=>p.animate([{strokeDashoffset:-1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.78},{strokeDashoffset:0,opacity:0}],{duration:920,easing:'ease-out'}));
}
function dayPlate(){
 const count=DAYS[lang].length;
 return '<div class="miniature" aria-hidden="true">'+Plate.sky(440,176,3,2,lang==='he')+DAYS[lang].map((name,i)=>{
 const complete=historyDay[lang][name];
 return '<div class="mini" style="left:'+((i+.5)/count*100)+'%">'+Plate.bloom(i,!complete)+'<span>'+(complete?name:'?')+'</span></div>'
 }).join('')+'</div>'
}

function layout(){
 const w=stage.clientWidth,h=stage.clientHeight,base=$('earth').offsetTop,small=getComputedStyle($('round')).display==='flex',cx=w/2,rtl=lang==='he';
 const level=phase==='memory'||phase==='friend'?0:solved()?3:n+(phase==='found'?1:0);
 const dx=w*(small?.245:.239),rw=small?Math.min(w*.29,h*(stage.classList.contains("compact")?.124:.142)):Math.min(w*.152,h*.258),rh=rw*(small?1.12:1.08),cy=small?base+h*.055:base+(h-base)*.29;
 const y=base*.506+12,fh=Math.min(base*.495,w*(small?.265:.182)),fw=Math.min(w*(small?.452:.335),fh*1.93);
 let scheme=night||isDeep()?4:rtl?[5,2,3,1][level]:idx?[1,2,3,4][level]:[0,1,2,3][level];
 stage.classList.toggle('night',scheme===3||scheme===4);stage.style.setProperty('--aura',.15+.065*level);
 const scene=[scheme,w,h,lang,idx,level].join('/');
 if($('sky').dataset.scene!==scene){$('sky').innerHTML=Plate.sky(w,base,scheme,level,rtl);$('sky').dataset.scene=scene}
 let plants=Plate.ground(w,h,cx,cy,rw,rh,dx,base,level),signs='';
 for(let i=0;i<2;i++){
  let side=(i?1:-1)*(rtl?-1:1),x=cx+side*dx,Y=y+(i?1:-1)*base*.043,question=i===1&&!known();
  let width=question?fw*.743:fw,height=question?fh*.88:fh;
  let text=question?'?':i?b:a;
  let letters=solved()&&!rtl?word[i?'b':'a'].parts.map((s,j)=>j===1?'<em>'+s+'</em>':s).join(''):text;
  let fs=Math.min(height*.48,width/(Math.max(text.length,3)*(rtl?.57:.456))* .71);
  plants+=Plate.group(x,Y,1,Plate.stem(side,base-Y,Math.min((base-Y)/142,w/584,1.1),i<level));
  signs+=`<button class="head ${question?'mystery':''}" ${!solved()?'disabled':'data-act="article"'} data-value="${text}" style="width:${width}px;height:${height}px;left:${x}px;top:${Y}px;--tilt:${side*3}deg;--fs:${fs}px">${Plate.bloom(i,question)}<span>${letters}</span></button>`
 }
 $('flora').innerHTML=Plate.svg(w,h,plants);
 if(isDeep()){
   const fw3=Math.min(w*.235,base*.49);
   const typedName=phase==='depth'?word.deep.right:'?';
   const thirdY=base*.63;
   $('flora').firstChild.insertAdjacentHTML('beforeend','<path d="M'+cx+' '+(cy+8)+'V'+thirdY+'" fill="none" stroke="#edab57" stroke-width="7" stroke-dasharray="5 6"/>');
   signs+='<button class="head third" '+(phase==='depth'?'data-act="article"':'disabled')+' data-value="'+typedName+'" style="width:'+fw3+'px;height:'+(fw3*.7)+'px;left:50%;top:'+thirdY+'px;--tilt:0deg;--fs:'+(fw3*.27)+'px">'+Plate.bloom(true,false)+'<span>'+typedName+'</span></button>';
 }
 const stamp=[w,h,base,lang,a,known(),solved(),isDeep()?phase:''].join('/');
 if($('signs').dataset.stamp!==stamp){$('signs').innerHTML=signs;$('signs').dataset.stamp=stamp}
 const root=$('root');root.style.cssText=`left:${cx}px;top:${cy+rh*.367}px;width:${rw*.81}px;--key-offset:${Math.ceil(rh*.70)}px;--rs:${rw*(rtl?.217:idx?.237:.298)}px`;
 let key=word.steps[1].key;
 if(rtl)key=idx?['מוסתר','']:['תמצית היין',''];
 if(solved())key=rtl?(idx?['جِنّ','ג׳ין']:['כחל','كحل']):(idx?['gramma','graphium']:['feu','few']);
 if(idx&&solved())key=rtl?['جِنّ','ג׳ין']:['graph','graf'];
 if(phase==='depth')key=rtl?['לכסות','להגן']:['to scratch',''];
 const link=level>=2?`<span class="key">${key.join(solved()?' → ':' · ').replace(/ (·|→) $/,'')}</span>`:'';
 root.innerHTML=level?button('article','<small>'+(rtl?(idx?'בערבית':'שורש שמי'):(idx?'Greek':'Latin'))+'</small>'+(rtl?word.root:word.root.replace('\n',' ')),'',a)+link:`<div class="mark">${icon('<path d="M12 21V7m0 7Q1 14 2 4q10-1 10 10Zm0-5q0-7 10-7 0 9-10 7"/>')}${tr('Shared root','שורש משותף')}</div>`;
 $('hand').style.left=cx-dx+'px';$('hand').style.top=base*.907+'px';
 $('beds').innerHTML=seen.length&&!solved()&&phase!=='friend'&&phase!=='memory'?button('weeds',tr('Other roots','שורשים אחרים')+' · '+seen.length,''):''
}
const copy={
 focus:[
  ['What was a focus in a Roman home?', 'It was where the household gathered.'],
  ['What did the hearth give its name to?', 'The French called it *feu*. You had to keep it alive overnight.'],
  ['Which word hides the French fire?', 'An evening bell told you to make the fire safe for the night. Look at the endings.']
 ],
 grammar:[
  ['What did Greek children learn first?', 'They went to school for their *grammata*.'],
  ['What was a Roman graphium?', 'It made marks in wax. Caesar once used his to fight back.'],
  ['Where did the Roman pen leave its mark?', 'Think of the jokes and love notes scratched into the walls of Pompeii.']
 ],
 מכחול:[
  ['מה איפרו במכחול לפני שהגיע לציירים?', 'מרחו בו אבקה כהה סביב משהו שנפתח ונסגר.'],
  ['מה נשאר אחרי הזיקוק?', 'האלכימאים נתנו את שם אבקת העיניים גם לחומר טהור ומרוכז.'],
  ['איזו מילה עברה מהעיניים לבר?', 'מזקקים אותו מיין. הוא נמצא גם בערק וגם בקוקטייל.']
 ],
 'מג׳נון':[
  ['מה עושה הלילה?', 'לפי הסבר ערבי מסורתי, אותה פעולה מסתתרת גם במילה מג׳נון.'],
  ['מי כבר כאן אבל עדיין נסתר?', 'בערבית שמו קשור למקום שמסתיר אותו עד הלידה.'],
  ['מי מסתתר במג׳נון?', 'בסיפורים הוא יוצא ממנורה, ולפעמים נכנס באדם.']
 ]};
function prompt(){
 if(phase==='deep')return [tr('An older root','שורש קדום יותר'),query().ask];
 if(phase==='memory')return [tr('Do you remember?','זוכרים?'),word.quiz.ask];
 let [title,clue]=copy[a][n];
 if(n===2&&shown()){
  title=word.lead.shown;clue=choose(query().ask);
  if(a==='focus')clue='The bell rang. How could you make the fire safe and keep an ember for morning?';
  if(a==='מכחול')clue='מאיזה משקה מוכר זיקקו את התמצית?';
 }
 if(n===2&&!shown()&&a==='focus'&&mode==='advanced')clue+=' You can break one by getting home late.';
 if(n===1&&mode==='advanced'&&a==='מכחול')clue+=' בעוגות מוסיפים כזאת של וניל.';
 if(n===0&&shown())clue=word.lead.shown;
 return [title,clue]
}
function top(label){
 const p=tr('Pair','זוג')+' <bdi dir="ltr">'+(idx+1)+' / 2</bdi>';
 return '<div class="progress">'+(label||p+'<span>'+[0,1,2].map(i=>'<i class="'+(i>n?'later':'')+'"></i>').join('')+'</span>'+tr(['Origin','Clue','Hidden word'][n],['מקור','רמז','המילה הנסתרת'][n]))+'</div>'
}
const typed=()=>!helped&&(mode==='advanced'||phase==='memory');
const form=(act,placeholder,value='')=>`<form data-form="${act}"><input required maxlength="50" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${placeholder}" placeholder="${placeholder}" value="${escapeHtml(value)}"><button class="submit">${tr('Guess','לנחש')}</button></form>`;
function setPanel(words,controls,cls=''){
 $('story').innerHTML=words;$('controls').className=cls;$('controls').innerHTML=controls;fitPanel();layout();
 for(const e of [$('story'),$('controls')])if(!reduced.matches)e.animate([{opacity:.36,translate:'0 5px'},{opacity:1,translate:'0'}],{duration:240});
}
function ask(){
 const step=query(),[title,clue]=prompt(),type=typed();
 const label=isDeep()?tr('Dig deeper','לעומק'):phase==='memory'?tr('A month later','כעבור חודש'):n===2&&shown()?tr('The connection','הקשר'):'';
 const list=choose(step.choices),content=miss||hint||clue;
 let s=top(label)+'<h1>'+ink(title)+'</h1><p class="'+(miss?'note':'clue')+'">'+ink(content)+'</p>';
 let controls=type?form('answer',tr('Your answer','התשובה שלך'),n===2&&early&&!miss?early:'')+
 button('help',phase==='memory'?tr('I forgot','שכחתי'):tr('Give me choices','תנו לי אפשרויות'),'link'):
 list.map(x=>attempts.includes(x)?button('weed',x+'<small>'+ink(BOOK[lang].weeds[x]?.[0]||tr('Other root','שורש אחר'))+'</small>','card miss',x):button('answer',x,'card',x)).join('');
 if(isDeep()||phase==='memory')controls+=button('return',tr('Back to the pair','בחזרה לזוג'),'link');
 setPanel(s,controls,type?'':'choices');
 if(type&&matchMedia('(pointer:fine)').matches){const input=$('controls').querySelector('input');input.focus({preventScroll:true});input.select()}
}
function result(){
 let step=query(),title=step.head,text=step.found;
 if(phase==='found'&&a==='focus'&&n===0)text='The Latin *focus* was the hearth. Gather sunlight through a lens and you can start a fire at its *focus*.';
 if(phase==='found'&&a==='focus'&&n===1)text='People named the fire after the place it burned. Latin *focus* became French *feu*.';
 if(phase==='found'&&a==='מכחול'&&n===0)text='בלשון חכמים מרחו במכחול אבקת איפור סביב העין. הציירים קיבלו אותו הרבה אחר כך, יד שנייה.';
 if(phase==='found'&&a==='מג׳נון'&&n===1)text='בערבית ג׳נין הוא עובר, מי שמוסתר בבטן אמו. חפשו יצור שאי אפשר לראות גם אחרי שהוא יוצא ממחבואו.';
 if(phase==='win'){
  if(a==='focus'){title='One fire, two words.';text='A *focus* is where light can start a fire. A *curfew* told you to cover one. Old French *cuevre-feu* meant “cover the fire.”'}
  if(a==='מכחול'){title='מהעיניים אל הבר.';text='ב*מכחול* מרחו כוחל. בערבית, אל־כֻּחְל. באירופה עבר השם מאבקה דקה לתמצית, ולבסוף לתמצית היין, *אלכוהול*.'}
  if(a==='grammar'){title='Letters on a wall.';text='*Grammar* was the art of letters. *Graffiti* were little scratches. Both probably trace back to Greek *graphein*, to write.'}
  if(a==='מג׳נון'){title='השד שבמג׳נון.';text='*מג׳נון* היה מי שנכנס בו *ג׳ין*. לפי הסבר מסורתי, גם שמו של השד קשור למה שנסתר מהעין.'}
 }
 if(phase==='depth'&&lang==='en'){title='Crab and carve.';text='A word for scratching may have given us *crab* and *carve*. In Greek it took on a new meaning, writing.'}
 if(phase==='depth'&&lang==='he'){title='גן הוא מקום מוגן.';text='*גן* ו*מגן* קשורים להגנה ולכיסוי. בערבית יש שורש מקביל שפירושו להסתיר. לפי אחד ההסברים, מכאן גם *ג׳ין*.'}
 if(phase==='remembered'){title=tr('Together again.','שוב ביחד.');text=word.gift.text}
 if(phase==='friendAnswer'){title=word.quiz.head;text=word.quiz.text}
 let article=phase==='found'?a:phase==='depth'?word.deep.right:phase==='remembered'?word.gift.word:b;
 let html=top(phase==='found'?tr('Clue','רמז')+' '+(n+1)+' / 2':phase==='depth'?tr('Older root found','נמצא שורש קדום'):a+'  ·  '+b)+'<h1>'+ink(title)+'</h1><p>'+ink(text)+'</p>';
 if(BOOK[lang][article]&&phase!=='friendAnswer')html+=button('article',tr('Read more','לקרוא עוד'),'link',article);
 if(phase==='found')return setPanel(html,button('next',n===1&&!shown()?tr('Find the hidden word','למצוא את המילה הנסתרת'):tr('Keep digging','להמשיך לחפור'),'card go'));
 let over=DAYS[lang].every(x=>historyDay[lang][x]);
 let controls=button(over?'day':'nextPair',over?tr('Today’s garden','הגן של היום'):tr('Next pair','לזוג הבא'),'card go');
 if(word.deep&&!storage()?.deep&&phase==='win')controls+=button('dig',tr('Dig deeper','לחפור עמוק יותר'),'card alt');
 controls+='<div class="actions">'+button(mode==='advanced'?'familyGuess':'tree',mode==='advanced'?tr('One more word','עוד מילה'):tr('Family tree','עץ משפחה'),'card alt')+button('friend',tr('Ask a friend','לשאול חבר'),'card alt')+'</div>';
 setPanel(html,controls)
}
function render(){
 header();
 if(['ask','deep','memory'].includes(phase))ask();
 else if(phase==='friend')setPanel(top(tr('Pass the phone','שאלה לחברים'))+'<h1>'+ink(word.quiz.ask)+'</h1>',button('reveal',tr('Show the answer','להראות את התשובה'),'card go')+button('return',tr('Back','חזרה'),'link'));
 else result()
}
function correct(x,list){return list.some(y=>same(x,y))}
function near(x,y){
 const a=clean(x),b=clean(y);if(b.length<5||Math.abs(a.length-b.length)>1)return false;
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)
}
function answer(value){
 if(busy||!clean(value))return;
 const q=query(),right=choose(q.right),list=[right,...(shown()&&n===2&&!isDeep()?[]:q.also||[])];
 let hit=correct(value,list),bad=Object.keys(q.no).find(x=>same(x,value));
 if(typed()&&!bad&&!hit){
  if(n<2&&same(value,b)){
   early=b;miss=tr('Keep that guess for the last step. For now, try the old meaning.','נשמור את הניחוש לסוף. קודם נחפש את המשמעות הישנה.');return ask()
  }
  const kin=word.kin.find(k=>same(value,k.word));
  if(kin){miss=tr('A real relative! ','מילה מהמשפחה! ')+(kin.word==='fuel'?'Fuel feeds a fire. Which word was once an evening signal?':kin.text);return ask()}
  const close=q.soft?.find(([xs])=>correct(value,xs));if(close){miss=close[1];return ask()}
  hit=list.some(x=>near(value,x));
 }
 if(!hit){
  if(!attempts.includes(value))attempts.push(value);
  if(bad&&!seen.includes(bad))seen.push(bad);
  miss=(bad&&q.no[bad])||tr('Try another word. ','אפשר לנסות שוב. ')+prompt()[1];
  if(bad==='alarm')miss='*Alarm* began as a call to arms. This bell sent people home instead.';
  if(bad==='ערק')miss='שמו של *ערק* קשור כנראה לזיעה, כמו טיפות הזיקוק. מה יש בערק וגם בקוקטייל?';
  ping('no');ask();return
 }
 if(phase==='deep'){phase='depth';if(storage())storage().deep=true;storeDay();ping('yes');return render()}
 if(phase==='memory'){phase='remembered';ping('yes');return render()}
 first[n]=!attempts.length&&!helped;
 if(n<2){phase='found';ping('yes');render();animateDiscovery();return}
 historyDay[lang][a]={first,seen,deep:storage()?.deep||false};storeDay();
 busy=true;stage.inert=true;stage.classList.add('pulling');ping('pull');
 timer=setTimeout(()=>{cancel();phase='win';ping('yes');render();animateDiscovery()},reduced.matches?0:1570)
}
function popup(title,content,back){
 previous=back;
 modal.innerHTML='<div class="bar"><h2 id="heading">'+escapeHtml(title)+'</h2>'+button('close','×','close')+'</div>'+content;
 modal.querySelector('.close').ariaLabel=tr('Close','סגירה');
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('.close').focus({preventScroll:true})
}
function article(name,back){
 let entry=BOOK[lang][name];if(!entry)return;
 let paragraphs=entry.text.slice(),trail=entry.path.map(row=>row.slice());
 if(name==='focus'){
  trail[1][2]='a point on a curve';
  paragraphs=['On feast days, the Roman hearth could wear a garland. It belonged to the gods of the household.','In 1604 the Latin word for hearth appeared in geometry. The image may have been a burning point, where sunlight comes together.'];
  if(solved())paragraphs.push('Latin also had ignis, the fire in ignite. French went the other way. The hearth itself gave French its word for fire, feu.')
 }
 if(name==='מכחול'&&!solved())paragraphs=paragraphs.slice(0,1);
 if(name==='גן'||name==='ג׳ין'||name==='מג׳נון')paragraphs.unshift('הקשר בין ג׳ין לשורש שמשמעותו להסתיר הוא הסבר מסורתי. יש גם הצעות אחרות למקור המילה.');
 if(name==='graffiti'||name==='crab')paragraphs.unshift('This is one proposed history. Some of the links are uncertain.');
 let body=trail.map(row=>'<div class="path"><small>'+row[0]+'</small><br><b>'+row[1]+'</b> '+row[2]+'</div>').join('')+paragraphs.map(s=>'<p>'+ink(s)+'</p>').join('');
 if(entry.quote)body+='<blockquote>'+ink(entry.quote[0])+'<br><small>'+ink(entry.quote[1])+'</small></blockquote>';
 if(back)body+=button(back,tr('Back','חזרה'),'link');
 popup(name,body,back)
}
function weed(x,back){
 const [meaning,from,text]=BOOK[lang].weeds[x]||['','',query().no[x]];
 popup(x,'<h3>'+from+' '+meaning+'</h3><p>'+ink(text)+'</p>'+button(back||'close',back?tr('Back','חזרה'):tr('Keep digging','להמשיך לחפור'),'link'))
}
function weeds(){
 let names=solved()?Array.from(new Set([...seen,...word.steps.flatMap(x=>Object.keys(x.no))])):seen;
 popup(tr('Other roots','שורשים אחרים'),names.map(x=>button('weed',x+'<small>'+ink(BOOK[lang].weeds[x]?.[0]||'')+'</small>','option',x)).join('')+(solved()?button('tree',tr('Family tree','עץ משפחה'),'link'):''),'tree')
}
function settings(){
 const modes=['normal','easy','advanced'],names=tr(['Hidden word','Both words','Type answers'],['מילה נסתרת','שתי מילים','כתיבה חופשית']);
 popup(tr('How to play','איך משחקים'),'<p>'+tr('Follow two clues to uncover a word that shares the same root. Wrong guesses grow their own roots. Try as often as you like.','שני רמזים מובילים למילה שחולקת שורש עם המילה הגלויה. גם לתשובות האחרות יש שורשים משלהן. אפשר לנסות שוב.')+'</p>'+
 modes.map((m,i)=>button('mode',(mode===m?'✓ ':'')+names[i],'option'+(mode===m?' on':''),m)).join('')+
 button('night',night?tr('Daylight','אור יום'):tr('Moonlight','אור ירח'),'option')+
 button('restart',tr('Replay this pair','לשחק שוב בזוג הזה'),'option')+
 button('day',tr('Today’s garden','הגן של היום'),'option'))
}
function familyGuess(value){
 const match=[...word.kin,word.gift].find(k=>correct(value,[k.word,...(k.also||[])]));
 if(match)return article(match.word,'tree');
 if(same(a,value)||same(b,value))return article(same(a,value)?a:b,'tree');
 const other=Object.keys(BOOK[lang].weeds).find(y=>same(value,y));
 if(other)return weed(other,'tree');
 const out=$('guessNote');
 out.textContent=tr('That word isn’t in this small collection yet.','המילה הזאת עדיין לא באוסף הקטן הזה.');
}
function familyQuiz(){
 popup(tr('One more relative','עוד מילה מהמשפחה'),'<p>'+tr('What else grew from ','איזו מילה נוספת צמחה מן השורש ')+ink('*'+word.root.replace('\n',' ')+'*')+'?</p>'+
 form('extra',tr('Your word','המילה שלך'))+'<p id="guessNote" aria-live="polite"></p>'+
 button('quizkin',tr('Give me a clue','אפשר רמז'),'option')+button('tree',tr('Show the tree','לראות את העץ'),'option'));
}

function tree(){
 const row=(text,what)=>button('entry',text+'<small>'+ink(what)+'</small>','',text);
 const extra=[...word.kin,word.gift];
 const connected=extra.map(k=>row(k.word,BOOK[lang][k.word]?.path.at(-1)[2]||k.clue)).join('');
 const d=word.deep&&storage()?.deep?button('entry',word.deep.right+' · '+tr('to scratch','להגן'),'option',word.deep.right):'';
 popup(tr('Family tree','עץ משפחה'),d+'<div class="parent">'+word.root+'</div><div class="branch">'+row(a,word.a.knot[0])+row(b,word.b.knot[0])+'</div>'+
 '<h3>'+tr('More from this root','מאותו שורש')+'</h3><div class="parent">'+tr(idx?'graphein':'focus',idx?'ج ن ن':'כ־ח־ל')+'</div><div class="branch">'+connected+'</div>'+
 button('familyGuess',tr('I know another','יש לי עוד מילה'),'option')+button('quizkin',tr('Try the family clues','לנסות את רמזי המשפחה'),'option')+button('weeds',tr('Other roots','שורשים אחרים'),'option')+
 button('memory',tr('Try a month later','כעבור חודש'),'option')+button('close',tr('Return to the pair','בחזרה לזוג'),'link'))
}
let kinIndex=0;
function kinTest(i=0,letters=0,done=false,feedback=''){
 kinIndex=i;letter=letters;const k=word.kin[i],last=i===word.kin.length-1;
 popup(tr('Find a relative','מילה מהמשפחה')+' · '+(i+1)+'/'+word.kin.length,
 done?'<h3>'+k.word+'</h3><p>'+ink(k.text)+'</p>'+button(last?'tree':'kinNext',last?tr('Show the tree','לראות את העץ'):tr('Next relative','למילה הבאה'),'card go'):
 '<p>'+ink(k.clue)+'</p><h3>'+k.word.slice(0,letters)+' ·'.repeat(k.word.length-letters)+'</h3><p>'+escapeHtml(feedback)+'</p>'+form('kin',tr('A relative','מילה מהמשפחה'))+
 '<div class="actions">'+button('letter',tr('One letter','עוד אות'),'link')+button('kinShow',tr('Show answer','לגלות'),'link')+'</div>'+
 button('tree',tr('Show the tree','לראות את העץ'),'option')+button('close',tr('Back to the pair','בחזרה לזוג'),'link'));
 if(!done&&matchMedia('(pointer:fine)').matches)modal.querySelector('input').focus()
}
function day(){
 const count=Object.keys(historyDay[lang]).length;
 let items=DAYS[lang].map((name,index)=>{
  const info=historyDay[lang][name],p=PAIRS[lang][name];
  let line=info?ink(p.sum)+'<small>'+tr('First try','בניסיון ראשון')+' <bdi dir="ltr">'+info.first.filter(Boolean).length+' / 3</bdi> · '+tr('Other roots','שורשים אחרים')+' '+info.seen.length+'</small>':name+' + ?';
  return button('select',line,'option',index)
 }).join('');
 popup(tr('Today’s garden','הגן של היום'),dayPlate()+'<p><bdi dir="ltr">'+count+' / 2</bdi> '+tr('pairs uncovered','זוגות התגלו')+'</p>'+items+
 '<p>'+tr('Open a pair to read its family tree or ask a friend.','אפשר לבחור זוג כדי לחזור לעץ או לשאול חברים.')+'</p>'+
 button('swap',tr('Play in Hebrew','לשחק באנגלית'),'option')+button('close',tr('Back','חזרה'),'link'))
}
function dig(){
 digs=0;
 const deepStep=()=>{
  popup(tr('A deeper root','שורש עמוק יותר'),'<p>'+tr('Follow the old root down through the soil.','עקבו אחרי השורש באדמה.')+'</p><button id="scratch" aria-label="'+tr('Scratch the soil','לגרד את האדמה')+'" style="position:relative;display:block;overflow:hidden;width:100%;height:215px;margin:14px 0;background:#123136;border-radius:22px;touch-action:none"><canvas width="440" height="215" style="width:100%;height:100%"></canvas></button>'+button('scoop',tr('Dig','לחפור'),'card go'));
  const target=$('scratch'),c=target.firstChild.getContext('2d');
  c.fillStyle='#ffd284';c.font='bold 24px Rubik';c.textAlign='center';c.fillText(word.root.replace('\n',' '),220,34);
  c.strokeStyle='#ec9e47';c.lineWidth=7;c.beginPath();c.moveTo(220,43);c.bezierCurveTo(262,85,166,92,220,134);c.stroke();
  c.font='bold 32px Rubik';c.fillText(tr('to scratch','לכסות ולהגן'),220,164);
  const base=c.getImageData(0,0,440,215);c.fillStyle='#775135';c.fillRect(0,49,440,166);
  for(let i=0;i<800;i++){c.fillStyle=i%3?'#64452f':'#946c4b';c.fillRect(Math.random()*440,49+Math.random()*166,2+Math.random()*6,2)}
  let lastPos=null;
  function scratch(e){
   if(!e.buttons&&e.type!=='pointerdown')return;
   const r=target.getBoundingClientRect(),x=(e.clientX-r.x)/r.width*440,y=(e.clientY-r.y)/r.height*215;
   if(lastPos&&Math.hypot(x-lastPos[0],y-lastPos[1])<18)return;
   lastPos=[x,y];c.putImageData(base,0,0,x-30,y-24,60,48);digs+=.22;if(digs>=3)openDeep()
  }
  target.onpointerdown=e=>{target.setPointerCapture(e.pointerId);scratch(e)};target.onpointermove=scratch;target.onclick=e=>{if(!e.detail)scoop()};
  function scoop(){digs++;ping('pull');c.putImageData(base,0,0,0,0,440,50+58*digs);if(digs>=3)openDeep()}
  modal.querySelector('[data-act=scoop]').onclick=scoop;
 };deepStep()
}
function openDeep(){modal.close();phase='deep';resetStep();render()}
function swap(){
 lang=tr('he','en');const i=DAYS[lang].findIndex(x=>!historyDay[lang][x]);start(i===-1?0:i)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn||busy)return;
 const action=btn.dataset.act,v=btn.dataset.value;
 if(btn.id==='logo')return day();
 if(btn.id==='options')return settings();
 if(btn.id==='language')return swap();
 if(btn.id==='audio'){sound=!sound;header();ping('yes');return}
 switch(action){
 case 'answer':return answer(v);
 case 'article':return article(v);
 case 'entry':return article(v,'tree');
 case 'close':return modal.close();
 case 'weed':return weed(v,modal.open?'weeds':null);
 case 'weeds':return weeds();
 case 'tree':return tree();
 case 'mode':mode=v;modal.close();resetStep();return render();
 case 'night':night=!night;modal.close();return render();
 case 'restart':return start(idx);
 case 'help':helped=true;miss='';attempts=attempts.filter(x=>choose(query().choices).includes(x));return render();
 case 'next':n++;phase='ask';resetStep();return render();
 case 'nextPair':return start(1-idx);
 case 'select':return start(+v,historyDay[lang][DAYS[lang][+v]]?'win':'ask');
 case 'day':return day();
 case 'friend':phase='friend';return render();
 case 'reveal':phase='friendAnswer';return render();
 case 'return':phase='win';return render();
 case 'memory':modal.close();resetStep();phase='memory';return render();
 case 'dig':return dig();
 case 'swap':return swap();
 case 'familyGuess':return familyQuiz();
 case 'quizkin':return kinTest();
 case 'kinNext':return kinTest(kinIndex+1);
 case 'letter':return kinTest(kinIndex,letter+1,letter+1>=word.kin[kinIndex].word.length);
 case 'kinShow':return kinTest(kinIndex,letter,true)
 }
});
document.addEventListener('submit',e=>{
 e.preventDefault();const v=e.target.querySelector('input').value.trim();
 if(e.target.dataset.form==='answer')answer(v);
 else if(e.target.dataset.form==='extra')familyGuess(v);
 else{const k=word.kin[kinIndex],ok=correct(v,[k.word,...k.also||[]])||near(v,k.word);
 kinTest(kinIndex,letter,ok,tr('Try a letter for a clue.','אפשר לגלות אות.'))}
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
$('hand').innerHTML=Plate.hand();
const jump=params.get('word'),initial=jump==='2'||jump===DAYS[lang][1]?1:0;
start(initial,params.has('later')?'memory':params.get('at')==='won'?'win':'ask');
if(params.has('deep'))dig();
if(params.get('at')==='day')day();
let resize;
window.addEventListener('resize',()=>{cancelAnimationFrame(resize);resize=requestAnimationFrame(()=>{fitPanel();layout()})});
})();
