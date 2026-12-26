# ArgusEye

> Sees the whole attack, not just the alerts

**Status: front-end prototype with simulated data and rule-based logic. No ML or live monitoring yet.**

Hackathon idea submission for **HackCrypt 2.0**, **PS-01: Intelligent Multi-Stage Cyberattack Detection and Automated Threat Correlation System**.

## Problem

One attack can leave separate alerts across login systems, endpoints, and application logs. When teams review each alert alone, they can miss how the events connect and which incident needs attention first.

## Proposed solution

ArgusEye would bring these events into one place, flag suspicious activity, and connect related events into an attack timeline. A risk score would help an analyst decide what to investigate first. The system would suggest response steps for a person to review, not carry out actions on its own.

The endpoint agent would collect and report events only. It would not be an antivirus or block, quarantine, or remove files.

## Current front-end prototype

Open [prototype/index.html](prototype/index.html) in a browser. Keep `style.css` and `script.js` in the same folder. No install or backend is required.

The prototype uses plain HTML, CSS, and JavaScript, not React. It generates fictional activity in the browser and offers scenario playback, alert filters, account-and-device grouping, a correlation graph, incident details, and rule-based response advice. The demonstration buttons only add simulated events; they do not perform attacks or contact real systems.

All employee names, account IDs, devices, and network records in the prototype are synthetic. Internal addresses are fictional private-network addresses; external addresses use documentation-only ranges. No live corporate network, endpoint agent, log connector, threat intelligence feed, or database is connected. Labels such as "ONLINE", "CONNECTED", and "MONITORING" describe the simulation only.

Displayed risk and confidence values are illustrative outputs of fixed rules, not measured probabilities, trained ML results, or accuracy claims. The prototype groups alerts by account and device; it does not yet enforce the planned time-window correlation or implement the documented severity x asset importance x confidence formula. Its built-in scenarios are separate from `samples/events.json`, which it does not load.

Use **HACKATHON DEMO MODE** for a guided simulation, or choose a scenario, run its demonstration, and toggle the ArgusEye engine to compare isolated and grouped alerts.

## Planned key features

- Collect endpoint events and logs from other systems.
- Combine detection rules with an anomaly model to flag activity for review.
- Link events by user, IP address, host, and time window.
- Show related alerts as a graph and an ordered timeline.
- Rank incidents using severity, asset importance, and confidence.
- Explain why events were linked and provide response advice.

## Planned tech stack

| Technology | Planned role |
| --- | --- |
| Python agent | Collect and report endpoint events |
| FastAPI | Receive events and provide backend APIs |
| PostgreSQL | Store normalized events and incident records |
| Isolation Forest | Flag activity that differs from a learned baseline |
| NetworkX | Build and inspect the event correlation graph |
| React | Present the incident dashboard and timeline |

## Design materials

- [Architecture](docs/architecture.md): proposed components and data flow.
- [Attack scenario](docs/attack-scenario.md): a fictional five-stage incident and its correlation links.
- [Sample events](samples/events.json): five synthetic records for that scenario.

## Scope and limits

This folder contains a client-side simulation, design documents, and sample data. The architecture and attack-scenario documents describe the planned system, not an implemented backend. Python collection, FastAPI ingestion, PostgreSQL storage, Isolation Forest, NetworkX, React, live monitoring, and real response integrations remain planned. No ML model is trained or running. Detection accuracy and performance on real data have not been evaluated. Graph links and heuristic forecasts are demonstration clues, not proof of an attack or reliable predictions.
