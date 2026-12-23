# How does the blog switch themes and keep text readable?

## Product requirements

Follow the system on first use. Share a manual selection across both languages. Label the button with the target theme. Without scripts, hide the button and retain system colors.

## Current implementation

Read appearance from localStorage before first paint. Accept only light or dark. Set data-theme on the root to override the system color-scheme. Follow system changes when there is no valid choice. Apply a click before attempting to save it. The current page must still switch if storage fails. Show the moon in light mode and the sun in dark mode. Update the title and accessible name together.

Map bg, ink, body, muted and accent to paper, headings, body, secondary text and links or focus in [Sujian](sujian.md). Add these site values for light and dark modes.

```text
highlight  #f2dcce #57372e
rule       #dedbd3 #44433f
code       #f1efe9 #252523
```

## Verification

Check ink, body, accent and muted on bg. Check ink and accent on highlight. Check body, muted and accent on code. The 18 pairs across both themes must each reach 4.5:1. Do not use the rule color for text. Use the [reading checks](blog-access.md) to test actual focus and behavior without storage.
