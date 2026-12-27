'use client';
import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [label, setLabel] = useState('Copy address');
  async function copy() {
    try { await navigator.clipboard.writeText(email); setLabel('Copied'); }
    catch { setLabel('Select the address above to copy it'); }
    setTimeout(() => setLabel('Copy address'), 2500);
  }
  return <button type="button" className="btn ghost" onClick={copy}><span aria-live="polite">{label}</span></button>;
}
