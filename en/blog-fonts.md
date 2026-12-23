# Which fonts should render mixed Chinese and Latin text?

## Product requirements

Distinguish work, interface, metadata and code through type. Text must survive a font download failure. The site name has its own [visual identity](blog-identity.md).

## Current implementation

Prefer Georgia for text and titles and Inter for controls. Follow [Sujian](sujian.md) for Chinese and system fallbacks. Use IBM Plex Mono for dates except italic Georgia in [home lists](blog-home.md). Use monospace code with tabs of 2 spaces.

- Serve WOFF2 locally. Use variable weights 100–900 for Inter and Noto Sans SC. Supply 400 and 700 for IBM Plex Mono. Use font-display: swap. Preload Inter in both languages and the Chinese subset on Chinese pages.

## Verification

Show Chinese characters, Latin letters, dates, punctuation and code together. Inspect the actual fonts in each run. Disable Georgia and check wrapping again. Add a character that was absent. Repeat subsetting in the [build order](blog-checks.md) and check coverage. A visible fallback glyph does not prove that the subset contains it.
