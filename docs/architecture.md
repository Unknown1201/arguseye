# Proposed architecture

**Status: design stage**

## Data flow

```mermaid
flowchart TD
    A[Endpoint agent: collect and report only] --> C[Ingest API: FastAPI]
    B[Log connectors] --> C
    C --> D[Detection: rules + Isolation Forest anomaly model]
    D --> E[Correlation graph: NetworkX]
    K[Link keys: user, IP, host, time window] -.-> E
    E --> F[Risk scoring]
    F --> G[React dashboard]
    F --> H[Response advice for analyst review]
    C --> I[(PostgreSQL: events and incident records)]
    E --> I
    F --> I
```

## Components

1. **Endpoint agent and log connectors:** A planned Python agent would collect selected endpoint events and report them to the API. Connectors would bring in authentication, audit, and application logs. The agent is not an antivirus. It would not scan for malware, block processes, quarantine files, or remove threats.
2. **Ingest API:** FastAPI would validate required fields, normalize timestamps to UTC, and store events in PostgreSQL. Malformed records would be rejected with a clear error. Duplicate handling and source identity checks would need to be designed before implementation.
3. **Detection:** Rules would look for known suspicious patterns, such as a burst of failed logins followed by a successful login. Isolation Forest would flag unusual activity against a baseline. Training data, features, thresholds, and evaluation would still need to be defined. An anomaly alone would not establish malicious intent.
4. **Correlation graph:** NetworkX would represent events and their relationships. Candidate links would use shared users, IP addresses, hosts, and a configurable time window. For the sample scenario, the proposed window is 30 minutes. Each link would retain a reason. Shared IP addresses or usernames alone would not be treated as proof.
5. **Risk scoring:** Each candidate incident would receive a proposed score: **Risk = severity x asset importance x confidence**. The incident view would explain the inputs rather than show an unexplained number.
6. **Dashboard and response advice:** React would show the timeline, graph, score inputs, and supporting evidence. Advice could include reviewing account activity, verifying an export, or asking an authorized responder to restrict access. A person would decide whether to act; automated containment is outside this design.

## Event and context limits

The sample event format contains `timestamp`, `source`, `host`, `user`, `ip`, `action`, and `outcome`. Some action values include a destination host to make the small example readable. A future schema would need separate destination, session, and event identifier fields.

In these samples, `ip` means the observed source address. Asset importance would come from a separate, approved asset inventory, not from the sample records. Confidence would describe evidence strength, not a validated probability.

## Planned safeguards

- Use authenticated sources and encrypted transport when implemented.
- Collect only the logs needed for detection; do not collect passwords or tokens.
- Restrict access to event data and define retention limits.
- Keep response advice separate from execution and require human review.

These are design intentions, not implemented or verified controls.
