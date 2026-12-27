# Loạn Thế Tam Quốc: bản iOS

Mỗi lần thay `game/index.html` bằng bản game mới rồi đẩy lên, GitHub tự dựng IPA chưa ký và đăng vào mục Releases. Số bản lấy từ `<title>` của game.

- `ios/LoanThe/`: vỏ app. Không đổi mã app `vn.loanthe.tamquoc`, đổi là mất save khi cài đè.
- `ios/dung_ipa.sh`: dựng IPA.
- `ios/chay_thu.sh`: chạy thử trên iPhone giả lập, gồm cả cài đè và khôi phục save.
- Không đưa chứng chỉ, mật khẩu hay khóa ký vào kho này.
