# Skill: `ai-team-registry`

**EN:** Portable multi-agent team governance skill for running multiple AI agents on one repository without file-overwrite conflicts or blind full-repo token waste. Covers **12-field agent registration**, **7-group resource ownership**, **4-tier Read/Write boundaries**, **7-step Pre-Edit Check**, and **token-optimized reading (`PROJECT_MAP.md` + `Read Log` + Dynamic Read-Expansion)**.

**VI:** Skill quản trị đội ngũ nhiều AI Agent làm việc chung trên một dự án mà không giẫm chân nhau hay đốt token vô ích. Bao gồm **đăng ký 12 trường danh tính**, **bản đồ sở hữu 7 nhóm tài nguyên**, **Read/Write Boundary 4 cấp**, **Pre-Edit Check 7 bước**, và **tối ưu token có kiểm chứng**.

## Directory Structure
```text
ai-team-registry/
├── README.md                                 # Quick guide (this file)
├── SKILL.md                                  # Full SOP: 6 pillars + 5 sub-commands
└── templates/
    ├── AI_TEAM_REGISTRY.template.md          # 12-field agent roster (Registered vs Verified Active)
    ├── PROJECT_WORK_OWNERSHIP.template.md    # 7 resource groups × 6 ownership attributes
    └── AI_READ_WRITE_BOUNDARIES.template.md  # Read/Write matrices + 7-step Pre-Edit Check + Read Log
```

## Sub-Commands
| Command | Purpose (EN) | Mục đích (VI) |
| :--- | :--- | :--- |
| `/ai-team-registry register` | Register or update an AI agent entry | Đăng ký hoặc cập nhật hồ sơ AI Agent |
| `/ai-team-registry audit` | Audit roster, ownership overlaps & dirty files | Kiểm toán đội ngũ, chồng chéo sở hữu & xung đột |
| `/ai-team-registry assign` | Propose ownership changes (human approval required) | Đề xuất phân công phạm vi mới (chờ Chủ Dự Án duyệt) |
| `/ai-team-registry check-boundary` | Run 7-step Pre-Edit Check before editing files | Chạy kiểm tra 7 bước chống xung đột trước khi sửa file |
| `/ai-team-registry handover` | Close a session & record handover status | Cập nhật trạng thái kết thúc phiên & bàn giao |

## Related Governance Files
- Global Constitution: [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md)
- Operational Rules: [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md)
- Multi-Platform Invocation Guide: [`../../INVOCATION_GUIDE.md`](../../INVOCATION_GUIDE.md)
