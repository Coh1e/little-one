# How do you publish a reviewed essay and preserve old entry points?

## Product requirements

The author chooses the work, language and revision to release. Preview, permission to publish and successful deployment are separate states. Readers use the site. Little One ships independently. The blog repository on GitHub tracks implementation versions. The [definition in Little One](blog-purpose.md) sets the product requirements.

## Current implementation

1. Compare the approved [preview](blog-review.md) with the current published copy. Reconcile changes if both moved. After release approval, put the selected language file under its content/posts directory and set draft to false. Preserve existing URLs, translation relationships, dates and valid anchors. Review excerpts and backlinks.
2. Before each push to main, run the [release checks](blog-checks.md) with npm run check:release on exactly the intended inputs. Repeat after changes. Stop if online verification fails or was skipped. A direct push bypasses this step. A successful hosted build does not establish public visibility. Verify the repository, branch and actual commit scope. Review the font and manifest together if they changed. Exclude temporary directories, dependency caches and generated output. Commit only authorized changes.
3. The original site connects Cloudflare Pages to the main branch of blog. A push triggers deployment. Build with npm run build and publish public. Match the local Hugo and Node.js environment. On another host keep equivalent build, redirect and error behavior. Use your own domain and contact details.
4. Check the revision in the deployment result. Use public URLs to verify the new page, legacy anchors, language switch, search, feed, share image and sitemap. Check actual redirect statuses and destinations. A completed build does not prove that edge locations serve that revision.

## Routes and failure

Redirect the root to /zh/ with 302. Copy the Chinese 404 page to the root 404.html. Unknown paths must return an error status. Redirect /wiki and /wiki/ to the Chinese Little One entry with 301. Map existing language entries, old topic slugs and .html paths to Markdown in the same language first. Use /wiki/* last to pass remaining paths to raw files on the main branch of Little One. The old /AGENTS.md also has a migration rule. Do not assume every new short path exists.

Keep Little One snapshots out of public. On failure or mismatch report the visible version and unchecked items. Keep approved work. Rollback or republication requires authorization.

## Rebuild checks

Use the [legacy snapshot](../shared/blog/_redirects) to compare source, destination, status and order for 51 rules. Both /wiki/zh/ambiguous-wiki-links and its .html form use 301 to reach the same Markdown. A wildcard cannot add the extension. Decide which routes a new site inherits.

For the original stack, copy the shared [_headers](../shared/blog/_headers) unchanged to static/_headers. Every build must produce public/_headers at the root of the publish directory alongside public/_redirects. Rebuild the test site from an empty output directory and compare the result byte for byte with the original. Stop delivery if the file is missing or differs. Other hosts may use equivalent configuration. Verify actual responses separately.

The original site declares Content-Type text/markdown; charset=utf-8 and Content-Disposition inline for /AGENTS.md and /wiki/:lang/:topic.md. The destination controls headers after redirects. The robots.txt content is User-agent: *.

## How do I preserve the machine entry format?

Serve [llms.txt](../shared/blog/llms.txt) at the site root. Keep its Markdown heading and three labeled links to the repository and the Chinese and English indexes. Check the default and fallback URLs in the [oracle](blog-oracle.md). Three bare URLs can resolve to the same destinations but lose the labels and language hints.
