'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

// The scene is painted twice: once dim, once fully lit behind a soft round mask.
// The light rests on the creature and follows the pointer, like a wand held up in the dark.
export default function Painting({ src, light = [70, 45], position = '78% 50%' }) {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current, hero = el.parentElement;
    if (!matchMedia('(pointer: fine)').matches) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = [...light], to = [...light], frame = 0;
    const step = () => {
      at = at.map((v, i) => v + (to[i] - v) * (calm ? 1 : .12));
      el.style.setProperty('--x', `${at[0]}%`);
      el.style.setProperty('--y', `${at[1]}%`);
      frame = Math.hypot(to[0] - at[0], to[1] - at[1]) > .1 ? requestAnimationFrame(step) : 0;
    };
    const aim = p => { to = p; frame ||= requestAnimationFrame(step); };
    const move = e => { const r = el.getBoundingClientRect(); aim([(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]); };
    const rest = () => aim(light);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', rest);
    return () => { cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', rest); };
  }, [light]);

  const img = { src, alt: '', fill: true, sizes: '100vw', quality: 85, placeholder: 'blur', style: { objectPosition: position } };
  return (
    <div className="painting" ref={box} aria-hidden="true" style={{ '--x': `${light[0]}%`, '--y': `${light[1]}%` }}>
      <Image {...img} alt="" className="dim" preload />
      <Image {...img} alt="" className="lit" loading="eager" />
    </div>
  );
}
