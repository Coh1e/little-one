# When are two files the same?

Decide which record must follow the file. Reading progress can follow the content. Backup history can follow the file entry.

## Select a key

- www-mupdf calculates a SHA-256 digest of all file bytes. The reader uses it to find the page, zoom level and bookmarks. A change to metadata alone can change the digest. After a layout change, the same page number can refer to different text.
- www-kdbx stores a file handle and a backup directory ID. It compares handles with `isSameEntry()`. The same entry keeps its directory. A digest of the content before each save identifies the version in that directory. Without file handles, this application permits reading only.

## Compare an original and a copy

Keep the site, browser profile and storage state constant. Use a test document and a test database separately. Start each check with file A and existing records.

| Action | Expected reading progress | Expected backup history |
| --- | --- | --- |
| Make an independent copy B with the same name and bytes in another directory | B shares the progress of A | B does not inherit the history of A |
| Change the bytes of A in place to get a new digest | No previous progress for this digest | A keeps its history |
| Select unchanged A with a new handle | A keeps its progress | A keeps its directory |

Do not use a shortcut as a copy. If someone cleared site data, missing records cannot establish a change of identity.

## Evidence

The www-mupdf report records page 2 and a bookmark after an offline restart in Edge. The www-kdbx report records five backups after six saves. The comparison table gives expected results. No tests were rerun for this review.

- [www-mupdf / c/web/main.c#L58-L86](https://github.com/Coh1e/www-mupdf/blob/ab20af08e7f31a9a150f0668d0170e965acbf808/c/web/main.c#L58-L86)
- [www-mupdf / docs/plan/README.md#L3-L5](https://github.com/Coh1e/www-mupdf/blob/ab20af08e7f31a9a150f0668d0170e965acbf808/docs/plan/README.md#L3-L5)
- [www-kdbx / c/web/vault_io.c#L33-L59](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L33-L59)
- [www-kdbx / c/web/vault_io.c#L189-L205](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L189-L205)
- [www-kdbx / README.md#L3-L7](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/README.md#L3-L7)
- [www-kdbx / docs/plan/README.md#L5-L8](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/docs/plan/README.md#L5-L8)

## Related

- [How can a write preserve later edits?](preserving-later-edits.md) After you identify the entry, check for content changes.
- [Why did an unchanged note lose a link?](ambiguous-wiki-links.md) Before checking file identity, can you still locate the intended file by name when another candidate appears?
- [How can an editor commit an IME result once?](ime-single-commit.md) Identical bytes can share reading progress. Why would dropping repeated text lose a character the user meant to enter twice?

[↩ Little One](README.md)
