'use client';
import { useEffect, useId, useState } from 'react';
import { blank, sections } from '@/app/_lib/schema';
import { drawBeast, findPlace, logout, saveAll, upload } from './actions';

const SPARE = ['owl', 'wyrm', 'bird', 'newt', 'hare', 'three'];
const INPUT = { date: 'date', month: 'month', email: 'email' };
const failed = { error: 'The connection dropped. Check your internet, then try again.' };

// Big photos are made smaller here, so the upload stays quick.
async function shrink(file) {
  const pic = await createImageBitmap(file), k = Math.min(1, 1200 / Math.max(pic.width, pic.height));
  const cv = Object.assign(document.createElement('canvas'), { width: pic.width * k, height: pic.height * k });
  cv.getContext('2d').drawImage(pic, 0, 0, cv.width, cv.height);
  return new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(), 'image/webp', .88));
}

function Place({ id, value, set }) {
  const [say, setSay] = useState('');
  async function find() {
    setSay('Looking');
    const r = await findPlace(value.name).catch(() => failed);
    if (r.error) return setSay(r.error);
    set({ ...value, lat: r.lat, lng: r.lng });
    setSay(`Found: ${r.found}`);
  }
  return <>
    <div className="side">
      <input id={id} value={value.name} onChange={e => { set({ name: e.target.value, lat: null, lng: null }); setSay(''); }} />
      <button type="button" className="btn ghost" onClick={find} disabled={!value.name.trim()}>Find on map</button>
    </div>
    <small role="status">{say || (value.lat === null ? 'Not on the map yet' : `On the map at ${value.lat}, ${value.lng}`)}</small>
  </>;
}

function Upload({ id, f, value, row, set, ctx }) {
  const [say, setSay] = useState('');
  const pdf = f.type === 'file';
  async function take(work) {
    setSay('Working on it');
    const r = await work().catch(() => failed);
    if (r.error) return setSay(r.error);
    ctx.addFile(r); set(r.path); setSay('Ready. Save to publish it.');
  }
  const pick = file => file && take(async () => {
    const body = pdf ? file : await shrink(file).catch(() => null);
    if (!body) return { error: 'That picture could not be opened. Use a JPG, PNG or WebP.' };
    if (body.size > 4e6) return { error: 'That file is over 4 MB. Please make it smaller.' };
    const form = new FormData(); form.set('file', body); form.set('want', pdf ? 'pdf' : 'image');
    const r = await upload(form);
    return r.error || pdf ? r : { ...r, preview: URL.createObjectURL(body) };
  });
  return <>
    {!pdf && value && <img className="shot" src={ctx.previews[value] || value} alt="" />}
    {pdf && value && <small>Now: {ctx.previews[value] === undefined ? <a href={value} target="_blank" rel="noreferrer">{value}</a> : 'your new file'}</small>}
    <div className="side">
      <input id={id} type="file" accept={pdf ? 'application/pdf' : 'image/png,image/jpeg,image/webp'} onChange={e => pick(e.target.files[0])} />
      {!pdf && <button type="button" className="btn ghost" disabled={!row.title && !row.alt} onClick={() => take(() => drawBeast(row))}>{value ? 'Draw a new creature' : 'Draw a creature'}</button>}
    </div>
    <small role="status">{say}</small>
  </>;
}

function Pick({ f, value, set, ctx }) {
  const all = ctx.options[f.from], lost = value.filter(v => !all.some(o => o[0] === v)).map(v => [v, `${v} (no longer in your ${f.from})`]);
  return (
    <details className="pick"><summary>{f.label}: {value.length || 'none'} chosen</summary>
      <div>{[...lost, ...all].map(([v, name]) => (
        <label key={v}><input type="checkbox" checked={value.includes(v)} onChange={e => set(e.target.checked ? [...value, v] : value.filter(x => x !== v))} />{name}</label>
      ))}</div>
    </details>
  );
}

function Field({ f, value, row, set, ctx }) {
  const id = useId();
  if (f.type === 'list') return <div className="nested"><h3>{f.label}</h3><Rows f={f} rows={value} set={set} ctx={ctx} /></div>;
  if (f.type === 'pick') return <Pick f={f} value={value} set={set} ctx={ctx} />;
  if (f.type === 'bool') return <label className="tick"><input type="checkbox" checked={value} onChange={e => set(e.target.checked)} />{f.label}</label>;
  const common = { id, value, onChange: e => set(e.target.value) };
  const hints = f.suggest && [...new Set(ctx.data[f.suggest.split('.')[0]].map(r => r[f.suggest.split('.')[1]]).filter(Boolean))];
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}{f.required ? '' : ' (optional)'}</label>
      {f.type === 'long' ? <textarea {...common} rows={3} />
        : f.type === 'lines' ? <textarea id={id} rows={4} value={value.join('\n')} onChange={e => set(e.target.value.split('\n'))} />
        : f.type === 'select' ? <select {...common}>{f.options.map(o => <option key={o}>{o}</option>)}</select>
        : f.type === 'place' ? <Place id={id} value={value} set={set} />
        : f.type === 'image' || f.type === 'file' ? <Upload id={id} f={f} value={value} row={row} set={set} ctx={ctx} />
        : <input {...common} type={INPUT[f.type] || 'text'} list={hints ? `${id}-list` : undefined} />}
      {hints && <datalist id={`${id}-list`}>{hints.map(h => <option key={h} value={h} />)}</datalist>}
    </div>
  );
}
const Fields = ({ fields, value, set, ctx }) => fields.map(f => <Field key={f.key} f={f} value={value[f.key]} row={value} set={v => set({ ...value, [f.key]: v })} ctx={ctx} />);

function Rows({ f, rows, set, ctx, top }) {
  const [open, setOpen] = useState(-1);
  const add = () => { const row = blank(f.fields); set(top ? [row, ...rows] : [...rows, row]); setOpen(top ? 0 : rows.length); };
  const move = (i, j) => { const next = [...rows]; [next[i], next[j]] = [next[j], next[i]]; set(next); setOpen(-1); };
  const more = <button type="button" className={top ? 'btn' : 'btn ghost'} onClick={add}>Add {/^[aeiou]/.test(f.one) ? 'an' : 'a'} {f.one}</button>;
  return <>
    {top && more}
    <ul className="rows">{rows.map((r, i) => {
      const name = String(r[f.name] || `New ${f.one}`);
      return (
        <li key={i}>
          <div className="bar">
            <button type="button" className="name" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{name}</button>
            <button type="button" aria-label={`Move ${name} up`} disabled={!i} onClick={() => move(i, i - 1)}>Up</button>
            <button type="button" aria-label={`Move ${name} down`} disabled={i === rows.length - 1} onClick={() => move(i, i + 1)}>Down</button>
            <button type="button" aria-label={`Remove ${name}`} onClick={() => { if (confirm(`Remove “${name}”?`)) { set(rows.filter((_, n) => n !== i)); setOpen(-1); } }}>Remove</button>
          </div>
          {open === i && <div className="inside"><Fields fields={f.fields} value={r} ctx={ctx} set={v => set(rows.map((x, n) => n === i ? v : x))} /></div>}
        </li>
      );
    })}</ul>
    {!top && more}
  </>;
}

export default function Editor({ start }) {
  const [data, setData] = useState(start.content);
  const [version, setVersion] = useState(start.version);
  const [tab, setTab] = useState(sections[0].key);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState([]);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState({});

  useEffect(() => {
    if (!dirty) return;
    const stay = e => e.preventDefault();
    addEventListener('beforeunload', stay);
    return () => removeEventListener('beforeunload', stay);
  }, [dirty]);

  const note = r => { setFiles(l => [...l, { path: r.path, sha: r.sha }]); setPreviews(p => ({ ...p, [r.path]: r.preview || '' })); };
  const ctx = { data, previews, addFile: note, options: {
    skills: data.skills.flatMap(g => g.skills.map(s => [s.name, s.name])).filter(s => s[0]),
    articles: data.articles.map(a => [a.url, a.title]).filter(a => a[0]),
  } };
  const s = sections.find(x => x.key === tab);
  const change = v => { setData(d => ({ ...d, [tab]: v })); setDirty(true); };

  async function save() {
    setBusy(true);
    let next = data, fresh = [], told = [];
    for (const [i, p] of data.projects.entries()) {
      if (p.image || !p.title) continue;
      setSay([`Drawing a creature for ${p.title}`]);
      const r = await drawBeast(p).catch(() => failed);
      if (r.error) told.push(`The picture service didn’t answer, so ${p.title} has one of the original creatures for now.`);
      else { note(r); fresh.push({ path: r.path, sha: r.sha }); }
      next = { ...next, projects: next.projects.map((x, n) => n === i ? { ...x, image: r.path || `/creatures/${SPARE[i % SPARE.length]}.svg` } : x) };
    }
    setData(next);
    setSay(['Saving']);
    const r = await saveAll(next, [...files, ...fresh], version).catch(() => failed);
    setBusy(false);
    if (r.error || r.errors) return setSay(['Not saved yet.', ...(r.errors || [r.error])]);
    setData(r.content); setVersion(r.version); setFiles([]); setDirty(false);
    setSay(['Saved. The live site shows it in about a minute.', ...told]);
  }

  return <>
    <div className="pills" role="group" aria-label="Sections">{sections.map(x => <button key={x.key} type="button" aria-pressed={x.key === tab} onClick={() => setTab(x.key)}>{x.title}</button>)}</div>
    <fieldset disabled={busy} className="panel" key={tab}>
      <h2>{s.title}</h2>
      {s.hint && <p className="lead">{s.hint}</p>}
      {s.one ? <Rows f={s} rows={data[tab]} set={change} ctx={ctx} top /> : <Fields fields={s.fields} value={data[tab]} set={change} ctx={ctx} />}
    </fieldset>
    <div className="savebar">
      <button type="button" className="btn" onClick={save} disabled={busy || !dirty}>{busy ? 'Saving' : 'Save and publish'}</button>
      <form action={logout}><button className="btn ghost">Sign out</button></form>
      <div role="status">{say.length ? say.map((t, i) => <p key={i}>{t}</p>) : dirty && <p>You have unsaved changes.</p>}</div>
    </div>
  </>;
}
