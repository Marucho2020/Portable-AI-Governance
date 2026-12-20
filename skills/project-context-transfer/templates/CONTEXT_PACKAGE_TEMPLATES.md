# CONTEXT_PACKAGE_TEMPLATES — Mẫu 9 File Tài Liệu Bàn Giao (`EXPORT MODE`)

> **Hướng dẫn sử dụng:** Khi chạy `/project-context-transfer export`, chỉ tạo các file thực sự áp dụng cho dự án. File nào không áp dụng phải được ghi rõ `SKIPPED (N/A) — <lý do>` trong bảng Manifest của `NEW_AI_BOOTSTRAP.md`.
> **Bắt buộc ở đầu mọi file:** Khối Metadata gồm `Updated`, `Source Scope`, `Secrets Redacted: YES`, và sử dụng đúng 5 nhãn bằng chứng: `[VERIFIED]`, `[USER-DECIDED]`, `[INFERRED]`, `[UNKNOWN]`, `[OUTDATED]`.

---

## Header Metadata Chuẩn (Đặt đầu mỗi file)

```markdown
> **Metadata Bàn Giao**
> - **Ngày cập nhật:** YYYY-MM-DD HH:MM (Timezone)
> - **Agent xuất:** <AGENT_ID / Model / Tool>
> - **Phạm vi nguồn đã kiểm tra:** <Danh sách nguồn thực sự đọc được>
> - **Nguồn KHÔNG truy cập được:** <Danh sách nguồn bị giới hạn hoặc "Không">
> - **Secrets Redacted:** YES (Đã rà soát, 0 credentials/keys/tokens/PII)
```

---

## 1. `NEW_AI_BOOTSTRAP.md` *(Bắt buộc — File Đọc Đầu Tiên)*

```markdown
# NEW_AI_BOOTSTRAP — Cẩm Nang Khởi Động Nhanh Cho AI Mới

[Chèn Header Metadata Chuẩn]

## 1. Tóm Tắt Dự Án Trong 60 Giây
- **Tên dự án:** ...
- **Mục tiêu cốt lõi:** ... `[USER-DECIDED]`
- **Trạng thái hiện tại:** ... `[VERIFIED]`
- **Ưu tiên số 1 ngay lúc này:** ... `[USER-DECIDED]`

## 2. Manifest Gói Bàn Giao (Thứ Tự Đọc Khuyến Nghị)
| # | File | Trạng thái | Mục đích |
| :-: | :--- | :---: | :--- |
| 1 | `NEW_AI_BOOTSTRAP.md` | INCLUDED | Đọc đầu tiên (file này) |
| 2 | `PROJECT_MAP.md` | INCLUDED / SKIPPED (N/A) | Bản đồ mã nguồn tiết kiệm token |
| 3 | `AI_WORKING_RULES.md` | INCLUDED | Ranh giới cấm đụng & quy ước bắt buộc |
| 4 | `PROJECT_CONTEXT.md` | INCLUDED | Bối cảnh, mục tiêu, phạm vi, bảng nguồn |
| 5 | `PROJECT_WORK_STATUS.md` | INCLUDED | Tiến độ từng module & bước tiếp theo |
| 6 | `PROJECT_DECISION_LOG.md` | INCLUDED / SKIPPED (N/A) | Quyết định kiến trúc không được phá vỡ |
| 7 | `PROJECT_KNOWN_ISSUES.md` | INCLUDED / SKIPPED (N/A) | Lỗi, rủi ro & hướng đã thử thất bại |
| 8 | `PROJECT_ARCHITECTURE.md` | INCLUDED / SKIPPED (N/A) | Kiến trúc, tech stack, build/run |
| 9 | `AI_TEAM_REGISTRY.md` | INCLUDED / SKIPPED (N/A) | Danh sách đội ngũ AI & quyền sở hữu |

## 3. Lệnh Bắt Buộc Trước Khi Làm Bất Kỳ Việc Gì
1. Chạy `IMPORT MODE` theo `project-context-transfer/SKILL.md`.
2. **TUYỆT ĐỐI KHÔNG** sửa bất kỳ file source code nào trước khi xuất Báo cáo Tiếp Nhận và được con người xác nhận.
3. Nếu dự án có nhiều AI, chạy `/ai-team-registry check-boundary` trước khi sửa file đầu tiên.
```

---

## 2. `PROJECT_MAP.md` *(Bắt buộc nếu repo >= 5 file — Chống Quét Toàn Repo)*

```markdown
# PROJECT_MAP — Bản Đồ Điều Hướng Mã Nguồn (Token-Optimized)

[Chèn Header Metadata Chuẩn]

## 1. Cấu Trúc Thư Mục Cấp 1–2
- `path/a/` — Vai trò, ngôn ngữ, trạng thái tồn tại (`[VERIFIED]` / `MISSING`)
- `path/b/` — ...

## 2. Bảng Điểm Neo Theo Bài Toán (Task-to-File Index)
| Khi cần làm việc về... | Đọc trước (MUST READ) | Tham khảo nếu cần (SHOULD READ) | Không đọc (DO NOT READ) |
| :--- | :--- | :--- | :--- |
| Auth / Login | `src/auth/index.ts` | `docs/auth-adr.md` | `vendor/`, `dist/` |

## 3. Khu Vực Cấm Quét / Bỏ Qua Mặc Định (Exclusion List)
- `node_modules/`, `dist/`, `build/`, `.git/`, binary assets, và các thư mục bị đánh dấu `DO NOT READ`.
```

---

## 3. `PROJECT_CONTEXT.md` *(Bắt buộc)*

```markdown
# PROJECT_CONTEXT — Bối Cảnh, Mục Tiêu & Kiểm Kê Nguồn

[Chèn Header Metadata Chuẩn]

## 1. Kiểm Kê Nguồn Truy Cập (Evidence Inventory)
### Đã kiểm tra trực tiếp (`VERIFIED`)
- ...
### KHÔNG truy cập được (`NOT ACCESSIBLE`)
- ...

## 2. Bài Toán & Bối Cảnh Người Dùng
- Người dùng muốn đạt điều gì: ... `[USER-DECIDED]`
- Ngữ cảnh sử dụng / Đối tượng người dùng cuối: ...
- Ràng buộc giao tiếp & làm việc của Chủ Dự Án: ...

## 3. Yêu Cầu Nghiệp Vụ & Phạm Vi
- **In-Scope:** ...
- **Out-of-Scope / Tạm hoãn:** ...
- **Tiêu chí hoàn thành (DoD):** ...
```

---

## 4. `PROJECT_ARCHITECTURE.md` *(Bắt buộc nếu có mã nguồn)*

```markdown
# PROJECT_ARCHITECTURE — Kiến Trúc, Công Nghệ & Môi Trường

[Chèn Header Metadata Chuẩn]

## 1. Tổng Quan Kiến Trúc & Tech Stack
- Frontend / Client: ...
- Backend / Services: ...
- Database / Storage: ...
- Build / Deploy / CI: ...

## 2. Luồng Dữ Liệu & Giao Tiếp Chính
- ...

## 3. Môi Trường Chạy & Biến Môi Trường (CHỈ TÊN BIẾN — KHÔNG GHI GIÁ TRỊ THẬT)
| Tên biến | Bắt buộc? | Mô tả mục đích |
| :--- | :---: | :--- |
| `DATABASE_URL` | Có | Chuỗi kết nối DB (chỉ cấu hình tại server env) |

## 4. Lệnh Build, Lint & Test Đã Kiểm Chứng
- Build: `...` `[VERIFIED / UNKNOWN]`
- Test: `...` `[VERIFIED / UNKNOWN]`
```

---

## 5. `PROJECT_DECISION_LOG.md` *(Bắt buộc khi có quyết định quan trọng)*

```markdown
# PROJECT_DECISION_LOG — Nhật Ký Quyết Định Kiến Trúc & Sản Phẩm (ADR)

[Chèn Header Metadata Chuẩn]

| ID | Ngày | Quyết định | Lý do chọn | Phương án đã loại | Hệ quả / Bất biến không được phá vỡ | Trạng thái |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| ADR-001 | YYYY-MM-DD | ... | ... | ... | ... | `[USER-DECIDED]` |
```

---

## 6. `PROJECT_WORK_STATUS.md` *(Bắt buộc)*

```markdown
# PROJECT_WORK_STATUS — Tiến Độ Phân Hệ & Kế Hoạch Tiếp Theo

[Chèn Header Metadata Chuẩn]

## 1. Trạng Thái Theo Module
| Module / Phân hệ | Trạng thái | Tóm tắt thực tế | Bằng chứng / Ghi chú |
| :--- | :---: | :--- | :--- |
| ... | `DONE` / `IN PROGRESS` / `BLOCKED` / `PENDING` / `DEFERRED` | ... | `[VERIFIED]` |

## 2. Công Việc Ưu Tiên Kế Tiếp (Next Actions)
1. **[P0]** ... — Điều kiện bắt đầu / Người duyệt.
2. **[P1]** ...

## 3. Điểm Chặn & Câu Hỏi Cần Con Người Chốt
- [ ] ...
```

---

## 7. `PROJECT_KNOWN_ISSUES.md` *(Bỏ qua kèm `N/A` nếu chưa có lỗi/rủi ro)*

```markdown
# PROJECT_KNOWN_ISSUES — Lỗi Đã Biết, Rủi Ro & Bài Học Thất Bại

[Chèn Header Metadata Chuẩn]

## 1. Lỗi Đang Mở (Open Bugs)
### [BUG-001] <Tên lỗi>
- **Mức độ:** Critical / High / Medium / Low
- **Triệu chứng:** ... `[VERIFIED / USER-REPORTED]`
- **Nguyên nhân gốc (hoặc giả thuyết):** ... `[VERIFIED / INFERRED]`
- **Hướng đã thử & Kết quả (Ghi rõ `FAILED` để không lặp lại):**
  - Thử 1: ... → `FAILED` vì ...
- **Bước điều tra / sửa đề xuất:** ...

## 2. Rủi Ro & Nợ Kỹ Thuật (Risks & Tech Debt)
| ID | Rủi ro | Tác động | Cách phòng ngừa |
| :--- | :--- | :---: | :--- |
| RISK-01 | ... | Cao | ... |
```

---

## 8. `AI_WORKING_RULES.md` *(Bắt buộc)*

```markdown
# AI_WORKING_RULES — Quy Tắc Làm Việc & Ranh Giới Dự Án

[Chèn Header Metadata Chuẩn]

## 1. Các Nguyên Tắc Không Được Vi Phạm
- Tham chiếu Hiến pháp chung: `AI_PROJECT_GOVERNANCE.md`.
- Nguyên tắc đặc thù dự án (encoding, shell, parity, branch, v.v.): ...

## 2. Vùng Cấm Sửa / Cấm Đọc (Protected & Forbidden Zones)
- **FORBIDDEN (Cấm sửa):** ...
- **DO NOT READ (Cấm quét để tránh nhiễu):** ...
- **PROTECTED (Phải xin duyệt trước khi sửa):** ...

## 3. Quy Ước Đầu Ra & Xác Nhận
- Ngôn ngữ báo cáo: ...
- Khi nào bắt buộc dừng hỏi con người: ...
```

---

## 9. `AI_TEAM_REGISTRY.md` *(Bỏ qua kèm `N/A` nếu Single-AI không dùng phân quyền đa Agent)*

- Sử dụng đúng mẫu chuẩn tại [`../../ai-team-registry/templates/AI_TEAM_REGISTRY.template.md`](../../ai-team-registry/templates/AI_TEAM_REGISTRY.template.md) (đủ 12 trường danh tính, trạng thái hợp lệ và bảng phân biệt `Registered` vs `Verified Active`).
