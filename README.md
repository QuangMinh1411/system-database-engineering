# Bento Docs Hub — System & Database Roadmap

Website tĩnh tiếng Việt, thiết kế Bento Grid cho lộ trình System & Database Engineering. Không cần npm, backend, tài khoản, API key hay CDN.

## 1. Triển khai lên GitHub Pages

1. Giải nén ZIP. Tạo một repository trên GitHub (ví dụ `system-database-bento`).
2. Mở thư mục đã giải nén, upload **các file và thư mục bên trong** lên nhánh `main`, sao cho `index.html` ở root repo. Giữ nguyên cấu trúc `assets/`. File `.nojekyll` có thể bị ẩn trên macOS: nhấn Command + Shift + . để hiện file ẩn.
3. Vào repository → **Settings → Pages**.
4. Chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
5. Sau khi GitHub hoàn tất deployment, URL thường là:
   `https://<username>.github.io/<repository>/`.

Có thể dùng Git CLI thay cho upload thủ công:

```bash
cd bento-docs-hub
git init
git add .
git commit -m "Publish Bento Docs Hub"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

Repo phải được cấu hình Pages và quyền truy cập tương ứng. Không đưa file JSON chứa ghi chú cá nhân vào repo công khai nếu không muốn chia sẻ nội dung.

## 2. Chạy thử trên máy

Mở `index.html` trực tiếp bằng trình duyệt hiện đại, hoặc dùng máy chủ HTTP cục bộ:

```bash
python3 -m http.server 8080
```

Sau đó mở `http://localhost:8080`.

## 3. Chức năng

- Tổng quan Bento: bài học tiếp theo, % hoàn thành, số tuần hoàn thành, dự án, tiêu chí quý, giờ thực tế và heatmap 420 ngày.
- 5 quý với gate và checklist đánh giá; 14 tháng với delivery checklist và Definition of Done.
- 60 tuần (mở rộng từng tuần); 420 ngày học có bộ lọc và phân trang.
- Chi tiết bài học: mục tiêu, tài liệu, bài tập, code hint, trạng thái, số phút, ngày hoàn thành, ghi chú, chỉnh sửa nội dung riêng và đặt ngày học riêng.
- Lịch tháng, cấu hình ngày bắt đầu, thứ học, ngày nghỉ, nhịp học và dời lịch từ một ngày.
- Danh mục tài liệu và tài liệu theo tuần; tìm kiếm toàn cục có hỗ trợ gõ không dấu, Ctrl/Cmd+K.
- Đổi theme sáng/tối; nhập/xuất JSON; tự lưu Local Storage.

## 4. Cấu trúc mã nguồn

```text
bento-docs-hub/
├── index.html              # HTML shell và dialog
├── .nojekyll               # phục vụ static assets trên GitHub Pages
├── assets/
│   ├── styles.css          # design tokens, Bento Grid, responsive
│   ├── roadmap-data.js     # dữ liệu trích nguyên bản từ HTML mẫu
│   └── app.js              # dữ liệu dẫn xuất, lịch, trạng thái, rendering, events
├── tests/
│   ├── validate_data.py    # kiểm tra cấu trúc dữ liệu học tập
│   ├── validate_app.py     # smoke test logic bằng DOM mô phỏng
│   ├── mock-dom.js
│   └── app-logic.js
└── README.md
```

### Mô hình dữ liệu

- `QUARTERS`: 5 quý, mô tả, gate, assessment.
- `MONTHS`: 14 tháng, Mini Projects, deliverables, refs, DoD.
- `WEEKS_META`: 60 tuần, chủ đề, stack, quý/tháng.
- `WEEKLY_DETAILS`: mục tiêu và bài tập cho 7 ngày/tuần, tài liệu đọc và code hint.
- `READING_CATALOG`: 15 mục danh mục tài liệu chính.
- 420 ngày được dẫn xuất với ID ổn định `W01-D1` đến `W60-D7`.

Giữ nguyên dữ liệu từ `system-database-roadmap-tracker(1).html`. Tài liệu đọc được gắn theo tuần như mẫu, không tự thêm hay thay đổi mục tiêu. Link tham khảo được giữ nguyên, chưa kiểm tra khả năng truy cập từng link.

### Tiến độ và dữ liệu cá nhân

- Ngày hoàn thành khi trạng thái là `done`; % toàn khóa = số ngày hoàn thành / 420.
- Tuần hoàn thành khi đủ bảy ngày `done`; ngày bỏ qua không tính hoàn thành.
- Dự án nghiệm thu khi tất cả deliverable được xác nhận; tiêu chí quý theo từng checkbox.
- Giữ storage key gốc: `sys_db_roadmap_tracker_v1`, và cùng các trường trạng thái backup.
- Chưa có dữ liệu tiến độ từ thiết bị người dùng thì hiển thị 0 và trạng thái Chưa học.
- Nếu chuyển sang URL/origin khác (ví dụ từ file local đến GitHub Pages), Local Storage không tự di chuyển. Xuất JSON từ tracker cũ rồi nhập tại website mới. Không cần backend và không đồng bộ giữa trình duyệt/thiết bị.
- Dữ liệu chỉnh sửa ngày học chỉ lưu local; bản gốc nằm trong `assets/roadmap-data.js`.

### Tùy biến

Đổi màu bằng CSS variables đầu file `styles.css`; chỉnh ngôn ngữ/tên workspace trong `index.html`; bổ sung hoặc biên tập lộ trình trong `roadmap-data.js` (giữ ID nhất quán). Giao diện dùng hash routing (`#weeks`, `#calendar`...) để reload trang con không bị lỗi 404 trên GitHub Pages.

## 5. Kiểm tra

```bash
python3 tests/validate_data.py
python3 tests/validate_app.py  # Node.js hoặc JavaScriptCore (macOS)
```

Smoke test kiểm tra HTML render bằng DOM giả, dữ liệu, thống kê, lịch, tìm kiếm và nhập backup. Không thay thế kiểm thử giao diện tương tác trong trình duyệt. Dùng trình duyệt Chrome, Edge, Safari hoặc Firefox mới. Kiểm tra thủ công: đánh dấu một ngày hoàn thành, đóng/mở lại trang, tick tài liệu và checklist dự án, chỉnh ngày bắt đầu, mở lịch tháng, đổi theme, xuất và nhập JSON. Kiểm tra lại trên màn hình nhỏ.
