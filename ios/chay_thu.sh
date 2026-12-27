#!/bin/bash
# Chạy thử trên iPhone giả lập: game mở được, có bản sao save, mất localStorage vẫn khôi phục được,
# cài bản này đè lên bản game ở commit trước vẫn còn save, cài mới từ đầu cũng chạy.
# Ảnh chụp nằm trong ra/. Sai bước nào thì dừng với lỗi ở bước đó.
set -euo pipefail
cd "$(dirname "$0")/.."
APP=vn.loanthe.tamquoc
BANG=dung/Release-iphonesimulator/LoanThe.app
BANG_DOC=dung/Doc.app
mkdir -p ra
rm -rf dung/Cu.app "$BANG_DOC"
xcodebuild -project ios/LoanThe.xcodeproj -target LoanThe -configuration Release -sdk iphonesimulator \
  SYMROOT="$PWD/dung" OBJROOT="$PWD/dung/tam" ARCHS=arm64 CODE_SIGNING_ALLOWED=NO -quiet build
may=$(xcrun simctl list devices available -j | python3 -c '
import json,sys
d=[x for k,v in json.load(sys.stdin)["devices"].items() if "iOS" in k for x in v if x["name"].startswith("iPhone")]
print((next((x for x in d if "Pro" in x["name"]), d[0]))["udid"])')
xcrun simctl boot "$may" || true
xcrun simctl bootstatus "$may" >/dev/null

mo() { xcrun simctl launch "$may" $APP >/dev/null; }
tat() { xcrun simctl terminate "$may" $APP || true; sleep 2; }
chup() { xcrun simctl io "$may" screenshot --type=jpeg "ra/chay_thu_$1.jpg" >/dev/null; }
save() { echo "$(xcrun simctl get_app_container "$may" $APP data)/Library/Application Support/save.json"; }
cap() { python3 -c '
import json,sys
b=json.load(open(sys.argv[1]));print(json.loads(b["tamquoc_character_v04"])["character"]["level"])' "$(save)" 2>/dev/null; }
cho_cap() { # chờ tới khi bản sao có nhân vật đúng cấp
  for _ in $(seq 45); do [ "$(cap || true)" = "$1" ] && return 0; sleep 2; done
  echo "LỖI: $2 (cấp đọc được: '$(cap || true)')"; chup loi; exit 1
}

# Bản cũ: cùng vỏ app, game lấy ở commit trước (không có thì dùng luôn bản này)
cp -R "$BANG" dung/Cu.app
git show HEAD^:game/index.html > dung/Cu.app/index.html 2>/dev/null || cp game/index.html dung/Cu.app/index.html
echo "Bản cũ: $(grep -oE -m1 '<title>[^<]*' dung/Cu.app/index.html)"
xcrun simctl install "$may" dung/Cu.app
mo; cho_cap 1 "mở game lần đầu không thấy bản sao save"
tat
echo "1. Mở được game, có bản sao save"

# Giả một save cấp 42, đã qua phần mở đầu, mới hơn bản trong máy, xóa sạch dữ liệu web: app phải lấy lại từ bản sao
python3 - "$(save)" <<'P'
import json, sys
b = json.load(open(sys.argv[1])); c = json.loads(b["tamquoc_character_v04"])
c["character"]["level"] = 42; c["moDau"] = 1; b["tamquoc_character_v04"] = json.dumps(c)
json.dump(b, open(sys.argv[1], "w"))
P
rm -rf "$(xcrun simctl get_app_container "$may" $APP data)/Library/WebKit"
dau() { python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["app_ios_dau"])' "$(save)"; }
truoc=$(dau); mo
for _ in $(seq 30); do [ "$(dau)" != "$truoc" ] && break; sleep 2; done
[ "$(dau)" != "$truoc" ] || { echo "LỖI: game không ghi lại bản sao sau khi khôi phục"; chup loi; exit 1; }
cho_cap 42 "mất dữ liệu web thì không khôi phục được save"
tat
echo "2. Mất localStorage vẫn khôi phục được save"

cp -R "$BANG" "$BANG_DOC"
# Cài bản này đè lên bản cũ, lần này khóa màn hình ngang để chụp vùng tai thỏ; bỏ bản sao để chắc localStorage tự còn
/usr/libexec/PlistBuddy -c "Delete :UISupportedInterfaceOrientations" -c "Add :UISupportedInterfaceOrientations array" \
  -c "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationLandscapeRight" "$BANG/Info.plist"
xcrun simctl install "$may" "$BANG"
rm -f "$(save)"
mo; cho_cap 42 "cài đè làm mất save trong localStorage"; sleep 5; chup 1_cai_de_ngang
tat
echo "3. Cài đè lên bản cũ còn save"

xcrun simctl uninstall "$may" $APP
xcrun simctl install "$may" "$BANG_DOC"
mo; cho_cap 1 "cài mới từ đầu không chạy"; sleep 5; chup 2_cai_moi
echo "4. Cài mới từ đầu chạy được"
tat

# Trailer: bản thử tự bấm nút TRAILER trên màn tiêu đề (chỉ sửa trong bản giả lập), chụp vài lúc để nhìn bằng mắt
if grep -q 'id="mdXem"' game/index.html; then
  echo '<script>setTimeout(function(){document.getElementById("mdXem").click()},4000)</script>' >> "$BANG_DOC/index.html"
  xcrun simctl install "$may" "$BANG_DOC"
  mo
  for i in 1 2 3 4 5 6 7 8; do sleep 7; chup "3_trailer_$i"; done
  tat
  echo "5. Đã chụp trailer"
fi
xcrun simctl shutdown "$may"
