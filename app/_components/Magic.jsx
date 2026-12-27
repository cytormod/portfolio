'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import snaffler from '@/art/snaffler.webp';
import { articles } from '@/app/_lib/articles';
import { flipLight } from '@/app/_lib/light';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const glow = () => document.documentElement.dataset.mode === 'lumos' ? '#a86a12' : '#a9f5dc';

/* Wand sparks on one canvas. Returns spark(x, y, count, power, colour). */
function useWand(ref) {
  const spark = useRef(() => {});
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d');
    let sparks = [], frame = 0;
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    const tick = () => {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter(p => (p.life -= .024) > 0);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += .05;
        cx.globalAlpha = p.life; cx.fillStyle = p.colour;
        cx.beginPath(); cx.arc(p.x, p.y, p.r * p.life + .3, 0, 6.283); cx.fill();
      }
      cx.globalAlpha = 1;
      frame = sparks.length ? requestAnimationFrame(tick) : 0;
    };
    spark.current = (x, y, n, power, colour = glow()) => {
      if (calm()) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283, v = Math.random() * power;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .3, life: 1, r: 1 + Math.random() * 2.2, colour });
      }
      sparks = sparks.slice(-260);
      frame ||= requestAnimationFrame(tick);
    };
    const move = e => { if (e.pointerType === 'mouse') spark.current(e.clientX, e.clientY, 1, .7); };
    fit();
    addEventListener('resize', fit);
    addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', fit); removeEventListener('pointermove', move); };
  }, [ref]);
  return spark;
}

export default function Magic() {
  const router = useRouter();
  const canvas = useRef(null), thief = useRef(null), seen = useRef(new Set());
  const spark = useWand(canvas);
  const [toast, setToast] = useState(null);
  const [out, setOut] = useState(false);
  const run = useRef({ timer: 0, right: true, asleep: false, dash: null });

  const plan = useCallback(ms => {
    clearTimeout(run.current.timer);
    if (!run.current.asleep) run.current.timer = setTimeout(() => setOut(true), ms);
  }, []);

  const shown = toast?.id;
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setToast(null), toast.ms || 7000);
    return () => clearTimeout(t);
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps
  const say = useCallback(t => setToast({ ...t, id: Date.now() }), []);

  useEffect(() => { plan(6000); const r = run.current; return () => clearTimeout(r.timer); }, [plan]);

  // Walk across the bottom of the window, then plan the next trip.
  useEffect(() => {
    if (!out) return;
    const el = thief.current, r = run.current, w = el.offsetWidth;
    if (calm()) { el.style.transform = `translateX(${innerWidth - w - 16}px)`; return; }
    const dash = r.dash; // set by "Revelio" after a catch: carry on from that spot at double speed, once
    r.dash = null;
    const right = dash ? dash.right : r.right;
    const from = dash ? dash.x : right ? -w : innerWidth, to = right ? innerWidth : -w;
    el.style.setProperty('--flip', right ? 1 : -1);
    r.right = !right;
    const speed = (innerWidth + w) / Math.max(8000, innerWidth * 9) * (dash ? 2 : 1); // px per ms
    const walk = el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: Math.abs(to - from) / speed, fill: 'both' });
    walk.onfinish = () => { setOut(false); plan(1000); };
    return () => { walk.onfinish = null; walk.cancel(); };
  }, [out, plan]);

  function caught() {
    const b = thief.current.getBoundingClientRect();
    if (seen.current.size === articles.length) seen.current.clear();
    const left = articles.filter(a => !seen.current.has(a.slug)), found = left[Math.floor(Math.random() * left.length)];
    seen.current.add(found.slug);
    spark.current(b.left + b.width / 2, b.top + 20, 60, 6, '#e8b94f');
    setOut(false);
    say({ article: found, ms: 14000, x: b.left, right: !run.current.right });
    plan(30000);
  }
  function revelio() {
    if (!out) run.current.dash = { x: toast.x, right: toast.right };
    clearTimeout(run.current.timer);
    setToast(null);
    setOut(true);
  }
  function sleep() {
    run.current.asleep = true;
    clearTimeout(run.current.timer);
    setOut(false);
    say({ text: 'The Snaffler is curled up in the case. Type “revelio” to wake it.' });
  }

  useEffect(() => {
    const spells = {
      lumos() { flipLight('lumos'); say({ text: 'Lumos. The whole scene is lit.' }); },
      nox() { flipLight('nox'); say({ text: 'Nox. Only your wand gives light now.' }); },
      revelio() { run.current.asleep = false; clearTimeout(run.current.timer); setOut(true); },
      accio() { router.push('/contact#cv'); say({ text: 'Accio CV. Both versions are on this page.' }); },
    };
    const doSpell = s => { spark.current(innerWidth / 2, innerHeight / 2, 70, 7); spells[s](); };
    let typed = '';
    const key = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length > 1 || e.target.closest?.('input,textarea')) return;
      typed = (typed + e.key.toLowerCase()).slice(-10);
      for (const s in spells) if (typed.endsWith(s)) { typed = ''; doSpell(s); break; }
    };
    const cast = e => doSpell(e.detail);
    addEventListener('keydown', key);
    addEventListener('spell', cast);
    return () => { removeEventListener('keydown', key); removeEventListener('spell', cast); };
  }, [router, say, spark]);

  return <>
    <canvas id="wand" ref={canvas} aria-hidden="true" />
    {out && (
      <button id="thief" ref={thief} type="button" onClick={caught} aria-label="Catch the Gilt Snaffler and see which article it took">
        <Image src={snaffler} alt="" width={148} height={73} />
      </button>
    )}
    <div id="toast" role="status" className={toast ? 'on' : ''}>
      {toast?.text}
      {toast?.article && <>
        <b>Caught!</b> It had pocketed an article: <a href={toast.article.url}>{toast.article.title}</a>
        <button type="button" onClick={revelio}>Revelio</button>
        <button type="button" onClick={sleep}>Let it sleep</button>
      </>}
    </div>
  </>;
}
