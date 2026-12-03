# Playbook: Enterprise Application Rationalization (38% Portfolio Reduction)

## Executive Summary
Over a two-year transformation horizon, led an enterprise-wide Application Rationalization program across banking domains, achieving a **38% reduction in total active applications**, eliminating redundant licensing/infrastructure spend, and simplifying the integration topology.

---

## 1. The Architectural Challenge
Rapid digital expansion and historical M&A activity created severe capability duplication:
* Multiple overlapping systems performing identical business capabilities (e.g., document management, customer notifications, reporting).
* High maintenance overhead and rising licensing costs on end-of-life (EOL) infrastructure.
* Hidden point-to-point dependencies that stalled core modernization and increased regulatory compliance risk (e.g., BNM RMiT technology risk standards).

---

## 2. Assessment & Disposition Methodology (TIME Framework)
Every application in the inventory was mapped against **Business Capability Fit** and **Technical Health / Risk** to assign one of four dispositions:

```mermaid
quadrantChart
    title Application Portfolio Assessment Matrix (TIME Model)
    x-axis Low Technical Health --> High Technical Health
    y-axis Low Business Value --> High Business Value
    quadrant-1 "INVEST (Target State)"
    quadrant-2 "MIGRATE / MODERNIZE (Re-platform)"
    quadrant-3 "ELIMINATE (Retire & Decommission)"
    quadrant-4 "TOLERATE (Consolidate Later)"
    "Core Digital Channels": [0.85, 0.90]
    "Enterprise API Gateway": [0.80, 0.85]
    "Legacy Loan Origination": [0.30, 0.80]
    "Redundant Reporting Tools": [0.25, 0.25]
    "Shadow IT Spreadsheets/DBs": [0.15, 0.35]
    "Legacy Middleware": [0.65, 0.30]
```

### Decision Criteria
1. **Eliminate (Decommission):** Redundant tools with low business value or high security/EOL risk.
2. **Migrate (Consolidate):** High-value business capabilities trapped on legacy tech stacks—consolidated onto strategic target platforms.
3. **Tolerate:** Stable, low-change utilities scheduled for Phase 2 retirement.
4. **Invest:** Strategic enterprise platforms designed for reuse across business units.

---

## 3. Decommissioning & Cutover Governance
To avoid the classic *"we built the new system, but can't turn off the old one"* trap, every retirement required formal Architecture Review Board (ARB) sign-off on:
* **Hidden Dependency Discovery:** Tracing batch jobs, downstream data extracts, and manual operational workarounds prior to cutover.
* **Data Archival & Regulatory Retention:** Moving historical records to immutable cold storage to satisfy statutory audit rules before server shutdown.
* **Parallel-Run Exit Criteria:** Hard sunset dates tied to SLA metrics rather than open-ended dual maintenance.

---

## 4. Measurable Outcomes
* **38% Net Reduction** in total enterprise application footprint over 24 months.
* **Significant OpEx Savings** via retired software licenses, reduced server footprint, and lower vendor support contracts.
* **Reduced Attack Surface & Audit Scope** by eliminating unsupported legacy servers and redundant data stores.
