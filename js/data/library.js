// Thư viện tài liệu – tạo tự động bởi tools/import_library.py từ file Excel.
// Có thể sửa tay: mỗi mục gồm title (tên), url (link), group (nhóm).
const LIBRARY = [
  {
    "title": "22000 từ vựng tiếng Anh",
    "url": "https://drive.google.com/file/d/1aLn7VfykfY8CmwjBeRSwfq-h3bTipvcN/view",
    "group": "Từ vựng"
  },
  {
    "title": "Ebook vocab cô Ng Huyền",
    "url": "https://drive.google.com/file/d/18J-dzFLrqXP96kBZaZBU5pOFZVYicF1l/view",
    "group": "Từ vựng"
  },
  {
    "title": "IELTS HACKER LISTENING",
    "url": "https://drive.google.com/file/d/1i4zZtyQYr_T2gWA5J6ZCMUgi5r8XGM-A/view",
    "group": "Listening"
  },
  {
    "title": "IELTS Listening map vocab",
    "url": "https://docs.google.com/document/d/1-zBwxgT7LqzdW_2cdfvwZXkfauCsHjaY/edit",
    "group": "Listening"
  },
  {
    "title": "1. Boost your vocabulary – Cambridge IELTS 08",
    "url": "https://drive.google.com/file/d/1SpQkDlwSCxs58Qr71VejrLWeHO1JgfI3/view",
    "group": "Từ vựng"
  },
  {
    "title": "2. Boost your vocabulary – Cambridge IELTS 9 – 2nd edition",
    "url": "https://drive.google.com/file/d/1FL7fD18yn5AmFiYVxglxskgsTyLQ9_sK/view",
    "group": "Từ vựng"
  },
  {
    "title": "3. Boost your vocabulary – Cambridge IELTS 10",
    "url": "https://drive.google.com/file/d/0B2TIoHBJlsvnaEFTUk1GRTNqcW8/view?resourcekey=0-375AfEnhtqGKFGNnUYJOtw",
    "group": "Từ vựng"
  },
  {
    "title": "4. Boost your vocabulary – Cambridge IELTS 11",
    "url": "https://drive.google.com/file/d/1gdGX4W82GdBg5rNflgpR8L7fbGnnCvoJ/view",
    "group": "Từ vựng"
  },
  {
    "title": "5. Boost your vocabulary – Cambridge IELTS 12",
    "url": "https://drive.google.com/file/d/0B2TIoHBJlsvnUThtdW9yaUNWakE/view?resourcekey=0-1SRZ289uNJ5ga81qCmptYg",
    "group": "Từ vựng"
  },
  {
    "title": "6. Boost your vocabulary - Cambridge IELTS 13",
    "url": "https://www.facebook.com/groups/boostyourvocabulary/posts/1181565422257467/",
    "group": "Từ vựng"
  },
  {
    "title": "7. Boost your vocabulary – Cambridge IELTS 14",
    "url": "https://drive.google.com/file/d/1U_U4no4pnnLhXOfZiaRJUKcBNdT6i-S2/view",
    "group": "Từ vựng"
  },
  {
    "title": "8. Boost your vocabulary – Cambridge IELTS 15",
    "url": "https://www.facebook.com/groups/boostyourvocabulary/posts/1181565422257467/",
    "group": "Từ vựng"
  },
  {
    "title": "9. Boost your vocabulary – Cambridge IELTS 16",
    "url": "https://drive.google.com/file/d/1vrrd-ejBBcGTa31cyB5m1CQjqDOVtmsp/view?usp=sharing",
    "group": "Từ vựng"
  },
  {
    "title": "10. Boost your vocabulary – Cambridge IELTS 17",
    "url": "https://drive.google.com/file/d/1NGjNxM0Cc2_Bb0NXOEAZHSfjNymDJw8a/view",
    "group": "Từ vựng"
  },
  {
    "title": "11. Boost your vocabulary – Cambridge IELTS 18",
    "url": "https://drive.google.com/file/d/1bZFx-z63sdv9HuDIzNmWlzrGCID5TRtP/view",
    "group": "Từ vựng"
  },
  {
    "title": "RECENT ACTUAL TESTS JANUARY 2024",
    "url": "https://bit.ly/actualtests0124",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS FEBRUARY 2024",
    "url": "https://bit.ly/actualtests0224",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS MARCH 2024",
    "url": "https://bit.ly/actualtests0324",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS APRIL 2024",
    "url": "https://bit.ly/actualtests0424",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS MAY 2024",
    "url": "https://bit.ly/actualtests0524",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS JUNE 2024",
    "url": "https://bit.ly/actualtests0624",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS JULY 2024",
    "url": "https://bit.ly/actualtests0724",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS AUGUST 2024",
    "url": "https://drive.google.com/file/d/1qK-0eD7MW1tB8zwY52XiWpcSik3mbJnS/view?usp=sharing",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS SEPTEMBER 2024",
    "url": "https://bit.ly/actualtests0924",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "RECENT ACTUAL TESTS OCTOBER 2024",
    "url": "https://bit.ly/actualtests1024",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "Tổng hợp bài mẫu Writing Band 8+ đề thi thật Quý 1,2,3/ 2024 (Task 1 & 2)",
    "url": "https://drive.google.com/file/d/1bu5WESyugeG6lmMdqIcqsxtjUft1-6yn/view?usp=drive_link",
    "group": "Writing"
  },
  {
    "title": "Real october prediction",
    "url": "https://drive.google.com/drive/folders/1-Hv9W2J4_yx9GB1_wifwweo1jZMS8EM9?usp=sharing",
    "group": "Đề thi thật & dự đoán"
  },
  {
    "title": "Essay bank 2024 vol 2",
    "url": "https://drive.google.com/file/d/1GImToMOQ6Iat4LLh1fe9Sc-msouHCowy/edit",
    "group": "Writing"
  }
];
