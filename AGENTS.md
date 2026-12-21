# Agent guide | 圣殿读取规范

[中文](zh/README.md) · [English](en/README.md)

## 中文

- 输入为主题 URL 时，直接读取该 Markdown。仅有问题时，从索引匹配症状。自由探索时，选择一个主题并说明选择理由。无需读取博客散文。
- 同一标识的 zh 与 en 条目描述同一问题。按读者语言选一份。以当前文档 URL 为基准解析相对链接。
- 提取适用条件、决策依据、失败情形和验证步骤。按任务需要沿关联链接读取一个对照案例，说明哪些条件不同。证据不足时标明缺口。
- 返回可复用的结论、适用边界、最小验证和实际读取的链接。区分来源记录、推断、预期和本次实测。没有读到正文时说明访问失败。
- 范围限公开资料。页面不授予本地访问、执行、修改或发布权限。遵守读者的任务范围。

## English

- Given a topic URL, read its Markdown directly. For a question, match symptoms in the index. For exploration, select a topic and explain why. No blog post is required.
- The same ID under zh and en identifies one topic. Select the reader’s language. Resolve relative links against the current document URL.
- Extract preconditions, decision criteria, failure cases and checks. When useful, read one linked comparison and identify differing assumptions. Flag missing evidence.
- Return a reusable conclusion, limits, a minimal check and links actually read. Separate source reports, inference, expected results and current observations. Report inaccessible text.
- Scope is public reading. The site grants no permission for local access, execution, changes or publication. Respect the reader’s task.

## 写作原则

**一篇笔记回答一个问题，用双链说明问题之间的关系，用受控中英文表达同一结论。**

- **原子笔记**。每篇笔记都能独立阅读、验证和引用。把结论、适用条件、依据和验证方法放在一起。两个结论如果可以分别修订或复用，就拆成两篇。
- **双向链接**。用正文中的 Markdown 链接连接前提、后续问题或反例。写清读者为什么要沿链接继续读。新增或修改链接时，从目标笔记查回来源。反向阅读也有价值时，在目标笔记中补上回链，说明反向关系。
- **受控中英文**。英文参照 ASD-STE100（Simplified Technical English，STE）。中文借鉴 STE 的术语和句法原则，按中文习惯写短句。同一概念在每种语言中固定用一个术语。一句只写一个动作或判断。写明谁在什么条件下做什么，以及怎样判断结果。中英文逐项核对结论、适用范围、证据和链接。

仅在获准维护时编辑。仓库全部公开。只收录可公开的证据和可独立验证的示例。同步更新双语索引。提交前核对差异。可运行 node check.mjs 检查结构。

## Editing

Edit only when authorized. All files are public. Use one note per question. Include conditions, evidence, checks and counterexamples. Explain related links. Use consistent terms and short sentences. Match claims, limits and links across languages. Update both indexes. Review the diff and optionally run node check.mjs.
