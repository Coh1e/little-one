# 圣殿 · The Temple

[中文索引](zh/README.md) · [English index](en/README.md)

这里记录我们在实践中遇到的问题。从一个问题出发，沿笔记之间的链接，看看不同领域的经验在哪里相通，又在哪里失效。

These notes grew out of problems we encountered in practice. Start with a question. Follow the links to see where an idea carries over to another field and where it breaks down.

中英文笔记使用相同的文件名。可在线阅读或克隆后离线探索。

Both languages use the same file names. Read online or clone the repository to explore offline.

[维护规范 / Contributor guide](AGENTS.md) · [维护流程 / Wiki workflow](.agents/skills/wiki/SKILL.md)

## 本地查阅 · Local lookup

直接用 Obsidian 打开仓库，或浏览 [全部问题](zh/INDEX.md) · [All questions](en/INDEX.md)。无需数据库文件。Open this folder as a vault or follow the Markdown links.

可选命令使用 Node.js 24 的内存 SQLite。每次从当前 Markdown 构建，按路径排序。find 对标题、文件名和正文做字面子串匹配，每篇只返回第一处。in 和 out 只沿当前语言主题的显式链接查询。Optional Node.js 24 commands rebuild an in-memory index from the current files. Search returns the first literal match per note. Graph queries follow explicit links from topics in the selected language.

```sh
node tools/query.mjs zh find 按键
node tools/query.mjs en get portable-home
node tools/query.mjs zh in portable-home
node tools/query.mjs en out command-shim
```
