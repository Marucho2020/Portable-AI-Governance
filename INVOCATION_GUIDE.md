# INVOCATION_GUIDE — Multi-Platform Skill Invocation Guide / Hướng Dẫn Gọi Skill

- **Design Principle:** Every command supports both a concise **Slash Command** (for IDEs/CLIs with Agent Skills discovery such as Claude Code, Codex, Antigravity) and a **Portable Natural-Language Equivalent** (for Web Chats, Google AI Studio, Cursor, or any LLM interface).

---

## 1. Unified Command Table (All 3 Skills — 12 Commands)

### Skill 01 — `project-context-transfer`
| Goal | Slash Command | Natural-Language Equivalent (Portable) |
| :--- | :--- | :--- |
| **Export handover package** | `/project-context-transfer export` | *"Execute `project-context-transfer` in EXPORT MODE per `skills/project-context-transfer/SKILL.md`."* |
| **Import context (New AI, READ-ONLY)** | `/project-context-transfer import` | *"Execute `project-context-transfer` in IMPORT MODE per `skills/project-context-transfer/SKILL.md`. Do NOT edit any source code."* |

### Skill 02 — `ai-team-registry`
| Goal | Slash Command | Natural-Language Equivalent (Portable) |
| :--- | :--- | :--- |
| **Register an AI agent** | `/ai-team-registry register` | *"Execute `ai-team-registry` (`register`) per `skills/ai-team-registry/SKILL.md` for this agent: [agent details]."* |
| **Audit team & conflicts** | `/ai-team-registry audit` | *"Execute `ai-team-registry` (`audit`) to inspect `AI_TEAM_REGISTRY.md`, `PROJECT_WORK_OWNERSHIP.md`, `AI_READ_WRITE_BOUNDARIES.md`, and repo state."* |
| **Propose scope ownership** | `/ai-team-registry assign` | *"Execute `ai-team-registry` (`assign`) to draft an ownership proposal for [module/path] to Agent [ID] for human approval."* |
| **Run 7-step Pre-Edit Check** | `/ai-team-registry check-boundary` | *"Execute `ai-team-registry` (`check-boundary`) for Agent [ID] with planned read/write paths: [paths]."* |
| **End-of-session handover** | `/ai-team-registry handover` | *"Execute `ai-team-registry` (`handover`) to update Agent [ID]'s status and session handover record."* |

### Skill 03 — `ai-office-advisor`
| Goal | Slash Command | Natural-Language Equivalent (Portable) |
| :--- | :--- | :--- |
| **Draft Office → Field brief** | `/ai-office-advisor brief` | *"Execute `ai-office-advisor` (`brief`) per `skills/ai-office-advisor/SKILL.md` to draft a lock-checked brief in `AI_BRIDGE/to_field/`."* |
| **Double-check audit (Code > Docs)** | `/ai-office-advisor audit` | *"Execute `ai-office-advisor` (`audit`) to verify reported docs/memos against live code/configs and update `AUDIT_LEDGER.md`."* |
| **Fault-Tree diagnosis (H1/H2/H3)** | `/ai-office-advisor diagnose` | *"Execute `ai-office-advisor` (`diagnose`) to build a ranked H1/H2/H3 hypothesis table and a fast 2–5 min discriminating test."* |
| **Reconcile Field Memo & tests** | `/ai-office-advisor reconcile` | *"Execute `ai-office-advisor` (`reconcile`) to compare Office hypothesis vs `AI_BRIDGE/from_field/` + user test reports and update the dashboard."* |
| **Release readiness scorecard** | `/ai-office-advisor release-gate` | *"Execute `ai-office-advisor` (`release-gate`) to evaluate Stability (runtime), Security, Config Parity, and Platform gates."* |

---

## 2. Optional Flags

Append optional flags to narrow execution:
- `--scope=<path/module>`: Limit audit, handover, or boundary check to a specific module.
- `--output=<dir>`: Target folder for exported handover documents (e.g., `docs/handover/`).
- `--agent=<AGENT_ID>`: Explicitly identify the executing agent.

Example:
```text
/project-context-transfer export --output=docs/handover/
/ai-team-registry check-boundary --agent=AI-DEV-01 --scope=src/auth/
/ai-office-advisor diagnose --scope=mobile-navigation
```

---

## 3. Platform Activation Matrix

| Platform | Auto-Discovers `SKILL.md`? | How to Activate |
| :--- | :---: | :--- |
| **Open Agent Skills (`.agents/skills/`)** | Yes | Run `scripts/install.ps1 -Target agents` or `scripts/install.sh --target=agents`. |
| **Claude Code (`.claude/skills/`)** | Yes | Run `scripts/install.ps1 -Target claude` or `scripts/install.sh --target=claude` and reference `.claude/AI_PROJECT_GOVERNANCE.md` in `CLAUDE.md`. |
| **Cursor / Windsurf** | Via `.cursor/rules/` or prompt | Reference the installed `SKILL.md` path in project rules or prompt. |
| **Google AI Studio / Web Chats** | Manual invocation | Paste the natural-language command above with the exact `SKILL.md` path. |
