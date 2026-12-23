# How can readers recognize the same blog in two languages?

## Product requirements

The Chinese name is 未经授权. The English name is lowercase unauthorized. Use the site name as the byline on pages, feeds and share cards. Link it to the home page in the current language. Readers reach About from the [common navigation](blog-access.md). Keep the black and white lighthouse as a site symbol. Other sites that use [Sujian](sujian.md) can choose their own symbol.

## Current implementation

The header uses two lines of text in one link. Use a 104 × 44 SVG at 6.5rem wide. Start Chinese at (0,23) with total length 104, a Song style serif at 23px, weight 700 and a 0.65px stroke. Start English at (1,40) with total length 102, 14px Georgia, the accent color and a 0.3px stroke. Adjust spacing on both lines. Expose only the current language name as the accessible link name. Use an 18 × 18 seal for About.

Generate square PNGs at 16, 32, 48 and 180 pixels from one lighthouse master. Combine the first three in an ICO. Use 180 pixels for the touch icon. Dimensions alone cannot recover the original image.

## How do you check it?

Open pages in both languages. Both lines must appear. The links go to /zh/ and /en/ respectively. Check the lighthouse at small icon sizes. An earlier design used a lighthouse beside a single language name. Use the two lines to reproduce this version.

## Rebuild checks

Use [lighthouse.png](../shared/blog/lighthouse.png) for an exact rebuild. Its SHA-256 is 2e5144a776188be840548326d6d269ae0d659d1ccdd83ec9038b154d81460f19. Check the source before the small icons and [share images](blog-cards.md). Record a different mark as a site customization.

## How do I reproduce the header and quotation marks?

Use the nine inline SVGs in [symbols.json](../shared/blog/symbols.json). Apply the two-line styles above to wordmark. Select seal-zh or seal-en by page language. Keep the spark class on the star in oracle. The light and dark icons show the target theme. Use mail, rss and quote for email, feeds and the [home excerpt](blog-home.md). Show EN or 中 for the language switch. Let the icons inherit text color. Give each control an accessible name. Do not announce its icon twice.

Display the oracle at 20 × 20px. Allow the star to extend beyond the box. Display RSS at 22 × 22px. Size the control separately from its icon. The wordmark still depends on system fonts.
