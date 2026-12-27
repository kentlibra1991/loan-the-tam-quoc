#!/bin/bash
# Dựng file IPA chưa ký từ game/index.html. Cần máy Mac có Xcode 16 trở lên.
#   ios/dung_ipa.sh        -> ra/tam_quoc_loan_the_v<số bản>.ipa
# Số bản lấy từ <title> của game.
set -euo pipefail
cd "$(dirname "$0")/.."
[[ $(grep -oE -m1 '<title>[^<]*v[0-9]+\.[0-9]+(\.[0-9]+)?</title>' game/index.html) =~ v([0-9]+)\.([0-9]+)(\.([0-9]+))?\< ]] \
  || { echo "Không thấy số bản trong <title>"; exit 1; }
a=${BASH_REMATCH[1]} b=${BASH_REMATCH[2]} c=${BASH_REMATCH[4]:-0}
ten="$a.$b${BASH_REMATCH[3]:-}"
ma=$((10#$a * 10000 + 10#$b * 100 + 10#$c * 10)) # 6.05 -> 60500; phải luôn tăng, giống bản Android
rm -rf ra dung; mkdir -p ra dung/ipa/Payload
xcodebuild -project ios/LoanThe.xcodeproj -target LoanThe -configuration Release -sdk iphoneos \
  SYMROOT="$PWD/dung" OBJROOT="$PWD/dung/tam" ARCHS=arm64 MARKETING_VERSION="$ten" CURRENT_PROJECT_VERSION="$ma" \
  CODE_SIGNING_ALLOWED=NO -quiet build
cp -R dung/Release-iphoneos/LoanThe.app dung/ipa/Payload/
(cd dung/ipa && zip -qry "../../ra/tam_quoc_loan_the_v$ten.ipa" Payload)
ls -l ra
