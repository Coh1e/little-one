# How do URLs stay stable on a bilingual blog?

## Product requirements

Redirect the root temporarily to /zh/. Give each language its own home page. The language and a stable slug determine an essay URL. A title change must preserve the URL. Show a language switch only for a published translation of the same work.

Configure the static host to redirect / to /zh/ with status 302. Iterate over .Translations in the template to create switch links. Set the canonical URL to the current page. Declare language URLs for the actual versions in .AllTranslations. Do not use the other home page as a substitute translation.

## Verification

Publish only /en/writing/sample/ first. Check that there is no switch to Chinese. Add /zh/writing/sample/ and check both directions. Withdraw the Chinese version. The original English URL must still work. A file preview cannot verify the 302 response from the host.

## Related

[Work identity](blog-content.md) explains how to pair translations. The [page layout](blog-access.md) shows where to put the switch.

## Rebuild checks

Use separate URLs for the archive and each essay. L is zh or en. Use /L/posts/ for the archive and /L/writing/slug/ for an essay. Set the posts permalink for page only. Keep the section path. Archive search reads /L/search.json. Use /L/fiction/ for the catalog. Check old URLs in the [deployment list](blog-deploy.md).
