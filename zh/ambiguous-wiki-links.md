# 笔记没改，为什么双链失效？

www-editor 优先选择来源笔记同目录的目标。若同目录没有目标，整个笔记根目录内只能有一个同名候选。新增文件也能改变原链接的去向。

## 逐步改变候选集合

在根目录的 home.md 写入 `[[topic]]`。每次操作后刷新关联列表。

| 操作 | 预期目标 |
| --- | --- |
| 只放入 sub/topic.md | sub/topic.md |
| 添加 other/topic.md | 引用有歧义。两篇都不计入链。手动跳转可选路径 |
| 移除 other/topic.md | 恢复为 sub/topic.md |
| 在 home.md 旁添加 topic.md | 同目录的 topic.md |

最后一步仍能打开链接。核对目标路径才能发现变化。要固定子目录目标，在 www-editor 中写 `[[sub/topic]]`。移动或改名后复查路径。其他工具可能使用不同的查找规则。

## 来源与证据

www-editor `62ee07b` 的[同名解析规则](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/relations.c#L79-L116)决定自动入链。[交互跳转](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/README.md#L226-L229)允许用户选路径。[项目实测记录](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/files/navigation.md#L26-L46)记载 Windows 和 WSL Ubuntu 终端版中，新增同名文件后原入链消失。删除新文件后入链恢复。本次未重跑测试。

## 关联

- [怎样判断两个文件是同一个文件？](file-identity.md) 指定路径能消除跳转歧义。若目标是原件的副本，它该继承原来的阅读进度吗？
- [发布包里装的是正确版本吗？](verifying-release-packages.md) 本地能跳转的链接，打包时漏掉译文后还能打开吗？在解压目录里再查一次。
- [正文没变时，哪些索引结果可以复用？](refreshing-backlinks.md) 新增同名文件后，旧笔记的文字没变。哪些解析结果可以留下，哪些链接需要重新判断？

[↩ 瓶中小人](README.md)
