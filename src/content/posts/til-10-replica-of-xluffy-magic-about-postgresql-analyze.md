---
title: "Replica of xluffy: Magic about PostgreSQL ANALYZE"
description: "Uvuvwevwevwe Onyetenyevwe Ugwemubwem Ossas, [25 Jul 2023 at 15:23:26]: Postgresql handle concurrency bằng MVCC model, ý tưởng chính của model này là INSERT =…"
date: 2023-07-25T14:20:03Z
category: til
tags: ["database"]
originalUrl: "https://github.com/nghoapc/til/issues/10"
---

Uvuvwevwevwe Onyetenyevwe Ugwemubwem Ossas, [25 Jul 2023 at 15:23:26]:
Postgresql handle concurrency bằng MVCC model, ý tưởng chính của model này là INSERT = INSERT, UPDATE = DELETE + INSERT và DELETE = mark hidden. Bản chất là data ko thực sự mất đi, mà nó chỉ đc ẩn đi. Và để giải quyết vấn đề các data ẩn, PostgreSQL maintain 1cái gọi là VACUUM để dọn dẹp mấy cái đó. Nhưng để tự động, thì nó sinh ra autovacuum, trigger dựa trên % data change của table đó, default giá trị sẽ là 20% data change.

Query ở internal DB nó sẽ hoạt động theo kiểu parser, query planing pick một plan và execute. Chỗ pick plan, dựa vào statistics của table đó. Tức là nhanh hay chậm, do việc query planner pick cái gì, mà để pick đc cái plan tốt thì cần collect statistics đủ tốt.

Khi dữ liệu của em thay đổi nhiều, mà chưa chạm ngưỡng trigger autovacuum, thì vacuum chưa đc chạy, mà chưa đc chạy thì dẫn tới việc statistics chưa đc collect,. mà chưa đc collect thì query planner "không biết" về những dữ liệu mà em đã thay đổi (ở đây là việc em batch DELETE) -> dẫn tới query planner chọn 1 cái bad plan

=> chậm

magik của việc manual chạy 2 câu trên là manual collect statistics

nói túm lại, anh đoán là mấy con replica của em ko đủ thông tin để biết là nên chạy theo plan nào, con replica của team data là 1 con khác, handle data kiểu khác (như em nói, import cũng là 1 dạng init data trạng thái đã khác application db của em rồi)

"It's Nét đẹp của database"

Ref:

https://github.com/xluffy/til/issues/202
https://ottertune.com/blog/run-postgresql-analyze-to-fix-a-slowdow-in-db/
