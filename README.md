# 🏦 Banking Enterprise Architecture Wiki (TOGAF-Aligned)

Welcome to the **Banking Enterprise Architecture (EA) Repository**. This wiki establishes our single source of truth for architectural governance, target blueprints, building blocks, and standards, structured around the **TOGAF® Standard (10th Edition)** and tailored for modern banking.

---

## 📋 Table of Contents
1. [Architecture Governance & Repository Structure](#1-architecture-governance--repository-structure)
2. [Preliminary Phase: Principles & Context](#2-preliminary-phase-principles--context)
3. [TOGAF ADM Lifecycle & Deliverables](#3-togaf-adm-lifecycle--deliverables)
4. [Core Architecture Domains (BDAT)](#4-core-architecture-domains-bdat)
5. [Enterprise Continuum & Building Blocks](#5-enterprise-continuum--building-blocks)
6. [Architecture Review Board (ARB) & ADRs](#6-architecture-review-board-arb--adrs)
7. [Contributing Guidelines](#7-contributing-guidelines)

---

## 1. Architecture Governance & Repository Structure
Our documentation mirrors the TOGAF **Architecture Repository** metamodel to ensure traceability from business strategy down to technical implementation:

```text
├── docs/
│   ├── 01-preliminary/        # Architecture Principles, Governance Framework, Tailoring
│   ├── 02-vision/             # Phase A: Statements of Architecture Work, Stakeholder Maps
│   ├── 03-business/           # Phase B: Value Streams, Capabilities (BIAN), Business Processes
│   ├── 04-information-systems/# Phase C: Data Models, Application Portfolios, Integration
│   ├── 05-technology/         # Phase D: Cloud, Infrastructure, Network, Security Blueprints
│   ├── 06-migration/          # Phases E & F: Roadmaps, Transition Architectures, Gap Analysis
│   ├── 07-governance/         # Phases G & H: Compliance Assessments, Change Requests, ADRs
│   └── building-blocks/       # Reusable ABBs (Architecture) & SBBs (Solution Building Blocks)
└── README.md
```

---

## 2. Preliminary Phase: Principles & Context
All banking initiatives must adhere to our core **Architecture Principles** (defined using *Statement, Rationale, and Implications*):

* **Principle 1: API-First & Composable Banking** – Core capabilities must be exposed as standardized, discoverable APIs to support Open Banking and partner ecosystems.
* **Principle 2: Regulatory & Operational Resilience by Design** – Systems must meet strict RTO/RPO targets, auditability, and central bank guidelines (e.g., DORA, Basel III/IV, PCI-DSS).
* **Principle 3: Single Source of Data Truth** – Customer (KYC), Account, and Transaction entities must have a single authoritative golden source.
* **Principle 4: Decoupled Event-Driven Core** – State changes (payments, ledger postings, fraud alerts) are published asynchronously to minimize tight coupling.
* **Principle 5: Reuse Before Buy, Buy Before Build** – Prioritize existing Enterprise Building Blocks before procuring COTS/SaaS or custom engineering.

---

## 3. TOGAF ADM Lifecycle & Deliverables
We execute architectural change through the **Architecture Development Method (ADM)** phases:

| ADM Phase | Focus Area in Banking | Key Artifacts in This Wiki |
| :--- | :--- | :--- |
| **Phase A: Architecture Vision** | Strategic alignment (e.g., Core Modernization, Real-Time Payments) | [Architecture Vision](./docs/02-vision/vision.md), [Stakeholder Matrix](./docs/02-vision/stakeholders.md) |
| **Phase B: Business Architecture** | Banking capabilities, customer journeys, regulatory obligations | [BIAN Capability Map](./docs/03-business/capabilities.md), [Value Streams](./docs/03-business/value-streams.md) |
| **Phase C: Information Systems** | Core ledger, payment hubs, MDM, Open Banking APIs | [Application Catalog](./docs/04-information-systems/app-catalog.md), [Conceptual Data Model](./docs/04-information-systems/data-model.md) |
| **Phase D: Technology Architecture** | Hybrid cloud, Kubernetes, HSM cryptography, Zero-Trust network | [Cloud Reference Arch](./docs/05-technology/cloud-ref.md), [DR & Resilience Standards](./docs/05-technology/resilience.md) |
| **Phases E & F: Opportunities & Migration** | Strangler-fig migration from legacy core, transition states | [Transformation Roadmap](./docs/06-migration/roadmap.md), [Gap Analysis](./docs/06-migration/gap-analysis.md) |
| **Phases G & H: Governance & Change** | Architecture contracts, ARB reviews, post-implementation audits | [Compliance Checklists](./docs/07-governance/checklists.md), [Change Requests](./docs/07-governance/changes.md) |

---

## 4. Core Architecture Domains (BDAT)

### 🏢 Business Architecture (Phase B)
* **Capability Mapping:** Aligned with **BIAN (Banking Industry Architecture Network)** service domains (e.g., *Current Account, Payment Execution, Customer Offer, Fraud Evaluation*).
* **Business Scenarios:** End-to-end flows for Retail Onboarding, Corporate Trade Finance, and Cross-Border ISO 20022 Settlements.

### 💾 Data Architecture (Phase C1)
* **Logical & Physical Data Models:** Standardized schemas for Party/Customer, Arrangement/Account, and Financial Transactions.
* **Data Governance:** PII classification, data lineage, retention schedules, and data residency enforcement.

### 📱 Application Architecture (Phase C2)
* **System of Record (Core):** General Ledger, Deposits, Lending, and Treasury engines.
* **System of Integration:** Enterprise API Gateway, Service Mesh, and Event Streaming Backbone (Kafka).
* **System of Engagement:** Mobile Banking, Web Channels, Branch Teller, and Open Banking APIs.

### ⚙️ Technology Architecture (Phase D)
* **Infrastructure & Cloud:** Multi-region landing zones, container orchestration, and mainframe offload patterns.
* **Security & Risk Architecture:** IAM/CIAM (OAuth2/OIDC), Hardware Security Modules (HSM), and real-time SIEM/SOAR integration.

---

## 5. Enterprise Continuum & Building Blocks
To accelerate delivery across banking squads, we maintain a catalog of reusable building blocks:

* **Architecture Building Blocks (ABBs):** Vendor-agnostic specifications (e.g., *ABB-01: Real-Time Fraud Scoring Engine*, *ABB-02: ISO 20022 Payment Translator*).
* **Solution Building Blocks (SBBs):** Approved product implementations mapped to ABBs (e.g., *SBB-01: Apache Kafka Cluster*, *SBB-02: Kong API Gateway*).
* **Standards Information Base (SIB):** [View Approved Tech Standards & Protocols](./docs/building-blocks/standards.md).

---

## 6. Architecture Review Board (ARB) & ADRs
All initiatives impacting Tier-0/Tier-1 banking systems or introducing new technologies require **Phase G Architecture Compliance** sign-off.

* **ARB Process & SLAs:** [How to Submit an Architecture Proposal](./docs/07-governance/arb-process.md)
* **Architecture Decision Records (ADRs):** [View All ADRs](./docs/07-governance/adr/README.md)
  * `ADR-001`: Core Banking Modernization Strategy (Strangler Fig vs. Big Bang)
  * `ADR-002`: Standardizing on ISO 20022 for Payment Messaging
  * `ADR-003`: Zero-Trust Inter-Service Authentication (mTLS + SPIFFE)

---

## 7. Contributing Guidelines
1. Fork or branch from `main` using naming convention: `adm/<phase>-<topic>` (e.g., `adm/phase-c-payment-hub`).
2. Use **ArchiMate 3.x** or **Mermaid.js** for all architectural diagrams.
3. Ensure every new building block includes a **Gap Analysis** and **Security/Compliance Impact** section.
4. Open a Pull Request and assign `@enterprise-architecture-board` for review.
