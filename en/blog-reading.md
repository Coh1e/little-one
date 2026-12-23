# When does an essay need a contents panel and how do readers return?

## Product requirements

Start short essays directly. Let readers jump between sections in long essays. Keep the page clear on downward scroll and make the contents available on the way back. Restore the reading position when possible after a visit to another page.

## Current implementation

Require at least 3 level two headings in rendered content and at least 1000 Unicode code points of plain text in Chinese or 2300 in English. Count characters in English. Include levels two and three. Place a closed native details element after the title and date and before the text. It works without scripts.

After the contents slot leaves the top of the viewport, show a collapsed floating control on upward scroll. Reserve the original height if the panel was open. Restore the inline layout when the slot returns. Hide the closed floating control on downward scroll. Escape closes the panel and returns focus to the summary. Close on a normal link click. Preserve the layout on a modified click that opens a tab.

When leaving for another page on the site, put scroll position, fragment and expansion state in the current history entry. Check the fragment before restoring. Leave same-page fragment history to the browser. Pass a search query through sessionStorage only for the matching URL. Retain native anchors if storage fails.

## Verification

Try a long essay with 2 level two headings, a short one with 3 and a long one that satisfies both conditions. Only the third gets a panel. Use the [reading checks](blog-access.md) for return and keyboard tests. Fiction uses [separate progress records](blog-resume.md).
