# Simple Life Rituals — Public Partner Guide

Hướng dẫn chính thức và công cụ tạo link tự động giảm giá + UTM tracking 30 ngày cho đội ngũ Partner vận hành các kênh mạng xã hội thị trường Mỹ (Facebook Reels, Instagram, Pinterest, TikTok).

- **Trang hướng dẫn & Tạo Link trực tuyến (GitHub Pages):** [https://cyrus5x89.github.io/simple-life-partner-guide/](https://cyrus5x89.github.io/simple-life-partner-guide/)
- **Storefront chính thức:** [https://simpleliferituals.com](https://simpleliferituals.com)
- **Email hỗ trợ thương hiệu:** `info@simpleliferituals.com`

---

## Tính năng trên trang Partner Guide

1. **Công cụ tạo Link Partner tự động (`index.html` + `app.js`):**
   - Chọn Page đã cấu hình sẵn trong `partners-config.json` hoặc nhập tùy chỉnh `Page Slug` + `Discount Code`.
   - Chọn kênh đăng (`Facebook Page CTA`, `Facebook Pinned Comment`, `Instagram Bio`, `Pinterest Pin`, `TikTok Bio`) và trang đích (`Homepage / Wash-Day Duo`, `Scalp Oil Comb ($29.95)`, `Hair Towel Wrap ($25.00)`).
   - Tự động sinh:
     - Link auto-discount + UTM chuẩn: `https://simpleliferituals.com/discount/<CODE>?redirect=<PATH>&utm_source=<SRC>&utm_medium=team&utm_campaign=<PAGE_SLUG>&utm_content=<PLACEMENT>`
     - Mẫu **Facebook Pinned Comment** (Tiếng Anh US, tuân thủ FTC)
     - Mẫu **Instagram Bio / Pinterest Pin CTA** (Tiếng Anh US)
     - Nút **Copy 1 chạm** + Bảng danh sách toàn bộ Page đã cấu hình.

---

## Sơ Đồ Hướng Dẫn 4 Bước (Visual Playbook)

### Bước 01 — Cấu trúc Link Partner & Cơ chế lưu dấu 30 ngày
![Cấu trúc Link Partner và Tracking 30 ngày trên Shopify](./assets/guides/01-link-anatomy-tracking.svg)

### Bước 02 — Facebook Page CTA & Ghim Bình Luận #1 trên Reels
![Hướng dẫn gắn nút Learn More và ghim bình luận số 1 trên Facebook Reels](./assets/guides/02-facebook-page-reels.svg)

### Bước 03 — Instagram Bio Link & Pinterest Pin Destination URL
![Hướng dẫn gắn Instagram Bio Link và Pinterest Pin 2:3 Destination URL](./assets/guides/03-instagram-pinterest.svg)

### Bước 04 — Xóa Metadata tại AIremover.pro & 5 Lệnh Cấm FTC/Meta
![Quy trình xóa metadata tại airemover.pro và 5 lệnh cấm FTC/Meta](./assets/guides/04-airemover-ftc-checklist.svg)

---

## 5 Lệnh Cấm Bắt Buộc Trước Khi Đăng

1. **Không tuyên bố y tế / mọc tóc:** Cấm dùng *hair growth, regrowth, regrow hair, minoxidil, cure hair loss*.
2. **Lược tra dầu giao rỗng (`ships empty`):** Precision Scalp Oil Applicator Comb ($29.95) không kèm tinh dầu bên trong.
3. **Đúng chất liệu khăn quấn tóc:** Hair Towel Wrap ($25.00) làm từ **100g plush coral fleece** — không gọi là *microfiber*.
4. **Không review giả / before-after phóng đại.**
5. **Không dính watermark app:** Xuất file sạch và chạy qua [https://airemover.pro/](https://airemover.pro/) để xóa metadata trước khi upload.

---

## Hướng Dẫn Cập Nhật Nhanh Cho Admin (`partners-config.json`)

Toàn bộ danh sách Page và mã giảm giá nằm gọn trong file [`partners-config.json`](./partners-config.json). Để đổi từ mã mẫu `TEAM15` sang mã thật hoặc thêm Page mới:

1. Mở `partners-config.json`.
2. Đổi `"discountCode"` sang mã giảm giá đã tạo trên Shopify và đổi `"status": "active"`.
3. Cập nhật tên Page công khai và `slug` (`utm_campaign`) trong mảng `pages`.
4. Commit và push — GitHub Pages sẽ tự động cập nhật giao diện trong khoảng 30 giây.

> **Lưu ý công khai (Public Repo):** Chỉ lưu tên Page công khai, đường dẫn sản phẩm công khai và mã giảm giá công khai. Tuyệt đối không đưa email cá nhân, số điện thoại, tên riêng nội bộ hay thông tin nhà cung cấp vào repository này.
