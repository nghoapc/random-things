---
title: "ActiveRecord caches attributes which causes problems  when removing columns"
description: "Be sure to ignore the column Add to models/model.rb def self.columns super.reject { c [\"<column name \"].include?(c.name) } end Ref: https://github.com/ankane…"
date: 2023-03-08T09:00:07Z
category: til
tags: []
originalUrl: "https://github.com/nghoapc/til/issues/7"
---

Be sure to ignore the column
Add to models/model.rb

`def self.columns
      super.reject { |c| ["<column_name>"].include?(c.name) }
end`

Ref: https://github.com/ankane/strong_migrations#removing-a-column
