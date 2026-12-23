# How much of a workspace should a new machine restore?

Start with the task at hand. Leave a working command alone. Previous use records experience. Only an explicit choice establishes a requirement, preference, interchangeable option or retired choice.

## Limit changes to the user account

Ask the owner to confirm HOME. Explain any discrepancy between process and user settings. Keep effective absolute XDG paths. Under HOME the defaults are .config for configuration, .local/share for persistent data, .local/state for state such as history and .cache for disposable caches. Prefer per-application settings. List exceptions for tools with fixed paths.

Expose only the required commands in ~/.local/bin. Compare expanded equivalents in the user PATH and check command resolution order. Skip existing entries. Explain name collisions before changing precedence. Never write the merged process PATH back to user settings or rewrite the system PATH.

## How to check the result

Verify the command and its origin in a fresh terminal. A second check should require no writes. Preview changes and rollback scope. Keep both the original and the deployed baseline. If another installer creates the directory first, reassess affected steps and leave that directory on rollback. Confirm before overwriting later edits. A missing source in legacy sync records alone does not justify deleting a local copy.

## Evidence

[SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-setup-env/SKILL.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-sync-config/SKILL.md)

## Related

- [How can you detect later edits?](restoring-settings.md)
- [See the historical CMD example](windows-cmd-clink-xdg.md)
- [When do you need a forwarding command?](command-shim.md)
