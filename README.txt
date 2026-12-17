WHERE MEMORIES STAY — PERTHSANTA VIETNAM MEMORY JOURNAL
HTML + CSS + JavaScript thuần | Dùng trong VS Code

CHẠY WEBSITE
1. Giải nén file ZIP.
2. Mở VS Code > File > Open Folder > chọn thư mục PerthSanta_Memory_Website.
3. Cài extension Live Server nếu chưa có.
4. Nhấn chuột phải index.html > Open with Live Server.

CẤU TRÚC
- index.html: nội dung và bố cục website.
- style.css: màu sắc, font, hiệu ứng và responsive.
- script.js: các mốc đến Việt Nam, thư viện ảnh, bộ lọc, lightbox, menu và countdown.
- assets/photos/: nơi đặt ảnh của PerthSanta.

THAY ẢNH
1. Chép ảnh vào assets/photos/.
2. Mở script.js, tìm mảng memories.
3. Sửa đường dẫn image, ví dụ:
   image: "assets/photos/vietnam-2025.jpg"
4. Ảnh bìa nằm trong index.html, thay nội dung placeholder bằng thẻ img hoặc cập nhật theo hướng dẫn cũ.
5. Ảnh countdown: thay placeholder trong phần return-photo.

THÊM MỘT LẦN PERTHSANTA ĐẾN VIỆT NAM
Trong script.js, thêm một object vào mảng milestones:
{
  date: "DD.MM.YYYY",
  title: "Tên sự kiện",
  desc: "Mô tả và cảm xúc của bạn.",
  kind: "VIETNAM EVENT"
}
Không cần giới hạn số lần trở về. Thêm ảnh liên quan vào mảng memories để xuất hiện trong Gallery.

ĐẾM NGƯỢC
Ngày đang cài đặt: 09/01/2027 lúc 13:30 (giờ Việt Nam).
Muốn thay đổi, sửa biến returnDate ở đầu script.js.

LƯU Ý
Các ảnh trong memories là tên file mẫu. Bạn cần chép ảnh thật vào assets/photos/ với đúng tên hoặc sửa đường dẫn trong script.js.
Thông tin sự kiện được ghi theo các dấu mốc đã thống nhất trong dự án; hãy kiểm tra lại địa điểm/giờ tổ chức trước khi công khai.


TRANG NHAT KY CHI TIET
- Nhấn vào từng thẻ trong Vietnam Journey để mở trang memory.html riêng.
- Nội dung 3 chương được đặt trong object chapters ở cuối memory.html.
- Mỗi chương có thông tin sự kiện, bài viết dạng nhật ký và thông điệp cuối trang.
- Chương Sweet Encounter là nội dung viết trước sự kiện; hãy cập nhật lại sau ngày 09/01/2027 bằng trải nghiệm thật.
- Có thể thay ảnh bìa từng chương bằng cách sửa khối .memory-cover trong memory.html và thêm đường dẫn ảnh của bạn.
