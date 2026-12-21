# 怎样证明一次保存没有丢失数据？

用独立实现读取保存前后的文件。按输入清单逐项查找必须保留的内容。写入器和配套读取器可能同时忽略同一个字段。

## 只改一条记录的标题

使用合成数据。先用 PyKeePass 确认原样本包含以下各项。再用 www-kdbx 修改标题并保存。用 PyKeePass 读取目标文件。

| 对象 | 预期 |
| --- | --- |
| 已编辑记录 | 稳定标识不变。标题为指定的新值 |
| 附件和自定义字段 | 附件数量、名称、字节及字段值与原清单一致 |
| 历史记录 | 原有版本可读。新增和删除符合约定 |
| 未编辑记录 | 标识、分组和约定字段保持原值 |

## 让验证失败一次

另做一份缺少附件的输出。检查应指出缺少哪个附件。若仍通过，检查程序是否只遍历了输出中剩余的附件。文件能够打开只能证明读取成功。结论限于已检查的样本和字段。

## 来源与证据

www-kdbx `02a8345` 的[编辑与恢复测试](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L15-L49)先修改再恢复原记录。[保存测试](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L94-L108)输出测试文件。[独立回读断言](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/fixtures.py#L67-L95)检查三类样本的首个附件。对两类较新样本，测试还抽查自定义字段、首条历史和未编辑记录。

[项目验收记录](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/docs/plan/README.md#L5-L8)记载三项 CTest 通过。上表和缺附件反例属于扩展验证。本次未重跑测试。

## 关联

- [目标文件收到本次写入的字节了吗？](checking-write-bytes.md) 先排除读到旧文件的可能。
- [发布包里装的是正确版本吗？](verifying-release-packages.md) 同样可以用独立清单检查发布包有没有漏装文件。

[↩ 圣殿](README.md)
