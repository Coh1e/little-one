# How can CMD keep configuration, history and data separate?

Use XDG_CONFIG_HOME for Clink settings. Use XDG_STATE_HOME for history. Use XDG_DATA_HOME for zoxide data.

## 1. Install the tools

This example uses Windows Terminal, CMD and Scoop. Back up user variables, settings and the terminal profile. Check existing custom paths first. These commands change the user environment.

```bat
scoop install clink fzf fd zoxide fastfetch
```

## 2. Set environment variables

```bat
setx HOME "%USERPROFILE%"
setx XDG_CONFIG_HOME "%USERPROFILE%\.config"
setx XDG_DATA_HOME "%USERPROFILE%\.local\share"
setx XDG_STATE_HOME "%USERPROFILE%\.local\state"
setx XDG_CACHE_HOME "%USERPROFILE%\.cache"
```

Before creating directories, check HOME and the XDG variables in a new CMD session. If the values are stale, check the environment the session inherited. Leave the user’s existing windows open.

```bat
mkdir "%XDG_CONFIG_HOME%\clink\scripts"
mkdir "%XDG_CONFIG_HOME%\fastfetch"
mkdir "%XDG_DATA_HOME%\zoxide"
mkdir "%XDG_STATE_HOME%\clink"
mkdir "%XDG_CACHE_HOME%"
```

## 3. Install the Clink Lua extensions

For file search and directory selection, [install the Lua extensions](clink-search.md).

## 4. Create the Clink startup script

The example sets paths and loads Clink. You can configure search and appearance separately.

Target file `%XDG_CONFIG_HOME%\clink\start.cmd`.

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

## 5. Use a minimal prompt

[How can Clink show the prompt below the current path?](clink-prompt.md) Load the prompt filter from the script directory.

## 6. Keep fastfetch minimal

[How can CMD show only five system details at startup?](cmd-fastfetch.md) Show system details before Clink loads.

## 7. Add a Windows Terminal profile

**Manual setup**  Duplicate the Command Prompt profile in Windows Terminal settings. Name it CMD + Clink. Set the starting directory to `%USERPROFILE%`. This command uses the default configuration directory.

```bat
cmd.exe /d /k "%USERPROFILE%\.config\clink\start.cmd"
```

## 8. Configure Clink

Run these commands in a new session.

```bat
clink set history.max_lines 10000
clink set clink.colorize_input true
```

## 9. Keyboard shortcuts and commands

Use the [shortcut table](clink-search.md) to check Ctrl+T, Ctrl+R and Alt+C.

## 10. Verify the setup

```bat
clink info
```

Check the configuration, history and script paths. If they differ, check the new environment and startup command first. Set the profile as default only after this check. Restore the original variables and terminal settings individually when necessary.

## 11. Final directory structure

This example includes all optional extensions.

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

## Evidence

This example comes from a Windows terminal setup the author used. Use step 10 to check the directories in a new session. Step 11 shows the layout with optional components. No fresh installation was tested.

## Related

- [Why does Ctrl+T do nothing in CMD after a Scoop install?](cmd-clink-scoop.md) Once the paths match, test the programs and bindings.
- [How can you identify manual edits after deployment?](restoring-settings.md) A deployment script sets a user variable and you edit it later. How can recovery distinguish those changes?

[↩ Little One](README.md)
