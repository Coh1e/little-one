# 正文没变时，哪些索引结果可以复用？

复用未改动正文中的链接文字、行号和上下文。刷新时重新枚举候选文件。按完整清单重新确定每条引用的目标。

## 对照增量索引与全量重建

1. 使用同一组笔记快照。逐条比较目标路径、引用方向、源码位置和上下文。目标改变时，链接总数可能不变。
2. 把一条中文链接改为另一条等长链接。确认旧入链消失。
3. 增删同名文件。检查未改动的来源笔记是否复用解析结果。
4. 中途取消扫描。保留上次完整缓存。残缺清单可能让有歧义的引用看似唯一。

如果手动刷新正确而自动刷新无效，另查文件变化通知是否送达。

## 来源与证据

www-editor `62ee07b` 在刷新时[重新判断目标与替换缓存](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/relations.c#L274-L330)。[内存快照对照测试](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_tui.c#L2299-L2365)覆盖等长修改、同名文件增删和中途取消。[磁盘测试](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_tui.c#L3356-L3380)检查读取和复用次数。

[项目实测记录](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/files/navigation.md#L26-L46)记载来源笔记的解析结果得到复用。WSL 的 Windows 挂载目录曾收不到新增通知。手动刷新可用。本次未重跑测试。

## 关联

- [笔记没改，为什么双链失效？](ambiguous-wiki-links.md) 刷新前后链接总数相同，目标也相同吗？试着在来源笔记旁增加同名文件。
- [取消之后收到成功回调怎么办？](late-success-after-cancellation.md) 旧扫描完成时，新索引可能已经可用。若旧请求还改变了外部状态，忽略结果够吗？

[↩ 瓶中小人](README.md)
