// Nội dung bài học. Thêm từ / bài tập mới bằng cách bổ sung vào các mảng bên dưới.
// level: "A2" | "B1" | "B2"

const VOCAB = [
  // ---------- A2 ----------
  { id: "a2-1", level: "A2", topic: "Daily life", word: "borrow", ipa: "/ˈbɒr.əʊ/", type: "verb", vi: "mượn", example: "Can I borrow your pen, please?" },
  { id: "a2-2", level: "A2", topic: "Daily life", word: "arrive", ipa: "/əˈraɪv/", type: "verb", vi: "đến nơi", example: "We arrived at the station at 8 o'clock." },
  { id: "a2-3", level: "A2", topic: "Daily life", word: "usually", ipa: "/ˈjuː.ʒu.ə.li/", type: "adverb", vi: "thường thường", example: "I usually have breakfast at home." },
  { id: "a2-4", level: "A2", topic: "Food", word: "delicious", ipa: "/dɪˈlɪʃ.əs/", type: "adjective", vi: "ngon", example: "This soup is delicious!" },
  { id: "a2-5", level: "A2", topic: "Food", word: "order", ipa: "/ˈɔː.dər/", type: "verb", vi: "gọi (món), đặt hàng", example: "Are you ready to order?" },
  { id: "a2-6", level: "A2", topic: "Travel", word: "ticket", ipa: "/ˈtɪk.ɪt/", type: "noun", vi: "vé", example: "I bought two tickets for the train." },
  { id: "a2-7", level: "A2", topic: "Travel", word: "luggage", ipa: "/ˈlʌɡ.ɪdʒ/", type: "noun", vi: "hành lý", example: "How much luggage are you taking?" },
  { id: "a2-8", level: "A2", topic: "Travel", word: "abroad", ipa: "/əˈbrɔːd/", type: "adverb", vi: "ở nước ngoài", example: "She wants to study abroad next year." },
  { id: "a2-9", level: "A2", topic: "Feelings", word: "worried", ipa: "/ˈwʌr.id/", type: "adjective", vi: "lo lắng", example: "I'm worried about the exam." },
  { id: "a2-10", level: "A2", topic: "Feelings", word: "bored", ipa: "/bɔːd/", type: "adjective", vi: "chán", example: "The children were bored at the meeting." },
  { id: "a2-11", level: "A2", topic: "Work", word: "colleague", ipa: "/ˈkɒl.iːɡ/", type: "noun", vi: "đồng nghiệp", example: "My colleagues are very friendly." },
  { id: "a2-12", level: "A2", topic: "Work", word: "earn", ipa: "/ɜːn/", type: "verb", vi: "kiếm (tiền)", example: "He earns a lot of money." },
  { id: "a2-13", level: "A2", topic: "Health", word: "headache", ipa: "/ˈhed.eɪk/", type: "noun", vi: "đau đầu", example: "I have a terrible headache." },
  { id: "a2-14", level: "A2", topic: "Health", word: "medicine", ipa: "/ˈmed.ɪ.sən/", type: "noun", vi: "thuốc", example: "Take this medicine twice a day." },
  { id: "a2-15", level: "A2", topic: "Home", word: "neighbour", ipa: "/ˈneɪ.bər/", type: "noun", vi: "hàng xóm", example: "Our neighbours have a big dog." },
  { id: "a2-16", level: "A2", topic: "Home", word: "rent", ipa: "/rent/", type: "verb / noun", vi: "thuê; tiền thuê", example: "We rent a small flat in the city." },

  // ---------- B1 ----------
  { id: "b1-1", level: "B1", topic: "Work", word: "deadline", ipa: "/ˈded.laɪn/", type: "noun", vi: "hạn chót", example: "The deadline for the report is Friday." },
  { id: "b1-2", level: "B1", topic: "Work", word: "apply for", ipa: "/əˈplaɪ fɔːr/", type: "phrasal verb", vi: "nộp đơn xin", example: "She applied for a job at a bank." },
  { id: "b1-3", level: "B1", topic: "Work", word: "responsible", ipa: "/rɪˈspɒn.sə.bəl/", type: "adjective", vi: "chịu trách nhiệm", example: "Who is responsible for this project?" },
  { id: "b1-4", level: "B1", topic: "Communication", word: "suggest", ipa: "/səˈdʒest/", type: "verb", vi: "gợi ý, đề xuất", example: "I suggest that we leave early." },
  { id: "b1-5", level: "B1", topic: "Communication", word: "explain", ipa: "/ɪkˈspleɪn/", type: "verb", vi: "giải thích", example: "Can you explain this word to me?" },
  { id: "b1-6", level: "B1", topic: "Communication", word: "complain", ipa: "/kəmˈpleɪn/", type: "verb", vi: "phàn nàn", example: "He complained about the noise." },
  { id: "b1-7", level: "B1", topic: "Environment", word: "pollution", ipa: "/pəˈluː.ʃən/", type: "noun", vi: "ô nhiễm", example: "Air pollution is a big problem in cities." },
  { id: "b1-8", level: "B1", topic: "Environment", word: "recycle", ipa: "/ˌriːˈsaɪ.kəl/", type: "verb", vi: "tái chế", example: "We recycle paper and plastic." },
  { id: "b1-9", level: "B1", topic: "Personality", word: "reliable", ipa: "/rɪˈlaɪ.ə.bəl/", type: "adjective", vi: "đáng tin cậy", example: "Tom is a reliable friend." },
  { id: "b1-10", level: "B1", topic: "Personality", word: "confident", ipa: "/ˈkɒn.fɪ.dənt/", type: "adjective", vi: "tự tin", example: "She feels confident about the interview." },
  { id: "b1-11", level: "B1", topic: "Daily life", word: "get used to", ipa: "/ɡet juːst tuː/", type: "phrase", vi: "quen với", example: "I'm getting used to the cold weather." },
  { id: "b1-12", level: "B1", topic: "Daily life", word: "look forward to", ipa: "/lʊk ˈfɔː.wəd tuː/", type: "phrasal verb", vi: "mong chờ", example: "I'm looking forward to seeing you." },
  { id: "b1-13", level: "B1", topic: "Technology", word: "download", ipa: "/ˌdaʊnˈləʊd/", type: "verb", vi: "tải xuống", example: "You can download the app for free." },
  { id: "b1-14", level: "B1", topic: "Technology", word: "device", ipa: "/dɪˈvaɪs/", type: "noun", vi: "thiết bị", example: "Turn off all electronic devices." },
  { id: "b1-15", level: "B1", topic: "Money", word: "afford", ipa: "/əˈfɔːd/", type: "verb", vi: "có đủ tiền / khả năng", example: "We can't afford a new car." },
  { id: "b1-16", level: "B1", topic: "Money", word: "save up", ipa: "/seɪv ʌp/", type: "phrasal verb", vi: "để dành tiền", example: "I'm saving up for a holiday." },

  // ---------- B2 ----------
  { id: "b2-1", level: "B2", topic: "Work", word: "negotiate", ipa: "/nəˈɡəʊ.ʃi.eɪt/", type: "verb", vi: "đàm phán", example: "They negotiated a better salary." },
  { id: "b2-2", level: "B2", topic: "Work", word: "workload", ipa: "/ˈwɜːk.ləʊd/", type: "noun", vi: "khối lượng công việc", example: "My workload has doubled this month." },
  { id: "b2-3", level: "B2", topic: "Work", word: "take on", ipa: "/teɪk ɒn/", type: "phrasal verb", vi: "đảm nhận", example: "She took on extra responsibilities." },
  { id: "b2-4", level: "B2", topic: "Opinions", word: "controversial", ipa: "/ˌkɒn.trəˈvɜː.ʃəl/", type: "adjective", vi: "gây tranh cãi", example: "It's a controversial decision." },
  { id: "b2-5", level: "B2", topic: "Opinions", word: "acknowledge", ipa: "/əkˈnɒl.ɪdʒ/", type: "verb", vi: "thừa nhận", example: "He acknowledged his mistake." },
  { id: "b2-6", level: "B2", topic: "Opinions", word: "point of view", ipa: "/pɔɪnt əv vjuː/", type: "phrase", vi: "quan điểm", example: "From my point of view, it's too expensive." },
  { id: "b2-7", level: "B2", topic: "Society", word: "inequality", ipa: "/ˌɪn.ɪˈkwɒl.ə.ti/", type: "noun", vi: "sự bất bình đẳng", example: "Income inequality is growing." },
  { id: "b2-8", level: "B2", topic: "Society", word: "sustainable", ipa: "/səˈsteɪ.nə.bəl/", type: "adjective", vi: "bền vững", example: "We need sustainable energy sources." },
  { id: "b2-9", level: "B2", topic: "Learning", word: "acquire", ipa: "/əˈkwaɪər/", type: "verb", vi: "đạt được, thu nhận", example: "Children acquire languages quickly." },
  { id: "b2-10", level: "B2", topic: "Learning", word: "fluent", ipa: "/ˈfluː.ənt/", type: "adjective", vi: "trôi chảy, lưu loát", example: "She is fluent in three languages." },
  { id: "b2-11", level: "B2", topic: "Character", word: "ambitious", ipa: "/æmˈbɪʃ.əs/", type: "adjective", vi: "tham vọng", example: "He's an ambitious young manager." },
  { id: "b2-12", level: "B2", topic: "Character", word: "persuade", ipa: "/pəˈsweɪd/", type: "verb", vi: "thuyết phục", example: "I persuaded her to join the team." },
  { id: "b2-13", level: "B2", topic: "Change", word: "adapt", ipa: "/əˈdæpt/", type: "verb", vi: "thích nghi", example: "Animals adapt to their environment." },
  { id: "b2-14", level: "B2", topic: "Change", word: "significant", ipa: "/sɪɡˈnɪf.ɪ.kənt/", type: "adjective", vi: "đáng kể, quan trọng", example: "There has been a significant increase in prices." },
  { id: "b2-15", level: "B2", topic: "Problems", word: "overcome", ipa: "/ˌəʊ.vəˈkʌm/", type: "verb", vi: "vượt qua", example: "She overcame many difficulties." },
  { id: "b2-16", level: "B2", topic: "Problems", word: "drawback", ipa: "/ˈdrɔː.bæk/", type: "noun", vi: "nhược điểm", example: "The main drawback is the cost." },
];

// Ngữ pháp: mỗi chủ điểm có phần giải thích ngắn bằng tiếng Việt + câu hỏi trắc nghiệm.
const GRAMMAR = [
  {
    id: "g-a2-past", level: "A2", title: "Past simple vs. Past continuous",
    explain: "Quá khứ đơn (did) dùng cho hành động đã xong. Quá khứ tiếp diễn (was/were + V-ing) dùng cho hành động đang diễn ra thì bị hành động khác xen vào.",
    pattern: "I was cooking when the phone rang.",
    questions: [
      { q: "I ___ TV when you called.", options: ["watched", "was watching", "am watching"], answer: 1, why: "Hành động đang diễn ra (xem TV) thì bị xen vào → was watching." },
      { q: "She ___ to Paris last summer.", options: ["went", "was going", "goes"], answer: 0, why: "Hành động đã xong, có mốc 'last summer' → went." },
      { q: "While they ___ dinner, the lights went out.", options: ["had", "were having", "have"], answer: 1, why: "'While' + hành động đang diễn ra → were having." },
      { q: "Did you ___ the email?", options: ["send", "sent", "sending"], answer: 0, why: "Sau 'Did' dùng động từ nguyên mẫu → send." },
    ],
  },
  {
    id: "g-a2-compare", level: "A2", title: "Comparatives & superlatives",
    explain: "Tính từ ngắn: thêm -er / the -est (tall → taller → the tallest). Tính từ dài: more / the most (expensive → more expensive). Bất quy tắc: good → better → the best; bad → worse → the worst.",
    pattern: "This phone is cheaper than that one, but it isn't the best.",
    questions: [
      { q: "My brother is ___ than me.", options: ["tall", "taller", "the tallest"], answer: 1, why: "So sánh hơn với 'than' → taller." },
      { q: "It's the ___ film I've ever seen.", options: ["better", "goodest", "best"], answer: 2, why: "good → the best (bất quy tắc)." },
      { q: "This hotel is ___ than the other one.", options: ["more comfortable", "comfortabler", "most comfortable"], answer: 0, why: "Tính từ dài → more comfortable." },
      { q: "Today is ___ than yesterday.", options: ["badder", "worse", "worst"], answer: 1, why: "bad → worse (bất quy tắc)." },
    ],
  },
  {
    id: "g-a2-future", level: "A2", title: "Will vs. be going to",
    explain: "'be going to' dùng cho kế hoạch đã định trước hoặc dự đoán có bằng chứng. 'will' dùng cho quyết định ngay lúc nói, lời hứa, dự đoán chung.",
    pattern: "Look at those clouds! It's going to rain. — OK, I'll take an umbrella.",
    questions: [
      { q: "A: The phone is ringing. B: I ___ answer it.", options: ["will", "am going to", "going to"], answer: 0, why: "Quyết định ngay lúc nói → will." },
      { q: "We ___ visit Grandma this weekend. We booked the tickets.", options: ["will", "are going to", "go to"], answer: 1, why: "Kế hoạch đã sắp xếp → are going to." },
      { q: "Be careful! You ___ fall!", options: ["are going to", "will to", "going"], answer: 0, why: "Dự đoán có bằng chứng trước mắt → are going to." },
    ],
  },
  {
    id: "g-b1-pp", level: "B1", title: "Present perfect vs. Past simple",
    explain: "Hiện tại hoàn thành (have/has + V3) nói về kinh nghiệm hoặc kết quả còn liên quan tới hiện tại, không nêu thời điểm cụ thể. Quá khứ đơn dùng khi có thời điểm cụ thể đã kết thúc (yesterday, in 2020...).",
    pattern: "I have lived here for five years. I moved here in 2021.",
    questions: [
      { q: "I ___ this film three times.", options: ["saw", "have seen", "see"], answer: 1, why: "Kinh nghiệm, không nêu thời điểm → have seen." },
      { q: "She ___ her keys yesterday.", options: ["has lost", "lost", "loses"], answer: 1, why: "Có 'yesterday' → quá khứ đơn: lost." },
      { q: "They ___ here since 2019.", options: ["have worked", "worked", "work"], answer: 0, why: "'since' + mốc thời gian → have worked." },
      { q: "___ you ever ___ sushi?", options: ["Did / eat", "Have / eaten", "Do / eat"], answer: 1, why: "'ever' hỏi về kinh nghiệm → Have you ever eaten." },
    ],
  },
  {
    id: "g-b1-cond", level: "B1", title: "First & second conditionals",
    explain: "Loại 1 (có thể xảy ra): If + hiện tại đơn, will + V. Loại 2 (giả định, khó xảy ra ở hiện tại): If + quá khứ đơn, would + V. Với 'be' ở loại 2 thường dùng 'were' cho mọi ngôi.",
    pattern: "If it rains, I'll stay home. If I were rich, I would travel the world.",
    questions: [
      { q: "If you study hard, you ___ the exam.", options: ["pass", "will pass", "would pass"], answer: 1, why: "Loại 1 → will pass." },
      { q: "If I ___ you, I would take the job.", options: ["am", "was being", "were"], answer: 2, why: "Loại 2 với 'be' → were." },
      { q: "If she had more time, she ___ a new language.", options: ["would learn", "will learn", "learns"], answer: 0, why: "Loại 2 → would learn." },
      { q: "What ___ you do if you won the lottery?", options: ["will", "would", "do"], answer: 1, why: "'won' (quá khứ) → loại 2 → would." },
    ],
  },
  {
    id: "g-b1-passive", level: "B1", title: "The passive voice",
    explain: "Câu bị động: be + V3 (past participle). Dùng khi người thực hiện không quan trọng hoặc không biết. Thì của câu nằm ở động từ 'be'.",
    pattern: "This bridge was built in 1990. English is spoken all over the world.",
    questions: [
      { q: "The letters ___ every morning.", options: ["deliver", "are delivered", "delivered"], answer: 1, why: "Hiện tại đơn bị động → are delivered." },
      { q: "The window ___ by the children yesterday.", options: ["was broken", "broke", "is broken"], answer: 0, why: "Quá khứ bị động → was broken." },
      { q: "A new hospital ___ next year.", options: ["will build", "will be built", "is building"], answer: 1, why: "Tương lai bị động → will be built." },
    ],
  },
  {
    id: "g-b2-cond3", level: "B2", title: "Third & mixed conditionals",
    explain: "Loại 3 (giả định trái quá khứ): If + had + V3, would have + V3. Câu hỗn hợp: điều kiện trong quá khứ → kết quả ở hiện tại: If + had + V3, would + V.",
    pattern: "If I had left earlier, I wouldn't have missed the bus. If I had studied medicine, I would be a doctor now.",
    questions: [
      { q: "If we had known, we ___ you.", options: ["would help", "would have helped", "had helped"], answer: 1, why: "Loại 3 → would have helped." },
      { q: "If she ___ the train, she would have arrived on time.", options: ["caught", "had caught", "has caught"], answer: 1, why: "Loại 3 → had caught." },
      { q: "If I had saved money, I ___ rich now.", options: ["would be", "would have been", "will be"], answer: 0, why: "Hỗn hợp: quá khứ → kết quả 'now' → would be." },
    ],
  },
  {
    id: "g-b2-reported", level: "B2", title: "Reported speech",
    explain: "Khi tường thuật, động từ thường lùi một thì: am → was, will → would, have done → had done, can → could. Đại từ và trạng từ thời gian cũng đổi (today → that day, tomorrow → the next day).",
    pattern: "\"I'm tired,\" she said. → She said (that) she was tired.",
    questions: [
      { q: "\"I will call you,\" he said. → He said he ___ me.", options: ["will call", "would call", "called"], answer: 1, why: "will → would." },
      { q: "\"We have finished,\" they said. → They said they ___.", options: ["had finished", "have finished", "finished"], answer: 0, why: "have done → had done." },
      { q: "She asked me where I ___.", options: ["do live", "lived", "did I live"], answer: 1, why: "Câu hỏi tường thuật dùng trật tự câu khẳng định và lùi thì → where I lived." },
    ],
  },
  {
    id: "g-b2-wish", level: "B2", title: "Wish / If only",
    explain: "Ước ở hiện tại: wish + quá khứ đơn. Ước về quá khứ: wish + had + V3. Phàn nàn về hành động của người khác: wish + would + V.",
    pattern: "I wish I spoke French. I wish I hadn't said that. I wish you would stop talking.",
    questions: [
      { q: "I wish I ___ more free time.", options: ["have", "had", "will have"], answer: 1, why: "Ước ở hiện tại → had." },
      { q: "She wishes she ___ that dress. It was a waste of money.", options: ["didn't buy", "hadn't bought", "wouldn't buy"], answer: 1, why: "Hối tiếc quá khứ → hadn't bought." },
      { q: "I wish my neighbours ___ so much noise.", options: ["wouldn't make", "don't make", "hadn't made"], answer: 0, why: "Phàn nàn thói quen người khác → wouldn't make." },
    ],
  },
];

// Đọc hiểu
const READING = [
  {
    id: "r-a2", level: "A2", title: "A new neighbour",
    text: "Last month a new family moved into the flat next to mine. On the first day, the mother knocked on my door and gave me a box of cakes. She said they came from a small village in Italy. Now her son, Marco, often helps me carry my shopping upstairs, and I help him with his English homework. I think we are going to be good friends.",
    questions: [
      { q: "When did the family move in?", options: ["Last week", "Last month", "Last year"], answer: 1 },
      { q: "What did the mother give the writer?", options: ["Flowers", "A box of cakes", "Some books"], answer: 1 },
      { q: "How does the writer help Marco?", options: ["With his shopping", "With his English homework", "With cooking"], answer: 1 },
    ],
  },
  {
    id: "r-b1", level: "B1", title: "Working from home",
    text: "Since 2020, many companies have allowed their employees to work from home. Some people love it because they don't have to spend hours travelling to the office, and they can organise their day more freely. However, others find it difficult to concentrate at home, especially if they have young children. Many also say they miss chatting with their colleagues. As a result, a lot of companies now offer a 'hybrid' model: employees work in the office for two or three days a week and at home for the rest.",
    questions: [
      { q: "What is one advantage of working from home mentioned in the text?", options: ["Higher salary", "No long journey to work", "More meetings"], answer: 1 },
      { q: "Why do some people find it hard to work at home?", options: ["They can't concentrate", "Their internet is slow", "They don't have a computer"], answer: 0 },
      { q: "What does a 'hybrid' model mean here?", options: ["Working only at home", "Working only in the office", "Working partly at home and partly in the office"], answer: 2 },
    ],
  },
  {
    id: "r-b2", level: "B2", title: "The myth of multitasking",
    text: "Many of us take pride in our ability to multitask, answering emails while listening to a podcast and keeping an eye on our phones. Yet research consistently suggests that the brain does not truly perform several demanding tasks at once. Instead, it switches rapidly between them, and each switch carries a small cost in time and accuracy. Over a working day, these costs add up significantly. Psychologists therefore recommend 'single-tasking': setting aside focused blocks of time for one activity, with notifications switched off. Although it may feel slower at first, people who adopt this approach often report producing higher-quality work in less time.",
    questions: [
      { q: "According to the text, what does the brain actually do when we 'multitask'?", options: ["It performs tasks simultaneously", "It switches quickly between tasks", "It ignores the less important task"], answer: 1 },
      { q: "What is the effect of each switch?", options: ["It improves memory", "It costs some time and accuracy", "It has no effect"], answer: 1 },
      { q: "What is the writer's overall attitude to single-tasking?", options: ["Positive", "Negative", "Uncertain"], answer: 0 },
    ],
  },
];

// Nghe - chép chính tả (dùng giọng đọc của trình duyệt)
const LISTENING = [
  { id: "l-a2-1", level: "A2", text: "I usually get up at seven o'clock." },
  { id: "l-a2-2", level: "A2", text: "Could you tell me where the station is?" },
  { id: "l-a2-3", level: "A2", text: "We went to the beach last weekend." },
  { id: "l-a2-4", level: "A2", text: "How much does this jacket cost?" },
  { id: "l-b1-1", level: "B1", text: "I've been learning English for three years." },
  { id: "l-b1-2", level: "B1", text: "If it rains tomorrow, we will stay at home." },
  { id: "l-b1-3", level: "B1", text: "The meeting has been moved to Thursday afternoon." },
  { id: "l-b1-4", level: "B1", text: "I'm looking forward to hearing from you." },
  { id: "l-b2-1", level: "B2", text: "Had I known about the delay, I would have taken a later flight." },
  { id: "l-b2-2", level: "B2", text: "The report highlights a significant rise in energy prices." },
  { id: "l-b2-3", level: "B2", text: "She managed to persuade the committee to change its decision." },
  { id: "l-b2-4", level: "B2", text: "Despite the difficulties, the team completed the project on time." },
];

// Mẫu câu giao tiếp để luyện nói
const PHRASES = [
  { level: "A2", situation: "Ở nhà hàng", en: "Could I have the menu, please?", vi: "Cho tôi xem thực đơn được không?" },
  { level: "A2", situation: "Hỏi đường", en: "Excuse me, how do I get to the museum?", vi: "Xin lỗi, đường đến bảo tàng đi thế nào?" },
  { level: "A2", situation: "Mua sắm", en: "Do you have this in a smaller size?", vi: "Bạn có cỡ nhỏ hơn không?" },
  { level: "B1", situation: "Công việc", en: "Could we reschedule the meeting to next week?", vi: "Chúng ta có thể dời cuộc họp sang tuần sau không?" },
  { level: "B1", situation: "Đưa ý kiến", en: "In my opinion, we should try a different approach.", vi: "Theo tôi, chúng ta nên thử cách khác." },
  { level: "B1", situation: "Phàn nàn lịch sự", en: "I'm afraid there's a problem with my order.", vi: "Tôi e là đơn hàng của tôi có vấn đề." },
  { level: "B2", situation: "Thảo luận", en: "I see your point, but I'm not entirely convinced.", vi: "Tôi hiểu ý bạn, nhưng tôi chưa hoàn toàn bị thuyết phục." },
  { level: "B2", situation: "Phỏng vấn", en: "One of my main strengths is that I adapt quickly to change.", vi: "Một điểm mạnh chính của tôi là thích nghi nhanh với thay đổi." },
  { level: "B2", situation: "Đàm phán", en: "Would you be willing to meet us halfway on the price?", vi: "Anh/chị có sẵn sàng nhượng bộ một nửa về giá không?" },
];
