# Reliable Cookie Import/Export

Mô tả ngắn
- Tiện ích mở rộng Chrome cho phép xuất (export) và nhập (import) cookie của trang hiện tại nhanh chóng.
- Giao diện popup dùng textarea để hiển thị/chỉnh sửa cookie JSON rồi import lại vào trang.

Các tệp chính
- [popup.html](popup.html) — UI popup.
- [popup.js](popup.js) — xử lý UI: các biến [`box`](popup.js), [`exportBtn`](popup.js), [`importBtn`](popup.js) và hàm [`getCurrentURL`](popup.js).
- [background.js](background.js) — logic import/export cookie; lắng nghe message qua [`chrome.runtime.onMessage.addListener`](background.js) và xử lý hai action `"exportCookies"` và `"importCookies"`.
- [manifest.json](manifest.json) — quyền và cấu hình extension.

Tính năng
- Export cookie của tab hiện tại dưới dạng JSON và tự động copy vào clipboard (nút do [`exportBtn`](popup.js) kích hoạt).
- Import cookie từ JSON trong textarea vào trang hiện tại (nút do [`importBtn`](popup.js) kích hoạt).
- Việc trao đổi giữa popup và background dùng messages với action `"exportCookies"`/`"importCookies"` (xem [background.js](background.js)).

Hướng dẫn triển khai (Load unpacked)
1. Mở Chrome -> Extensions -> bật "Developer mode".
2. Click "Load unpacked" và chọn thư mục dự án (chứa [manifest.json](manifest.json)).
3. Mở extension (popup) để sử dụng.

Sử dụng
- Mở trang cần thao tác cookies, click extension icon.
- Click "Export & Copy" để lấy JSON cookie (sẽ được copy vào clipboard). (Xem [`exportCookies` xử lý trong background.js](background.js))
- Dán/Chỉnh sửa JSON trong textarea rồi click "Import" để ghi cookie trở lại trang. (Xem [`importCookies` xử lý trong background.js](background.js))

Lưu ý và giới hạn
- Extension cần quyền `cookies` và `host_permissions` (xem [manifest.json](manifest.json)).
- Một số cookie có thuộc tính domain/path/secure/sameSite/expirationDate; khi import nếu domain/path không khớp với URL hiện tại thì cookie có thể không được thiết lập.
- Trình duyệt có thể giới hạn việc đặt một số cookie (ví dụ httpOnly/secure hoặc sameSite) tùy chính sách.

Ghi chú kỹ thuật
- Các interactions popup ↔ background dùng `chrome.runtime.sendMessage` và `sendResponse`. Để gửi phản hồi bất đồng bộ, [background.js](background.js) trả về `true` trong listener để giữ channel mở.
- Xem mã nguồn ở: [popup.js](popup.js) và [background.js](background.js) để biết chi tiết trường JSON cookie được xuất/nhập.

License
- Tự do sử dụng và chỉnh sửa cho mục đích cá nhân hoặc nội bộ.