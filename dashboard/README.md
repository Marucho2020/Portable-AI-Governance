# Personal Skill Dashboard (`dashboard/`)

Thư mục riêng chứa toàn bộ giao diện **Dashboard quản lý & đọc nhanh các Skill** trong repository này, tách biệt hoàn toàn khỏi nội dung open-source (`skills/`, `rules/`, `scripts/`).

## Cấu trúc thư mục

```text
dashboard/
├── README.md                              # Hướng dẫn ngắn (file này)
├── types.ts                               # Kiểu dữ liệu dùng chung cho Dashboard
├── SkillDashboard.tsx                     # Màn hình chính (chuyển đổi giữa Tổng quan & Trình đọc nhanh)
└── components/
    ├── DashboardHeader.tsx                # Thanh tìm kiếm, chuyển EN/VI, chạy kiểm định live
    ├── DashboardSidebar.tsx               # Danh mục gọn gàng theo Skills / Quy tắc / Script / Cộng đồng
    ├── SkillCardsOverview.tsx             # Thẻ quản lý từng Skill (ghim, trạng thái, ghi chú cá nhân, mở nhanh)
    ├── DocumentViewer.tsx                 # Trình đọc nhanh Markdown/Code + Copy lệnh gọi + Mục lục tự động
    └── InstallerAndValidator.tsx          # Bộ tạo lệnh cài nhanh (agents|claude|cursor) & kết quả kiểm định
```

## Tính năng chính
- **Quản lý cá nhân (lưu trên trình duyệt):** Ghim skill hay dùng, gắn trạng thái (`Đang dùng` / `Cần rà soát` / `Tạm dừng`), ghi chú riêng cho từng skill (lưu qua `localStorage`, không làm bẩn git repo).
- **Đọc nhanh:** Tìm kiếm tức thì, mở trực tiếp `SKILL.md`, `README.md`, hoặc từng `template` chỉ với 1 click; có mục lục heading nhảy nhanh và nút copy lệnh gọi Skill.
- **Cài đặt & Tự kiểm định:** Sinh lệnh cài 1 dòng cho `.agents`, `.claude`, `.cursor` và chạy kiểm định trực tiếp `scripts/validate.mjs`.
