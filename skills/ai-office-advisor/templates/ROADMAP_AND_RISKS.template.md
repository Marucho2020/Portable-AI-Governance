# ROADMAP_AND_RISKS — Release Gates, RAID Log & Failed Lessons

> **Updated:** `YYYY-MM-DD` | **Release Objective:** `<Target milestone & platforms>`

---

## 1. Phased Release Gates

### Phase 1 — Runtime Verification & Stability Lock (`CURRENT — P0`)
- **Goal:** Convert `VERIFIED (build)` artifacts into `VERIFIED (runtime)` evidence.
- **Items:**
  - `<Verification task 1>`
- **Exit Gate:** Real runtime test report (`AI_BRIDGE/test_reports/TEST-XXXX`) confirms 0 critical regressions.

### Phase 2 — Security Hardening & Core Feature Closure (`P0–P1`)
- **Items:**
  - `<Security / feature milestone>`
- **Exit Gate:** Security checklist passes; zero hardcoded credentials or cleartext vulnerabilities.

---

## 2. RAID Log (Risks, Assumptions, Issues, Dependencies)

| Type | ID | Severity | Description & Impact | Mitigation / Action |
| :---: | :---: | :---: | :--- | :--- |
| `Risk` | `R-01` | `CRITICAL` | `<Risk description>` | `<Mitigation>` |
| `Assumption` | `A-01` | — | `<Key assumption>` | `<How to validate>` |
| `Dependency` | `D-01` | `HIGH` | `<Blocking dependency>` | `<Owner & target>` |

---

## 3. Failed Approaches Registry (`FAILED` — APPEND-ONLY, DO NOT DELETE)

> **Rule:** Never delete `FAILED` entries during doc compaction so future AIs never repeat proven dead ends.

1. **`[FAILED-01]`** `<Approach tried>` → **Why it failed:** `<Root cause>` → **Rule instead:** `<Correct approach>`.
