# VALIDATION_REPORT — Self-Validation & Stress-Test Report

> **Activation Honesty Statement**
> - All 3 skills, governance constitutions, templates, installers, and CI workflows in this repository are verified by `node scripts/validate.mjs`.
> - **Important:** Cloning this repository does **not** automatically activate skills in your IDE or AI tool until you install them into your target skill directory (`.agents/skills/` or `.claude/skills/`) using `scripts/install.ps1` / `scripts/install.sh`, or invoke them explicitly via path per [`INVOCATION_GUIDE.md`](./INVOCATION_GUIDE.md).

---

## 1. Ten-Point Validation Checklist

| # | Check | Criteria | Verdict | Verification Method |
| :-: | :--- | :--- | :---: | :--- |
| 1 | **Complete Repository Structure** | All 3 skills, bilingual root READMEs, open-source community files, installers, CI workflow, and templates exist and are non-empty. | `PASS` | `node scripts/validate.mjs` |
| 2 | **YAML Frontmatter & Metadata** | Every `skills/*/SKILL.md` has valid `---` YAML frontmatter with `name` matching folder name (kebab-case), clear `description` (scope + negative scope), and Trigger/Invocation/Input/Output/Stop/Forbidden sections. | `PASS` | `node scripts/validate.mjs` |
| 3 | **Cross-Document Link Integrity** | 100% of relative Markdown links resolve to existing files across the entire repository. | `PASS` | `node scripts/validate.mjs` (`0 broken links`) |
| 4 | **Zero Rule Contradictions** | 5-level evidence taxonomy, 4-tier Read/Write boundaries, 5-level conflict hierarchy, and READ-ONLY `IMPORT MODE` align across all documents. | `PASS` | Cross-audit across Governance, Rules, and all 3 Skills |
| 5 | **100% Vendor & Project Portability** | Zero private project names, proprietary paths, or hardcoded single-vendor dependencies anywhere in the repository. | `PASS` | Automated portability & keyword leak check |
| 6 | **EXPORT ↔ IMPORT Round-Trip** | `project-context-transfer` 9-file `EXPORT` output maps 1-to-1 to `IMPORT` reading sequence, drift detection, and `IMPORT_ACCEPTANCE_REPORT`. | `PASS` | Template & SOP cross-check |
| 7 | **Anti-Bloat & Token Discipline** | Strictly 3 orthogonal skills (`transfer`, `registry`, `advisor`) + 1 consolidated operational ruleset + `PROJECT_MAP.md` & `Read Log` protocol. | `PASS` | Architecture review |
| 8 | **Office-vs-Field Isolation** | `ai-office-advisor` enforces non-coding Office oversight, `AI_BRIDGE/` handoff (`to_field/` ↔ `from_field/`), and `VERIFIED build` ≠ `VERIFIED runtime`. | `PASS` | `skills/ai-office-advisor/SKILL.md` & templates |
| 9 | **Zero-Secret Security Baseline** | All templates ban credentials/keys/tokens/PII and require `Secrets Redacted: YES`; CI scans every PR for secret patterns. | `PASS` | `node scripts/validate.mjs` & GitHub Actions CI |
| 10 | **Conflict & Recovery Stress-Tests** | 5 high-risk multi-agent failure scenarios validated below with deterministic stop/escalation rules. | `PASS` | Section 2 below |

---

## 2. Five Multi-Agent Stress-Test Scenarios

1. **Two Agents Attempting to Edit One File (`src/auth/session.ts`):**
   - `ai-team-registry` (`check-boundary`, 7-step Pre-Edit Check) detects `Primary Owner` mismatch / dirty working tree / active sibling agent → verdict **`BLOCKED (CONFLICT)`**. Overwriting and destructive Git commands (`reset`, `checkout --`, `revert`, `clean`) are forbidden.
2. **Coding Agent Attempting to Scan a `DO NOT READ` Office Directory:**
   - `ai-team-registry` (4-tier `Read Boundary`) and `ai-office-advisor` isolation rule block scanning the private Office folder and restrict communication to `AI_BRIDGE/`.
3. **Stale Handover Docs Contradicting Live Source Code:**
   - `project-context-transfer` (`IMPORT MODE` Steps 4–6) enforces **`Code > Docs`**, logs every `DRIFT`/`CONFLICT` row in `IMPORT_ACCEPTANCE_REPORT`, keeps `0 FILE MODIFIED`, and stops for human confirmation.
4. **Full Recovery After Switching AI Provider, Model, or IDE:**
   - Outgoing AI runs `EXPORT MODE` (producing `NEW_AI_BOOTSTRAP.md`, `PROJECT_MAP.md`, `PROJECT_DECISION_LOG.md`, `PROJECT_KNOWN_ISSUES.md`) + `ai-team-registry handover`. Incoming AI runs `IMPORT MODE` via portable natural language without losing past decisions or `FAILED` lessons.
5. **Minor Bug Fix Requiring a Shared Interface / Architectural Change:**
   - `check-boundary` detects `Write Boundary = PROTECTED` and `Approval Requirement = ADR-REQUIRED` → verdict **`HOLD (APPROVAL REQUIRED)`** until an ADR draft is approved by the Human Owner.
