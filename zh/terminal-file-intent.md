# 如何跨终端保留选文件的习惯？

按键偏好要区分立即跳转和插入路径。作者偏好 Alt+C 进入子目录，Ctrl+T 插入文件，Tab 多选。在选择器中 Alt+D 改选目录，Alt+Z 改选常访目录，Ctrl+/ 切换预览，Esc 取消。Ctrl+R 找回历史命令，确认后才执行。z、zi 用于常访目录。

Windows 上曾用 Termole 启动 CMD，由 Clink 接入 fzf。Zsh 可用原生绑定。fd 提供候选，zoxide 提供访问历史。按当前平台生成绑定。无需固定终端、Emacs 或 Fastfetch。预览可按需使用 bat、chafa 和 7z，缺少时仍要能选文件。

用含空格的中文文件名测试多选。插入后检查每个路径仍是独立参数，取消后命令行不变。测试没有访问历史的首次使用。预览进程看不到交互式别名时，检查 PATH 中是否真的有对应可执行文件。

## 依据

[README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/clink/README.md) · [README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/zsh/README.md)

## 关联

- [核对 Clink 脚本加载](clink-search.md)
- [打开文件后希望保留哪些习惯？](editor-habits.md)
