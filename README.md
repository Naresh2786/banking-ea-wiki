# Banking — Enterprise Architecture Wiki

Welcome to my **Enterprise Architecture Knowledge Base**. This repository curates sanitized reference architectures, Architecture Decision Records (ADRs), and governance frameworks drawn from real-world banking transformation programs.

> **Disclaimer:** All diagrams, metrics, and patterns represent generalized, sanitized industry reference models and contain no proprietary bank data or confidential intellectual property.

👤 **Author:** Naresh Sharma — Enterprise Architect (Kuala Lumpur)  
🔗 **LinkedIn:** [://linkedin.com](https://www.linkedin.com/in/nareshsharmas)

---

## 📂 Repository Structure & Key Artifacts

### 1. Architecture Decision Records (`/adrs`)
*Documenting architectural trade-offs across cost, latency, operational resilience, and reversibility.*
* **[ADR-001: Decoupled Event-Driven Integration for Legacy Core Banking](./adrs/001-legacy-core-integration.md)**  
  *Protecting monolithic core ledgers from 24/7 digital channel spikes using CDC, CQRS read caches, and Anti-Corruption Layers.*

---

### 2. Solution & Enterprise Blueprints (`/blueprints`)
*End-to-end target-state reference architectures and integration patterns.*
* **[Blueprint: Omnichannel Mobile Origination (Auto Finance & Credit Cards)](./blueprints/mobile-origination-architecture.md)**  
  *Zero-trust tablet onboarding architecture featuring API orchestration, e-KYC/OCR automation, and offline resilience — **increasing processing speed by 40%**.*

---

### 3. IT Governance & Portfolio Playbooks (`/governance`)
*Frameworks for application rationalization, Architecture Review Boards (ARB), and technical debt reduction.*
* **[Playbook: Enterprise Application Rationalization (TIME Framework)](./governance/application-rationalization-framework.md)**  
  *Structured assessment matrix and legacy decommissioning governance that delivered a **38% net reduction in active enterprise applications**.*

---

## 🧭 Core Architectural Principles
1. **Architecture as a Decision Tool:** Diagrams exist to clarify ownership, boundaries, and trade-offs—not as static wall art.
2. **Protect the Core, Accelerate the Edge:** Decouple systems of record from systems of engagement using event-driven contracts and anti-corruption layers.
3. **Governance Without Bottlenecks:** Replace slow manual stage-gates with clear reference patterns, automated policy guardrails, and explicit parallel-run exit criteria.
4. **Regulatory Resilience by Design:** Embed zero-trust security, auditability, and operational continuity into every target-state blueprint.
