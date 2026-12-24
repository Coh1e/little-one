# What did a save preserve?

Use an independent implementation to read the input and output. Check each required item from the input list. A writer and its own reader can both ignore the same field.

## Change one title

Use synthetic data. Confirm the items below with PyKeePass first. Change one title in www-kdbx and save. Read the destination with PyKeePass.

| Item | Expected result |
| --- | --- |
| Edited record | Same stable ID. Specified new title |
| Attachments and custom fields | Original count, names, bytes and field values |
| History | Old versions remain readable. Additions and removals follow the rules |
| Unchanged record | Original ID, group and required fields |

## Make the check fail once

Prepare a second output with one attachment missing. The check must identify the missing attachment. If it passes, check whether it examines only the remaining output items. Opening a file proves only that the reader can open it. Limit conclusions to the samples and fields checked.

## Evidence

The www-kdbx edit test restores the record after an edit. The save test writes the fixture. The independent check samples the first attachment in three fixtures. It checks custom fields, the first history item and an unchanged entry in two newer fixtures. The project reports three passing CTest cases. The full table and missing attachment case extend those checks. No tests were rerun for this review.

- [www-kdbx / c/vault/test.c#L15-L49](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L15-L49)
- [www-kdbx / c/vault/test.c#L94-L108](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L94-L108)
- [www-kdbx / c/vault/fixtures.py#L67-L95](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/fixtures.py#L67-L95)
- [www-kdbx / docs/plan/README.md#L5-L8](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/docs/plan/README.md#L5-L8)

## Related

- [Did the destination receive the bytes from this write?](checking-write-bytes.md) An independent reader reports a missing field. First check whether it read the bytes just produced or an older version.
- [Does a package contain the intended release?](verifying-release-packages.md) An input list can reveal a missing attachment. Where should the expected file list for a release come from?

[↩ Little One](README.md)
