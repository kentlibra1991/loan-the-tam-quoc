# Loạn Thế Tam Quốc

Mã nguồn game nằm trong `nguon/`, tách riêng code và ảnh. Ghép thành file chơi được:

```
python3 cong_cu/dung.py      # ra/game.html, mở bằng trình duyệt
```

Cấu trúc, cách chạy thử và quy tắc cho AI lập trình (Codex, Claude): xem `AGENTS.md`.

## Bản iOS

Mỗi lần thay `game/index.html` bằng bản game mới rồi đẩy lên, GitHub tự dựng IPA chưa ký và đăng vào mục Releases. Số bản lấy từ `<title>` của game.

- `ios/LoanThe/`: vỏ app. Không đổi mã app `vn.loanthe.tamquoc`, đổi là mất save khi cài đè.
- `ios/dung_ipa.sh`: dựng IPA.
- `ios/chay_thu.sh`: chạy thử trên iPhone giả lập, gồm cả cài đè và khôi phục save.
- Không đưa chứng chỉ, mật khẩu hay khóa ký vào kho này.
