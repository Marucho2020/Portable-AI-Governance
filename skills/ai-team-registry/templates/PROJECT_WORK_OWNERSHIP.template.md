# PROJECT_WORK_OWNERSHIP — Bản Đồ Quyền Sở Hữu Tài Nguyên

> **Metadata Sổ Quản Trị**
> - **Dự án:** `<PROJECT_NAME>`
> - **Cập nhật lần cuối:** `YYYY-MM-DD HH:MM (Timezone)`
> - **Quy tắc bất biến:** **KHÔNG ĐƯỢC** gán 2 AI Agent cùng giữ `Primary Owner` hoặc cùng quyền ghi tự do trên 1 tài nguyên tại cùng thời điểm. Mọi thay đổi phân công đều cần Chủ Dự Án phê duyệt qua `/ai-team-registry assign`.

---

## Ma Trận Quyền Sở Hữu Theo 7 Nhóm Tài Nguyên (6 Thuộc Tính Bắt Buộc)

| Nhóm tài nguyên | Đường dẫn / Định danh tài nguyên | Primary Owner | Secondary Owner | Read Permission | Write Permission | Approval Requirement | Dependency |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **1. Module** | `<VD: auth-module>` | `<AGENT_ID>` | `<AGENT_ID / NONE>` | `ALL` | `<PRIMARY_OWNER>` | `NONE / HUMAN-APPROVAL` | `<VD: user-db, shared-types>` |
| **2. Folder** | `<VD: src/modules/auth/>` | `<AGENT_ID>` | `<AGENT_ID / NONE>` | `ALL` | `<PRIMARY_OWNER>` | `NONE` | `<VD: src/shared/>` |
| **3. File** | `<VD: src/config/routes.ts>` | `<AGENT_ID>` | `<AGENT_ID / NONE>` | `ALL` | `<PRIMARY_OWNER>` | `PRIMARY-OWNER-REVIEW` | `<VD: all frontend routes>` |
| **4. API** | `<VD: /api/v1/orders/*>` | `<AGENT_ID>` | `<AGENT_ID / NONE>` | `ALL` | `<PRIMARY_OWNER>` | `ADR-REQUIRED` | `<VD: mobile-client, web-app>` |
| **5. Database** | `<VD: db/schema.sql, migrations/>` | `HUMAN-ONLY` | `<AGENT_ID>` | `ALL` | `HUMAN-ONLY` | `HUMAN-APPROVAL` | `<VD: all backend services>` |
| **6. Shared interfaces** | `<VD: packages/shared-types/>` | `<AGENT_ID>` | `<AGENT_ID>` | `ALL` | `<PRIMARY_OWNER>` | `ADR-REQUIRED` | `<VD: frontend, backend, mobile>` |
| **7. Infrastructure** | `<VD: Dockerfile, .github/workflows/>` | `HUMAN-ONLY` | `<AGENT_ID>` | `ALL` | `HUMAN-ONLY` | `HUMAN-APPROVAL` | `<VD: build, CI/CD, deploy>` |

---

## Quy Ước Giá Trị `Approval Requirement`
- `NONE`: `Primary Owner` được sửa trực tiếp sau khi vượt qua Kiểm tra 7 bước (`check-boundary`).
- `PRIMARY-OWNER-REVIEW`: Agent khác muốn đề xuất sửa phải có review của `Primary Owner` và duyệt của Chủ Dự Án.
- `HUMAN-APPROVAL`: Bắt buộc Chủ Dự Án duyệt tường minh trước khi sửa.
- `ADR-REQUIRED`: Phải ghi quyết định thay đổi vào `PROJECT_DECISION_LOG.md` và được Chủ Dự Án duyệt trước khi sửa contract/schema.
