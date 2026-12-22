# 如何把 CMD 配置、历史和数据分开？

把 Clink 配置放入 XDG_CONFIG_HOME。把历史放入 XDG_STATE_HOME。把 zoxide 数据放入 XDG_DATA_HOME。

## 1. 安装

此例使用 Windows Terminal、CMD 和 Scoop。先备份用户变量、原配置和终端配置文件。若已有自定义目录，先核对路径。以下命令会更改当前用户的环境。

```bat
scoop install clink fzf fd zoxide fastfetch
```

## 2. 设置环境变量

```bat
setx HOME "%USERPROFILE%"
setx XDG_CONFIG_HOME "%USERPROFILE%\.config"
setx XDG_DATA_HOME "%USERPROFILE%\.local\share"
setx XDG_STATE_HOME "%USERPROFILE%\.local\state"
setx XDG_CACHE_HOME "%USERPROFILE%\.cache"
```

关闭所有 Windows Terminal 窗口。重新打开 CMD。确认新变量已生效后创建目录。

```bat
mkdir "%XDG_CONFIG_HOME%\clink\scripts"
mkdir "%XDG_CONFIG_HOME%\fastfetch"
mkdir "%XDG_DATA_HOME%\zoxide"
mkdir "%XDG_STATE_HOME%\clink"
mkdir "%XDG_CACHE_HOME%"
```

## 3. 安装 Clink Lua 扩展

如需搜索文件和选择目录，先[安装 Lua 扩展](clink-search.md)。

## 4. Clink 启动脚本

用以下命令打开启动文件。示例只保留目录设置和 Clink 注入。搜索和外观可以单独配置。

```bat
notepad "%XDG_CONFIG_HOME%\clink\start.cmd"
```

```bat
@echo off

rem XDG / Clink
set "CLINK_PROFILE=%XDG_STATE_HOME%\clink"
set "CLINK_SETTINGS=%XDG_CONFIG_HOME%\clink"
set "CLINK_INPUTRC=%XDG_CONFIG_HOME%\clink\.inputrc"

rem zoxide
set "_ZO_DATA_DIR=%XDG_DATA_HOME%\zoxide"

rem Clink
clink inject --quiet --profile "%CLINK_PROFILE%" --scripts "%XDG_CONFIG_HOME%\clink\scripts"
```

## 5. 极简 Prompt

[怎样让 Clink 在路径下一行显示提示符？](clink-prompt.md) 从脚本目录加载提示符过滤器。

## 6. 极简 fastfetch

[怎样让 CMD 启动时只显示五项系统信息？](cmd-fastfetch.md) 在加载 Clink 前显示系统信息。

## 7. Windows Terminal 添加入口

在 Windows Terminal 设置中复制「命令提示符」配置文件。命名为 CMD + Clink。将起始目录设为 `%USERPROFILE%`。以下命令使用默认的配置目录。

```bat
cmd.exe /d /k "%USERPROFILE%\.config\clink\start.cmd"
```

## 8. Clink 设置

先在新会话中运行以下命令。

```bat
clink set history.max_lines 10000
clink set clink.colorize_input true
```

## 9. 快捷键

按[快捷键表](clink-search.md)检查 Ctrl+T、Ctrl+R 和 Alt+C。

## 10. 验证

```bat
clink info
```

核对配置、历史和脚本目录。若路径不符，先检查新会话的环境变量和启动命令。确认无误后再按需设为默认配置文件。恢复时逐项还原原变量和终端设置。

## 11. 最终目录结构

此例包含全部可选扩展。

```text
%USERPROFILE%\
├── .config\
│   ├── clink\
│   │   ├── start.cmd
│   │   ├── clink_settings
│   │   └── scripts\
│   │       ├── fzf.lua
│   │       ├── zoxide.lua
│   │       └── prompt.lua
│   └── fastfetch\
│       └── config.jsonc
├── .local\
│   ├── share\
│   │   └── zoxide\
│   └── state\
│       └── clink\
├── .cache\
└── scoop\
```

## 来源与证据

示例依据[原始配置](https://github.com/Coh1e/blog/blob/1d1b1827dea97262a0a7e0e9be7955d1836d62ed/content/posts/windows-cmd-clink-xdg/index.zh.md)整理。本次未在新机器上运行。

## 关联

- [Scoop 装好了，为什么 CMD 里 Ctrl+T 没反应？](cmd-clink-scoop.md) 目录正确后，再验证程序和绑定。
- [恢复配置时怎样识别部署后的手工修改？](restoring-settings.md) 部署脚本设置了用户变量，随后你又改了它。恢复时怎样区分这两次修改？

[↩ 圣殿](README.md)
