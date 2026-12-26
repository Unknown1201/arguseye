# ArgusEye

> Sees the whole attack, not just the alerts

Hackathon idea submission for **HackCrypt 2.0**, **PS-01: Intelligent Multi-Stage Cyberattack Detection and Automated Threat Correlation System**.

## Problem

One attack can leave separate alerts across login systems, endpoints, and application logs. Looking at each alert alone can hide the bigger picture and make it harder to decide what needs attention first.

## Solution

ArgusEye aims to connect related security events into one incident with a timeline, supporting evidence, and response advice. The front-end demo illustrates the idea using fictional events. The full collection, detection, and correlation system remains planned.

## How five events become one incident

The main demo scenario plays five fictional events in order:

1. Multiple failed logins.
2. A successful login from an unfamiliar location.
3. A change to account permissions.
4. Access to a sensitive company database.
5. A large data export.

With ArgusEye OFF, these appear as separate alerts. With ArgusEye ON, the demo groups alerts that share the same **user and device**. After two related alerts, it creates an incident and adds the later events to its timeline. By the end of this scenario, all five events appear in one incident with a graph, a plain-language summary, and rule-based advice.

The separate [design scenario](docs/attack-scenario.md) describes the planned failed-login → successful-login → privilege-escalation → lateral-movement → data-export chain. Database access in the current demo does not prove lateral movement. Neither the demo nor the sample records prove a real attack.

## Architecture

This diagram describes the **planned system**, not the current browser-only demo.

```mermaid
flowchart TD
    A[Python endpoint agent: collect and report only] --> C[FastAPI ingest API]
    B[Log connectors] --> C
    C --> D[Detection: rules + Isolation Forest anomaly model]
    D --> E[NetworkX correlation graph]
    K[Link keys: user, IP, host, time window] -.-> E
    E --> F[Risk scoring]
    F --> G[React dashboard]
    F --> H[Response advice for analyst review]
    C --> I[(PostgreSQL: events and incidents)]
    E --> I
    F --> I
```

The proposed agent would only collect and report events. It would not be an antivirus, block processes, or quarantine files. Response advice would require human review; automated containment is not part of this design.

The planned risk formula is **Risk = severity x asset importance x confidence**. The demo does not implement this formula: its displayed scores and confidence percentages are illustrative rule outputs, not measured probabilities or accuracy results.

## Planned tech stack

| Technology | Planned role |
| --- | --- |
| Python agent | Collect and report endpoint events |
| FastAPI | Receive events and provide backend APIs |
| PostgreSQL | Store events and incident records |
| Isolation Forest | Flag activity that differs from a learned baseline |
| NetworkX | Build and inspect the correlation graph |
| React | Present the dashboard and incident timeline |

The current demo uses plain HTML, CSS, and JavaScript, not this planned backend or React stack.

## Run the demo

**Live demo:** [Open ArgusEye on GitHub Pages](https://unknown1201.github.io/arguseye/prototype/)

To run it locally:

1. Open [prototype/index.html](prototype/index.html) in a browser. Keep `style.css` and `script.js` beside it. No install or backend is required.
2. Switch **ArgusEye ON** and wait for the simulated initialization to finish.
3. Leave the scenario set to **Multi-Stage Account Compromise** and click **Run Demonstration Attack**.
4. Watch the five simulated alerts form one incident, then click an alert or the incident card for details.

You can also use **Hackathon Demo Mode** for a guided comparison. The demonstration controls only generate browser data; they do not perform attacks or connect to real systems.

## Current status

- A front-end prototype uses **simulated data and rule-based logic**, linking alerts by **user and device**.
- The endpoint agent, log connectors, backend, database, ML model, and IP/time-window correlation are **planned, not built**.
- IP addresses and timestamps are displayed, but do not control incident grouping. No time-window limit is enforced by the demo.
- There is no live monitoring, real threat intelligence feed, or response integration. Labels such as "ONLINE", "CONNECTED", and "MONITORING" refer only to the simulation.
- Names, accounts, hosts, and events are fictional. The prototype uses fictional private-network addresses internally and documentation-only addresses externally.
- Forecasts and advice come from fixed rules, not trained ML. No real-world detection accuracy or performance has been established.
- The demo's built-in scenarios do not load `samples/events.json`; those records support the design walkthrough.

## Repository layout

- `docs/architecture.md` — planned architecture and safeguards.
- `docs/attack-scenario.md` — fictional design scenario, MITRE ATT&CK mappings, and proposed risk formula.
- `samples/events.json` — five fictional events for the design scenario.
- `prototype/index.html`, `prototype/style.css`, `prototype/script.js` — browser-only demo.
- `.gitignore` — Python, Node, build output, and local environment exclusions.
