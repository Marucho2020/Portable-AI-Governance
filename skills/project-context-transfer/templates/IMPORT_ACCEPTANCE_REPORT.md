# IMPORT_ACCEPTANCE_REPORT — Mẫu Báo Cáo Tiếp Nhận Bối Cảnh (`IMPORT MODE`)

> **Quy tắc bắt buộc:** AI mới PHẢI xuất báo cáo này ở Bước 10 của `IMPORT MODE` và **DỪNG LẠI CHỜ CON NGƯỜI XÁC NHẬN** trước khi chỉnh sửa bất kỳ file mã nguồn nào.

---

```markdown
# BÁO CÁO TIẾP NHẬN BỐI CẢNH DỰ ÁN (IMPORT ACCEPTANCE REPORT)

- **Ngày tiếp nhận:** YYYY-MM-DD HH:MM (Timezone)
- **AI tiếp nhận:** <AGENT_ID / Provider / Model / Tool>
- **Gói bàn giao đã đọc:** <Đường dẫn thư mục bàn giao + Ngày xuất của gói>
- **Trạng thái sửa mã nguồn:** `0 FILE MODIFIED` (Tuân thủ cứng quy tắc READ-ONLY của IMPORT MODE)

---

## 1. Tóm Tắt Hiểu Biết Về Dự Án
- **Mục tiêu dự án:** ... `[FROM HANDOVER / VERIFIED]`
- **Kiến trúc & công nghệ chính:** ... `[VERIFIED / FROM HANDOVER]`
- **Các quyết định bất biến không được phá vỡ (ADR):**
  - ...

## 2. Kết Quả Đối Chiếu Tài Liệu vs Mã Nguồn Sống (Code > Docs)
- **Git Branch / Commit hiện tại:** `<branch>@<commit>` `[VERIFIED]` *(hoặc `UNKNOWN — không có quyền git`)*
- **Các điểm đã kiểm chứng trực tiếp trên workspace:**
  - [x] `<file/folder>` — Khớp tài liệu bàn giao `[VERIFIED]`
  - [ ] `<file/folder>` — **Lệch / Thiếu** (xem mục 3)

## 3. Thay Đổi Phát Sinh (Drift) & Mâu Thuẫn Phát Hiện
| # | Loại (`DRIFT` / `CONFLICT` / `MISSING`) | Tài liệu bàn giao ghi | Thực tế mã nguồn / repo | Đề xuất xử lý |
| :-: | :---: | :--- | :--- | :--- |
| 1 | `DRIFT` | ... | ... | Cần xác nhận nguồn sự thật |

*(Nếu không phát hiện lệch/mâu thuẫn trong phạm vi kiểm chứng, ghi rõ: "Không phát hiện mâu thuẫn trong X file đã đối chiếu trực tiếp".)*

## 4. Danh Sách Công Việc Đã Khôi Phục
- **Đã hoàn thành (Verified):** ...
- **Đang dở / Bị chặn:** ...
- **Ưu tiên kế tiếp:** ...

## 5. Quy Tắc & Ranh Giới Đội Ngũ AI Đã Khôi Phục
- **Quy tắc bắt buộc tuân thủ:** ...
- **Agent khác đang ghi nhận trong `AI_TEAM_REGISTRY.md`:** <Danh sách hoặc "Không có / Chưa thiết lập">
- **Phạm vi dự kiến của AI hiện tại:**
  - `OWNED / ALLOWED WRITE`: ...
  - `PROTECTED / FORBIDDEN`: ...

## 6. Điểm Còn `UNKNOWN` & Câu Hỏi Cần Làm Rõ (Nếu Có)
*(Chỉ hỏi thông tin thực sự thiếu trong cả tài liệu lẫn repo — không hỏi lại điều đã có.)*
1. ...

## 7. Đề Xuất Bước Hành Động Đầu Tiên (CHỜ PHÊ DUYỆT)
- **Bước đề xuất:** ...
- **Tác động dự kiến:** ...

> **Trạng thái hiện tại:** Đang tạm dừng chờ Chủ Dự Án xác nhận hiểu biết trên và cấp lệnh bắt đầu thực thi.
```
