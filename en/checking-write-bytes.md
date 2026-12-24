# Did the destination receive the bytes from this write?

Compare the destination with the bytes from this write. Two independent saves of the same records can produce different bytes.

## Check one write

1. Let www-kdbx open the proposed output first. Keep its digest.
2. After the write stream closes, read the actual destination again. Do not use the candidate in memory for this read.
3. Compare the digests. Report a failed check if the read fails or the digests differ.

Return a readable old file in a test. The check must fail when its bytes differ from the proposed output. Matching digests cannot detect a field that the writer omitted before the write.

## Evidence

The www-kdbx browser code reads the destination after the stream closes. The save test checks rejection of stale data. No tests were rerun for this review.

- [www-kdbx / c/vault/kdbx.c#L90-L124](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/kdbx.c#L90-L124)
- [www-kdbx / c/web/vault_io.c#L226-L240](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L226-L240)
- [www-kdbx / c/vault/test.c#L94-L108](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/vault/test.c#L94-L108)

## Related

- [Why read output after closing stdin?](reading-after-stdin-eof.md) Does the readback match but the end is missing? If a child produced the bytes, check when the caller stopped reading.
- [How can a write preserve later edits?](preserving-later-edits.md) Check for competing edits before replacement.
- [What did a save preserve?](verifying-saved-data.md) Every byte matches, yet an attachment is missing. How can you detect omissions that happened before the write?

[↩ Little One](README.md)
