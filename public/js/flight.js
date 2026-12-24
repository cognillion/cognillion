// How a leaf falls: a thin plate in the air. The air hardly brakes it along its own plane, and very much across it. So a leaf that
// tips to one side shoots off that way, rises a little as the air turns it flat again, stops, tips over, and shoots back. Small
// gusts see to it that no two leaves fall alike.

const PULL = 521; // pixels per second, every second
const ALONG = 0.26; // how much the air brakes it along its plane,
const ACROSS = 14; // and across
const RIGHT = 0.00177; // how hard the air turns it flat, the faster it goes the harder,
const DRAG = 5.18; // and how much that turning is braked
const GUST = 30; // how hard the air pushes it about
const STEP = 1 / 120; // seconds

export class Flight {
  /** `chance()` gives a number from 0 to 1, as Math.random does. */
  constructor({ vx = 0, vy = 0, tilt = 0, chance = Math.random } = {}) {
    Object.assign(this, { x: 0, y: 0, vx, vy, tilt, chance }); // a tilt of 0 is flat, and it's in radians
    this.turn = 0; // how fast it's tipping
    this.gust = 0;
    this.roll = chance() * 6; // how far it has turned about its own length, which shows us its other side
    this.over = 0; // what is left of the time that has passed
  }

  pass(seconds) {
    for (this.over += seconds; this.over >= STEP; this.over -= STEP) this.step();
  }

  step() {
    const [c, s] = [Math.cos(this.tilt), Math.sin(this.tilt)];
    const u = this.vx * c + this.vy * s; // how fast it goes along its plane,
    const w = this.vy * c - this.vx * s; // and across
    this.gust += (-1.4 * this.gust + (this.chance() - 0.5) * GUST) * STEP;
    const along = PULL * s - ALONG * u;
    const across = PULL * c - ACROSS * w * (0.3 + Math.hypot(u, w) / 90);
    this.vx += (along * c - across * s + this.gust * 14 - this.x * 0.3) * STEP; // it stays more or less where it was
    this.vy += (along * s + across * c) * STEP;
    this.turn += (-RIGHT * u * w - DRAG * this.turn * (1 + 0.3 * Math.abs(this.turn)) + this.gust * 0.9) * STEP;
    this.tilt += this.turn * STEP;
    this.x += this.vx * STEP;
    this.y += this.vy * STEP;
    this.roll += (0.35 + Math.abs(u) * 0.008) * STEP;
  }
}
