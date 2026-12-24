# How do you know the checks cover the current site build?

## Product requirements

List expected pages, languages, old URLs and fragments from the inputs. Compare with the output. A list derived only from the output can miss absent pages. See [release verification](verifying-release-packages.md).

## Reproduce the frozen stack

The snapshot uses Hugo 0.168.0, Node.js ≥22.12 and npm. Set HUGO or use PATH. Use hugo.toml, ES modules and package.json. Use content for works, layouts for templates, assets for styles and scripts, data for excerpts, static for copied files, scripts for build tools and public only for output. Generate a lockfile on installation, then use npm ci.

cheerio 1.1.2 · @resvg/resvg-js 2.6.2 · @fontsource-variable/inter 5.2.8 · fontkit ^2.0.4 · subset-font ^2.4.0

Run npm run build to subset content and interface fonts before invoking Hugo.

```sh
hugo --minify --cleanDestinationDir
```

Copy public/zh/404.html to public/404.html. Resolve links and backlinks per language before indexing. Generate images from fresh metadata, then verify. Stop on failure. Hugo alone skips postprocessing. npm test alone reads existing output.

Run the [withdrawal case](blog-fixtures.md) across two builds. Check disk, search and feeds. Test fiction and the bilingual Oracle separately.

1. Check index.html for frozen routes in permalinks.json. Inspect href, src, data-index and og:image in HTML. Append index.html to same-origin directories. Check files and fragment IDs in target HTML. Reject remaining agent.md files. Check [public references](blog-references.md) separately.
2. Check both archives, feed order, the first 5 essays on each home page, search membership and anchors. Each excerpt must fit in one index block of its essay. Check navigation, reciprocal translations, canonical URLs, sitemap, structured dates, image dimensions and contrast. Inspect the [font binary](blog-subset.md).

## Failure criteria

Remove a frozen page, break an anchor, omit a glyph and create a duplicate wiki link title in separate cases. The first three must fail. A duplicate title leaves plain text and a warning for review. The original site also checks a bilingual historical fixture and 11 old anchors. Use [synthetic equivalents](blog-fixtures.md) for a rebuild. Static checks still require [reading tests](blog-access.md).
