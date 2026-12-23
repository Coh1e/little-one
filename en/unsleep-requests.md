# Why can the display turn off after I select keep display on?

Separate the choice, pending operation, confirmed request and actual effect. Under the [old behavior](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md), issue one display request only when the [session](unsleep-session.md) is active, the option is selected, the target session is confirmed unlocked, system sleep inhibition is in effect and the display request is neither active nor pending.

On lock or unknown lock state, release only the display request. Keep the choice, system request and deadline. Deselecting also clears the choice. Recheck on unlock. Deselecting and reselecting while pending must not duplicate the request. Show a selected but unapplied request as ineffective. [Session notifications](https://learn.microsoft.com/en-us/windows/win32/termserv/wm-wtssession-change) identify the session. Another session unlocking does not establish that the target is unlocked.

If an application or a display-only release fails while active, the old product stops the entire session and reports the cause without a retry loop. On full release failure, show both releases as unconfirmed. See [late success](late-success-after-cancellation.md).

## When using counted requests

[PowerSetRequest](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-powersetrequest) increments a count for an object and request type. [PowerClearRequest](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-powerclearrequest) decrements it once. An uncertain release on lock may leave a prior count outstanding. Blindly adding one on unlock and later subtracting one could leave a balance. A single full release action from the old core cannot establish a platform count of zero.

On Modern Standby systems running on battery, Windows terminates SystemRequired and ExecutionRequired requests 5 minutes after the system sleep timeout expires. Use the reference point in the PowerSetRequest documentation above. Do not count from the application call or extend this claim to display requests. Even without an app timer, verify [actual download behavior](windows-download-awake.md). Decide separately how to report lost effectiveness and handle remaining display requests.

[↩ The Temple](README.md)
