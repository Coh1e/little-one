# How do short stories, serials and complete books share a catalog?

## Product requirements

Open a short story directly. Open a book at its contents page. Show progress, order and completion. Omit books with no public chapters. Draft chapters must not change visible progress.

## Current implementation

Select by language. Put stories in the complete group. Use finished for books. Use the later of the book date and the latest public chapter date for updates. Sort each group by descending update time and put ongoing works first. Prefer an excerpt to a description in the full list. Use compact rows on the [home page](blog-home.md).

Build one reading sequence by [chapter weight](blog-content.md). Group adjacent chapters with the same volume in a collapsible section. List ungrouped chapters directly. Number regular chapters across volumes. Special chapters contribute to reading order and word count but take no number. In Chinese count each Han character and each run of ASCII letters and digits as one unit. Use Hugo WordCount in English. Reverse both groups and their entries for reverse display only.

Place previous, contents and next links in that order. Omit previous on the first chapter. On the last chapter show The end or To be continued according to completion. Mark the last chapter read using the [progress record](blog-resume.md).

## Verification

Use a prologue, one chapter in each of two volumes, an afterword and a draft. Expect 4 readable entries and 2 regular chapters. Insert a special chapter and rename the second regular chapter. Preserve its number and URL. Check that a book without volumes has no empty volume heading.

## Rebuild checks

For example, show 第 1 章　first or Chapter 1　first in the contents and reader. Separate the number prefix and title with U+3000. Show only the title for a special chapter. Label a short story 短篇 or Short story. With two regular chapters use 连载中 · 更新至第 2 章 or Ongoing · 2 chapters. After completion use 全本 · 2 章 or Complete · 2 chapters. With only special chapters use 连载中 or 全本, in English Ongoing or Complete.

## Why does a chapter sentence fail to match?

Use the catalog filter to find works by title, description or excerpt. Keep chapter text out of the [essay index](blog-search.md). Distinguish an empty catalog from a search with no matches.

Show an excerpt when available, otherwise the description. Search both. The old filter also matched visible status text. Wait for composition to end, trim and ignore case. Expand matching groups and hide empty ones. Clearing restores prior expansion. Escape clears and returns focus to the button. Hide the button if no fiction is public.

Use a book with both an excerpt and a description. Test words unique to the description, the excerpt and the chapter body. Only the first two should match. Check a previously collapsed group after closing the filter.
