# Fictional attack scenario

**Status: design stage**

This scenario is a detection walkthrough, not an attack procedure. All names, hosts, and events are fictional. The five records are in [events.json](../samples/events.json), in the order shown below.

## Setting

- User: `alex.demo`
- First host: `workstation-demo-01`
- Destination host: `files-demo-01`
- External source address: `198.51.100.23`
- Workstation source address after the host change: `192.0.2.10`
- Proposed correlation window: 30 minutes

Both addresses are from documentation-only IP ranges. In every sample, `ip` is the observed source address, not the export destination.

## Stages and links

| Step | UTC time on 2026-12-01 | Observed event | MITRE ATT&CK tactic | Link to previous step |
| --- | --- | --- | --- | --- |
| 1 | 09:00 | A summary record reports repeated failed logins for `alex.demo` on `workstation-demo-01`. | Credential Access (TA0006): a possible attempt to guess credentials. | Starting event; there is no previous step. Failed logins can also be ordinary user error. |
| 2 | 09:04 | A login succeeds for the same account. | Initial Access (TA0001): possible entry using a valid account. | Same user, source IP, and host as step 1, four minutes later. |
| 3 | 09:08 | An audit record reports a privilege escalation for that account. | Privilege Escalation (TA0004). | Same user, source IP, and host as step 2, four minutes later. |
| 4 | 09:13 | The account opens a remote session from the workstation to `files-demo-01`. | Lateral Movement (TA0008). | Same user and originating host as step 3, five minutes later. The action names the destination host. |
| 5 | 09:18 | A data export is recorded on `files-demo-01`, with the workstation address as its observed source. | Exfiltration (TA0010), as a scenario hypothesis only. | Same user, and the host matches step 4's destination, five minutes later. The source address changes to the workstation address, so the link must not depend on the original IP alone. |

The first record summarizes multiple failures so the sample can contain exactly five events. These tactic mappings describe the fictional story, not conclusions that the seven sample fields can prove. In particular, a data export alone does not prove exfiltration: an analyst would need evidence about its destination, authorization, and contents.

## Proposed correlation result

ArgusEye would aim to group these records into one candidate incident within an 18-minute span. The proposed explanation would be: repeated login failures were followed by a successful login, a privilege change, a move to another host, and an export under the same account.

The host transition would connect step 4's named destination to step 5's host. A real implementation would need structured destination fields and session evidence to make this link more reliable. Authorized administration, shared accounts, and routine exports would need to be considered before calling this an attack.

## Proposed risk scoring

**Risk = severity x asset importance x confidence**

- **Severity:** proposed impact of the suspected incident, on a scale from 1 (low) to 5 (high).
- **Asset importance:** business value of the affected asset, from 1 (low) to 5 (critical), supplied by an approved asset inventory.
- **Confidence:** strength of the supporting evidence, from 0 to 1. It is not a measured probability or an accuracy claim.

The proposed score would range from 0 to 25 and would help order incidents for review. The scoring rules, incident-level aggregation, and alert thresholds are not yet defined or validated. No score is assigned to these samples because they do not include asset inventory or enough evidence to justify confidence.

## Suggested analyst review

- Check whether the login and privilege change were authorized.
- Verify the remote session and its destination.
- Confirm who requested the export and where the data went.
- If the incident is confirmed, follow the organization's approved response process.

These are response suggestions only. No response action would be executed by this design.
