// A second drawing for the mock-up's timeline. All changes stay in this document.
const selection = document.querySelector('select');
WORDS.en = PAIRS[ask.get('pair')==='2' ? 1 : 0];
WORDS.he = PAIRS[2];
word = WORDS[lang];
const rear = parts.arm, front = parts.fingers;
rear.replaceChildren();
front.replaceChildren();
const patch = (parent, fill, d) => make('path', parent, { fill, d });
const cloth = '#fff7e4', fold = '#db9866', shade = '#f2c69a';
const sleeve = patch(rear, '', 'M-1500-48L-100-35L-104 33L-1500 57Z');
const band = patch(rear, '', 'M-144-43L-97-37L-102 36L-141 39Z');
band.setAttribute('class','cuff');
sleeve.setAttribute('class','sleeve');
patch(rear, '#331535', 'M-136-34l4 1-2 61h-4ZM-129-33l2 1-1 60h-2Z').setAttribute('opacity',.28);
// Palm passes behind the stems. Soft triangular creases stop at the heel.
patch(rear, shade, 'M-104-32L-72-39 -34-37 12-40Q40-40 39-21L34 13Q31 34 10 34L-52 40 -79 34 -107 29Z');
patch(rear, cloth, 'M-104-32L-72-39 -34-37 12-40Q40-40 39-21L33 10Q29 24 12 27L-63 28 -106 19Z');
patch(rear, shade, 'M-97 23L-88 5 -90 22 -67 14 -83 28Z');
// The fingers hook around from the far side, staggered. No stripe between tips and palm.
const curl = make('g', front);
const digits = [67,71,66,57].map((length,i)=>{
  const digit = make('g', curl);
  patch(digit, fold, 'M0-8L-30-10 -'+(length-7)+'-8Q-'+(length+6)+'-4 -'+length+' 7L-'+(length-7)+' 11 -8 12Q4 10 0-8Z');
  patch(digit, cloth, 'M0-8L-16-11 -'+(length-5)+'-9Q-'+(length+3)+'-5 -'+length+' 4L-'+(length-7)+' 8 -9 9Q4 8 0-8Z');
  patch(digit, shade,'M-22-9L-19 1 -18-10Z');
  return digit;
});
const thumb = make('g',front);
patch(thumb, fold,'M-9 4L-7-15 24-25 57-16Q72-11 64 1L57 5 32 1 13 14Z');
patch(thumb, cloth,'M-18-5L-5-18 19-29 56-21Q71-17 65-5L58 0 30-5 12 12 -8 18Z');
patch(thumb, shade,'M30-5L19-9 6-1 20-6Z');
patch(thumb, shade,'M-10-2L1-9 -5 3Z');

// One paper motif per story. The original ground masks the picture until the lift.
const drawBase = draw;
let motif;
drawPicture = function() {
  parts.picture.replaceChildren();
  parts.turn = null;
  motif = make('g',parts.picture);
  const c=tint(), r=Math.max(size.W,size.H)*1.2;
  if(word.picture==='rotor'){
    for(let i=0;i<12;i++){
      const blade=make('g',motif,{transform:'rotate('+i*30+')'});
      patch(blade,c.tones[i%3],`M0 0Q${.6*r} ${-.15*r} ${r} ${-.8*r}L${r} ${-.39*r}Q${.6*r} ${-.08*r} 0 0Z`);
    }
  } else if(word.picture==='embers'){
    for(let i=12;i>0;i--){
      const s=i*r/10;
      patch(motif,c.tones[i%3],`M0 ${-s} Q${s} ${s*.1} 0 ${s}Q${-s} ${s*.1} 0 ${-s}Z`);
    }
  } else {
    for(let i=-10;i<=10;i++){
      const y=i*57;
      patch(motif,c.tones[Math.abs(i)%3],`M${-r} ${y}l${r} 0 -12 10 12 8 -9 6 9 12 -${r} 0Z`);
      patch(motif,c.tones[Math.abs(i)%3],`M${r} ${y}l-${r} 0 -12 10 12 8 -9 6 9 12 ${r} 0Z`);
    }
  }
};
draw = function(){
  drawBase();
  if(!motif) return;
  const c=tint(), k=now.grip, lift=now.tug;
  // Leave a little daylight below the lower sign, including at 360 x 640.
  const top = size.before.b + size.b.h/2;
  const gap = lerp(size.before.ground,size.after.crown,now.up)-top;
  const unit = size.wide ? 1.15 : 0.92;
  const fit = Math.min(1,(gap-6)/(91*unit));
  const dx = (word.dir==='rtl' ? -1 : 1) * (size.wide?1:0.9);
  for(const g of [rear,front]){
    const base=g.getAttribute('transform').split(' scale')[0];
    g.setAttribute('transform',base+' translate(0 '+(34-gap/2+3)+') scale('+dx+' '+(fit*unit)+')');
  }
  band.setAttribute('fill',word.key);
  sleeve.setAttribute('fill',c.cuff);
  digits.forEach((f,i)=>{
    const t=Math.min(1,Math.max(0,k*1.24-i*.08));
    f.setAttribute('transform',`translate(${37-i*2} ${-27+17*i}) rotate(${(i-1.5)*(2+9*(1-t))}) scale(${.17+t*.83} 1)`);
  });
  thumb.setAttribute('transform',`translate(-65 -12) rotate(${-19+35*k+4*lift})`);
  const t=now.picture;
  motif.setAttribute('opacity',t);
  motif.setAttribute('transform',`translate(${size.W/2} ${size.after.crown}) rotate(${word.picture==='rotor'?(t-1)*70:0}) scale(${.3+.7*t})`);
  if(word.picture==='join'){
    let i=0;
    for(const piece of motif.children)
      piece.setAttribute('transform','translate('+((i++%2?1:-1)*(1-t)*size.W/2)+' 0)');
  }
};
const oldStart=start;
start=function(){
  const n=PAIRS.indexOf(word);
  selection.value=String(n);
  $('pairName').textContent=(n+1)+' · '+selection.options[n].textContent;
  oldStart();
};
selection.onchange=()=>{
  const n=Number(selection.value);
  lang=n===2?'he':'en';
  word=WORDS[lang]=PAIRS[n];
  start();
};
start();
