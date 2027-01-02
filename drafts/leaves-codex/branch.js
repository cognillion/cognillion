// All artwork lives in this drawing. The same geometry makes the stills and the live strip.
const Branch = (() => {
  const day = ['#426458','#5d9148','#8eb65d','#f6bd51','#976a25','#764f34','#b88450','#e4b87f','#faf6e7','#77978e','#235965','#378087','#fff4d9','#173e44','#dda147'];
  const night = ['#91b8a6','#85b96c','#badc80','#ffda81','#f9c666','#a37453','#d6a269','#f3ce92','#213e52','#89a89f','#42798b','#66a7ae','#fff0ce','#163442','#f4bb64'];
  const shear = '<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="-8" cy="-5" r="3.3"/><path d="M-5-3L0 0"/></g><path fill="currentColor" d="M-1 1L1-1 17 3Q10 5-1 1"/>';
  const scissors = '<g class="blade">'+shear+'</g><g transform="scale(1 -1)"><g class="blade">'+shear+'</g></g><circle r="1.5" fill="#ede9da" stroke="currentColor"/>';
  const group = (at, content, attr='') => '<g transform="'+at+'" '+attr+'>'+content+'</g>';
  const move = (x,y) => 'translate('+x+' '+y+')';
  const seq = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  function draw({leaves,found,goal,gem=[],end=false,used=false}, compact, dark, action='', id='b') {
    const [wood,green,lime,sun,honey,willow,reed,straw,shell,fleck,coat,wing,cream,ink,bill] = dark?night:day;
    const high = compact?45:90, base = compact?29:62;
    const full = found===goal, chance = !end&&!leaves&&!used&&!full;
    const ref = name => '<use href="#'+id+name+'"/>';
    const def = (name, art) => '<g id="'+id+name+'">'+art+'</g>';
    const path = (d,c) => '<path fill="'+c+'" d="'+d+'"/>';
    const line = (d,c,w) => '<path stroke="'+c+'" stroke-width="'+w+'" fill="none" d="'+d+'"/>';
    const dot = (x,y,r,c) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
    const blade = line('M0 0V-8','currentColor',2.2)+
      path('M0-4C-11-12-6-22 0-27C8-22 10-11 0-4','currentColor')+
      path('M0-5L0-26Q13-14 0-5','var(--lit)')+
      line('M0-4V-21M0-11L-3-15M0-14L3-18','#fffbe1',.85);
    const egg = '<path d="M-9-6C-9-13-4-22 0-22C5-22 9-13 9-6Q9 2 0 2T-9-6Z" fill="'+shell+'" stroke="'+fleck+'" stroke-width="1.5"/>'+
      dot(-3,-13,1.4,fleck)+dot(2,-16,1,fleck)+dot(3,-10,1.5,fleck);
    // A heart-shaped facial disk keeps the eyes distinct even at phone scale.
    const chick = path('M-12 2Q-14-6-11-15L-12-25Q-8-25-5-22Q0-24 5-22Q8-25 12-25L11-15Q14-6 12 2Z',coat)+
      path('M-9 2Q-10-4-6-9C-14-17-6-23 0-17C6-23 14-17 6-9Q10-4 9 2Z',cream)+
      path('M-11-10Q-6-8-8 1Q-15-1-11-10M11-10Q6-8 8 1Q15-1 11-10',wing)+
      path('M-2.8-11L0-12.6 2.8-11 0-7.5Z',bill)+
      line('M-4-5l1 1 1-1M2-5l1 1 1-1',reed,1.1);
    const awake = dot(-4.6,-13.3,2.35,ink)+dot(4.6,-13.3,2.35,ink)+
      dot(-4,-14,.75,cream)+dot(5.2,-14,.75,cream);
    const smile = line('M-7-12Q-5-16-2.7-12M2.7-12Q5-16 7-12',ink,1.8);
    const diamond = path('M0-27L4-22 0-17-4-22Z',sun)+path('M0-27V-17L-4-22Z',honey);
    const many = [0,1,2,3,4];
    const defs = def('leaf',blade)+(found<goal?def('egg',egg):'')+
      (found?def('chick',chick+(end||full?smile:awake)):'');
    const limb = compact?'M32 36C121 41 136 27 179 31S239 31 271 28':'M36 74C151 82 126 45 200 53Q239 56 271 38';
    const perch = line(limb,wood,compact?4.2:5.4);
    const xs = [151,177,205,231,258], ys = compact?[31,31,33,32,29]:[58,53,53,51,44];
    const angles = [16,26,18,25,17], scales=compact?[1,1.05,1.04,1.01,.98]:[1.26,1.32,1.36,1.3,1.32];
    const color = gold => 'style="color:'+(gold?honey:green)+';--lit:'+(gold?sun:lime)+'"';
    const spots = many.map(i=>{
      const at = move(xs[i],ys[i]);
      const tilt = 'rotate('+angles[i]+') scale('+scales[i]+')';
      const low = leaves===1&&i===0;
      const fresh = action==='grow'&&i===leaves-1;
      const rim = low?line('M-11-23l-3-3M-7-29l-1-4M12-24l4-3',honey,1.8):'';
      const nub = dot(0,0,compact?2.5:3,wood)+dot(0,0,1.1,straw);
      const on = group(tilt,group('translate(0)',ref('leaf'),fresh?'class="grow"':'')+(compact?'':rim),color(low))+
        (compact&&low?line('M-6-16l-3-2M-4-23l-1-3M14-16l3-2',honey,1.7):'');
      return group(at,i<leaves?on:nub);
    }).join('');
    const pitch = 27, mid=73, left=mid-(goal-1)*pitch/2;
    const width=goal*pitch+4, x=mid-width/2, H=compact?1:1.43;
    const nest = group(move(x,base)+' scale('+(width/140).toFixed(3)+' '+H+')',
      path('M0-3Q70 4 140-3Q133 14 72 13Q12 14 0-3Z',willow)+
      line('M2-2Q60 7 138-2M12 4Q38 9 91 5M54 9Q101 12 128 2',reed,3.4)+
      line('M10 1Q29 5 45 4M50 6Q85 6 113 1M89 9Q105 9 124 4M29 7L56 10',straw,1.8)+
      line('M43 2L65 8M104 3L85 9M18 2L28 6M123 1L112 6',willow,1.8));
    const back = line('M'+(x+6)+' '+base+'q'+(width/2-6)+' -6 '+(width-12)+' 0',willow,7);
    const birds = seq(goal,i=>{
      const angle = i>=found?[-8,6,-4,7,-5][i] : full||end?(i-(goal-1)/2)*-2.5 : [2,-3,4,-2,1][i];
      const scale = (compact?1:1.23)*[.97,1,.93,.99,.96][i];
      const y=base+(i%2===1?-1:1);
      const at=move(left+pitch*i,y)+' scale(.95 '+scale.toFixed(2)+')';
      const face = ref('chick')+(gem.includes(i)?diamond:'');
      const fresh = i===found-1&&['hatch','grow','gem'].includes(action);
      const tilt = 'rotate('+angle+' 0 -11)';
      const shellTop = '<path d="M-8-20Q0-35 8-20L4-22 1-19-3-22-5-19Z" fill="'+shell+'" stroke="'+fleck+'"/>';
      const hatch = fresh?'<g class="cap">'+shellTop+'</g>':'';
      return group(at,group(tilt, i<found?'<g class="bird '+(fresh?'new':action&&i===found-2&&action!=='loss'&&action!=='snip'?'peek':'')+'">'+face+'</g>'+hatch:ref('egg')));
    });
    const losing=action==='snip'||action==='loss';
    let fx='';
    if(losing){
      const i=leaves;
      const origin=move(xs[i],ys[i]);
      const cut=action==='snip';
      fx=group(origin,'<g class="fall">'+group('rotate('+angles[i]+') scale('+scales[i]+')',ref('leaf'))+'</g>'+
        (cut?group('translate(-11 -6) rotate(10)','<g class="cut">'+scissors+'</g>','color="'+(dark?cream:ink)+'"'):''),color(i===0));
    }
    // A gold three-way fork is only present for the once-per-round choice.
    const fork=chance?group(move(207,compact?32:52),line('M0 0V-16M0-2Q0-10-18-13M0-2Q0-10 18-13',honey,2.5)+
      dot(-18,-13,4,honey)+dot(0,-17,4,honey)+dot(18,-13,4,honey),'class="fork"'):'';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="276" height="'+high+'" viewBox="0 0 276 '+high+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+defs+'</defs>'+perch+spots+back+birds+nest+fork+fx+'</svg>';
  }
  return {draw,scissors};
})();
