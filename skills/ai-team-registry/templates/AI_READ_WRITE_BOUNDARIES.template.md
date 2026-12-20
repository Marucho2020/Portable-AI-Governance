# AI_READ_WRITE_BOUNDARIES — Ma Trận Ranh Giới Đọc/Ghi, Pre-Edit Check & Read Log

> **Metadata Sổ Quản Trị**
> - **Dự án:** `<PROJECT_NAME>`
> - **Cập nhật lần cuối:** `YYYY-MM-DD HH:MM (Timezone)`
> - **Lưu ý cưỡng chế:** Ma trận này là quy tắc vận hành hành vi Agent; để cưỡng chế kỹ thuật cứng cần kết hợp OS/container permissions, Git branch protection/`CODEOWNERS`, hoặc pre-commit hook.

---

## 1. Ma Trận Ranh Giới Đọc (`Read Boundary` — 4 Cấp)

| Agent ID / Vai trò | `MUST READ` | `SHOULD READ` | `METADATA ONLY` | `DO NOT READ` |
| :--- | :--- | :--- | :--- | :--- |
| `<AI-PM-01>` | `PROJECT_MAP.md`, `AI_PROJECT_GOVERNANCE.md`, docs quản trị | Báo cáo tiến độ, ADR, interface specs | Cây thư mục mã nguồn | `node_modules/`, `dist/`, `build/`, binary, secret files |
| `<AI-DEV-01>` | `PROJECT_MAP.md`, module `OWNED`, shared interfaces liên quan | ADR & tài liệu lỗi liên quan module | Module do Agent khác sở hữu | Khu vực quản trị riêng của PM/Office, `node_modules/`, `dist/`, binary, `.env*` chứa secret |

> **Nguyên tắc chất lượng:** Ưu tiên dùng tóm tắt `[VERIFIED]` còn hạn, nhưng **bắt buộc đọc trực tiếp mã nguồn sống** khi phát hiện `DRIFT`/`OUTDATED` hoặc thiếu bằng chứng. Không bao giờ bỏ qua dependency trọng yếu chỉ để giảm token.

---

## 2. Ma Trận Ranh Giới Ghi (`Write Boundary` — 4 Cấp)

| Agent ID / Vai trò | `OWNED` (Được sửa sau 7 bước) | `SHARED` (Cần `check-boundary` + điều phối) | `PROTECTED` (Phải xin duyệt trước) | `FORBIDDEN` (Cấm sửa tuyệt đối) |
| :--- | :--- | :--- | :--- | :--- |
| `<AI-PM-01>` | `docs/governance/**`, báo cáo quản trị | `PROJECT_MAP.md`, `AI_TEAM_REGISTRY.md` | `AI_PROJECT_GOVERNANCE.md` | Toàn bộ mã nguồn sản phẩm (`src/**`), DB migrations, CI/CD |
| `<AI-DEV-01>` | `<VD: src/modules/orders/**>` | `PROJECT_WORK_STATUS.md` | `packages/shared-types/**`, `db/schema*`, cấu hình build | Khu vực quản trị riêng của PM, module `OWNED` của Agent khác, file `.env` thật |

---

## 3. Bảng Ghi Kết Quả Kiểm Tra Chống Xung Đột 7 Bước (`Pre-Edit Check`)

*(Dùng khi chạy `/ai-team-registry check-boundary` trước khi sửa bất kỳ file nào)*

| # | Hạng mục kiểm tra | Kết quả thực tế | Trạng thái (`OK` / `WARN` / `BLOCK`) |
| :-: | :--- | :--- | :---: |
| 1 | `Primary / Secondary Owner` của mục tiêu | ... | `OK` |
| 2 | Trạng thái `git status` | ... *(hoặc `GIT UNAVAILABLE`)* | `OK` |
| 3 | Thay đổi chưa commit (`uncommitted changes`) | ... | `OK` |
| 4 | Agent khác đang `ACTIVE` / `UNKNOWN` trên cùng module | ... | `OK` |
| 5 | Tác động tới `Dependency` / Shared Interface | ... | `OK` |
| 6 | Quyền `Write Permission` & `Approval Requirement` | ... | `OK` |
| 7 | **Phán quyết cuối (`Conflict Verdict`)** | `PASS (CLEAR)` / `HOLD (APPROVAL REQUIRED)` / `BLOCKED` | `OK` |

---

## 4. Nhật Ký Đọc Tiết Kiệm Token (`Read Log`)

*(Ghi lại mọi file đã đọc trong phiên & lý do mở rộng đọc động nếu có)*

| Thời gian | Agent ID | Đường dẫn file đã đọc | Cấp độ đọc | Lý do đọc / Lý do mở rộng động (`Dynamic Expansion`) |
| :--- | :--- | :--- | :---: | :--- |
| `YYYY-MM-DD HH:MM` | `<AGENT_ID>` | `PROJECT_MAP.md` | `MUST READ` | Xác định đúng điểm neo module trước khi mở source |
