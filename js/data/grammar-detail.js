// Giải thích ngữ pháp chi tiết: cách dùng, lỗi sai thường gặp của người Việt, lời giải kỹ cho từng câu và câu luyện tập bổ sung.
// why: lời giải chi tiết thay cho lời giải ngắn của câu hỏi cùng vị trí; more: [câu hỏi, [lựa chọn], vị trí đáp án đúng, lời giải].
const GRAMMAR_DETAIL = {
  // ==================== 12 THÌ ====================
  "t01-present-simple": {
    mistakes: [
      ["She go to school by bus.", "She goes to school by bus.", "Chủ ngữ ngôi thứ ba số ít (he/she/it, tên một người) thì động từ phải thêm -s/-es. Tiếng Việt không chia động từ nên rất hay quên."],
      ["Does she likes coffee?", "Does she like coffee?", "Đã có does (mang -s) thì động từ chính trở về nguyên mẫu."],
      ["I am agree with you.", "I agree with you.", "agree là động từ thường, không đi kèm am/is/are."],
    ],
    why: [
      "'every Sunday' là dấu hiệu thói quen → hiện tại đơn. Chủ ngữ 'My brother' là ngôi thứ ba số ít nên play thêm -s → plays. 'is playing' chỉ việc đang diễn ra ngay lúc nói.",
      "Nước đóng băng ở 0°C là sự thật khoa học, luôn đúng → hiện tại đơn. 'Water' là danh từ không đếm được, tính như số ít → freezes.",
      "Câu hỏi hiện tại đơn: Do/Does + S + V nguyên mẫu? 'your sister' là số ít → Does. 'Is' không dùng được vì sau đó là động từ thường 'live'.",
      "Phủ định hiện tại đơn: S + don't/doesn't + V. 'They' số nhiều → don't. 'aren't' đi với tính từ/V-ing, không đi với động từ thường 'like'.",
      "Lịch trình cố định (giờ tàu, xe, lịch chiếu phim) dùng hiện tại đơn dù nói về tương lai. 'The bus' số ít → leaves. 'will leaving' sai cấu trúc (will + V nguyên mẫu).",
      "Quy tắc chính tả: động từ tận cùng phụ âm + y → bỏ y thêm -ies: study → studies. 'studys' sai chính tả; 'study' thiếu -s với chủ ngữ 'She'.",
    ],
  },
  "t02-present-continuous": {
    mistakes: [
      ["I am knowing the answer.", "I know the answer.", "Động từ chỉ trạng thái (know, like, want, need, believe, understand, belong) không dùng ở dạng tiếp diễn."],
      ["She cooking now.", "She is cooking now.", "Thì tiếp diễn luôn cần am/is/are trước V-ing. Bỏ mất 'be' là lỗi rất hay gặp."],
      ["They are swiming.", "They are swimming.", "Động từ một âm tiết kết thúc bằng nguyên âm + phụ âm thì gấp đôi phụ âm: swim → swimming, run → running."],
    ],
    why: [
      "'Be quiet!' cho thấy việc đang diễn ra ngay lúc nói → hiện tại tiếp diễn: is sleeping. 'sleeps' là thói quen chung, không hợp ngữ cảnh.",
      "Câu hỏi tiếp diễn: What + am/is/are + S + V-ing? 'you' → are … doing. 'at the moment' là dấu hiệu của thì tiếp diễn.",
      "'know' là động từ trạng thái (chỉ hiểu biết), không dùng tiếp diễn dù đang nói ở hiện tại → I know the answer.",
      "Kế hoạch đã sắp xếp cụ thể cho tương lai gần ('We've booked the hotel') → dùng hiện tại tiếp diễn: are going.",
      "sit kết thúc bằng nguyên âm + phụ âm (i + t) → gấp đôi t: sitting. 'siting' sai chính tả; 'sits now' sai vì có 'now' lại dùng hiện tại đơn.",
      "'this year' chỉ một giai đoạn tạm thời quanh hiện tại → hiện tại tiếp diễn: are learning. 'is learn' sai vì thiếu -ing và sai 'is' với 'They'.",
    ],
  },
  "t03-present-perfect": {
    mistakes: [
      ["I have seen him yesterday.", "I saw him yesterday.", "Có thời điểm cụ thể đã qua (yesterday, last week, in 2020, ago) thì dùng quá khứ đơn, không dùng hiện tại hoàn thành."],
      ["I live here since 2015.", "I have lived here since 2015.", "Việc bắt đầu trong quá khứ và còn tiếp tục đến nay (since/for) → hiện tại hoàn thành."],
      ["She has went to Japan.", "She has gone to Japan.", "Sau have/has dùng quá khứ phân từ (V3): go – went – gone."],
    ],
    why: [
      "'before' (trước đây, không rõ khi nào) nói về kinh nghiệm → hiện tại hoàn thành: have seen. 'saw yesterday' mâu thuẫn với 'before'.",
      "for + khoảng thời gian (five years, two months); since + mốc thời gian (2010, Monday). 'five years' là khoảng → for.",
      "'2010' là một mốc thời gian → since. 'from' cần đi với 'to/until' (from 2010 to 2015).",
      "yet dùng trong câu hỏi và phủ định, đứng cuối câu: 'Have you finished … yet?' already thường trong câu khẳng định; just đứng giữa have và V3.",
      "Đếm số lần trải nghiệm tính đến nay ('three times') → hiện tại hoàn thành. 'has been to' = đã từng đến (và đã về).",
      "'yet' ở cuối câu phủ định → hiện tại hoàn thành: haven't had. Quá khứ đơn và hiện tại đơn không đi với 'yet' theo nghĩa 'vẫn chưa'.",
    ],
  },
  "t04-present-perfect-continuous": {
    mistakes: [
      ["I am waiting for two hours.", "I have been waiting for two hours.", "Việc kéo dài từ quá khứ đến giờ kèm 'for/since' → hiện tại hoàn thành tiếp diễn, không dùng hiện tại tiếp diễn."],
      ["I have been knowing her for years.", "I have known her for years.", "Động từ trạng thái (know, like, own) dùng hiện tại hoàn thành, không dùng dạng tiếp diễn."],
      ["She has been work all day.", "She has been working all day.", "Cấu trúc đầy đủ: have/has + been + V-ing."],
    ],
    why: [
      "Việc chờ bắt đầu từ trước và vẫn đang tiếp diễn, nhấn mạnh độ dài ('for two hours') → have been waiting. 'am waiting' không đi với 'for two hours' theo nghĩa 'đã chờ được'.",
      "Câu hỏi: How long + have/has + S + been + V-ing? 'you' → have.",
      "Sự mệt mỏi hiện tại là kết quả của việc làm liên tục trước đó ('all day') → has been working. 'is worked' sai cấu trúc.",
      "'know' là động từ trạng thái nên không dùng tiếp diễn → dùng hiện tại hoàn thành: have known.",
      "Hiện tượng thời tiết kéo dài từ sáng đến giờ ('since this morning') → has been snowing.",
      "Chủ ngữ 'They' → have been + V-ing. 'has' dùng cho ngôi thứ ba số ít.",
    ],
  },
  "t05-past-simple": {
    mistakes: [
      ["I goed to school.", "I went to school.", "go là động từ bất quy tắc: go – went – gone. Cần học thuộc bảng động từ bất quy tắc."],
      ["Did you went there?", "Did you go there?", "Sau did (đã mang dấu hiệu quá khứ) thì động từ chính về nguyên mẫu."],
      ["Yesterday I am very tired.", "Yesterday I was very tired.", "Có 'yesterday' thì 'be' chia quá khứ: was/were."],
    ],
    why: [
      "'last night' là thời điểm đã kết thúc → quá khứ đơn. go là bất quy tắc → went. 'have gone' không đi với mốc thời gian quá khứ.",
      "'two hours ago' (cách đây…) là dấu hiệu quá khứ đơn → finished. Hiện tại hoàn thành không đi với 'ago'.",
      "Câu hỏi quá khứ đơn: Did + S + V nguyên mẫu? ('yesterday').",
      "'They' + quá khứ của be → were. 'was' dùng cho I/he/she/it.",
      "Phủ định quá khứ: didn't + V nguyên mẫu → buy. Không chia quá khứ hai lần (didn't bought là sai).",
      "take là bất quy tắc: take – took – taken. 'taked' không tồn tại.",
    ],
  },
  "t06-past-continuous": {
    mistakes: [
      ["When I was arriving, they had dinner.", "When I arrived, they were having dinner.", "Hành động ngắn xen vào dùng quá khứ đơn; hành động đang diễn ra (nền) dùng quá khứ tiếp diễn."],
      ["I was watch TV.", "I was watching TV.", "Quá khứ tiếp diễn = was/were + V-ing."],
      ["They was playing.", "They were playing.", "They/we/you → were; I/he/she/it → was."],
    ],
    why: [
      "Việc xem TV đang diễn ra (hành động nền) thì điện thoại reo (hành động ngắn xen vào) → was watching.",
      "Hai hành động cùng diễn ra song song trong quá khứ, nối bằng 'while' → cả hai dùng quá khứ tiếp diễn: was cooking.",
      "Hỏi việc đang làm tại một thời điểm cụ thể trong quá khứ ('at 10 p.m. yesterday') → What were you doing?",
      "'it started to rain' là hành động ngắn xen vào việc đang chơi bóng → quá khứ đơn: started.",
      "'At this time last year' (vào thời điểm này năm ngoái) → việc đang diễn ra lúc đó: were living.",
      "Phủ định: wasn't/weren't + V-ing → wasn't paying. 'didn't paying' sai vì did không đi với V-ing.",
    ],
  },
  "t07-past-perfect": {
    mistakes: [
      ["When I arrived, the film already started.", "When I arrived, the film had already started.", "Việc xảy ra trước một mốc khác trong quá khứ → quá khứ hoàn thành (had + V3)."],
      ["She had went home.", "She had gone home.", "Sau had dùng V3 (gone), không dùng V2 (went)."],
      ["I had finished it yesterday.", "I finished it yesterday.", "Chỉ có một hành động quá khứ thì dùng quá khứ đơn; quá khứ hoàn thành cần có hai mốc để so sánh trước – sau."],
    ],
    why: [
      "Bữa tiệc kết thúc TRƯỚC khi chúng tôi đến (cả hai đều trong quá khứ) → việc xảy ra trước dùng quá khứ hoàn thành: had already ended.",
      "Gửi email xảy ra trước việc rời văn phòng → had sent.",
      "'By the time' + quá khứ đơn → vế còn lại dùng quá khứ hoàn thành: had eaten (đã ăn xong trước khi tôi về).",
      "'After' nối hai hành động: làm bài xong TRƯỚC rồi mới xem TV → had finished.",
      "Kinh nghiệm tính đến một mốc quá khứ ('before I went to Bangkok') → had never flown.",
      "Câu hỏi quá khứ hoàn thành: Had + S + V3? ('met' là V3 của meet).",
    ],
  },
  "t08-past-perfect-continuous": {
    mistakes: [
      ["We were waiting for an hour when the bus came.", "We had been waiting for an hour when the bus came.", "Việc kéo dài một khoảng thời gian trước một mốc quá khứ → had been + V-ing."],
      ["I had been knowing him for years.", "I had known him for years.", "Động từ trạng thái không dùng dạng tiếp diễn."],
      ["She had been cry.", "She had been crying.", "Luôn dùng V-ing sau had been."],
    ],
    why: [
      "Sự mệt mỏi (quá khứ) là kết quả của việc học liên tục trước đó → had been studying.",
      "Chờ kéo dài 'for an hour' trước lúc xe buýt đến → had been waiting.",
      "Hỏi độ dài việc làm trước một mốc quá khứ ('before he quit') → How long had he been working?",
      "Mắt đỏ (quá khứ) là dấu vết của việc khóc liên tục ngay trước đó → had been crying.",
      "Sau had been luôn là V-ing → dating.",
      "'know' là động từ trạng thái → dùng quá khứ hoàn thành: had known.",
    ],
  },
  "t09-future-simple": {
    mistakes: [
      ["I will to call you.", "I will call you.", "Sau will dùng động từ nguyên mẫu không 'to'."],
      ["Look at the clouds! It will rain.", "Look at the clouds! It's going to rain.", "Dự đoán dựa trên dấu hiệu nhìn thấy trước mắt dùng be going to."],
      ["If it will rain, I will stay home.", "If it rains, I will stay home.", "Sau if (câu điều kiện loại 1) dùng hiện tại đơn, không dùng will."],
    ],
    why: [
      "Quyết định ngay lúc nói (vừa nghe bạn khát) → will.",
      "'I think' + dự đoán theo ý kiến cá nhân → will pass.",
      "Kế hoạch đã định trước, có bằng chứng ('already booked the flights') → are going to.",
      "Lời hứa → won't (= will not).",
      "Lời cầu hôn/đề nghị: Will you …?",
      "Dự đoán dựa trên dấu hiệu đang thấy trước mắt (chiếc xe sắp đâm) → is going to.",
    ],
  },
  "t10-future-continuous": {
    mistakes: [
      ["At 8 tomorrow I will take an exam.", "At 8 tomorrow I will be taking an exam.", "Việc đang diễn ra tại một thời điểm cụ thể trong tương lai → will be + V-ing."],
      ["I will be work.", "I will be working.", "Cấu trúc: will be + V-ing."],
      ["When you will arrive, …", "When you arrive, …", "Sau when/after/before/until (mệnh đề thời gian) dùng hiện tại đơn để nói về tương lai."],
    ],
    why: [
      "Đang làm bài thi đúng lúc 10 giờ sáng mai → will be taking.",
      "'This time next year' → việc đang diễn ra tại thời điểm đó trong tương lai → will be studying.",
      "Khi bạn đến (hành động ngắn), chúng tôi đang ăn tối (hành động nền) → will be having.",
      "Hỏi lịch sự về kế hoạch của người khác: Will you be using …?",
      "Lúc 9 giờ tôi đang cho con đi ngủ → will be putting.",
      "Sau 'won't be' là V-ing → working.",
    ],
  },
  "t11-future-perfect": {
    mistakes: [
      ["By next year I will finish my degree.", "By next year I will have finished my degree.", "'By + thời điểm tương lai' → việc sẽ hoàn tất trước thời điểm đó: will have + V3."],
      ["By the time he will come, …", "By the time he comes, …", "Sau by the time (mệnh đề thời gian) dùng hiện tại đơn."],
      ["I will have finish it.", "I will have finished it.", "Sau will have dùng V3."],
    ],
    why: [
      "'By next June' (trước tháng Sáu tới) → việc sẽ hoàn thành trước mốc đó: will have graduated.",
      "Lúc bạn thức dậy thì chúng tôi đã đi rồi → will have left.",
      "'by the end of the week' → will have read.",
      "Mệnh đề thời gian 'By the time …' dùng hiện tại đơn dù nói về tương lai → arrives.",
      "Câu hỏi: Will + S + have + V3?",
      "Tính đến hai năm nữa là đủ mười năm làm việc → will have worked.",
    ],
  },
  "t12-future-perfect-continuous": {
    mistakes: [
      ["By 2030 I will be working here for 10 years.", "By 2030 I will have been working here for 10 years.", "Nhấn mạnh độ dài tính đến một mốc tương lai → will have been + V-ing."],
      ["They will have been travel.", "They will have been travelling.", "Sau will have been dùng V-ing."],
      ["I will have been knowing her …", "I will have known her …", "Động từ trạng thái không dùng tiếp diễn."],
    ],
    why: [
      "'By December … for three years' → độ dài việc học tính đến mốc tương lai → will have been learning.",
      "Tính đến lúc nghỉ hưu đã dạy được 40 năm → will have been teaching.",
      "Câu hỏi: How long will + S + have been + V-ing?",
      "Sau will have been dùng V-ing → travelling (Anh-Mỹ viết traveling).",
      "'Next month … for a decade' → will have been working.",
      "Đến 5 giờ chiều là đã chờ được hai tiếng → will have been waiting.",
    ],
  },

  // ==================== A2 ====================
  "g-a2-present": {
    vi: "Hiện tại đơn và hiện tại tiếp diễn",
    uses: [
      ["Hiện tại đơn: thói quen, việc lặp lại", "I go to the gym three times a week.", "Tôi đến phòng tập ba lần một tuần."],
      ["Hiện tại đơn: sự thật, điều luôn đúng", "The sun rises in the east.", "Mặt trời mọc ở hướng đông."],
      ["Hiện tại tiếp diễn: việc đang xảy ra lúc nói", "Look! It's snowing.", "Nhìn kìa! Tuyết đang rơi."],
      ["Hiện tại tiếp diễn: việc tạm thời trong giai đoạn này", "I'm staying with my aunt this month.", "Tháng này tôi ở nhờ nhà dì."],
    ],
    signals: "always, usually, often, every day (hiện tại đơn); now, right now, at the moment, Look!, Listen!, this week (tiếp diễn)",
    notes: [
      "Hỏi mình: việc này là thói quen/sự thật (→ hiện tại đơn) hay đang diễn ra/tạm thời (→ tiếp diễn)?",
      "Động từ chỉ trạng thái (know, like, love, want, need, understand, believe) thường không dùng tiếp diễn.",
      "Một câu có thể dùng cả hai: I usually walk to work, but today I'm taking a taxi.",
    ],
    mistakes: [
      ["I am go to work now.", "I am going to work now.", "Thì tiếp diễn: am/is/are + V-ing, không dùng V nguyên mẫu sau am."],
      ["He is usually play tennis.", "He usually plays tennis.", "'usually' chỉ thói quen → hiện tại đơn, không cần 'is'."],
      ["I am wanting a coffee.", "I want a coffee.", "want là động từ trạng thái, không dùng tiếp diễn."],
    ],
    why: [
      "Nước sôi ở 100°C là sự thật khoa học → hiện tại đơn: boils. 'is boiling' chỉ đúng khi nói nồi nước đang sôi ngay lúc này.",
      "'Be quiet!' → em bé đang ngủ ngay lúc nói → is sleeping.",
      "'every morning' → thói quen → hiện tại đơn; 'She' → drinks.",
      "'right now' → đang diễn ra; câu đã có 'doing' (V-ing) nên trợ động từ là are (với 'you').",
      "Phủ định hiện tại đơn với 'He' → doesn't + V nguyên mẫu. 'like' là động từ thường nên không dùng 'isn't'.",
    ],
    more: [
      ["Listen! Someone ___ at the door.", ["knocks", "is knocking", "knock"], 1, "'Listen!' báo hiệu việc đang xảy ra ngay lúc này → is knocking."],
      ["My parents ___ in a small village near Hue.", ["live", "are living", "lives"], 0, "Nơi sống lâu dài, ổn định → hiện tại đơn. 'My parents' số nhiều → live (không thêm -s)."],
      ["I ___ what you mean.", ["am understanding", "understand", "understands"], 1, "understand là động từ trạng thái nên không dùng tiếp diễn; chủ ngữ 'I' → understand."],
      ["This month Nam ___ at night because a colleague is ill.", ["works", "is working", "work"], 1, "'This month … because a colleague is ill' → tình huống tạm thời → hiện tại tiếp diễn: is working."],
      ["How often ___ you check your email?", ["are", "do", "does"], 1, "'How often' hỏi về tần suất/thói quen → hiện tại đơn: do you check. 'are' cần V-ing phía sau."],
    ],
  },
  "g-a2-past": {
    vi: "Quá khứ đơn và quá khứ tiếp diễn",
    uses: [
      ["Quá khứ đơn: việc đã xong tại một thời điểm", "We visited Hoi An last year.", "Năm ngoái chúng tôi đi Hội An."],
      ["Quá khứ đơn: chuỗi hành động nối tiếp", "She opened the door, turned on the light and sat down.", "Cô ấy mở cửa, bật đèn rồi ngồi xuống."],
      ["Quá khứ tiếp diễn: việc đang diễn ra thì bị xen vào", "I was cooking when you called.", "Tôi đang nấu ăn thì bạn gọi."],
      ["Quá khứ tiếp diễn: hai việc song song", "While he was reading, she was watching TV.", "Trong khi anh ấy đọc sách thì cô ấy xem tivi."],
    ],
    signals: "yesterday, last week, ago, in 2020 (quá khứ đơn); while, when, at 8 p.m. yesterday, at that time (quá khứ tiếp diễn)",
    notes: [
      "when + hành động ngắn (quá khứ đơn); while + hành động dài (quá khứ tiếp diễn).",
      "Câu hỏi và phủ định quá khứ đơn dùng did/didn't + V nguyên mẫu.",
      "was dùng cho I/he/she/it; were cho you/we/they.",
    ],
    mistakes: [
      ["I didn't went to school.", "I didn't go to school.", "Sau didn't dùng V nguyên mẫu."],
      ["While I walked home, it started to rain.", "While I was walking home, it started to rain.", "Việc đang diễn ra (dài) sau while → quá khứ tiếp diễn."],
      ["When the phone was ringing, I answered it.", "When the phone rang, I answered it.", "Hai hành động ngắn nối tiếp → cả hai đều dùng quá khứ đơn."],
    ],
    why: [
      "Đang xem TV (hành động dài) thì bạn gọi (hành động ngắn xen vào) → was watching.",
      "'last summer' là thời điểm đã kết thúc, chuyến đi đã xong → quá khứ đơn: went.",
      "'While' đi với hành động đang diễn ra → were having. Vế 'the lights went out' là hành động ngắn xen vào.",
      "Sau 'Did' dùng động từ nguyên mẫu → send. Did đã mang dấu hiệu quá khứ nên không chia 'sent'.",
    ],
    more: [
      ["What ___ you doing when the earthquake happened?", ["did", "were", "was"], 1, "Hỏi việc đang diễn ra tại lúc xảy ra động đất → quá khứ tiếp diễn: were you doing (với 'you')."],
      ["I ___ my wallet while I was shopping.", ["was losing", "lost", "lose"], 1, "Mất ví là hành động ngắn xảy ra trong lúc đang mua sắm → quá khứ đơn: lost."],
      ["They ___ at home yesterday evening.", ["weren't", "didn't", "wasn't"], 0, "'be' ở quá khứ với 'They' → weren't. 'didn't' không đi trực tiếp với 'at home'."],
      ["At 9 o'clock last night, I ___ a report.", ["wrote", "was writing", "write"], 1, "Tại một thời điểm cụ thể trong quá khứ ('At 9 o'clock last night') việc đang diễn ra → was writing."],
      ["She ___ the bus, paid the driver and sat down.", ["got on", "was getting on", "gets on"], 0, "Chuỗi hành động nối tiếp nhau đã hoàn tất → quá khứ đơn: got on, paid, sat."],
    ],
  },
  "g-a2-compare": {
    vi: "So sánh hơn và so sánh nhất",
    uses: [
      ["So sánh hơn giữa hai người/vật", "My flat is smaller than yours.", "Căn hộ của tôi nhỏ hơn của bạn."],
      ["So sánh nhất trong một nhóm", "This is the most beautiful beach in the area.", "Đây là bãi biển đẹp nhất trong vùng."],
      ["So sánh bằng", "He is as tall as his father.", "Anh ấy cao bằng bố."],
    ],
    signals: "than (so sánh hơn); the … in/of, ever (so sánh nhất); as … as (so sánh bằng)",
    notes: [
      "Tính từ một âm tiết: -er/-est (cheap → cheaper → the cheapest). Tận cùng nguyên âm + phụ âm thì gấp đôi: big → bigger.",
      "Tính từ hai âm tiết tận cùng -y: đổi y → ier/iest (happy → happier → the happiest).",
      "Tính từ dài (từ hai âm tiết trở lên, trừ -y): more/the most (more interesting).",
      "Bất quy tắc: good – better – the best; bad – worse – the worst; far – further – the furthest.",
    ],
    mistakes: [
      ["She is more tall than me.", "She is taller than me.", "Tính từ ngắn dùng -er, không dùng more."],
      ["It's the most cheap hotel.", "It's the cheapest hotel.", "Tính từ ngắn dùng the -est."],
      ["This is more better.", "This is better.", "better đã là so sánh hơn, không thêm more."],
    ],
    why: [
      "Có 'than' → so sánh hơn. 'tall' là tính từ ngắn → taller.",
      "'I've ever seen' → so sánh nhất. good là bất quy tắc: good → better → the best. 'goodest' không tồn tại.",
      "'comfortable' là tính từ dài (4 âm tiết) → more comfortable than. Không thêm -er vào tính từ dài.",
      "bad là bất quy tắc: bad → worse → the worst. Có 'than' → worse. 'badder' không tồn tại.",
    ],
    more: [
      ["Hanoi is ___ than Da Lat in summer.", ["hotter", "hoter", "more hot"], 0, "hot: nguyên âm + phụ âm (o + t) → gấp đôi t rồi thêm -er: hotter."],
      ["This exercise is ___ than the last one.", ["easyer", "easier", "more easy"], 1, "Tính từ tận cùng -y → đổi y thành i rồi thêm -er: easier."],
      ["Mount Everest is ___ mountain in the world.", ["the highest", "higher", "the most high"], 0, "'in the world' → so sánh nhất với tính từ ngắn: the highest."],
      ["My new phone isn't as ___ as my old one.", ["expensive", "more expensive", "expensiver"], 0, "Cấu trúc so sánh bằng: as + tính từ nguyên dạng + as. Không dùng dạng so sánh hơn trong as … as."],
      ["Of all my friends, Lan is ___ .", ["the most friendly", "the friendliest", "friendlier"], 1, "'Of all my friends' → so sánh nhất. friendly tận cùng -y → the friendliest (the most friendly cũng gặp, nhưng dạng -iest tự nhiên hơn)."],
    ],
  },
  "g-a2-future": {
    vi: "will và be going to",
    uses: [
      ["will: quyết định ngay lúc nói", "It's cold. I'll close the window.", "Lạnh quá. Tôi sẽ đóng cửa sổ."],
      ["will: lời hứa, đề nghị giúp", "I'll help you with your bags.", "Tôi sẽ giúp bạn mang túi."],
      ["be going to: kế hoạch đã định trước", "We're going to buy a new car next month.", "Tháng sau chúng tôi định mua xe mới."],
      ["be going to: dự đoán có dấu hiệu trước mắt", "Look at those clouds. It's going to rain.", "Nhìn mây kìa. Trời sắp mưa."],
    ],
    signals: "I think, probably, I promise (will); plan, have booked, Look!, dấu hiệu nhìn thấy (be going to)",
    notes: [
      "will + V nguyên mẫu (không 'to'); be going to + V nguyên mẫu (cần am/is/are).",
      "Phủ định: won't = will not; I'm not going to …",
      "Kế hoạch đã sắp xếp cụ thể (đặt vé, hẹn giờ) cũng hay dùng hiện tại tiếp diễn: I'm meeting Lan at six.",
    ],
    mistakes: [
      ["I will to visit my parents.", "I will visit my parents.", "Sau will không có 'to'."],
      ["She going to study abroad.", "She is going to study abroad.", "be going to cần có am/is/are."],
      ["A: I've lost my pen. B: I'm going to lend you mine.", "B: I'll lend you mine.", "Đề nghị giúp đỡ nghĩ ra ngay lúc nói → will."],
    ],
    why: [
      "Điện thoại đang reo, người nói quyết định nghe máy ngay lúc đó → will.",
      "'We booked the tickets' → kế hoạch đã định trước → are going to.",
      "'Be careful!' → dự đoán dựa trên dấu hiệu trước mắt (sắp ngã) → are going to. 'will to' sai vì will không đi với to.",
    ],
    more: [
      ["I promise I ___ be late again.", ["won't", "am not going to", "don't"], 0, "Lời hứa → will/won't. 'I promise' là dấu hiệu quen thuộc của will."],
      ["She has bought paint. She ___ paint her room.", ["will", "is going to", "going to"], 1, "Đã mua sơn → kế hoạch đã chuẩn bị sẵn → is going to. 'going to' thiếu 'is'."],
      ["I think our team ___ win the match.", ["is going", "will", "are going to"], 1, "'I think' + dự đoán theo ý kiến cá nhân → will win."],
      ["A: We've run out of milk. B: Really? I ___ buy some.", ["'ll", "'m going to", "go to"], 0, "Vừa biết hết sữa, quyết định ngay → I'll buy some."],
      ["The sky is clear. It ___ be a lovely day.", ["is going to", "will to", "goes to"], 0, "Có dấu hiệu nhìn thấy (trời quang) → dự đoán bằng be going to."],
    ],
  },
  "g-a2-quantity": {
    vi: "Lượng từ some / any / much / many / a lot of",
    uses: [
      ["some: câu khẳng định, lời mời, lời đề nghị", "I bought some apples. Would you like some tea?", "Tôi mua vài quả táo. Bạn uống chút trà nhé?"],
      ["any: câu phủ định và câu hỏi", "There isn't any bread. Do you have any questions?", "Không còn chút bánh mì nào. Bạn có câu hỏi nào không?"],
      ["many + danh từ đếm được số nhiều", "How many students are there?", "Có bao nhiêu sinh viên?"],
      ["much + danh từ không đếm được", "We don't have much money.", "Chúng tôi không có nhiều tiền."],
    ],
    signals: "How many + N số nhiều; How much + N không đếm được / giá tiền; a lot of / lots of dùng được cho cả hai",
    notes: [
      "Danh từ không đếm được thường gặp: water, money, time, information, advice, furniture, news, homework.",
      "much/many hay dùng trong câu hỏi và phủ định; câu khẳng định thường dùng a lot of.",
      "a few + đếm được (vài), a little + không đếm được (một chút).",
    ],
    mistakes: [
      ["I have many homework.", "I have a lot of homework.", "homework không đếm được → không dùng many, không thêm -s."],
      ["Can you give me some informations?", "Can you give me some information?", "information không đếm được, không có dạng số nhiều."],
      ["How much people came?", "How many people came?", "people là danh từ đếm được số nhiều → many."],
    ],
    why: [
      "Câu hỏi → any. 'sugar' không đếm được nên không dùng many hay a.",
      "'people' là danh từ đếm được số nhiều → How many.",
      "'time' (thời gian) không đếm được, câu phủ định → much.",
      "Lời mời lịch sự (Would you like …?) dùng some dù là câu hỏi.",
    ],
    more: [
      ["There aren't ___ chairs in the room.", ["some", "any", "much"], 1, "Câu phủ định với danh từ đếm được số nhiều → any."],
      ["How ___ does this bag cost?", ["many", "much", "lot"], 1, "Hỏi giá tiền dùng How much."],
      ["She gave me ___ good advice.", ["a", "many", "some"], 2, "advice không đếm được, câu khẳng định → some. Không dùng 'a' hay 'many'."],
      ["I only have ___ friends in this city.", ["a few", "a little", "much"], 0, "friends đếm được số nhiều → a few (một vài)."],
      ["We need ___ eggs for this cake.", ["a lot of", "much", "any"], 0, "Câu khẳng định với danh từ đếm được số nhiều → a lot of. 'much' không đi với danh từ đếm được."],
    ],
  },
  "g-a2-modals": {
    vi: "Động từ khuyết thiếu can / must / have to / should",
    uses: [
      ["can: khả năng, xin phép", "Can I use your phone?", "Tôi dùng điện thoại của bạn được không?"],
      ["must: bắt buộc (người nói thấy cần)", "I must call my mum tonight.", "Tối nay tôi phải gọi cho mẹ."],
      ["have to: bắt buộc do quy định bên ngoài", "We have to wear a uniform at work.", "Chúng tôi phải mặc đồng phục ở chỗ làm."],
      ["should: lời khuyên", "You should see a doctor.", "Bạn nên đi khám bác sĩ."],
    ],
    signals: "mustn't = cấm; don't have to = không cần (không bắt buộc)",
    notes: [
      "Sau can, must, should dùng V nguyên mẫu không 'to', và không thêm -s (She can swim).",
      "have to chia theo chủ ngữ: She has to …, Do you have to …?",
      "Quá khứ của must/have to là had to.",
    ],
    mistakes: [
      ["She cans speak English.", "She can speak English.", "Động từ khuyết thiếu không thêm -s."],
      ["You should to rest.", "You should rest.", "Sau should không có 'to'."],
      ["You mustn't come tomorrow. It's a holiday.", "You don't have to come tomorrow.", "Nghỉ lễ = không cần đến (don't have to), chứ không phải bị cấm (mustn't)."],
    ],
    why: [
      "'It's forbidden' (bị cấm) → mustn't. 'don't have to' chỉ là không cần.",
      "Chủ nhật nên không bắt buộc đi làm → don't have to. 'can't to' sai cấu trúc.",
      "Lời khuyên khi thấy ai đó mệt → should.",
      "Hỏi về khả năng (biết bơi không) → Can you swim?",
    ],
    more: [
      ["Students ___ use their phones during the exam. It's against the rules.", ["mustn't", "don't have to", "shouldn't to"], 0, "Trái quy định → cấm → mustn't. 'shouldn't to' sai vì không có 'to'."],
      ["My sister ___ work on Saturdays. Her shop is open.", ["has to", "have to", "must to"], 0, "Bắt buộc do công việc; chủ ngữ số ít → has to."],
      ["You ___ bring food. We have plenty.", ["mustn't", "don't have to", "can't"], 1, "Không cần mang vì đã có nhiều → don't have to."],
      ["___ I open the window? It's hot.", ["Must", "Can", "Have"], 1, "Xin phép → Can I …?"],
      ["Yesterday I ___ stay late at the office.", ["must", "had to", "have to"], 1, "Quá khứ của sự bắt buộc → had to. must không có dạng quá khứ."],
    ],
  },

  // ==================== B1 ====================
  "g-b1-pp": {
    vi: "Hiện tại hoàn thành và quá khứ đơn",
    uses: [
      ["Hiện tại hoàn thành: kinh nghiệm (không nói khi nào)", "I've been to Thailand twice.", "Tôi đã đến Thái Lan hai lần."],
      ["Hiện tại hoàn thành: việc kéo dài đến nay", "She has lived here for ten years.", "Cô ấy sống ở đây được mười năm."],
      ["Hiện tại hoàn thành: kết quả còn ở hiện tại", "I've lost my keys, so I can't get in.", "Tôi làm mất chìa khóa nên không vào được."],
      ["Quá khứ đơn: thời điểm cụ thể đã qua", "I went to Thailand in 2022.", "Tôi đi Thái Lan năm 2022."],
    ],
    signals: "ever, never, already, yet, just, since, for, so far, recently (hoàn thành); yesterday, ago, last…, in + năm, when (quá khứ đơn)",
    notes: [
      "Có thời điểm đã qua cụ thể → quá khứ đơn. Không có, hoặc còn liên quan đến hiện tại → hiện tại hoàn thành.",
      "Hỏi 'When…?' luôn dùng quá khứ đơn: When did you arrive?",
      "been to = đã từng đến và đã về; gone to = đã đi và chưa về.",
    ],
    mistakes: [
      ["I have met him last week.", "I met him last week.", "'last week' là thời điểm cụ thể đã qua → quá khứ đơn."],
      ["When have you arrived?", "When did you arrive?", "Câu hỏi When luôn dùng quá khứ đơn."],
      ["I know her since 2019.", "I have known her since 2019.", "since + mốc → hiện tại hoàn thành."],
    ],
    why: [
      "Đếm số lần trải nghiệm tính đến nay, không có thời điểm → have seen.",
      "'yesterday' là thời điểm đã qua → quá khứ đơn: lost.",
      "'since 2019' → việc kéo dài đến nay → have worked.",
      "Hỏi về kinh nghiệm trong đời ('ever') → Have you ever eaten …?",
    ],
    more: [
      ["I ___ my homework. Can I go out now?", ["finished", "have finished", "finish"], 1, "Kết quả còn liên quan hiện tại (xong rồi nên giờ được đi chơi), không nêu thời điểm → have finished."],
      ["When ___ you start learning English?", ["have", "did", "do"], 1, "Câu hỏi 'When' → quá khứ đơn: did you start."],
      ["She ___ in Da Nang from 2015 to 2019.", ["has lived", "lived", "lives"], 1, "Khoảng thời gian đã chấm dứt hoàn toàn (from … to 2019) → quá khứ đơn: lived."],
      ["We ___ each other for ages.", ["knew", "have known", "know"], 1, "'for ages' + mối quan hệ còn tiếp tục đến nay → have known."],
      ["Tom isn't here. He ___ to the bank.", ["has been", "has gone", "went yesterday"], 1, "Tom đi rồi và chưa quay lại (isn't here) → has gone. 'has been' nghĩa là đã đi và đã về."],
    ],
  },
  "g-b1-cond": {
    vi: "Câu điều kiện loại 1 và loại 2",
    uses: [
      ["Loại 0: sự thật luôn đúng", "If you heat ice, it melts.", "Nếu đun nóng nước đá, nó sẽ tan."],
      ["Loại 1: có thể xảy ra ở hiện tại/tương lai", "If it rains tomorrow, we'll stay at home.", "Nếu mai trời mưa, chúng tôi sẽ ở nhà."],
      ["Loại 2: giả định, không có thật ở hiện tại", "If I had a car, I would drive to work.", "Nếu tôi có ô tô, tôi sẽ lái xe đi làm."],
      ["Loại 2: lời khuyên", "If I were you, I'd apologise.", "Nếu tôi là bạn, tôi sẽ xin lỗi."],
    ],
    signals: "unless = if … not; as long as / provided that = miễn là",
    notes: [
      "Loại 1: If + hiện tại đơn, will + V. KHÔNG dùng will ngay sau if.",
      "Loại 2: If + quá khứ đơn, would/could/might + V. 'be' dùng were cho mọi ngôi (If I were…).",
      "Vế if đứng sau thì không cần dấu phẩy: We'll stay home if it rains.",
    ],
    mistakes: [
      ["If it will rain, I will stay home.", "If it rains, I will stay home.", "Không dùng will trong vế if."],
      ["If I have a lot of money, I would buy a house.", "If I had a lot of money, I would buy a house.", "Vế sau có would → loại 2 → vế if dùng quá khứ đơn."],
      ["Unless you don't hurry, you'll be late.", "Unless you hurry, you'll be late.", "unless đã mang nghĩa phủ định (= if not), không thêm don't."],
    ],
    why: [
      "Việc có thể xảy ra (học chăm thì đỗ) → loại 1: If + hiện tại đơn, will + V → will pass.",
      "'If I … you' → lời khuyên giả định → loại 2 với be: were (dùng cho mọi ngôi).",
      "Vế if dùng quá khứ đơn ('had more time') → loại 2 → would learn.",
      "'won' là quá khứ đơn trong vế if → loại 2 → would.",
    ],
    more: [
      ["If you ___ water to 100°C, it boils.", ["heat", "will heat", "heated"], 0, "Sự thật khoa học → loại 0: If + hiện tại đơn, hiện tại đơn."],
      ["I'll call you if I ___ any news.", ["will get", "get", "got"], 1, "Vế if của loại 1 dùng hiện tại đơn, không dùng will → get."],
      ["If I ___ his number, I would call him.", ["know", "knew", "will know"], 1, "Vế sau 'would call' → loại 2 → vế if dùng quá khứ: knew (thực tế là không biết số)."],
      ["You won't pass ___ you study harder.", ["if", "unless", "when"], 1, "unless = if … not: Bạn sẽ không đỗ nếu không học chăm hơn."],
      ["If she ___ more confident, she would speak up in meetings.", ["is", "were", "will be"], 1, "Loại 2 giả định trái với hiện tại (thực tế cô ấy không tự tin) → were."],
    ],
  },
  "g-b1-passive": {
    vi: "Câu bị động",
    uses: [
      ["Không biết hoặc không quan trọng ai làm", "My bike was stolen last night.", "Xe đạp của tôi bị lấy trộm tối qua."],
      ["Nhấn mạnh đối tượng chịu tác động", "This bridge was built in 1920.", "Cây cầu này được xây năm 1920."],
      ["Văn phong trang trọng, khoa học, thông báo", "Passengers are requested to remain seated.", "Đề nghị hành khách ngồi yên tại chỗ."],
    ],
    signals: "by + người/vật thực hiện (chỉ thêm khi cần thiết)",
    notes: [
      "Công thức chung: S + be (chia theo thì) + V3. Thì của câu thể hiện ở 'be'.",
      "Hiện tại đơn: is/are done · Quá khứ: was/were done · Hiện tại hoàn thành: has/have been done · Tương lai: will be done · Tiếp diễn: is being done · Khuyết thiếu: can/must be done.",
      "Chỉ động từ có tân ngữ mới chuyển được sang bị động (không nói 'It was happened').",
    ],
    mistakes: [
      ["The accident was happened yesterday.", "The accident happened yesterday.", "happen không có tân ngữ nên không dùng bị động."],
      ["The room is clean every day.", "The room is cleaned every day.", "Bị động cần V3 (cleaned), không phải tính từ."],
      ["The letter was wrote by him.", "The letter was written by him.", "Dùng V3: write – wrote – written."],
    ],
    why: [
      "Thư được giao (không quan trọng ai giao), việc lặp lại mỗi sáng → bị động hiện tại đơn: are delivered.",
      "'by the children' + 'yesterday' → bị động quá khứ đơn: was broken.",
      "Bệnh viện sẽ được xây (bệnh viện không tự xây) → bị động tương lai: will be built.",
      "'at the moment' → bị động tiếp diễn: is being + V3 → is being repaired.",
    ],
    more: [
      ["English ___ in many countries.", ["speaks", "is spoken", "is speaking"], 1, "Tiếng Anh được nói (ai nói không quan trọng), sự thật chung → is spoken."],
      ["The results ___ already ___ .", ["have / announced", "have / been announced", "are / announcing"], 1, "'already' → hiện tại hoàn thành bị động: have been + V3."],
      ["This form must ___ in black ink.", ["complete", "be completed", "completed"], 1, "Sau động từ khuyết thiếu, bị động là: must be + V3."],
      ["The thief ___ by the police last night.", ["caught", "was caught", "is caught"], 1, "Tên trộm bị bắt, 'last night' → bị động quá khứ: was caught."],
      ["The meeting ___ next Monday.", ["will hold", "will be held", "is holding"], 1, "Cuộc họp được tổ chức (không tự tổ chức), tương lai → will be held (hold – held – held)."],
    ],
  },
  "g-b1-usedto": {
    vi: "used to / be used to / get used to",
    uses: [
      ["used to + V: thói quen trong quá khứ, nay không còn", "I used to smoke, but I gave up.", "Tôi từng hút thuốc nhưng đã bỏ."],
      ["be used to + V-ing/N: đã quen với", "I'm used to getting up early.", "Tôi đã quen dậy sớm."],
      ["get used to + V-ing/N: dần dần quen với", "You'll get used to the weather.", "Bạn sẽ dần quen với thời tiết."],
    ],
    signals: "Phủ định/câu hỏi của used to: didn't use to / Did you use to …?",
    notes: [
      "Chữ 'to' trong be/get used to là giới từ → sau nó là V-ing hoặc danh từ.",
      "used to chỉ nói về quá khứ; hiện tại dùng usually (I usually walk to work).",
      "would + V cũng diễn tả thói quen lặp lại trong quá khứ (không dùng cho trạng thái).",
    ],
    mistakes: [
      ["I am used to get up early.", "I am used to getting up early.", "be used to + V-ing."],
      ["I use to play football when I was young.", "I used to play football when I was young.", "Khẳng định quá khứ: used to (có -d)."],
      ["Did you used to live here?", "Did you use to live here?", "Sau did dùng use (không -d)."],
    ],
    why: [
      "Thói quen thời thơ ấu, nay không còn → used to + V nguyên mẫu: used to play.",
      "'be used to' (đã quen với) + V-ing → working.",
      "Câu hỏi với did → use to (không có -d, vì did đã mang dấu hiệu quá khứ).",
      "'It took me a month' → quá trình dần quen → get used to + V-ing.",
    ],
    more: [
      ["There ___ be a cinema here, but now it's a bank.", ["used to", "is used to", "gets used to"], 0, "Tình trạng trong quá khứ nay không còn → used to be."],
      ["He isn't used to ___ spicy food.", ["eat", "eating", "ate"], 1, "be used to + V-ing → eating."],
      ["I didn't ___ like vegetables, but now I love them.", ["used to", "use to", "using to"], 1, "Phủ định với didn't → use to (không -d)."],
      ["Moving to the city was hard, but I soon ___ the noise.", ["used to", "got used to", "use to"], 1, "Quá trình dần quen với tiếng ồn → got used to + danh từ."],
      ["She ___ living alone now, so she doesn't feel lonely.", ["used to", "is used to", "use to"], 1, "Trạng thái đã quen ở hiện tại ('now') → is used to + V-ing."],
    ],
  },
  "g-b1-relative": {
    vi: "Mệnh đề quan hệ",
    uses: [
      ["who: thay cho người", "The woman who lives next door is a doctor.", "Người phụ nữ sống cạnh nhà là bác sĩ."],
      ["which: thay cho vật", "The phone which I bought is very fast.", "Chiếc điện thoại tôi mua rất nhanh."],
      ["where: thay cho nơi chốn", "This is the café where we first met.", "Đây là quán cà phê nơi chúng tôi gặp nhau lần đầu."],
      ["whose: sở hữu", "I know a man whose son is a singer.", "Tôi biết một người đàn ông có con trai là ca sĩ."],
    ],
    signals: "that thay được who/which trong mệnh đề xác định (không có dấu phẩy)",
    notes: [
      "Có thể bỏ đại từ quan hệ khi nó là tân ngữ: The book (that) I read was great.",
      "Mệnh đề không xác định (có dấu phẩy) bổ sung thông tin, không dùng 'that': My mother, who is 60, still works.",
      "Không lặp lại đại từ trong mệnh đề quan hệ: The man who I met him … là sai.",
    ],
    mistakes: [
      ["The man which called you is my boss.", "The man who called you is my boss.", "Người → who (hoặc that)."],
      ["This is the book that I told you about it.", "This is the book that I told you about.", "Đại từ quan hệ đã thay cho 'the book', không thêm 'it'."],
      ["Hanoi, that is the capital, is beautiful.", "Hanoi, which is the capital, is beautiful.", "Mệnh đề có dấu phẩy không dùng that."],
    ],
    why: [
      "'The man' là người, làm chủ ngữ cho 'called' → who.",
      "'the book' là vật → which (hoặc that).",
      "'the hotel' là nơi chốn, và mệnh đề 'we stayed' đã đủ chủ ngữ – động từ → where (= in which).",
      "'a friend ___ father' → quan hệ sở hữu (bố của người bạn) → whose.",
    ],
    more: [
      ["Do you know the girl ___ is talking to Nam?", ["which", "who", "whose"], 1, "'the girl' là người, làm chủ ngữ cho 'is talking' → who."],
      ["The town ___ I grew up has changed a lot.", ["which", "where", "who"], 1, "Nơi chốn, sau đó là mệnh đề đủ 'I grew up' → where."],
      ["The laptop ___ I bought last week is already broken.", ["who", "which", "where"], 1, "Vật (laptop) làm tân ngữ cho 'bought' → which (cũng có thể bỏ hẳn)."],
      ["My brother, ___ lives in Canada, is visiting us.", ["that", "who", "which"], 1, "Mệnh đề có dấu phẩy (không xác định) về người → who, không dùng that."],
      ["She's the author ___ books have sold millions of copies.", ["who", "whose", "which"], 1, "'sách của tác giả' → sở hữu → whose + danh từ."],
    ],
  },
  "g-b1-gerund": {
    vi: "Danh động từ (V-ing) hay động từ nguyên mẫu có 'to'",
    uses: [
      ["V-ing sau: enjoy, avoid, finish, mind, suggest, keep, practise, consider", "I enjoy cooking.", "Tôi thích nấu ăn."],
      ["to V sau: want, decide, hope, plan, agree, promise, refuse, learn, need", "She decided to leave.", "Cô ấy quyết định rời đi."],
      ["V-ing sau giới từ (in, at, of, about, without, before, after)", "He left without saying goodbye.", "Anh ấy đi mà không chào."],
      ["V-ing làm chủ ngữ", "Swimming is good for your health.", "Bơi tốt cho sức khỏe."],
    ],
    signals: "look forward to + V-ing (to là giới từ)",
    notes: [
      "Một số động từ đổi nghĩa: stop doing (dừng việc đang làm) / stop to do (dừng lại để làm việc khác); remember doing (nhớ đã làm) / remember to do (nhớ phải làm).",
      "like, love, hate, start, begin đi được với cả hai mà nghĩa gần như không đổi.",
      "would like + to V: I'd like to go.",
    ],
    mistakes: [
      ["I'm looking forward to meet you.", "I'm looking forward to meeting you.", "'to' trong look forward to là giới từ → V-ing."],
      ["She suggested to go out.", "She suggested going out.", "suggest + V-ing."],
      ["I want going home.", "I want to go home.", "want + to V."],
    ],
    why: [
      "enjoy luôn đi với V-ing → listening.",
      "decide đi với to V → to buy.",
      "'Would you mind' + V-ing → opening.",
      "Sau giới từ (in) luôn là V-ing → learning.",
    ],
    more: [
      ["He promised ___ me with the project.", ["helping", "to help", "help"], 1, "promise + to V → to help."],
      ["Have you finished ___ the report?", ["to write", "writing", "write"], 1, "finish + V-ing → writing."],
      ["Remember ___ the door when you leave.", ["locking", "to lock", "lock"], 1, "remember to do = nhớ phải làm (việc chưa làm) → to lock."],
      ["She's good at ___ people feel welcome.", ["make", "to make", "making"], 2, "Sau giới từ 'at' → V-ing: making."],
      ["We should avoid ___ during rush hour.", ["to travel", "travelling", "travel"], 1, "avoid + V-ing → travelling."],
    ],
  },

  // ==================== B2 ====================
  "g-b2-cond3": {
    vi: "Câu điều kiện loại 3 và câu điều kiện hỗn hợp",
    uses: [
      ["Loại 3: giả định trái với quá khứ", "If I had left earlier, I wouldn't have missed the train.", "Nếu tôi đi sớm hơn thì đã không lỡ tàu."],
      ["Loại 3: tiếc nuối, trách móc", "If you had told me, I could have helped.", "Nếu bạn nói với tôi thì tôi đã có thể giúp."],
      ["Hỗn hợp: điều kiện quá khứ → kết quả hiện tại", "If I had studied medicine, I would be a doctor now.", "Nếu hồi đó tôi học y thì giờ đã là bác sĩ."],
    ],
    signals: "would have + V3 (kết quả trong quá khứ); would + V + now (kết quả ở hiện tại)",
    notes: [
      "Loại 3: If + had + V3, would/could/might + have + V3.",
      "Viết tắt dễ nhầm: 'd = had (trong vế if) hoặc would (trong vế chính).",
      "Đảo ngữ trang trọng: Had I known… = If I had known…",
    ],
    mistakes: [
      ["If I would have known, I would have come.", "If I had known, I would have come.", "Vế if của loại 3 dùng had + V3, không dùng would have."],
      ["If she had studied, she would pass.", "If she had studied, she would have passed.", "Kết quả cũng ở quá khứ → would have + V3."],
      ["If I had taken the job, I would have lived in Hanoi now.", "…, I would be living in Hanoi now.", "Có 'now' → kết quả hiện tại → would + V (hỗn hợp)."],
    ],
    why: [
      "Vế if 'had known' → loại 3 → vế chính would have + V3: would have helped.",
      "Vế chính 'would have arrived' → loại 3 → vế if had + V3: had caught.",
      "Điều kiện quá khứ (had saved) nhưng kết quả ở hiện tại ('now') → câu hỗn hợp: would be.",
    ],
    more: [
      ["If it hadn't rained, we ___ the match.", ["would win", "would have won", "will win"], 1, "Giả định trái với quá khứ (thực tế trời đã mưa) → would have won."],
      ["If I ___ harder at school, I'd have a better job now.", ["worked", "had worked", "would work"], 1, "Điều kiện trong quá khứ (hồi đi học) → had worked; kết quả hiện tại ('now') → hỗn hợp."],
      ["She ___ the accident if she had been more careful.", ["could avoid", "could have avoided", "can avoid"], 1, "Tai nạn đã xảy ra trong quá khứ → could have avoided."],
      ["If you had set an alarm, you ___ late this morning.", ["wouldn't be", "wouldn't have been", "won't be"], 1, "'this morning' đã qua → kết quả quá khứ → wouldn't have been."],
      ["___ I known you were ill, I would have visited you.", ["If", "Had", "Should"], 1, "Đảo ngữ của loại 3: Had + S + V3 = If + S + had + V3."],
    ],
  },
  "g-b2-reported": {
    vi: "Câu tường thuật",
    uses: [
      ["Tường thuật câu kể", "\"I'm tired,\" she said. → She said (that) she was tired.", "Cô ấy nói rằng cô ấy mệt."],
      ["Tường thuật câu hỏi Yes/No", "\"Are you free?\" → He asked if I was free.", "Anh ấy hỏi tôi có rảnh không."],
      ["Tường thuật câu hỏi Wh-", "\"Where do you work?\" → She asked where I worked.", "Cô ấy hỏi tôi làm ở đâu."],
      ["Tường thuật mệnh lệnh, yêu cầu", "\"Close the door.\" → He told me to close the door.", "Anh ấy bảo tôi đóng cửa."],
    ],
    signals: "say (không cần tân ngữ) / tell + người; ask + if/whether/wh-",
    notes: [
      "Lùi thì: hiện tại → quá khứ; quá khứ/hiện tại hoàn thành → quá khứ hoàn thành; will → would; can → could; must → had to.",
      "Đổi trạng từ: now → then; today → that day; tomorrow → the next day; yesterday → the day before; here → there; this → that.",
      "Câu hỏi tường thuật dùng trật tự câu khẳng định (S + V), không đảo trợ động từ, không có dấu hỏi.",
    ],
    mistakes: [
      ["She asked me where did I live.", "She asked me where I lived.", "Câu hỏi tường thuật không đảo trợ động từ."],
      ["He said me that he was busy.", "He told me that he was busy.", "say không đi trực tiếp với người; dùng tell + người."],
      ["She told me don't be late.", "She told me not to be late.", "Mệnh lệnh phủ định: tell sb not to + V."],
    ],
    why: [
      "will lùi thành would → would call. Đại từ 'you' đổi thành 'me' theo người nghe.",
      "Hiện tại hoàn thành (have finished) lùi thành quá khứ hoàn thành → had finished.",
      "Câu hỏi tường thuật dùng trật tự khẳng định S + V và lùi thì → where I lived (không 'did I live').",
    ],
    more: [
      ["\"I can swim,\" he said. → He said he ___ swim.", ["can", "could", "will"], 1, "can lùi thành could."],
      ["\"Do you like jazz?\" she asked. → She asked me ___ I liked jazz.", ["that", "if", "do"], 1, "Câu hỏi Yes/No tường thuật dùng if/whether."],
      ["\"Don't touch it!\" → She told the children ___ it.", ["don't touch", "not to touch", "not touching"], 1, "Mệnh lệnh phủ định → tell + người + not to + V."],
      ["\"I'll see you tomorrow.\" → He said he would see me ___ .", ["tomorrow", "the next day", "yesterday"], 1, "tomorrow đổi thành the next day (the following day) khi tường thuật."],
      ["He asked me what time the film ___ .", ["starts", "started", "did start"], 1, "Lùi thì hiện tại đơn → quá khứ đơn, trật tự khẳng định → started."],
    ],
  },
  "g-b2-wish": {
    vi: "Câu ước với wish / If only",
    uses: [
      ["Ước trái với hiện tại: wish + quá khứ đơn", "I wish I lived closer to work.", "Ước gì tôi sống gần chỗ làm hơn."],
      ["Ước trái với quá khứ (tiếc nuối): wish + had + V3", "I wish I hadn't said that.", "Giá mà tôi đã không nói câu đó."],
      ["Phàn nàn, mong người khác thay đổi: wish + would + V", "I wish you would stop interrupting.", "Ước gì bạn thôi ngắt lời."],
      ["If only: nghĩa như wish nhưng mạnh hơn", "If only I had more time!", "Giá mà tôi có thêm thời gian!"],
    ],
    signals: "now, at the moment (hiện tại) · yesterday, last…, then (quá khứ)",
    notes: [
      "'be' sau wish dùng were cho mọi ngôi: I wish I were taller (was cũng dùng trong văn nói).",
      "Không dùng 'wish + would' cho chính mình: I wish I would… là sai; dùng I wish I could…",
      "Với mong muốn có thể xảy ra, dùng hope: I hope you pass the exam.",
    ],
    mistakes: [
      ["I wish I have a car.", "I wish I had a car.", "Ước ở hiện tại → lùi về quá khứ đơn."],
      ["I wish I didn't eat so much last night.", "I wish I hadn't eaten so much last night.", "Tiếc nuối về quá khứ → had + V3."],
      ["I wish you pass the exam.", "I hope you pass the exam.", "Mong điều có thể xảy ra → hope, không dùng wish."],
    ],
    why: [
      "Ước trái với hiện tại (thực tế là không có nhiều thời gian rảnh) → quá khứ đơn: had.",
      "'It was a waste of money' → tiếc về việc đã làm trong quá khứ → hadn't bought.",
      "Phàn nàn về hành vi của người khác, mong họ thay đổi → wouldn't make.",
    ],
    more: [
      ["I wish I ___ speak Japanese.", ["can", "could", "would"], 1, "Ước có khả năng ở hiện tại → could."],
      ["If only I ___ to your advice last year!", ["listened", "had listened", "would listen"], 1, "Tiếc nuối về quá khứ ('last year') → had listened."],
      ["She wishes she ___ a bit taller.", ["is", "were", "will be"], 1, "Ước trái với hiện tại với 'be' → were."],
      ["I wish it ___ raining. I want to go out.", ["would stop", "stops", "had stopped"], 0, "Mong một tình huống thay đổi (bực mình vì mưa) → would stop."],
      ["I ___ you have a safe journey.", ["wish", "hope", "would"], 1, "Mong điều có thể xảy ra → hope + hiện tại đơn."],
    ],
  },
  "g-b2-deduction": {
    vi: "Động từ khuyết thiếu chỉ sự suy đoán",
    uses: [
      ["must: gần như chắc chắn đúng", "She's been working all day. She must be exhausted.", "Cô ấy làm cả ngày. Chắc hẳn cô ấy kiệt sức."],
      ["might / may / could: có thể (khoảng 50%)", "He might be stuck in traffic.", "Có thể anh ấy bị kẹt xe."],
      ["can't: gần như chắc chắn không", "That can't be true!", "Điều đó không thể là thật!"],
      ["Suy đoán về quá khứ: modal + have + V3", "They must have left already.", "Chắc hẳn họ đã đi rồi."],
    ],
    signals: "Dựa vào bằng chứng: the lights are off, the ground is wet, he isn't answering…",
    notes: [
      "Trái nghĩa của must (suy đoán) là can't, KHÔNG phải mustn't (mustn't = cấm).",
      "Suy đoán việc đang diễn ra: must/might + be + V-ing (He must be sleeping).",
      "could have + V3 còn có nghĩa 'lẽ ra đã có thể' (You could have told me!).",
    ],
    mistakes: [
      ["He mustn't be at home. His car is gone.", "He can't be at home. His car is gone.", "Suy đoán chắc chắn không → can't."],
      ["She must has forgotten.", "She must have forgotten.", "Sau modal luôn dùng have (không has)."],
      ["They might went home.", "They might have gone home.", "Suy đoán về quá khứ: might have + V3."],
    ],
    why: [
      "Đèn tắt là bằng chứng rõ ràng → gần như chắc chắn họ đi vắng → must.",
      "Anh ấy đang ở Tokyo → không thể là John → can't.",
      "Không chắc lắm (có thể để quên ở chỗ làm) và nói về quá khứ → might have + V3.",
      "Mặt đất ướt là bằng chứng rõ ràng về việc đã xảy ra đêm qua → must have rained.",
    ],
    more: [
      ["You've been travelling all day. You ___ be tired.", ["must", "can't", "mustn't"], 0, "Bằng chứng (đi cả ngày) → gần như chắc chắn → must."],
      ["She ___ be at work. It's Sunday.", ["must", "can't", "might have"], 1, "Chủ nhật nên gần như chắc chắn không đi làm → can't."],
      ["I'm not sure where Tom is. He ___ be in the library.", ["must", "might", "can't"], 1, "Không chắc ('I'm not sure') → might."],
      ["He didn't answer my call. He ___ asleep.", ["must have been", "must be", "can't have"], 0, "Suy đoán về việc đã qua (lúc gọi) với 'be' → must have been."],
      ["They ___ seen the film. They didn't know the ending.", ["must have", "can't have", "might"], 1, "Không biết kết phim → chắc chắn chưa xem → can't have seen."],
    ],
  },
  "g-b2-passive-adv": {
    vi: "Bị động nâng cao và cấu trúc nhờ/thuê người làm",
    uses: [
      ["It is said/believed/reported that + mệnh đề", "It is believed that the painting is fake.", "Người ta tin rằng bức tranh là đồ giả."],
      ["S + is said/thought + to V", "He is thought to be the richest man in town.", "Người ta cho rằng ông ấy giàu nhất thị trấn."],
      ["S + is said + to have V3 (việc đã xảy ra trước)", "She is said to have won many prizes.", "Người ta nói cô ấy đã giành nhiều giải."],
      ["have/get + vật + V3: nhờ/thuê người khác làm", "I had my hair cut yesterday.", "Hôm qua tôi đi cắt tóc."],
    ],
    signals: "say, believe, think, report, expect, know, consider",
    notes: [
      "get something done thân mật hơn have something done.",
      "have something done còn dùng cho việc không may xảy ra: He had his phone stolen.",
      "Dùng to have + V3 khi việc được nói tới xảy ra trước thời điểm nói/tin.",
    ],
    mistakes: [
      ["I cut my hair at the salon.", "I had my hair cut at the salon.", "Thợ cắt cho bạn → dùng have + vật + V3."],
      ["He is said to be won the prize.", "He is said to have won the prize.", "Việc đã xảy ra → to have + V3."],
      ["It is said he to be rich.", "It is said that he is rich. / He is said to be rich.", "Chọn một trong hai cấu trúc, không trộn lẫn."],
    ],
    why: [
      "Thuê người rửa xe định kỳ → have + vật + V3: have my car washed.",
      "S + is said + to V → to be.",
      "It + is + V3 (reported) + that… → is reported.",
      "get + vật + V3 → painted.",
    ],
    more: [
      ["We need to get the roof ___ before winter.", ["repair", "repaired", "repairing"], 1, "get + vật + V3 → repaired (thuê thợ sửa)."],
      ["The suspect is believed ___ the country last week.", ["to leave", "to have left", "leaving"], 1, "Việc rời đi đã xảy ra trước ('last week') → to have left."],
      ["___ that prices will rise again.", ["It is expected", "It expects", "It is expecting"], 0, "Cấu trúc It + is + V3 + that… → It is expected."],
      ["She had her bag ___ on the train.", ["steal", "stolen", "stole"], 1, "have + vật + V3 cho việc không may xảy ra → stolen."],
      ["The castle is thought ___ over 800 years old.", ["being", "to be", "be"], 1, "S + is thought + to V (trạng thái hiện tại) → to be."],
    ],
  },

  // ==================== C1 ====================
  "g-c1-inversion": {
    vi: "Đảo ngữ để nhấn mạnh",
    uses: [
      ["Trạng từ phủ định đầu câu: Never, Rarely, Seldom, Little", "Never have I seen such a beautiful sunset.", "Chưa bao giờ tôi thấy hoàng hôn đẹp như vậy."],
      ["Not only … but also", "Not only is she talented, but she is also kind.", "Cô ấy không chỉ tài năng mà còn tốt bụng."],
      ["Hardly/Scarcely … when; No sooner … than", "No sooner had I sat down than the phone rang.", "Tôi vừa ngồi xuống thì điện thoại reo."],
      ["Only + trạng ngữ (Only then, Only after…, Only when…)", "Only when I got home did I realise I'd lost my keys.", "Chỉ khi về đến nhà tôi mới nhận ra đã mất chìa khóa."],
    ],
    signals: "Under no circumstances, At no time, Not until, In no way, So + adj … that",
    notes: [
      "Cấu trúc: Trạng từ + trợ động từ + S + V. Nếu câu gốc không có trợ động từ thì mượn do/does/did.",
      "Với Only after/Not until + mệnh đề, đảo ngữ xảy ra ở mệnh đề chính (vế sau).",
      "Đảo ngữ mang tính trang trọng, thường gặp trong văn viết, bài phát biểu.",
    ],
    mistakes: [
      ["Never I have seen this.", "Never have I seen this.", "Sau trạng từ phủ định đầu câu phải đảo trợ động từ lên trước chủ ngữ."],
      ["Rarely we go out.", "Rarely do we go out.", "Không có trợ động từ → mượn do/does/did."],
      ["Only when he left I realised.", "Only when he left did I realise.", "Đảo ngữ ở mệnh đề chính sau 'Only when + mệnh đề'."],
    ],
    why: [
      "Rarely đứng đầu → đảo ngữ; câu gốc 'we see' không có trợ động từ → mượn do: do we see.",
      "No sooner … than dùng với quá khứ hoàn thành đảo ngữ → had we arrived.",
      "Not only đứng đầu → đảo 'be' lên trước chủ ngữ → was she.",
      "Only after + N đứng đầu → đảo ngữ ở mệnh đề chính → did I realise.",
    ],
    more: [
      ["Little ___ that the surprise party was for her.", ["she knew", "did she know", "knew she"], 1, "Little (hầu như không) đầu câu → đảo ngữ với trợ động từ did: did she know."],
      ["Under no circumstances ___ the door be left unlocked.", ["should", "you should", "must you not"], 0, "Under no circumstances đầu câu → đảo trợ động từ: should the door be left."],
      ["Hardly had we started eating ___ the guests arrived.", ["than", "when", "that"], 1, "Hardly … when (còn No sooner … than)."],
      ["Not until I moved abroad ___ how much I missed home.", ["I understood", "did I understand", "I did understand"], 1, "Not until + mệnh đề → đảo ngữ ở mệnh đề chính: did I understand."],
      ["So loud ___ that we couldn't hear each other.", ["the music was", "was the music", "did the music"], 1, "So + tính từ đầu câu → đảo 'be': was the music."],
    ],
  },
  "g-c1-cleft": {
    vi: "Câu chẻ (nhấn mạnh)",
    uses: [
      ["It is/was + phần nhấn mạnh + that/who …", "It was Lan who broke the vase.", "Chính Lan là người làm vỡ bình."],
      ["What + mệnh đề + is/was + phần nhấn mạnh", "What I need is a long holiday.", "Điều tôi cần là một kỳ nghỉ dài."],
      ["All (that) + mệnh đề + is/was …", "All I want is some sleep.", "Tất cả những gì tôi muốn là được ngủ."],
      ["The reason why / The thing that …", "The reason why I called is to apologise.", "Lý do tôi gọi là để xin lỗi."],
    ],
    signals: "Dùng khi muốn sửa thông tin sai hoặc làm nổi bật ý chính",
    notes: [
      "Nhấn mạnh người: It was + người + who/that…; nhấn mạnh vật, thời gian, nơi chốn: It was … that…",
      "Câu What… động từ 'be' thường chia số ít: What we need is more time.",
      "What … do is + V nguyên mẫu: What you should do is call her.",
    ],
    mistakes: [
      ["What I need it is time.", "What I need is time.", "Không thêm 'it' trước is."],
      ["It was in 2010 when we met.", "It was in 2010 that we met.", "Câu chẻ It was … dùng that (kể cả với thời gian)."],
      ["That I want is a coffee.", "What I want is a coffee.", "Câu chẻ dạng này bắt đầu bằng What."],
    ],
    why: [
      "'___ I really want' đứng làm chủ ngữ = 'Điều mà tôi thực sự muốn' → What.",
      "Câu chẻ It was + thời gian + that … → that.",
      "Nhấn mạnh người (my brother) → who (hoặc that).",
      "'What annoys me' là một mệnh đề làm chủ ngữ, tính như số ít → is.",
    ],
    more: [
      ["It was the manager ___ made the final decision.", ["which", "who", "what"], 1, "Nhấn mạnh người → who (hoặc that)."],
      ["___ you need to do is fill in this form.", ["That", "What", "Which"], 1, "Mệnh đề chủ ngữ 'điều bạn cần làm' → What."],
      ["It's not the price ___ worries me, it's the quality.", ["what", "that", "who"], 1, "Nhấn mạnh vật (the price) → that."],
      ["All I did ___ ask a simple question.", ["is", "was", "were"], 1, "Câu ở quá khứ ('did') → was. All I did was + V nguyên mẫu."],
      ["The reason ___ I'm late is the traffic.", ["why", "what", "because"], 0, "The reason why … is … = Lý do mà … là …"],
    ],
  },
  "g-c1-participle": {
    vi: "Mệnh đề phân từ (rút gọn mệnh đề)",
    uses: [
      ["V-ing: hai hành động cùng lúc, chủ động", "Walking home, I met an old friend.", "Trên đường đi bộ về, tôi gặp một người bạn cũ."],
      ["Having + V3: hành động xảy ra trước", "Having finished the test, she left the room.", "Làm bài xong, cô ấy rời phòng."],
      ["V3: nghĩa bị động", "Built in 1900, the house is very old.", "Được xây năm 1900, ngôi nhà rất cũ."],
      ["Rút gọn mệnh đề quan hệ", "The man standing over there is my boss.", "Người đàn ông đứng đằng kia là sếp tôi."],
    ],
    signals: "Not + V-ing cho dạng phủ định (Not knowing…)",
    notes: [
      "Chủ ngữ ngầm của mệnh đề phân từ phải trùng với chủ ngữ mệnh đề chính.",
      "Sai kinh điển (dangling participle): 'Walking down the street, the rain started' (cơn mưa không đi bộ).",
      "Dùng trong văn viết để câu gọn và trang trọng hơn.",
    ],
    mistakes: [
      ["Finishing the work, the computer was turned off.", "Having finished the work, I turned off the computer.", "Chủ ngữ hai vế phải cùng một người thực hiện."],
      ["Writing in 1850, the novel is still popular.", "Written in 1850, the novel is still popular.", "Cuốn tiểu thuyết được viết → nghĩa bị động → V3."],
      ["Don't knowing the answer, he kept quiet.", "Not knowing the answer, he kept quiet.", "Phủ định: Not + V-ing."],
    ],
    why: [
      "Gửi email xong TRƯỚC rồi mới gập máy → Having + V3: Having sent.",
      "Cuốn sách ĐƯỢC viết bằng tiếng Anh đơn giản → nghĩa bị động → V3: Written.",
      "Tôi đang đi bộ thì thấy bạn (cùng lúc, chủ động) → Walking.",
      "Phủ định của mệnh đề phân từ: Not + V-ing → knowing.",
    ],
    more: [
      ["___ by the noise, the baby started crying.", ["Waking", "Woken", "Having woken"], 1, "Em bé BỊ tiếng ồn đánh thức → bị động → V3: Woken."],
      ["___ all her money, she had to walk home.", ["Spending", "Having spent", "Spent"], 1, "Tiêu hết tiền TRƯỚC, rồi mới phải đi bộ về → Having spent."],
      ["The students ___ the exam will receive a certificate.", ["passing", "passed", "having passing"], 0, "Rút gọn mệnh đề quan hệ chủ động (who pass) → passing."],
      ["___ carefully, the plan could work.", ["Managing", "Managed", "Having managing"], 1, "Kế hoạch ĐƯỢC quản lý cẩn thận → bị động → Managed."],
      ["___ the instructions, I couldn't assemble the desk.", ["Not understanding", "Not understood", "Don't understand"], 0, "Lý do (vì không hiểu), chủ ngữ 'I' chủ động → Not understanding."],
    ],
  },
  "g-c1-formal-cond": {
    vi: "Câu điều kiện trang trọng và đảo ngữ",
    uses: [
      ["Should + S + V (= If + S + V, loại 1)", "Should you have any questions, please contact us.", "Nếu có câu hỏi, xin liên hệ với chúng tôi."],
      ["Were + S + to V / Were + S … (= loại 2)", "Were I in charge, I would change the rules.", "Nếu tôi là người phụ trách, tôi sẽ đổi quy định."],
      ["Had + S + V3 (= loại 3)", "Had we left earlier, we would have caught the train.", "Nếu chúng tôi đi sớm hơn thì đã kịp tàu."],
      ["But for / Without + N (= nếu không có)", "But for your help, I would have failed.", "Nếu không có sự giúp đỡ của bạn, tôi đã thất bại."],
    ],
    signals: "provided (that), providing, as long as, on condition that, supposing, in case",
    notes: [
      "Khi đảo ngữ, bỏ 'if'. Phủ định: Had I not known… (không viết Hadn't I known…).",
      "in case = phòng khi (không phải 'nếu'): Take an umbrella in case it rains.",
      "Các dạng này thường gặp trong thư trang trọng, thông báo, văn bản pháp lý.",
    ],
    mistakes: [
      ["If should you need help, …", "Should you need help, …", "Đảo ngữ thì bỏ hẳn 'if'."],
      ["Hadn't I seen it, I wouldn't believe it.", "Had I not seen it, I wouldn't have believed it.", "Phủ định trong đảo ngữ: Had + S + not + V3."],
      ["But for you helped me, …", "But for your help, …", "But for + danh từ, không + mệnh đề."],
    ],
    why: [
      "Lời mời trang trọng (If you require…) → đảo ngữ loại 1: Should you require.",
      "Vế sau 'would have helped' → loại 3 → đảo ngữ Had I known.",
      "Loại 2 với 'be' (If I were in your position) → đảo ngữ: Were I.",
      "Theo sau là danh từ ('your help') → But for (= nếu không có). Unless/Provided cần mệnh đề.",
    ],
    more: [
      ["___ the weather be bad, the event will be moved indoors.", ["Should", "Were", "Had"], 0, "Khả năng có thể xảy ra ở tương lai (loại 1) → Should the weather be bad."],
      ["___ we to accept the offer, we would need more staff.", ["Should", "Were", "Had"], 1, "Were + S + to V = giả định loại 2."],
      ["Had she not ___ the warning, she would have been hurt.", ["ignored", "heeded", "heed"], 1, "Had + S + not + V3; nghĩa: nếu cô ấy không nghe theo cảnh báo → heeded (nghe theo)."],
      ["I'll lend you the car ___ you drive carefully.", ["unless", "provided that", "in case"], 1, "provided that = miễn là (điều kiện). unless = trừ khi, in case = phòng khi."],
      ["Take some cash ___ the card machine doesn't work.", ["in case", "provided", "unless"], 0, "in case = phòng khi (đề phòng máy thẻ không hoạt động)."],
    ],
  },
  "g-c1-subjunctive": {
    vi: "Thức giả định và cấu trúc It's time",
    uses: [
      ["Sau suggest/recommend/insist/demand/propose + that + S + V nguyên mẫu", "The doctor recommended that he rest for a week.", "Bác sĩ khuyên anh ấy nghỉ một tuần."],
      ["Sau It is essential/vital/important/necessary + that + S + V nguyên mẫu", "It is vital that everyone be informed.", "Điều quan trọng là mọi người phải được thông báo."],
      ["It's (high) time + S + V quá khứ đơn", "It's time we went home.", "Đã đến lúc chúng ta về nhà."],
      ["It's time + (for sb) + to V", "It's time for you to go to bed.", "Đến giờ con đi ngủ rồi."],
    ],
    signals: "suggest, recommend, insist, demand, request, propose; essential, vital, crucial, imperative",
    notes: [
      "Động từ ở thức giả định giữ nguyên mẫu cho MỌI ngôi (he be, she go), kể cả ngôi thứ ba số ít.",
      "Phủ định: that + S + not + V (We suggest that he not go).",
      "Anh-Anh cũng hay dùng should: I suggest that he should consult a lawyer.",
    ],
    mistakes: [
      ["I suggest that she goes to the doctor.", "I suggest that she go to the doctor.", "Thức giả định: V nguyên mẫu cho mọi ngôi (hoặc should go)."],
      ["It's time we go home.", "It's time we went home.", "It's time + S + V quá khứ đơn."],
      ["He suggested me to apply.", "He suggested that I apply. / He suggested applying.", "suggest không đi với tân ngữ + to V."],
    ],
    why: [
      "insist that + S + V nguyên mẫu (thức giả định) cho mọi ngôi → attend, không thêm -s.",
      "It is essential that + S + V nguyên mẫu → be (không dùng is).",
      "It's high time + S + V quá khứ đơn → found (dù nói về hiện tại).",
      "suggest that + S + V nguyên mẫu → consult (không -s, không 'to').",
    ],
    more: [
      ["The committee demanded that the report ___ immediately.", ["is published", "be published", "will be published"], 1, "demand that + thức giả định; ở dạng bị động là be + V3 → be published."],
      ["It's high time the government ___ action.", ["take", "took", "takes"], 1, "It's high time + S + quá khứ đơn → took."],
      ["It's crucial that she ___ the deadline.", ["meet", "meets", "met"], 0, "It's crucial that + S + V nguyên mẫu → meet."],
      ["We recommend that passengers ___ arrive late.", ["don't", "not", "doesn't"], 1, "Phủ định của thức giả định: that + S + not + V → not arrive."],
      ["It's time ___ to leave.", ["we", "for us", "us are"], 1, "It's time + for + người + to V → for us to leave."],
    ],
  },
};

// Gộp phần chi tiết vào bài học: lời giải kỹ hơn, thêm câu luyện tập, cách dùng, lưu ý, lỗi sai thường gặp
(() => {
  for (const g of [...TENSES, ...GRAMMAR]) {
    const d = GRAMMAR_DETAIL[g.id];
    if (!d) continue;
    if (d.why) d.why.forEach((w, i) => { if (w && g.questions[i]) g.questions[i].why = w; });
    if (d.more) d.more.forEach(([q, options, answer, why]) => g.questions.push({ q, options, answer, why }));
    if (d.vi && !g.vi) g.vi = d.vi;
    if (d.uses && !(g.uses && g.uses.length)) g.uses = d.uses.map(([use, example, vi]) => ({ use, example, vi }));
    if (d.signals && !g.signals) g.signals = d.signals;
    if (d.notes) g.notes = [...(g.notes || []), ...d.notes];
    if (d.mistakes) g.mistakes = d.mistakes.map(([wrong, right, why]) => ({ wrong, right, why }));
  }
})();
