---
name: ai-team-registry
description: Quản lý danh tính đội ngũ AI Agent, bản đồ quyền sở hữu tài nguyên (7 nhóm), ranh giới đọc/ghi (Read/Write Boundaries), quy trình kiểm tra chống xung đột 7 bước trước khi sửa file, và chiến lược tối ưu token có kiểm chứng. Hỗ trợ 5 lệnh con: register, audit, assign, check-boundary, handover. KHÔNG dùng để tự ý sửa mã nguồn sản phẩm hay ghi đè thay đổi của Agent khác.
---

# Skill 02: `ai-team-registry`

Skill độc lập, tái sử dụng đa dự án để vận hành **một đội ngũ nhiều AI Agent (khác provider, model hoặc IDE)** trên cùng một dự án mà không giẫm chân nhau, không lãng phí token và không mất kiểm soát quyền sở hữu.

> **Tài liệu nền tảng bắt buộc tuân thủ song song:**
> - [`../../AI_PROJECT_GOVERNANCE.md`](../../AI_PROJECT_GOVERNANCE.md) — 10 nguyên tắc toàn cục & tuyên bố giới hạn cưỡng chế nền tảng.
> - [`../../rules/OPERATIONAL_GOVERNANCE_RULES.md`](../../rules/OPERATIONAL_GOVERNANCE_RULES.md) — Change Control, Quality Gate, Session Handover, ADR, Security Boundary, Context Routing.

---

## 1. Hồ Sơ Kích Hoạt & Giao Diện Gọi (PART 6 Metadata)

### 1.1 Điều kiện kích hoạt (Trigger Conditions)
- Khi thêm một AI Agent mới vào dự án hoặc đổi model/IDE/session (`register`).
- Khi cần rà soát toàn bộ đội ngũ AI, quyền sở hữu, ranh giới đọc/ghi và phát hiện xung đột tiềm ẩn (`audit`).
- Khi Chủ Dự Án muốn phân công hoặc điều chỉnh quyền sở hữu module/folder/API/DB (`assign`).
- **Bắt buộc trước khi sửa file** trong dự án đa Agent hoặc khi nhiệm vụ chạm vùng `SHARED` / `PROTECTED` (`check-boundary`).
- Khi một AI Agent kết thúc phiên làm việc hoặc chuyển giao nhiệm vụ (`handover`).

### 1.2 Cú pháp gọi (Slash Command & Natural Language)
| Lệnh con | Slash Command | Câu lệnh ngôn ngữ tự nhiên tương đương |
| :--- | :--- | :--- |
| **`register`** | `/ai-team-registry register` | *"Hãy thực thi Skill `ai-team-registry` lệnh `register` theo `skills/ai-team-registry/SKILL.md` để đăng ký Agent sau: [thông tin]."* |
| **`audit`** | `/ai-team-registry audit` | *"Hãy thực thi Skill `ai-team-registry` lệnh `audit` để rà soát sổ đăng ký AI, quyền sở hữu, ranh giới đọc/ghi và trạng thái repo."* |
| **`assign`** | `/ai-team-registry assign` | *"Hãy thực thi Skill `ai-team-registry` lệnh `assign` để lập đề xuất phân công phạm vi [path/module] cho Agent [ID] chờ tôi phê duyệt."* |
| **`check-boundary`** | `/ai-team-registry check-boundary` | *"Hãy thực thi Skill `ai-team-registry` lệnh `check-boundary` cho Agent [ID] với các file dự kiến đọc/sửa: [paths]."* |
| **`handover`** | `/ai-team-registry handover` | *"Hãy thực thi Skill `ai-team-registry` lệnh `handover` để cập nhật trạng thái kết thúc phiên cho Agent [ID]."* |

### 1.3 Đầu vào cần thiết (Required Inputs)
- Đường dẫn tới 3 file quản trị của dự án (nếu chưa có, khởi tạo từ thư mục `templates/` sau khi người dùng duyệt):
  1. `AI_TEAM_REGISTRY.md` — Mẫu: [`templates/AI_TEAM_REGISTRY.template.md`](./templates/AI_TEAM_REGISTRY.template.md)
  2. `PROJECT_WORK_OWNERSHIP.md` — Mẫu: [`templates/PROJECT_WORK_OWNERSHIP.template.md`](./templates/PROJECT_WORK_OWNERSHIP.template.md)
  3. `AI_READ_WRITE_BOUNDARIES.md` — Mẫu: [`templates/AI_READ_WRITE_BOUNDARIES.template.md`](./templates/AI_READ_WRITE_BOUNDARIES.template.md)
- Tùy theo lệnh con: thông tin Agent (`register`), phạm vi cần phân công (`assign`), danh sách đường dẫn dự kiến đọc/sửa (`check-boundary`), hoặc tóm tắt công việc cuối phiên (`handover`).

### 1.4 Đầu ra mong đợi (Expected Outputs)
- `register`: Bản ghi đầy đủ 12 trường trong `AI_TEAM_REGISTRY.md` (hoặc bản đề xuất chờ người dùng điền thông tin còn `UNKNOWN`).
- `audit`: Báo cáo kiểm toán nêu rõ Agent `Registered` vs `Verified Active`, trùng lặp `Primary Owner`, xung đột file dirty/uncommitted, và khoảng trống quyền sở hữu.
- `assign`: Bảng đề xuất cập nhật `PROJECT_WORK_OWNERSHIP.md` & `AI_READ_WRITE_BOUNDARIES.md` (chỉ áp dụng sau khi con người phê duyệt).
- `check-boundary`: Kết quả kiểm tra 7 bước với phán quyết rõ ràng: `PASS (CLEAR)` | `HOLD (APPROVAL REQUIRED)` | `BLOCKED (CONFLICT / FORBIDDEN)`.
- `handover`: Cập nhật `Status`, `Last verified timestamp`, `Last handover` trong `AI_TEAM_REGISTRY.md` kèm tóm tắt bàn giao cuối phiên.

### 1.5 Điều kiện dừng (Stop Conditions)
- Dừng ngay lập tức khi phát hiện:
  - File mục tiêu thuộc vùng `FORBIDDEN` hoặc `PROTECTED` chưa có phê duyệt.
  - Có xung đột `Primary Owner` hoặc `uncommitted changes` thuộc về người/Agent khác.
  - Yêu cầu `assign` làm thay đổi quyền sở hữu của Agent đang `ACTIVE` mà chưa có xác nhận của Chủ Dự Án.
  - Không đủ bằng chứng xác định trạng thái Agent khác trên công cụ ngoài → ghi `UNKNOWN` và yêu cầu con người xác nhận.

### 1.6 Hành động bị cấm (Forbidden Actions)
- **CẤM** tự ý sửa mã nguồn sản phẩm trong khi chạy các lệnh của `ai-team-registry`.
- **CẤM** đoán trạng thái sống (`ACTIVE`) của Agent đang chạy ở công cụ/trình duyệt khác khi không có xác nhận thực tế.
- **CẤM** gán đồng thời 2 Agent cùng quyền `Primary Owner` / đồng thời ghi (`Write`) lên cùng một tài nguyên mà không có cơ chế phân tách phạm vi và phê duyệt của Chủ Dự Án.
- **CẤM** ghi đè thay đổi của người hoặc Agent khác; **CẤM** chạy `git reset`, `git checkout --`, `git revert`, `git clean`.
- **CẤM** tự ý hạ chuẩn kỹ thuật (bỏ qua dependency thiết yếu) chỉ để giảm số lượng token đọc vào.

---

## 2. Sáu Trụ Cột Quản Trị Đội Ngũ AI (PART 3 — 3.1 đến 3.6)

### 3.1 Đăng Ký Danh Tính AI Agent (`AI_TEAM_REGISTRY.md`)
Mọi AI tham gia dự án phải có hồ sơ gồm **đủ 12 trường bắt buộc**:

| # | Trường bắt buộc | Quy chuẩn ghi nhận |
| :-: | :--- | :--- |
| 1 | **Agent ID** | Mã định danh duy nhất (VD: `AI-PM-01`, `AI-BE-02`, `AI-MOBILE-03`) |
| 2 | **Provider** | Nhà cung cấp (VD: Google, Anthropic, OpenAI, Local, `UNKNOWN`) |
| 3 | **Model** | Tên model cụ thể nếu biết; không tự đoán nếu ẩn (ghi `UNKNOWN`) |
| 4 | **Tool / IDE** | Công cụ vận hành (VD: AI Studio, Antigravity, Claude Code, Cursor, Web) |
| 5 | **Session ID** | Mã phiên / Chat ID / Thread ID (nếu có, không thì ghi `MANUAL-SESSION`) |
| 6 | **Role** | Vai trò rõ ràng (PM/Architect, Backend Dev, Frontend Dev, QA Reviewer, v.v.) |
| 7 | **Current Task** | Đầu việc cụ thể đang đảm nhận (kèm mã task nếu có) |
| 8 | **Module** | Phân hệ/thư mục phụ trách chính |
| 9 | **Manager** | Người chủ quản / Điều phối viên trực tiếp (mặc định: Human Project Owner) |
| 10 | **Status** | Chỉ dùng 1 trong 6 giá trị chuẩn: `ACTIVE` \| `IDLE` \| `BLOCKED` \| `COMPLETED` \| `OFFLINE` \| `UNKNOWN` |
| 11 | **Last verified timestamp** | Mốc thời gian gần nhất trạng thái được kiểm chứng thực tế (ISO-8601) |
| 12 | **Last handover** | Đường dẫn hoặc mã bản bàn giao gần nhất (`NONE` nếu chưa từng bàn giao) |

**Quy tắc trung thực bắt buộc của 3.1:**
- **Không đoán thông tin:** Trường nào không quan sát trực tiếp được phải ghi `UNKNOWN`.
- **Phân biệt `Registered` vs `Verified Active`:** Có tên trong sổ với trạng thái `ACTIVE` từ ngày hôm qua chỉ là **`Registered`**; chỉ được gọi là **`Verified Active`** khi được chính Agent đó hoặc Chủ Dự Án xác nhận trong phiên/mốc thời gian hiện hành.
- **Giới hạn phát hiện chéo công cụ:** Khi không thể tự dò xem có AI nào đang mở ở IDE/trình duyệt khác hay không, **PHẢI** nhắc Chủ Dự Án hoặc từng Agent tự đăng ký/cập nhật trước khi thao tác ghi.

---

### 3.2 Bản Đồ Quyền Sở Hữu Tài Nguyên (`PROJECT_WORK_OWNERSHIP.md`)
Quản lý quyền sở hữu theo đúng **7 nhóm tài nguyên**:
1. `Module`
2. `Folder`
3. `File`
4. `API` (endpoint, contract, schema)
5. `Database` (schema, migration, seed, rules)
6. `Shared interfaces` (types chung, DTO, bridge, protocol)
7. `Infrastructure` (CI/CD, Docker, deploy config, build scripts, env templates)

Mỗi dòng tài nguyên phải khai báo **đủ 6 thuộc tính**:
1. **Primary Owner** (duy nhất 1 Agent hoặc `HUMAN-ONLY` tại một thời điểm)
2. **Secondary Owner** (Agent dự phòng/review, không tự ý ghi đè Primary)
3. **Read Permission** (`ALL` | danh sách Agent ID | `RESTRICTED`)
4. **Write Permission** (chỉ định chính xác Agent ID được phép sửa, hoặc `HUMAN-ONLY`)
5. **Approval Requirement** (`NONE` | `HUMAN-APPROVAL` | `PRIMARY-OWNER-REVIEW` | `ADR-REQUIRED`)
6. **Dependency** (các module/tài nguyên khác phụ thuộc vào tài nguyên này)

> **Quy tắc chống chồng chéo:** **CẤM** cấu hình 2 AI cùng giữ quyền ghi tự do (`Dual Uncoordinated Write`) trên cùng một tài nguyên. Nếu buộc phải cùng chạm 1 file, phải tách thành hai task nối tiếp (tuần tự) hoặc chia rõ ranh giới file/module và có phê duyệt của Chủ Dự Án.

---

### 3.3 Ranh Giới Đọc (`Read Boundary` — 4 Cấp)
| Cấp độ | Ý nghĩa & Hành vi bắt buộc |
| :--- | :--- |
| **`MUST READ`** | Bắt buộc đọc trực tiếp trước khi phân tích hoặc sửa đổi thuộc phạm vi nhiệm vụ. |
| **`SHOULD READ`** | Đọc tóm tắt đã kiểm chứng (`VERIFIED`) trước; chỉ mở file gốc khi cần chi tiết kỹ thuật. |
| **`METADATA ONLY`** | Chỉ xem tên file, cấu trúc thư mục, chữ ký interface hoặc header — không đọc toàn bộ nội dung triển khai. |
| **`DO NOT READ`** | Không đọc, không quét (`grep`/`find`/`glob`) trong điều kiện làm việc chuẩn (tránh nhiễu ngữ cảnh, lãng phí token hoặc khu vực cách ly giữa các tầng AI). |

**Quy tắc cân bằng chất lượng & token của 3.3:**
- **Tái sử dụng tóm tắt hợp lệ:** Nếu đã có bản tóm tắt có nhãn `[VERIFIED]` và file gốc chưa thay đổi từ sau mốc kiểm chứng, ưu tiên dùng tóm tắt thay vì đọc lại toàn bộ.
- **Kiểm chứng lại khi nghi ngờ:** Bắt buộc đọc lại mã nguồn gốc ngay khi tài liệu đã cũ (`OUTDATED`), có commit mới, xuất hiện triệu chứng mâu thuẫn, hoặc thiếu bằng chứng trực tiếp.
- **Nguyên tắc an toàn kỹ thuật:** **KHÔNG BAO GIỜ** bỏ qua một dependency trọng yếu hoặc hợp đồng dữ liệu liên quan chỉ vì muốn tiết kiệm token.

---

### 3.4 Ranh Giới Ghi (`Write Boundary` — 4 Cấp)
| Cấp độ | Quyền thao tác |
| :--- | :--- |
| **`OWNED`** | Agent được phép tạo/sửa trong phạm vi nhiệm vụ đã duyệt (vẫn phải qua Kiểm tra 7 bước ở mục 3.5). |
| **`SHARED`** | Chỉ được sửa sau khi chạy `check-boundary`, xác nhận không có Agent khác đang giữ lock/dirty tree, và tuân thủ `Approval Requirement`. |
| **`PROTECTED`** | Chỉ đọc mặc định; **BẮT BUỘC xin phê duyệt con người** trước mỗi lần thay đổi (VD: kiến trúc lõi, shared interfaces, database schema, build/deploy config, security rules). |
| **`FORBIDDEN`** | **TUYỆT ĐỐI CẤM SỬA** trong mọi trường hợp thuộc vai trò hiện tại. |

> **Quy tắc vượt phạm vi:** Nếu nhiệm vụ yêu cầu sửa một file nằm ngoài `OWNED` (hoặc chạm vào kiến trúc / shared interface), Agent **PHẢI DỪNG LẠI**, trình bày rõ *vì sao cần sửa*, *tác động tới dependency nào*, và *chờ phê duyệt*.

---

### 3.5 Quy Trình Chống Xung Đột 7 Bước Trước Khi Sửa (`Pre-Edit Check`)
Trước khi chỉnh sửa bất kỳ file nào trong dự án đa Agent, thực hiện **đủ 7 bước theo đúng thứ tự**:

1. **Bước 1 — Kiểm tra Owner:** Tra `PROJECT_WORK_OWNERSHIP.md` xem ai là `Primary Owner` và `Secondary Owner` của file/module mục tiêu.
2. **Bước 2 — Kiểm tra `git status`:** Chạy lệnh chỉ đọc `git status --short` (nếu môi trường có Git; nếu không có Git, ghi nhận `GIT: UNAVAILABLE — tăng mức thận trọng`).
3. **Bước 3 — Kiểm tra `uncommitted changes`:** Xác nhận file mục tiêu (hoặc module liên quan) có thay đổi chưa commit không; nếu có thay đổi không phải do chính mình tạo ra trong phiên hiện tại → **DỪNG NGAY**.
4. **Bước 4 — Kiểm tra Agent khác đang hoạt động:** Tra `AI_TEAM_REGISTRY.md` xem có Agent nào khác đang `ACTIVE` (hoặc `UNKNOWN` trên cùng module/dependency) không.
5. **Bước 5 — Kiểm tra `Dependency`:** Tra xem sửa file này có làm vỡ API, Shared Interface, DB schema, hay module của Agent khác không.
6. **Bước 6 — Kiểm tra `Write Permission`:** Đối chiếu `AI_READ_WRITE_BOUNDARIES.md` (`OWNED` / `SHARED` / `PROTECTED` / `FORBIDDEN`) và `Approval Requirement`.
7. **Bước 7 — Chốt kết quả xung đột (`Conflict Verdict`):**
   - `PASS (CLEAR)`: Thuộc `OWNED` (hoặc `SHARED` đã duyệt), 0 uncommitted conflict, 0 Agent trùng phạm vi → được phép sửa.
   - `HOLD (APPROVAL REQUIRED)`: Thuộc `PROTECTED`, ảnh hưởng shared interface, hoặc có Agent trạng thái `UNKNOWN` trên cùng module → dừng xin xác nhận con người.
   - `BLOCKED (CONFLICT / FORBIDDEN)`: Thuộc `FORBIDDEN`, đang có thay đổi chưa commit của người/Agent khác, hoặc xung đột `Primary Owner` → **CẤM SỬA**.

> **Lệnh cấm tuyệt đối về Git & Ghi đè:**
> - **CẤM** ghi đè thay đổi của người dùng hoặc Agent khác.
> - **CẤM** tự ý chạy `git reset`, `git checkout -- <file>`, `git revert`, `git clean` để "dọn sạch" thay đổi lạ.

---

### 3.6 Chiến Lược Tối Ưu Token Không Giảm Chất Lượng (`Token Optimization`)
Áp dụng đúng chuỗi đọc 7 quy tắc:
1. **Đọc `PROJECT_MAP.md` trước tiên** để xác định chính xác đường dẫn trọng tâm thay vì mò mẫm.
2. **Đọc có mục tiêu theo module** (Targeted Module Read) đúng phạm vi task đang làm.
3. **Cấm quét toàn repo mặc định** (không `grep`/`find` mù toàn bộ thư mục khi chưa thu hẹp phạm vi; luôn loại trừ thư mục `DO NOT READ`, `node_modules`, `build`, `dist`, `vendor`, binary).
4. **Tái sử dụng tài liệu đã kiểm chứng (`VERIFIED`)** còn hợp lệ thay vì đọc lại từ đầu các phân hệ không đổi.
5. **Chỉ mở thêm file dependency thật sự cần** cho điểm sửa hiện tại.
6. **Làm việc qua Interface / Contract** (types, API spec, header) cho các module liên kết thay vì đọc toàn bộ mã thực thi bên trong.
7. **Duy trì `Read Log` (Nhật ký đọc):** Ghi ngắn gọn danh sách file đã đọc + lý do đọc (mẫu nằm trong `AI_READ_WRITE_BOUNDARIES.template.md`) để kiểm soát phạm vi và hỗ trợ bàn giao.

**Giao thức Mở Rộng Phạm Vi Đọc Động (`Dynamic Read-Expansion Protocol`):**
Khi đang làm việc mà phát hiện: (a) một dependency chưa được ghi trong `PROJECT_MAP.md`, (b) dấu hiệu tài liệu bàn giao bị lệch với mã nguồn sống (`DRIFT`), hoặc (c) lỗi xuyên module không thể giải thích trong phạm vi đọc hiện tại:
1. Chỉ mở rộng đọc sang đúng file dependency liên quan trực tiếp (vẫn tôn trọng tuyệt đối vùng `DO NOT READ` trừ khi được Chủ Dự Án cấp ngoại lệ).
2. Ghi lý do mở rộng vào `Read Log`.
3. Đánh dấu mục cần cập nhật lại vào `PROJECT_MAP.md` / `PROJECT_WORK_STATUS.md` sau khi hoàn tất.

---

## 3. Quy Trình Thực Thi 5 Lệnh Con (`Sub-Commands`)

### Lệnh 1: `/ai-team-registry register`
1. Thu thập đủ **12 trường danh tính** từ người dùng hoặc thông tin phiên hiện tại (trường thiếu ghi `UNKNOWN`, không bịa).
2. Kiểm tra `AI_TEAM_REGISTRY.md` để đảm bảo `Agent ID` chưa bị trùng và vai trò không giẫm lên `Primary Owner` đang `ACTIVE`.
3. Cập nhật bảng đăng ký (ghi rõ `Registration State: Registered` và chỉ đánh dấu `Verified Active` khi được xác nhận trong phiên hiện tại).
4. Nhắc rõ người dùng nếu có Agent khác chạy ngoài nền tảng cần tự khai báo bổ sung.

### Lệnh 2: `/ai-team-registry audit`
1. Đọc 3 file: `AI_TEAM_REGISTRY.md`, `PROJECT_WORK_OWNERSHIP.md`, `AI_READ_WRITE_BOUNDARIES.md`.
2. Kiểm tra `git status` / `git log -n 5` (nếu có quyền chạy lệnh chỉ đọc).
3. Rà soát 5 nhóm rủi ro:
   - Agent có `Last verified timestamp` quá cũ nhưng vẫn để `ACTIVE` → đề nghị chuyển sang `UNKNOWN` hoặc `OFFLINE`.
   - Tài nguyên có 2 `Primary Owner` hoặc `Write Permission` chồng lấn.
   - File có thay đổi chưa commit (`uncommitted changes`) nhưng không gắn với Agent `Verified Active` nào.
   - Mâu thuẫn giữa `PROJECT_WORK_OWNERSHIP.md` và `AI_READ_WRITE_BOUNDARIES.md`.
   - Tài nguyên trọng yếu (`API`, `Database`, `Shared interfaces`, `Infrastructure`) bị bỏ trống quyền sở hữu.
4. Xuất Báo cáo Kiểm toán kèm đề xuất khắc phục (không tự ý sửa code hay tự ý phân công lại).

### Lệnh 3: `/ai-team-registry assign`
1. Kiểm tra tài nguyên mục tiêu thuộc nhóm nào trong 7 nhóm tài nguyên.
2. Kiểm tra xem tài nguyên đang thuộc `Primary Owner` nào và Agent đó có đang `ACTIVE` không.
3. Lập **Bảng Đề Xuất Phân Công** (6 thuộc tính sở hữu + cập nhật Read/Write Boundary tương ứng).
4. **DỪNG LẠI chờ Chủ Dự Án phê duyệt** trước khi ghi chính thức vào `PROJECT_WORK_OWNERSHIP.md` và `AI_READ_WRITE_BOUNDARIES.md`.

### Lệnh 4: `/ai-team-registry check-boundary`
1. Nhận `Agent ID` và danh sách file/folder dự kiến **đọc** và dự kiến **sửa**.
2. Kiểm tra danh sách dự kiến đọc theo 4 cấp `Read Boundary` (chặn vùng `DO NOT READ`).
3. Chạy đủ **7 bước Pre-Edit Check** (mục 3.5) cho từng file dự kiến sửa.
4. Trả về bảng kết quả rõ từng bước + phán quyết cuối: `PASS (CLEAR)` | `HOLD (APPROVAL REQUIRED)` | `BLOCKED (CONFLICT / FORBIDDEN)`.

### Lệnh 5: `/ai-team-registry handover`
1. Xác nhận phạm vi công việc Agent vừa thực hiện trong phiên (các file đã đọc — `Read Log`, các file đã sửa, trạng thái test/verify).
2. Cập nhật trong `AI_TEAM_REGISTRY.md`:
   - `Status` → `IDLE` | `COMPLETED` | `BLOCKED` | `OFFLINE` (đúng thực tế).
   - `Last verified timestamp` → thời điểm hiện tại (ISO-8601).
   - `Last handover` → liên kết hoặc mã phiên bản giao.
3. Nếu bàn giao toàn dự án hoặc đổi sang AI mới hoàn toàn, đề xuất kích hoạt tiếp Skill 01 (`/project-context-transfer export`).
