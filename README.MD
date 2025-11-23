# Reliable Cookie Import/Export

Mô tả ngắn
- Tiện ích mở rộng Chrome cho phép xuất (export) và nhập (import) cookie của trang hiện tại nhanh chóng.
- Giao diện popup dùng textarea để hiển thị/chỉnh sửa cookie JSON rồi import lại vào trang.

Các tệp chính
- [popup.html](popup.html) — UI popup.
- [popup.js](popup.js) — xử lý UI: các biến `box`, `exportBtn`, `importBtn` và hàm `getCurrentURL`.
- [background.js](background.js) — logic import/export cookie; lắng nghe message qua `chrome.runtime.onMessage.addListener` và xử lý hai action `"exportCookies"` và `"importCookies"`.
- [manifest.json](manifest.json) — quyền và cấu hình extension.

Tính năng
- Export cookie của tab hiện tại dưới dạng JSON và tự động copy vào clipboard (nút do `exportBtn` kích hoạt).
- Import cookie từ JSON trong textarea vào trang hiện tại (nút do `importBtn` kích hoạt).
- Việc trao đổi giữa popup và background dùng messages với action `"exportCookies"`/`"importCookies"` (xem [background.js](background.js)).

Hướng dẫn triển khai (Load unpacked)
1. Mở Chrome -> Extensions -> bật "Developer mode".
2. Click "Load unpacked" và chọn thư mục dự án (chứa [manifest.json](manifest.json)).
3. Mở extension (popup) để sử dụng.

Sử dụng cơ bản
- Mở trang cần thao tác cookies, click extension icon.
- Click "Export & Copy" để lấy JSON cookie (sẽ được copy vào clipboard).
- Dán/Chỉnh sửa JSON trong textarea rồi click "Import" để ghi cookie trở lại trang.

Các sử dụng (Use cases) — BỔ SUNG
1. Di chuyển phiên đăng nhập giữa các profile hoặc máy:
   - Export cookies từ trang đã đăng nhập.
   - Import vào profile khác (mở trang cùng domain rồi import).
   - Hạn chế: một số cookie httpOnly/secure/sameSite có thể không thiết lập qua extension.

2. Đồng bộ cookie cho test automation:
   - Lưu bộ cookie chuẩn của test environment.
   - Trên máy CI hoặc dev, mở trang test, import cookie để nhanh chóng có trạng thái đăng nhập.

3. Khôi phục session khi phát triển:
   - Trước khi reset profile hoặc xóa dữ liệu, export cookie.
   - Sau khi khôi phục profile, import để tiếp tục công việc.

4. Chia sẻ cookie cho debugging:
   - Developer A export cookie và gửi JSON (an toàn trong mạng nội bộ).
   - Developer B import để tái hiện bug liên quan tới session/permission.

5. Kiểm tra cấu hình cookie:
   - Xuất cookie và kiểm tra trường `sameSite`, `secure`, `httpOnly`, `expirationDate`, `domain`, `path`.
   - Sửa nhanh để thử ảnh hưởng của các thuộc tính rồi import lại.

Ví dụ JSON cookie (định dạng mẫu)
{
  "name": "sessionid",
  "value": "abc123",
  "domain": ".example.com",
  "path": "/",
  "secure": false,
  "httpOnly": false,
  "sameSite": "Lax",
  "expirationDate": 1735689600
}

Lưu ý và giới hạn
- Extension cần quyền `cookies` và `host_permissions` (xem [manifest.json](manifest.json)).
- Nếu domain/path không khớp với URL hiện tại, cookie có thể không được thiết lập.
- Trình duyệt có thể ngăn đặt cookie httpOnly hoặc một số cookie secure/sameSite tùy chính sách.
- Không dùng để chia sẻ cookie chứa thông tin nhạy cảm qua kênh không an toàn.

Mẹo nhanh
- Nếu import không thành công: mở DevTools → Application → Cookies để kiểm tra cookie đã được tạo hay chưa.
- Đảm bảo domain trùng với trang đang mở trước khi import.
- Để import cookies cho subdomain, thay đổi trường `domain` phù hợp (ví dụ `.example.com` để áp dụng cho mọi subdomain).

Ghi chú kỹ thuật
- Interactions popup ↔ background dùng `chrome.runtime.sendMessage` và `sendResponse`. Để gửi phản hồi bất đồng bộ, listener trả về `true` để giữ channel mở.
- Xem mã nguồn ở: [popup.js](popup.js) và [background.js](background.js) để biết chi tiết trường JSON cookie được xuất/nhập.

License
- Tự do sử dụng và chỉnh sửa cho mục đích cá nhân hoặc nội bộ.