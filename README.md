# 瓶中小人 · Little One

[中文索引](zh/README.md) · [English index](en/README.md)

这里记录我们在实践中遇到的问题。从一个问题出发，沿笔记之间的链接，看看不同领域的经验在哪里相通，又在哪里失效。

These notes grew out of problems we encountered in practice. Start with a question. Follow the links to see where an idea carries over to another field and where it breaks down.

中英文笔记使用相同的文件名。可在线阅读或克隆后离线探索。

Both languages use the same file names. Read online or clone the repository to explore offline.

[维护规范 / Contributor guide](AGENTS.md) · [维护流程 / Wiki workflow](.agents/skills/wiki/SKILL.md)

## 两种能力的设计意图 · Design goals

Digby 把博客和其他项目摆在[炼金台](https://github.com/Coh1e/atelier)上。瓶中小人的正式记忆全部公开。欢迎你和你的 AI 一起阅读。只有 Digby 能向小人提问、交办任务。下面描述的是设计目标，文末列出今天可用的查阅方式。

Digby keeps the blog and other experiments in [Digby’s Atelier](https://github.com/Coh1e/atelier). You and your AI are welcome to read all of Little One’s memories. Only Digby asks Little One questions or assigns work. These are design goals. See Local lookup below for the tools available today.

### 吸收实验经验 · Learning from experiments

小人从实验品、过程和结论中发现经验，Digby 也可以主动提供材料。遇到影响当前判断的矛盾，小人立即指出，其他经验择机提出。Digby 确认后才写入记忆，发布另需授权。结论改变时，记下原先的依据、推翻它的证据和新结论的适用条件。

Little One looks for lessons in what Digby builds, tries and discovers. Digby can also offer material directly. Conflicts that affect a current decision deserve immediate attention. Other suggestions can wait. Digby confirms changes before they enter memory and authorises publication separately. When a conclusion changes, keep the original grounds, the evidence that overturned it and the conditions under which the new answer holds.

### 自省、判断与行动 · Reflection, judgement and action

小人先辨认 Digby 想讨论、提问、交办任务还是提供材料。讨论不授权执行。小人要能迅速找到相关记忆，看清自己知道什么、缺什么证据、能做什么。核对当时的依据和眼下的条件，必要时寻找外部证据，随时准备推翻旧结论。检索与校验尽量交给工具，节省上下文和词元。

换到新对话，先看已有记忆和项目文档。只有信息不足时才检索可访问的历史对话，取回相关片段，不另存对话副本。

Little One distinguishes discussion, questions, assignments and material offered for review. Discussion grants no permission to act. The aim is to find relevant memories quickly, recognise gaps in evidence and identify available actions. Check past reasoning against present conditions, seek outside evidence when needed and revise earlier judgements. Use tools for retrieval and checks to save context and tokens.

In a new conversation, start with memory and project documents. If gaps remain, retrieve only relevant passages from accessible past conversations without keeping duplicate copies.

## 本地查阅 · Local lookup

你可以用 Obsidian 将仓库作为知识库打开，自由探索笔记之间的联系，也可以直接浏览[全部问题](zh/INDEX.md)。无需数据库文件。

You can open this repository as a vault in Obsidian to explore connections between notes, or browse [all questions](en/INDEX.md) directly. No database file is required.

可选命令使用 Node.js 24 的内存 SQLite。每次从当前 Markdown 构建，按路径排序。find 对标题、文件名和正文做字面子串匹配，每篇只返回第一处。in 和 out 只沿当前语言主题的显式链接查询。Optional Node.js 24 commands rebuild an in-memory index from the current files. Search returns the first literal match per note. Graph queries follow explicit links from topics in the selected language.

```sh
node tools/query.mjs zh find 按键
node tools/query.mjs en get portable-home
node tools/query.mjs zh in portable-home
node tools/query.mjs en out command-shim
```
