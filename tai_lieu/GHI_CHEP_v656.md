# v6.56 · Hồi 9 Vạn Quỷ Uyên và Hồi 10 Thiên Môn Cấm Vực (2/1/2027)
Dựng: `python3 -I cong_cu/ghep.py <v6.55.html> <ra.html> cong_cu/nguon [thu]` (`thu`: thêm `window.__ev` để chạy thử).

## Mã (`cong_cu/nguon/`, nằm ngay sau khối Hoang Cổ Lâm trong game)
- `khung.js`: phần dùng chung cho map có boss riêng (`mrDung`, `BOSS_RIENG`, `MAP_RIENG`, `mrCanh` giữ người), Ấn Hỗn Độn, Ấn Thao Thiết, Cổ Lực, save. Map sau dùng lại khung này.
- `van_quy.js` (map 13), `hoi9.js` (9.1–9.7), `thien_mon.js` (map 14), `hoi10.js` (10.1–10.7), `vo_danh.js` (bộ Vô Danh). Ảnh: `anh9/10.json`, `tranh9/10.json`.
- Chỗ chỉnh số: `VQ`, `VQB`, `TMON`, `TMB`, `HD_AN`, `TT_AN`, `CO_LUC`, `VO_DANH`, bảng `kho` trong `mrDung`.
- Save thêm hai khóa `vanQuy`, `thienMon`, và `phoBan.manhBo.vodanh`. Mở lại bằng v6.55 thì game vẫn chạy nhưng hai khóa này mất (ấn mới về 0).

## Nội dung
- Hồi 9 mở khi xong `hc_ten_xich`, Hồi 10 khi xong `vq_day_troi`. Độ Khó, Ác Mộng cần ấn của map đó cấp 2, 3.
- Luật Gọi Tên: hồn 6 giây, chạm trong 46 px (đánh xa 76) để gọi, không gọi thì sống lại một lần với 50% máu, không cho thưởng. 20 hồn liền thành Tiếng Gọi.
- Luật Điều Cấm: mỗi 45 giây (10.2: 13 giây), báo 3 giây, hiệu lực 8 giây, phạm mất 15% máu (không giết), tối đa 2 lần; giữ trọn hồi 8%. Quái phạm mất 20% máu.
- Cổ Lực: cần đủ ba ấn, nút cạnh ô chiêu hoặc phím R, +30% công 12 giây, chờ 120 giây.
- Bộ Vô Danh: 60 mảnh một món, mảnh rơi 1/2/3 theo độ khó từ Cùng Kỳ, Quỷ Vương, Vô Thiên sau 10.6.
- Khác thiết kế: bệ Thiên Môn nới rộng chút để thang khớp, bia đặt ở x1830; thang lên bệ 8 của Vạn Quỷ Uyên ở x665 (x700 làm Auto kẹt); tầm gọi hồn 34 lên 46 px.

## Số đo Auto (đủ bộ Chu Tước +12, Lv70, 8 nhân vật)
| Boss | Thường | Khó | Ác Mộng |
|---|---|---|---|
| Thập Điện Quỷ Vương | 47–91 giây | 64–132 | 92–205 |
| Vô Thiên Ma Tôn | 66–102 giây | 68–126 (một lượt 214 trước khi sửa Auto) | 86–167 |
Không nhân vật nào gục.
- Vàng mỗi giờ ở Ác Mộng (trung bình 7 nhân vật, 10 phút mỗi lượt, sai số lớn): Hoang Cổ Lâm 336 nghìn, Vạn Quỷ Uyên 341 nghìn, Thiên Môn 374 nghìn.
- Bộ Vô Danh bậc 3 hạ Vô Thiên nhanh hơn bộ Tần Hoàng khoảng 8% (51 so với 56 giây, 16 lượt mỗi bộ).
- Auto giữ Điền Sinh 7/7 lượt, giữ Lão Quét Mây 4/4 lượt.
- FPS trên máy thử: Hoang Cổ 60, Vạn Quỷ (40 hồn cùng lúc) 55, Thiên Môn 60.
- Save v6.55 xong và chưa xong Hồi 8 đều mở đúng. Auto ở Bình An Thôn, Đào Nguyên, Trác Quận cùng số với v6.55; Hắc Phong, Xích Bích, Hoang Cổ lệch vài phần trăm do ngẫu nhiên.

## Bộ thử (`cong_cu/thu/`, cần `lib.js` ở `v654/cong_cu`, bản `thu` đặt ở `/tmp/w/v656t.html`)
`h9.js nv 9|10` đi hết truyện · `boss.sh`, `farm.sh`, `bo.sh` đo Auto · `q9.js` nhiệm vụ 9.2, 9.5, 10.2, 10.5 bằng Auto · `s9.js` save cũ · `nav.js` Auto leo bệ · `k9.js` ấn và điều cấm · `v9.js`, `ui.js` ảnh · `fps.js`.
