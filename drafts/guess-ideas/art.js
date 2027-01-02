// Each picture has a 270 by 50 drawing space. Local time advances only during a gesture.
const Art = (() => {
  const {sin,cos,PI}=Math;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>{const u=clamp(x);return u*u*(3-2*u)};
  const pulse=x=>sin(PI*clamp(x));
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const P=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>';
  const L=(d,c,w=2)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" d="'+d+'"/>';
  const C=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const E=(x,y,rx,ry,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'"/>';
  const R=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
  const G=(x,y,art,rot=0,s=1,sy=s,o=1)=>'<g transform="translate('+x+' '+y+') rotate('+rot+') scale('+s+' '+sy+')" opacity="'+o+'">'+art+'</g>';
  const ink='var(--outline)', faint='var(--muted)', sea='var(--sea)', plum='var(--plum)', blue='var(--blue)', clay='var(--clay)', dark='var(--deep)', paper='var(--paper)', twig='var(--branch)', gold='var(--gold)',sun='#ffda75', cream='#fff1d2', face='#242f37';
  const diamond=(x,y,k=1)=>G(x,y,P('M-6-1L-3-5H3L6-1 0 6Z',face)+P('M-5-1L-2.5-4H2.5L5-1 0 5Z','#efa62e')+P('M-5-1H5L2.5-4H-2.5Z','#ffed9f')+P('M-2-1H2L0 5Z',sun),0,k);
  const star=(x,y,s)=>G(x,y,P('M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7',gold),0,s);
  const arc=(r,y=0)=>'M'+(-r)+' '+y+'a'+r+' '+r+' 0 0 1 '+(2*r)+' 0';
  const leaf=(last=false)=>L('M0 0V-12',last?gold:twig,2.3)+
    P('M0-4C-12-10-10-24 0-31C12-25 12-11 0-4Z',last?gold:'var(--leaf)')+
    P('M0-5Q-1-15 0-30C10-22 11-12 0-5',last?'#f5c152':'var(--lit)')+
    L('M0-5V-24M0-12L-4-16M0-16L4-20','#fbffdd',1.25);
  const blade=L('M-6-3L0 0',ink,2)+'<circle cx="-9" cy="-5" r="3.5" stroke="'+ink+'" fill="none" stroke-width="2"/>'+P('M-2 1L1-1 17 4Q12 5-2 1',ink);
  const shear=open=>G(0,0,blade,open)+G(0,0,blade,-open,1,-1)+C(0,0,2,ink)+C(0,0,.9,paper);
  const snips=()=>'<svg viewBox="-16 -12 36 24" aria-hidden="true">'+shear(4)+'</svg>';
  const xs=[150,176,202,228,254], ys=[42,40,41,43,41], angles=[14,22,14,21,15];
  function foliage(a){
    const {n,grow,stir,wince,action,t,win}=a;
    const cut=action==='clue';
    const start=cut?.3:0;
    const flight=clamp((t-start)/1.12);
    const dropping=(action==='wrong'||cut)&&t>=start;
    const left=n-(dropping?1:0)+(grow?1:0);
    const bough=L('M132 45Q155 42 173 40C209 38 216 48 266 39',twig,4);
    let art=bough+each(5,i=>{
      const p=grow&&i===n?ease(a.land*1.6)+.12*pulse(a.land):1;
      const sway=stir*sin(t*PI*3-i*.68)*6-wince*9+win*sin(i+8*t)*10;
      const last=left===1&&i===0;
      if(i>=left)return C(xs[i],ys[i],2.8,twig)+C(xs[i],ys[i],1.1,paper);
      return G(xs[i],ys[i],leaf(last)+(last?L('M-13-21l-3-2M-7-31l-2-3M13-19l4-2',gold,2.1):''),angles[i]+sway,p);
    });
    if(cut&&t<.73){
      const i=n-1, close=ease((t-.16)/.14)-ease((t-.4)/.18);
      art+=G(xs[i]-12-9*(1-pulse(t/.73)),ys[i]-3,shear(8-22*close),12,1,1,Math.min(1,pulse(t/.73)*2));
    }
    if(dropping&&flight<1){
      const i=n-1,u=ease(flight),curl=sin(flight*PI*3)*pulse(flight);
      // The point of the stem is the anchor. The blade flips once on the way to the clue.
      const x=xs[i]+(133-xs[i])*ease(flight/.63)+8*curl;
      const y=ys[i]+(82-ys[i])*ease((flight-.46)/.54)-7*pulse(flight/.54);
      const k=1-.32*u;
      art+=G(x,y,leaf(flight>.39||n===1),angles[i]+(43-angles[i])*u+29*curl,k*(.28+.72*Math.abs(cos(PI*u))),k);
    }
    return art;
  }

  // Five unrelated silhouettes inherit exactly the same moustache.
  function cousins(a){
    const fur=['#d7814d','#829cad','#cf9b69','#ad89aa','#71a79c'];
    const ears=[
      P('M-11-4L-11-17 0-8 11-17 11-4Z',fur[0])+P('M-9-12L-5-8-9-6M9-12L5-8 9-6','#683e36'),
      E(-6,-12,4.4,10,fur[1])+E(5,-12,4.4,11,fur[1])+E(-6,-14,1.8,6,'#f9cbb5')+E(5,-14,1.8,7,'#f9cbb5'),
      C(-8,-9,5.3,fur[2])+C(8,-9,5.3,fur[2])+C(-8,-9,2.5,'#855640')+C(8,-9,2.5,'#855640'),
      G(-9,-2,E(0,0,4,10,'#72567b'),14)+G(9,-2,E(0,0,4,10,'#72567b'),-14),
      C(-6,-8,6,fur[4])+C(6,-8,6,fur[4])+C(-6,-8,4,cream)+C(6,-8,4,cream)
    ];
    const curl=P('M0 0Q-3-5-7 0Q-10 3-11-3C-13 6-2 6 0 0Z',face);
    return L('M3 46Q68 44 137 45',twig,3)+each(5,i=>{
      const x=14+i*26.4, on=i<a.count;
      const jump=a.ripple(i), alert=a.stir*(i===a.old?1:0);
      if(!on)return G(x,43-alert*5+a.wince*2,
        E(0,0,10,2.4,faint)+P('M-8 0Q0-12 8 0Z',fur[i])+C(-3,-2,1.2,face)+C(3,-2,1.2,face),0,1,1-a.wince*.4);
      const k=a.pop(i), twitch=jump*23+alert*8;
      const eyes=each(2,j=>{
        const u=j?1:-1,y=i===4?-8:-4;
        return G(u*(i===4?6:4.6),y,a.wince>.45?L('M-2 0h4',face):jump>.35?L('M-2 0Q0-3 2 0',face):C(0,0,1.85,face));
      });
      const head=ears[i]+R(-11,-10,22,24,10,fur[i])+E(0,5,9,7,cream)+eyes+
        G(0,4,curl,-twitch)+G(0,4,curl,twitch,-1,1)+P('M-2 0H2L0 3Z',face)+
        (a.gems[i]?diamond(0,-12,.96):'');
      return G(x,45,G(0,-14,head,i%2?3:-3),-jump*4,k,k*(1-.17*a.wince)+.12*jump);
    });
  }

  // A word changes hands at each port. Its five sails open from the yardarms.
  function voyage(a){
    const sail=each(5,i=>{
      const top=[13,9,6,9,13][i], height=32-top;
      const h=a.pop(i), billow=a.ripple(i)*3+a.stir*1.7+1;
      const open=i<a.count, x=17+i*23;
      let cloth= P('M-9 0Q'+(-6+billow)+' '+height/2+' -10 '+height+'Q-1 '+(height-3)+' 9 '+height+'Q'+(14+billow)+' '+height/2+' 9 0Z',i%2?blue:sea)+
        P('M-7 2L7 2Q11 5 10 7L-6 7Z',cream)+L('M-6 3H8',clay,2.8);
      if(a.gems[i])cloth+=diamond(1,height*.67,.85);
      return L('M'+x+' 37V'+(top-3),ink,2)+G(x,top,L('M-9 0H9',ink,2.7)+
        (open?G(0,1,cloth,0,1,h*(1-.22*a.wince)):R(-8,-1,16,3,1.5,faint)),a.stir*5*sin(i*2+a.t*12)-a.ripple(i)*7);
    });
    const ship=P('M3 33Q60 38 133 31L120 43H15Z',dark)+L('M8 35Q60 40 129 33',clay,3)+
      L('M15 43H120L131 32',ink,1.15)+
      each(6,i=>C(25+i*16,40-i*.22,1.5,cream));
    const wake=each(3,i=>L('M'+(i*41+6)+' 46q8-4 18 0t20 0',blue,2.5));
    return G(0,0,wake)+G(69,39,G(-69,-39,sail+ship),a.stir*2*sin(a.t*8)-a.win*3+a.wince*3.5,1,1-a.wince*.08)+
      G(0,-3*a.win,each(4,i=>C(119+i*5,31-i%2*5,2.1,blue)),0,1,1,a.win);
  }

  // Two profiles speak across a gap. Each new sound has a sharper contour.
  function echoes(a){
    const profile=(right)=>{
      const talking=right?a.win:a.stir;
      const darkHair=right?plum:dark, skin=right?'#da9571':'#edb682';
      return P('M0 43Q2 35 6 33L5 11L21 9L24 19L29 25L24 26Q26 36 19 36L18 43Z',skin)+
        P('M4 30C-2 26-2 10 4 7Q15-2 26 7Q29 12 20 14L13 15L9 23V33Z',darkHair)+
        C(9,23,3.1,skin)+
        (a.wince>.38?L('M15 19l4 2-4 1',face,1.7):C(18,20,1.9,face))+
        E(22,30,2.25,1.25+2.3*talking,face)+
        P('M-1 45Q6 31 22 39L26 45Z',right?blue:sea);
    };
    const sounds=['M-3-9Q5 0-3 9','M-4-13Q7-3 1 5L-3 13','M-4-16L4-6Q-4 5 3 16','M-4-13L3-5-3 4 4 13','M-4-10L4 0-4 10'];
    const waves=each(5,i=>{
      const solid=i<a.count, k=solid?a.pop(i):.32*a.stir*(i===a.old);
      const ring=a.ripple(4-i);
      if(!solid&&k<.13)return C(40+15*i,26,2.5,faint);
      return G(40+15*i,26,L(sounds[i],solid?(ring>.25?gold:i%2?plum:'var(--wave)'):faint,solid?5.5:4.4)+
        (a.gems[i]?diamond(0,0,.91):''),0,1,k*(1-a.wince*.42+.28*ring));
    });
    return G(1,2,profile(false),0,1,1-.09*a.wince)+G(140,2,profile(true),0,-1,1-.09*a.wince)+waves;
  }

  // Concentric years inside a log, read along the cut.
  function rings(a){
    const log=P('M1 45A46 46 0 0 1 93 45L90 48H4Z',clay)+P('M4 45A43 43 0 0 1 90 45Z','#ffebbe')+
      G(47,44,each(5,i=>{
        const r=7+i*7.9;
        const color=a.ripple(i)>.3?'#e27d18':i%2?'#984325':'#21484a';
        const line='<path d="'+arc(r)+'" pathLength="1" stroke="'+color+'" stroke-width="4.5" fill="none" stroke-dasharray="1" stroke-dashoffset="'+(1-clamp(a.pop(i)))+'"/>';
        const tilt=(i%2?-1:1)*.44;
        return i<a.count?line+(a.gems[i]?diamond(r*sin(tilt),-r*cos(tilt),.84*a.pop(i)):''):'';
      }));
    const bird=P('M4 0L20-3 13 4Z',dark)+E(0,-8,12,13,blue)+E(-5,-6,8,10,cream)+
      P('M2-15Q-3-6 13 0Q17-13 2-15Z',dark)+L('M3-10l6 5',cream,1.8);
    const peck=a.stir*(1+sin(a.t*13))*.5+a.win*(1+sin(a.t*22))*.5;
    const head=P('M-7-6Q-3-17 12-13L7-9L14-8 8-3Z',clay)+C(0,0,10,dark)+
      P('M-9-3Q-3-7 8-2L-1 1-6 6Z',cream)+P('M-9-2L-25 3-9 4Z',gold)+
      (a.wince>.4?L('M-6-2l4 1-3 2',face,1.6):C(-4,-1,1.85,face));
    return log+G(115,43-a.win*3,bird+G(-4-peck*2,-22+peck*2,head,13-peck*27+a.wince*15),a.wince*8);
  }

  // A single strand laces two different textiles together.
  function strand(a){
    const spool=R(3,13,23,26,5,plum)+R(1,9,27,6,3,clay)+R(1,37,27,6,3,clay)+
      each(4,i=>L('M5 '+(18+i*5)+'l19 -3','#f9ddbe',1.6));
    const fabric=R(33,7,105,18,4,'#365880')+R(33,26,105,18,4,'#117067')+
      each(10,i=>C(39+i*10,11,1.7,cream)+L('M'+(38+i*10)+' 41l4-3',cream,1.6));
    const stitches=each(5,i=>{
      const holes=each(2,j=>C(j?6:-6,-8,2.6,dark)+C(j?6:-6,8,2.6,dark));
      const p=i===a.old?a.land:1;
      const out=ease(2*p),back=ease(2*p-1);
      const thread=(out?L('M-6-8l'+(12*out)+' '+(16*out),cream,4.3):'')+
        (back?L('M6-8l'+(-12*back)+' '+(16*back),cream,4.3):'')+
        (a.gems[i]?diamond(0,0,.93*back):'');
      return G(45+i*20,25,holes+(i<a.count?G(0,0,thread,0,1,1-.25*a.ripple(i)):''));
    });
    const end=43+20*Math.min(4,a.old+ease(3*a.land-2));
    const k=a.win;
    const needle=G(end+3+6*ease(3*a.land),9-a.stir*3+14*pulse(1.5*a.land),
      L('M-7 9L8-7',face,5)+L('M-7 9L8-7',sun,2.5)+C(8,-7,4,face)+C(8,-7,3,sun)+C(8,-7,1.4,face),
      18*a.stir*sin(a.t*10),1,1,a.old===5?0:a.count===5?1-ease(2*a.land):1);
    const knot='M0 0C-21-1-13-18 0 0C10-18 22-1 0 0M-1 0L-7 11M1 0L8 10';
    const bow=G(123,13,L(knot,face,5)+L(knot,sun,3.2),sin(k*6)*6,k);
    return G(15,27,G(-15,-27,spool),a.stir*12*sin(a.t*11)-a.wince*9)+
      L('M22 30Q29 36 39 17',plum,2.3)+G(0,25,G(0,-25,fabric+stitches),0,1,1-.16*a.wince)+needle+bow;
  }

  const drawings=[cousins,voyage,echoes,rings,strand];
  function frame(index,state,action='',t=0){
    const adding=['right','gem','save'].includes(action);
    const old=state.gems.length;
    const earned=adding&&t>=1;
    const count=old+Number(earned);
    const gems=earned?[...state.gems,action==='gem']:state.gems;
    const final=earned&&count===5;
    const age=t-1, land=clamp(age/.5);
    const a={old,count,t,action,n:state.leaves,gems,land,
      grow:earned&&action!=='right'&&state.leaves<5,
      win:final?pulse(age/1.5):0,
      ripple:i=>final?pulse((age-.18-.145*i)/.72):0,
      stir:adding?pulse(t):0,
      wince:action==='wrong'||action==='pass'?pulse(t/.46):0,
      pop:i=>i===old&&earned?ease(land)+.08*pulse(land):1
    };
    const glints=final||earned&&action==='gem'?each(4,i=>star(13+37*i,10+(i%2)*6,1.18*pulse((age-i*.11)/(final?1.1:.6)))):'';
    return foliage(a)+drawings[index](a)+glints;
  }
  return {frame,snips,token:G(133,82,leaf(true),43,.68)};
})();
