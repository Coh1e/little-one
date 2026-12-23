# 何时需要独立的 Windows 命令入口？

程序能直接使用时保留原程序。需要改名、固定前置参数或只给子进程设置环境时，可用[参考源码](../shared/shim.c)。子进程不能依赖父 Shell 的交互别名。

## 行为契约

目标相对入口自身解析。构建时指定宽字符串 ADD_PKG_TARGET。ADD_PKG_ARGS 可加固定前缀。保留调用方的原始参数尾部，包括引号和空参数。继承管道并等待子进程的退出码。入口自身启动失败返回 126。可选的配置变量尊重调用方覆盖，只在本进程设置缺省值。这个 Windows 样例在 XDG 未设置时回退到 USERPROFILE。

## 识别已有入口

旧入口把相对目标嵌在二进制中以便盘点去重。识别 UTF-16LE 标记 `add-pkg:v1:` 或早期 `aipkg:v1:`，读取后续以空字符终止的路径。基于入口目录核对实际目标与软件归属。标记不能证明来源可信。新设计按实际盘点需要决定是否保留。

历史记录覆盖 GCC 和 TinyCC 下的参数、管道、退出码与环境覆盖。重建后另测空参数、带空格路径、父进程环境不变和目标缺失。

## 依据

[README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/README.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-manage-pkg/SKILL.md)

## 关联

- [核对 PATH 优先级](portable-home.md)
