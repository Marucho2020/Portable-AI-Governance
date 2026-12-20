# OPERATIONAL_GOVERNANCE_RULES — 6 Bộ Quy Tắc Vận Hành Bổ Sung

- **Phiên bản:** `1.0.0`
- **Tài liệu cha:** [`../AI_PROJECT_GOVERNANCE.md`](../AI_PROJECT_GOVERNANCE.md)

---

## 0. Đánh Giá Anti-Bloat — Vì Sao KHÔNG Tạo 6 Skill Độc Lập?

Theo nguyên tắc thiết kế hệ thống Skill gọn nhẹ (*chỉ tạo Skill độc lập khi có quy trình kích hoạt riêng biệt, tái sử dụng cao và không chồng lấn*):
- **2 Skill độc lập là đủ cho toàn bộ vòng đời đa Agent:**
  1. `project-context-transfer` (Export / Import bối cảnh liên phiên & đổi AI).
  2. `ai-team-registry` (Đăng ký danh tính, phân quyền sở hữu, ranh giới đọc/ghi, chống xung đột, tối ưu token).
- **6 nhóm dưới đây (Change Control, Quality Gate, Session Handover, ADR, Security Boundary, Context Routing)** là các **quy tắc vận hành luôn bật (cross-cutting rules)** được tham chiếu trực tiếp trong quá trình chạy 2 Skill chính và công việc hàng ngày. Tách chúng thành 6 `SKILL.md` rời sẽ gây **phân mảnh kích hoạt (trigger overlap)**, tăng chi phí nạp metadata và tạo thêm bước điều phối thừa cho người dùng.
- *Ngoại lệ:* Chỉ tách một mục thành Skill độc lập trong một dự án cụ thể nếu quy trình đó có chuỗi công cụ/lệnh đặc thù dài (ví dụ: một dự án cần `security-review` hoặc `release-pipeline` tự động riêng).

---

## 1. Change Control — Quản Lý Thay Đổi

1. **Phân loại mức độ thay đổi trước khi sửa:**
   - **Nhỏ (Low-Risk — trong phạm vi `OWNED`):** Sửa logic nội bộ 1 module, không đổi API/schema/shared contract → thực hiện sau khi qua 7 bước chống xung đột.
   - **Trung bình (Medium-Risk — `SHARED`):** Chạm interface dùng chung, cấu hình dùng chung nhiều module, hoặc file có Secondary Owner → **bắt buộc đồng bộ trạng thái & kiểm tra dependency** trước khi sửa.
   - **Lớn (High-Risk — `PROTECTED` / Kiến trúc):** Thay đổi kiến trúc, DB schema, wire protocol, auth/security, build system, CI/CD, hoặc ranh giới sở hữu → **BẮT BUỘC dừng tại Approval Gate** (trình bày tác động + phương án rollback) và chờ con người duyệt trước khi sửa.
2. **Nguyên tắc thay đổi tối thiểu (Minimal Surgical Diff):** Không tự ý refactor hàng loạt, đổi format toàn file, đổi encoding hoặc viết lại toàn hệ thống ngoài phạm vi nhiệm vụ được giao.
3. **Rollback Plan:** Với mọi thay đổi Medium/High-Risk, phải ghi rõ cách hoàn tác an toàn (không dùng lệnh destructive như `git reset --hard` khi chưa được người dùng xác nhận).

---

## 2. Quality Gate — Kiểm Thử & Nghiệm Thu

1. **Không bao giờ đánh dấu `COMPLETED` khi mới viết code:** Mọi hạng mục hoàn thành phải ghi rõ bằng chứng kiểm chứng ở từng cấp:
   - `Static/Lint Check`: Kiểm tra cú pháp, kiểu dữ liệu, import, chuẩn dự án.
   - `Build Check`: Lệnh build cụ thể + mã thoát (`exit code 0`) + artifact đầu ra.
   - `Automated Tests`: Unit/integration test đã chạy + tỷ lệ Pass/Fail thực tế.
   - `Runtime / Manual Verification`: Kịch bản test thực tế do con người hoặc môi trường test xác nhận.
2. **Định nghĩa "Chưa hoàn thành" (`IN PROGRESS` / `VERIFIED_BUILD`):** Nếu một tính năng mới chỉ biên dịch qua nhưng chưa test thực tế ở môi trường đích, **bắt buộc ghi `UNVERIFIED (runtime)`** và liệt kê rõ checklist test còn thiếu.
3. **Báo cáo lỗi trung thực:** Khi test thất bại, ghi nguyên văn lỗi gốc, bước tái hiện và nguyên nhân khả dĩ; cấm sửa test cho qua hoặc bỏ qua lỗi biên dịch/cảnh báo nghiêm trọng.

---

## 3. Session Handover — Bàn Giao Cuối Mỗi Phiên

Mọi Agent phải thực hiện bàn giao gọn cuối phiên (khi hoàn tất mốc, chuyển việc, hoặc ngữ cảnh đạt ~65–70%):
1. **Cập nhật trạng thái thực tế** trong `PROJECT_WORK_STATUS.md` và `AI_TEAM_REGISTRY.md` (`Last verified timestamp`, `Last handover`, trạng thái mới: `IDLE` / `COMPLETED` / `BLOCKED`).
2. **Ghi nhận đầy đủ 5 mục bắt buộc:**
   - Việc đã xác minh (`VERIFIED` / `VERIFIED_BUILD` kèm lệnh & kết quả).
   - Việc chưa xác minh (`UNVERIFIED` / dang dở).
   - File đã sửa hoặc đã tạo (đường dẫn chính xác).
   - Hướng đã thử nhưng **thất bại (`FAILED`)** — ghi vào `PROJECT_KNOWN_ISSUES.md` để cấm lặp lại.
   - **1 bước tiếp theo chính xác nhất** cho phiên kế tiếp.
3. **Đổi AI / Chuyển nền tảng:** Nếu phiên kết thúc để chuyển sang AI/model/công cụ khác, chạy đầy đủ `/project-context-transfer export`.

---

## 4. Architecture Decision Records (ADR) — Lưu Quyết Định Kiến Trúc

1. **Khi nào bắt buộc ghi 1 mục mới vào `PROJECT_DECISION_LOG.md`:**
   - Chọn/đổi ngôn ngữ, framework, thư viện lõi, cơ sở dữ liệu, giao thức mạng, cơ chế xác thực, kiến trúc module, hoặc quy trình phối hợp đa Agent.
   - Loại bỏ một phương án lớn sau khi thử nghiệm thất bại.
2. **Cấu trúc tối thiểu cho mỗi quyết định (`DEC-XX` / `ADR-XX`):**
   - Tiêu đề & Ngày | Bối cảnh | Các phương án đã cân nhắc | Quyết định cuối & Lý do | Ưu/Nhược điểm | Trạng thái (`ACTIVE` / `REPLACED` / `CANCELLED` / `UNCONFIRMED`) | Những điều **cấm tự ý thay đổi**.
3. **Bất biến lịch sử:** Không xóa quyết định cũ khi thay đổi kiến trúc; đổi trạng thái mục cũ sang `REPLACED` và dẫn link tới mục mới để AI sau hiểu lý do chuyển đổi.

---

## 5. Security Boundary — Bảo Vệ Secrets & Dữ Liệu

1. **Zero-Secret Rule:** Tuyệt đối **KHÔNG** ghi giá trị thật của password, API key, access token, refresh token, private key, certificate passphrase, chuỗi Basic Auth, connection string chứa mật khẩu, hay dữ liệu cá nhân nhạy cảm (PII) vào bất kỳ file handover, registry, log hay prompt nào.
2. **Cách ghi an toàn:** Chỉ ghi **tên biến môi trường** (ví dụ `GEMINI_API_KEY`, `DB_PASSWORD`) và **vị trí file cấu hình** (ví dụ `.env.example`, `config/auth.ini`), kèm dấu `<REDACTED>` nếu cần trích dẫn cấu trúc.
3. **Phát hiện rò rỉ:** Nếu Agent phát hiện secret cứng trong mã nguồn hoặc file sắp xuất handover, phải **cảnh báo ngay cho con người** trong mục Security Risks và **không sao chép giá trị secret** sang tài liệu bàn giao.
4. **Ranh giới thực thi:** Không tự ý chạy lệnh gửi dữ liệu dự án ra dịch vụ bên ngoài, không tự ý vô hiệu hóa xác thực/TLS/kiểm tra bảo mật để "test cho nhanh" nếu chưa có sự đồng ý của con người.

---

## 6. Context Routing — Điều Phối Tài Liệu Theo Nhiệm Vụ (Tiết Kiệm Token)

Để tối ưu token mà không bỏ sót ngữ cảnh quan trọng, mọi Agent nạp tài liệu theo **4 tầng tăng dần (Progressive Context Loading)**:

| Tầng | Nạp gì? | Khi nào nạp? |
| :---: | :--- | :--- |
| **L0 (Bắt buộc)** | `AI_PROJECT_GOVERNANCE.md` → `PROJECT_MAP.md` → `AI_TEAM_REGISTRY.md` → `AI_READ_WRITE_BOUNDARIES.md` | Đầu mỗi phiên hoặc khi nhận nhiệm vụ mới |
| **L1 (Theo nhiệm vụ)** | `PROJECT_WORK_STATUS.md` + `PROJECT_KNOWN_ISSUES.md` + phần liên quan trong `PROJECT_ARCHITECTURE.md` / `PROJECT_DECISION_LOG.md` | Trước khi phân tích lỗi hoặc lập kế hoạch |
| **L2 (Mục tiêu hẹp)** | Chỉ đọc **interface / contract / file đích** trong vùng `MUST READ` & `OWNED` của nhiệm vụ | Khi thực thi phân tích hoặc sửa mã |
| **L3 (Mở rộng có kiểm soát)** | Đọc thêm file dependency bên ngoài (ghi rõ **lý do mở rộng** vào Read Log) | Khi phát hiện dependency chưa ghi nhận, tài liệu `OUTDATED`, hoặc thiếu bằng chứng |

- **Luật vàng chống tiết kiệm token mù quáng:** Không bao giờ bỏ qua một dependency quan trọng (ví dụ: shared schema, wire protocol, auth middleware, build script dùng chung) chỉ để tiết kiệm token. Nếu không đủ bằng chứng ở L0–L2, **bắt buộc lên L3** trước khi sửa code.
