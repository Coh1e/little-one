# How can Clink show the prompt below the current path?

Check that Clink loads scripts from `clink\scripts` under XDG_CONFIG_HOME. Back up the existing prompt.lua file. Write this filter to the file.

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

Open a new session. Remove the extra blank line before the prompt.

```bat
clink set prompt.spacing compact
clink set prompt.spacing
```

Change directories. Expect the current path in gray on the first line. Expect a green prompt on the next line.

```text
C:\Users\Example\Projects
❯
```

Check the font if the symbol is missing. The original profile uses Maple Mono at size 11.

## Evidence

The examples use the [original configuration](https://github.com/Coh1e/blog/blob/1d1b1827dea97262a0a7e0e9be7955d1836d62ed/content/posts/windows-cmd-clink-xdg/index.en.md). No test ran on a fresh installation.

## Related

- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) Check the startup command if the filter does not load.
- [How can Clink search files, history and directories?](clink-search.md) If both the prompt and search shortcuts fail, check whether both Lua scripts are in the directory Clink actually loads.

[↩ Temple](README.md)
