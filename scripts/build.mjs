import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const html = await readFile(path.join(root, 'index.html'), 'utf8');
if (/\bhref\s*=\s*["'][^"']*\.(mp4|webm)\b/i.test(html)) {
  throw new Error('Films must play in the page without a direct link');
}

// Allow only the three selected encodes per film. Keep master files out of dist.
const streams = new Map();
for (const [tag] of html.matchAll(/<video\b[^>]*>/gi)) {
  const id = tag.match(/\sid="([\w-]+)-film"/)?.[1];
  if (!id || streams.has(id + '.mp4') || !tag.includes('preload="none"') ||
      !tag.includes('controlslist="nodownload"') || /\s(?:autoplay|src)\b/i.test(tag)) {
    throw new Error('Expected a unique, click-to-play film: ' + tag);
  }
  const paths = ['src', 'lite', 'webm'].map(key => tag.match(new RegExp('data-' + key + '="([^"]+)"'))?.[1]);
  if (new Set(paths).size !== 3 || !paths.every(p => /^assets\/v\d+\/[\w/-]+\.(mp4|webm)$/.test(p))) {
    throw new Error('Expected three versioned sources: ' + tag);
  }
  for (const [i, source] of paths.entries()) {
    const file = path.join(root, source);
    const bytes = await readFile(file);
    if (i === 2) {
      if (bytes.readUInt32BE(0) !== 0x1a45dfa3) throw new Error('Invalid WebM: ' + source);
    } else {
      const moov = bytes.indexOf('moov');
      if (moov < 0 || bytes.indexOf('mdat') <= moov || bytes.toString('ascii', 4, 8) !== 'ftyp') {
        throw new Error('Expected a faststart MP4: ' + source);
      }
    }
    streams.set(id + ['.mp4', '-lite.mp4', '.webm'][i], file);
  }
}
const page = html.replace(/<video\b[^>]*>/gi, tag => tag.replace(/ data-(src|lite|webm)="[^"]+"/g, ''));
await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, 'playback'), { recursive: true });
await writeFile(path.join(output, 'index.html'), page);
await cp(path.join(root, 'assets'), path.join(output, 'assets'), {
  recursive: true, filter: file => !/\.(mp4|webm|mov|m4v)$/i.test(file)
});
for (const [name, source] of streams) await cp(source, path.join(output, 'playback', name));
console.log('Built portfolio with ' + streams.size / 3 + ' click-to-play films.');
