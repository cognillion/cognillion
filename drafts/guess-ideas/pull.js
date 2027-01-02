// The grip is the origin of both the glove and the loose stem.
(() => {
const $=id=>document.getElementById(id);
const {sin,cos,PI}=Math;
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const pulse=x=>sin(PI*clamp(x));
const mix=(a,b,u)=>a+(b-a)*u;
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,f,s='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const line=(d,s,w=2)=>path(d,'none',s,w);
const dot=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
const group=(x,y,angle,art,size=1,opacity=1)=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+size+')" opacity="'+opacity+'">'+art+'</g>';
const gold='#edad32', ochre='#aa5a11', green='var(--leaf)', brown='#79452e';
const glint=path('M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7','var(--gold)');
const bulb=path('M0 0C-19-1-15 17-12 27C-9 40-5 43-2 49Q0 55 6 55Q1 52 3 47C8 40 15 24 15 13Q15 0 0 0','#fff0d0','#8d2844',1.4)+
 path('M0 0C-19-1-15 17-12 27Q-10 36-6 40Q-3 36 0 40T7 39Q15 22 15 13Q15 0 0 0','#d63457')+
 path('M0 0Q14 4 7 27L3 41Q10 41 15 14Q16 0 0 0','#a91e46')+
 line('M-10 8Q-12 11-9 22','#ff91a1',2.6);
function marks(n,up){
 return many(5,i=>group(0,9+i*7.3,0,
   line('M-4 0Q0 2 5 0','#932244',5)+line('M-4 0Q0 2 5 0','#fff3b8',3.1),
   i<n?1:i===n?up:0));
}
function blade(last){
 return path('M0 0C-9-2-12-14 0-24C12-15 10-4 0 0Z',last?gold:'var(--lit)',last?ochre:'var(--branch)',1.35)+
 path('M0 0C-9-2-12-14 0-24Q-2-14 0 0',last?'#cc760f':green)+
 line('M0 0Q-1-10 0-18M0-7l-4-4M0-11l4-4','#fff3cd',1.4);
}
const soil=path('M2 47Q12 42 34 42H97Q113 38 125 42L147 42Q166 39 184 42H242Q257 42 268 47V50H2Z',brown)+
 line('M8 45Q18 42 34 42H96Q114 38 125 42H147Q168 39 184 42H243Q256 42 264 45','#b6794d',2.5)+
 many(7,i=>dot(184+i*10,46+i%3,1.4,'#bc8052'))+
 line('M95 41Q94 35 88 34M96 41Q98 34 102 35M176 40q2-6 7-6M176 40l-2-4','var(--branch)',2.6);
// The cuff and palm pass behind the leaf fan. The fingertips fold over it.
function glove(close){
 const edge='#563721',cloth='#17665b',hide='#f2af48',open=1-close;
 const palm=path('M-15-29L-21-10Q-24 4-13 6L11 7Q24 5 19-12L14-29Z',hide,edge,1.7)+
   path('M-14-28L-16-14Q-3-9 16-15L13-29Z',cloth)+
   path('M-15-45H14L13-35H-14Z','#315264',edge,1.5)+
   path('M-18-39Q0-36 18-39L17-26Q0-23-17-26Z',cloth,'#103f37',1.7)+
   many(9,i=>line('M'+(-14+i*3.5)+'-35v7','#70bfa1',1.6))+
   line('M-16-25Q0-22 16-25','#ffe4a1',2);
 const fingers=many(4,i=>{
   const d=i-1.5;
   return group(d*(9+6*open),-4+Math.abs(d)*1.6,-d*open*13,
     path('M-5-5Q-5-10 0-10Q5-10 5-5V6Q5 11 0 11Q-5 11-5 6Z',hide,edge,1.5)+
     path('M-4 3Q0 0 4 3V6Q4 10 0 10Q-4 10-4 6Z','#ae5826')+
     line('M-2-6L-2-2','#ffdf8d',1.6),1);
 });
 const thumb=group(17+open*6,-6,-open*72,
   path('M0-8Q10-3 6 5Q3 11-11 12Q-19 10-16 4Q-15 1-7 0L-4-5',hide,edge,1.7)+
   path('M-8 1Q-10 6-7 10Q-16 13-16 6Q-16 2-8 1','#ae5826')+
   line('M-4 2L0 0','#ffe1a3',2));
 return [palm,fingers+thumb];
}
const height=[36,28,21,14,7,-17];
function picture(s,act,t){
 const pulling=!!act, age=t-1.42, success=['yes','gem','save'].includes(act);
 const slip=act==='no'||act==='cut', lost=slip&&age>=0;
 const final=success&&s.n===4;
 const up=success?ease(age/.33):0, win=final?pulse(age/1.5):0;
 const reach=pulling?ease(t/.38):0;
 const squeeze=ease((t-.31)/.22);
 // The first tug subsides. A second, stronger tug holds until the release.
 const strain=pulse((t-.52)/.44);
 const tension=ease((t-.92)/.29)*(1-ease(age/.17));
 const load=.74*strain+tension;
 const tremor=load*sin(t*39);
 const bounce=success?pulse(age/.46):0;
 const lift=success?mix(height[s.n],height[s.n+1],up):height[s.n];
 const x=134-2*strain+2*tension+tremor;
 const y=lift-load*2-bounce*(final?5:2)+(!success?1.8*pulse(age/.28):0);
 const plant=group(x,y,win*6*sin(age*8),bulb+marks(s.n,up));
 let art='<svg x="0" y="-42" width="270" height="84" viewBox="0 -42 270 84" overflow="hidden">'+plant+'</svg>'+soil;
 if(success)art+=many(final?12:5,i=>group(x+(i%2?1:-1)*(13+ease(age/.6)*(7+i*2)),41-(7+i%4*3)*pulse(age/.6),i*30,dot(0,0,2,'#c0834e'),pulse(age/.6)));
 const growing=(act==='gem'||act==='save')&&s.l<5;
 const grow=growing?ease((age-.15)/.54):0;
 const amount=s.l-(slip?ease(age/.42):0)+grow;
 const layout=(i,n)=>{
   const d=i-(n-1)/2;
   return [d*21, -12+Math.abs(d)*3, d*34];
 };
 const pull=ease(age/.16);
 const release=ease((age-(slip?.54:.38))/.23);
 const exit=ease((age-(slip?.69:.53))/.32);
 const hold=squeeze*(1-release);
 const gather=hold*(lost?1-pull:1);
 const gx=x+(lost?39*pull:0);
 const gy=y-9-5*load-54*(1-reach)-44*exit-(lost?24*pull:0);
 const tilt=-8*strain+7*tension+2*tremor+(lost?14*pull:0);
 const hands=glove(hold);
 const hand=part=>group(gx,gy,tilt,hands[part],1,reach*(1-exit));
 art+=hand(0);
 const stems=many(s.l+(growing?1:0),i=>{
   if(lost&&i===s.l-1)return '';
   const newLeaf=i===s.l;
   const [ax,ay,ang]=layout(i,amount);
   const dx=ax*(1-.73*gather),dy=ay-gather*(12+5*load);
   const last=i===0&&amount<=1.2;
   const nod=tremor*2+sin(i+age*11)*(win*12+bounce*5+(!success?pulse(age/.48)*10:0));
   return group(x,y,0,line('M0 0Q'+(dx*.32)+' '+(dy*.76)+' '+dx+' '+dy,last?ochre:'var(--branch)',3)+
    group(dx,dy,ang*(1-.34*gather)+nod,blade(last)),newLeaf?grow:1);
 });
 art+=stems;
 if(lost){
   // Keep the stalk between finger and thumb until the glove opens.
   const f=clamp((age-.62)/.79), u=ease(f);
   const [a,b,r]=layout(s.l-1,s.l);
   const xx=mix(gx,134,u)+8*sin(f*PI*2);
   const yy=mix(gy+44*exit,82,u)-5*pulse(f);
   const len=mix(mix(14,25,pull),9,u);
   const angle=mix(mix(r*.66,122,pull),43,u)+24*sin(f*PI*2);
   art+=group(xx,yy,angle,line('M0 0V-'+len,s.l===1||f>.15?ochre:'var(--branch)',2.8)+group(0,-len,0,blade(s.l===1||f>.15)),1-.38*u);
 }else if(s.clue&&age<0)art+=group(134,82,43,line('M0 0V-9',ochre)+group(0,-9,0,blade(true)),.62);
 art+=hand(1);
 if(lost)art+=group(gx-12,gy-5,0,line('M-9-2l-6-2M-7 4l-6 3M-5-8l-3-6','var(--gold)',2.5),pulse((age-.1)/.34));
 if(final||act==='gem')art+=many(7,i=>group(52+i*26,12+13*cos(i*5),0,glint,pulse((age-i*.065)/(final?1.08:.58))));
 if(act==='gem'&&age>0)art+=group(84,22,0,path('M-9-2L-5-8H5L9-2L0 9Z',gold,ochre,1.4)+line('M-7-2H7M-3-2L0 6L3-2','#fffac2',1.6),pulse(age/.94));
 return art;
}
let s, active='', frame, previous;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
$('reduce').checked=reduced.matches;
const actions=document.querySelectorAll('[data-act]');
const he=()=> $('mirror').checked;
function draw(t=0){
 const art=picture(s,active,t);
 document.querySelectorAll('.picture,.detail>svg').forEach(svg=>svg.innerHTML=art);
}
function labels(){
 const end=s.n===5||s.l===0&&s.used;
 $('count').textContent=s.n+' found · '+s.l+(s.l===1?' leaf':' leaves');
 $('state').textContent=active?'Pulling…':s.n===5?'Free at last!':end?'Round complete':!s.l?'Last chance':s.note;
 $('message').textContent=s.clue?(he()?'קול בכיס שלך':'A voice in your pocket'):(he()?'מילה בעברית':'An English word');
 $('scene').dir=he()?'rtl':'ltr';
 $('cut').textContent=he()?'רמז':'Clue';
 $('guess').textContent=he()?'ניחוש':'Guess';
 for(const b of actions)b.disabled=!!active||end||(!s.l&&['gem','cut'].includes(b.dataset.act));
 $('replay').disabled=!!active||!previous;
}
function finish(){
 if(!active)return;
 cancelAnimationFrame(frame);
 s.clue=false;
 if(active==='no'||active==='cut'){
   s.l--;s.clue=true;
   s.note=active==='cut'?'A leaf for a clue':'Slipped! A clue';
 }else if(active==='pass'){s.used=true}
 else {
   s.n++;
   if(active==='save')s.used=true;
   if(active!=='yes')s.l=Math.min(5,s.l+1);
   s.note=active==='gem'?'Hidden gem!':'Up a little!';
 }
 active='';draw();labels();
}
function play(act){
 if(active)return;
 if(act==='random')act=Math.random()<.5?'yes':'no';
 if(s.l===0)act=act==='yes'||act==='save'?'save':'pass';
 previous={s:{...s},act};
 active=act;
 labels();
 if($('reduce').checked)return finish();
 const start=performance.now(), speed=$('slow').checked?.45:1;
 const duration=.42+(['no','cut'].includes(act)?2.41:s.n===4&&act!=='pass'?2.5:2);
 function tick(now){
   const t=Math.max(0,(now-start)*speed/1000);
   if(t>=duration)return finish();
   draw(t);
   frame=requestAnimationFrame(tick);
 }
 frame=requestAnimationFrame(tick);
}
function reset(n){
 cancelAnimationFrame(frame);active='';previous=null;
 s={n,l:5-n,used:false,note:'Ready to pull'};
 labels();draw();
}
function settings(){
 document.documentElement.classList.toggle('dark',$('dark').checked);
 document.documentElement.classList.toggle('mirror',he());
 document.querySelector('.detail svg').style.transform=he()?'scaleX(-1)':'';
 if($('reduce').checked)finish();
 labels();
}
actions.forEach(b=>b.onclick=()=>play(b.dataset.act));
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>reset(+b.dataset.n));
document.querySelectorAll('input').forEach(b=>b.onchange=settings);
reduced.onchange=()=>{$('reduce').checked=reduced.matches;settings()};
$('replay').onclick=()=>{s={...previous.s};play(previous.act)};
reset(0);settings();
})();

