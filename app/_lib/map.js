// Draws the part of the world that holds every place, from Natural Earth outlines (public domain).
import world from '@/content/world.json';

const W = 1000, H = 560;
// Same projection as content/world.json: Web Mercator, 20 units per degree of longitude.
const project = (lat, lng) => [lng * 20, -Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI * 20];
const pairs = flat => Array.from({ length: flat.length / 2 }, (_, i) => [flat[i * 2], flat[i * 2 + 1]]);

// Sutherland-Hodgman: cut a shape to the window, one side at a time.
function clip(points, [x0, y0, x1, y1]) {
  for (const [axis, edge, sign] of [[0, x0, 1], [0, x1, -1], [1, y0, 1], [1, y1, -1]]) {
    const inside = p => (p[axis] - edge) * sign >= 0, out = [];
    points.forEach((b, i) => {
      const a = points.at(i - 1);
      if (inside(a) !== inside(b)) { const t = (edge - a[axis]) / (b[axis] - a[axis]); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
      if (inside(b)) out.push(b);
    });
    points = out;
    if (!points.length) break;
  }
  return points;
}

// shortcut: the window never wraps past 180 degrees, change this if places lie on both sides of the Pacific.
export function buildMap(places) {
  const spots = places.map(p => project(p.lat, p.lng)), xs = spots.map(p => p[0]), ys = spots.map(p => p[1]);
  const w = Math.max((Math.max(...xs) - Math.min(...xs)) * 1.4, (Math.max(...ys) - Math.min(...ys)) * 1.55 * W / H, 300), h = w * H / W;
  const x0 = (Math.max(...xs) + Math.min(...xs) - w) / 2, y0 = (Math.max(...ys) + Math.min(...ys) - h) / 2, k = W / w;
  const at = ([x, y]) => [Math.round((x - x0) * k * 10) / 10, Math.round((y - y0) * k * 10) / 10];
  const box = [x0 - 9 / k, y0 - 9 / k, x0 + w + 9 / k, y0 + h + 9 / k];
  const path = pts => `M${pts.map(p => at(p).join(' ')).join('L')}`;
  const shapes = list => list.map(f => clip(pairs(f), box)).filter(p => p.length > 2).map(p => `${path(p)}Z`).join('');
  const inBox = ([x, y]) => x > box[0] && x < box[2] && y > box[1] && y < box[3];
  const borders = world.borders.flatMap(f => {
    const runs = [[]];
    pairs(f).forEach(p => inBox(p) ? runs.at(-1).push(p) : runs.at(-1).length && runs.push([]));
    return runs.filter(r => r.length > 1).map(path);
  }).join('');

  const grid = [], degrees = [], step = w / 20 > 60 ? 20 : 10;
  for (let d = -180; d <= 180; d += step) { const [x] = at(project(0, d)); if (x > 60 && x < W - 30) { grid.push(`M${x} 0V${H}`); degrees.push([x + 6, H - 14, `${Math.abs(d)}° ${d < 0 ? 'W' : 'E'}`]); } }
  for (let d = -80; d <= 80; d += step) { const [, y] = at(project(d, 0)); if (y > 30 && y < H - 40) { grid.push(`M0 ${y}H${W}`); degrees.push([14, y - 6, `${Math.abs(d)}° ${d < 0 ? 'S' : 'N'}`]); } }

  // Each name goes to the first free side of its pin; a country name is left out if it has no room.
  const taken = [[W - 130, 0, W, 130]], free = b => b[0] > 8 && b[1] > 8 && b[2] < W - 8 && b[3] < H - 30 && !taken.some(t => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
  const pins = spots.map(at);
  pins.forEach(([x, y]) => taken.push([x - 12, y - 12, x + 12, y + 12]));
  const names = places.map((p, i) => {
    const [x, y] = pins[i], len = p.name.split(',')[0].length * 14;
    const sides = [[x + 18, y - 8, 'start'], [x - 18, y + 38, 'start'], [x - 18, y - 8, 'end'], [x, y - 24, 'middle'], [x, y + 46, 'middle'], [x + 18, y + 38, 'start'], [x - 18, y + 38, 'end']];
    const boxes = sides.map(([sx, sy, a]) => { const l = a === 'start' ? sx : a === 'end' ? sx - len : sx - len / 2; return [l, sy - 26, l + len, sy + 8]; });
    const n = Math.max(0, boxes.findIndex(free));
    taken.push(boxes[n]);
    return sides[n];
  });
  const lands = world.countries.flatMap(([name, x, y]) => {
    const [cx, cy] = at([x, y]), half = name.length * 5.2, b = [cx - half, cy - 16, cx + half, cy + 6];
    if (!free(b)) return [];
    taken.push(b);
    return [[cx, cy, name]];
  });
  const trip = places.map((p, i) => [p.first, pins[i]]).sort((a, b) => a[0].localeCompare(b[0])).map(t => t[1]);
  const route = trip.slice(1).map(([x, y], i) => { const [a, b] = trip[i]; return `M${a} ${b}Q${Math.round((a + x) / 2 + (y - b) * .16)} ${Math.round((b + y) / 2 - (x - a) * .16)} ${x} ${y}`; }).join('');
  return { size: [W, H], land: shapes(world.land), lakes: shapes(world.lakes), borders, grid: grid.join(''), degrees, lands, pins, names, route };
}
