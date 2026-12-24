# Does a package contain the intended release?

Use the commit for the selected tag to build the expected manifest. A list from the finished package alone cannot reveal an omitted file.

## Compare each entry

1. Record the tag and commit. Use the release rules at that commit to list relative paths and expected contents.
2. Extract the package into a separate directory. Report missing paths, extra paths and different contents at matching paths separately.
3. Resolve relative links from the directory of each guide. Check that each target is inside the package and readable.

## Keep the file count constant

Remove a translation. Add an unrelated image. Replace a guide with its previous version under the same name. Expect one omission, one extra file and one content difference.

This is a proposed test. A check of source files alone cannot confirm the contents of the final archive.

## Related

- [What did a save preserve?](verifying-saved-data.md) The packaged file matches the expected version byte for byte. How can you check whether its creator omitted a record?
- [Why did an unchanged note lose a link?](ambiguous-wiki-links.md) An extra note with the same name can redirect a wiki link. Check the resolved path even when the link opens.

[↩ Little One](README.md)
