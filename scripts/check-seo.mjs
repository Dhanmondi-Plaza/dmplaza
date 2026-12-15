import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3517';
const origin = 'https://www.dhanmondiplaza.com';
async function get(path, hidden=false) {
  const response = await fetch(new URL(path, base), {redirect:'manual'});
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get('x-robots-tag')?.includes('noindex') ?? false, hidden, path);
  return response.text();
}
assert.ok((await get('/robots.txt')).includes('Sitemap: '+origin+'/sitemap.xml'));
const urls = [...(await get('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size, 10);
for (const url of urls) {
  assert.equal(new URL(url).origin, origin);
  const path = new URL(url).pathname;
  const html = await get(path);
  assert.ok(html.includes('rel="canonical" href="'+url+'"'), path);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description" content="[^"]+"/);
  if (path === '/') {
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(graph['@graph'][1].address.postalCode, '11432');
    assert.equal(await get('/index.html'), html);
    await get(new URL(html.match(/property="og:image" content="([^"]+)"/)[1]).pathname);
  }
  if (html.includes('class="microsite ')) {
    for (const lang of ['bn','es','zh-CN']) {
      const suffix = '?lang='+lang;
      const localized = await get(path+suffix);
      assert.ok(localized.includes('rel="canonical" href="'+url+suffix+'"'));
      assert.ok(localized.includes('hrefLang="en"') || localized.includes('hreflang="en"'));
      assert.notEqual(localized.match(/<title>(.*?)<\/title>/)[1],html.match(/<title>(.*?)<\/title>/)[1]);
    }
  }
  console.log('OK',path);
}
for (const path of ['/account','/careers/admin','/careers/preview']) {
  const response = await fetch(new URL(path,base),{redirect:'manual'});
  assert.match(response.headers.get('x-robots-tag') || '',/noindex/,path);
}
console.log('SEO checks passed');
