# How does continuous reading cross chapters and restore progress?

## Product requirements

Start in chapter mode. Allow continuous reading and try to preserve the current paragraph when switching. Keep separate progress for each book and language. If scripts, network or storage fail, keep the [chapter links](blog-books.md) available. Save progress in the current browser only.

## Current implementation

Save single or flow in localStorage under fiction-mode. Share the mode across books. Prefix the language-specific book directory path with fiction: for progress. Store the chapter path, child block index, first 64 UTF-16 code units of block text and top offset relative to the viewport. Select the last block whose top is at or above 32px from the viewport top. Update at most once per animation frame on scroll and save again on page exit.

In continuous mode fetch only the next public chapter when the last chapter ends at most 340px below the viewport. Stop if busy, after failure or at the end. Check the response, chapter index and navigation. Discard late results if the mode or last chapter changed. Prefix IDs and fragment links in the added chapter with the same chapter identifier. Resolve relative assets and cross-page links against the response URL. Keep the normal next link on failure.

Use the last chapter starting above the 30% viewport line. At the end use the viewport bottom instead. Update the URL with replaceState. When switching back, keep the active chapter and compensate for paragraph movement.

Show Resume only if the saved URL still exists in the contents. Open the matching chapter with #resume. Check the saved block index and prefix first. Then search by prefix. Do not force a scroll if neither matches. Equal prefixes can cause a false match.

## Verification

For a manual check, switch modes across a volume boundary. Reorder paragraphs and resume.

Also test repeated footnote IDs, identical openings, network failure, blocked storage and a removed chapter. Test [essay return](blog-reading.md) separately.
