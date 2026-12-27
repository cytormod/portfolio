// Finds an edge on screen the Snaffler can come out from without covering any words or controls.
export const W = 148, H = 73;
const EDGES = [
  ['.door .view, .plate, .map, .case, .proof, .opening img, .answers li, .btn', ['up', 'left', 'right', 'hang']],
  ['.articles li, .reading li, .entry dl div, .stops li', ['up']], // these have a line along the top
  ['.band, footer', ['up']],
  ['nav', ['hang']],
];
const any = list => list[Math.floor(Math.random() * list.length)];
const hits = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

function occupied() {
  const boxes = [], range = document.createRange();
  const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, n => n.data.trim() && !n.parentElement.closest('script,style,#toast,#burrow') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT);
  const seen = r => { if (r.width && r.bottom > 0 && r.top < innerHeight) boxes.push(r); };
  while (words.nextNode()) { range.selectNodeContents(words.currentNode); for (const r of range.getClientRects()) seen(r); }
  document.querySelectorAll('.btn, main button, input, footer button, #toast.on').forEach(e => seen(e.getBoundingClientRect()));
  return boxes;
}

export function findBurrow(last) {
  const taken = occupied(), roof = document.querySelector('nav').getBoundingClientRect().bottom, wide = document.documentElement.clientWidth;
  const found = [];
  for (const [selector, sides] of EDGES) {
    const spots = [];
    for (const el of document.querySelectorAll(selector)) {
      const r = el.getBoundingClientRect(), fixed = el.tagName === 'NAV';
      if (r.bottom < 0 || r.top > innerHeight) continue;
      for (const side of sides) for (let i = 0; i < 4; i++) {
        const along = Math.random(), lying = side === 'up' || side === 'hang';
        const left = lying ? r.left + along * (r.width - W) : side === 'right' ? r.right : r.left - W;
        const top = side === 'up' ? r.top - H : side === 'hang' ? r.bottom : r.top + along * Math.max(0, r.height - H);
        const box = { left, top, right: left + W, bottom: top + H };
        if (left < 12 || box.right > wide - 12 || top < roof - 1 || box.bottom > innerHeight - 8 || taken.some(t => hits(box, t))) continue;
        spots.push({ side, fixed, left: left + (fixed ? 0 : scrollX), top: top + (fixed ? 0 : scrollY), key: selector + side });
      }
    }
    const fresh = spots.filter(s => s.key !== last);
    if (fresh.length) found.push(any(fresh));
  }
  return found.length ? any(found) : null;
}
