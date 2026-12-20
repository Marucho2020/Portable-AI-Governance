# AUDIT_LEDGER — Independent Double-Check Ledger (`Office Brain`)

> **Purpose:** Reconcile claims reported by Coding AIs against **direct on-disk evidence** (source code, config checksums/diffs) and **real runtime tests**.
>
> **Verification Labels:**
> - `CONFIRMED`: Directly verified against live code/config/test evidence.
> - `MINOR_DRIFT`: Execution logic matches, but secondary docs/hashes/line numbers drifted.
> - `DISCREPANCY`: Real mismatch between reported status and code/config — action required.
> - `UNVERIFIED_RUNTIME`: Code/build looks valid, but lacks live runtime test evidence.
> - `OUT_OF_SCOPE`: File is outside the Office Advisor's workspace — request Field Memo via `AI_BRIDGE/to_field/`.

---

## Active Audit Items

| Audit ID | Claim & Source | Direct Office Verification Evidence | Verdict | Recommended Action |
| :---: | :--- | :--- | :---: | :--- |
| `AUD-001` | `<Claim + doc reference>` | `<Exact file:line, diff, sha256, or test proof>` | `CONFIRMED` | `<Keep / monitor>` |
| `AUD-002` | `<Claim + doc reference>` | `<Observed mismatch>` | `DISCREPANCY` | `<Issue REQ-XXXX to fix>` |

---

## Closed Audits
*(Move verified and resolved items here to keep the active table scannable.)*
