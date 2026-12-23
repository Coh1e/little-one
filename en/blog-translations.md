# How do you publish, translate and withdraw an essay by language?

## Product requirements

Either language can appear first. Show only published versions. Keep the work identity across translations. Manage the date, title, description, excerpts and text for each version. Preserve the facts, tone and limits of the original. Use background knowledge to understand the text without silently adding it.

## Current implementation

Keep index.zh.md and index.en.md in one directory with the same translationKey. A new translation defaults to the original slug. Preserve the published URL of an existing translation even when its slug differs. Check review and published copies by [work identity](blog-content.md). Preserve the date and URL when editing a translation. Do not create empty placeholders. Use actual titles and headings in the target language for wiki links. To refer deliberately to an untranslated source, use a regular link with a language label.

Each version has its own [canonical URL](blog-routes.md). Offer the switch only for other published translations. Declare the current version and available translations as language alternatives. In data/excerpts.json match key to the translation key within the language. The text must be a continuous passage from that version. Do not attach a source excerpt to a translation.

## Verification

Pair a public English essay with a Chinese draft. Use a shared translation key and different slugs to simulate two existing URLs. Expect only an English page, search entry and feed item. Publish Chinese and check both switches and dates. Withdraw the temporary Chinese version outside the frozen list and rebuild. The English URL remains. Remove the obsolete switch and Chinese index entry. Use the [withdrawal tests](blog-fixtures.md) for frozen URLs.

Translation pairing does not resolve [links in the text](blog-links.md). Sample both languages in the [feed and metadata checks](blog-feed.md).
