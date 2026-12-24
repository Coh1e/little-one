# How do you check that GitHub references in a blog are public?

## Product requirements

Readers must be able to consult references without the author’s account access. Cite public pages or Little One notes. Do not require readers to open blog source files, internal records or restricted repositories.

## Current implementation

Builds, isolated previews and the hosting platform scan references locally. The publisher verifies visibility online before pushing. A GitHub API outage still allows rendering, layout review and checks against known prohibited targets. Block the push until online verification passes.

Extract href and src from rendered pages. Also read GitHub URLs in paragraphs, list items, preformatted text and code. Join text split by highlighting within a code block. Keep adjacent paragraphs separate.

Reject links to index Markdown files under the blog source content directories. Recognize repositories on github.com, raw.githubusercontent.com, codeload.github.com and api.github.com/repos. Normalize the owner and repository name, remove a .git suffix and deduplicate by repository. This blog explicitly excludes Coh1e/blog and Coh1e/workstation. That rule makes no claim about visibility in other projects.

For online verification, use the deduplicated list from the freshly rendered pages. Send only the owner and repository name to the GitHub repository endpoint. Omit publisher credentials, file paths and query parameters. Set a 15 second timeout for each request and reject redirects. Require a successful response and both conditions below.

```text
private === false
visibility === "public"
```

## Failures and limits

On network failure, rate limiting, unknown permissions or missing fields, report that verification failed and stop the check. Retry when connectivity or quota returns. Do not infer private status. A public repository does not prove that a commit, file or passage exists. Check the claim against the cited material separately.

Treat 429 or 403 with zero remaining quota or Retry-After as evidence of throttling. Other 403 responses indicate refusal without establishing its cause. A 404 can mean missing or inaccessible. Distinguish timeout, network or redirect failure, malformed responses and unconfirmed visibility. Do not print response bodies or credentials.

Simulate unknown status, duplicate links and rate limits. Use fictional paths to test source link rejection. Check outgoing material at the [publication boundary](publication-boundary.md). Use [site checks](blog-checks.md) for internal targets.
