// Import posts from the old Blogspot blog into src/content/posts as "random" posts.
// Usage: node scripts/import-blogspot.mjs [--force]
import fs from 'node:fs/promises';
import path from 'node:path';
import TurndownService from 'turndown';

const FEED = 'https://nghoapc.blogspot.com/feeds/posts/default?alt=json&max-results=500';
const OUT = path.resolve('src/content/posts');
const force = process.argv.includes('--force');

const slugify = (s) =>
  s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
td.remove(['script', 'style']);
// Blogspot wraps images in links to the full-size version: keep just the big image.
td.addRule('linkedImage', {
  filter: (node) => node.nodeName === 'A' && node.children.length === 1 && node.firstElementChild?.nodeName === 'IMG',
  replacement: (_c, node) => {
    const img = node.firstElementChild;
    const href = node.getAttribute('href') || '';
    const src = /\.(jpe?g|png|gif|webp)|googleusercontent|bp\.blogspot/i.test(href) ? href : img.getAttribute('src');
    return `\n\n![${img.getAttribute('alt') || ''}](${src})\n\n`;
  },
});
td.addRule('iframe', {
  filter: 'iframe',
  replacement: (_c, node) => `\n\n<iframe src="${node.getAttribute('src')}" width="100%" height="360" loading="lazy" allowfullscreen></iframe>\n\n`,
});

const res = await fetch(FEED);
if (!res.ok) throw new Error(`Feed ${res.status}`);
const entries = (await res.json()).feed.entry ?? [];
await fs.mkdir(OUT, { recursive: true });

for (const e of entries) {
  const title = e.title.$t.trim();
  const url = e.link.find((l) => l.rel === 'alternate')?.href;
  const slug = url ? path.basename(url, '.html') : slugify(title);
  const file = path.join(OUT, `${slug}.md`);
  if (!force && (await fs.stat(file).catch(() => null))) {
    console.log('skip (exists)', slug);
    continue;
  }

  const html = e.content?.$t ?? '';
  // Blogger's "convert line breaks" setting renders raw newlines as <br>
  const md = td
    .turndown(html.replace(/\r?\n/g, '<br>'))
    .replace(/ /g, ' ')
    // <br><br> -> new paragraph; single <br> stays a hard break ("  \n")
    .replace(/(?: {2}\n[ \t]*){2,}/g, '\n\n')
    .replace(/^[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const text = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const description = text.length > 160 ? text.slice(0, 157).trimEnd() + '…' : text;

  const tags = new Set(['blogspot']);
  const prefix = title.match(/^\[([^\]]+)\]/)?.[1];
  if (prefix) tags.add(slugify(prefix));
  for (const c of e.category ?? []) tags.add(slugify(c.term));

  const fm = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `date: ${e.published.$t}`,
    'category: random',
    `tags: ${JSON.stringify([...tags])}`,
    url ? `originalUrl: ${JSON.stringify(url)}` : null,
    '---',
  ].filter(Boolean).join('\n');

  await fs.writeFile(file, `${fm}\n\n${md}\n`);
  console.log('wrote', path.relative(process.cwd(), file));
}
