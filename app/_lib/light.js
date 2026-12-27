export function flipLight(mode) {
  const root = document.documentElement;
  root.dataset.mode = mode || (root.dataset.mode === 'lumos' ? 'nox' : 'lumos');
  try { localStorage.setItem('mode', root.dataset.mode); } catch {}
}
export const readLight = `try{document.documentElement.dataset.mode=localStorage.getItem('mode')==='lumos'?'lumos':'nox'}catch{}`;
export const cast = spell => window.dispatchEvent(new CustomEvent('spell', { detail: spell }));
