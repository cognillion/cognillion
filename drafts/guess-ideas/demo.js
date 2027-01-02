(() => {
  const ideas = [
    ['Family resemblance', 'Five strangers inherit the same curly moustache.'],
    ['Borrowed winds', 'One word catches a new wind at each port.'],
    ['Sound shift', 'A soft curve becomes a sharp beat as it travels.'],
    ['Tree time', 'A woodpecker taps back through the centuries.'],
    ['Common thread', 'A needle joins two very different patterns.']
  ];
  const presets = [[0,5],[3,3],[4,1],[5,2]];
  const clues = [
    ['A voice in your pocket','קול בכיס שלך'],['A seat on a horse','מושב על גב הסוס'],
    ['A tiny weight','משקל זעיר'],['A gathering of spirits','מפגש עם רוחות'],
    ['A pain in the head','כאב ראש'],['A place to sit','מקום לשבת']
  ];
  const $ = id => document.getElementById(id);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  $('reduce').checked = motion.matches;
  function panel([name,description], index) {
    const card = $('demo').content.firstElementChild.cloneNode(true);
    const find = s => card.querySelector(s);
    const [small,large] = card.querySelectorAll('.picture');
    const buttons = Object.fromEntries([...card.querySelectorAll('button')].map(b=>[b.dataset.act,b]));
    card.setAttribute('aria-label',name);
    find('h2').textContent=name;
    find('.caption').textContent=description;
    let s, active, request;
    function draw(t=0) {
      const markup = Art.frame(index,s,active,t);
      const token = s.clue>=0 && !['clue','wrong'].includes(active) ? Art.token : '';
      small.innerHTML=markup+token;
      if ($('zoom').checked) large.innerHTML=markup+token;
    }
    function label(landed=false) {
      const he=$('mirror').checked;
      const text=(en,rtl)=>he?rtl:en;
      const n=s.gems.length+Number(landed);
      const leaves=Math.min(5,s.leaves+Number(landed&&active!=='right'));
      const chance=leaves===0&&!s.used&&n<5;
      const over=n===5||(!leaves&&s.used);
      const count=n+' found · '+leaves+(leaves===1?' leaf':' leaves');
      find('.count').textContent=count;
      small.setAttribute('aria-label',name+', '+count);
      find('.scene').dir=he?'rtl':'ltr';
      find('.scene').lang=he?'he':'en';
      buttons.clue.innerHTML=Art.snips()+text('Clue','רמז');
      buttons.right.textContent=text('Right guess','ניחוש נכון');
      for(const [key,b] of Object.entries(buttons)){
        b.disabled=key!=='reset' && (!!active||over||chance&&['clue','gem'].includes(key));
      }
      find('.message').textContent =
        chance ? text('Last chance','הזדמנות אחרונה') :
        over ? (n===5?text('Family complete!','המשפחה הושלמה!'):text('Round complete','הסיבוב הסתיים')) :
        s.clue>=0 ? clues[s.clue][he?1:0] :
        text('An English word','מילה בעברית');
    }
    function reset(which) {
      cancelAnimationFrame(request);
      const [n,leaves]=presets[which];
      s={gems:Array(n).fill(false),leaves,used:false,clue:-1};
      active='';
      label(); draw();
    }
    function settle() {
      if(!active)return;
      cancelAnimationFrame(request);
      if(active==='clue'||active==='wrong'){
        s.leaves--;
        s.clue=(s.clue+1)%clues.length;
      } else if(active==='pass') {
        s.used=true;
      } else {
        s.gems.push(active==='gem');
        if(active==='save')s.used=true;
        if(active!=='right')s.leaves=Math.min(5,s.leaves+1);
        s.clue=-1;
      }
      active='';
      label(); draw();
    }
    function play(key) {
      if(key==='reset')return reset(0);
      if(active||buttons[key].disabled)return;
      active=s.leaves?key:(key==='right'?'save':'pass');
      if($('reduce').checked)return settle();
      label();
      const duration=active==='pass'?460:active==='wrong'?1120:active==='clue'?1420:
        s.gems.length===4?2500:active==='gem'?1950:1600;
      const start=performance.now();
      let landed=false;
      function tick(now) {
        const ms=Math.max(0,now-start);
        if(ms>=duration)return settle();
        if(!landed && ms>=1000 && ['right','gem','save'].includes(active)){
          landed=true;
          label(true);
        }
        draw(ms/1000);
        request=requestAnimationFrame(tick);
      }
      request=requestAnimationFrame(tick);
    }
    for(const [key,b] of Object.entries(buttons))b.onclick=()=>play(key);
    $('gallery').append(card);
    reset(1);
    return {reset,settle,label,refresh(){if(!active)draw()}};
  }
  const panels=ideas.map(panel);
  function settings(){
    for(const key of ['dark','zoom','mirror'])document.documentElement.classList.toggle(key,$(key).checked);
    for(const p of panels){
      if($('reduce').checked)p.settle();
      p.label(); p.refresh();
    }
  }
  document.querySelectorAll('input').forEach(el=>el.onchange=settings);
  motion.addEventListener('change',()=>{$('reduce').checked=motion.matches;settings()});
  document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>panels.forEach(p=>p.reset(+b.dataset.set)));
  settings();
})();
