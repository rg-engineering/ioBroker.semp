# Older changes
## 2.1.0 (2026-09-08)
* (René) semp protocol verifaction added
* (René) added some additional verification checks for DeviceId and others 
* (copilot) Adapter requires node.js >= 22 now
* (René) dependencies updated



## 2.0.12 (2026-04-24)
* (René) bug fix for issue #451: device base ID is editable now

## 2.0.10 (2026-04-21)
* (René) bug fix for issue #445: planning requests corrected

## 2.0.9 (2026-04-13)
* (René) bug fix in admin, see issue #442: time settings in energy request corrected

## 2.0.8 (2026-04-12)
* (René) bug fix in admin, see issue #442: time settings in energy request corrected

## 2.0.7 (2026-04-06)
* (René) github workflow with node@24
* (René) see issue #433: make sure this.device.WallboxOID is defined before using it

## 2.0.5 (2026-03-17)
* (René) update dependencies + changes based on adapter checker

## 2.0.3 (2026-03-01)
 * (René) lint reported errors solved

## 2.0.0 (2026-03-01)
* (René) admin overworked completely with react and vite. **ATTENTION**: breaking changes in admin settings !!!
* (René) backend complete overworked with typescript

## 1.5.4 (2025-10-26)
* (René) bug fix sentry

## 1.5.3 (2025-10-04)
* (René) update dependencies + changes based on adapter checker

## 1.5.2 (2025-08-16)
* (René) new testing
* (René) issue #333 dishwasher sequence: off detection changed

## 1.5.1 (2025-05-31)
* (René) bug fix calculation of used energy

## 1.5.0 (2025-05-24)
* (René) see issue #333: new sequence to handle devices with quiescent current. ATTENTION: new dishwasher sequence is used for dishwasher devices optionally!
* (René) changes requested by adapter checker
* (René) dependencies updated

## 1.4.8 (2024-11-20)
* (René) update dependencies
* (René) issue #317: test with nodejs@22
* (René) issue #329: links to docu updated

## 1.4.7 (2024-09-13)
* (René) see issue #314: bug fix to use express@5.0.0

## 1.4.6 (2024-08-24)
* (René) update dependencies
* (René) bug fixes based on adapter checker recommendation

## 1.4.5 (2024-05-29)
* (René) see issue #250: no Power to be send for devices without measurement in off-status

## 1.4.4 (2024-05-28)
* (René) change of dependencies
* (René) wallbox: check and log wrong value for Wallbox3phaseSwitchDelay only if enabled

## 1.4.3 (2024-02-20)
* (René) wallbox: unnecessary warn messages deactivated
* (René) dependencies updated

## 1.4.2 (2024-02-16)
* (René) bug fix in create timeframes

## 1.4.1 (2024-02-12)
* (René) minor bug fix

## 1.4.0 (2024-02-12)
* (René) bug fix: see issue #206 - wallbox OID's selectable
* (René) bug fix: see issue #207 - wallbox maximum charge time adjustable 
* (René) see issue #208: timeframe can be disabled by user (optionally)

## 1.3.15 (2024-02-03)
* (René) bug fix: wallbox counter and status are not handled

## 1.3.14 (2024-01-12)
* (René) dependencies updated

## 1.3.13 (2023-11-19)
* (René) dependencies updated
* (René) fix exceptions reported by sentry

## 1.3.12 (2023-10-29)
* (René) some bug fixes based on changes in 1.3.11

## 1.3.11 (2023-10-28)
* (René) see issue #30: more OID's can be used with URL for wallbox
* (René) option to set recommnended current instead of power (useful for go-e)

## 1.3.10 (2023-10-03)
* (René) bug fix: removed missing Start() call in wallbox (avoid exception)
* (René) see issue #30: URL can be used to set recommended power to wallbox (attention: still only power, not current as needed for go-e)

## 1.3.9 (2023-09-24)
* (René) see issue #30: bug fix URL as string to be used

## 1.3.8 (2023-09-23)
* (René) see issue #30: URL can now be used directly to get status of wallbox (JSON only)

## 1.3.7 (2023-09-02)
* (René) see issue #30: bug fix for type based status check of wallboxes

## 1.3.6 (2023-08-28)
* (René) see issue #81: smaller bug fixes

## 1.3.5 (2023-08-26)
* (René) see issue #81: wallbox three phase enabler by URL
* (René) see issue #81: wallbox three phase switch time configurable (default 3 minutes)
* (René) see issue #74: check max power consumption added
* (René) dependencies updated

## 1.3.4 (2023-07-30)
* (René) dependencies updated

## 1.3.2 (2023-06-12)
* (René) bug fix: sentry reported exceptions fixed

## 1.3.1 (2023-06-11)
* (René) bug fix: exception in wallbox interface fixed

## 1.3.0 (2023-06-10)
* (René) see #17: additional checks for BaseID
* (René) check BaseId of every DeviceId when adapter starts
* (René) bug fix csv-logging: create file if not exist and complete filename is provided, was working with path name only before
* (René) additional debug: show last timeframe sent to SHM as datapoint for every timeframe

## 1.2.0 (2023-05-29)
* (René) device off at end of maximum running time and latest end overworked; option "Switch Off At End Of Timer" removed

## 1.1.0 (never released)
* (René) issue #30: URL as another option for configuring the wallboy interface

## 1.0.0 (2023-04-07)
* (René) dependencies updated

## 0.4.2 (2023-04-02)
* (René) fast charge is now a boolean and can be enabled/disabled
* (René) wallbox charge time can be defined as 12h, 24h, endles or userdefined

## 0.4.1 (2023-03-24)
* (René) bug fix: avoid exception when no switch is defined for wallbox
* (René) limit to switch between 1phase and 3phase charging of wallbox is adjustable now
* (René) allow one minute disconnected before state change. Sometimes when wallbox switches from 1phase to 3phase it sends "disconnected", but cable is still connected

## 0.4.0 (2023-03-15)
* (René) redesign wallbox feature
* (René) add status ExcessEnergy in timeframes to show when excess energy is used
* (René) bug fix for "cannot read data undefined" when new device was created

## 0.3.1 (2023-02-26)
* (René) issue #27: wallbox fast charging added
* (René) wallbox: some bug fixes

## 0.2.1 (2023-02-17)
* (René) wallboxes: bug fix MinEnergy set to 0

## 0.2.0 (2023-02-16)
* (René) wallboxes: add switch to enable 3phase charge

## 0.1.1 ()
* (René) wallboxes: some bug fixes

## 0.1.0 (2023-01-20)
* (René) wallboxes: see issue #23: wallbox OID can be configured (DP type and set or check value)
* (René) wallboxes: minimum and maximum energy for charging is adjustable by datapoint, default: battery capacity (10% and 100%)
* (René) see issue #24: delete csv logs if older then three days

## 0.0.5 (2022-12-27)
* (René) MinPowerConsumption added
* (René) see issue #20: support of wallboxes

## 0.0.4 (2022-11-07)
* (René) see issue #15: support of more then one time periods for energy requests
* (René) some bug fixes (0.0.3)

## 0.0.2 (2022-10-16)
* (René) threshold for status detection with timer
* (René) csv logger for data to be sent to SHM (for debugging)
* (René) see issue #14: cancel request if device does not turn on
* (René) bug fix issue #19: turn off device at the end of maximum operation time

## 0.0.1 (2022-10-01)
* (René) initial release
