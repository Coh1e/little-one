# 何时需要独立的 Windows 命令入口？

程序能直接使用时保留原程序。需要改名、固定前置参数或只给子进程设置环境时，可用[参考源码](../shared/shim.c)。子进程不能依赖父 Shell 的交互别名。

## 行为契约

目标相对入口自身解析。构建时指定宽字符串 ADD_PKG_TARGET。ADD_PKG_ARGS 可加固定前缀。保留调用方的原始参数尾部，包括引号和空参数。继承管道并等待子进程的退出码。入口自身启动失败返回 126。可选的配置变量尊重调用方覆盖，只在本进程设置缺省值。这个 Windows 样例在 XDG 未设置时回退到 USERPROFILE。

## 识别已有入口

旧入口把相对目标嵌在二进制中以便盘点去重。识别 UTF-16LE 标记 `add-pkg:v1:` 或早期 `aipkg:v1:`，读取后续以空字符终止的路径。基于入口目录核对实际目标与软件归属。标记不能证明来源可信。新设计按实际盘点需要决定是否保留。

历史记录覆盖 GCC 和 TinyCC 下的参数、管道、退出码与环境覆盖。重建后另测空参数、带空格路径、父进程环境不变和目标缺失。

## 如何重建一组 Windows 入口？

[入口清单](../shared/shims.json)记录一次 Windows 布局中的 40 个通用入口（含 lf）。每项保存命令名、相对目标以及必要的固定参数或环境缺省值。仅从标记读取目标会遗漏 emcc、send2trash 和 trash 的前置参数，也会遗漏 bat 与 zig 的目录变量。更改入口后同步清单。

在仓库根目录运行构建工具。需要 Node.js 和可独立运行的 MinGW GCC。先找到实际编译器，避免依赖待恢复的 gcc 入口。按本机布局调整编译器路径。第一条生成全部入口及独立的[原生预览程序](native-preview.md)。第二条只重建 bat。

```powershell
node tools/build-shims.mjs ./new-bin "$HOME/.local/opt/mingw-winlibs/bin/gcc.exe"
node tools/build-shims.mjs ./one-bin "$HOME/.local/opt/mingw-winlibs/bin/gcc.exe" bat.exe
```

输出目录必须尚不存在。先检查每个相对目标能否从计划中的 bin 目录到达。核对现有文件和手改后再部署。构建工具不安装依赖，也不写入在用目录。普通程序、脚本、Emacs 专用启动器和 lf 专用助手不属于这 40 项。

新增的 lf 入口已单独重建，在相对安装布局中执行版本查询返回 r42。原有 39 项用测试程序代替目标，对照原入口和重建入口。两组共通过 86 次测试，覆盖空参数、中文、引号、末尾反斜杠、管道、退出码和目录变量的缺省、覆盖与回退。另测所有入口的目标缺失分支。新版统一写入 add-pkg 标记。验收行为，不要求旧版二进制或诊断文字相同。

## 依据

README.md (本地备份 `workstation a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783:README.md`) · SKILL.md (本地备份 `workstation a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783:.agents/skills/win-manage-pkg/SKILL.md`)

## 关联

- [核对 PATH 优先级](portable-home.md)
- [排查 Clink 预览](clink-search.md)。单独复制 bat 的入口曾导致目标启动失败。换成实际程序后，同一文本测试通过。隔离测试应保留相对目录结构，或明确使用实际程序。
