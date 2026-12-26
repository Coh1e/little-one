# When does Windows need a separate command entry?

Use an executable directly when possible. For renaming, fixed arguments or per-child settings, consider the [reference source](../shared/shim.c). A child cannot rely on interactive aliases in the parent shell.

## Contract

Resolve the target relative to the launcher. Define ADD_PKG_TARGET as a wide string at build time. ADD_PKG_ARGS optionally prepends fixed arguments. Preserve the original argument tail, including quotes and empty arguments. Inherit pipes and wait for the child exit code. Launcher startup failure returns 126. Optional configuration respects caller overrides and sets defaults only in the launcher process. This Windows example falls back to USERPROFILE when XDG is unset.

## Recognizing existing entries

Older entries embed the relative target for inventory and deduplication. Look for the UTF-16LE marker `add-pkg:v1:` or the earlier `aipkg:v1:` followed by a null-terminated path. Resolve it against the entry directory and verify ownership. A marker cannot establish trust. New implementations only need a marker if inventory requires it.

Historical results cover arguments, pipes, exit codes and environment overrides with GCC and TinyCC. Retest empty arguments, paths with spaces, unchanged parent environment and missing targets after rebuilding.

## How can I rebuild a set of Windows entry points?

The [manifest](../shared/shims.json) records 40 generic entry points including lf from one Windows layout. Each entry records its name, relative target and any fixed arguments or environment defaults. The target marker alone omits argument prefixes for emcc, send2trash and trash. It also omits directory variables for bat and zig. Update the manifest when an entry changes.

Run the build tool at the repository root. Use Node.js and a working MinGW GCC binary. Locate the actual compiler first to avoid depending on a missing gcc shim. Adjust its path for the local layout. The first command builds all entries and the separate [native preview dispatcher](native-preview.md). The second rebuilds only bat.

```powershell
node tools/build-shims.mjs ./new-bin "$HOME/.local/opt/mingw-winlibs/bin/gcc.exe"
node tools/build-shims.mjs ./one-bin "$HOME/.local/opt/mingw-winlibs/bin/gcc.exe" bat.exe
```

Use a new output directory. Check that each relative target resolves from the intended bin directory. Check existing files and local edits before deployment. The builder does not install dependencies or write to the live directory. Standalone programs, scripts, custom Emacs launchers and the lf helpers are outside the 40 entries.

The separately rebuilt lf entry returned r42 from the relative layout. A test program replaced the targets for the original 39 entries. The original and rebuilt sets passed 86 cases covering empty arguments, Chinese text, quotes, trailing backslashes, pipes, exit codes and directory defaults, overrides and fallbacks. Separate tests covered missing targets for every entry. New builds use the add-pkg marker. Compare behavior. Binary contents and diagnostic text can differ.

## Evidence

README.md (local backup `workstation a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783:README.md`) · SKILL.md (local backup `workstation a9f3b2dbf6ad66dfef0a802e0d56e7af548c8783:.agents/skills/win-manage-pkg/SKILL.md`)

## Related

- [Check PATH precedence](portable-home.md)
- [Troubleshoot Clink previews](clink-search.md). Copying only the bat shim caused a launch failure. The actual binary passed the same text test. Preserve the relative layout in isolation or explicitly test the actual binary.
