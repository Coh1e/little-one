# How can Clink search files, history and directories?

Start with CMD and an active Clink session. Install fd, fzf and zoxide. Check that Clink loads scripts from `clink\scripts` under XDG_CONFIG_HOME.

## Load the extensions

Back up files with the same names. The download URLs follow upstream branches. Inspect the scripts before you restart Clink.

```bat
curl.exe -fL "https://raw.githubusercontent.com/chrisant996/clink-fzf/main/fzf.lua" -o "%XDG_CONFIG_HOME%\clink\scripts\fzf.lua"
```

```bat
curl.exe -fL "https://raw.githubusercontent.com/shunsambongi/clink-zoxide/master/zoxide.lua" -o "%XDG_CONFIG_HOME%\clink\scripts\zoxide.lua"
```

Insert these settings before clink inject in start.cmd. Use the double percent sign in the batch file.

```bat
rem fzf + fd
set "FZF_DEFAULT_OPTS=--height=70%% --layout=reverse --border=rounded --info=inline --cycle"
set "FZF_DEFAULT_COMMAND=fd --type f --hidden --exclude .git --exclude node_modules"
set "FZF_CTRL_T_COMMAND=fd --type f --hidden --exclude .git --exclude node_modules"
set "FZF_ALT_C_COMMAND=fd --type d --hidden --exclude .git --exclude node_modules"
```

Run these commands in a new CMD session. Use another fresh session to check that the extensions load. Leave existing terminal windows open.

```bat
clink set fzf.default_bindings true
clink set zoxide.hook pwd
```

## Check the shortcuts

```bat
clink info
clink set fzf.default_bindings
clink set zoxide.hook
zoxide query --list
```

| Shortcut or command | Action |
| --- | --- |
| `Ctrl+T` | Search for files with fd + fzf |
| `Ctrl+R` | Search command history with fzf |
| `Alt+C` | Select a directory with fd + fzf |
| `z foo` | Jump to a directory with zoxide |
| `zi` | Select a directory interactively with zoxide + fzf |

**Manual check**  Press Alt+C in a test directory. Expect to select an existing child directory. If the shortcut fails, check the script path and plugin versions.

## Duplicate extension loading or directory preview errors

In an isolated Windows CMD session, Clink scanned the same extension in two locations. Use clink info to check the active script directories. Load each extension from one location only. Keep edited copies outside the scan paths. Start a new session and check that each extension loads once.

If fzf previews are enabled, check the candidate path type first. List the entries for a directory. Show the content for a text file. Do not pass a directory to a text reader. This distinction restored directory previews in that session. Retest with Chinese paths that contain spaces. Use Ctrl+T to check file selection. Use Alt+C to check directory previews and navigation.

On Windows, fzf and lf can share one native preview command. Use fd for directories, bat for text, chafa for images and 7-Zip for archive listings. Pass the matching line number to bat to highlight the line. Test a Chinese path with spaces and an ampersand. Check [how a shim resolves its target](command-shim.md), then check Clink and the restore manifest for references to the old script.

## Evidence

This example comes from a terminal setup the author used. An isolated session covered extension loading and directory previews. The full setup was not retested on a fresh installation.

## Related

- [Why does Ctrl+T do nothing in CMD after a Scoop install?](cmd-clink-scoop.md) Distinguish an empty picker from an unresponsive shortcut.
- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) Check the Clink script path if shortcuts fail.
- [How can Clink show the prompt below the current path?](clink-prompt.md) If Ctrl+R fails, compare it with a custom prompt in the same directory. A working prompt only confirms that its own script loaded.

- [Return from fzf to lf](lf-workflow.md). Distinguish a matching line from a file node in the tree.

See [native preview](native-preview.md) to rebuild and test the external viewer.

[↩ Little One](README.md)
