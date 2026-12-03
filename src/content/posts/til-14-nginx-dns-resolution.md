---
title: "Nginx DNS Resolution"
description: "NGINX resolves the hostname in proxy pass once when the configuration is loaded and caches that IP address indefinitely The NGINX resolver only works for dyn…"
date: 2025-10-09T09:22:52Z
category: til
tags: []
originalUrl: "https://github.com/nghoapc/til/issues/14"
---

- NGINX resolves the hostname in proxy_pass once when the configuration is loaded and caches that IP address indefinitely
- The NGINX resolver only works for dynamic upstream resolution when the proxy_pass directive contains a variable. When you use a static domain name, NGINX ignores the resolver for that specific directive
