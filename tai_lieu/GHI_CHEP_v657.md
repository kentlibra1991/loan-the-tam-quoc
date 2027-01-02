# v6.57 · Ôn Hạc, Hồ Ly và màn chọn nhân vật dọc (2/1/2027)

## Nội dung
- Nhân vật 9 Ôn Hạc: xích sắt, chỉ số chính STR. Đánh trúng để lại Dấu Xích (tối đa 3), đủ 3 Dấu và mục tiêu đứng lẻ thì Đao Xích Đoạt Mệnh, Cửu U Phán Quan nhân 3. Mở khi xong Hồi 7 của bất kỳ nhân vật nào, giống Bạch Diệm.
- Nhân vật 10 Hồ Ly: nỏ và bẫy, chỉ số chính DEX. Bắn trúng để lại Dấu Ấn rồi kích nổ. Có sẵn từ đầu.
- Mỗi người: 15 kỹ năng (12 chủ động, 3 bị động), 13 vũ khí, 7 danh hiệu, Auto, sáu tranh trailer, trận mở màn, lời riêng cho tuyến chính, một chuỗi phụ bốn nhiệm vụ (Bốn chiếc khóa, Thư trắng).
- Màn chọn nhân vật: một cột dọc ở mọi cỡ màn hình. Hình, tên và mô tả bên trái; nút VÀO GAME (có save), TẠO MỚI, ĐANG CHƠI hoặc KHÓA bên phải.

## Mã
- `49b_khung_nv_moi.js`: `nvHinhDung` (hình cho màn chọn), `nvKhung` (chiêu, hiệu ứng, Dấu, Auto), `nvKhungTruyen` (lời, chuỗi phụ, trailer, cảnh).
- `49c_nv_on_hac.js`, `49d_nv_ho_ly.js`: phần riêng. Chỉnh sức ở bảng `C` (`cong`: hệ số công chung).
- Save dùng khóa có sẵn với đuôi `__o9`, `__o10`; không đổi khóa cũ.
- Ảnh PNG đổi sang WebP không mất nét để lấy chỗ; riêng `castSprites/boss` nén có mất nét (PSNR 35). Bản PNG gốc còn trong lịch sử git trước v6.57.

## Sát thương mỗi giây khi Auto
Lv70, chỉ số chính 300, không mặc đồ, mọi chiêu cấp tối đa, bia đứng yên, 30 giây.

| Nhân vật | 1 mục tiêu | 4 mục tiêu |
|---|---|---|
| Kiếm Khách | 5.000–5.400 | 20.300–22.500 |
| Bạch Diệm | 9.000–9.600 | 17.300–29.400 |
| Ôn Hạc (`cong` .9) | 10.100 | 18.300 |
| Hồ Ly (`cong` 1.25) | 7.300–8.800 | 23.900–24.800 |

Khoảng số là các lượt đo khác nhau, lệch do ngẫu nhiên. Chưa đo lại thời gian hạ boss bằng đồ thật sau khi chỉnh.
