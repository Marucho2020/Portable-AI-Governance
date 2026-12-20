# Bộ Skill Quản Trị & Cố Vấn Đa AI (`Multi-AI Governance & Advisor Kit v1.0.0`)

**Ngôn ngữ:** [English](./README.md) | **Tiếng Việt**

Bộ **Agent Skills & Quy tắc Quản trị độc lập, đa nền tảng (portable)** dành cho các dự án phần mềm có **nhiều AI Agent** cùng tham gia trên nhiều nhà cung cấp, model và IDE khác nhau (Claude Code, Codex, Antigravity, Cursor, Windsurf, Google AI Studio và các AI Web/Chat).

Bộ công cụ giải quyết 4 bài toán khó nhất khi làm phần mềm bằng nhiều AI:
1. **Chuyển giao bối cảnh không thất thoát** khi đổi AI, đổi model hoặc đổi IDE (`project-context-transfer`).
2. **Phân quyền sở hữu & ngăn xung đột ghi đè** để hai AI không bao giờ phá code của nhau (`ai-team-registry`).
3. **Tách biệt tầng Văn Phòng ↔ Công Trường** giúp bạn có một AI Cố Vấn / PM độc lập chuyên double-check tài liệu với mã nguồn sống mà không làm rối AI Coding (`ai-office-advisor`).
4. **Tối ưu token nhưng không giảm chất lượng kỹ thuật** thông qua `PROJECT_MAP.md`, Ranh giới Đọc/Ghi và Giao thức Mở rộng Đọc động.

---

## Kiến Trúc Vận Hành 2 Tầng (`Văn Phòng ↔ Công Trường`)

```text
┌────────────────────────────────────────────────────────────────────┐
│  CHỦ DỰ ÁN (Phê duyệt, Test thực tế trên máy thật, Chốt quyết định)│
└───────────────────┬───────────────────────────────┬────────────────┘
                    │                               │
                    ▼                               ▼
┌────────────────────────────────────┐   ┌───────────────────────────────────┐
│  VĂN PHÒNG (AI Cố Vấn / PM)        │   │  CÔNG TRƯỜNG (AI Coding)          │
│  Skill: ai-office-advisor          │   │  Skill: ai-team-registry          │
│  • Double-check docs vs code/cfg   │   │  • Truy cập mã nguồn cục bộ đầy đủ│
│  • Suy luận cây lỗi (H1/H2/H3)     │   │  • Pre-Edit Check 7 bước          │
│  • Dashboard, Audit Ledger, RAID   │   │  • Sửa code, build, chạy test     │
│  • CẤM sửa mã nguồn sản phẩm       │   │  • CẤM đọc/quét khu vực Văn phòng │
└───────────────────┬────────────────┘   └─────────────────▲─────────────────┘
                    │   to_field/REQ-XXXX (Brief siêu gọn) │
                    └─────────────► AI_BRIDGE/ ────────────┘
                    ┌─────────────◄ AI_BRIDGE/ ────────────┐
                    │   from_field/MEMO-XXXX (Thực tế code)│
                                       │
              ┌────────────────────────┴────────────────────────┐
              │  TẦNG BÀN GIAO (Đổi AI / Đổi Model / Đổi IDE)   │
              │  Skill: project-context-transfer                │
              │  • EXPORT (12 bước → 9 file, 0 secret)          │
              │  • IMPORT (10 bước, CHỈ ĐỌC → Báo cáo Tiếp nhận)│
              └─────────────────────────────────────────────────┘
```

---

## 3 Skill Cốt Lõi (Thiết Kế Chống Phình To — Anti-Bloat)

Để tránh chồng lấn trigger và tốn token metadata, kho này duy trì **đúng 3 Skill độc lập**, kết hợp với 1 Hiến pháp toàn cục và 1 bộ 6 quy tắc vận hành hợp nhất:

| # | Tên Skill | Chức năng chính | Các lệnh hỗ trợ |
| :-: | :--- | :--- | :--- |
| 1 | **[`project-context-transfer`](./skills/project-context-transfer/README.md)** | Xuất gói bàn giao (`EXPORT` 12 bước → tối đa 9 file) & tiếp nhận chỉ đọc cho AI mới (`IMPORT` 10 bước → Báo cáo Tiếp Nhận) | `export`, `import` |
| 2 | **[`ai-team-registry`](./skills/ai-team-registry/README.md)** | Đăng ký 12 trường danh tính AI, quyền sở hữu 7 nhóm tài nguyên, Read/Write 4 cấp, Pre-Edit Check 7 bước, tối ưu token | `register`, `audit`, `assign`, `check-boundary`, `handover` |
| 3 | **[`ai-office-advisor`](./skills/ai-office-advisor/README.md)** | AI Cố Vấn / PM độc lập (`Văn Phòng` ↔ `Công Trường` qua `AI_BRIDGE/`), Double-Check Auditor, Cây lỗi Fault-Tree, RAID & Release Gate | `brief`, `audit`, `diagnose`, `reconcile`, `release-gate` |

Tài liệu quản trị đi kèm:
- [`AI_PROJECT_GOVERNANCE.md`](./AI_PROJECT_GOVERNANCE.md) — Hiến pháp 10 nguyên tắc bất biến, thang 5 nhãn bằng chứng (`VERIFIED`, `USER-DECIDED`, `INFERRED`, `UNKNOWN`, `OUTDATED`), thứ bậc giải quyết mâu thuẫn và tuyên bố giới hạn cưỡng chế.
- [`rules/OPERATIONAL_GOVERNANCE_RULES.md`](./rules/OPERATIONAL_GOVERNANCE_RULES.md) — 6 quy tắc vận hành hợp nhất (Change Control, Quality Gate, Session Handover, ADR, Security Boundary, Context Routing).
- [`INVOCATION_GUIDE.md`](./INVOCATION_GUIDE.md) — Bảng cú pháp Slash Command & Câu lệnh ngôn ngữ tự nhiên cho đủ 12 lệnh.

---

## Cài Đặt Nhanh Vào Dự Án Bất Kỳ (1 Lệnh Duy Nhất)

### Cách 1 — Dùng Script Cài Tự Động

**Windows (PowerShell):**
```powershell
# Cài vào .agents/ (Antigravity / Codex / Open Agent Skills)
.\scripts\install.ps1 -Target agents -Dest "C:\duong-dan\toi\du-an-cua-ban"

# Hoặc cài vào .claude/ (Claude Code)
.\scripts\install.ps1 -Target claude -Dest "C:\duong-dan\toi\du-an-cua-ban"

# Hoặc cài vào .cursor/ (Cursor)
.\scripts\install.ps1 -Target cursor -Dest "C:\duong-dan\toi\du-an-cua-ban"
```

**macOS / Linux (Bash):**
```bash
# Cài vào .agents/
./scripts/install.sh --target=agents --dest=/duong-dan/toi/du-an-cua-ban

# Hoặc cài vào .claude/
./scripts/install.sh --target=claude --dest=/duong-dan/toi/du-an-cua-ban

# Hoặc cài vào .cursor/
./scripts/install.sh --target=cursor --dest=/duong-dan/toi/du-an-cua-ban
```

### Cách 2 — Copy Thủ Công (Mọi Nền Tảng)
1. Copy `AI_PROJECT_GOVERNANCE.md`, `INVOCATION_GUIDE.md`, `rules/OPERATIONAL_GOVERNANCE_RULES.md` và `skills/*` vào thư mục `.agents/`, `.claude/` hoặc `.cursor/` của dự án đích, giữ đúng cấu trúc tương đối để mọi liên kết nội bộ đều hợp lệ.
2. Trên AI Web / AI Studio (không tự nhận diện slash command), gọi trực tiếp bằng câu lệnh ngôn ngữ tự nhiên trong [`INVOCATION_GUIDE.md`](./INVOCATION_GUIDE.md) kèm đường dẫn tới `SKILL.md`.

---

## Tự Kiểm Định & CI

Chạy bộ kiểm tra tích hợp sẵn (Node.js thuần, 0 dependency) trước khi gửi Pull Request:

```bash
node scripts/validate.mjs
```

Script tự động kiểm tra:
- Toàn bộ `skills/*/SKILL.md` có YAML frontmatter chuẩn (`name` khớp tên thư mục, có `description`).
- 100% liên kết tương đối Markdown trong kho trỏ tới file tồn tại (0 broken links).
- Không có chuỗi mật khẩu, API key, token, private key hay từ khóa dự án cũ bị sót.
- File `.github/workflows/validate-skills.yml` hợp lệ.

---

## Giới Hạn Nền Tảng Cần Hiểu Rõ

- **Quy tắc hành vi, không phải khóa hệ điều hành:** Các nhãn `DO NOT READ`, `PROTECTED`, `FORBIDDEN` kiểm soát AI bằng giao thức; để khóa cứng kỹ thuật cần kết hợp phân quyền OS/container, Git branch protection/`CODEOWNERS` hoặc pre-commit hook.
- **Không tự dò AI chạy ở công cụ khác:** Một AI không tự biết có AI nào đang chạy trên trình duyệt/IDE riêng; luôn phân biệt `Registered` vs `Verified Active` và chạy `handover` khi đóng phiên.
- **Cần cài đặt thủ công để kích hoạt:** Nền tảng không tự nạp Skill từ một thư mục bất kỳ cho đến khi bạn cài vào thư mục skill đích (`.agents/skills/` hoặc `.claude/skills/`) hoặc gọi trực tiếp theo đường dẫn.

---

## Đóng Góp & Giấy Phép

Hoan nghênh mọi đóng góp từ cộng đồng (template mới, script cài cho IDE mới, bản dịch, cải tiến quy tắc)! Vui lòng đọc [`CONTRIBUTING.md`](./CONTRIBUTING.md) trước khi mở Pull Request.

Phát hành theo giấy phép [MIT License](./LICENSE).
