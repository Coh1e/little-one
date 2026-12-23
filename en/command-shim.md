# When does Windows need a separate command entry?

Use an executable directly when possible. For renaming, fixed arguments or per-child settings, consider the [reference source](../shared/shim.c). A child cannot rely on interactive aliases in the parent shell.

## Contract

Resolve the target relative to the launcher. Define ADD_PKG_TARGET as a wide string at build time. ADD_PKG_ARGS optionally prepends fixed arguments. Preserve the original argument tail, including quotes and empty arguments. Inherit pipes and wait for the child exit code. Launcher startup failure returns 126. Optional configuration respects caller overrides and sets defaults only in the launcher process. This Windows example falls back to USERPROFILE when XDG is unset.

## Recognizing existing entries

Older entries embed the relative target for inventory and deduplication. Look for the UTF-16LE marker `add-pkg:v1:` or the earlier `aipkg:v1:` followed by a null-terminated path. Resolve it against the entry directory and verify ownership. A marker cannot establish trust. New implementations only need a marker if inventory requires it.

Historical results cover arguments, pipes, exit codes and environment overrides with GCC and TinyCC. Retest empty arguments, paths with spaces, unchanged parent environment and missing targets after rebuilding.

## Evidence

[README.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/README.md) · [SKILL.md](https://github.com/Coh1e/workstation/blob/a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783/.agents/skills/win-manage-pkg/SKILL.md)

## Related

- [Check PATH precedence](portable-home.md)
