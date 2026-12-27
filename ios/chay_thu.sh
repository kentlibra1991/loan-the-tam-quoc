#!/bin/bash
# Chạy thử trên iPhone giả lập: game mở được, có bản sao save, cài đè còn save, mất localStorage vẫn khôi phục được.
# Ảnh chụp nằm trong ra/. Sai bước nào thì dừng với lỗi ở bước đó.
set -euo pipefail
cd "$(dirname "$0")/.."
APP=vn.loanthe.tamquoc
BANG=dung/Release-iphonesimulator/LoanThe.app
mkdir -p ra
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

xcrun simctl install "$may" "$BANG"
mo; cho_cap 1 "mở game lần đầu không thấy bản sao save"; sleep 5; chup 1_lan_dau
tat
echo "1. Mở được game, có bản sao save"

# Giả một save cấp 42 mới hơn bản trong máy, xóa sạch dữ liệu web: app phải lấy lại từ bản sao
python3 - "$(save)" <<'P'
import json, sys
b = json.load(open(sys.argv[1])); c = json.loads(b["tamquoc_character_v04"])
c["character"]["level"] = 42; b["tamquoc_character_v04"] = json.dumps(c)
json.dump(b, open(sys.argv[1], "w"))
P
rm -rf "$(xcrun simctl get_app_container "$may" $APP data)/Library/WebKit"
dau() { python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["app_ios_dau"])' "$(save)"; }
truoc=$(dau); mo
for _ in $(seq 30); do [ "$(dau)" != "$truoc" ] && break; sleep 2; done
[ "$(dau)" != "$truoc" ] || { echo "LỖI: game không ghi lại bản sao sau khi khôi phục"; chup loi; exit 1; }
cho_cap 42 "mất dữ liệu web thì không khôi phục được save"; sleep 5; chup 2_khoi_phuc
tat
echo "2. Mất localStorage vẫn khôi phục được save"

# Cài đè, lần này khóa màn hình ngang để chụp vùng tai thỏ; bỏ bản sao để chắc localStorage tự còn
/usr/libexec/PlistBuddy -c "Delete :UISupportedInterfaceOrientations" -c "Add :UISupportedInterfaceOrientations array" \
  -c "Add :UISupportedInterfaceOrientations:0 string UIInterfaceOrientationLandscapeRight" "$BANG/Info.plist"
xcrun simctl install "$may" "$BANG"
rm -f "$(save)"
mo; cho_cap 42 "cài đè làm mất save trong localStorage"; sleep 5; chup 3_cai_de_ngang
tat
xcrun simctl shutdown "$may"
echo "3. Cài đè còn save"
