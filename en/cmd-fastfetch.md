# How can CMD show only five system details at startup?

Install fastfetch. Create a fastfetch directory under XDG_CONFIG_HOME. Back up the existing configuration. Write these settings to config.jsonc.

```bat
notepad "%XDG_CONFIG_HOME%\fastfetch\config.jsonc"
```

```json
{
    "logo": {
        "type": "none"
    },
    "display": {
        "separator": "  ",
        "key": {
            "width": 9
        }
    },
    "modules": [
        "os",
        "kernel",
        "uptime",
        "cpu",
        "memory"
    ]
}
```

## Test the command first

```bat
fastfetch --config "%XDG_CONFIG_HOME%\fastfetch\config.jsonc"
```

Expect only the operating system, kernel, uptime, CPU and memory. Check that the logo and color blocks are absent. If the output differs, check the configuration path first. After the check, insert the same command before clink inject in start.cmd.

## Evidence

The examples use the [original configuration](https://github.com/Coh1e/blog/blob/1d1b1827dea97262a0a7e0e9be7955d1836d62ed/content/posts/windows-cmd-clink-xdg/index.en.md). No test ran on a fresh installation.

## Related

- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) After a separate test, check the command position in the startup script.
- [How can you identify manual edits after deployment?](restoring-settings.md) Suppose you edit the fields after deploying the five-field setup. Can the original backup alone identify those edits?

[↩ Temple](README.md)
