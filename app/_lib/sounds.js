// The Snaffler's noises are made in the browser, so there are no audio files to load or license.
// Browsers only allow sound after the visitor has clicked or typed, so it stays silent until then.
let cx = null, out = null;

let muted = false; // kept here too, in case the browser blocks storage

export function soundOn() {
  try { muted = localStorage.getItem('sound') === 'off'; } catch {}
  return !muted;
}
export function unlockSound() {
  if (!soundOn() || !window.AudioContext) return;
  if (!cx) {
    cx = new AudioContext();
    out = new GainNode(cx, { gain: .5 });
    out.connect(cx.destination);
  }
  if (cx.state === 'suspended') cx.resume();
}
// Off closes the audio itself, so anything still playing stops at once.
function silence() { cx?.close(); cx = out = null; }

export function setSound(on) {
  muted = !on;
  try { localStorage.setItem('sound', on ? 'on' : 'off'); } catch {}
  if (on) unlockSound(); else silence();
  window.dispatchEvent(new Event('soundchange'));
}
// Also follows the switch when it is used in another open tab.
export function watchSound(fn) {
  const other = e => { if (e.key === 'sound') { if (!soundOn()) silence(); fn(); } };
  addEventListener('soundchange', fn);
  addEventListener('storage', other);
  return () => { removeEventListener('soundchange', fn); removeEventListener('storage', other); };
}
const ready = () => cx && soundOn() && !document.hidden;

/* Coins clinking: a few bell-like partials per coin, dying away quickly. */
export function playGold(ctx, to, at, coins) {
  for (let i = 0; i < coins; i++) {
    const t = at + i * .075 + Math.random() * .05, f = 2300 + Math.random() * 1700, loud = .07 + Math.random() * .06;
    [[1, 1, .3], [1.52, .6, .2], [2.41, .35, .12]].forEach(([ratio, level, ring]) => {
      const tone = new OscillatorNode(ctx, { frequency: f * ratio }), g = new GainNode(ctx, { gain: 0 });
      g.gain.setValueAtTime(loud * level, t);
      g.gain.exponentialRampToValueAtTime(.0001, t + ring);
      tone.connect(g).connect(to);
      tone.start(t); tone.stop(t + ring);
    });
  }
}
/* Breathing: filtered noise. Quick sniffs in, then one soft breath out. */
export function playBreath(ctx, to, at) {
  const noise = new AudioBuffer({ length: ctx.sampleRate, sampleRate: ctx.sampleRate }), d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  [[0, .13, 1500, 2300, .28], [.2, .13, 1600, 2500, .32], [.48, .6, 1100, 550, .24]].forEach(([wait, long, from, to2, level]) => {
    const t = at + wait, src = new AudioBufferSourceNode(ctx, { buffer: noise, loop: true });
    const band = new BiquadFilterNode(ctx, { type: 'bandpass', frequency: from, Q: 1.4 }), g = new GainNode(ctx, { gain: 0 });
    band.frequency.setValueAtTime(from, t); band.frequency.linearRampToValueAtTime(to2, t + long);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + long * .4); g.gain.linearRampToValueAtTime(0, t + long);
    src.connect(band).connect(g).connect(to);
    src.start(t); src.stop(t + long);
  });
}
export const gold = (coins = 4) => { if (ready()) playGold(cx, out, cx.currentTime + .02, coins); };
export const breath = () => { if (ready()) playBreath(cx, out, cx.currentTime + .02); };
