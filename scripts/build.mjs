import { cp, mkdir, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
// Catch missing uploads and non-streamable exports before publishing.
const html = await readFile(path.join(root, 'index.html'), 'utf8');
for (const [tag] of html.matchAll(/<video\b[^>]*>/gi)) {
  const paths = ['src', 'lite'].map(key => tag.match(new RegExp('data-' + key + '="([^"]+)"'))?.[1]);
  if (!paths[0] || !paths[1] || paths[0] === paths[1]) throw new Error('Expected two video sources: ' + tag);
  for (const source of paths) {
    const bytes = await readFile(path.join(root, source));
    const moov = bytes.indexOf('moov');
    if (moov < 0 || bytes.indexOf('mdat') <= moov || bytes.toString('ascii', 4, 8) !== 'ftyp') {
      throw new Error('Expected a faststart MP4: ' + source);
    }
  }
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, 'index.html'), path.join(output, 'index.html'));
await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
console.log('Static portfolio prepared in dist/');
