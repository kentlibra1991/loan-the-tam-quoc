# Hướng dẫn cho AI lập trình

Game nhập vai hành động 2D "Tam Quốc: Loạn Thế", JavaScript thuần vẽ bằng canvas, chạy trên điện thoại. Không dùng thư viện hay framework. Trả lời và ghi chú bằng tiếng Việt.

## Cấu trúc
- `nguon/khung.html`: khung trang. Dấu `@@đường/dẫn@@` nghĩa là chèn file đó trong `nguon/` vào chỗ này.
- `nguon/js/00…58_*.js`: mã game, ghép theo đúng thứ tự trong `khung.html`.
- `nguon/css/`: giao diện. File sau đè file trước.
- `nguon/anh/`: ảnh và phông. Thư mục đặt theo tên biến dùng nó, ví dụ `anh/VQ_ANH/` cho `VQ_ANH`.
- `nguon/du_lieu/nhat_ky.json`: nhật ký phát triển nhúng trong game.
- `cong_cu/dung.py`: ghép thành một file HTML. `cong_cu/thu_nhanh.js`: chạy thử.
- `tai_lieu/TIEN_DO_DU_AN.md`: tiến độ và việc còn tồn. `tai_lieu/GHI_CHEP_v657.md`: ghi chép bản mới nhất. Đường dẫn `v6xx/`, `*/anh/goc/` trong hai file này nằm ngoài kho.
- `game/index.html`: bản để đóng gói iOS, **không sửa tay**. `ios/`: vỏ app.

## Quy trình
1. Sửa trong `nguon/`.
2. `python3 cong_cu/dung.py` → `ra/game.html`. Lệnh này cũng kiểm cú pháp từng file js.
3. `python3 cong_cu/dung.py --thu && node cong_cu/thu_nhanh.js`. Chạy một trường hợp: `node cong_cu/thu_nhanh.js <nhân vật 1–10> <map>`. Cần Playwright: `npm install --no-save playwright && npx playwright install chromium`.
4. Không commit thư mục `ra/`.

Trong bản `--thu`, `window.__ev("mã")` chạy mã bên trong phạm vi của game, dùng để đọc hoặc đặt trạng thái khi thử.

## Cần biết trước khi sửa mã
- Các file từ `01` đến `58` nằm chung **một** hàm bao `(function(){"use strict";…})()` đặt trong `khung.html`. Chúng không phải module: không dùng `import`/`export`, mọi biến và hàm dùng chung một phạm vi. Trước khi đặt tên mới, tìm xem tên đó đã có chưa.
- File sau thường bọc lại hàm của file trước: `var _cu=ham;ham=function(a){_cu(a);…}`. Khi sửa một hàm, tìm mọi chỗ gán lại nó trong `nguon/js/`.
- Thêm file js: thêm dòng `@@js/ten.js@@` vào `khung.html`, trước `58_vong_lap_chinh.js`.
- Thêm ảnh: đặt vào `nguon/anh/`, trong mã viết `"@@anh/thu_muc/ten.webp@@"`. Ưu tiên webp, nén nhỏ.
- Nhiều dòng rất dài vì chứa tọa độ khung hình. Khi tìm kiếm, cắt bớt đầu ra (`| cut -c1-200`).
- Số map: 0 Đào Nguyên, 1 Trác Quận, 2 Hắc Phong Động, 3 Quan Độ, 10 Xích Bích, 13 Vạn Quỷ Uyên, 14 Thiên Môn, 15 Bình An Thôn, 16 Hoang Cổ Lâm. Các số khác đang đóng.
- Nhân vật: 1 Kiếm Khách, 2 Tiểu Mỹ, 3 Vô Ảnh, 4 Huyền Âm, 5 Túy Long, 6 Dương Yên, 7 Đường Vũ, 8 Bạch Diệm, 9 Ôn Hạc, 10 Hồ Ly. Thêm nhân vật mới: dùng khung chung trong `49b_khung_nv_moi.js`.

## Quy tắc bắt buộc
- Save cũ phải mở được. Không đổi tên khóa `tamquoc_*` trong localStorage; thêm trường mới thì phải có giá trị mặc định khi save cũ thiếu.
- Không tự đóng gói APK hay IPA. Đẩy thay đổi trong `game/`, `ios/` hoặc `.github/workflows/ipa.yml` sẽ làm GitHub tự dựng và đăng IPA, nên chỉ đụng vào khi chủ dự án yêu cầu đóng gói. Khi được yêu cầu: `cp ra/game.html game/index.html`.
- File game phải dưới 100 MB, vì GitHub từ chối file lớn hơn. Bản 6.57 là 98,3 MB, gần chạm giới hạn: thêm ảnh thì phải nén hoặc bỏ bớt ảnh cũ trước.
- Không đưa khóa ký, chứng chỉ hay mật khẩu vào kho.
- Vàng phải cực kỳ khó kiếm. Quái thường rơi đồ 2%, Tinh Anh 5%. Không đổi các số này nếu không được yêu cầu.
- Vũ khí của mọi bộ đồ là kiếm.
- Không mở rộng phạm vi, không xóa mã hay ảnh khi chưa kiểm tra chỗ dùng.
- Lên bản mới: đổi số trong `<title>` của `khung.html`, cập nhật `tai_lieu/TIEN_DO_DU_AN.md`.

## Báo cáo
Ngắn gọn theo mẫu: DONE, CHANGED, TEST, ISSUES, NEXT. Không nói đã xong nếu chưa chạy thử.
