# Which power states permit Unsleep to run?

The old product protected battery life when power information was insufficient. Take the first match in the [original design](https://github.com/Coh1e/unsleep/blob/0c580ec6ac28bf5464b462ecb0e848a8e649d4a4/docs/design/behavior.md). On denial, refuse to start or stop immediately if active.

| Condition | Result |
| --- | --- |
| Read failed | Deny, unknown state |
| On AC or explicitly no battery | Allow |
| Source or charge unknown | Deny, unknown state |
| Charge ≤ limit | Deny, low battery |
| Charge > limit | Allow |

## Apply the old limit before the new one

Default to 20%. Accept only 10%, 20% or 30%. Allow changes while stopped. Reject invalid values. Reselecting the same value does not write to disk. Sample before starting, on power changes and when changing the limit. Process the reading under the old limit before saving the new choice. If still active, immediately recheck under the new limit. Compare the [old limit reduction](unsleep-observations.md).

While active, sample at intervals of at most 5 seconds. Record actual sample times. If dispatch stalls for 6 seconds, the right final reason cannot prove timely checks. Use the [transient low-charge example](independent-evidence.md) to check intermediate states.

## Windows unknown values

Interpret each [SYSTEM_POWER_STATUS](https://learn.microsoft.com/en-us/windows/win32/api/winbase/ns-winbase-system_power_status) field separately. BatteryFlag value 255 means unknown and includes bit 128. Exclude unknown before testing for no battery. BatteryLifePercent value 0 is valid and 255 means unknown. A successful read that confirms AC independently permits operation under the table.

[↩ The Temple](README.md)
