# How can Clink show the prompt below the current path?

Check that Clink loads scripts from `clink\scripts` under XDG_CONFIG_HOME. Back up the existing prompt.lua file. Write this filter to the file.

Target file `%XDG_CONFIG_HOME%\clink\scripts\prompt.lua`.

```lua
local prompt = clink.promptfilter(50)

function prompt:filter()
    return "\27[90m" .. clink.get_cwd()
        .. "\27[0m\n\27[32m❯\27[0m ", false
end
```

Run this command in a new CMD session that loaded the script to remove the extra blank line before the prompt.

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

This example comes from a Clink setup the author used. Change directories twice. Each time, check for the new path on the first line and the prompt on the next line. No fresh installation was tested.

## Related

- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) Check the startup command if the filter does not load.
- [How can Clink search files, history and directories?](clink-search.md) If both the prompt and search shortcuts fail, check whether both Lua scripts are in the directory Clink actually loads.

[↩ Little One](README.md)
