# EnglishEasy 🇬🇧

Ứng dụng web **học tiếng Anh dễ dàng** cho người học từ **A2 đến C1**.
Chạy hoàn toàn trên trình duyệt: không cần cài đặt, không cần tài khoản, miễn phí.

👉 **Dùng ngay:** https://nguyenquoctoanixx-cmd.github.io/phan_mem_English/

## Tính năng

| Phần | Nội dung |
|------|----------|
| 🎯 **Xếp trình độ** | Bài kiểm tra 24 câu (A2 → C1), gợi ý trình độ phù hợp và chi tiết điểm từng bậc. |
| 🃏 **Từ vựng** | 160 từ (40 từ/trình độ) chia theo chủ đề, có phát âm. Ôn theo phương pháp *lặp lại ngắt quãng*: từ đã nhớ quay lại sau 1, 3, 7, 14, 30 ngày. |
| ✅ **Kiểm tra từ** | Trắc nghiệm nghĩa và điền từ vào câu. |
| 📘 **Ngữ pháp** | 22 chủ điểm, giải thích bằng tiếng Việt, câu mẫu, bài tập có lời giải. |
| 📖 **Đọc hiểu** | 12 bài đọc (3 bài/trình độ); chạm vào từ bất kỳ để nghe cách đọc. |
| 🎧 **Nghe** | 32 câu chép chính tả, có chế độ đọc chậm, tô màu từ đúng/sai. |
| 🎤 **Nói** | 24 mẫu câu giao tiếp; đọc lại và được chấm độ chính xác (Chrome/Edge). |
| 📚 **Thư viện** | Tài liệu IELTS đã sưu tầm (từ vựng, listening, đề thi thật, writing), tìm kiếm và đánh dấu đã học. |
| ⏰ **Nhắc học** | Tải lời nhắc hằng ngày (mặc định 21:00) vào lịch điện thoại, hoặc bật thông báo trình duyệt. |
| 🔥 **Động lực** | Mục tiêu 50 XP/ngày, chuỗi ngày học liên tiếp, từ của ngày. |

Tiến độ được lưu trong `localStorage` của trình duyệt.

## Chạy trên máy

```bash
python3 -m http.server 8000
# rồi mở http://localhost:8000
```

## Bật GitHub Pages

Kho phải ở chế độ **Public** (hoặc dùng gói GitHub Pro). Vào **Settings → Pages**, chọn
*Deploy from a branch*, nhánh `main`, thư mục `/ (root)`, bấm **Save**.

## Thêm nội dung

Mọi bài học nằm trong thư mục [`js/data/`](js/data):

| File | Nội dung |
|------|----------|
| `vocab.js` | Từ vựng: mỗi dòng `[từ, phiên âm, từ loại, nghĩa, câu ví dụ, chủ đề]` |
| `grammar.js` | Chủ điểm ngữ pháp và câu hỏi (`answer` là vị trí đáp án đúng, bắt đầu từ 0) |
| `reading.js` | Bài đọc và câu hỏi |
| `practice.js` | Câu nghe, mẫu câu nói, bài kiểm tra xếp trình độ |
| `library.js` | Thư viện tài liệu |

### Cập nhật thư viện từ file Excel

File Excel gồm cột A là tên tài liệu, cột B là link:

```bash
pip install openpyxl
python3 tools/import_library.py Tai_lieu_hoc_ielts.xlsx
```

## Cấu trúc

```
index.html              Giao diện chính
css/style.css           Giao diện (font Be Vietnam Pro, hỗ trợ chế độ tối, điện thoại)
js/app.js               Logic ứng dụng
js/data/*.js            Nội dung bài học
tools/import_library.py Nhập thư viện từ Excel
```
