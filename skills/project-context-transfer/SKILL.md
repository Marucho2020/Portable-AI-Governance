---
name: project-context-transfer
description: Thực hiện bàn giao toàn diện bối cảnh dự án giữa các AI Agent (EXPORT MODE — 12 bước) và tiếp nhận, đối chiếu, kiểm chứng bối cảnh cho AI mới (IMPORT MODE — 10 bước) mà không sửa mã nguồn. Dùng khi chuyển đổi AI, đổi model/IDE, kết thúc giai đoạn lớn hoặc onboarding AI mới. KHÔNG dùng để sửa mã nguồn sản phẩm, chạy deploy hay tự ý phân công lại công việc của Agent khác.
---

# Skill 01: `project-context-transfer`

Skill độc lập, tái sử dụng đa dự án giúp **chuyển giao bối cảnh chính xác, có nhãn bằng chứng, không mất quyết định cũ và không làm lộ thông tin mật** khi thay đổi AI Agent, model hoặc công cụ lập trình.

> **Tài liệu nền tảng bắt buộc tuân thủ song song:**
> - [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md) — 10 nguyên tắc quản trị toàn cục & thang nhãn bằng chứng.
> - [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md) — Quy tắc Security Boundary, ADR, Session Handover, Context Routing.

---

## 1. Hồ Sơ Kích Hoạt & Giao Diện Gọi (PART 6 Metadata)

### 1.1 Điều kiện kích hoạt (Trigger Conditions)
- Người dùng muốn chuyển dự án sang một AI / model / IDE khác mà không phải giải thích lại từ đầu.
- Kết thúc một cột mốc quan trọng, trước khi đóng phiên dài hoặc khi context window sắp đầy.
- Một AI mới hoàn toàn vừa tham gia dự án và cần tiếp nhận bối cảnh an toàn trước khi bắt đầu làm việc.

### 1.2 Cú pháp gọi (Slash Command & Natural Language)
| Chế độ | Slash Command | Câu lệnh ngôn ngữ tự nhiên tương đương |
| :--- | :--- | :--- |
| **EXPORT MODE** | `/project-context-transfer export [--output=<dir>] [--scope=<module>]` | *"Hãy thực thi Skill `project-context-transfer` ở chế độ EXPORT MODE theo file `skills/project-context-transfer/SKILL.md`."* |
| **IMPORT MODE** | `/project-context-transfer import [--scope=<module>]` | *"Hãy thực thi Skill `project-context-transfer` ở chế độ IMPORT MODE theo file `skills/project-context-transfer/SKILL.md`. Không sửa bất kỳ file source code nào."* |

### 1.3 Đầu vào cần thiết (Required Inputs)
- **EXPORT MODE:**
  - Đường dẫn thư mục đích `--output=<dir>` (nếu người dùng chưa chỉ định, ưu tiên hỏi hoặc dùng thư mục bàn giao chuyên biệt như `docs/handover/` — tuyệt đối không ghi đè mã nguồn sản phẩm).
  - Phạm vi truy cập thực tế hiện có (lịch sử chat, cấu trúc repo, docs hiện hữu, log/git nếu có).
- **IMPORT MODE:**
  - Đường dẫn tới gói tài liệu bàn giao (tối thiểu `NEW_AI_BOOTSTRAP.md` hoặc bộ file `PROJECT_*.md`).
  - Quyền đọc repository/workspace thực tế (nếu có) để đối chiếu độ lệch (drift).

### 1.4 Đầu ra mong đợi (Expected Outputs)
- **EXPORT MODE:** Bộ tài liệu bàn giao chuẩn gồm tối đa **9 file** (bỏ qua file không áp dụng kèm lý do `N/A`) theo mẫu tại [`templates/CONTEXT_PACKAGE_TEMPLATES.md`](./templates/CONTEXT_PACKAGE_TEMPLATES.md).
- **IMPORT MODE:** Một **Báo cáo Tiếp Nhận (`IMPORT_ACCEPTANCE_REPORT`)** có cấu trúc đầy đủ theo mẫu tại [`templates/IMPORT_ACCEPTANCE_REPORT.md`](./templates/IMPORT_ACCEPTANCE_REPORT.md), trình bày trực tiếp cho người dùng xác nhận.

### 1.5 Điều kiện dừng (Stop Conditions)
- **EXPORT MODE dừng khi:**
  - Đã xuất đủ các file áp dụng, chạy xong kiểm tra không lộ secret (Zero-Secret Audit) và đã báo cáo rõ các nguồn *không thể truy cập*.
  - Hoặc phát hiện mâu thuẫn nghiêm trọng giữa yêu cầu người dùng và tài liệu mà không đủ bằng chứng giải quyết → đánh dấu `CONFLICT / NEEDS HUMAN DECISION` và dừng chờ xác nhận.
- **IMPORT MODE dừng ngay sau Bước 10:**
  - Đã xuất `IMPORT_ACCEPTANCE_REPORT` → **BẮT BUỘC DỪNG LẠI** chờ người dùng xác nhận hiểu biết, chốt các điểm lệch (drift) và cấp lệnh thực thi bước kế tiếp.

### 1.6 Hành động bị cấm (Forbidden Actions)
- **TUYỆT ĐỐI CẤM** sửa bất kỳ file mã nguồn sản phẩm, cấu hình build/deploy, database hay quy tắc Agent hiện hữu trong suốt quá trình **IMPORT MODE** (và cả **EXPORT MODE** — EXPORT chỉ được ghi vào thư mục tài liệu bàn giao).
- **CẤM** tuyên bố đã kiểm tra nguồn không có quyền truy cập (ví dụ: lịch sử chat đã bị cắt, repo ngoài, server production không truy cập được).
- **CẤM** đoán hoặc điền bừa thông tin còn thiếu; mọi dữ kiện thiếu phải ghi rõ `UNKNOWN`.
- **CẤM** chép mật khẩu, API key, access token, private key, connection string thật, hoặc PII nhạy cảm vào bộ tài liệu bàn giao.
- **CẤM** tự ý thay đổi quyền sở hữu module hoặc phân công lại việc của AI khác trong quá trình Export/Import.

---

## 2. Quy Trình `EXPORT MODE` (12 Bước Bắt Buộc)

Thực hiện tuần tự từng bước; không bỏ bước; mọi mục xuất ra phải gắn nhãn bằng chứng theo `AI_PROJECT_GOVERNANCE.md`: `[VERIFIED]`, `[USER-DECIDED]`, `[INFERRED]`, `[UNKNOWN]`, `[OUTDATED]`.

1. **Bước 1 — Kiểm kê nguồn thực sự truy cập được (Source Inventory):**
   - Liệt kê rõ 2 cột: **(a) Nguồn đã đọc trực tiếp** (file, thư mục, lịch sử chat còn lại, git log/status, tài liệu hiện có) và **(b) Nguồn KHÔNG truy cập được** (lịch sử bị cắt, branch khác, môi trường production, repo bên ngoài, binary).
   - Quy tắc trung thực: Nguồn nào không đọc được thì đánh dấu `NOT ACCESSIBLE`, tuyệt đối không suy diễn thay.
2. **Bước 2 — Tóm tắt bối cảnh người dùng & lý do tồn tại của dự án:**
   - Người dùng đang xây dựng cái gì, cho đối tượng nào, giải quyết nỗi đau nào, bối cảnh vận hành thực tế (ngôn ngữ làm việc, phong cách giao tiếp ưu tiên, ràng buộc đặc thù).
3. **Bước 3 — Tổng hợp mục tiêu, yêu cầu nghiệp vụ & phạm vi:**
   - Tách rõ: *In-Scope (đang làm / phải làm)*, *Out-of-Scope (tạm hoãn / không làm)*, và *Tiêu chí hoàn thành (Definition of Done)* đã được người dùng xác nhận (`[USER-DECIDED]`).
4. **Bước 4 — Tổng hợp kiến trúc, công nghệ & môi trường:**
   - Ngôn ngữ, framework, phiên bản runtime, cấu trúc dịch vụ/module, luồng dữ liệu chính, cách build/test/run, biến môi trường bắt buộc (chỉ ghi **tên biến**, không ghi giá trị thật).
5. **Bước 5 — Tổng hợp lịch sử quyết định quan trọng (Decision Log / ADR):**
   - Ghi lại mọi quyết định kiến trúc/sản phẩm quan trọng: *Đã chọn gì*, *Tại sao chọn*, *Phương án nào đã loại bỏ*, *Hệ quả / Ràng buộc không được phá vỡ*.
6. **Bước 6 — Kiểm kê tình trạng thực tế của mã nguồn:**
   - Ghi nhận nhánh Git / commit gần nhất (nếu truy cập được), cây thư mục cốt lõi, module đã có đủ code vs module mới chỉ có skeleton hoặc bị thiếu trên workspace hiện tại.
7. **Bước 7 — Tổng hợp tiến độ từng phân hệ / module:**
   - Phân loại rõ: `DONE (Verified)`, `IN PROGRESS`, `BLOCKED`, `PENDING`, `DEFERRED`. Không ghi `DONE` nếu chưa có bằng chứng chạy/kiểm chứng.
8. **Bước 8 — Tổng hợp lỗi, rủi ro & hướng đã thử (bao gồm `FAILED`):**
   - Ghi đủ: triệu chứng, nguyên nhân gốc (nếu đã `VERIFIED`) hoặc giả thuyết (`INFERRED`), các phương án đã thử nghiệm và **tại sao thất bại** để AI sau không lặp lại sai lầm cũ.
9. **Bước 9 — Ghi nhận giới hạn hệ thống & quy tắc làm việc bắt buộc:**
   - Ràng buộc bảo mật, hiệu năng, tương thích đa nền tảng, các file/thư mục cấm sửa, quy ước coding/encoding/shell, và các ràng buộc người dùng đã nhắc nhiều lần.
10. **Bước 10 — Kiểm kê danh sách AI Agent & quyền sở hữu (nếu có nhiều AI):**
    - Trích xuất hoặc khởi tạo trạng thái từ `AI_TEAM_REGISTRY.md` và `PROJECT_WORK_OWNERSHIP.md` (nếu dự án chỉ có 1 AI, ghi rõ `Single-AI Mode` và bỏ qua file không cần thiết).
11. **Bước 11 — Xác định bước tiếp theo ưu tiên & điểm chờ quyết định:**
    - Sắp xếp tối đa 3–5 đầu việc ưu tiên kế tiếp, nêu rõ đầu việc nào AI mới có thể làm ngay sau khi được duyệt và câu hỏi nào bắt buộc phải hỏi con người.
12. **Bước 12 — Xuất gói tài liệu bàn giao chuẩn (tối đa 9 file) & Kiểm tra bảo mật:**
    - Sử dụng cấu trúc tại [`templates/CONTEXT_PACKAGE_TEMPLATES.md`](./templates/CONTEXT_PACKAGE_TEMPLATES.md) để tạo các file áp dụng:
      1. `PROJECT_CONTEXT.md` *(Bắt buộc)* — Bối cảnh, mục tiêu, phạm vi, yêu cầu người dùng, bảng nguồn kiểm kê.
      2. `PROJECT_ARCHITECTURE.md` *(Bắt buộc với dự án có code)* — Kiến trúc, tech stack, môi trường, build/test, cấu trúc luồng dữ liệu.
      3. `PROJECT_DECISION_LOG.md` *(Bắt buộc khi đã có quyết định quan trọng)* — Lịch sử ADR/quyết định & ràng buộc bất biến.
      4. `PROJECT_WORK_STATUS.md` *(Bắt buộc)* — Tiến độ từng module, việc đang dở, danh sách ưu tiên tiếp theo.
      5. `PROJECT_KNOWN_ISSUES.md` *(Tạo khi có bug/rủi ro/FAILED; ghi N/A nếu dự án mới tinh chưa có lỗi)* — Lỗi, rủi ro, hướng đã thử thất bại.
      6. `AI_TEAM_REGISTRY.md` *(Tạo khi có >= 2 AI hoặc đang dùng Skill 02; bỏ qua kèm lý do N/A nếu Single-AI đơn giản)* — Danh sách Agent & trạng thái.
      7. `AI_WORKING_RULES.md` *(Bắt buộc)* — Quy tắc làm việc, vùng cấm đụng, giới hạn nền tảng, phong cách đầu ra.
      8. `PROJECT_MAP.md` *(Bắt buộc với repo >= 5 file)* — Bản đồ điều hướng tiết kiệm token (chỉ đường tới file trọng tâm để AI mới không phải quét toàn bộ repo).
      9. `NEW_AI_BOOTSTRAP.md` *(Bắt buộc — File đọc đầu tiên)* — Trình tự đọc 3 phút, tóm tắt cốt lõi, lệnh khởi động `IMPORT MODE`, và checklist kiểm chứng cho AI mới.
    - **Yêu cầu siêu dữ liệu bắt buộc ở đầu mỗi file:** Ngày/giờ xuất (ISO-8601), Phạm vi nguồn đã kiểm tra, Nhãn bằng chứng chuẩn, và xác nhận `Secrets Redacted: YES`.
    - **Kiểm tra cuối trước khi kết thúc EXPORT:** Rà soát toàn bộ nội dung vừa viết để chắc chắn 0 mật khẩu/key/token/PII và không tạo file rỗng vô nghĩa (file nào không áp dụng phải liệt kê trong bảng Manifest tại `NEW_AI_BOOTSTRAP.md` với trạng thái `SKIPPED (N/A) — <lý do>`).

---

## 3. Quy Trình `IMPORT MODE` (10 Bước Bắt Buộc — CHỈ ĐỌC, CẤM SỬA CODE)

> **CẢNH BÁO CỨNG:** Trong suốt 10 bước của `IMPORT MODE`, AI **TUYỆT ĐỐI KHÔNG ĐƯỢC SỬA** bất kỳ file mã nguồn, file cấu hình, hay tài liệu dự án nào (trừ khi người dùng yêu cầu lưu bản Báo cáo Tiếp Nhận ra một file riêng ngoài source code).

1. **Bước 1 — Đọc gói tài liệu bàn giao theo thứ tự tiết kiệm token:**
   - Đọc `NEW_AI_BOOTSTRAP.md` đầu tiên → `PROJECT_MAP.md` → `AI_WORKING_RULES.md` → `PROJECT_CONTEXT.md` → `PROJECT_WORK_STATUS.md` → `PROJECT_DECISION_LOG.md` → `PROJECT_KNOWN_ISSUES.md` → `PROJECT_ARCHITECTURE.md` (đọc phần liên quan nhiệm vụ trước).
2. **Bước 2 — Kiểm tra thực tế repository / workspace hiện có:**
   - Liệt kê thư mục gốc và các đường dẫn trọng tâm ghi trong `PROJECT_MAP.md` để xác nhận file thực sự tồn tại trên môi trường hiện tại hay bị thiếu/đổi vị trí.
3. **Bước 3 — Kiểm tra phiên bản / commit Git (nếu có công cụ):**
   - Nếu môi trường cho phép chạy lệnh chỉ đọc (`git status`, `git rev-parse --short HEAD`, `git log -n 5 --oneline`), đối chiếu commit thực tế với commit ghi trong tài liệu bàn giao. Nếu không có Git hoặc không có quyền chạy shell, ghi rõ `Git Version: UNKNOWN (không có quyền truy cập)`.
4. **Bước 4 — Đối chiếu tài liệu bàn giao với mã nguồn sống (Source Verification):**
   - Chọn kiểm chứng thực tế tối thiểu 3–5 điểm cốt lõi liên quan trực tiếp đến công việc sắp làm (config chính, entry point, file đang bị lỗi, hoặc module mục tiêu). Áp dụng nguyên tắc **Mã nguồn sống > Tài liệu cũ**.
5. **Bước 5 — Nhận diện thay đổi phát sinh sau bàn giao (Drift Detection):**
   - Liệt kê các file mới tạo, bị xóa, sửa dở (uncommitted changes), hoặc thay đổi so với ngày xuất tài liệu bàn giao.
6. **Bước 6 — Phát hiện mâu thuẫn (Contradiction Audit):**
   - Chỉ ra mọi mâu thuẫn giữa: (a) Tài liệu bàn giao vs Mã nguồn thực tế, (b) Các tài liệu bàn giao với nhau, hoặc (c) Quyết định cũ vs Hiện trạng code.
7. **Bước 7 — Khôi phục danh sách công việc:**
   - Tái lập bảng: *Việc đã xong (đã kiểm chứng)*, *Việc đang dở*, *Việc bị chặn*, và *Việc ưu tiên tiếp theo*.
8. **Bước 8 — Khôi phục quy tắc làm việc & giới hạn an toàn:**
   - Tóm tắt ngắn gọn các ranh giới cấm vi phạm (file/folder cấm sửa, yêu cầu bảo mật, quy ước coding, ràng buộc không phá vỡ quyết định cũ).
9. **Bước 9 — Đọc hồ sơ đội ngũ AI (nếu tồn tại):**
   - Đọc `AI_TEAM_REGISTRY.md`, `PROJECT_WORK_OWNERSHIP.md`, và `AI_READ_WRITE_BOUNDARIES.md`. Xác định xem có Agent nào khác đang được ghi nhận `ACTIVE` hoặc sở hữu file trùng với nhiệm vụ dự kiến không.
10. **Bước 10 — Xác định phạm vi nhiệm vụ của AI hiện tại & Xuất Báo cáo Tiếp Nhận:**
    - Tổng hợp đầy đủ theo mẫu [`templates/IMPORT_ACCEPTANCE_REPORT.md`](./templates/IMPORT_ACCEPTANCE_REPORT.md):
      - Tóm tắt hiểu biết về dự án & mục tiêu (kèm nhãn `VERIFIED` / `FROM HANDOVER`).
      - Danh sách drift & mâu thuẫn đã phát hiện.
      - Danh sách điểm `UNKNOWN` hoặc câu hỏi cần làm rõ (chỉ hỏi điều thực sự thiếu trong tài liệu & repo).
      - Phạm vi đọc/ghi dự kiến của AI hiện tại.
      - Đề xuất bước hành động đầu tiên — **và DỪNG LẠI chờ con người phê duyệt trước khi chỉnh sửa bất kỳ dòng code nào.**
