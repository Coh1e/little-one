# How can an essay keep the same share image from day to day?

## Product requirements

Give each language a site image. Use the first selected excerpt for the essay in that language or fall back to its title. Keep the image independent of the [daily home rotation](blog-home.md). Match the alternative text to the excerpt or title.

## Current implementation

Read og:image, og:type, og:title, share-quote and article:published_time from [page metadata](blog-feed.md). Use /og/{lang}/site.png for the site and /og/{lang}/writing/{slug}.png for essays. Reject a mismatched language directory, conflicting essay paths, missing titles and missing or malformed dates.

Produce a 1200 × 630 PNG. On the #1B1B1A site background, center a circular lighthouse 194px across and a 92px name with a 51px gap. Use #FAF9F6 for the essay background and #272622 for text. Inset each side by 89px. Center the text at y = 268px within 364px of height. Center the imprint at y = 531px with diameter 72px, gap 23px and name size 40px in Chinese or 42px in English. Right align the YYYY.MM.DD date in 29px IBM Plex Mono.

Unpack [local fonts](blog-fonts.md) into outlines. For excerpts use Inter 400 and Noto Sans SC 450. For titles use 560 and 590. Normalize to NFC and collapse whitespace. Find each glyph or stop if it is missing. Add 0.018 to each advance in em for Chinese and subtract 0.025 for English. Use line spacing factors of 1.5 and 1.32 respectively.

L is total width, H is the spacing factor, Q indicates an excerpt and M is the widest wrapped line in em. Target the remaining average line width. Avoid starting with closing punctuation or ending with opening punctuation. Add 8 to the deviation for splitting Latin letters or digits. Subtract 4 at a Chinese pause or a space after a colon. Choose the lowest score.

```text
N = max(1, min(Q ? 3 : 2, ceil(L / 10)), floor(sqrt(L * 364 / (1022 * H))))
S = min(Q ? 64 : (L > 17 ? 78 : 100), 1022 / M, 364 / (1 + H * (rows - 1)))
```

Wrap to the target N. Position the actual number of rows around the center at size S. Convert to SVG paths and render with Resvg with system fonts disabled.

## Verification

Give one essay two excerpts. Reverse them and rebuild. The first controls the image. Remove both and expect the title. Also test unbroken text, a missing glyph and path collisions. Find the lighthouse master under [visual identity](blog-identity.md).
