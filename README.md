# Multi-AI Governance & Advisor Kit (`v1.0.0`)

**Language:** **English** | [Tiếng Việt](./README.vi.md)

A **portable, vendor-neutral Agent Skills & Governance Kit** for software projects built with **multiple AI agents** across different providers, models, and IDEs (Claude Code, Codex, Antigravity, Cursor, Windsurf, Google AI Studio, and Web Chats).

It solves the four hardest problems in multi-AI engineering:
1. **Zero-loss context transfer** when switching AI tools, models, or sessions (`project-context-transfer`).
2. **Clear ownership & conflict prevention** so two agents never overwrite each other's code (`ai-team-registry`).
3. **Office-vs-Field separation** giving you an independent, non-coding AI Advisor/PM that double-checks claims against live code (`ai-office-advisor`).
4. **Token discipline without lowering engineering quality** via `PROJECT_MAP.md`, Read/Write Boundaries, and Dynamic Read-Expansion.

---

## Architecture: Two-Tier Multi-AI Operating Model

```text
┌────────────────────────────────────────────────────────────────────┐
│  HUMAN PROJECT OWNER (Approvals, Runtime Tests, Final Decisions)   │
└───────────────────┬───────────────────────────────┬────────────────┘
                    │                               │
                    ▼                               ▼
┌────────────────────────────────────┐   ┌───────────────────────────────────┐
│  OFFICE BRAIN (AI Advisor / PM)    │   │  FIELD AI (Coding Agent(s))       │
│  Skill: ai-office-advisor          │   │  Skill: ai-team-registry          │
│  • Audits docs vs live code/config │   │  • Full local source access       │
│  • Fault-Tree diagnosis (H1/H2/H3) │   │  • 7-step Pre-Edit Check          │
│  • Dashboard, Audit Ledger, RAID   │   │  • Implements, builds, tests      │
│  • FORBIDDEN from editing src code │   │  • FORBIDDEN from reading office/ │
└───────────────────┬────────────────┘   └─────────────────▲─────────────────┘
                    │   to_field/REQ-XXXX (Concise Brief)  │
                    └─────────────► AI_BRIDGE/ ────────────┘
                    ┌─────────────◄ AI_BRIDGE/ ────────────┐
                    │   from_field/MEMO-XXXX (Code Facts)  │
                                       │
              ┌────────────────────────┴────────────────────────┐
              │  HANDOVER LAYER (Switch AI / Model / IDE)       │
              │  Skill: project-context-transfer                │
              │  • EXPORT (12 steps → 9 files, zero secrets)    │
              │  • IMPORT (10 steps, READ-ONLY → Intake Report) │
              └─────────────────────────────────────────────────┘
```

---

## Included Skills (Anti-Bloat Design — 3 Core Skills)

To avoid trigger overlap and metadata token bloat, this repository keeps **exactly 3 standalone skills** backed by one global constitution and one consolidated operational ruleset:

| # | Skill | Purpose | Commands |
| :-: | :--- | :--- | :--- |
| 1 | **[`project-context-transfer`](./skills/project-context-transfer/README.md)** | Full project handover (`EXPORT` 12 steps → up to 9 files) & read-only onboarding (`IMPORT` 10 steps → Intake Report) | `export`, `import` |
| 2 | **[`ai-team-registry`](./skills/ai-team-registry/README.md)** | 12-field agent roster, 7-group ownership matrix, 4-tier Read/Write boundaries, 7-step Pre-Edit Check, token optimization | `register`, `audit`, `assign`, `check-boundary`, `handover` |
| 3 | **[`ai-office-advisor`](./skills/ai-office-advisor/README.md)** | Non-coding AI Advisor/PM (`Office` ↔ `Field` via `AI_BRIDGE/`), Double-Check Auditor, Fault-Tree Pre-Analysis, RAID & Release Gates | `brief`, `audit`, `diagnose`, `reconcile`, `release-gate` |

Supporting governance files:
- [`AI_PROJECT_GOVERNANCE.md`](./AI_PROJECT_GOVERNANCE.md) — 10 non-negotiable global rules, 5-level evidence taxonomy (`VERIFIED`, `USER-DECIDED`, `INFERRED`, `UNKNOWN`, `OUTDATED`), conflict resolution hierarchy, and honest platform enforcement disclaimer.
- [`rules/OPERATIONAL_GOVERNANCE_RULES.md`](./rules/OPERATIONAL_GOVERNANCE_RULES.md) — Consolidated rules for Change Control, Quality Gate, Session Handover, ADR, Security Boundary, and Context Routing.
- [`INVOCATION_GUIDE.md`](./INVOCATION_GUIDE.md) — Unified Slash Command & Natural-Language invocation table for all 12 commands.

---

## Quick Start (1-Command Install Into Any Project)

### Option A — Automated Installer Script

**Windows (PowerShell):**
```powershell
# Install into .agents/ (Antigravity / Codex / Open Agent Skills)
.\scripts\install.ps1 -Target agents -Dest "C:\path\to\your-project"

# Or install into .claude/ (Claude Code)
.\scripts\install.ps1 -Target claude -Dest "C:\path\to\your-project"

# Or install into .cursor/ (Cursor)
.\scripts\install.ps1 -Target cursor -Dest "C:\path\to\your-project"
```

**macOS / Linux (Bash):**
```bash
# Install into .agents/
./scripts/install.sh --target=agents --dest=/path/to/your-project

# Or install into .claude/
./scripts/install.sh --target=claude --dest=/path/to/your-project

# Or install into .cursor/
./scripts/install.sh --target=cursor --dest=/path/to/your-project
```

### Option B — Manual Copy (Any Platform)
1. Copy `AI_PROJECT_GOVERNANCE.md`, `INVOCATION_GUIDE.md`, `rules/OPERATIONAL_GOVERNANCE_RULES.md`, and `skills/*` into your project's `.agents/`, `.claude/`, or `.cursor/` directory while preserving the relative structure so all internal links stay valid.
2. On Web Chat / AI Studio (no custom slash-command auto-discovery), simply invoke any skill using the natural-language phrasing in [`INVOCATION_GUIDE.md`](./INVOCATION_GUIDE.md) with the path to its `SKILL.md`.

---

## Repository Structure

```text
.
├── README.md                                  # English documentation (this file)
├── README.vi.md                               # Vietnamese documentation
├── LICENSE                                    # MIT License
├── CONTRIBUTING.md                            # Contribution guidelines & anti-bloat policy
├── CODE_OF_CONDUCT.md                         # Community standards
├── SECURITY.md                                # Zero-Secret policy & vulnerability reporting
├── CHANGELOG.md                               # Release history
├── AI_PROJECT_GOVERNANCE.md                   # Global 10-rule constitution
├── INVOCATION_GUIDE.md                        # Slash & natural-language command guide
├── VALIDATION_REPORT.md                       # 10-point validation & 5 stress-test scenarios
├── .github/
│   ├── ISSUE_TEMPLATE/                        # Bug report & skill proposal templates
│   ├── PULL_REQUEST_TEMPLATE.md               # PR verification checklist
│   └── workflows/validate-skills.yml          # CI validator (frontmatter, links, zero-secrets)
├── rules/
│   └── OPERATIONAL_GOVERNANCE_RULES.md        # 6 operational rulesets
├── scripts/
│   ├── validate.mjs                           # Zero-dependency Node.js validator
│   ├── install.ps1                            # Windows PowerShell installer
│   └── install.sh                             # macOS/Linux Bash installer
└── skills/
    ├── project-context-transfer/              # Skill 01 (SKILL.md + README + 2 templates)
    ├── ai-team-registry/                      # Skill 02 (SKILL.md + README + 3 templates)
    └── ai-office-advisor/                     # Skill 03 (SKILL.md + README + 7 templates)
```

---

## Validation & CI

Run the built-in zero-dependency validator locally before opening a PR:

```bash
node scripts/validate.mjs
```

It automatically checks:
- All `skills/*/SKILL.md` files have valid YAML frontmatter (`name` matches folder name, non-empty `description`).
- Every relative Markdown link across the entire repository resolves to an existing file.
- Zero leaked credentials/tokens/private keys and zero forbidden legacy project keywords.
- `.github/workflows/validate-skills.yml` exists and has valid required CI fields.

---

## Honest Platform Limitations

- **Behavioral Policy, Not Hard OS Locks:** `DO NOT READ`, `PROTECTED`, and `FORBIDDEN` boundaries govern AI agent behavior by protocol. For hard technical enforcement, pair this kit with container/OS ACLs, Git branch protection/`CODEOWNERS`, or pre-commit hooks.
- **No Automatic Cross-Tool Presence Detection:** One AI cannot automatically see another AI running in a separate browser or IDE. Keep `AI_TEAM_REGISTRY.md` accurate by distinguishing `Registered` vs `Verified Active` and running `handover` at the end of every session.
- **Manual Activation Required:** Cloning this repo does not automatically activate skills until installed into your tool's skill directory (`.agents/skills/` or `.claude/skills/`) or referenced directly by path.

---

## Contributing & License

Community contributions (new templates, platform installers, translations, and governance improvements) are welcome! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a Pull Request.

Released under the [MIT License](./LICENSE).
