# Why did an unchanged note lose a link?

www-editor first looks in the directory of the source note. Otherwise the name must be unique in the notebook. A new file can change the target of an existing link.

## Change the candidates one at a time

Write `[[topic]]` in home.md at the notebook root. Refresh the link list after each action.

| Action | Expected target |
| --- | --- |
| Add only sub/topic.md | sub/topic.md |
| Add other/topic.md | Ambiguous. Neither note gets a backlink. Manual navigation allows a choice |
| Remove other/topic.md | sub/topic.md again |
| Add topic.md beside home.md | The local topic.md |

The link still opens after the last step. Check the target path to detect the change. Use `[[sub/topic]]` in www-editor to select the path from the root. Check the path after a move or rename. Other tools can use different rules.

## Evidence

The www-editor report records backlink removal and recovery on Windows and WSL Ubuntu. Manual navigation permits a choice when a name is ambiguous. No tests were rerun for this review.

- [www-editor / src/app/relations.c#L79-L116](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/src/app/relations.c#L79-L116)
- [www-editor / README.md#L226-L229](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/README.md#L226-L229)
- [www-editor / docs/design/files/navigation.md#L26-L46](https://github.com/Coh1e/www-editor/blob/62ee07bce1f7676f3b35b641f6a4e70c72fdc32e/docs/design/files/navigation.md#L26-L46)

## Related

- [When are two files the same?](file-identity.md) An explicit path resolves the link. If it points to a copy, should that copy inherit reading progress?
- [Does a package contain the intended release?](verifying-release-packages.md) A local link works. Will it still open if a translation is missing from the package? Check the extracted files.
- [Which index results can you reuse for unchanged notes?](refreshing-backlinks.md) Adding a namesake leaves the source text intact. Which parsed data can stay and which links need a new decision?

[↩ Little One](README.md)
