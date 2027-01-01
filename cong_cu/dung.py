#!/usr/bin/env python3
"""Ghép mã trong nguon/ thành một file game HTML chạy độc lập.

  python3 cong_cu/dung.py         -> ra/game.html
  python3 cong_cu/dung.py --thu   -> ra/game_thu.html (thêm window.__ev để chạy thử tự động)

Trong nguon/, dấu @@đường/dẫn@@ nghĩa là "chèn file này vào đây".
Mã (js, css, json) chèn nguyên văn; ảnh và phông chèn thành data URI base64.
"""
import base64
import re
import shutil
import subprocess
import sys
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
NGUON = GOC / "nguon"
KIEU = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2"}
MA = {".js", ".css", ".json", ".html"}
DAU = re.compile(r"@@([\w./-]+)@@")
VONG_LAP = "function loop(now){try{var tre="
da_dung = set()


def chen(m):
    f = NGUON / m[1]
    if not f.is_file():
        sys.exit(f"LỖI: thiếu file nguon/{m[1]}")
    da_dung.add(f)
    if f.suffix in KIEU:
        return f"data:{KIEU[f.suffix]};base64,{base64.b64encode(f.read_bytes()).decode()}"
    if f.suffix in MA:
        # Dấu chèn đã có xuống dòng riêng, nên bỏ một dấu xuống dòng ở cuối file
        chu = f.read_text(encoding="utf-8")
        return DAU.sub(chen, chu[:-1] if chu.endswith("\n") else chu)
    sys.exit(f"LỖI: chưa hỗ trợ đuôi {f.suffix}: nguon/{m[1]}")


def kiem_cu_phap():
    """Kiểm từng file js bằng node để lỗi chỉ đúng file và dòng."""
    if not shutil.which("node"):
        print("CẢNH BÁO: không có node, bỏ qua kiểm cú pháp")
        return
    hong = 0
    for f in sorted((NGUON / "js").glob("*.js")):
        k = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
        if k.returncode:
            hong += 1
            print("\n".join(k.stderr[:600].splitlines()[:6]))
    if hong:
        sys.exit(f"LỖI: {hong} file js sai cú pháp")


def main():
    thu = "--thu" in sys.argv[1:]
    kiem_cu_phap()
    khung = NGUON / "khung.html"
    da_dung.add(khung)
    html = DAU.sub(chen, khung.read_text(encoding="utf-8"))
    for f in sorted(p for p in NGUON.rglob("*") if p.is_file() and p not in da_dung):
        print(f"CẢNH BÁO: chưa dùng tới {f.relative_to(GOC)}")
    if thu:
        if html.count(VONG_LAP) != 1:
            sys.exit("LỖI: không thấy vòng lặp chính để gắn window.__ev")
        html = html.replace(VONG_LAP, "window.__ev=function(s){return eval(s)};\n" + VONG_LAP)
    ra = GOC / "ra" / ("game_thu.html" if thu else "game.html")
    ra.parent.mkdir(exist_ok=True)
    ra.write_text(html, encoding="utf-8", newline="\n")
    print(f"Đã dựng {ra.relative_to(GOC)} ({ra.stat().st_size / 1e6:.1f} MB)")


main()
