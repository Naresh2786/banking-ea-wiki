# Blueprint: Omnichannel Mobile Origination (Auto Finance & Credit Cards)

## Executive Summary
Architected and delivered an end-to-end **Tablet-Based Customer Onboarding & Origination Platform** for Auto Finance and Credit Card acquisition, streamlining field sales workflows and **increasing application processing speed by 40%**.

---

## 1. Context & Problem Statement
Field sales agents and branch officers relied on manual, paper-heavy application workflows:
* Physical document collection caused high error rates, missing signatures, and multi-day turnaround times (TAT).
* Disconnected front-end capture and back-end credit decisioning required manual data re-entry.
* Strict regulatory requirements demanded end-to-end encryption, biometric/e-KYC verification, and zero sensitive data persistence on field devices.

---

## 2. Target-State Reference Architecture

```mermaid
flowchart TB
    subgraph Field["Field / Branch Layer (Zero-Trust Edge)"]
        T[Sales Tablet App<br/>Offline-Capable / Encrypted Container]
    end

    subgraph Edge["Security & Integration Rail"]
        APIG[Enterprise API Gateway<br/>OAuth2 / mTLS / Rate Limiting]
        IAM[Identity & Device Management<br/>MDM / Role-Based Access]
    end

    subgraph Core["Origination & Decisioning Services"]
        ORC[Onboarding Orchestrator]
        KYC[e-KYC & OCR Verification]
        BRE[Credit Rules & Scoring Engine]
        DMS[Enterprise Document Management]
    end

    subgraph SoR["Systems of Record"]
        LOS[Loan / Card Origination System]
        CBS[Core Banking / Ledger]
    end

    T <-->|TLS 1.3| APIG
    T -.->|Device Posture Check| IAM
    APIG --> ORC
    ORC --> KYC
    ORC --> BRE
    ORC --> DMS
    ORC --> LOS
    LOS --> CBS
```

---

## 3. Key Architectural Decisions & Trade-Offs

| Decision Area | Choice Made | Architectural Trade-Off & Rationale |
| :--- | :--- | :--- |
| **Field Resilience** | Store-and-forward encrypted local queue | Field agents often operate in low-connectivity dealerships. Allowed offline capture while enforcing auto-purge upon successful API sync to prevent data leakage. |
| **Integration Pattern** | API-led orchestration over batch file drops | Replaced end-of-day batch uploads with real-time API calls to credit bureaus and OCR services, cutting rework at the point of sale. |
| **Device Security** | MDM + Zero Data-at-Rest post-submission | Balanced field usability with banking compliance; wiped PII from tablet cache immediately after receiving confirmation ID from the backend. |

---

## 4. Measurable Outcomes
* **40% Faster Processing Speed:** Reduced end-to-end submission-to-decision turnaround time via real-time validation and automated OCR/e-KYC checks.
* **Near-Zero Rework Rate:** Enforced mandatory field validation at capture, eliminating incomplete paper submissions.
* **Reusable Enterprise Pattern:** Established a standardized mobile origination blueprint adaptable across other retail banking products.
