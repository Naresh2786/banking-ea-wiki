# ADR-001: Decoupled Event-Driven Integration for Legacy Core Banking

**Status:** Accepted  
**Domain:** Core Banking & Integration Architecture  
**Context:** Digital Channel Expansion & Core Ledger Protection  

---

## 1. Context & Problem Statement
Digital banking channels (mobile apps, real-time payments, partner APIs) generate high-frequency read/write traffic with 24/7 availability expectations. However, the underlying **Legacy Core Banking System** operates on batch-oriented processing windows and suffers from severe CPU/MIPS contention when exposed directly to synchronous digital traffic.

Direct point-to-point integration between new digital microservices and the legacy core creates:
* **Cascading Outage Risk:** Traffic spikes on mobile channels degrade core ledger stability.
* **High Change Latency:** Every new digital product requires risky, tightly coupled modifications to legacy core interfaces.
* **Batch-Window Bottlenecks:** End-of-day (EOD) batch runs block real-time customer balance and transaction inquiries.

---

## 2. Options Considered

| Option | Pros | Cons | Verdict |
| :--- | :--- | :--- | :--- |
| **1. Direct Synchronous REST/SOAP Wrappers** | Fast initial build; simple request-response flow. | Exposes legacy core directly to traffic bursts; fails during EOD batch windows. | **Rejected** |
| **2. Big-Bang Core Replacement** | Eliminates legacy constraints entirely. | Multi-year timeline, extreme cutover risk, high capital outlay. | **Rejected** |
| **3. Event-Driven Sidecar & CQRS Read Cache** | Isolates core ledger; supports 24/7 real-time reads; enables incremental migration. | Introduces eventual consistency; requires robust event schema governance. | **Accepted** |

---

## 3. Architectural Decision
Adopt a **Decoupled Event-Driven Integration & CQRS (Command Query Responsibility Segregation)** pattern:
1. **Read Offloading:** Stream state changes out of the legacy core via Change Data Capture (CDC) into an **Operational Data Store (ODS) / Read Cache** to serve 24/7 digital channel inquiries without touching the core.
2. **Asynchronous Command Queueing:** Route financial postings through an **API Gateway → Event Streaming Backbone**, throttling writes to match legacy core ingestion capacity.
3. **Anti-Corruption Layer (ACL):** Translate modern JSON/ISO 20022 payloads into legacy fixed-length/ISO 8583 formats inside a dedicated adapter layer so core message formats never leak into modern microservices.

---

## 4. Target-State Integration Topology

```mermaid
flowchart LR
    subgraph Channels["Digital Channels (24/7)"]
        MOB[Mobile & Web Banking]
        API[Open Banking / Partner APIs]
    end

    subgraph Integration["Integration & Decoupling Layer"]
        GW[API Gateway]
        ACL[Anti-Corruption Layer]
        KAFKA[(Event Streaming Backbone)]
        ODS[(Real-Time Read Cache / ODS)]
    end

    subgraph Core["Legacy Core Environment"]
        CDC[Change Data Capture]
        CBS[Legacy Core Banking Ledger]
    end

    MOB & API --> GW
    GW -->|Queries / Reads| ODS
    GW -->|Transactions / Writes| ACL
    ACL -->|Throttled Posting| KAFKA
    KAFKA --> CBS
    CBS --> CDC
    CDC -->|State Updates| KAFKA
    KAFKA -->|Sync Read Model| ODS
```

---

## 5. Trade-Offs, Risks & Mitigations
* **Eventual Consistency:** Read balances may lag behind ledger postings by milliseconds. *Mitigation:* Implement optimistic UI updates and idempotency keys on all payment commands.
* **Operational Complexity:** Adds distributed messaging infrastructure to monitor. *Mitigation:* Enforce dead-letter queues (DLQs), end-to-end correlation IDs, and automated reconciliation checks.
* **Regulatory Resilience:** Aligns with operational resilience guidelines (e.g., BNM RMiT) by ensuring digital channels remain available in read/queue mode during scheduled core maintenance.
