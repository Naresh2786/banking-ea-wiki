# ADR-001: Strangler Fig Pattern for Legacy Core Modernization

## Context
Legacy monolithic core systems create high change latency and operational risk during digital channel expansion. A "big bang" replacement introduces unacceptable cutover risk.

## Decision
Adopt an incremental **Strangler Fig** pattern using an API Gateway and Event Streaming backbone to decouple customer-facing channels from core ledger processing.

## Architecture Overview
```mermaid
flowchart LR
    A[Digital Channels / Mobile] --> B[API Gateway & Auth]
    B --> C{Routing & Coexistence Layer}
    C -->|New Capabilities| D[Cloud-Native Microservices]
    C -->|Legacy Ledger| E[Legacy Core Banking]
    D <--> F[Event Streaming Backbone]
    E <--> F
```

## Trade-offs & Consequences
* **Pros:** Zero-downtime incremental migration; isolates blast radius; aligns with regulatory operational resilience.
* **Cons:** Requires temporary dual-write/sync governance and clear parallel-run exit criteria to prevent permanent technical debt.
