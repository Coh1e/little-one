# How can a portable tool update remain reversible?

Identify the installer or standalone directory that owns the resolved command. Earlier Scoop migrations showed that a binary on disk might not be the one a new shell runs. Deduplicate by tool and actual target. Report uncertain ownership without changing it. Check the package source, version, architecture and available checksums.

The author prefers isolated per-user applications with a single level of entries in the user bin directory. Avoid exposing entire toolchains. Earlier choices included gsort to preserve Windows sort, F2 for rename previews and trash for recoverable deletion. Choose equivalent tools for the current environment.

Keep the previous binary and entry while testing the new version separately. After switching, check version, pipes and exit status from the actual caller. Retain a working version on failure. Inspect shared dependencies and other entries before uninstalling. Keep user data. Confirm deletions and overwrites first.

## Hiding integration versus uninstalling

Hiding a context menu should leave associations, startup and default apps alone. Prefer application settings. Record prior existence, type, value and deployed state for each item. Stop on backup failure. Compare before restoring to preserve later edits. Historical ChatGPT integration cleanup lacked a real machine test.

## Evidence

[SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-manage-pkg/SKILL.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-cleanup/SKILL.md) · [README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/dotfiles/local/bin/README.md)

## Related

- [Identify forwarded targets](command-shim.md)
- [Preserve edits made after deployment](restoring-settings.md)
