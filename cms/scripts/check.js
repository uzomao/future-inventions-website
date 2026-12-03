// Shows what an import would create, without signing in or changing anything.
import { events, team, pages, roles } from './convert.js';

const e = events();
console.log(`${pages().length} pages, ${roles().length} roles, ${team().length} team members, ${e.length} events (${e.filter((x) => x.doc.hidden).length} hidden)`);
const missing = [];
const walk = (node, at) => {
  if (!node || typeof node !== 'object') return;
  if (node._type === 'image' && !node._file && !node.asset) missing.push(at);
  for (const [k, v] of Object.entries(node)) walk(v, at + '.' + k);
};
const p = pages();
p.forEach(({ doc }) => walk(doc, doc._id));
console.log('pictures in pages:', JSON.stringify(p).split('"_file"').length - 1, '| fields left empty:', p.flatMap(({ doc }) => Object.entries(doc).filter(([, v]) => v === undefined || v === '').map(([k]) => doc._id + '.' + k)).join(', ') || 'none');
