# Skill: `ai-office-advisor`

**EN:** Dedicated **AI Advisor / Project Manager ("Office Brain")** skill for two-tier multi-AI engineering (`Office` ↔ `Field` via `AI_BRIDGE/`). Performs independent double-check audits (`Code > Docs`), Fault-Tree root-cause pre-analysis (`H1/H2/H3`), RAID & Release Readiness gating, and concise task brief generation — **without ever modifying product source code**.

**VI:** Skill **AI Cố Vấn / Quản Trị Dự Án ("Văn Phòng")** tách biệt hoàn toàn khỏi AI Coding ("Công Trường") qua thư mục cầu nối `AI_BRIDGE/`. Chuyên thực hiện đối chiếu độc lập (`Code > Docs`), phân tích nguyên nhân gốc dạng cây lỗi (`H1/H2/H3`), quản trị rủi ro RAID & cổng release, và xuất Brief chuẩn — **tuyệt đối không sửa mã nguồn sản phẩm**.

## Directory Structure
```text
ai-office-advisor/
├── README.md                                  # Quick guide (this file)
├── SKILL.md                                   # Full SOP: 2-tier model, 5 capabilities, 5 sub-commands
└── templates/
    ├── OFFICE_DASHBOARD.template.md           # Executive health snapshot & active lock matrix
    ├── AUDIT_LEDGER.template.md               # Double-Check Audit Ledger (5 verification labels)
    ├── ROADMAP_AND_RISKS.template.md          # Release gates, RAID log & append-only FAILED lessons
    ├── AI_BRIDGE_INDEX.template.md            # Two-way request/memo tracker
    ├── AI_BRIDGE_BRIEF.template.md            # Office → Field concise task brief (to_field/)
    ├── AI_BRIDGE_MEMO.template.md             # Field → Office factual code report (from_field/)
    └── TEST_REPORT.template.md                # Runtime test evidence template (test_reports/)
```

## Sub-Commands
| Command | Purpose (EN) | Mục đích (VI) |
| :--- | :--- | :--- |
| `/ai-office-advisor brief` | Draft a lock-checked brief in `AI_BRIDGE/to_field/` | Soạn Brief chuẩn kèm kiểm tra khóa file gửi AI Coding |
| `/ai-office-advisor audit` | Double-check claims vs live code/config | Đối chiếu chéo tài liệu với mã nguồn/config thật |
| `/ai-office-advisor diagnose` | Build H1/H2/H3 Fault-Tree + fast test | Phân tích nguyên nhân gốc + phép thử phân biệt 2–5 phút |
| `/ai-office-advisor reconcile` | Merge Field Memo + User Test into Dashboard | Hợp nhất báo cáo thực địa & test thật vào Dashboard |
| `/ai-office-advisor release-gate` | Evaluate release readiness (build ≠ runtime) | Chấm cổng sẵn sàng phát hành (tách build vs runtime) |

## Related Governance Files
- Global Constitution: [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md)
- Operational Rules: [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md)
- Multi-Platform Invocation Guide: [`../../INVOCATION_GUIDE.md`](../../INVOCATION_GUIDE.md)
