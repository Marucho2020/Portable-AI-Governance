# AI_TEAM_REGISTRY — Sổ Đăng Ký Đội Ngũ AI Agent

> **Metadata Sổ Quản Trị**
> - **Dự án:** `<PROJECT_NAME>`
> - **Cập nhật lần cuối:** `YYYY-MM-DD HH:MM (Timezone)`
> - **Người điều phối (Human Manager):** `<HUMAN_OWNER>`
> - **Lưu ý giới hạn nền tảng:** Hệ thống không thể tự động dò AI đang chạy trên IDE/trình duyệt khác. Cột `Verified Active?` chỉ được ghi `YES` khi có xác nhận trực tiếp ở thời điểm hiện hành; mọi trường hợp chưa xác nhận phải ghi `NO (Registered Only)` hoặc `UNKNOWN`.

---

## 1. Bảng Danh Tính Đội Ngũ AI (12 Trường Bắt Buộc)

| Agent ID | Provider | Model | Tool / IDE | Session ID | Role | Current Task | Module | Manager | Status | Last verified timestamp | Last handover | Verified Active? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- | :---: |
| `AI-PM-01` | `UNKNOWN` | `UNKNOWN` | `AI Studio / Web` | `MANUAL` | `PM / Architect` | `Quản trị kế hoạch & review` | `docs/governance/` | `Project Owner` | `IDLE` | `YYYY-MM-DD HH:MM` | `NONE` | `NO (Registered Only)` |
| `AI-DEV-01` | `UNKNOWN` | `UNKNOWN` | `Local IDE` | `MANUAL` | `Implementation Dev` | `Chờ phân công` | `src/` | `Project Owner` | `OFFLINE` | `YYYY-MM-DD HH:MM` | `NONE` | `NO (Registered Only)` |

### Từ Điển Trạng Thái Hợp Lệ (`Status`)
- `ACTIVE`: Đang thực thi phiên làm việc hiện tại (chỉ tin cậy hoàn toàn khi `Verified Active? = YES`).
- `IDLE`: Đã đăng ký nhưng hiện chưa có tác vụ ghi nào đang chạy.
- `BLOCKED`: Đang bị chặn bởi lỗi, dependency hoặc chờ Chủ Dự Án phê duyệt.
- `COMPLETED`: Đã hoàn thành toàn bộ phạm vi được giao và đã bàn giao xong.
- `OFFLINE`: Phiên làm việc đã đóng.
- `UNKNOWN`: Không đủ bằng chứng xác minh trạng thái hiện tại (phải kiểm tra trước khi chạm cùng module).

---

## 2. Lịch Sử Thay Đổi & Bàn Giao Phiên (Audit Trail)

| Thời gian (ISO-8601) | Agent ID | Hành động (`register` / `handover` / `status-change`) | Tóm tắt ngắn | Người xác nhận |
| :--- | :--- | :---: | :--- | :--- |
| `YYYY-MM-DD HH:MM` | `AI-PM-01` | `register` | Khởi tạo sổ đăng ký từ mẫu chuẩn | `Project Owner` |
