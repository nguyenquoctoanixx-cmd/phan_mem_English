// Thông tin về định dạng bài thi Aptis General và chiến lược làm bài.
// Định dạng theo mô tả công khai của bài thi; hãy kiểm tra trang chính thức của British Council trước khi thi.
const APTIS_INFO = {
  components: [
    {
      id: "gv", icon: "🧩", name: "Ngữ pháp & Từ vựng", en: "Grammar & Vocabulary", time: 25,
      parts: [
        { name: "Ngữ pháp", desc: "25 câu: chọn 1 trong 3 đáp án để hoàn thành câu hoặc đoạn hội thoại ngắn.", level: "A1 → C" },
        { name: "Từ vựng", desc: "25 câu chia thành 5 nhóm: nối từ đồng nghĩa, nối từ với định nghĩa, điền từ vào câu, nối từ hay đi cùng nhau (collocation).", level: "A1 → C" },
      ],
      note: "Điểm phần này không ra trình độ riêng, nhưng được dùng để cân nhắc khi điểm các kỹ năng khác nằm sát ranh giới.",
    },
    {
      id: "reading", icon: "📖", name: "Đọc", en: "Reading", time: 35,
      parts: [
        { name: "Phần 1 – Hiểu câu", desc: "Đọc một tin nhắn/email ngắn, chọn từ đúng cho 5 chỗ trống.", level: "A1–A2" },
        { name: "Phần 2 – Sắp xếp câu", desc: "Sắp xếp các câu thành một đoạn văn hợp lý (câu đầu đã cho sẵn).", level: "A2–B1" },
        { name: "Phần 3 – Nối ý kiến", desc: "Đọc ý kiến của 4 người, cho biết ai nói điều gì (7 câu).", level: "B1–B2" },
        { name: "Phần 4 – Chọn tiêu đề", desc: "Bài đọc dài 7 đoạn, chọn tiêu đề phù hợp cho mỗi đoạn từ 8 tiêu đề.", level: "B2–C" },
      ],
    },
    {
      id: "listening", icon: "🎧", name: "Nghe", en: "Listening", time: 40,
      parts: [
        { name: "Phần 1 – Nghe thông tin", desc: "Nghe tin nhắn, thông báo, hội thoại ngắn; chọn đáp án đúng (giờ, số, địa điểm...).", level: "A1–B1" },
        { name: "Phần 2 – Nối thông tin", desc: "Nghe 4 người nói về cùng một chủ đề, nối mỗi người với một ý.", level: "B1" },
        { name: "Phần 3 – Ý kiến", desc: "Nghe một cuộc thảo luận, cho biết ý kiến là của người nam, người nữ hay cả hai.", level: "B2" },
        { name: "Phần 4 – Bài nói dài", desc: "Nghe bài nói/phỏng vấn dài, trả lời 2 câu hỏi về thái độ, ý chính.", level: "B2–C" },
      ],
      note: "Mỗi đoạn được nghe tối đa 2 lần.",
    },
    {
      id: "writing", icon: "✍️", name: "Viết", en: "Writing", time: 50,
      parts: [
        { name: "Phần 1 – Trả lời ngắn", desc: "Trả lời 5 câu hỏi đơn giản, mỗi câu 1–5 từ.", level: "A1" },
        { name: "Phần 2 – Điền biểu mẫu", desc: "Viết 20–30 từ về bản thân/sở thích, viết thành câu hoàn chỉnh.", level: "A2" },
        { name: "Phần 3 – Trò chuyện mạng xã hội", desc: "Trả lời 3 câu hỏi của các thành viên, mỗi câu 30–40 từ.", level: "B1" },
        { name: "Phần 4 – Viết email", desc: "Viết email thân mật cho bạn (khoảng 50 từ) và email trang trọng (120–150 từ).", level: "B2–C" },
      ],
    },
    {
      id: "speaking", icon: "🎤", name: "Nói", en: "Speaking", time: 12,
      parts: [
        { name: "Phần 1 – Thông tin cá nhân", desc: "Trả lời 3 câu hỏi về bản thân, mỗi câu 30 giây.", level: "A1–A2" },
        { name: "Phần 2 – Mô tả tranh", desc: "Mô tả một bức tranh và trả lời 2 câu hỏi liên quan, mỗi câu 45 giây.", level: "B1" },
        { name: "Phần 3 – So sánh tranh", desc: "So sánh hai bức tranh và trả lời 2 câu hỏi, mỗi câu 45 giây.", level: "B2" },
        { name: "Phần 4 – Bài nói dài", desc: "1 phút chuẩn bị, sau đó nói 2 phút để trả lời 3 câu hỏi về một chủ đề trừu tượng.", level: "B2–C" },
      ],
    },
  ],

  // Thang điểm 0–50 mỗi kỹ năng. Mốc trình độ dưới đây chỉ là ƯỚC TÍNH để tự luyện.
  scale: [
    { min: 42, level: "C" },
    { min: 34, level: "B2" },
    { min: 26, level: "B1" },
    { min: 18, level: "A2" },
    { min: 10, level: "A1" },
    { min: 0, level: "A0" },
  ],

  tips: {
    gv: [
      "Đọc cả câu trước khi chọn: dấu hiệu thời gian (since, ago, by the time...) quyết định thì của động từ.",
      "Câu hội thoại: chú ý câu trả lời phải hợp với câu hỏi về nghĩa, không chỉ về ngữ pháp.",
      "Phần từ vựng có 10 lựa chọn cho 5 câu: làm câu chắc chắn trước, loại dần đáp án.",
      "Không bỏ trống câu nào – sai không bị trừ điểm.",
      "Phân bổ khoảng 12 phút cho ngữ pháp và 12 phút cho từ vựng.",
    ],
    reading: [
      "Phần 1: đọc cả câu chứa chỗ trống, chọn từ hợp nghĩa và đúng ngữ pháp (giới từ, dạng động từ).",
      "Phần 2: tìm các từ nối (First, Then, After that, However, This/These, It, They...). Đại từ luôn chỉ về một danh từ ở câu trước.",
      "Phần 3: gạch chân từ khóa trong câu hỏi, rồi tìm từ đồng nghĩa trong ý kiến của từng người – đề hiếm khi dùng lại đúng từ.",
      "Phần 4: đọc câu đầu và câu cuối của mỗi đoạn để nắm ý chính. Có 1 tiêu đề thừa – cẩn thận các tiêu đề chỉ khớp một chi tiết nhỏ.",
      "Đừng dành quá 10 phút cho một phần; quay lại câu khó sau.",
    ],
    listening: [
      "Đọc câu hỏi và các đáp án TRƯỚC khi bấm nghe để biết cần chú ý thông tin gì.",
      "Phần 1 thường có 'bẫy': người nói đổi ý (It was at 3, but now it's at 4.30). Nghe đến hết câu.",
      "Phần 2: các đáp án được diễn đạt lại bằng từ khác – nghe ý, đừng chỉ nghe từ khóa.",
      "Phần 3: chú ý các câu đồng ý/phản đối: That's true, Absolutely, I'm not sure about that, I disagree...",
      "Lần nghe 1 để chọn đáp án, lần 2 để kiểm tra lại.",
    ],
    writing: [
      "Luôn kiểm tra số từ: viết quá ít hoặc quá nhiều đều bị trừ điểm.",
      "Phần 3: trả lời đúng câu hỏi, đưa ra lý do và ví dụ (Because..., For example...).",
      "Email thân mật: Hi..., dùng câu ngắn, có thể viết tắt (I'm, don't), kết thúc bằng Best wishes / See you soon.",
      "Email trang trọng: Dear Sir or Madam / Dear Mr..., không viết tắt, nêu lý do viết thư, đưa ra đề xuất, kết thúc bằng Yours faithfully / Yours sincerely.",
      "Dành 5 phút cuối để soát lỗi chính tả, chia động từ, dấu câu.",
    ],
    speaking: [
      "Nói đến hết thời gian: trả lời → giải thích lý do → đưa ví dụ → kết luận.",
      "Phần 2: mô tả theo thứ tự: tổng quan → người/vật chính → hành động → nền/khung cảnh → cảm nhận.",
      "Phần 3: dùng từ so sánh: Both pictures show..., whereas..., In contrast..., The main difference is...",
      "Phần 4: dùng 1 phút chuẩn bị để ghi 2–3 ý cho mỗi câu hỏi, trả lời theo đúng thứ tự câu hỏi.",
      "Nếu không biết từ, hãy diễn đạt vòng (It's a kind of... / something you use to...). Đừng im lặng.",
    ],
  },

  phrases: {
    describe: ["In this picture, I can see...", "In the foreground / background, there is...", "On the left / right...", "It looks like... / It seems that...", "They are probably...", "The atmosphere seems relaxed / busy..."],
    compare: ["Both pictures show...", "In the first picture..., whereas in the second...", "One similarity is that...", "The main difference is that...", "I'd prefer ... because..."],
    opinion: ["In my opinion,...", "Personally, I believe...", "On the one hand,... On the other hand,...", "For example,...", "That's why I think..."],
    formal: ["I am writing to express my concern about...", "I would be grateful if you could...", "I would like to suggest that...", "I look forward to hearing from you.", "Yours faithfully, / Yours sincerely,"],
    informal: ["Hi + tên,", "Guess what!", "Did you hear that...?", "What do you think?", "Let's...", "See you soon! / Best wishes,"],
  },

  sources: [
    { title: "Aptis Examen – đề luyện tập theo kỹ năng (10 đề miễn phí mỗi kỹ năng)", url: "https://aptisexamen.net/", note: "Trang luyện thi độc lập, không thuộc British Council" },
    { title: "Aptis Web – thư viện đề Aptis Advanced (4 đề × 5 kỹ năng)", url: "https://aptisweb.com/aptis-exam-library/aptis-advanced", note: "Trang luyện thi độc lập, không thuộc British Council" },
    { title: "PREP – Hướng dẫn thi thử Aptis và chiến lược ôn thi", url: "https://prepedu.com/vi/blog/thi-thu-aptis", note: "Bài viết tiếng Việt" },
    { title: "British Council – Aptis ESOL General practice tests (PDF)", url: "https://www.britishcouncil.vn/sites/default/files/aptis_esol_general_practice_tests.pdf", note: "Tài liệu chính thức của British Council" },
  ],
};

// Thêm các nguồn luyện thi Aptis vào Thư viện (nhóm riêng, không ảnh hưởng file nhập từ Excel)
if (typeof LIBRARY !== "undefined")
  APTIS_INFO.sources.forEach((s) => LIBRARY.push({ title: s.title, url: s.url, group: "Luyện thi Aptis" }));
