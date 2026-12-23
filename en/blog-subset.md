# When must the Chinese font subset change?

## Product requirements

Cover works, punctuation, navigation, search and dynamically generated labels. Reuse a subset offline if the character set, source and output checksum are unchanged. System fallback cannot prove local coverage.

## Current implementation

Follow the [font roles](blog-fonts.md). Copy the Inter Latin variable font from the locked dependency. Collect hugo.toml, the backlink generator and files with md, html, js, json or toml extensions in content, layouts, assets/js and data. Scanning sources can include draft characters. Seed the set with common punctuation. The following lines give the seed, filter, source URL and source SHA-256.

```text
，。、；：？！（）【】《》〈〉「」『』〔〕“”‘’—…·％＆＊＋－／＝＠～￥
/[\p{Script=Han}\u3000-\u303F\u31C0-\u31EF\uFE10-\uFE1F\uFE30-\uFE4F\uFF01-\uFFEF]/u
https://raw.githubusercontent.com/google/fonts/2894aab31764f10f29c421bdfd2340d3b382d384/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf
a3041811a78c361b1de50f953c805e0244951c21c5bd412f7232ef0d899af0da
```

Sort unique code points. If the source, set or output digest changes, the output is missing or a rebuild is requested, verify the source font first. Stop on mismatch. Keep the license, origin, code points and output digest with the WOFF2. Distinguish the source digest from the subset digest.

## Verification

Open the actual WOFF2 with fontkit and test each code point. A missing glyph produces a warning in normal mode and a failure in strict mode. Add a new character, check failure, regenerate and check success. A full [build](blog-checks.md) also updates fonts. Inspect the working tree.

## Which missing glyphs does strict mode detect?

The original check collects code points from sources and tests the actual font. Strict mode can pass if a missing Han character occurs only in generated HTML. Insert the same missing character in separate source and output copies. Keep the font unchanged and run the strict check alone. A rebuild overwrites the output copy.

**Optional improvement**. In [release checks](blog-checks.md), also extract visible text and control labels from final HTML. Exclude scripts, styles and structured data. Apply the same character filter and check the binary font. Report the page, character and code point. Trigger runtime states to check messages that appear only after scripts run. The original site does not include this step.
