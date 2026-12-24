# How do you apply Sujian (素笺) to a reading site?

Let readers start reading when they open a link. Keep the text in one continuous column. Use type size, space and thin rules to show structure. Put controls where readers need them. The black and white lighthouse identifies the blog. Other sites can keep their own marks.

## Start with one article

Use an article with a heading, long paragraphs, links and code. Try the sample palette below. For a manual check, switch between light and dark themes on the same paragraph. Check body text, secondary text, links and keyboard focus in each theme.

| Role | Light | Dark |
| --- | --- | --- |
| Background | `#faf9f6` | `#1b1b1a` |
| Headings | `#272622` | `#ebe9e3` |
| Body | `#393833` | `#dad7cf` |
| Secondary text | `#6b6962` | `#aaa9a0` |
| Links and focus | `#924431` | `#eea48b` |

Center the column and align text to the left. Set the maximum width to 576px, the font size to 18px and the line height to 1.9. At viewport widths of 600px or less, use 17px text and 22px side margins. Underline links in the text. Give keyboard focus a visible outline.

Use Noto Sans SC for Chinese. Fall back to PingFang SC, Microsoft YaHei and sans-serif in that order. Use Georgia for Latin text in articles, Inter for interface text and IBM Plex Mono for dates and code. Build a local WOFF2 subset from site content. Include navigation, headings, excerpts and punctuation. Rebuild it when content changes. Keep system fallbacks for characters in books that users import.

## Place controls by task

- On a blog, put the article below its title. Keep subscription dialogs clear of the first paragraph.
- In a knowledge base, link terms to definitions. Put backlinks at the end.
- On a documentation site, put the contents beside the text on wide screens. Collapse them on narrow screens. Keep horizontal scrolling inside long code blocks.
- In a book reader, link to the next chapter at the end. When the toolbar closes, keep a keyboard-accessible button to show it again.

## Manual checks

Read a page at phone and desktop widths in both themes. Check that the first paragraph is visible and the text fits without horizontal scrolling. Use Tab to reach a link and return to the text. Check glyph coverage in the build. Inspect the fonts that the browser renders for Chinese. CSS declarations alone cannot reveal fallback for missing glyphs.

If the contents panel might interrupt reading, [compare two designs](testing-design-assumptions.md). Ask readers to find the same section and return to the original paragraph in each version. Count how often they lose their place.
