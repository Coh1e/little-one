# 如何更新便携工具并保留回退能力？

先确认命令到底来自哪个安装器或独立目录。历史上的 Scoop 迁移说明，磁盘上存在一个程序并不代表新终端会调用它。按工具和真实目标去重，来源不明时只报告。安装包的来源、版本、架构与可用校验值须能核对。

作者偏好将应用放在独立用户目录，只在用户 bin 暴露单层入口。不要批量映射整套工具链。曾用 gsort 保留 Windows sort 的原有含义。曾选 F2 预演批量改名，用 trash 代替直接删除。按现场选择等效实现。

更新前保留旧程序与入口，先在独立位置验证新版本，再切换并从实际调用方核对版本、管道和退出码。失败时保留可用旧版。卸载前检查其他入口和共享依赖，保留用户数据。涉及删除或覆盖先确认。

## 隐藏集成与卸载的区别

只想隐藏右键菜单时，不要顺带改文件关联、开机启动或默认应用。优先用应用设置，分别记录每项原值、类型、是否存在及改后状态。备份失败停止。恢复前比对，保留后续手改。旧记录中 ChatGPT 的集成清理尚未实机验证。

## 依据

[SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-manage-pkg/SKILL.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-cleanup/SKILL.md) · [README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/local/bin/README.md)

## 关联

- [识别命令转发目标](command-shim.md)
- [保留更新后的手改](restoring-settings.md)
