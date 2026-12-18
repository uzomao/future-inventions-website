// Copies the current content into Sanity. Sign in first: npm run login, then npm run import.
// Anything already in Sanity is left exactly as it is, so edits made there are never overwritten.
import fs from 'node:fs';
import path from 'node:path';
import { getCliClient } from 'sanity/cli';
import { events, team, pages, roles } from './convert.js';

const client = getCliClient({ apiVersion: '2025-02-19' });
const everything = [...pages(), ...roles(), ...team(), ...events()];
const have = new Set(await client.fetch('*[_id in $ids]._id', { ids: everything.flatMap((x) => [x.doc._id, 'drafts.' + x.doc._id]) }, { perspective: 'raw' }));
let added = 0, kept = 0;

const uploaded = new Map();
async function upload(file) {
  if (!uploaded.has(file)) {
    const asset = await client.assets.upload('image', fs.createReadStream(file), { filename: path.basename(file) });
    uploaded.set(file, { _type: 'reference', _ref: asset._id });
  }
  return uploaded.get(file);
}
// Pictures inside a page are marked with the file to upload.
async function attach(node) {
  if (!node || typeof node !== 'object') return;
  if (node._file) { node.asset = await upload(node._file); delete node._file; }
  for (const child of Object.values(node)) await attach(child);
}

for (const { doc, image } of everything) {
  if (have.has(doc._id) || have.has('drafts.' + doc._id)) { kept++; continue; }
  if (image) doc.image = { _type: 'image', asset: await upload(image) };
  else if (doc._type === 'event') console.warn('No image found for', doc._id);
  await attach(doc);
  await client.createIfNotExists(doc);
  added++;
  console.log('added', doc._id);
}
console.log(`Done: ${added} added, ${kept} already there.`);
