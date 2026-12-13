"""Chuyển file Excel danh sách tài liệu (cột A: tên, cột B: link) thành js/data/library.js.

Cách dùng:  python3 tools/import_library.py duong_dan/Tai_lieu.xlsx
Cần cài:    pip install openpyxl
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

OUT = Path(__file__).resolve().parent.parent / "js" / "data" / "library.js"

# Nhóm tài liệu theo từ khóa trong tên (thứ tự quan trọng: khớp nhóm đầu tiên)
GROUPS = [
    ("Writing", ["writing", "essay"]),
    ("Đề thi thật & dự đoán", ["actual test", "prediction"]),
    ("Listening", ["listening"]),
    ("Từ vựng", ["vocab", "từ vựng"]),
]


def group_of(title: str) -> str:
    t = title.lower()
    for name, keys in GROUPS:
        if any(k in t for k in keys):
            return name
    return "Khác"


def main(path: str) -> None:
    ws = openpyxl.load_workbook(path).worksheets[0]
    items = []
    for row in ws.iter_rows():
        title = (row[0].value or "").strip() if row[0].value else ""
        if not title:
            continue
        cell = row[1] if len(row) > 1 else None
        url = ""
        if cell is not None:
            url = (cell.hyperlink.target if cell.hyperlink else None) or str(cell.value or "")
        url = url.strip()
        if not re.match(r"^https?://", url):
            url = ""  # bỏ giá trị không phải link
        items.append({"title": re.sub(r"\s+", " ", title), "url": url, "group": group_of(title)})

    OUT.write_text(
        "// Thư viện tài liệu – tạo tự động bởi tools/import_library.py từ file Excel.\n"
        "// Có thể sửa tay: mỗi mục gồm title (tên), url (link), group (nhóm).\n"
        f"const LIBRARY = {json.dumps(items, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"Đã ghi {len(items)} tài liệu vào {OUT}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "Tai_lieu.xlsx")
