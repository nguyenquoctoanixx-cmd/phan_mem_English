# EnglishEasy 🇬🇧

Ứng dụng web **học tiếng Anh dễ dàng** dành cho người học từ trình độ **A2 trở lên** (A2 · B1 · B2).
Chạy hoàn toàn trên trình duyệt: không cần cài đặt, không cần tài khoản, miễn phí.

## Tính năng

| Phần | Nội dung |
|------|----------|
| 🃏 **Từ vựng** | Thẻ ghi nhớ có phát âm, dùng phương pháp *lặp lại ngắt quãng* (Leitner): từ nào chưa nhớ sẽ quay lại sớm, từ đã nhớ sẽ được ôn sau 1, 3, 7, 14, 30 ngày. |
| ✅ **Kiểm tra từ** | Trắc nghiệm nghĩa và điền từ vào câu. |
| 📘 **Ngữ pháp** | Giải thích ngắn bằng tiếng Việt, ví dụ mẫu và bài tập có lời giải. |
| 📖 **Đọc hiểu** | Bài đọc theo trình độ; chạm vào từ bất kỳ để nghe cách đọc. |
| 🎧 **Nghe** | Nghe và chép chính tả (có chế độ đọc chậm), tô màu từ đúng/sai. |
| 🎤 **Nói** | Nghe mẫu câu giao tiếp, đọc lại và được chấm độ chính xác (Chrome/Edge). |
| 🔥 **Động lực** | Điểm XP, chuỗi ngày học liên tiếp, thống kê tiến độ. |

Tiến độ được lưu trong `localStorage` của trình duyệt.

## Chạy trên máy

Mở trực tiếp file `index.html`, hoặc chạy một máy chủ tĩnh:

```bash
python3 -m http.server 8000
# rồi mở http://localhost:8000
```

## Đưa lên GitHub và GitHub Pages

```bash
git remote add origin https://github.com/<tên-của-bạn>/english-easy.git
git push -u origin main
```

Sau đó vào **Settings → Pages → Build and deployment**, chọn *Deploy from a branch*,
nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**. Sau 1–2 phút ứng dụng sẽ có địa chỉ:
`https://<tên-của-bạn>.github.io/english-easy/`

## Thêm nội dung

Mọi bài học nằm trong [`js/data.js`](js/data.js). Chỉ cần thêm phần tử mới vào các mảng:

- `VOCAB` – từ vựng (`word`, `ipa`, `type`, `vi`, `example`, `level`, `topic`)
- `GRAMMAR` – chủ điểm ngữ pháp và câu hỏi (`answer` là vị trí đáp án đúng, bắt đầu từ 0)
- `READING` – bài đọc và câu hỏi
- `LISTENING` – câu chép chính tả
- `PHRASES` – mẫu câu luyện nói

## Cấu trúc

```
index.html      Giao diện chính
css/style.css   Giao diện (hỗ trợ chế độ tối)
js/data.js      Nội dung bài học
js/app.js       Logic ứng dụng
```
