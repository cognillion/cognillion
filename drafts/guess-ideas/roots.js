/* Both previews use the same SVG frame and the same animation clock. */
(() => {
  const {sin, cos, PI, min, max} = Math;
  const clamp = x => max(0, min(1, x));
  const ease = x => {
    const u = clamp(x);
    return u * u * (3 - 2 * u);
  };
  const pulse = x => sin(PI * clamp(x));
  const mix = (a, b, u) => a + (b - a) * u;
  const many = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
  const path = (d, fill, stroke = 'none', width = 1) =>
    '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
  const line = (d, color, width = 2) => path(d, 'none', color, width);
  const dot = (x, y, r, color) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>';
  const ellipse = (x, y, rx, ry, color) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + color + '"/>';
  const group = (x, y, angle, svg, size = 1, opacity = 1) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + size + ')" opacity="' + opacity + '">' + svg + '</g>';
  const gold = '#f2b745', cream = '#fff1c7', green = 'var(--leaf)', lit = 'var(--lit)', twig = 'var(--branch)';
  const stemGold = '#bb6e18', soil = '#754833', pale = '#e1a46e', bark = '#784b35';
  const leaf = (last = false) =>
    path('M0 0C-9-4-9-13 0-20C9-13 9-4 0 0Z', last ? gold : lit, last ? stemGold : twig, 1.4) +
    path('M0 0C-9-4-9-13 0-20Q-2-8 0 0', last ? stemGold : green) +
    line('M0-1V-15M0-7l-4-4M0-10l3-3', cream, 1.25);
  const sprig = (last, length = 8) => line('M0 0V-' + length, last ? stemGold : twig, 2.5) +
    group(0, -length, 0, leaf(last));
  const spark = path('M0-6Q2-1 6 0Q2 1 0 6Q-2 1-6 0Q-2-1 0-6Z', gold, stemGold, .8);
  const gem = path('M-8-3L-4-8H4L8-3L0 8Z', gold, stemGold, 1.5) +
    line('M-7-3H7M-4-3L0 7L4-3', cream, 1.7);
  const fall = (fromX, fromY, angle, age, last) => {
    const f = clamp(age / .73), u = ease(f);
    return group(mix(fromX, 134, u) + 13 * sin(PI * f), mix(fromY, 82, u) - 14 * pulse(f),
      mix(angle, 43, u) + 28 * pulse(f), sprig(last || f > .27), mix(1, .68, u));
  };
  const clueToken = group(134, 82, 43, sprig(true), .68);
  const drawStroke = (d, color, width, progress) =>
    '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + width +
    '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - clamp(progress)) + '"/>';
  const soilLine = line('M4 6Q38 3 71 6T132 6 194 6 266 6', '#bc8157', 2.5);
  const outlineRing = (x, y, rx, opacity) => group(x, y, 0,
    '<ellipse rx="' + rx + '" ry="' + rx * .34 +
    '" fill="none" stroke="#ecc27a" stroke-width="2.3"/>', 1, opacity);

  function glove(grip) {
    const open = 1 - grip;
    const outline = '#583524';
    const cuff = path('M-14-38H15L14-23H-13Z', '#315b6d', outline, 1.4) +
      path('M-18-30Q0-28 18-30L16-20Q0-18-16-20Z', '#17665b', '#224e43', 1.7) +
      many(8, i => line('M' + (-13 + i * 3.7) + ' -28v6', '#7acbab', 1.4));
    const palm = path('M-15-22L-19-8Q-23 5-10 8H13Q23 4 18-10L15-22Z', '#f2af48', outline, 1.7) +
      path('M-14-20L-17-12Q0-7 16-13L14-20Z', '#17665b');
    const fingers = many(4, i => {
      const d = i - 1.5;
      return group(d * (8.4 + open * 4), 1 + 1.3 * Math.abs(d), -d * 18 * open,
        path('M-4-7Q0-11 4-7V7Q0 12-4 7Z', '#f3b354', outline, 1.4) +
        path('M-3 3Q0 1 3 3V6Q0 10-3 6Z', '#b66a34'));
    });
    const thumb = group(16 + open * 7, -2, -open * 66,
      path('M-1-6Q7-6 6 2Q4 10-8 12Q-16 12-16 6Q-17 2-9 2L-5-2Z', '#f3b354', outline, 1.7) +
      line('M-11 6l4-2', '#ffe4a9', 1.6));
    return [palm + cuff, fingers + thumb];
  }

  // The root begins as a short taproot. The fifth lift opens the buried forks.
  const rootPath = [
    'M0 0C-3 8 7 14 1 26S2 37 1 44',
    'M0 8C-8 10-17 9-26 16S-43 22-54 21',
    'M2 15C12 13 29 10 36 14S50 23 59 20',
    'M0 23C-11 21-20 24-27 31S-48 34-56 39',
    'M2 27C16 27 30 29 37 37S51 39 56 44'
  ];
  const rootTwigs = [
    'M1 32Q-6 32-10 38M2 31q7 3 9 9',
    'M-27 16q-6-7-13-7M-40 21q-8 7-16 6',
    'M29 12q5-7 12-6M43 16q9-3 17 0',
    'M-26 30q-3-7-10-9M-41 35q-8-2-13 0',
    'M34 34q6-5 12-4M42 39q1 7 6 9'
  ];
  const rootMarks = [[0, 6], [-13, 11], [13, 15], [-14, 23], [27, 31]];
  const stemLayout = (i, n) => {
    const d = i - (n - 1) / 2;
    return [d * 16, -12 + 2 * Math.abs(d), d * 29];
  };

  function seedling(state, step) {
    const {n, leaves} = state;
    const {t, age, right, lost, grow, finish, rise, reveal, pull, pending} = step;
    const reach = pending ? ease(t / .28) : 0;
    const pinch = ease((t - .22) / .25);
    const first = .8 * pulse((t - .39) / .37);
    const second = ease((t - .77) / .22) * (1 - ease(age / .13));
    const strain = first + second;
    const wiggle = strain * sin(t * 27);
    const startY = [43, 36, 30, 25, 20, -9];
    const spring = right && age > 0 ? 5 * sin(age * 16) * ((1 - clamp(age / .51)) ** 2) : 0;
    const y = mix(startY[n], startY[min(5, n + 1)], rise) - strain * 4 - spring;
    const x = 134 + 3 * (second - first) + wiggle;
    const held = pinch * (1 - ease((age - (lost ? .47 : .34)) / .2));
    const bunch = held * (lost ? 1 - pull : 1);
    const exit = ease((age - (lost ? .58 : .45)) / .32);
    const wristX = x + (lost ? 42 * pull : 0);
    const gripY = y - 13 - 8 * strain - (lost ? 20 * pull : 0);
    const wristY = gripY - 45 * (1 - reach) - 37 * exit;
    const tilt = -9 * first + 8 * second + (lost ? 16 * pull : 0);
    const [back, front] = glove(held);
    const hand = art => group(wristX, wristY, tilt, art, 1, reach * (1 - exit));
    const previousSpread = n === 5 ? 1.18 : .32 + .09 * n;
    const spread = finish ? mix(previousSpread, 1.18, ease(age / .58)) : previousSpread;
    // The multiply applies only to the roots, so the glove and top stay in register.
    const roots = many(5, i => {
      const p = i < n ? 1 : i === n ? reveal : 0;
      if (!p && i) return '';
      const [mx, my] = rootMarks[i];
      return '<g transform="scale(' + spread + ' 1)">' +
        drawStroke(rootPath[i], '#9d5633', i === 0 ? 6 : 3.8, i === 0 ? 1 : p) +
        drawStroke(rootPath[i], '#eab46d', i === 0 ? 3.6 : 2.1, i === 0 ? 1 : p) +
        drawStroke(rootTwigs[i], '#ab6844', 1.8, ease((p - .3) / .7)) + '</g>' +
        group(spread * mx, my, 0, dot(0, 0, 4.3, '#965032') + dot(0, 0, 2.8, '#ffe4a1'), p);
    });
    const underground = '<svg y="-60" width="270" height="108" viewBox="0 -60 270 108" overflow="hidden">' +
      group(x, y, 0, roots) + '</svg>';
    const surface = 'M2 48Q16 43 39 44H109Q121 ' + (43 - 7 * strain) +
      ' 134 ' + (44 - 5 * strain) + 'Q147 ' + (43 - 7 * strain) + ' 159 44H230Q254 43 268 48';
    let art = underground + path(surface + 'V50H2Z', soil) +
      line(surface, '#bf845a', 2.3) + hand(back);
    if (first || second) art += group(0, 0, 0,
      line('M117 45l-4 2m38-2l5 2', '#ffd29a', 2.2), 1, strain);
    art += many(leaves + Number(grow > 0), i => {
      if (lost && i === leaves - 1) return '';
      const [dx, dy, angle] = stemLayout(i, leaves + grow - Number(lost) * pull);
      const lx = dx * (1 - .77 * bunch), ly = dy - bunch * (9 + strain * 7);
      const last = i === 0 && (leaves === 1 || lost && leaves === 2 && pull > .5);
      const recoilAge = age - i * .047;
      const sway = recoilAge > 0 ? sin(recoilAge * (lost ? 20 : 14)) *
        (1 - clamp(recoilAge / .61)) * (lost ? 25 : 14) : 0;
      return group(x, y, 0,
        line('M0 0Q' + (lx * .38 + sway * .11) + ' ' + (ly * .76) + ' ' + lx + ' ' + ly, last ? stemGold : twig, 2.75) +
        group(lx, ly, angle * (1 - .46 * bunch) + wiggle * 2 + sway, leaf(last)), i === leaves ? grow : 1);
    });
    art += ellipse(x, y, 5, 3, twig);
    if (lost && age < .53) {
      art += group(wristX + 7 * pull, gripY + 4 * pull, mix(26, 118, pull), sprig(leaves === 1, mix(8, 18, pull)));
    } else if (lost) {
      art += fall(wristX + 7, gripY + 4, 118, age - .53, leaves === 1);
    }
    art += hand(front);
    if (right && age >= 0) {
      const rip = ease(age / .36);
      art += outlineRing(x, 44, 9 + 32 * rip, .92 * (1 - rip));
      art += many(finish ? 15 : 7, i => {
        const time = clamp((age - i * .009) / (.55 + .045 * (i % 4)));
        const direction = i % 2 ? -1 : 1;
        const dx = direction * (8 + (18 + i * 2.7) * time);
        const dy = 44 - (11 + i % 5 * 5) * 4 * time * (1 - time);
        const crumb = path('M-2.9-1.2L1-2.5 3.2 0 1.8 2.1-2.4 1.5Z', i % 3 ? pale : '#975530', '#75472c', .55);
        return group(x + dx, dy, i * 89 + time * 150, crumb, 1 - time * .53, pulse(time));
      });
      const [mx, my] = rootMarks[n];
      const shimmer = pulse((age - .19) / .38);
      art += group(x + spread * mx, min(42, y + my), 0, spark, shimmer * 1.07, shimmer);
    }
    if (lost) art += group(wristX - 15, gripY + 1, -12,
      line('M-15-5l-9 0m13 4l-13 5m15-1l-6 7', '#d9a249', 2.4), 1, pulse(age / .32));
    if (finish) art += many(7, i => group(45 + 29 * i, 5 + 8 * cos(i * 2), 0,
      spark, pulse((age - .38 - i * .06) / .87)));
    return art;
  }

  const bridges = [
    ['M43 9C48 23 58 16 75 28', 62, 22],
    ['M222 9C217 23 205 18 192 28', 205, 22],
    ['M75 28C90 38 98 16 116 26', 95, 27],
    ['M192 28C174 40 164 17 151 26', 169, 27],
    ['M116 26C127 33 132 39 144 33Q151 30 151 26', 134, 33]
  ];
  const rootsOfTrees = [
    'M43 8C38 22 27 24 18 35M43 12Q39 28 53 39M68 25q-2 12 8 17M102 25q-4 12 4 17',
    'M222 8C225 20 241 21 252 34M222 11Q225 29 211 39M194 26q5 12-5 16M166 26q5 7 1 16'
  ];
  const canopy = path('M14-12Q6-27 23-29Q22-44 40-44Q51-50 64-38Q80-37 80-24Q93-17 81-8Q63-4 50-8Q23-1 14-12Z', green, twig, 1.2) +
    path('M18-25Q22-32 33-31Q36-42 49-41Q61-41 67-30Q75-29 76-23Q63-28 53-23Q41-28 32-22Q24-27 18-25Z', lit) +
    line('M40-12Q34-20 27-19M45-14Q55-25 64-20M57-12q9-4 18-3', '#a8d38b', 2);
  const blossoms = (x, y, color) => group(x, y, 0,
    many(5, i => dot(4 * cos(i * PI * .4), 4 * sin(i * PI * .4), 3.4, color)) + dot(0, 0, 2.5, '#cf6d34'));

  function handshake(state, step) {
    const {n, leaves} = state;
    const {t, age, right, lost, grow, finish, reveal, pull} = step;
    const seek = pulse((t - .08) / .43) + .8 * pulse((t - .55) / .56);
    const gust = lost ? pulse(age / .58) : 0;
    const swish = seek * sin(t * 28) + 4 * gust;
    const leftLean = 3 * swish, rightLean = -2 * swish;
    const ground = path('M1 8Q16 3 36 5H236Q255 5 269 8V47Q269 50 265 50H5Q1 50 1 47Z', soil) +
      soilLine + many(18, i => dot(11 + i * 14, 14 + (13 * i) % 30, 1 + .25 * (i % 2), '#916347'));
    let art = ground + rootsOfTrees.map(d => line(d, '#a77756', 2.2)).join('');
    art += bridges.map(([d, x, y], i) => {
      const p = i < n ? 1 : i === n ? reveal : 0;
      const progress = 1 - clamp((i + .3) / 5);
      const shimmer = finish ? pulse((age - .2 - progress * .52) / .55) : 0;
      if (!p) return dot(x, y, 2.7, '#a97852') +
        (n === i && seek > 0 ? group(x, y, 0, ellipse(0, 0, 6, 4, '#b68759') +
          dot(0, 0, 2.3, '#ffdd95'), seek) : '');
      return drawStroke(d, '#503225', 7.7, p) +
        drawStroke(d, shimmer > .35 ? '#ffedac' : '#f3b858', 5, p) +
        (p > .56 ? group(x, y, 0, dot(0, 0, 4.1, '#ffe6a4'), ease((p - .56) / .32)) : '');
    }).join('');
    const trunkLeft = path('M33 8Q41 1 39-15L33-26L36-28L45-18L52-28L57-26Q47-15 48-4Q49 4 54 8Z', '#85593d', '#4f3228', 1.2) +
      line('M42 4Q44-5 42-10', '#d4a16b', 2.5);
    art += group(43, 5, leftLean, group(-43, -5, 0, trunkLeft + canopy));
    const trunkRight = path('M213 8Q222 1 218-13L214-28L219-32L227-20L238-29L241-26Q232-17 230-7Q228 1 235 8Z', '#ac6947', '#4f3228', 1.3) +
      line('M228-11Q225-5 226 4', '#f0b780', 2.3);
    const branch = line('M165-15Q201-9 235-18Q244-21 260-18', twig, 3.3) + line('M223-17Q216-23 207-24', twig, 2.7);
    const branchLeaf = i => [166 + 21 * i, [-15,-13,-15,-18,-18][i], [-29,-17,0,15,28][i]];
    const leavesArt = many(leaves + Number(grow > 0), i => {
      if (lost && i === leaves - 1) return '';
      const [x, y, rot] = branchLeaf(i);
      const last = i === 0 && (leaves === 1 || lost && leaves === 2 && pull > .5);
      return group(x, y, rot + 3 * swish * (i % 2 ? 1 : -1), leaf(last), i === leaves ? grow : .95);
    });
    art += group(222, 5, rightLean, group(-222, -5, 0, trunkRight + branch + leavesArt));
    if (lost) {
      const [x, y, rot] = branchLeaf(leaves - 1);
      art += fall(x, y, rot, age, leaves === 1);
      art += group(138, -20, 0, line('M-14 4q22-7 48-4M0 11q19-4 33-2', 'var(--wave)', 2), 1, gust);
    }
    if (n === 5 || finish) {
      const p = n === 5 ? 1 : ease((age - .45) / .44);
      art += many(6, i => {
        const x = i < 3 ? 23 + i * 21 : 175 + (i - 3) * 33;
        const y = i < 3 ? [-21,-35,-25][i] : [-16,-26,-20][i - 3];
        return group(x, y, 0, blossoms(0, 0, i < 3 ? '#ffb9b0' : '#fff1c7'), p);
      });
      if (finish) art += many(6, i => group(24 + 44 * i, -5 - (i % 3) * 10, 0, spark, pulse((age - i * .07) / 1.13)));
    }
    if (right && reveal) art += group(bridges[n][1], bridges[n][2] - 10, 0, spark, pulse(age / .7));
    return art;
  }

  const suspense = 1.16;
  function illustration(draw, state, move = '', t = 0) {
    const age = t - suspense;
    const right = ['right', 'gem', 'save'].includes(move);
    const lost = ['wrong', 'clue'].includes(move) && age >= 0;
    const finish = right && state.n === 4 && age >= 0;
    const extraLeaf = ['gem', 'save'].includes(move) && state.leaves < 5;
    const step = {
      t, age, right, lost, finish, pending: !!move,
      windup: pulse(t / .58) + .65 * pulse((t - .56) / .6),
      rise: right ? ease(age / .4) : 0,
      reveal: right ? ease(age / .44) : 0,
      pull: ease(age / .15),
      grow: extraLeaf ? ease((age - .22) / .43) : 0
    };
    let art = draw(state, step);
    if (state.clue && !lost && (age < 0 || !right)) art += clueToken;
    if (move === 'gem' && age >= 0) art += group(150, -32, 0, gem, pulse(age / .85));
    return art;
  }

  const panels = [];
  const byId = id => document.getElementById(id);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  byId('reduce').checked = motion.matches;

  function panel({name, caption, beginning, ending, draw, compact = false}) {
    const el = byId('prototype').content.firstElementChild.cloneNode(true);
    const find = s => el.querySelector(s);
    const buttons = [...el.querySelectorAll('button[data-action]')];
    const previews = [...el.querySelectorAll('svg')];
    let state, pending, previous, raf;
    find('h2').textContent = name;
    find('.caption').textContent = caption;
    el.setAttribute('aria-label', name);
    el.id = name.toLowerCase().replace(/[^a-z]+/g, '-');
    el.classList.toggle('compact', compact);
    const jump = document.createElement('a');
    jump.href = '#' + el.id;
    jump.textContent = name;
    byId('ideas').append(jump);
    function paint(t) {
      const frame = illustration(draw, state, pending, t);
      for (const svg of previews) svg.innerHTML = frame;
    }
    function outcome(move, finds) {
      if (move === 'pass') return 'Round complete';
      if (move === 'clue') return 'A leaf for a clue';
      if (move === 'wrong') return draw === seedling ? 'One leaf slipped free' : 'A leaf became a clue';
      if (finds === 5) return ending;
      return move === 'gem' ? 'Hidden gem!' : beginning || 'Another relative found';
    }
    function update() {
      const he = byId('mirror').checked;
      const lastChance = state.leaves === 0 && !state.used;
      const ended = state.n === 5 || state.leaves === 0 && state.used;
      find('.count').textContent = state.n + ' found · ' + state.leaves + (state.leaves === 1 ? ' leaf' : ' leaves');
      find('.feedback').textContent = pending ? (pending === 'clue' ? 'Making a clue…' : 'Waiting for the reveal…') :
        state.n === 5 ? state.note : lastChance ? 'Last chance' : ended ? 'Round complete' : state.note;
      find('.scene').dir = he ? 'rtl' : 'ltr';
      find('.scene').lang = he ? 'he' : 'en';
      find('.detail').hidden = !byId('zoom').checked;
      find('[data-action="guess"]').textContent = he ? 'ניחוש' : 'Guess';
      find('[data-action="clue"]').textContent = he ? 'רמז' : 'Clue';
      find('.message').textContent = state.clue ? (he ? 'קול בכיס שלך' : 'A voice in your pocket') :
        (he ? 'מילה בעברית' : 'Try a guess');
      for (const b of buttons) {
        const key = b.dataset.action;
        b.disabled = !!pending || (key === 'replay' ? !previous : ended || lastChance && ['clue','gem'].includes(key));
      }
    }
    function settle() {
      if (!pending) return;
      cancelAnimationFrame(raf);
      const move = pending;
      pending = '';
      state.clue = ['wrong','clue'].includes(move);
      if (state.clue) {
        state.leaves--;
      } else if (move === 'pass') {
        state.used = true;
      } else {
        state.n++;
        if (move === 'save') state.used = true;
        if (move !== 'right') state.leaves = min(5, state.leaves + 1);
      }
      state.note = outcome(move, state.n);
      paint();
      update();
    }
    function play(move) {
      if (move === 'replay') {
        state = {...previous.state};
        move = previous.move;
      }
      if (move === 'guess') move = Math.random() < .5 ? 'right' : 'wrong';
      if (!state.leaves) move = ['save','right'].includes(move) ? 'save' : 'pass';
      previous = {state: {...state}, move};
      pending = move;
      if (byId('reduce').checked) return settle();
      update();
      paint(0);
      const start = performance.now();
      const speed = byId('slow').checked ? .45 : 1;
      const addsFind = ['right', 'gem', 'save'].includes(move);
      const tail = move === 'wrong' || move === 'clue' ? (draw === seedling ? 1.27 : .79)
        : state.n === 4 && addsFind ? 1.5 : .76;
      let announced = false;
      function animate(now) {
        const t = max(0, (now - start) * speed / 1000);
        if (t >= suspense + tail) return settle();
        paint(t);
        if (t >= suspense + .18 && !announced) {
          const misses = move === 'wrong' || move === 'clue';
          const fifth = addsFind && state.n === 4;
          find('.feedback').textContent = misses ? (draw === seedling ? 'The glove slipped' : 'A leaf came loose') :
            fifth ? 'Another relative found' : outcome(move, state.n + Number(addsFind));
          announced = true;
        }
        raf = requestAnimationFrame(animate);
      }
      raf = requestAnimationFrame(animate);
    }
    function reset(n) {
      cancelAnimationFrame(raf);
      pending = '';
      previous = undefined;
      state = {n, leaves: n === 4 ? 2 : 5, note: 'Ready', used: false, clue: false};
      update();
      paint();
    }
    for (const b of buttons) b.onclick = () => play(b.dataset.action);
    for (const b of el.querySelectorAll('[data-preset]')) b.onclick = () => reset(Number(b.dataset.preset));
    byId('roots').append(el);
    reset(0);
    panels.push({update, settle});
  }

  panel({
    name: 'Stubborn seedling', caption: 'Two tugs test how firmly a little sprout is rooted.',
    beginning: 'Up another step', ending: 'Look what was underground!', draw: seedling
  });
  panel({
    name: 'Underground handshake', caption: 'Two different trees reach toward each other beneath the soil.',
    beginning: 'The roots draw closer', ending: 'The roots meet!', draw: handshake
  });
  for (const scene of compactRootScenes({
    path, line, dot, ellipse, group, many, leaf, fall, drawStroke, spark, blossoms,
    ease, pulse, clamp, mix, gold, cream, green, lit, twig, stemGold
  })) panel({...scene, compact: true});
  function settings() {
    document.documentElement.classList.toggle('dark', byId('dark').checked);
    document.documentElement.classList.toggle('mirror', byId('mirror').checked);
    for (const p of panels) {
      if (byId('reduce').checked) p.settle();
      p.update();
    }
  }
  for (const input of document.querySelectorAll('.switches input')) input.onchange = settings;
  motion.onchange = () => {
    byId('reduce').checked = motion.matches;
    settings();
  };
  settings();
})();

