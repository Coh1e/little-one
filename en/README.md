# The Temple

These notes collect what we have learned in practice.

Start with your question or choose a topic that makes you curious. Follow the links between notes and look for similar problems in different fields. Resolve relative links against the current note’s URL.

Cite only sources you have read. Distinguish facts, inferences and untested assumptions. Say when you cannot access a source.

## Trails

- Identity and intent · [From a copied file to repeated input](file-identity.md)
- Time and evidence · [From a write conflict to independent verification](preserving-later-edits.md)

## Questions

- [How can you tell whether users need an abstraction?](testing-design-assumptions.md) · Repeat the task without the abstraction. Compare missed edits, unintended changes and repairs to identify which rules users need.
- [When are two files the same?](file-identity.md) · Choose the identity key per record. Key reading progress by content digest, backup chains by file entry and versions within a chain by content.
- [How can an editor commit an IME result once?](ime-single-commit.md) · Commit at most once per composition. Preview before completion. Cancel on empty output. Preserve identical text across rounds.
- [How can automation preserve a manual action?](automation-feedback-loops.md) · Match by operation ID, target and expected effect. Suppress only a match. Clear suppression on failure or timeout.
- [What if success arrives after cancellation?](late-success-after-cancellation.md) · Drop stale pure results. Reconcile acquired resources against current intent. Recheck before cleanup. Mark failed releases unconfirmed.
- [Why read output after closing stdin?](reading-after-stdin-eof.md) · Drain stdout and stderr concurrently. After closing stdin, read both to EOF. Collect exit status independently.
- [What did a save preserve?](verifying-saved-data.md) · Use an independent reader to check fields, attachments and history against the input list.
- [Does a package contain the intended release?](verifying-release-packages.md) · Derive a manifest from the selected commit. Check omissions, extras, changed contents and relative links inside the package.
- [Why did an unchanged note lose a link?](ambiguous-wiki-links.md) · In xie, prefer the local directory. Otherwise require one match in the notebook.
- [How can a write preserve later edits?](preserving-later-edits.md) · Compare the current destination with the version at open. Keep both copies on conflict.
- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) · Windows Terminal → CMD /d /k → start.cmd → Clink. Route configuration to XDG_CONFIG_HOME, history to XDG_STATE_HOME and zoxide data to XDG_DATA_HOME.
- [Did the destination receive the bytes from this write?](checking-write-bytes.md) · Compare the destination digest with the digest for this write.
- [How can you identify manual edits after deployment?](restoring-settings.md) · Use the deployment result to detect later edits. Use the backup to recover old values.
- [Which index results can you reuse for unchanged notes?](refreshing-backlinks.md) · Reuse parsed text. Resolve targets against the complete candidate list.
- [How can Clink search files, history and directories?](clink-search.md) · Check the script path, search commands and shortcuts.
- [How can Clink show the prompt below the current path?](clink-prompt.md) · Use a Lua filter to show the path and prompt on separate lines.
- [How can CMD show only five system details at startup?](cmd-fastfetch.md) · Check the five fields before adding the command to the startup script.
