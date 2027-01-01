'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Snaffler from './Snaffler';
import { flipLight } from '@/app/_lib/light';
import { gold } from '@/app/_lib/sounds';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const glow = () => document.documentElement.dataset.mode === 'lumos' ? '#a86a12' : '#a9f5dc';

const TYPING = 'textarea,input:not([type=checkbox],[type=file])', CLICK = 'a,button,select,summary,label,input,[role=button]';

/* Wand sparks on one canvas, and the star that stands in for the mouse pointer. Returns spark(x, y, count, power, colour). */
function useWand(ref) {
  const spark = useRef(() => {});
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d');
    let sparks = [], frame = 0, star = null;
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
      if (star) {
        // Light fill with a dark edge, so it shows on both the night and the parchment pages.
        const R = star.big ? 15 : 10, q = R * .22;
        cx.beginPath();
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? q * 1.4 : R; cx.lineTo(star.x + Math.cos(a) * d, star.y + Math.sin(a) * d); }
        cx.closePath();
        cx.lineJoin = 'round'; cx.lineWidth = 3; cx.strokeStyle = '#071513'; cx.stroke();
        cx.fillStyle = '#ffe9a8'; cx.fill();
      }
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
    const hide = on => document.documentElement.classList.toggle('star', on);
    const move = e => {
      const on = e.pointerType === 'mouse' && !calm();
      hide(on);
      star = on && !e.target.closest?.(TYPING) ? { x: e.clientX, y: e.clientY, big: !!e.target.closest?.(CLICK) } : null;
      if (on) spark.current(e.clientX, e.clientY, 1, .7);
      frame ||= requestAnimationFrame(tick);
    };
    const leave = () => { star = null; frame ||= requestAnimationFrame(tick); };
    fit();
    addEventListener('resize', fit);
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', fit); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); hide(false); };
  }, [ref]);
  return spark;
}

export default function Magic({ articles }) {
  const router = useRouter();
  const canvas = useRef(null), creature = useRef(null), seen = useRef(new Set());
  const spark = useWand(canvas);
  const [toast, setToast] = useState(null);

  const shown = toast?.id;
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setToast(null), toast.ms || 7000);
    return () => clearTimeout(t);
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps
  const say = useCallback(t => setToast({ ...t, id: Date.now() }), []);

  // Wherever the Snaffler is caught, the message shows at the bottom of the window.
  const caught = useCallback((box, right) => {
    if (seen.current.size === articles.length) seen.current.clear();
    const left = articles.filter(a => !seen.current.has(a.url)), found = left[Math.floor(Math.random() * left.length)];
    if (!found) return;
    seen.current.add(found.url);
    spark.current(box.left + box.width / 2, box.top + box.height / 2, 60, 6, '#e8b94f');
    gold(9);
    say({ article: found, ms: 14000, x: box.left, right });
  }, [articles, say, spark]);
  function revelio() {
    creature.current.dash(toast.x, toast.right);
    setToast(null);
  }
  function sleep() {
    creature.current.sleep();
    say({ text: 'The Snaffler is curled up in the case. Cast “Revelio” to wake it.' });
  }

  useEffect(() => {
    const spells = {
      lumos() { flipLight('lumos'); say({ text: 'Lumos. The whole scene is lit.' }); },
      nox() { flipLight('nox'); say({ text: 'Nox. Only your wand gives light now.' }); },
      revelio() { creature.current.wake(); },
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
    <Snaffler ref={creature} onCatch={caught} />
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
