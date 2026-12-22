# Why does Ctrl+T do nothing in CMD after a Scoop install?

Use this check for the older setup where Scoop installs the tools, Windows Terminal starts CMD and Clink loads clink-fzf. Keep the existing configuration. Test in the affected window and investigate the first unexpected result.

## Follow one file

Put `sample.txt` in an empty practice directory. Run each command there.

```bat
where.exe clink
where.exe fd
where.exe fzf
fd --type f
fd --type f | fzf
```

1. For missing commands, check the Scoop installation and PATH in a fresh window. For multiple matches, identify the active version.
2. The first search should list the sample. If it does not, check the working directory and ignore rules. Select the sample in the pipeline and press Enter. Seeing the filename confirms only that the two programs work together.
3. Run `clink info` in the same window. Compare the script directory with `--scripts` in the startup command. Look for `fzf.lua` there. Running clink.exe alone cannot confirm that this CMD session loaded the extension.
4. Run `clink set fzf.default_bindings`. If the setting is missing, check extension loading and version. If disabled, check for custom bindings to preserve before running `clink set fzf.default_bindings true`. Reopen the same profile.
5. Type `echo ` with the trailing space. Press Ctrl+T, select the sample and press Enter. Look for the filename on the pending command line. If the picker opens without the sample, inspect `FZF_CTRL_T_COMMAND`. If nothing opens, check whether the terminal intercepts the key.

## Evidence

The [older setup](https://github.com/Coh1e/blog/blob/1d1b1827dea97262a0a7e0e9be7955d1836d62ed/content/posts/windows-cmd-clink-xdg/index.en.md) installs programs, loads Lua and enables bindings separately. The [later setup](https://github.com/Coh1e/workstation/blob/13378b69384229aa1b458aaf6dad92df7bff7764/README.md) moved away from Scoop. These checks have not run on a fresh installation.

## Related

- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) Trace how the profile runs start.cmd and sets the script directory.
- [How can Clink search files, history and directories?](clink-search.md) Install missing extensions and compare file filters.

[↩ Temple](README.md)
