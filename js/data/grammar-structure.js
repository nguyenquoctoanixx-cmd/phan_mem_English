// Bảng cấu trúc cho các chủ điểm trong grammar.js (ghép theo id).
// Mỗi dòng: { label: tên, form: công thức, example: ví dụ tiếng Anh, vi: nghĩa tiếng Việt }
const GRAMMAR_STRUCTURE = {
  "g-a2-present": [
    { label: "Hiện tại đơn", form: "S + V(s/es)", example: "I usually walk to work.", vi: "Tôi thường đi bộ đi làm." },
    { label: "Hiện tại tiếp diễn", form: "S + am/is/are + V-ing", example: "Today I'm taking the bus.", vi: "Hôm nay tôi đi xe buýt." },
    { label: "Phủ định", form: "S + don't/doesn't + V  |  S + am/is/are + not + V-ing", example: "She doesn't drive. She isn't driving now.", vi: "Cô ấy không lái xe. Bây giờ cô ấy không đang lái xe." },
  ],
  "g-a2-past": [
    { label: "Quá khứ đơn", form: "S + V2/ed", example: "The phone rang.", vi: "Điện thoại reo." },
    { label: "Quá khứ tiếp diễn", form: "S + was/were + V-ing", example: "I was cooking.", vi: "Tôi đang nấu ăn." },
    { label: "Kết hợp", form: "S + was/were + V-ing + when + S + V2", example: "I was cooking when the phone rang.", vi: "Tôi đang nấu ăn thì điện thoại reo." },
    { label: "Với while", form: "While + S + was/were + V-ing, S + V2", example: "While I was walking, I saw an old friend.", vi: "Trong lúc đi bộ, tôi gặp một người bạn cũ." },
  ],
  "g-a2-compare": [
    { label: "So sánh hơn (tính từ ngắn)", form: "S + be + adj-er + than + O", example: "My brother is taller than me.", vi: "Anh trai tôi cao hơn tôi." },
    { label: "So sánh hơn (tính từ dài)", form: "S + be + more + adj + than + O", example: "This book is more interesting than that one.", vi: "Cuốn này thú vị hơn cuốn kia." },
    { label: "So sánh nhất (ngắn)", form: "S + be + the + adj-est", example: "She is the youngest in the class.", vi: "Cô ấy nhỏ tuổi nhất lớp." },
    { label: "So sánh nhất (dài)", form: "S + be + the most + adj", example: "It's the most expensive hotel in town.", vi: "Đó là khách sạn đắt nhất thị trấn." },
    { label: "So sánh bằng", form: "S + be + as + adj + as + O", example: "He is as tall as his father.", vi: "Cậu ấy cao bằng bố." },
  ],
  "g-a2-future": [
    { label: "will", form: "S + will + V", example: "I'll help you.", vi: "Tôi sẽ giúp bạn." },
    { label: "be going to", form: "S + am/is/are + going to + V", example: "We're going to visit Grandma.", vi: "Chúng tôi định đi thăm bà." },
    { label: "Phủ định", form: "S + won't + V  |  S + am/is/are + not + going to + V", example: "I won't be late. She isn't going to come.", vi: "Tôi sẽ không trễ. Cô ấy không định đến." },
  ],
  "g-a2-quantity": [
    { label: "some", form: "some + N đếm được số nhiều / N không đếm được (câu khẳng định, lời mời)", example: "I have some apples. Would you like some tea?", vi: "Tôi có vài quả táo. Bạn uống chút trà nhé?" },
    { label: "any", form: "any + N (câu phủ định, câu hỏi)", example: "There isn't any milk. Do you have any questions?", vi: "Không còn chút sữa nào. Bạn có câu hỏi nào không?" },
    { label: "many / much", form: "many + N đếm được số nhiều; much + N không đếm được", example: "How many books? How much money?", vi: "Bao nhiêu cuốn sách? Bao nhiêu tiền?" },
    { label: "a lot of", form: "a lot of + N (cả hai loại)", example: "She has a lot of friends and a lot of free time.", vi: "Cô ấy có nhiều bạn và nhiều thời gian rảnh." },
  ],
  "g-a2-modals": [
    { label: "can / can't", form: "S + can + V", example: "I can swim.", vi: "Tôi biết bơi." },
    { label: "must / mustn't", form: "S + must + V  |  S + mustn't + V", example: "You must wear a helmet. You mustn't smoke here.", vi: "Bạn phải đội mũ bảo hiểm. Bạn không được hút thuốc ở đây." },
    { label: "have to / don't have to", form: "S + have/has to + V  |  S + don't/doesn't have to + V", example: "I have to work on Saturday. You don't have to come.", vi: "Tôi phải làm thứ Bảy. Bạn không cần đến." },
    { label: "should / shouldn't", form: "S + should + V", example: "You should see a doctor.", vi: "Bạn nên đi khám bác sĩ." },
  ],
  "g-b1-pp": [
    { label: "Hiện tại hoàn thành", form: "S + have/has + V3/ed", example: "I have lived here for five years.", vi: "Tôi đã sống ở đây năm năm." },
    { label: "Quá khứ đơn", form: "S + V2/ed + thời điểm quá khứ", example: "I moved here in 2021.", vi: "Tôi chuyển đến đây năm 2021." },
    { label: "Câu hỏi kinh nghiệm", form: "Have you ever + V3? → Yes. When did you + V?", example: "Have you ever been to Hue? – Yes. When did you go?", vi: "Bạn đến Huế bao giờ chưa? – Rồi. Bạn đi khi nào?" },
  ],
  "g-b1-cond": [
    { label: "Loại 1 (có thể xảy ra)", form: "If + S + V(s/es), S + will + V", example: "If it rains, I will stay home.", vi: "Nếu trời mưa, tôi sẽ ở nhà." },
    { label: "Loại 2 (trái hiện tại)", form: "If + S + V2/were, S + would + V", example: "If I were rich, I would travel the world.", vi: "Nếu tôi giàu, tôi sẽ đi du lịch khắp thế giới." },
    { label: "Unless (= if … not)", form: "Unless + S + V, S + will + V", example: "Unless you hurry, you'll miss the bus.", vi: "Nếu bạn không nhanh lên, bạn sẽ lỡ xe buýt." },
  ],
  "g-b1-passive": [
    { label: "Hiện tại đơn", form: "S + am/is/are + V3", example: "English is spoken here.", vi: "Ở đây người ta nói tiếng Anh." },
    { label: "Quá khứ đơn", form: "S + was/were + V3", example: "The bridge was built in 1990.", vi: "Cây cầu được xây năm 1990." },
    { label: "Tương lai / động từ khuyết thiếu", form: "S + will/can/must + be + V3", example: "The work will be finished tomorrow.", vi: "Công việc sẽ được hoàn thành ngày mai." },
    { label: "Tiếp diễn / hoàn thành", form: "S + is being + V3  |  S + has been + V3", example: "The car is being repaired. It has been sold.", vi: "Chiếc xe đang được sửa. Nó đã được bán." },
    { label: "Có người thực hiện", form: "… + by + O", example: "The song was written by Trinh Cong Son.", vi: "Bài hát được viết bởi Trịnh Công Sơn." },
  ],
  "g-b1-usedto": [
    { label: "used to", form: "S + used to + V", example: "I used to live in Hue.", vi: "Tôi từng sống ở Huế (giờ không còn)." },
    { label: "Phủ định / nghi vấn", form: "S + didn't use to + V  |  Did + S + use to + V?", example: "Did you use to play the piano?", vi: "Hồi trước bạn có chơi piano không?" },
    { label: "be used to", form: "S + am/is/are + used to + V-ing/N", example: "I'm used to getting up early.", vi: "Tôi đã quen dậy sớm." },
    { label: "get used to", form: "S + get(s) used to + V-ing/N", example: "She's getting used to the cold.", vi: "Cô ấy đang dần quen với cái lạnh." },
  ],
  "g-b1-relative": [
    { label: "who (người)", form: "N(người) + who + V …", example: "The woman who lives next door is a doctor.", vi: "Người phụ nữ sống cạnh nhà là bác sĩ." },
    { label: "which (vật)", form: "N(vật) + which + V/S + V …", example: "The book which I bought is great.", vi: "Cuốn sách tôi mua rất hay." },
    { label: "where (nơi chốn)", form: "N(nơi chốn) + where + S + V", example: "That's the café where we met.", vi: "Đó là quán cà phê nơi chúng ta gặp nhau." },
    { label: "whose (sở hữu)", form: "N + whose + N + V", example: "I have a friend whose father is a pilot.", vi: "Tôi có người bạn có bố là phi công." },
  ],
  "g-b1-gerund": [
    { label: "V + V-ing", form: "enjoy, avoid, finish, mind, suggest, keep + V-ing", example: "I enjoy reading.", vi: "Tôi thích đọc sách." },
    { label: "V + to V", form: "want, decide, hope, plan, agree, need, promise + to V", example: "She decided to leave.", vi: "Cô ấy quyết định rời đi." },
    { label: "Giới từ + V-ing", form: "be good at / interested in / afraid of + V-ing", example: "He's good at cooking.", vi: "Anh ấy nấu ăn giỏi." },
  ],
  "g-b2-cond3": [
    { label: "Loại 3 (trái quá khứ)", form: "If + S + had + V3, S + would have + V3", example: "If I had left earlier, I wouldn't have missed the bus.", vi: "Nếu tôi đi sớm hơn thì đã không lỡ xe buýt." },
    { label: "Hỗn hợp (quá khứ → hiện tại)", form: "If + S + had + V3, S + would + V (now)", example: "If I had studied medicine, I would be a doctor now.", vi: "Nếu tôi học y thì giờ tôi đã là bác sĩ." },
    { label: "Hỗn hợp (hiện tại → quá khứ)", form: "If + S + V2/were, S + would have + V3", example: "If I were braver, I would have spoken up.", vi: "Nếu tôi can đảm hơn thì đã lên tiếng rồi." },
  ],
  "g-b2-reported": [
    { label: "Câu kể", form: "S + said (that) + S + V (lùi thì)", example: "\"I'm tired.\" → She said (that) she was tired.", vi: "Cô ấy nói rằng cô ấy mệt." },
    { label: "Câu hỏi Yes/No", form: "S + asked + if/whether + S + V (lùi thì)", example: "\"Are you OK?\" → He asked if I was OK.", vi: "Anh ấy hỏi tôi có ổn không." },
    { label: "Câu hỏi Wh-", form: "S + asked + Wh- + S + V (lùi thì)", example: "\"Where do you live?\" → She asked where I lived.", vi: "Cô ấy hỏi tôi sống ở đâu." },
    { label: "Mệnh lệnh", form: "S + told/asked + O + (not) to V", example: "\"Don't be late.\" → He told me not to be late.", vi: "Anh ấy dặn tôi đừng đến muộn." },
  ],
  "g-b2-wish": [
    { label: "Ước ở hiện tại", form: "S + wish + S + V2/were", example: "I wish I spoke French.", vi: "Ước gì tôi nói được tiếng Pháp." },
    { label: "Ước về quá khứ", form: "S + wish + S + had + V3", example: "I wish I hadn't said that.", vi: "Ước gì tôi đã không nói điều đó." },
    { label: "Phàn nàn / mong người khác thay đổi", form: "S + wish + S + would + V", example: "I wish you would stop talking.", vi: "Giá mà bạn thôi nói chuyện." },
    { label: "If only", form: "If only + S + V2 / had V3", example: "If only I had more time!", vi: "Giá mà tôi có nhiều thời gian hơn!" },
  ],
  "g-b2-deduction": [
    { label: "Hiện tại – chắc chắn đúng", form: "S + must + V / be", example: "She must be at home.", vi: "Chắc chắn cô ấy đang ở nhà." },
    { label: "Hiện tại – có thể", form: "S + might/may/could + V", example: "He might be busy.", vi: "Có thể anh ấy đang bận." },
    { label: "Hiện tại – chắc chắn không", form: "S + can't + V / be", example: "That can't be true.", vi: "Điều đó không thể là thật." },
    { label: "Quá khứ", form: "S + must/might/can't + have + V3", example: "He must have forgotten.", vi: "Chắc hẳn anh ấy đã quên." },
  ],
  "g-b2-passive-adv": [
    { label: "Bị động tường thuật (It)", form: "It + is/was + said/believed/reported + that + clause", example: "It is said that he is very rich.", vi: "Người ta nói rằng ông ấy rất giàu." },
    { label: "Bị động tường thuật (S)", form: "S + is/was + said/believed + to V / to have V3", example: "He is said to be very rich.", vi: "Ông ấy được cho là rất giàu." },
    { label: "Nhờ / thuê người làm", form: "S + have/get + O(vật) + V3", example: "I had my hair cut yesterday.", vi: "Hôm qua tôi đi cắt tóc." },
    { label: "Nhờ ai làm gì", form: "S + have + O(người) + V  |  S + get + O(người) + to V", example: "I had the mechanic check my car.", vi: "Tôi nhờ thợ kiểm tra xe." },
  ],
  "g-c1-inversion": [
    { label: "Trạng từ phủ định", form: "Never/Rarely/Seldom + trợ động từ + S + V", example: "Never have I seen such a view.", vi: "Chưa bao giờ tôi thấy cảnh đẹp như vậy." },
    { label: "Not only … but also", form: "Not only + trợ ĐT + S + V, but S + also + V", example: "Not only did he lie, but he also stole.", vi: "Anh ta không chỉ nói dối mà còn ăn cắp." },
    { label: "No sooner / Hardly", form: "No sooner + had + S + V3 + than … | Hardly + had + S + V3 + when …", example: "No sooner had we arrived than it rained.", vi: "Chúng tôi vừa đến thì trời mưa." },
    { label: "Only / Not until", form: "Only after/when … + trợ ĐT + S + V | Not until … + trợ ĐT + S + V", example: "Not until midnight did she come home.", vi: "Mãi đến nửa đêm cô ấy mới về nhà." },
  ],
  "g-c1-cleft": [
    { label: "It-cleft", form: "It + is/was + phần nhấn mạnh + that/who + clause", example: "It was Mai who solved the problem.", vi: "Chính Mai là người giải quyết vấn đề." },
    { label: "Wh-cleft", form: "What + S + V + is/was + phần nhấn mạnh", example: "What I need is a long holiday.", vi: "Điều tôi cần là một kỳ nghỉ dài." },
    { label: "All-cleft", form: "All (that) + S + V + is/was + …", example: "All I want is some peace.", vi: "Tất cả những gì tôi muốn là chút bình yên." },
  ],
  "g-c1-participle": [
    { label: "Chủ động, đồng thời", form: "V-ing …, S + V", example: "Walking down the street, I saw an old friend.", vi: "Đang đi trên phố, tôi gặp một người bạn cũ." },
    { label: "Xảy ra trước", form: "Having + V3 …, S + V", example: "Having finished the report, she went home.", vi: "Viết xong báo cáo, cô ấy về nhà." },
    { label: "Bị động", form: "V3 …, S + V", example: "Built in 1890, the house needs repairs.", vi: "Được xây năm 1890, ngôi nhà cần sửa chữa." },
    { label: "Phủ định", form: "Not + V-ing …, S + V", example: "Not knowing what to say, he stayed silent.", vi: "Không biết nói gì, anh ấy im lặng." },
  ],
  "g-c1-formal-cond": [
    { label: "Should (≈ loại 1)", form: "Should + S + V, …", example: "Should you need help, call us.", vi: "Nếu bạn cần giúp đỡ, hãy gọi cho chúng tôi." },
    { label: "Were (≈ loại 2)", form: "Were + S + to V / N/adj, …", example: "Were I in your position, I would resign.", vi: "Nếu tôi ở vị trí của bạn, tôi sẽ từ chức." },
    { label: "Had (≈ loại 3)", form: "Had + S + V3, S + would have + V3", example: "Had I known, I would have come.", vi: "Nếu tôi biết thì tôi đã đến." },
    { label: "But for / Without", form: "But for / Without + N, S + would (have) …", example: "But for your help, we would have failed.", vi: "Nếu không có sự giúp đỡ của bạn, chúng tôi đã thất bại." },
  ],
  "g-c1-subjunctive": [
    { label: "Sau động từ", form: "S + suggest/recommend/insist/demand + that + S + V (nguyên mẫu)", example: "The doctor recommended that he stop smoking.", vi: "Bác sĩ khuyên ông ấy bỏ thuốc." },
    { label: "Sau tính từ", form: "It is essential/vital/important + that + S + V (nguyên mẫu)", example: "It is vital that everyone be on time.", vi: "Điều tối quan trọng là mọi người phải đúng giờ." },
    { label: "It's (high) time", form: "It's (high) time + S + V2", example: "It's high time we left.", vi: "Đã đến lúc chúng ta phải đi rồi." },
  ],
};
