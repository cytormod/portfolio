'use client';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import body from '@/art/snaffler-body.webp';
import paw from '@/art/snaffler-paw.webp';
import { findBurrow, W } from '@/app/_lib/burrows';
import { breath, gold, unlockSound } from '@/app/_lib/sounds';

const REST = 1000;      // ms off screen between visits
const NEAR = 150;       // px at which it notices the mouse
const STEP = 28;        // px it moves away while peeking
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* How far it comes out: 100% is hidden behind the edge. */
const SHIFT = { up: n => `translateY(${n}%)`, hang: n => `translateY(${-n}%)`, right: n => `translateX(${-n}%)`, left: n => `translateX(${n}%)` };
const MOODS = {
  wave: { ms: 4200, steps: [[100, 0], [10, .11], [10, .9], [100, 1]] },
  shy: { ms: 4000, steps: [[100, 0], [50, .12], [50, .36], [100, .41], [100, .55], [56, .64], [56, .92], [100, 1]] },
};

export default function Snaffler({ ref, onCatch }) {
  const path = usePathname();
  const thief = useRef(null), dodge = useRef(null), mouse = useRef(null);
  const my = useRef({ timer: 0, right: true, asleep: false, last: '' });
  const [act, setAct] = useState(null);

  const next = useCallback(ms => {
    const m = my.current;
    clearTimeout(m.timer);
    if (m.asleep) return;
    m.timer = setTimeout(() => {
      const spot = !calm() && Math.random() < .65 && findBurrow(m.last);
      m.last = spot ? spot.key : '';
      setAct(spot ? { ...spot, kind: 'peek', mood: Math.random() < .65 ? 'wave' : 'shy', faceRight: spot.side === 'right' || (spot.side !== 'left' && Math.random() < .5) } : { kind: 'run' });
    }, ms);
  }, []);

  // Each page starts afresh, so it never stays behind something that is gone.
  useEffect(() => { const m = my.current; setAct(null); clearTimeout(m.timer); if (!path.startsWith('/admin')) next(4000); return () => clearTimeout(m.timer); }, [path, next]);

  useEffect(() => {
    const move = e => { mouse.current = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null; };
    const gone = () => { mouse.current = null; };
    const wake = ['pointerdown', 'keydown'];
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', gone);
    wake.forEach(w => addEventListener(w, unlockSound));
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', gone); wake.forEach(w => removeEventListener(w, unlockSound)); };
  }, []);

  useEffect(() => {
    if (!act) return;
    const el = thief.current, m = my.current;
    const run = act.kind === 'run';
    let right, move;
    if (run) {
      right = act.from ? act.from.right : m.right;
      m.right = !right;
      const start = act.from ? act.from.x : right ? -W : innerWidth, end = right ? innerWidth : -W;
      if (calm()) el.style.transform = `translateX(${innerWidth - W - 16}px)`;
      else {
        const speed = (innerWidth + W) / Math.max(8000, innerWidth * 9);
        move = el.animate([{ transform: `translateX(${start}px)` }, { transform: `translateX(${end}px)` }], { duration: Math.abs(end - start) / speed, fill: 'both' });
        if (act.from) move.playbackRate = 2;
      }
    } else {
      right = act.faceRight;
      const mood = MOODS[act.mood];
      move = el.animate(mood.steps.map(([n, offset]) => ({ transform: SHIFT[act.side](n), offset, easing: 'ease-in-out' })), { duration: mood.ms, fill: 'both' });
    }
    el.style.setProperty('--flip', right === (act.side !== 'hang') ? 1 : -1);
    if (move) move.onfinish = () => { setAct(null); next(REST); };
    const noise = setTimeout(() => { if (!calm()) (act.mood === 'shy' || Math.random() < .4 ? breath : gold)(); }, 450);

    // Mouse nearby: a peeking Snaffler leans away a little, a running one doubles its speed.
    const watch = setInterval(() => {
      const b = el.getBoundingClientRect(), p = mouse.current;
      const dx = p ? b.left + b.width / 2 - p.x : 0, dy = p ? b.top + b.height / 2 - p.y : 0, far = Math.hypot(dx, dy);
      const near = p && far < NEAR;
      if (run) { if (move) { const rate = near || act.from ? 2 : 1; if (move.playbackRate !== rate) move.updatePlaybackRate(rate); } }
      else if (dodge.current) dodge.current.style.translate = near && !calm() ? `${dx / (far || 1) * STEP}px ${dy / (far || 1) * STEP}px` : '0px 0px';
    }, 80);
    return () => { clearInterval(watch); clearTimeout(noise); if (move) { move.onfinish = null; move.cancel(); } };
  }, [act, next]);

  useImperativeHandle(ref, () => {
    const go = from => { my.current.asleep = false; clearTimeout(my.current.timer); setAct({ kind: 'run', from }); };
    return {
      wake: () => go(null),
      dash: (x, right) => go({ x, right }),
      sleep() { my.current.asleep = true; clearTimeout(my.current.timer); setAct(null); },
    };
  }, []);

  function caught() {
    const right = act.kind === 'run' ? !my.current.right : act.faceRight;
    onCatch(thief.current.getBoundingClientRect(), right);
    setAct(null);
    next(30000);
  }

  if (!act) return null;
  return (
    <div id="burrow" key={act.kind + act.left + act.top} className={act.kind === 'run' ? 'fixed run' : `${act.fixed ? 'fixed ' : ''}${act.side} ${act.mood}`} style={act.kind === 'run' ? undefined : { left: act.left, top: act.top }}>
      <button id="thief" ref={thief} type="button" onClick={caught} aria-label="Catch the Gilt Snaffler and see which article it took">
        <span className="dodge" ref={dodge}><span className="pose">
          <Image className="paw" src={paw} alt="" sizes="148px" />
          <Image src={body} alt="" sizes="148px" />
        </span></span>
      </button>
    </div>
  );
}
