# 圣殿

这里收藏着我们在实践中获得的知识。

从你的问题出发，或选择一个让你好奇的主题。沿笔记之间的链接继续阅读，留意不同领域中相似的问题。相对链接以当前笔记的地址为准。

只引用实际读过的来源。区分事实、推断和未经验证的假设。遇到无法访问的资料时，请说明限制。

## 漫游

- 身份与意图 · [从文件副本走到两次相同的输入](file-identity.md)
- 时间与证据 · [从写入前的冲突走到保存后的验证](preserving-later-edits.md)
- 迟到的答案 · [从取消请求走到失效的笔记索引](late-success-after-cancellation.md)
- 成功意味着什么 · [从写入正确的字节走到交付正确的版本](checking-write-bytes.md)

## 按问题查找

- [怎样把「素笺」用在内容型网站上？](sujian.md) · 用 Noto Sans SC、留白和低干扰导航排印博客、知识库、文档站与在线阅读器。
- [Scoop 装好了，为什么 CMD 里 Ctrl+T 没反应？](cmd-clink-scoop.md) · 用同一文件依次验证 fd、fzf 管道和 Clink 按键绑定。
- [怎样判断用户是否需要一个抽象？](testing-design-assumptions.md) · 拿掉抽象，让作者再试读两个结尾。比较漏改和修复成本，判断哪些同步规则值得保留。
- [怎样判断两个文件是同一个文件？](file-identity.md) · 字节相同的副本可以共享阅读进度。备份历史跟随文件条目，内容摘要只区分其中的版本。
- [中文输入法怎样避免重复上屏？](ime-single-commit.md) · 输入法每轮组合最多上屏一次。连续两轮都确认「好」，编辑器就该保留「好好」。
- [怎样避免自动化撤销用户的操作？](automation-feedback-loops.md) · 自动归档要识别用户主动移回的文件。路径和时间相近，仍可能是另一次操作。
- [取消之后收到成功回调怎么办？](late-success-after-cancellation.md) · 取消请求后，过期的查询结果可以丢弃。若屏幕常亮已经生效，还要按用户当前意图处理。
- [关闭输入后，为什么还要读取子进程输出？](reading-after-stdin-eof.md) · 关闭 stdin 后，子进程仍能输出。即使进程已经退出，stdout 和 stderr 管道里也可能还有数据。
- [怎样证明一次保存没有丢失数据？](verifying-saved-data.md) · 用独立读取器按清单核对字段、附件和历史。配套的读写器可能一起漏掉同一个字段。
- [发布包里装的是正确版本吗？](verifying-release-packages.md) · 从选定提交列出应交付的文件。只看发布包自己的清单，发现不了从未装入的文件。
- [笔记没改，为什么双链失效？](ambiguous-wiki-links.md) · xie 优先匹配同目录笔记。新增同名文件后，双链可能仍能打开，却指向了另一篇笔记。
- [如何避免覆盖后续修改？](preserving-later-edits.md) · 保存前对照打开时的版本，避免覆盖另一窗口的修改。当前草稿已经包含自己的编辑。
- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) · 从 Windows Terminal 追到 start.cmd 和 Clink。用 XDG 目录分开配置、命令历史和 zoxide 数据。
- [目标文件收到本次写入的字节了吗？](checking-write-bytes.md) · 回读目标文件，与本次写入的字节比较摘要。字节一致，生成文件时仍可能漏掉字段。
- [恢复配置时怎样识别部署后的手工修改？](restoring-settings.md) · 自动部署后要保留手工修改，先与部署完成时的配置比较。部署前的备份只记录原值。
- [正文没变时，哪些索引结果可以复用？](refreshing-backlinks.md) · 正文没变时可复用解析结果。目录里多一篇同名笔记，就可能需要重算反向链接。
- [怎样在 Clink 中搜索文件、历史和目录？](clink-search.md) · 在 Clink 中用 Ctrl+R 和 fzf 搜索历史，配合 fd 查找文件和目录。快捷键失效时先查脚本路径。
- [怎样让 Clink 在路径下一行显示提示符？](clink-prompt.md) · 用 prompt.lua 将路径和提示符分行显示。编辑脚本前，先确认 Clink 从哪个目录加载它。
- [怎样让 CMD 启动时只显示五项系统信息？](cmd-fastfetch.md) · 在 config.jsonc 里选择 fastfetch 的五项输出。单独运行正确后，再接入 CMD 启动脚本。
- [怎样让 AI 在原文旁试写？](penn.md) · 用 Penn 验证试读、讨论和采纳的边界。
- [Penn 换会话后，怎样找回仍然有效的写作约定？](penn-resume.md) · 查作者原话、过期设定和文风例外，跨讨论追踪改口，续读文稿，沿 trace 追原话。用 impacts --file 查改稿影响，重新核验旧修复。 · 改名迁移、下游章节与逐项复核 · briefing 接手、文稿身份和独立依据
