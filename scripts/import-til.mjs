// Import GitHub issues from nghoapc/til as #TIL posts.
// Usage: npm run til            (only adds issues that aren't imported yet)
//        npm run til -- --force (re-imports everything, overwriting files)
import fs from 'node:fs/promises';
import path from 'node:path';

const REPO = 'nghoapc/til';
const OUT = path.resolve('src/content/posts');
const force = process.argv.includes('--force');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'blog-til-import' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const slugify = (s) =>
  s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const shorten = (slug, max = 60) => {
  if (slug.length <= max) return slug;
  const cut = slug.slice(0, max);
  return cut.slice(0, cut.lastIndexOf('-') > 20 ? cut.lastIndexOf('-') : max);
};

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

const issues = (await get(`https://api.github.com/repos/${REPO}/issues?state=all&per_page=100`))
  .filter((i) => !i.pull_request);

const existing = new Set((await fs.readdir(OUT)).filter((f) => f.startsWith('til-')));
const fileFor = (n) => [...existing].find((f) => f.startsWith(`til-${n}-`) || f === `til-${n}.md`);

let added = 0;
for (const issue of issues) {
  const old = fileFor(issue.number);
  if (old && !force) continue;

  let body = (issue.body ?? '').replace(/\r\n/g, '\n').trim();
  if (issue.comments > 0) {
    const comments = await get(issue.comments_url);
    const extra = comments
      .filter((c) => c.user.login === issue.user.login)
      .map((c) => c.body.replace(/\r\n/g, '\n').trim());
    if (extra.length) body += `\n\n---\n\n${extra.join('\n\n')}`;
  }

  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const description = text.length > 160 ? text.slice(0, 157).trimEnd() + '…' : text;

  const slug = shorten(slugify(issue.title));
  const file = old ?? (slug ? `til-${issue.number}-${slug}.md` : `til-${issue.number}.md`);
  const tags = issue.labels.map((l) => l.name.toLowerCase());

  const fm = [
    '---',
    `title: ${JSON.stringify(issue.title.trim())}`,
    description ? `description: ${JSON.stringify(description)}` : null,
    `date: ${issue.created_at}`,
    'category: til',
    `tags: ${JSON.stringify(tags)}`,
    `originalUrl: ${JSON.stringify(issue.html_url)}`,
    '---',
  ].filter(Boolean).join('\n');

  await fs.writeFile(path.join(OUT, file), `${fm}\n\n${body || '_(trống)_'}\n`);
  console.log(old ? 'updated' : 'added  ', file);
  added++;
}
console.log(added ? `Xong, ${added} note.` : 'Không có issue mới.');
