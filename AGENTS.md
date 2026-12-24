# 瓶中小人维护规范 · Contributor guide

[中文索引](zh/README.md) · [English index](en/README.md)

## 入口与写入边界

仓库按 Obsidian 可直接打开的知识库组织，供人类浏览和探索。AI 直接操作 Markdown 文件，无需启动 Obsidian。

主题按语言平铺，中文为源，英文由 AI 生成，对照意图、数值、失败分支、反例和证据后入库。文件名稳定，链接使用标准相对路径。标题、语言和反链由工具推导。其他属性仅在需要时补充。保留原始依据，区分事实、偏好和历史经验。

普通检索只读。写入前必须使用 [.agents/skills/wiki/SKILL.md](.agents/skills/wiki/SKILL.md)，展示候选差异、行为影响、验证和未验项。未经人类明确确认，不写入正式工作树。提交和发布另需授权。

zh/README.md 和 en/README.md 保留人工漫游入口。目录由 tools/index.mjs 生成，勿手改 INDEX.md。短代码由中文原样复制到英文。共享实现放 shared/，维护工具放 tools/。按需提高表达精度。正式流程使用受控中文和 Haskell IR，发布前必须通过 MicroHs 类型检查、语义测试和计划验证，另行核对平台实际效果。

## 写作原则

**一篇笔记回答一个问题，用双链说明问题之间的关系，用受控中英文表达同一结论。**

- **原子笔记**。每篇笔记都能独立阅读、验证和引用。把结论、适用条件、依据和验证方法放在一起。两个结论如果可以分别修订或复用，就拆成两篇。
- **双向链接**。用正文中的 Markdown 链接连接前提、后续问题或反例。写清读者为什么要沿链接继续读。新增或修改链接时，从目标笔记查回来源。反向阅读也有价值时，在目标笔记中补上回链，说明反向关系。
- **受控中英文**。英文参照 ASD-STE100（Simplified Technical English，STE）。中文借鉴 STE 的术语和句法原则，按中文习惯写短句。同一概念在每种语言中固定用一个术语。一句只写一个动作或判断。写明谁在什么条件下做什么，以及怎样判断结果。中英文逐项核对结论、适用范围、证据和链接。
- **区分使用目标、人工操作和 AI 执行。** 写清人类希望获得的体验和可验证的结果。人工操作步骤标明适用对象。AI 根据当前环境和授权选择执行方式。只有工具本身属于明确要求时，才将其作为执行约束。需要人工验证而尚未验证的部分，如实标明。

## 索引和关联

- 每个主题在问题索引中出现一次。保留症状、工具名和常用检索词。用一两句说明核心判断和适用边界。操作教程优先写清入口和排查条件。
- 漫游给出起点和方向。沿实际链接走一遍，确认读者能抵达提到的问题。起点也要列入问题索引。
- 关联说明应指出下一篇能补足的前提、解释的差异或验证的反例。分别从两端阅读，按各自的问题说明理由。只在有帮助时添加回链，不设数量要求。两种语言的目标保持一致。

仅在获准维护时编辑。仓库全部公开。只收录可公开的证据和可独立验证的示例。在候选副本生成双语目录。提交前核对差异。可运行 node check.mjs 检查结构。

## Editing

Distinguish user goals, manual steps and AI actions. Describe the intended experience and observable results. Identify who performs each manual step. AI agents choose methods that fit the environment and their permissions. Require a specific tool only when it is an explicit requirement. Identify any outstanding manual checks.

Organize the repository so people can open it as a vault in Obsidian and explore the notes. AI agents work directly with Markdown files. They do not need to start Obsidian.

Edit only when authorized. All files are public. Use one note per question. Include conditions, evidence, checks and counterexamples. Explain related links. Use consistent terms and short sentences. Match claims, limits and links across languages. Update both indexes. Review the diff and optionally run node check.mjs.

Generate both INDEX.md files with tools/index.mjs. Use the Wiki Skill and obtain explicit approval of the preview before writing. Keep searchable symptoms and tool names. Give the main decision and its limits. Walk each trail from its starting note. Explain what the next note adds in each direction. Match link targets across languages. Add links for a reason, without quotas.
