import assert from 'node:assert/strict';

const base = process.env.SITE_URL ?? 'http://127.0.0.1:4173';
const sitemap = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemap.status, 200);
assert.match(sitemap.headers.get('content-type'), /(application|text)\/xml/);
const xml = await sitemap.text();
const paths = [...xml.matchAll(/<loc>https:\/\/daruoktab\.dev(.*?)<\/loc>/g)].map(
  (match) => match[1],
);
assert.equal(paths.length, 15);
assert.ok(paths.includes('/projects/project-prism-t5gemma2-4b'));
assert.ok(paths.includes('/publications/prism-t5gemma2-4b-open-weights'));
const titles = new Set();
for (const path of paths) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title, path);
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  assert.ok(html.includes(`rel="canonical" href="https://daruoktab.dev${path}"`), path);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  const schema = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  assert.equal(JSON.parse(schema)['@context'], 'https://schema.org');
  if (path === '/') assert.ok(html.includes('href="/projects"'));
  if (path.startsWith('/achievements/')) {
    for (const heading of [
      'The problem',
      'What we built',
      'The vision',
      'My role &amp; contributions',
    ])
      assert.ok(html.includes(heading), heading);
  }
  if (path.startsWith('/projects/'))
    assert.match(html, /View Repository|Live Demo|Hugging Face Model Card/);
}
for (const path of [
  '/missing-page',
  '/achievements/missing-achievement',
  '/achievements/meta-hackathon-top-50-finalist/extra',
  '/projects/missing-project',
  '/projects/project-urfinance/extra',
]) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 404, path);
  assert.match(await response.text(), /noindex, follow/);
}
console.log(
  `SEO smoke passed: ${paths.length} server-rendered pages, unique metadata, valid JSON-LD, and real 404s.`,
);
