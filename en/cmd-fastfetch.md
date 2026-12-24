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

This example comes from a fastfetch setup the author used. Check the five fields with the command above. Compare them with the startup output in a new CMD window. No fresh installation was tested.

## Related

- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) After a separate test, check the command position in the startup script.
- [How can you identify manual edits after deployment?](restoring-settings.md) Suppose you edit the fields after deploying the five-field setup. Can the original backup alone identify those edits?

[↩ Little One](README.md)
