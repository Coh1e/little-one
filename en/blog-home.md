# How does the home page arrange excerpts, fiction and essays?

## Product requirements

Let readers reach the work immediately. Show an attributed excerpt, then fiction and essays. Omit the excerpt area when no entry qualifies. Show only the essay shelf if no fiction is public. Link each shelf to its full list.

## Current implementation

Keep excerpts in editorial order for this language only when [work identity](blog-content.md) resolves to a public essay. Show the first without scripts. At page open, count whole calendar days from 1970-01-01 as day 0 at fixed UTC+8. Take the remainder by the valid count. Change text, source and URL together. Skip empty lists.

Center the excerpt. Limit Chinese to 23em and English to 20em. Start at 1.25rem with line heights of 1.95 for Chinese and 1.7 for English. Use 1.125rem at ≤600px and 1.0625rem at ≤355px. Put Chinese titles in book title marks and a short line before English titles.

Take the first 3 works by [fiction update time](blog-books.md). Take the first 5 essays by descending date and ascending weight within a day. Give the left shelf 43%, the gap 6% and the right shelf the rest. At ≤700px stack shelves with a 24px gap and show only the first 2 fiction items. Limit a lone essay shelf to 546px. See [column widths](blog-layout.md).

## Verification

Use 4 fiction works, 6 essays and 2 eligible excerpts. Compare visible counts at 700px and 701px. Reopen on both sides of Shanghai midnight and check attribution. Without scripts, the first eligible excerpt must remain. Hold fonts and viewport constant. Try short excerpts, the wrap boundary and two lines. Check available width, marks, wrapping and shelf positions in normal flow.

## Rebuild checks

Show only title and status for fiction. Align the date on the left with the essay title baseline. Use italic Georgia with tabular figures. Display 2025.04.05 with datetime 2025-04-05.

## How do I place the home heading and quotation marks?

Use the local site name as the only h1 on the home page. Visually hide it and keep it in the accessibility tree. Do not use display:none or aria-hidden on this heading.

Use the [same quote mark](blog-identity.md) at both ends. Rotate the right mark 180°. Shrink the marks on narrow screens and keep padding. Compare the [home screenshots](blog-fixtures.md) for overlap.
