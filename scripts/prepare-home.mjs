import { mkdir, readFile, writeFile } from 'node:fs/promises';

const source = await readFile('index.html', 'utf8');
const isPreview = process.env.VERCEL_ENV === 'preview' || process.env.VERCEL_TARGET_ENV === 'staging';
const brandProjects = {
  desidragonnyc: 'desidragonnyc',
  naturesbazaarnyc: 'natures-bazaar',
  pearlandleafnyc: 'pearl-and-leaf',
  meridianhillnyc: 'meridian-hill',
  toplevelurgentcare: 'toplevel-urgentcare',
};
let html = source;
if (isPreview) {
  html = source.replace('<html lang="en">', '<html lang="en" data-preview>');
  for (const [domain, project] of Object.entries(brandProjects)) {
    html = html.replaceAll(
      `href="https://www.${domain}.com/"`,
      `href="https://${project}-git-codex-brand-typography-dm-plaza.vercel.app/"`,
    );
  }
}
await mkdir('public', { recursive: true });
await writeFile('public/index.html', html);
