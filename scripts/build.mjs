import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const html = await readFile(path.join(root, 'index.html'), 'utf8');
if (/\bhref\s*=\s*["'][^"']*\.(mp4|webm)\b/i.test(html)) {
  throw new Error('Films must play in the page without a direct link');
}

// Only named renditions are served, and only on the protected playback routes.
const suffix = { hq:'-hq.mp4', mid:'-mid.mp4', src:'.mp4', lite:'-lite.mp4',
  webhd:'-hd.webm', webm:'.webm' };
const streams = new Map();
let films = 0;
for (const [tag] of html.matchAll(/<video\b[^>]*>/gi)) {
  const id = tag.match(/\sid="([\w-]+)-film"/)?.[1];
  if (!id || streams.has(id + '.mp4') || !tag.includes('preload="none"') ||
      !tag.includes('controlslist="nodownload"') || /\s(?:autoplay|src)\b/i.test(tag)) {
    throw new Error('Expected a unique, click-to-play film: ' + tag);
  }
  const sizes = tag.match(/ data-sizes="([\d ]+)"/)?.[1].split(' ').map(Number);
  if (sizes?.length !== 5 || sizes[0] < sizes[2] || sizes[2] < sizes[3]) throw new Error('Invalid sizes: ' + id);
  const sources = new Set();
  for (const [key, ending] of Object.entries(suffix)) {
    if (key === 'mid' && !sizes[1]) continue;
    const source = tag.match(new RegExp('data-' + key + '="([^"]+)"'))?.[1];
    // These two existing faststart web encodes are already at native resolution.
    const nativeUGC = key === 'hq' && ['ugc-01','ugc-02'].includes(id) && source === 'assets/' + id + '.mp4';
    if (!source || sources.has(source) || (!nativeUGC && !/^assets\/v\d+\/[\w/-]+\.(mp4|webm)$/.test(source))) {
      throw new Error('Invalid or missing ' + key + ' file: ' + id);
    }
    sources.add(source);
    const file = path.join(root, source);
    const bytes = await readFile(file);
    if (ending.endsWith('.webm')) {
      if (bytes.readUInt32BE(0) !== 0x1a45dfa3) throw new Error('Invalid WebM: ' + source);
    } else {
      const moov = bytes.indexOf('moov');
      if (moov < 0 || bytes.indexOf('mdat') <= moov || bytes.toString('ascii', 4, 8) !== 'ftyp') {
        throw new Error('Expected a faststart MP4: ' + source);
      }
    }
    streams.set(id + ending, file);
  }
  films++;
}
const page = html.replace(/<video\b[^>]*>/gi, tag => tag.replace(/ data-(hq|mid|src|lite|webm|webhd)="[^"]+"/g, ''));
await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, 'playback'), { recursive: true });
await writeFile(path.join(output, 'index.html'), page);
await cp(path.join(root, 'assets'), path.join(output, 'assets'), {
  recursive: true, filter: file => !/\.(mp4|webm|mov|m4v)$/i.test(file)
});
for (const [name, source] of streams) await cp(source, path.join(output, 'playback', name));
console.log('Built portfolio with ' + films + ' films and ' + streams.size + ' on-demand renditions.');
