# How do you know the checks cover the current site build?

## Product requirements

List expected pages, languages, old URLs and fragments from the inputs. Compare with the output. A list derived only from the output can miss absent pages. See [release verification](verifying-release-packages.md).

## Which steps depend on earlier results?

Refresh fonts from content and interface text before generating pages in a clean output directory. Resolve links and backlinks per language before indexing. Build share images from the new metadata. Check the results last. Stop delivery on failure. Hugo alone omits postprocessing. Running npm test alone on the original site reads existing output and cannot prove freshness.

Build twice with the same inputs except for withdrawing an unfrozen essay on the second build. The page, search hit and feed item must all disappear. Check fiction samples and the bilingual Oracle separately to cover more than the current works.

1. Check index.html for frozen routes in permalinks.json. Inspect href, src, data-index and og:image in HTML. Append index.html to same-origin directories. Check files and fragment IDs in target HTML. Reject remaining agent.md files. Check [public references](blog-references.md) separately.
2. Check both archives, feed order, the first 5 essays on each home page, search membership and anchors. Each excerpt must fit in one index block of its essay. Check navigation, reciprocal translations, canonical URLs, sitemap, structured dates, image dimensions and contrast. Inspect the [font binary](blog-subset.md).

## Failure criteria

Remove a frozen page, break an anchor, omit a glyph and create a duplicate wiki link title in separate cases. The first three must fail. A duplicate title leaves plain text and a warning for review. The original site also checks a bilingual historical fixture and 11 old anchors. Use [synthetic equivalents](blog-fixtures.md) for a rebuild. Static checks still require [reading tests](blog-access.md).
