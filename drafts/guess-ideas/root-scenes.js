/* The six compact scenes share the leaf branch. All art is drawn in SVG. */
const compactRootScenes = ({
  path, line, dot, ellipse, group, many, leaf, fall, drawStroke, spark, blossoms,
  ease, pulse, clamp, mix, gold, cream, green, lit, twig, stemGold
}) => {
  const {sin, cos, PI, min, max} = Math;
  const soil = '#784c35', soilDark = '#54392e', clay = '#cc9061', ink = '#233642';
  const rect = (x, y, w, h, r, color) => '<rect x="' + x + '" y="' + y + '" width="' + w +
    '" height="' + h + '" rx="' + r + '" fill="' + color + '"/>';
  const terrain = (width = 141) =>
    path('M2 45Q12 42 24 42H' + (width - 15) + 'Q' + (width - 7) + ' 42 ' + width + ' 46V49H2Z', soil) +
    line('M5 46Q14 43 25 43H' + (width - 10), clay, 2);
  const dust = (x, y, age, color, count = 6) => {
    const p = clamp(age / .48);
    if (p <= 0 || p >= 1) return '';
    return many(count, i => {
      const direction = i % 2 ? 1 : -1;
      return group(x + direction * (4 + i * 2.4) * ease(p), y + 7 * p - pulse(p) * (6 + (i % 3) * 4),
        i * 29 + 95 * p, rect(-2, -1.3, i % 2 ? 5 : 3.5, 2.7, .8, color), 1 - .52 * p, 1 - p);
    });
  };
  const ring = (x, y, age, color = gold) => {
    const p = clamp(age / .41);
    if (p <= 0 || p >= 1) return '';
    return group(x, y, 0, '<circle r="' + (3 + 13 * p) + '" fill="none" stroke="' + color +
      '" stroke-width="' + (2.6 - p) + '"/>', 1, 1 - ease(p));
  };
  const finale = (age, y = 12) => many(5, i =>
    group(13 + i * 28, y + 8 * sin(i * 3), 0, spark, pulse((age - i * .06) / .86)));
  const stepLevel = (i, state, step) => i < state.n ? 1 : i === state.n ? step.reveal : 0;
  const position = (i, shift) => [151 + 25 * i, [41,42,40,41,39][i] + shift, [12,22,12,22,14][i]];
  function leafBranch(state, step) {
    const {leaves} = state;
    const {t, age, windup, lost, pull, grow, finish} = step;
    const bend = 2 * windup + (lost ? 5 * pulse(age / .4) : 0);
    let art = line('M142 46Q175 ' + (38 + bend) + ' 206 43T266 39', twig, 3.25);
    art += many(5, i => {
      const [x, y, turn] = position(i, bend * (1 - i * .16));
      if (i >= leaves + Number(grow > 0) || lost && i === leaves - 1) {
        return dot(x, y, 2.2, twig) + dot(x, y, .9, 'var(--paper)');
      }
      const last = i === 0 && (leaves === 1 || lost && leaves === 2 && pull > .5);
      const angle = turn + windup * 7 * sin(t * 15 - i) + (finish ? 9 * pulse((age - i * .05) / .75) : 0);
      return group(x, y, angle, line('M0 0V-7', last ? stemGold : twig, 2.6) +
        group(0, -7, 0, leaf(last)), i === leaves ? grow : 1);
    });
    if (lost) {
      const [x, y, angle] = position(leaves - 1, -4);
      art += group(x - 8, y - 16, 0, line('M-13 1q6-4 16-3M-4 7q6-4 14-4', 'var(--wave)', 2),
        1, pulse(age / .38));
      art += fall(x, y, angle, age + .02, leaves === 1);
    }
    return art;
  }

  // Five sections of root lie beneath five tiles of earth.
  const digPaths = [
    'M9 30Q20 18 31 24', 'M31 24Q44 26 52 34', 'M52 34Q64 40 78 29',
    'M78 29Q91 16 104 24', 'M104 24Q119 37 133 26'
  ];
  const digRoots = ['M19 24q3 10-8 12','M41 28q6-9 14-10','M64 35q-4-7-9-9','M91 22q-2-8 4-11','M118 29q5 7 2 11'];
  const trowel = line('M3-6L30-25', '#664530', 7) +
    line('M16-16L31-26', '#af7144', 7) + line('M19-16L29-23', '#edbd83', 1.8) +
    path('M8-6L-3-11Q-13-7-15 4Q-6 7 7 2Z', '#b5d3d7', ink, 1.4) + line('M1-5L-9 1', '#f4fbec', 1.5);
  function dig(state, step) {
    const {n} = state;
    const {t, age, reveal, right, lost, finish, pending, windup} = step;
    const current = min(n, 4);
    const tx = 14 + current * 26;
    const reach = ease(t / .31);
    const pry = ease((t - .54) / .5);
    const recoil = lost ? pulse(age / .36) : 0;
    const retreat = ease((age - .29) / .3);
    const height = mix(-24, 18, reach) - 12 * pry + 11 * pulse((t - .35) / .28) - 13 * recoil - 20 * retreat;
    let art = rect(2, 16, 138, 33, 4, soil) + line('M5 46H136', clay, 1.8);
    art += many(5, i => {
      const p = stepLevel(i, state, step);
      const x = 5 + i * 26;
      const clump = path('M0 0H24L25 14 21 28H1L-1 16Z', i % 2 ? '#a7734c' : '#946441', soilDark, 1.25) +
        dot(6, 8, 1.9, clay) + dot(18, 19, 1.45, clay);
      if (!p) return group(x, 18 - (pending && current === i ? 2 * windup : 0), 0, clump);
      return drawStroke(digPaths[i], '#50322a', 9.5, p) + drawStroke(digPaths[i], '#e9b362', 5.5, p) +
        drawStroke(digRoots[i], '#d18b4b', 2.6, p) +
        group(x, 18 - 14 * p, -23 * p, clump, 1 - p * .7, 1 - p);
    });
    if (pending) art += group(tx + 6 * pry + 7 * recoil, height, -24 + pry * 15 + recoil * 32 + 20 * retreat,
      trowel, 1, reach * (1 - retreat));
    if (lost) art += group(tx + 16 * ease(age / .55), 20 - 16 * pulse(age / .56), 115 * ease(age / .56),
      path('M-5 0L-4-4 1-6 5-2 5 3-1 5Z', '#b1ac9a', soilDark, 1.6), 1, 1 - ease((age - .48) / .25));
    if (right || lost) art += dust(tx, 24, age, '#efbe83') + ring(tx, 24, age, '#ffe4ac');
    if (finish) art += finale(age);
    return art;
  }

  // The tape and the graft meet at the same joint. Each crown has its own silhouette.
  const grafts = [
    ['M68 30Q59 21 49 18L24 14',24,14,'#3d8a63'],
    ['M69 25Q87 18 107 17L126 13',126,13,'#5d799f'],
    ['M70 17Q55 9 52-6L40-12',40,-12,'#d38258'],
    ['M73 15Q86 7 91-8L101-13',101,-13,'#ad608a'],
    ['M71 15Q68 0 70-19',70,-19,'#8d9e40']
  ];
  const crowns = [
    path('M0 3Q-14-2-13-9Q-9-16-3-13Q4-21 10-13Q17-9 13-1Q8 4 0 3Z', '#31825d') +
      line('M-8-4L6-12M0-7L-2-11', '#9ed5a2', 1.7),
    path('M-13 1L-8-6-12-6-5-13-8-13 0-23 8-13 5-13 12-6 8-6 13 1Z', '#376d90') +
      line('M0 1V-15M0-5l-5-4M0-5l5-4', '#a6dbe0', 1.6),
    group(0,-7,0, dot(-6,0,7,'#d45b31') + dot(5,2,7,'#df7e3c') + dot(-7,-2,2,'#ffca80') +
      line('M0-6q0-5 3-7',twig,2.5)),
    group(0,-6,0, dot(-6,0,5.5,'#a15a96') + dot(6,0,5.5,'#b969a0') + dot(0,7,5.8,'#85477f') +
      path('M1-3Q-10-7-7-13Q2-15 3-6Q6-14 14-12Q14-6 3-3Z','#6eae6b')),
    blossoms(0,-8,'#eacb57')
  ];
  function graft(state, step) {
    const {n} = state;
    const {t, age, right, lost, finish, pending, windup} = step;
    const i = min(n, 4), [d, gx, gy] = grafts[i];
    const take = ease((age - .08) / .4);
    const wrap = pulse((t - .39) / .6);
    const withdraw = ease(age / .42);
    const trunk = path('M54 44Q64 36 64 16Q62 10 62 4L71 4Q77 12 77 25Q79 39 87 44Z',soil,soilDark,1.4) +
      line('M69 37Q72 28 70 18',clay,2.7);
    let art = terrain() + trunk;
    art += grafts.map(([branch, x, y], j) => {
      const p = stepLevel(j, state, step);
      if (!p) return dot(x, y - 3, 2.1, 'var(--muted)');
      const linger = j === n ? 1 + .21 * pulse(age / .53) : 1;
      const bloom = finish ? pulse((age - j * .1) / .8) : 0;
      return drawStroke(branch, soilDark, 6.1, p) + drawStroke(branch, clay, 3.1, p) +
        group(x, y - 3 * bloom, bloom * (j % 2 ? 11 : -11), crowns[j],
          p * linger + .14 * bloom) + (finish ? group(x+7,y-16,0,spark,bloom) : '');
    }).join('');
    if (pending) {
      const spool = ellipse(0, 0, 11, 8, '#f1d49b') + ellipse(0, 0, 6.5, 4.5, soilDark) +
        ellipse(0, -2, 4.8, 2, '#ba914e') + line('M-10 2q5 5 17 4', '#bb9259', 1.8);
      art += group(mix(gx + 14, 72 + 12 * sin(t * 11) * wrap, ease(t / .5)), 14 + 13 * wrap - 32 * withdraw,
        -15 + 55 * wrap, spool, .78, ease(t / .19) * (1 - withdraw));
      art += group(70, 24, 9 * windup, line('M-7 0Q0 6 9 1M-7 4q7 5 16 1', cream, 2.5),
        1, max(wrap, take * (1 - withdraw)));
    }
    if (right) art += ring(gx, gy - 7, age - .12) + dust(gx, gy, age - .13, '#f4cc81', 4);
    if (lost) art += group(76, 28 - 8 * pulse(age / .42), 24 * pulse(age / .53), 
      line('M-8 0q7 12 18-3', cream, 2.8), 1, pulse(age / .57));
    return art;
  }

  const scene = (name, caption, ending, draw) => ({
    name, caption, ending,
    draw(state, step) {
      return draw(state, step) + leafBranch(state, step);
    }
  });

  const islands = [13, 40, 67, 94, 124];
  const boat = path('M-12 1Q0 6 13 1L8 9H-8Z', '#914d34', soilDark, 1.4) +
    path('M0-16V0H-11Z', cream, '#9d6843', 1.2) + path('M2-10L11 0H2Z', '#d17b43');
  const bird = path('M-14 0Q-5-10 1-4Q8-9 13-2L8 0Q4 5-5 5Z', '#45758c', ink, 1.4) +
    path('M-5 0Q-5-10-14-10Q-8-2-5 0Z', '#8ebed1') + dot(8,-1,1,ink) +
    path('M12-1L17 1L12 2Z',gold);
  const seed = path('M-5 0Q-4-7 5-7Q7 1 1 5Q-4 6-5 0Z', '#bd7b37', soilDark, 1.7) +
    line('M-2 1L2-4','#ffe6a3',1.5);
  function journey(state, step) {
    const {n} = state;
    const {t, age, right, lost, finish, pending, reveal, windup} = step;
    const current = min(n, 4);
    const from = current === 0 ? 7 : islands[current - 1];
    const to = islands[current];
    const travel = ease(age / .47);
    const bounce = lost ? pulse(age / .59) : 0;
    const preparing = pending ? ease(t / .19) * (1 - ease(age / .5)) : 0;
    const carriers = [
      line('M-11-2q5-4 13-2M-17 4q9-3 12-3', 'var(--wave)', 2),
      line('M-12 7q5-4 10 0t10 0', 'var(--wave)', 2.8),
      bird, boat,
      line('M-13-3q8-5 18-4M-9 4q8-2 14-2', 'var(--wave)', 2)
    ];
    let art = line('M2 37q7-4 14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t14 0t12 0',
      'var(--wave)', 2.4) + line('M11 46q31-4 57 0t62-1', 'var(--blue)', 1.7);
    if (n === 5 || finish) {
      const completion = n === 5 ? 1 : ease((age - .43) / .57);
      art += drawStroke('M13 33Q24 45 40 34Q53 47 67 33Q80 47 94 33Q110 46 124 32',
        gold, 3.7, completion);
    }
    art += many(5, i => {
      const p = i < n ? 1 : i === n ? ease((reveal - .57) / .43) : 0;
      const x = islands[i], y = i % 2 ? 35 : 32;
      const crown = i % 2 ? path('M-9-8Q-3-21 0-22Q4-18 9-8Z','#436c92') :
        ellipse(0,-13,8,7,green) + ellipse(-2,-16,5.5,4,lit);
      return group(x, y, 0, ellipse(0,2,10,4,'#ac7752') + ellipse(0,0,8,2.6,'#c99461')) +
        group(x, y, 0, line('M0 0V-15',soil,3.1) + crown, p);
    });
    if (pending || n === 0) {
      const x = right ? mix(from, to, travel) - 4 * windup : from - 8 * bounce - 4 * windup;
      const y = 17 - 7 * preparing - 17 * pulse(travel) - 8 * bounce;
      const opacity = 1 - ease((age - .41) / .19);
      const carrier = carriers[current];
      art += group(x, y + (current === 3 ? 6 : 4), -16 * sin(t * 14) * preparing + 21 * bounce,
        carrier, .85, pending ? max(preparing, pulse(travel), bounce) : 0);
      art += group(x, y - (current === 2 && pending ? 6 : 1), 80 * travel - 35 * preparing + 40 * bounce,
        seed, 1 + .14 * windup, opacity);
    }
    if (right) art += ring(to, 32, age - .42) + (finish ? finale(age - .34, 5) : '');
    return art;
  }

  const amber = path('M4 26L17 6L48-2L101 0L128 9L141 24L132 45L113 49H22L6 42Z', '#a95c21', '#724220', 2) +
    path('M9 29L23 9L49 1L100 3L125 11L137 25L128 41L108 45H24L11 39Z', '#df9444') +
    path('M19 13L49 5L103 8L125 16L131 27L119 40L32 42L14 32Z', '#efb052') +
    path('M24 12L50 5L91 7L52 10L30 17Z', '#ffdb83') +
    line('M19 29L16 33L24 39M117 8l11 8', '#ffd479', 1.7);
  const fossilAt = [[25,32,-18],[49,35,11],[71,32,-9],[94,36,19],[115,31,-13]];
  const brush = line('M3-5L25-19', '#8a4d29', 7.5) + line('M8-8L24-18', '#f8c888', 2.3) +
    path('M3-7L-6-7L-11 3L-3 8L6-3Z', '#264d59', soilDark, 1.3) +
    path('M-7-2Q-11 0-17 9L-9 12L0 4Z', '#fff0bf', '#ac7f4b', 1.3) +
    line('M-10 2l-4 6M-6 3l-5 6', '#a87849', 1.3);
  function amberTree(state, step) {
    const {n} = state;
    const {t, age, right, lost, finish, pending, windup} = step;
    const i = min(n, 4), [x, y] = fossilAt[i];
    const swab = ease((t - .26) / .56);
    const skip = lost ? pulse(age / .43) : 0;
    const departure = ease((age - .18) / .45);
    let art = amber;
    art += many(9, j => dot(18 + j*13, 12 + (j*19)%24, 1.15 + j%2 * .5, '#d2893b'));
    if (n === 5 || finish) {
      const p = n === 5 ? 1 : ease((age - .28) / .56);
      art += drawStroke('M66 42Q66 37 71 32M67 39Q49 39 25 32M49 38L49 35M70 37Q90 41 115 31M91 37L94 36',
        '#36704b', 2.6, p);
    }
    art += fossilAt.map(([lx, ly, turn], j) => {
      const p = stepLevel(j, state, step);
      if (!p) return group(lx, ly-10, 0, ellipse(0, 0, 6, 3.5, '#c48134'));
      const awake = state.n === 5 ? 1 : finish ? ease((age - .42 - j*.08) / .32) : 0;
      const fossil = path('M0 0C-8-4-10-15 0-22C10-15 9-6 0 0Z', '#9c521e', '#773d17', 1.6) +
        line('M0 2V-17M0-6l5-5M0-11l-4-4', '#ffe5a5', 1.4);
      return group(lx, ly, turn * (1 - awake * .3), fossil, .88 * p, 1 - awake) +
        group(lx, ly, turn * .7, leaf(false), awake);
    }).join('');
    if (pending) art += group(x-14 + 29*swab + 12*skip, y - 16 + 5*windup - 24*departure - 5*skip,
      13 - 28*swab + 24*skip, brush, 1, ease(t/.22) * (1-departure));
    if (right || lost) art += dust(x,y-12,age,'#ffe9ae',7);
    if (right) art += ring(x,y-9,age,'#fff2c6');
    if (finish) art += finale(age-.23, 4);
    return art;
  }

  const forks = [
    ['M0 3Q-5 12-22 20L-35 25', 'M-22 20L-25 8M-27 22l-12-4'],
    ['M2 9Q11 17 29 20L43 29', 'M28 20l7-9M34 24l18-1'],
    ['M0 19Q-9 29-27 34L-48 36', 'M-27 34l-11-9M-33 35l-9 8'],
    ['M0 24Q16 30 31 39L46 42', 'M28 37l9-11M35 40l8 9'],
    ['M-1 22Q-7 37-2 48', 'M-4 36l-11 6M-4 42l7 5']
  ];
  function upsideDown(state, step) {
    const {n} = state;
    const {age, right, lost, finish, windup, pending} = step;
    const rotate = n === 5 ? 1 : finish ? ease((age-.36)/.7) : 0;
    const bounce = lost ? pulse(age / .52) : 0;
    const shadow = 1 - .4 * pulse(rotate);
    let art = ellipse(70,46,55,3.8,'#b88256');
    const trunk = path('M-7 8Q-3 2-5-10L-13-18L-10-20L0-14L10-22L14-19Q3-10 5 1L8 8Z',
      '#a66947',soilDark,1.35) + line('M0-8Q-2 0 1 5', '#edb36c', 1.9);
    const crown = path('M-26-13Q-31-24-19-26Q-18-35-5-33Q4-38 12-32Q24-34 26-24Q35-16 24-10Q9-6-3-12Q-21-7-26-13Z',
      green, twig,1.3) + path('M-24-22Q-17-29-9-25Q-3-34 9-30L19-24Q7-26 0-21Q-8-25-17-19Z',lit);
    const tree = trunk + crown + forks.map(([fork, tips], i) => {
      const p = stepLevel(i, state, step);
      const shoot = group(i%2 ? 5 : -5, 11+i*3, 0, dot(0,0,2,'#be855b'));
      if (!p) return shoot;
      return drawStroke(fork, '#935b37', 5.4, p) + drawStroke(fork, '#e3ae63',3.4,p) +
        drawStroke(tips, '#b67c48',2.2,p);
    }).join('');
    art += group(70, 10 - 10*pulse(rotate)-2*windup, 180*rotate - 8*windup + 13*bounce, tree, .76 + .07*pulse(rotate), shadow);
    if (n===5 || finish) {
      const p = n===5 ? 1 : ease((rotate-.56)/.44);
      art += many(5, i => group([41,104,29,100,73][i],[-15,-14,-24,-27,-28][i],0,
        blossoms(0,0,i%2 ? '#f8b785' : '#e9cc76'),p));
    }
    if (pending) art += group(70,35,0,line('M-31 3q12 6 26 5m14 0q18-1 29-5',clay,2),
      1,max(.7*windup,pulse(rotate)));
    if (right) art += ring(71,31,age) + (finish ? finale(age-.35, 2) : '');
    return art;
  }

  const stump = path('M2 40Q1 21 13 17L124 13Q140 17 140 34Q138 46 123 47L13 48Z', '#945734',soilDark,1.4) +
    path('M13 18Q20 11 41 12L124 12Q136 15 136 21L124 25H21Z','#bf8752') +
    line('M9 40q16 5 29 0m63 0q21 3 31-2M14 20q23-7 51-5', '#d89b62',1.8);
  const critterColors = ['#b07855','#b1bacc','#d19961','#8fbcb0','#a287af'];
  function passenger(i) {
    const coat = critterColors[i];
    const ears = [
      dot(-6,-6,4,coat)+dot(6,-6,4,coat),
      ellipse(-4,-9,3,7,coat)+ellipse(4,-9,3,7,coat),
      path('M-8-3L-9-12L0-6L9-12L8-3Z',coat),
      dot(-6,-5,4.5,coat)+dot(6,-5,4.5,coat),
      ellipse(-5,-8,4,5.5,coat)+ellipse(5,-8,4,5.5,coat)
    ][i];
    return ears+ellipse(0,0,9,8,coat)+ellipse(0,3,5,3.8,cream)+
      dot(-3,-2,1.55,ink)+dot(3,-2,1.55,ink)+dot(0,2,1.45,ink);
  }
  const squirrel = path('M7 0Q20-12 11-23Q17-31 23-23Q33-11 18 2Z','#c0723f','#6b442d',1.35) +
    line('M18-19q7 8-4 15','#ecad71',1.7) +
    ellipse(6,-2,9,7,'#a85c36') + ellipse(-3,-5,8,7,'#c77d49') +
    path('M-3-10L1-18L5-9Z','#a25832') + ellipse(-8,-3,4.5,3.1,cream) +
    dot(-5,-6,1.8,ink) + dot(-11,-4,1.8,ink);
  function passengers(state, step) {
    const {n} = state;
    const {t, age, right, lost, pending, finish, windup} = step;
    const current = min(n,4), x = 16+current*27;
    const sneak = pending ? ease(t/.37) : 0;
    const recoil = lost ? pulse(age/.44) : 0;
    const flee = ease((age-.45)/.36);
    let art = stump;
    art += many(5,i=>{
      const cx = 16+i*27, cy = i%2 ? 33 : 31;
      const p = stepLevel(i,state,step);
      const hop = finish ? pulse((age-i*.09)/.86) : 0;
      return ellipse(cx,cy,11.5,11.2,'#4f372e') +
        ellipse(cx,cy+7,9,3,'#c08b5e') +
        (p ? group(cx,cy+8*(1-p)-12*hop, 8*hop*(i%2?1:-1),passenger(i),.75+.22*p) :
          group(cx,cy+1,0,dot(-3,0,1.6,'#c1a383')+dot(3,0,1.6,'#c1a383'),1,.46+.25*windup));
    });
    art += group(x+mix(17,5,sneak)+15*recoil, 13-5*windup-15*recoil-12*flee,
      -16*windup+32*recoil,squirrel,.85,1-flee);
    if (right) art += ring(x,30,age);
    if (lost) art += group(x+13,10,0,spark,pulse(age/.4));
    if (finish) art += finale(age, 0);
    return art;
  }

  return [
    scene('Archaeological dig', 'A trowel works loose a buried root, one patch of soil at a time.', 'The whole root is uncovered!', dig),
    scene('Grafted tree', 'Different branches take hold on a common trunk.', 'Five branches, one tree!', graft),
    scene('Migrating seed', 'A seed catches a ride and takes root on a new shore.', 'The island roots connect!', journey),
    scene('Tree in amber', 'A brush uncovers five leaves inside a piece of amber.', 'The fossil turns green!', amberTree),
    scene('Upside-down tree', 'Five roots slowly reveal the shape of another crown.', 'The roots become a crown!', upsideDown),
    scene('Tree’s secret passengers', 'A squirrel checks five holes in a hollow log.', 'Everyone is out!', passengers)
  ];
};

