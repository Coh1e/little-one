# 怎样让 Clink 在路径下一行显示提示符？

确认 Clink 从 XDG_CONFIG_HOME 下的 `clink\scripts` 加载脚本。备份已有的 prompt.lua。将以下过滤器写入该文件。

```bat
notepad "%XDG_CONFIG_HOME%\clink\scripts\prompt.lua"
```

```lua
local prompt = clink.promptfilter(50)

function prompt:filter()
    return "\27[90m" .. clink.get_cwd()
        .. "\27[0m\n\27[32m❯\27[0m ", false
end
```

打开新会话。运行以下命令去掉提示符前的空行。

```bat
clink set prompt.spacing compact
clink set prompt.spacing
```

切换目录。第一行应显示灰色的当前路径。第二行应显示绿色提示符。

```text
C:\Users\Example\Projects
❯
```

若符号无法显示，检查字体。原配置使用 11 号 Maple Mono。

## 来源与证据

示例依据[原始配置](https://github.com/Coh1e/blog/blob/1d1b1827dea97262a0a7e0e9be7955d1836d62ed/content/posts/windows-cmd-clink-xdg/index.zh.md)整理。本次未在新机器上运行。

## 关联

- [如何把 CMD 配置、历史和数据分开？](windows-cmd-clink-xdg.md) 过滤器没有生效时，检查启动入口。
- [怎样在 Clink 中搜索文件、历史和目录？](clink-search.md) 提示符和搜索快捷键一起失效时，先核对两份 Lua 脚本是否放在 Clink 实际加载的目录。

[↩ 圣殿](README.md)
