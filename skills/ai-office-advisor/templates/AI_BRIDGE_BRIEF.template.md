# REQ-XXXX — <Short 5–8 Word Title>

- **Created:** `YYYY-MM-DD`
- **Execution Mode (`MODE`):** `ANALYZE_ONLY` | `VERIFY_AND_MEMO` | `DIAGNOSE_AND_FIX_GATED` | `IMPLEMENT`
- **Related Task / Session ID:** `<TASK-ID or NEW>`
- **Domain:** `<backend | frontend | mobile | infra | security>`
- **File Lock Check (`CONFLICT_WAIT`):** `<List any active task locking related files, or "0 conflicts">`

---

## 1. Objective & Observed Symptoms
*(1–3 concise sentences describing the problem, goal, or live test result.)*

## 2. Office Pre-Analysis & Ranked Hypotheses
- **H1 (Highest likelihood):** `<Root cause hypothesis + mechanism>`
- **H2 (Alternative):** `<Fallback hypothesis if H1 is disproved in live code>`
- **Fast Discriminating Questions for Field AI:**
  1. `<Concrete code/log question to verify directly — no guessing>`

## 3. Target Paths & 3 Control Gates
- **Expected target files:** `<exact relative paths>`
- **Control Gates Checked:**
  - *Failed Approaches Gate:* `<Reference relevant FAILED-xx or "None">`
  - *Security Gate:* `<Auth/input/zero-secret constraints>`
  - *Contract / Platform Gate:* `<Shared API/interface/parity constraints>`

## 4. Expected Output From Field AI
- If `MODE = ANALYZE_ONLY` or `VERIFY_AND_MEMO`: **DO NOT edit code.** Write concise factual findings (`<= 40 lines`) to `AI_BRIDGE/from_field/MEMO-XXXX_<slug>.md`.
- If `MODE = DIAGNOSE_AND_FIX_GATED`: Inspect code first, report confirmed root cause and proposed diff plan, and **wait for Human Owner approval** before editing.
- If `MODE = IMPLEMENT`: Implement cleanly, run required build/tests, update project docs, and summarize results in `AI_BRIDGE/from_field/MEMO-XXXX_<slug>.md`.
