// Create a new post: npm run new -- "Tiêu đề bài viết" [tech|til|random]
import fs from 'node:fs/promises';
import path from 'node:path';

const [title, category = 'tech'] = process.argv.slice(2);
if (!title || !['tech', 'til', 'random'].includes(category)) {
  console.error('Usage: npm run new -- "Tiêu đề bài viết" [tech|til|random]');
  process.exit(1);
}

const slug = title
  .toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const file = path.resolve('src/content/posts', `${slug}.md`);

try {
  await fs.access(file);
  console.error('Đã có file:', file);
  process.exit(1);
} catch {}

const now = new Date();
const date = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

await fs.writeFile(
  file,
  `---
title: ${JSON.stringify(title)}
description: ""
date: ${date}
category: ${category}
tags: []
draft: true
---

Viết gì đó ở đây…
`,
);
console.log('Tạo xong:', path.relative(process.cwd(), file));
console.log('Đổi draft: false khi muốn đăng.');
