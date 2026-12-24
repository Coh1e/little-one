# How can a write preserve later edits?

Read the destination again before a save. Compare the current file with the version at open. The draft contains your own edits. It cannot tell you who changed the file.

## Create a conflict in two windows

1. Open version A in the first window. Edit it to B without saving.
2. Save version C to the same file from another window. Record the file bytes.
3. Try to save B from the first window. A differs from C. Cancel the replacement on conflict.
4. Read the file again. Expect the bytes of C. Check that B is still available in the first window.

Stop replacement if you cannot read the destination. The comparison detects differences present at that instant. Another write can occur before replacement.

## Evidence

The project guides specify the procedure and expected results. No tests were rerun for this review.

- [www-explorer / docs/agents/write-conflicts.md](https://github.com/Coh1e/www-explorer/blob/1cff06658f549743abc652dc272c24f51613956b/docs/agents/write-conflicts.md)

## Related

- [How can you tell whether users need an abstraction?](testing-design-assumptions.md) Version checks reveal conflicts. To see whether an author also needs dialogue kept in sync, repeat the task without that rule.
- [When are two files the same?](file-identity.md) Check that both reads refer to the same entry.
- [Did the destination receive the bytes from this write?](checking-write-bytes.md) After approval, verify the bytes at the destination.
- [How can you identify manual edits after deployment?](restoring-settings.md) A save uses the version at open. Why can a backup taken before deployment mislead you during recovery?

[↩ Little One](README.md)
