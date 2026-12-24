# 怎样判断两个文件是同一个文件？

先确定哪项记录应当随文件移动。阅读进度可以跟随内容。备份历史可以跟随文件条目。

## 选择记录的标识

- www-mupdf 对文件全部字节计算 SHA-256 摘要。阅读器用摘要查找页码、缩放和书签。只改元数据也可能改变摘要。重新排版后，原页码未必对应原文。
- www-kdbx 保存文件句柄和备份目录编号。程序用 `isSameEntry()` 比较句柄。同一条目复用原目录。目录内用保存前的内容摘要区分版本。浏览器不提供句柄时，该项目只支持查看。

## 用副本和原件对照

固定站点、浏览器配置和存储状态。分别使用测试文档和测试库。每项都从已有记录的文件 A 开始。

| 操作 | 预期的阅读进度 | 预期的备份历史 |
| --- | --- | --- |
| 在另一目录创建同名、字节相同的独立副本 B | B 继承 A 的进度 | B 不继承 A 的历史 |
| 在原条目中把 A 改成未见过的内容 | 新摘要没有旧进度 | A 保留原历史 |
| 用新句柄重新选择未改动的 A | A 保留原进度 | A 仍使用原目录 |

快捷方式不能代替独立副本。若站点数据已清除，记录缺失不能证明文件身份发生变化。

## 来源与证据

- www-mupdf `ab20af0` · [进度的读取和保存](https://github.com/Coh1e/www-mupdf/blob/ab20af08e7f31a9a150f0668d0170e965acbf808/c/web/main.c#L58-L86)。[项目验收记录](https://github.com/Coh1e/www-mupdf/blob/ab20af08e7f31a9a150f0668d0170e965acbf808/docs/plan/README.md#L3-L5)记载 Edge 重启后断网恢复了第二页和书签。
- www-kdbx `02a8345` · [按句柄分配目录](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L33-L59)、[按原内容标记版本](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L189-L205)和[存储限制](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/README.md#L3-L7)。[项目验收记录](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/docs/plan/README.md#L5-L8)记载连续保存六次后保留五份备份。

表中列出的是依据两份实现推导的对照实验，收录时未在浏览器中重跑。

## 关联

- [如何避免覆盖后续修改？](preserving-later-edits.md) 确认目标条目后，再检查其内容有没有变化。
- [笔记没改，为什么双链失效？](ambiguous-wiki-links.md) 先凭名字找到文件，再判断是不是原件。如果多了一个同名候选，第一步还能确定吗？
- [中文输入法怎样避免重复上屏？](ime-single-commit.md) 相同字节可以共享阅读进度。为什么两次输入相同文字时，按内容去重却会漏字？

[↩ 瓶中小人](README.md)
