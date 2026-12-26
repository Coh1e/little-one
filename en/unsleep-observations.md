# What did the old Unsleep core do at the boundaries?

These excerpts come from simulated replays of the session core at 0c580ec. Events were serial, releases were assumed successful and old replies did not cross restarts. Full release means the core issued an action to release both requests. Neither actual Windows release nor overnight downloads were measured.

## Battery power with the default 20% limit

Start each launch case fresh.

| Historical input | Core observation |
| --- | --- |
| Launch at 19% or 20% | Denied for low battery, no resource action |
| Launch at 21% | Active, system request issued, unconfirmed |
| Continue above, succeed, then report 20% | Low battery stop, one full release |
| Effective at 80%, read 19% while changing to 10% | Low battery stop, one full release, 10% retained |
| 30 minute setting, 80% at second 1795 and 20% at second 1800 | Low battery stop, one full release |

Another attempt to set 25% read 19%. The limit stayed at 20% and the core stopped for low battery. The adapter reported power before submitting the setting. This record cannot decide whether invalid input itself must trigger sampling. See the [limit rules](unsleep-battery.md).

## Same final state, different actions

Restart manually and stop before the system reply. One full release occurs. Late success adds another full release. Late failure adds no action. Both retain manual stop.

With system inhibition effective, lock during a pending display request. Success while locked releases only the display and preserves the choice. Unlocking first produces no duplicate request and success activates the display request. In a separate 30 minute run, locking at second 1700 released only the display. Expiry at second 1800 still triggered full release.

All excerpts share the same old core. Raw replay logs are not included. When changing [session choices](unsleep-session.md), preserve historical differences under the [evidence correction guidance](independent-evidence.md).

[↩ Little One](README.md)
