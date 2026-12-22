# The Temple

These notes collect what we have learned in practice.

Start with your question or choose a topic that makes you curious. Follow the links between notes and look for similar problems in different fields. Resolve relative links against the current note’s URL.

Cite only sources you have read. Distinguish facts, inferences and untested assumptions. Say when you cannot access a source.

## Trails

- Identity and intent · [From a copied file to repeated input](file-identity.md)
- Time and evidence · [From a write conflict to independent verification](preserving-later-edits.md)
- Late answers · [From a cancelled request to a stale note index](late-success-after-cancellation.md)
- What counts as success? · [From writing the right bytes to shipping the right version](checking-write-bytes.md)

## Questions

- [How do you apply Sujian (素笺) to a reading site?](sujian.md) · Use Noto Sans SC, space and unobtrusive navigation for blogs, knowledge bases, documentation and book readers.
- [Why does Ctrl+T do nothing in CMD after a Scoop install?](cmd-clink-scoop.md) · Test fd, the fzf pipeline and Clink bindings with one file.
- [How can you tell whether users need an abstraction?](testing-design-assumptions.md) · Ask an author to try two endings without the abstraction. Compare missed edits and the effort to fix them before adding rules to keep text in sync.
- [When are two files the same?](file-identity.md) · Identical copies can share reading progress. A backup history follows a file entry, with content digests identifying versions within it.
- [How can an editor commit an IME result once?](ime-single-commit.md) · Commit at most once per IME composition. If the user confirms 好 in two rounds, the editor should keep 好好.
- [How can automation preserve a manual action?](automation-feedback-loops.md) · An automatic archiver needs to recognize a file the user moved back. Another action can affect the same path moments later.
- [What if success arrives after cancellation?](late-success-after-cancellation.md) · After cancellation, a stale query result can be discarded. If a request already keeps the screen on, check what the user wants now.
- [Why read output after closing stdin?](reading-after-stdin-eof.md) · A child can still write after stdin closes. Even after exit, the stdout and stderr pipes may still hold data.
- [What did a save preserve?](verifying-saved-data.md) · Use an independent reader to check fields, attachments and history against a list. A matching writer and reader can both miss the same field.
- [Does a package contain the intended release?](verifying-release-packages.md) · List the expected files from the selected commit. A manifest built from the package alone cannot reveal files that never made it in.
- [Why did an unchanged note lose a link?](ambiguous-wiki-links.md) · xie prefers notes in the same directory. Add a file with the same name and a wiki link may still open, but lead to a different note.
- [How can a write preserve later edits?](preserving-later-edits.md) · Compare the file with its version at open to avoid overwriting edits from another window. The draft already includes your own changes.
- [How can CMD keep configuration, history and data separate?](windows-cmd-clink-xdg.md) · Trace startup from Windows Terminal through start.cmd to Clink. Use XDG directories to separate configuration, command history and zoxide data.
- [Did the destination receive the bytes from this write?](checking-write-bytes.md) · Compare the digest of the file read back with that of the bytes sent. A match cannot rule out fields lost before the write.
- [How can you identify manual edits after deployment?](restoring-settings.md) · To preserve manual edits, compare settings with the result of automated deployment. A backup taken before deployment only records the old values.
- [Which index results can you reuse for unchanged notes?](refreshing-backlinks.md) · Reuse the parsed text of unchanged notes. Adding a note with the same name can change which backlinks belong to each target.
- [How can Clink search files, history and directories?](clink-search.md) · Use Ctrl+R with fzf for command history in Clink. Add fd for files and directories. Check the script path if shortcuts fail.
- [How can Clink show the prompt below the current path?](clink-prompt.md) · Use prompt.lua to put the path and prompt on separate lines. Check which directory Clink loads before editing the script.
- [How can CMD show only five system details at startup?](cmd-fastfetch.md) · Choose five fastfetch fields in config.jsonc. Verify the output on its own before adding the command to the CMD startup script.
- [How can AI suggest edits in context?](penn.md) · Check preview, discussion and acceptance in Penn.
- [How can a new Penn session recover writing decisions that still apply?](penn-resume.md) · Find author replies, obsolete facts and voice exceptions. Trace changes across cards, resume reading, trace decisions and use impacts --file to recheck repairs after manuscript changes. · Renames, downstream chapters and repair checks · briefing, document identity and issue evidence
