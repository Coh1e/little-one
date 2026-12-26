# 怎样在 Clink 中搜索文件、历史和目录？

此例要求 CMD 已加载 Clink。先安装 fd、fzf 和 zoxide。确认 XDG_CONFIG_HOME 下的 `clink\scripts` 是当前脚本目录。

## 加载扩展

先备份同名脚本。下载地址跟随上游分支。重新启动 Clink 前检查脚本内容。

```bat
curl.exe -fL "https://raw.githubusercontent.com/chrisant996/clink-fzf/main/fzf.lua" -o "%XDG_CONFIG_HOME%\clink\scripts\fzf.lua"
```

```bat
curl.exe -fL "https://raw.githubusercontent.com/shunsambongi/clink-zoxide/master/zoxide.lua" -o "%XDG_CONFIG_HOME%\clink\scripts\zoxide.lua"
```

在 start.cmd 的 clink inject 之前加入以下设置。双百分号用于批处理文件。

```bat
rem fzf + fd
set "FZF_DEFAULT_OPTS=--height=70%% --layout=reverse --border=rounded --info=inline --cycle"
set "FZF_DEFAULT_COMMAND=fd --type f --hidden --exclude .git --exclude node_modules"
set "FZF_CTRL_T_COMMAND=fd --type f --hidden --exclude .git --exclude node_modules"
set "FZF_ALT_C_COMMAND=fd --type d --hidden --exclude .git --exclude node_modules"
```

在新的 CMD 会话中运行以下命令。设置后，另用新会话验证扩展是否加载。保留现有终端窗口。

```bat
clink set fzf.default_bindings true
clink set zoxide.hook pwd
```

## 验证快捷键

```bat
clink info
clink set fzf.default_bindings
clink set zoxide.hook
zoxide query --list
```

|操作|功能|
|---|---|
|`Ctrl+T`|fd + fzf 搜索文件|
|`Ctrl+R`|fzf 搜索命令历史|
|`Alt+C`|fd + fzf 选择目录|
|`z foo`|zoxide 智能跳转|
|`zi`|zoxide + fzf 交互式目录选择|

**人工验收**　在临时目录按 Alt+C。应能选择已有子目录。若快捷键无效，核对脚本目录和插件版本。

## 扩展重复加载或目录预览报错

在隔离的 Windows CMD 会话中，Clink 从两个位置扫描了同一扩展。用 clink info 核对实际加载目录。让每个扩展只从一个位置加载。保留手改副本，先移出扫描范围。重开会话，确认每个扩展只加载一次。

启用 fzf 预览时，先判断候选路径的类型。对目录列出子项。对文本文件显示内容。不要把目录交给文本读取器。在上述会话中，分流后目录预览恢复正常。复测时使用带空格的中文路径。用 Ctrl+T 检查文件选择，用 Alt+C 检查目录预览和切换。

在 Windows 上，fzf 和 lf 可共用一个原生预览入口。目录交给 fd，文本交给 bat，图片交给 chafa，压缩包交给 7-Zip 列目录。传入命中行号时，用 bat 高亮该行。测试带空格和 & 的中文路径。迁移时先读[命令入口的路径约定](command-shim.md)，再检查 Clink 和恢复清单是否仍指向旧脚本。

## 来源与证据

示例来自作者曾用的终端配置。隔离会话验证了扩展加载和目录预览。未在全新安装上复测整套配置。

## 关联

- [Scoop 装好了，为什么 CMD 里 Ctrl+T 没反应？](cmd-clink-scoop.md) 选择框为空和按键无响应要分开查。
- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) 快捷键无效时，先核对 Clink 的脚本路径。
- [怎样让 Clink 在路径下一行显示提示符？](clink-prompt.md) Ctrl+R 失效时，可用同目录的自定义提示符作对照。提示符生效只说明它自己的脚本已加载。

- [从 fzf 回到 lf](lf-workflow.md)。区分命中行和目录树中的文件节点。

[原生预览入口](native-preview.md)说明如何重建和验证外部预览。

[↩ 瓶中小人](README.md)
