# 圣殿

这里收藏着我们在实践中获得的知识。

从你的问题出发，或选择一个让你好奇的主题。沿笔记之间的链接继续阅读，留意不同领域中相似的问题。相对链接以当前笔记的地址为准。

只引用实际读过的来源。区分事实、推断和未经验证的假设。遇到无法访问的资料时，请说明限制。

## 漫游

- 身份与意图 · [从文件副本走到两次相同的输入](file-identity.md)
- 时间与证据 · [从写入前的冲突走到保存后的验证](preserving-later-edits.md)

## 按问题查找

- [怎样判断用户是否需要一个抽象？](testing-design-assumptions.md) · 移除抽象，重做同一任务。比较漏改、误改和修复步骤，确认用户需要哪些规则。
- [怎样判断两个文件是同一个文件？](file-identity.md) · 按记录选择身份键。阅读进度跟随内容摘要。备份链跟随文件条目，链内版本按内容区分。
- [中文输入法怎样避免重复上屏？](ime-single-commit.md) · 每轮组合最多提交一次。结束前仅更新预编辑。空结果取消。跨轮保留相同文本。
- [怎样避免自动化撤销用户的操作？](automation-feedback-loops.md) · 按操作标识、目标和预期结果匹配通知。只跳过匹配事件。失败或超时后清除抑制状态。
- [取消之后收到成功回调怎么办？](late-success-after-cancellation.md) · 无副作用的旧结果可丢弃。已取得的资源按当前意图释放。执行前复查状态，释放失败标为未确认。
- [关闭输入后，为什么还要读取子进程输出？](reading-after-stdin-eof.md) · 并行读取 stdout、stderr。关闭 stdin 写端后继续读取至 EOF，单独收集退出码。
- [怎样证明一次保存没有丢失数据？](verifying-saved-data.md) · 用独立实现按输入清单检查字段、附件和历史。
- [发布包里装的是正确版本吗？](verifying-release-packages.md) · 从选定提交生成预期清单。分别检查缺失项、多余项、内容差异和包内相对链接。
- [笔记没改，为什么双链失效？](ambiguous-wiki-links.md) · xie 优先选择同目录目标。其他位置的同名候选必须唯一。
- [如何避免覆盖后续修改？](preserving-later-edits.md) · 写回前比较打开时的版本和当前目标。冲突时保留草稿和磁盘内容。
- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) · Windows Terminal → CMD /d /k → start.cmd → Clink。配置放 XDG_CONFIG_HOME，历史放 XDG_STATE_HOME，zoxide 数据放 XDG_DATA_HOME。
- [目标文件收到本次写入的字节了吗？](checking-write-bytes.md) · 将目标文件的回读摘要与本次生成的摘要比较。
- [恢复配置时怎样识别部署后的手工修改？](restoring-settings.md) · 用部署结果识别后续修改。用备份还原原值。
- [正文没变时，哪些索引结果可以复用？](refreshing-backlinks.md) · 复用正文解析结果。用完整的候选清单重新确定目标。
- [怎样在 Clink 中搜索文件、历史和目录？](clink-search.md) · 核对脚本路径、搜索命令和快捷键。
- [怎样让 Clink 在路径下一行显示提示符？](clink-prompt.md) · 用 Lua 过滤器分行显示路径与提示符。
- [怎样让 CMD 启动时只显示五项系统信息？](cmd-fastfetch.md) · 先验证五项输出，再接入启动脚本。
