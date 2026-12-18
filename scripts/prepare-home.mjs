import { mkdir, readFile, writeFile } from 'node:fs/promises';

const source = await readFile('index.html', 'utf8');
const isPreview = process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_TARGET_ENV === 'staging';
const html = isPreview ? source.replace('<html lang="en">', '<html lang="en" data-preview>') : source;
await mkdir('public', { recursive: true });
await writeFile('public/index.html', html);
if (isPreview) await writeFile('public/qa-studio.html', await readFile('qa-studio.html'));
