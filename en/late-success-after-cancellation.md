# What if success arrives after cancellation?

Check for an external change first. Discard an expired read-only result. If the request acquired a resource, use the current user choice to decide what to keep.

## Delay a display request

Unsleep requests system sleep prevention and display power separately. Start with sleep prevention active. Delay the display result. Inject the same success result in each state.

| State at callback | Expected action | State to keep |
| --- | --- | --- |
| Running, unlocked, display still wanted | Confirm display power | Both requests active |
| Screen locked | Release only the display request | Sleep prevention, deadline and display preference |
| User cleared the display option | Release only the display request | Keep sleep prevention and deadline. Clear the preference |
| User stopped the session | Release both requests again | Session stays stopped |

## Check again before execution

The display-only release also requests sleep prevention again. If the session stopped after queuing, release both requests instead. Simulate a failed release. Expect an unconfirmed status.

For a read-only check, close the backup list in www-kdbx. This changes the view ID. An old query must not update the new view.

For concurrent sessions, start another session before the old callback arrives. Check that cleanup keeps the new resources. A single request test does not cover this case.

## Who can still clean up?

Distinguish stopping, confirming release of this holder’s share and releasing every holder’s share. [Request counts](unsleep-requests.md) can survive a single decrement. If the process disappears before cleanup, the normal exit path proves nothing about the remaining effect. Check what the platform reclaims and whether another holder remains. Compare [independent holders](windows-download-awake.md) before attributing the result.

## Evidence

The Unsleep model tests at `0c580ec` injected a late display success. The lock test required a display-only release with sleep prevention still active. The manual stop test required one full release at stop and another on late success. The session had to stay stopped.

The Windows implementation called `SetThreadExecutionState` and reported the result synchronously.

- Prevent sleep and keep the display on with `ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED`.
- Release only the display request with `ES_CONTINUOUS | ES_SYSTEM_REQUIRED`.
- Release both requests with `ES_CONTINUOUS`.

A display-only release requests sleep prevention again. If the session stopped after queuing, the implementation released both requests at execution time.

The model tests cannot show that the same sequence occurred on Windows. Project records show that power behavior on a device still needed a retest for v1.0.0. Changes between AC and battery power, lid closure and Modern Standby were unverified on battery-equipped devices.

The www-kdbx example covers only a view update. No tests were rerun for this review.

- [www-kdbx / c/web/vault_io.c#L86-L112](https://github.com/Coh1e/www-kdbx/blob/02a83453b166b4c3343f7d8610bcd1e4adae831f/c/web/vault_io.c#L86-L112)

## Related

- [How can automation preserve a manual action?](automation-feedback-loops.md) If cleanup triggers a notification, how can you recognize your own action without suppressing a new user request?
- [Why read output after closing stdin?](reading-after-stdin-eof.md) Stopping a wait does not guarantee the work has stopped. What can a child still send after its input closes?
- [Which index results can you reuse for unchanged notes?](refreshing-backlinks.md) Why can you discard a partial scan after cancellation but still have to deal with a request that keeps the screen on?

[↩ Little One](README.md)
