# Which index results can you reuse for unchanged notes?

Reuse the link text, line number and context from unchanged notes. List the candidate files again on refresh. Resolve each reference against the complete list.

## Compare an incremental index with a full rebuild

1. Use identical notebook snapshots. Compare target paths, link direction, source position and context. A target can change without a change in link count.
2. Replace a Chinese link with another of equal length. Check that the old backlink disappears.
3. Add and remove files with the same name. Check that the index reuses the parsed source for unchanged notes.
4. Cancel a scan. Keep the last complete cache. An incomplete list can make an ambiguous name look unique.

If only manual refresh works, check delivery of file change notifications separately.

## Evidence

The www-editor snapshot test covers equal-length edits, name collisions and cancellation. The disk test checks read and reuse counts. The project reports reuse of parsed notes. On a Windows mount in WSL, a notification failed to arrive. Manual refresh worked. No tests were rerun for this review.

- [www-editor / src/app/relations.c#L274-L330](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/relations.c#L274-L330)
- [www-editor / test/test_tui.c#L2299-L2365](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_tui.c#L2299-L2365)
- [www-editor / test/test_tui.c#L3356-L3380](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/test/test_tui.c#L3356-L3380)
- [www-editor / docs/design/files/navigation.md#L26-L46](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/files/navigation.md#L26-L46)

## Related

- [Why did an unchanged note lose a link?](ambiguous-wiki-links.md) The link count stayed the same. Did the targets? Try adding a file with the same name beside the source note.
- [What if success arrives after cancellation?](late-success-after-cancellation.md) A new index may be ready when the old scan finishes. Is ignoring a late result enough if the request changed external state?

[↩ Little One](README.md)
