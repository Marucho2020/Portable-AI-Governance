# Skill: `project-context-transfer`

**EN:** Portable context handover skill for moving a project cleanly between AI agents, models, or IDEs. Supports **EXPORT MODE (12 steps → up to 9 evidence-labeled files, zero secrets)** and **IMPORT MODE (10 steps, strictly READ-ONLY → `IMPORT_ACCEPTANCE_REPORT` awaiting human confirmation)**.

**VI:** Skill chuyển giao bối cảnh dự án độc lập khi đổi AI Agent, đổi model hoặc đổi IDE. Hỗ trợ **EXPORT MODE (12 bước → tối đa 9 file gắn nhãn bằng chứng, 0 secret)** và **IMPORT MODE (10 bước, CHỈ ĐỌC — cấm sửa code → xuất `IMPORT_ACCEPTANCE_REPORT` chờ người dùng xác nhận)**.

## Directory Structure
```text
project-context-transfer/
├── README.md                                 # Quick guide (this file)
├── SKILL.md                                  # Full SOP (EXPORT 12 steps / IMPORT 10 steps)
└── templates/
    ├── CONTEXT_PACKAGE_TEMPLATES.md          # 9 canonical handover document skeletons
    └── IMPORT_ACCEPTANCE_REPORT.md           # Structured intake verification report
```

## Quick Invocation
- **Slash Commands:**
  - `/project-context-transfer export --output=docs/handover/`
  - `/project-context-transfer import`
- **Natural Language (Portable):**
  - *"Execute `project-context-transfer` in EXPORT MODE per `skills/project-context-transfer/SKILL.md`."*
  - *"Execute `project-context-transfer` in IMPORT MODE per `skills/project-context-transfer/SKILL.md`. Do NOT edit any source code."*

## Related Governance Files
- Global Constitution: [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md)
- Operational Rules: [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md)
- Multi-Platform Invocation Guide: [`../../INVOCATION_GUIDE.md`](../../INVOCATION_GUIDE.md)
