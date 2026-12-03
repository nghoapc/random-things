---
title: "Hello, nghoapc.dev — Dựng blog với Astro và GitHub Pages"
description: "Ghi chú lại cách mình dựng blog này: Astro, Markdown, GitHub Actions, GitHub Pages và domain .dev mua ở Squarespace."
date: 2026-12-03
category: tech
tags: ["astro", "github-pages", "dns"]
---

Sau nhiều năm bỏ xó [blog cũ trên Blogspot](https://nghoapc.blogspot.com/), mình quyết định dựng lại một chỗ viết mới ở `nghoapc.dev`. Bài đầu tiên, viết luôn về cách dựng nó.

## Stack

- **[Astro](https://astro.build)** — static site generator, viết bài bằng Markdown, build ra HTML thuần, không cần JavaScript phía client.
- **GitHub Pages** — host miễn phí, tự có HTTPS.
- **GitHub Actions** — mỗi lần `git push` lên `main` là tự build và deploy.
- **Squarespace Domains** — nơi mình mua domain `nghoapc.dev`, chỉ dùng để trỏ DNS.

## Viết bài mới

Mỗi bài là một file Markdown trong `src/content/posts/`:

```md
---
title: "Tiêu đề"
date: 2026-12-03
category: tech   # hoặc random
tags: ["astro"]
---

Nội dung bài viết…
```

Hoặc dùng script có sẵn:

```bash
npm run new -- "Tiêu đề bài viết" tech
```

## Trỏ domain

Domain `.dev` nằm trong danh sách HSTS preload, nghĩa là trình duyệt **bắt buộc** dùng HTTPS. May là GitHub Pages tự cấp chứng chỉ Let's Encrypt, chỉ cần tạo đúng DNS record:

| Type  | Host | Value                  |
| ----- | ---- | ---------------------- |
| A     | @    | 185.199.108.153        |
| A     | @    | 185.199.109.153        |
| A     | @    | 185.199.110.153        |
| A     | @    | 185.199.111.153        |
| CNAME | www  | `<username>.github.io` |

> Tip: verify domain trong GitHub settings trước khi trỏ DNS để tránh bị người khác "chiếm" domain trên GitHub Pages.

Vậy là xong. Giờ chỉ còn mỗi việc… chăm viết 🙂
