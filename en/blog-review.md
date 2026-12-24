# How do you preview one draft and preserve the published site?

## Product requirements

The author selects one essay and one language. Show that copy with the existing published content. Exclude other review copies. Preserve published files, output, fonts and excerpts. Approval of the text and authorization to go live are separate decisions.

## Current implementation

Use [translation key](blog-content.md) sample, language zh and slug first-walk. A preview needs no assigned Little One topic.

1. Accept zh or en. Start keys and slugs with an ASCII letter or digit. Allow underscores and hyphens after that. Read top-level TOML fields translationKey, slug and draft. The key must match the argument and draft must be true.
2. Inspect the same language file in each content/posts subdirectory. Allow at most one match by key. Preserve the existing slug. Stop if another key uses the slug or target directory. If both versions changed, compare the text first. Identity checks cannot tell which copy is newer.
3. Keep public content, assets and build inputs in an isolated copy. Add only the selected manuscript. Clear its draft state only in the copy.
4. Run the [build checks](blog-checks.md) and require /zh/writing/first-walk/index.html. Scan references locally without sending draft repository names to GitHub. A passing preview cannot replace online verification before release. Check mode exits here. Interactive mode reads the output into memory, removes the temporary copy and listens on 127.0.0.1. Replace original site URLs with local URLs in text pages. Send no-store responses.

## How does the isolated copy get its build dependencies?

Start with an empty temporary directory and run the full build there. Supply Hugo, Node.js, package dependencies, font sources and required caches explicitly or configure readable dependency paths. Keep generated files and writable caches inside the copy. Avoid relying on production output or undeclared files in the original working directory.

A module can load even when a relative font path fails. If the build reads Inter or IBM Plex Mono files directly, verify access from the actual working directory of the copy. See [font subsetting](blog-subset.md) for the Chinese font source.

## Verification and failure

Run both check and interactive modes with the same manuscript. In a separate disposable environment, remove a required font file or build tool. If the dependency is unavailable, both modes must report the error, exit with a nonzero status and start no server. Clean up the temporary copy on success and failure.

Compare file lists and hashes for content, output, static files and review copies before and after preview. Add another unselected draft and check that the preview index excludes it. A key conflict must stop before building. Keep the source on failure and check temporary files. A local preview URL does not establish public availability.
