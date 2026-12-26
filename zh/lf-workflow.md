# 在 Windows 上怎样让 lf 搜索后留在原会话，退出时按需切换 CMD 目录？

本例使用 lf r42、CMD 和 Clink。用原生 [shim](command-shim.md) 启动 lf。让 lf 从 XDG_CONFIG_HOME 下的 lf 目录读取 lfrc。用 h、j、k、l 导航。lf 本身不依赖 Clink。切换原 CMD 的工作目录需要加载 Clink。

## 搜索与预览

按 Alt+F 用 fd 找文件。按 Alt+R 输入 rg 正则。两者都从当前打开的目录递归搜索。移动光标不改变范围。用 fzf 保留命中行。选择后让助手向当前客户端 ID 发送 select。取消时不发送命令。[旧 broot 方案](broot-search.md)会重开目录树。不要把这项行为带到 lf。

如果能看到候选却无法定位，先查 lf 的本地套接字。隔离测试中的长临时路径导致连接失败。缩短路径后还要核对环境是否允许本地通信。不要用全局修改 TEMP 来修复单个会话。

右栏直接显示目录。文件走[预览适配器](../shared/lf-preview.c)。lf 的第二、三个参数是宽和高。[共享入口](native-preview.md)的第二个参数是行号。适配器把宽高写入子进程环境，只传文件路径。普通文件超过 1 MiB、图片和压缩包超过 32 MiB 时跳过。普通文件前 8192 字节含零字节或 ESC 时也跳过。超时 2 秒终止预览进程组。阈值是本例的取舍。按 zp、zx、zl、zd 操作[压缩包](ouch-extract.md)。

## 谁来切换目录

按 q 退出不改变 CMD 目录。按 Alt+Enter 时助手写出当前目录，请求 lf 退出。Clink 在下一次提示前读回路径并删除文件。由 CMD 执行固定的 cd /d 命令，路径通过变量传入。每个 CMD 会话独立。不要将返回内容作为命令运行。

实测在 onbeginedit 中调用 os.chdir 未能保持目录。改用 onprovideline 后跨盘切换成功。本次终端将 Alt+Enter 报为 Ctrl+M，所以两种键名都绑定。其他终端应先核对回车和 Alt+Enter 的区别。

## 恢复与验收

验证时，Alt+F 选中中文文件后在原会话定位成功。Alt+R 显示同一文件的多行命中，取消后仍停在原位置。保留 Ctrl+F 的原生翻页功能。删除 broot 前检查共享预览入口能否独立工作。原生入口只负责启动 lf，助手和 Clink 脚本需要单独恢复。

个人配置严禁硬编码绝对路径。直接使用[配置模板](../shared/lfrc.in)。将 lf.exe、用 MinGW GCC 的 -municode 编译的 lf-preview.exe 和用 .NET Framework csc 编译的 [lf-action.exe](../shared/lf-action.cs) 放在用户 .local/opt/lf 下。为两个助手在 PATH 中的 .local/bin 建立相对目标入口。分别运行 `where.exe lf-preview.exe` 和 `where.exe lf-action.exe`。若找不到命令或首项不符，先修正入口或 PATH。再验证文件预览和搜索。[Clink 脚本](../shared/lf.lua)放在实际扫描的脚本目录中。重开 CMD。检查中文、空格、&、拒绝覆盖和搜索取消。未在所有终端或网络路径上验证。

[↩ 瓶中小人](README.md)
