# How do essays, short stories and books retain their identity?

## Product requirements

Assign stable identifiers to works and chapters. Manage titles, dates, order and language separately. Essays with the same title can be different works. Texts with different titles can be translations of one work. Each version has its own date and draft state.

## Deliberately separate identity and address

Use sample as the translation key and first-walk as the slug. Changing the title must preserve the pairing and old URL. Prefer lowercase letters, digits and hyphens in paths. Leave absent translations absent.

`translationKey` identifies a group of translations. The home page selects excerpts by language and matches each excerpt’s `key` to the essay’s translation key. The `slug` sets the last part of the URL. Use the translation key as the usual directory name for new works. Keep existing directories. Versions share a translation key. Each language keeps its published slug and has its own title, description and publication date. The published English URL is `/en/writing/first-walk/`.

Allow only one published match per language and translation key. Check [preview conflicts](blog-review.md) before replacement.

Put a short story in an index file. Give each language of a book its own _index file. Use finished for completion and set draft on each chapter. Order chapters by unique positive integer weight values. Insert 15 between 10 and 20, for example. Set special to true for chapters that do not use a regular chapter number.

## Verification

Rename a chapter and insert another. Check the existing URL and display order. Assign the same weight to two chapters. The build must report an error. A book with only a published contents page and no public chapters must stay out of the list.

## Related

Check translated URLs with [language routes](blog-routes.md). Use [sample work](blog-fixtures.md) to test renaming and withdrawal.
