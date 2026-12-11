import { render } from './markdown.js';

const KEY = 'md-notes-v1';
const $ = id => document.getElementById(id);

let notes = load();
let activeId = notes[0]?.id ?? null;
let query = '';

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(data) && data.length) return data;
  } catch {}
  return [{
    id: crypto.randomUUID(),
    text: '# Welcome\n\nThis is **Markdown Notes**.\n\n- Live preview\n- Saved in your browser\n- Safe: raw HTML is escaped\n\n```\nconst hello = "world";\n```',
    updated: Date.now(),
  }];
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch {}
}

const active = () => notes.find(n => n.id === activeId);
const titleOf = n => (n.text.split('\n').find(l => l.trim()) || 'Untitled').replace(/^#+\s*/, '').slice(0, 40);

function renderList() {
  const list = $('list');
  list.replaceChildren();
  const shown = notes
    .filter(n => n.text.toLowerCase().includes(query))
    .sort((a, b) => b.updated - a.updated);
  for (const n of shown) {
    const li = document.createElement('li');
    if (n.id === activeId) li.className = 'active';
    li.textContent = titleOf(n);
    const small = document.createElement('small');
    small.textContent = new Date(n.updated).toLocaleString();
    li.append(small);
    li.addEventListener('click', () => { activeId = n.id; show(); });
    list.append(li);
  }
}

function renderPreview() {
  const n = active();
  const text = n ? n.text : '';
  // output of render() is escaped by the parser, so assigning it as HTML is safe
  $('preview').innerHTML = render(text);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  $('stats').textContent = `${words} words · ${text.length} characters`;
}

function show() {
  $('text').value = active()?.text ?? '';
  $('text').disabled = !active();
  renderList();
  renderPreview();
}

$('text').addEventListener('input', e => {
  const n = active();
  if (!n) return;
  n.text = e.target.value;
  n.updated = Date.now();
  save();
  renderList();
  renderPreview();
});

$('new').addEventListener('click', () => {
  const n = { id: crypto.randomUUID(), text: '# New note\n\n', updated: Date.now() };
  notes.unshift(n);
  activeId = n.id;
  save();
  show();
  $('text').focus();
});

$('delete').addEventListener('click', () => {
  const n = active();
  if (!n || !confirm(`Delete "${titleOf(n)}"?`)) return;
  notes = notes.filter(x => x.id !== n.id);
  activeId = notes[0]?.id ?? null;
  save();
  show();
});

$('export').addEventListener('click', () => {
  const n = active();
  if (!n) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([n.text], { type: 'text/markdown' }));
  a.download = `${titleOf(n).replace(/[^\w-]+/g, '-').toLowerCase() || 'note'}.md`;
  a.click();
  URL.revokeObjectURL(a.href);
});

$('search').addEventListener('input', e => {
  query = e.target.value.trim().toLowerCase();
  renderList();
});

show();
