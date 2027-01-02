// A few plucked notes. Each right answer adds one to a phrase that stays open, and the last one closes it. The deeper the root, the lower.
const Sound = (() => {
  let ctx = null; let on = true;
  const HOME = 196; // G3
  const at = (half) => HOME * 2 ** (half / 12);
  const out = () => {
    if (!on) return null;
    if (!ctx) { ctx = new AudioContext(); ctx.master = new GainNode(ctx, { gain: 0.5 }); ctx.master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx.master;
  };
  const pluck = (half, late = 0, loud = 0.3, long = 1.4) => {
    const to = out(); if (!to) return;
    const t = ctx.currentTime + late;
    for (const [times, share, last] of [[1, 1, long], [2, 0.35, long * 0.5], [3, 0.12, long * 0.25]]) {
      const gain = new GainNode(ctx, { gain: 0 }); gain.connect(to);
      gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(loud * share, t + 0.008); gain.gain.exponentialRampToValueAtTime(0.0001, t + last);
      const osc = new OscillatorNode(ctx, { type: 'triangle', frequency: at(half) * times }); osc.connect(gain); osc.start(t); osc.stop(t + last + 0.05);
    }
  };
  return {
    step: (n) => [[7], [7, 9], [7, 9, 14]][n].forEach((h, i) => pluck(h, i * 0.17)), // it hangs in the air
    miss: () => pluck(-7, 0, 0.22, 0.5),
    tug: () => pluck(-17, 0, 0.35, 0.4),
    home: () => { [7, 9, 14, 11].forEach((h, i) => pluck(h, i * 0.17)); [12, 0, -12].forEach((h) => pluck(h, 0.75, 0.3, 3)); }, // and comes home
    toggle: () => { on = !on; return on; },
  };
})();
