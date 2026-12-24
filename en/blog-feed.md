# How do search engines and feed readers find the correct language version?

## Product requirements

Let readers subscribe to all public essays in the current language. Keep pages, feed items and [share images](blog-cards.md) in the same language. Exclude drafts and fiction from the essay feed. Keep error pages out of search results.

## Current implementation

Use absolute self canonicals and real hreflang alternates on indexable pages. In JSON-LD use WebSite for home, BlogPosting for essays and WebPage for other regular pages. Date each language version independently.

| Language key | HTML lang and JSON-LD inLanguage | Open Graph locale |
|---|---|---|
| zh | zh-CN | zh_CN |
| en | en | en_US |

Prefer an explicit description for an essay. Otherwise turn the automatic summary into plain text and decode entities. Replace aliased wiki links with their labels before removing other double brackets. Apply Hugo truncate 150 and trim whitespace. This runs before [body link resolution](blog-links.md). A visible alias in a summary does not prove that the target exists.

Declare index.xml under the current language home page. RSS 2.0 lists all published essays by descending date and ascending weight within a day. Give each item a title, absolute link, the same URL as guid, pubDate with time zone and an XML escaped description. Use the sitemap to discover pages. Feed item count does not measure the whole site.

## Verification

Publish [single-language and translated samples](blog-translations.md). Compare canonical URLs, switch targets, structured dates and feed links. Check the parsed text of a description with & and a wiki link alias. Add a story and a draft. Neither belongs in the essay feed.

## Rebuild checks

Use only the site name for the home title. Use Page · Site elsewhere. For each indexable page include @context, @type, name, url, description, inLanguage and image in JSON-LD. Add headline, datePublished and author for essays. Set article:published_time to the same date and time. Set twitter:card to summary_large_image. Include title, site_name, type, locale, url, description, image, image:alt, image:width and image:height in Open Graph. Use article for essays and website elsewhere. Use absolute image URLs.

The original stack also emits index.xml for posts, fiction and each chapter book directory. Each self link points to its own feed. Each feed still lists essays in that language. Compare paths and entries with the [fixtures](blog-fixtures.md). Record the compatibility difference if another stack keeps only the main feed. For stack parity verify the generated sitemap.xml, zh/sitemap.xml and en/sitemap.xml.

## Which fields depend on the page type?

- Use the site name for home. Use the original chapter title followed by the site name in the browser tab. Number the visible h1 by the [chapter rules](blog-books.md). The fixture tab shows “first · 未经授权”. The heading shows “第 1 章　first”. The Hugo root redirect uses the absolute Chinese home URL as its title.
- Use “404 · Site” for a missing page. Keep noindex and the feed link. Omit description, canonical, language alternates, Open Graph, Twitter card and JSON-LD.
- For ordinary pages use the page description or the site description in the current language. For essays use the summary rules above. Reuse the result for the page description, og:description and JSON-LD description. Check against the new values after changing the configuration.
- Set essay author to Organization. Use the local site name for name and its absolute home URL for url. Emit share-quote only if a matching excerpt exists in that language. Use the first match for both share-quote and og:image:alt. Without an excerpt use the title only as alternative text. For other pages use the site name as alternative text. Check the [share image](blog-cards.md).
