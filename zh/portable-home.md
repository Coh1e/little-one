# 换机时如何只恢复眼前需要的能力？

先问正在做什么。已有命令能满足需求时保持原状。曾经装过某工具只能说明它被试过。只有明确表达的选择才分为必须、偏好、可替代或已淘汰。

## 把影响限制在用户目录

先让本人确认 HOME。若当前进程与用户设置不同，先解释差异。保留已生效的绝对 XDG 路径。缺省时，以 HOME 为基准，配置放 .config，持久数据放 .local/share，历史等状态放 .local/state，可重建缓存放 .cache。优先给单个应用传入配置位置。不能改目录的应用要列出例外。

用户命令放在 ~/.local/bin，只暴露需要的入口。比较用户 PATH 中展开后的等价目录和实际命令解析顺序。已有等价项不重复追加。同名冲突先说明哪个程序会被调用。不要重写系统 PATH 或把合并后的进程 PATH 写回用户设置。

## 怎样判断已经完成

用新终端验证目标命令和来源，再次检查时应无写入。变动前给出前后对照和撤销范围。保留部署前内容与部署后基准。若另一个安装程序抢先创建了目录，重新检查受影响步骤，撤销时保留别人的目录。覆盖手改须先确认。旧同步记录中的源文件消失不能单独作为删除本机副本的依据。

## 依据

[SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-setup-env/SKILL.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-sync-config/SKILL.md)

## 关联

- [如何识别部署后的手改？](restoring-settings.md)
- [查看 CMD 的历史实例](windows-cmd-clink-xdg.md)
- [什么时候需要转发入口？](command-shim.md)
