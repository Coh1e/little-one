# How much width should text, the home page and narrow navigation use?

## Product requirements

Allocate space by [Sujian](sujian.md) reading tasks. Center one column of left aligned text. The home page can show two sections side by side. Let wide tables and long code scroll inside their own boxes. Keep the page itself within the viewport.

## Current implementation

Select values by viewport width. Use the smaller of the limit and the available width minus both gutters.

| Viewport | Text limit | Each gutter | Text size | Top and bottom padding |
|---|---|---|---|---|
| >600px | 576px | 36px | 18px | 36px, 28px |
| 376–600px | 576px | 22px | 17px | 19px, 20px |
| ≤375px | 576px | 18px | 17px | 19px, 20px |

Use a line height of 1.9 and 1.12em after paragraphs. Set the main heading to 1.6875rem, or 1.4375rem at ≤600px, with line height 1.42. Use 1.18em for level two and 1.04em below it, line height 1.55 and margins of 2em above and 0.7em below. Limit images, code blocks and tables to the column.

Limit the home page to 700px. At ≤700px use 576px and the [single column rules](blog-home.md). Allow header wrapping. Controls normally use 44px. At ≤440px subtract 110px from the container width, divide by 6 and clamp to 32–44px. At ≤360px put navigation on its own row and restore 44px. At ≤355px extend the header by 7px on each side.

## Verification

Without scrollbar space, expect 339px of text at 375px, 556px at 600px and 529px at 601px. The gutter change explains the decrease. Check long titles and [keyboard focus](blog-access.md) at 320, 360, 440, 700, 701 and 1280px too.

## How do I locate a vertical offset?

Place the wordmark and navigation in a wrapping flex container. Use a 4px row and column gap. At ≤360px put the navigation on its own full row with space between controls. Each row is 44px high. Use monospace dates in essay headers with weight 400 and line height 1.6. Use 0.78125rem by default and 0.75rem at ≤600px. Do not apply the italic [home dates](blog-home.md) here.

Use walk from the [fixtures](blog-fixtures.md). Stay at the top, wait for fonts and keep the contents closed. [reading-boxes.json](../shared/blog/reading-boxes.json) covers nine widths per language. Each pair gives the viewport top and height in CSS pixels. Compare nav, title, date, contents summary, first paragraph and longest paragraph in order. In Chinese at 320px the navigation starts at 67px and the first paragraph at about 278.84px. At 1280px the date is 20px high. Locate the first offset. Other fonts can change line breaks.

If the header shifts first, check the top margin of main at 44px and the gap below the article header at 27px. At ≤600px use 32px and 21px. Verify [fonts](blog-fonts.md) before judging the difference.
