# How can you verify a rebuilt blog without the original articles?

## Product requirements

Test how the site handles content. Use fictional works. Write down expected results before you generate the site. If you derive all expectations from the output, missing pages can disappear from the expectations too.

## Independent tests for the current implementation

These are proposed acceptance tests for a rebuild. Some original checks depend on existing articles and fixed URLs. Create equivalent checks for your samples.

1. Create home and section templates for Chinese and English. Keep the layout, fonts and interface assets. Initialize data/excerpts.json to {"zh":[],"en":[]}. Use an empty array for permalinks.json. Build and check both home pages and the error pages. Do not show invented works or excerpts when no work is public.
2. Add an English essay with the slug sample. Add a separate draft. Put /en/writing/sample/ in the permanent URL list. Only the public essay should appear as a page, in English search and in the feed. Rename the public essay and check its original URL.
3. Add a Chinese translation and a short story. Add a book with two chapters. Check both language switches, direct access to the story and chapter order. Preserve 11 old fragment identifiers in a fictional essay. Request the page for each fragment and check the target element. A count alone misses renamed anchors.
4. Delete a frozen page in a separate negative test. The check must fail. Use a temporary essay outside the frozen list for normal withdrawal. After a rebuild, the essay must disappear from the output directory, search and feed.

## Related

[Work identity](blog-content.md) specifies which fields can change. [Build order](blog-checks.md) explains when to check the index. [Release verification](verifying-release-packages.md) explains why the expected list needs an independent source.

## Rebuild checks

Build an empty site and a first post independently. Then use the fictional files keyed by relative path in [sample.json](../shared/blog/sample.json) on a separate test site. Keep them out of production. [expected.json](../shared/blog/expected.json) lists 29 HTML files, 10 XML files and 11 share images. Compare paths and image sizes. Also check [old URLs](blog-deploy.md) and [first activation](blog-oracle.md).

The references show the Chinese home page and /zh/writing/walk/ in Edge 159 at 820px height, device pixel ratio 1 and reduced motion. Fonts and year can change pixels.

Compare [mobile home](../shared/blog/evaluator-home-375.png), [desktop home](../shared/blog/evaluator-home-1280.png), [mobile article](../shared/blog/evaluator-reading-375.png) and [desktop article](../shared/blog/evaluator-reading-1280.png). Use [reading positions](blog-layout.md) to isolate shifts.

The manifest lists comparison targets. Its derivation has not been verified item by item. Separately derive which pages must appear or be absent from work identity. Keep a negative check that removes a frozen page. Never overwrite the reference from this run. See [independent evidence](independent-evidence.md).
