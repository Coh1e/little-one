# How can automation preserve a manual action?

Skip only a notification that you can trace to the current operation. Two actions can use the same path at almost the same time.

## Identify a manual return

An example organizer archives files in an inbox. A user uses the organizer to move a file back to the inbox.

1. Before the move, record the operation ID, target and expected result.
2. Compare each field with the notification. Skip this archive action only if all fields match.
3. Clear the record after you process the match. Also clear it on failure or timeout.
4. If only path and time indicate the source, keep the file and request confirmation.

## Test in a temporary directory

| Action | Expected result |
| --- | --- |
| Return the file | The file stays in the inbox |
| Immediately create a new file with the same name | The usual rules apply to the new file |
| Simulate a failed move and send another notification | The failed move does not suppress the next action |

This example illustrates the decision. No test ran on a real inbox.

## Related

- [How can an editor commit an IME result once?](ime-single-commit.md) Two moves can share a path. How can entering 好 twice expose the same mistake in an editor?
- [What if success arrives after cancellation?](late-success-after-cancellation.md) Even if the notification is yours, the user may have cancelled. What should you do if the request already took effect?

[↩ Little One](README.md)
