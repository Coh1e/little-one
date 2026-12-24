# 目标文件收到本次写入的字节了吗？

把目标文件与本次生成的字节比较。两次独立保存同一组记录可能产生不同的字节。

## 检查一次写入

1. 让 www-kdbx 先打开待写入的数据。保留这批数据的摘要。
2. 关闭写入流后，从实际目标重新读取文件。不要使用内存中的候选数据代替回读。
3. 比较两个摘要。读取失败或摘要不同时，报告验证失败。

用仍可打开的旧文件模拟回读结果。旧文件与候选数据不同时，检查必须失败。即使摘要一致，生成候选数据时也可能已经漏掉字段。

## 来源与证据

www-kdbx `02a8345` 的[候选数据校验与回读比对](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/kdbx.c#L90-L124)针对本次生成的数据。浏览器执行[写入流关闭后的重新读取](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L226-L240)。[保存测试](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L94-L108)检查旧数据是否被拒绝。本次未重跑测试。

## 关联

- [关闭输入后，为什么还要读取子进程输出？](reading-after-stdin-eof.md) 回读一致却少了末尾数据？如果字节来自子进程，检查调用方何时停止读取。
- [如何避免覆盖后续修改？](preserving-later-edits.md) 写入前确认目标仍可覆盖。
- [怎样证明一次保存没有丢失数据？](verifying-saved-data.md) 回读的每个字节都对，附件却不见了。怎样发现写入前就漏掉的内容？

[↩ 瓶中小人](README.md)
