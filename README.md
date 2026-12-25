# 車牌掃描 PWA cho iPhone

Bản web app cài lên Màn hình chính iPhone, dùng chung Google Sheets với APK Android.
Chưa xuất bản — cần đặt toàn bộ thư mục này lên một địa chỉ **HTTPS** thì iPhone
mới mở camera trực tiếp và cài như app được.

## Cách đặt lên HTTPS host

Giữ nguyên cấu trúc thư mục khi tải lên (index.html, manifest.webmanifest, sw.js,
các icon và thư mục tesseract/ phải nằm cùng cấp). Các lựa chọn:

- **GitHub Pages**: tạo repository, tải các file lên, bật Pages. Miễn phí, ổn định.
  Lưu ý: repository public thì ai biết link cũng mở được; repository private cần
  gói trả phí mới bật Pages được.
- **Netlify Drop**: kéo thả thư mục lên app.netlify.com/drop là có link HTTPS ngay.
  Miễn phí; link công khai, ai có link cũng mở được.
- **Server HTTPS của công ty**: an toàn nhất, chỉ mạng nội bộ/VPN truy cập được,
  nhưng cần IT cấp địa chỉ và chứng chỉ HTTPS hợp lệ.

## Cài lên iPhone

1. Mở link HTTPS bằng **Safari** (không dùng trình duyệt trong Facebook/LINE).
2. Bấm nút **Chia sẻ** → **Thêm vào Màn hình chính** → Thêm.
3. Mở icon **車牌掃描** trên Màn hình chính.
4. **Lần đầu mở phải có mạng**: chờ hiện **● 已連接 Google Sheets** để app tải
   danh sách chủ xe mới nhất và lưu vào máy. Lần đầu cũng tải bộ nhận diện
   (khoảng 8 MB) về máy.

## Dùng offline

- Sau lần đầu có mạng, tắt mạng vẫn mở app, quét camera, chụp ảnh, tải ảnh từ
  thư viện và tra cứu theo danh sách đã lưu được. App hiện trạng thái offline
  kèm giờ đồng bộ lần cuối.
- Xe quét lúc offline (kể cả sửa ghi chú, xóa mục chưa đăng ký) vào hàng chờ
  **待同步** lưu trong máy; tắt app mở lại không mất.
- Có mạng lại, app tự gửi hàng chờ lên Google Sheets theo thứ tự và gỡ nhãn
  待同步. Nếu chưa tự gửi, bấm **重新整理共用清單** trong mục 未登記.

## Test offline

1. Mở app có mạng, chờ ● 已連接 Google Sheets.
2. Bật chế độ máy bay, tắt hẳn app rồi mở lại từ Màn hình chính.
3. Quét một xe đã đăng ký: phải hiện đúng chủ xe từ danh sách đã lưu.
4. Quét một biển lạ: phải vào mục 未登記 với nhãn 待同步.
5. Tắt chế độ máy bay, mở lại app: nhãn 待同步 biến mất và Google Sheets
   nhận được bản ghi.

## Cảnh báo riêng tư

Ai có link đều xem được danh sách biển số/chủ xe và ghi dữ liệu lên Google Sheets
chung, giống APK Android. Chỉ chia sẻ link nội bộ cho người tin cậy, không đăng
công khai.

## Giới hạn so với APK Android

- Nhận diện dùng Tesseract.js trên trình duyệt: chậm hơn và kém chính xác hơn
  ML Kit + YOLO của APK Android, nhất là biển mờ, nghiêng hoặc ngược sáng.
  Khi đọc không chắc, dùng nút tải ảnh rõ nét hoặc nhập tay.
- iOS có thể xóa dữ liệu web của app nếu lâu không mở hoặc máy hết dung lượng;
  khi đó cần mở lại có mạng một lần để tải lại danh sách và bộ nhận diện.
