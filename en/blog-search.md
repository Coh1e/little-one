# How does essay search take readers to a match?

## Product requirements

Keep an expanded archive by year without scripts. Sort newest first and use ascending weight within a day. Search published essays in the current language only. Return each essay at most once. Open at the top for a title hit. Otherwise go to the first matching text block. Restore the search on return.

## How do you build the index?

After Hugo renders HTML, scan index.html one directory below writing for each language. Accept only .prose[data-post]. Stop the build on a missing title or date. Sort by descending date, ascending weight and ascending URL. Put missing or zero weight after positive weights.

Resolve [links](blog-links.md) first. Index headings, paragraphs, code blocks, list items, table cells, definition terms and descriptions, and captions in document order. Skip descendants with aria-hidden set to true and footnote backlinks. Count nested blocks once. Convert breaks to spaces, collapse whitespace and skip empty blocks. Preserve anchors. Allocate from p-1, skipping IDs used anywhere on the page. Write anchors back.

## What does the public index contain?

The original stack writes /zh/search.json and /en/search.json separately. This Chinese index contains one essay.

```json
[{"title":"渡口","url":"/zh/writing/ferry/","date":"2025-11-21","blocks":[{"id":"p-1","text":"第一班船靠岸了。"}]}]
```

After sorting, emit only title, url, date and blocks. Use weight for sorting and omit it from the output. Each block contains only id and text. The url is the essay path in this language without a fragment. For a body match in this example, appending #p-1 to url must reach the paragraph. Emit [] when there are no public essays.

## How do you search and return?

Limit input to 128 UTF-16 code units. Wait for composition to finish. Collapse and trim whitespace. Fetch the same-origin index only on the first nonempty query. Share pending requests and display only the latest result. Restore the archive on failure and allow a retry.

Match a contiguous literal string with Unicode case folding. Treat straight and corresponding curly quotes alike. Keep other punctuation literal. Do not match across blocks. Insert text as text and mark hits with mark. Accept only same-origin results. Use the first matching block or fall back to the first block. Keep up to 22 code points before and 56 after a Chinese match. Use 54 and 120 for English. Add ellipses at cuts.

Store the query, search mode, open years, focused link and scroll position in the history entry. Restore results before position. On a normal click, pass the URL and query once to the [reading page](blog-reading.md) through post-match in sessionStorage. Keep the query out of URLs. Fragment links still work without storage.

## Verification

Test a hit in both title and text, a code-only hit, a plus sign and a phrase split across paragraphs. Clearing the query restores the archive. Retry after an outage. A stale request must not replace newer results. Fiction uses the [catalog filter](blog-books.md).
