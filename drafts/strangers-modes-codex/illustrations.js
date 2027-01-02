// Hand-drawn vector plates, assembled at the actual aspect ratio of the scene.
const Plate=(()=>{
const svg=(w,h,body)=>`<svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const group=(x,y,s,stuff)=>`<g transform="translate(${x} ${y}) scale(${s})">${stuff}</g>`;
const path=(color,d,props='')=>`<path d="${d}" fill="${color}" ${props}/>`;
const line=(c,d,w=1,props='')=>path('none',d,`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${props}`);
const dot=(c,x,y,r,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const dice=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const gold='#ffd275', snow='#fff0ca';
function wash(name,colors,radial=false){
 const tag=radial?'radialGradient':'linearGradient';
 return `<${tag} id="${name}" ${radial?'':'x2="0" y2="1"'}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</${tag}>`;
}
const palettes=[
 // sky, light, horizon, rear rock, front rock, distant and near woods, bank
 ['#67b8c9','#ffd794','#e8a275','#9299a4','#49677a','#365669','#193f49','#112f34'],
 ['#76c5be','#ffe4a6','#f7b578','#859b86','#427874','#315f59','#1c5044','#153636'],
 ['#ffac75','#ffdb85','#ff8b57','#c27158','#964e45','#643b42','#422f39','#2d2832'],
 ['#414b81','#cb7981','#ffc28b','#826686','#434870','#2f3b61','#1e3048','#132333'],
 ['#103956','#31718a','#e7ad9d','#3c627e','#254669','#1d3651','#142f43','#102634'],
 ['#eca475','#ffdf8e','#ed9c5a','#bd7652','#a35743','#704041','#4e3240','#302735']
];
function pine(r,c,shadow){
 let d='M-1 0L0-102L2 0Z',shade='';
 for(let i=0;i<10;i++){
   const y=-98+i*8.3,w=4+1.8*i+r()*3;
   d+='M0 '+y+'l'+(-w*.65)+' 12 3 -1L'+(-w)+' '+(y+21)+'l'+(w*.52)+' -4 -2 4L0 '+(y+16)+'L'+w+' '+(y+22)+'l-5 -9 3 2Z';
   shade+='M0 '+y+'l'+(-w*.62)+' 12 3 -1L'+(-w)+' '+(y+21)+'l'+w+' -6Z';
 }
 return path(c,d)+path(shadow,shade,'opacity=".42"');
}
function peak(x,y,w,h,base,face,light,r,frost){
 let ridge=[[0,0],[.055,.105],[.12,.18],[.17,.165],[.25,.268],[.32,.42],[.39,.45],[.5,.62],[.64,.63],[.83,.85],[1,1]];
 let pts=side=>ridge.map(([a,b])=>[a*w*side,b*h*(.89+r()*.17)]);
 let left=pts(-1),right=pts(1);
 const str=arr=>arr.map(p=>p.join(',')).join(' ');
 let d=path(base,'M'+str([...left].reverse())+' '+str(right)+'Z')
 +path(face,'M'+str(left)+' '+(.23*w)+','+h+' '+(-.05*w)+','+(h*.46)+' '+(.02*w)+','+(h*.21)+'Z');
 if(frost){
  d+=path(light,'M'+str(left.slice(0,6).reverse())+' '+str(right.slice(1,5))+'L'+str([[w*.18,h*.24],[w*.21,h*.32],[w*.08,h*.19],[w*.1,h*.34],[-w*.015,h*.13],[-w*.085,h*.35],[-w*.104,h*.23],[-w*.21,h*.45],[-w*.17,h*.31]])+'Z');
 }
 d+=repeat(29,i=>{let k=i%2?1:-1,dx=r()*.54,xx=dx*w*k,yy=(dx*1.11+.17+r()*.16)*h;return path(k>0?light:base,`M${xx} ${yy}l${k*r()*w*.15} ${r()*h*.21} -${r()*5} -3Z`,'opacity=".42"')});
 return group(x,y,1,d)
}
function cabin(x,y,s,forest,night){
 return group(x,y,s,line(night?'#f7c9a0':'#fff5db','M12-30q-18-6-2-16t-3-18q-17-9 2-18',4,'opacity=".43"')+
 path(forest,'M-15-15V1H42V-14L27-30H17V-37H11V-30H2Z')+
 path('#e89b55','M-14 0V-16L1-31L17-15V0Z')+path('#863f31','M1-32H29L46-14H15Z')+
 line(snow,'M-20-14L1-34H29L46-15M1-34L16-15',3)+path('#59372d','M-8 0V-13H-1V0ZM4-12H12V-5H4Z')+
 path('#ffe49b','M5-11H11V-6H5ZM22-12H27V-6H22ZM32-12H37V-6H32Z'))
}
function sky(width,height,scheme,level,hebrew){
 const h=400,w=Math.round(width*400/height),cx=w/2,r=dice(158),night=scheme===4||scheme===3,desert=hebrew&&scheme!==1;
 const [top,mid,low,far,rock,back,trees,edge]=palettes[scheme];
 const sunY=195-level*9,rad=Math.min(60,w*.079);
 let body=`<defs>${wash('dawn',[top,mid,low])}${wash('sunlight',['#fff8c4','#ffde88','#ffb261'],true)}</defs>
 <rect width="100%" height="400" fill="url(#dawn)"/>`;
 if(night)body+=repeat(106,()=>dot('#fff5c0',w*r(),260*r(),.5+1.2*r(),r()*.8));
 body+=dot('#fff5aa',cx,sunY,rad*1.53,.1)+dot('#fff5be',cx,sunY,rad*1.27,.19)+dot(night?'#ffefd2':'#fff8c2',cx,sunY,rad);
 body+=repeat(29,i=>{let a=i*6.283/29,x=Math.cos(a),y=Math.sin(a),b=rad+11,l=b+3+r()*14;return line('#fff7c8',`M${cx+b*x} ${sunY+b*y}L${cx+l*x} ${sunY+l*y}`,1.7,'opacity=".66"')});
 // Long thin bands of cloud, with woodcut slivers underneath.
 body+=repeat(11,i=>group(w*(i/11+.03),76+r()*130,(.36+r()*.74)*Math.min(1,w/860),path(night?'#fac4ac':'#fff1cf','M-99 0Q-95-5-61-6Q-55-19-32-13Q-17-52 22-31Q28-27 32-19Q52-21 58-8Q91-8 100-2L73 0ZM-47 9L45 5L25 10Z',`opacity="${night?.23:.81}"`)));
 body+=repeat(5,i=>group(cx+rad*(i*.55-1.3),sunY-rad*(1.3+.36*Math.sin(i*2.1)),.5+.08*i,line(edge,'M-10-3Q-4-4 0 3Q4-5 10-6',2.7)));
 for(let i=-3;i<4;i++){
  const y=210+r()*55;body+=peak(cx+w*.22*i,y,w*.27,420-y,far,low,mid,r,false)
 }
 for(let side of [-1,1]){
  body+=peak(cx+side*w*.204,183,w*.27,232,rock,far,night?'#e1b9b0':snow,r,!desert);
  body+=peak(cx+side*w*.46,145,w*.365,266,rock,back,night?'#e5c8bb':snow,r,!desert)
 }
 body+=path(mid,`M0 297L${w} 297V400H0Z`);
 body+=repeat(36,i=>{let len=r()*w*.13+2;return path(i%2?snow:rock,`M${r()*w} ${298+r()*55}l${len} -1 -6 2Z`, 'opacity=".52"')});
 for(let j=0;j<3;j++){
  let clr=[back,trees,edge][j],other=[rock,back,trees][j];
  let ground=x=>[311,349,388][j]-(1-Math.sin(Math.PI*x/w))*[90,62,34][j]+Math.sin(x/w*11+j*4)*7;
  let d='M0 404';for(let x=0;x<=w+9;x+=9)d+='L'+x+' '+ground(x);
  body+=path(clr,d+'V404Z');
  let n=Math.ceil(w/7);
  for(let i=0;i<n;i++){
   let x=r()*w,k=Math.abs(x/w-.5)*2;
   if(k<.24-j*.06||j===2&&k<.79)continue;
   const size=(.05+r()*.35+j*.07)*(.35+k);
   body+=group(x,ground(x)+4,size,desert?path(clr,'M0 0Q-18-56-3-96Q10-74 7-29L3 0Z'):pine(r,clr,other));
  }
  if(j===1){
   body+=cabin(cx-w*.095,ground(cx-w*.095),w<650?.57:.95,edge,night);
   if(w>700)body+=cabin(cx+w*.105,ground(cx+w*.105),.64,edge,night);
   body+=path(scheme===0?'#dfefdc':low,`M${cx-w*.097} 346q-10 7 35 11t4 20l-32 22h73q40-24-21-37t-59-16Z`);
  }
 }
 if(!desert)for(let k of [-1,1])for(let i=0;i<3;i++)body+=group(cx+w*k*(.475-.037*i),393,2.21-i*.44,pine(r,edge,trees));
 let turf='M0 405';
 for(let x=0;x<w+6;x+=4)turf+='L'+x+' '+(383+Math.sin(x/56)*4-11*r())+'l1 -'+r()*7;
 body+=path('#132e2f',turf+'V405Z');
 body+=repeat(Math.floor(w/16),i=>{let x=r()*w,y=382+Math.sin(x/56)*4,len=r()*18+7;return line('#68906a',`M${x} ${y}l${Math.sin(x)*6} -${len}`,1.4)+dot(i%4===0?'#ff7851':gold,x+Math.sin(x)*6,y-len,1.5+r()*2.1)});
 return svg(w,400,body)
}
function bloom(blue,unknown=false){
 const [shade,petal,high,heart]=blue?['#142e4c','#246493','#5499bc','#183c64']:['#902e22','#e34e29','#ff8b41','#bb311e'];
 let d=`<defs>${wash(blue?'sea':'ember',[petal,heart,shade],true)}</defs>`;
 for(let i=0;i<18;i++){
  let a=i*Math.PI/9;
  let x=149*Math.cos(a),y=63*Math.sin(a),angle=Math.atan2(Math.sin(a)*1.5,Math.cos(a))*180/Math.PI;
  d+=`<g transform="translate(${x} ${y}) rotate(${angle})">`+
   path(shade,'M-30-27Q26-43 45-18Q61 2 43 23Q24 40-27 24Z')+
   path(petal,'M-29-25Q27-42 46-15Q59 3 40 19Q21 34-32 22Z')+
   path(high,'M6-25Q37-29 48-8Q30-20 6-19ZM4-8Q19-12 36-6Q14-7 7-3Z')+
   path(shade,'M-10 2Q15 3 32 15Q14 10-17 13Z','opacity=".44"')+'</g>';
 }
 d+='<ellipse rx="159" ry="76" fill="'+shade+'"/><ellipse rx="157" ry="73" fill="url(#'+(blue?'sea':'ember')+')"/>';
 d+=repeat(64,i=>dot(blue?'#a4dfec':'#ffbf62',150*Math.cos(i*Math.PI/32),67*Math.sin(i*Math.PI/32),i%2?1.6:2.7,.82));
 if(unknown)for(let i of [-1,1])d+=group(i*79,0,.8,path('#97e6de','M0-19Q2-2 13 0Q2 2 0 19Q-2 2-13 0Q-2-2 0-19'));
 return '<svg viewBox="-210 -127 420 254" width="100%" height="100%" preserveAspectRatio="none">'+d+'</svg>'
}
function stem(side,h,size,level){
 let s=size,ink='#0b403b',mid='#217059',green='#539b54',pale='#c8d56a';
 let out=line(ink,`M0 0Q${-8*side} ${h*.49} 0 ${h}`,s*18)+line(mid,`M${-3*s} 0Q${-10*side} ${h*.49} ${-3*s} ${h}`,s*6);
 for(let i=0;i<2;i++){
  let k=i%2?-side:side;
  out+=`<g transform="translate(0,${h-(i?.12:.34)*h}) scale(${k*s*(i?.83:1)} ${s*(i?.83:1)})">`+
  path(ink,'M-4 2C19-57 57-65 105-61C86-42 83 16-4 2Z')+
  path(green,'M3-1Q34-68 102-59Q50-36 3-1Z')+path(mid,'M6 0Q53-37 99-57Q67 1 6 0Z')+
  line(pale,'M0 0Q48-40 100-59M28-21L37-41M45-32L57-50M41-29L66-30M25-18L49-17',2)+'</g>'
 }
 if(level>0)out+=group(-side*13,h*.38,s*.65,path(gold,'M0-20Q2-5 13 0Q2 3 0 20Q-2 3-13 0Q-2-3 0-20Z'));
 return out
}
function turnip(){
 let d='<defs>'+wash('sap',['#fff19b','#ffd05e','#ed862b'],true)+'</defs>';
 for(let side of [-1,1])d+=`<g transform="scale(${side} 1)">`+
 path('#ffb54e','M78 55C98 92 131 64 143 116C125 73 98 101 77 78ZM59 103Q61 119 92 128T123 161Q114 136 92 134T51 113ZM34 134C40 177 81 146 87 208C72 151 42 195 23 147Z')+
 line('#ffc15a','M108 85q11 9 8 25M107 136q-6 9-1 16M65 173q-5 14 4 23',1.8)+'</g>';
 d+=path('#c87129','M-9 6C-61-3-108 19-99 69C-88 131-34 136-25 168C-17 196 6 205 34 214C13 195 5 180 24 155C52 124 115 90 94 35C82 6 44 0 9 7L0 0Z')+
 path('url(#sap)','M0 1C-34 7-111-3-96 70C-85 117-29 136-20 165Q-13 190 20 204Q-2 181 21 153C47 124 112 70 83 30C60 0 25 10 0 1Z')+
 path('#fff7b5','M-87 49Q-82 14-21 16Q-74 24-87 49ZM-70 73L-85 66L-81 76Z')+
 path('#d8812e','M-83 95L-44 104L-76 103ZM83 84L52 96L78 93ZM-51 128L-16 134L-41 136ZM37 123L9 137L27 132ZM-16 170L0 172L-11 178Z');
 let r=dice(4);
 d+=repeat(35,i=>dot('#9f5426',(i%2?1:-1)*(61+r()*20),37+r()*43,1+r(),.32));
 return d;
}
function ground(w,h,cx,cy,rw,rh,dx,base,level){
 const r=dice(313);let body='',fines='';
 for(let i=0;i<215;i++){
  let x=r()*w,y=base+r()*(h-base),s=r();
  if(Math.abs(x-cx)<rw*.86||s<.5)continue;
  body+=path('#9bb593',`M${x} ${y}l${s*5} -3 4 4 -8 2Z`,`opacity="${r()*.15}"`);
 }
 for(let side of [-1,1]){
  let x=cx+side*dx,X=cx+side*rw*.095;
  const d=`M${x} ${base-4}C${x} ${base+(cy-base)*.84} ${cx+side*dx*.26} ${base+(cy-base)*.37} ${X} ${cy+rh*.09}`;
  const color=level>0?'#ffc35f':'#db9151',width=Math.max(8,rw*.083);
  body+=line('#955238',d,width+3)+line(color,d,width)+line('#ffe7a1',d,width*.24)+line('#fff2a9',d,width*.74,'class="stream" opacity="0" stroke-dasharray="1 1" pathLength="1"');
  for(let j=0;j<7;j++){
   let t=.09+j*.112,tx=x*(1-t)**3+3*x*t*(1-t)**2+3*(cx+side*dx*.26)*t*t*(1-t)+X*t**3,
   ty=(base-4)*(1-t)**3+3*(base+(cy-base)*.84)*t*(1-t)**2+3*(base+(cy-base)*.37)*t*t*(1-t)+(cy+rh*.09)*t**3;
   let k=(j%2?-1:1)*side,len=Math.min(50,dx*.19);
   fines+=`<g transform="translate(${tx},${ty}) scale(${k*len/40} ${len/40})">`+path(color,'M-3 0C15 20 28 6 42 35C33 8 25 17 3-2ZM20 14Q37 12 49 18Q41 12 20 12Z')+'</g>'
  }
 }
 body+=fines+`<g transform="translate(${cx} ${cy}) scale(${rw/200} ${rh/210})">${turnip()}</g>`;
 return body
}
function hand(){
 const dark='#733d26',leather='#ed9636',hi='#ffc757';
 let body=path('#284761','M-520-56L-50-43V44L-520 55Z')+path('#407877','M-520-50L-60-40V20L-520 30Z')+
 repeat(6,i=>path('#123c44',`M${-130-45*i}-42l12 1 18 82 -10 1Z`))+
 path(dark,'M-100-34Q-39-59 8-49Q47-46 42-6L42 31Q27 59-92 32Z')+
 path(leather,'M-105-33Q-46-52 10-44Q27-41 34-21V19Q12 44-98 24Z')+
 path('#e8d7ac','M-136-54L-96-49V47L-136 50Z')+
 repeat(7,i=>line('#b78e5e',`M-131 ${i*13-42}l30 3`,3));
 for(let i=0;i<4;i++)body+=group(36,-36+i*22,1,path(dark,'M0-10Q19 0 1 14L-44 17Q-64 1-49-9Z')+path(leather,'M0-8Q12 1 0 11L-41 14Q-58 0-46-7Z')+line(hi,'M-42-3L-9-5',4));
 body+=path(dark,'M-78-28Q-39-68-10-52L12-34Q19-11-12-12L-36-18L-59 1Z')+path(hi,'M-89-32Q-37-62-12-49L10-33Q13-16-12-18L-39-24L-64-4Z')+line('#fff1ae','M-86-27Q-33-57-8-39',2,'stroke-dasharray="4 5"');
 return '<svg viewBox="-500 -66 560 132">'+body+'</svg>'
}
return {sky,svg,bloom,stem,ground,hand,group};
})();
