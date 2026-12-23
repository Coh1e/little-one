# 为什么删掉文件后发布检查仍会失败？

工作树、暂存区、待发送提交与附注标签是不同的检查对象。曾经提交私人路径再删除，早期快照仍可读取。归档不会消除历史。不要把历史例外扩展到新提交或其他仓库。

检查前核对目标仓库、远端、实际范围和历史完整性。覆盖合并带入的提交、元数据、文件快照与标签。资料不全或检查失败时停止发布，只报告问题类别。私人记录与真实备份留在本机。

用脱敏样本区分判据与结果。先加入模拟私人路径，再删除，预期历史检查仍拒绝。旧例外出现在当前暂存区也应拒绝。这些是回归判据，未对当前 Wiki 历史作出结论。

[最小读取示例](../shared/read-tree.ps1)只从指定提交列出文件树。它禁用替换对象，保留 NUL 路径分隔，捕获读取错误。它不扫描文件正文，也不能单独证明发布安全。

## 依据

[privacy.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/docs/agents/privacy.md) · [Privacy.Tests.ps1](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/tools/Privacy.Tests.ps1)

[最小读取示例](../shared/read-tree.ps1)只从指定提交列出文件树。它禁用替换对象，保留 NUL 路径分隔，捕获读取错误。它不扫描文件正文，也不能单独证明发布安全。

## 关联

- [检查真正交付的内容](verifying-release-packages.md)
