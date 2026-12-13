// Ngữ pháp: giải thích tiếng Việt + câu mẫu + câu hỏi (answer = vị trí đáp án đúng, từ 0).

const GRAMMAR = [
  // ===================== A2 =====================
  {
    id: "g-a2-present", level: "A2", title: "Present simple vs. Present continuous",
    explain: "Hiện tại đơn dùng cho thói quen, sự thật (I work, she works). Hiện tại tiếp diễn (am/is/are + V-ing) dùng cho việc đang xảy ra lúc nói hoặc tạm thời trong giai đoạn này.",
    pattern: "I usually walk to work, but this week I'm taking the bus.",
    questions: [
      { q: "Water ___ at 100 degrees Celsius.", options: ["boils", "is boiling", "boil"], answer: 0, why: "Sự thật hiển nhiên → hiện tại đơn: boils." },
      { q: "Be quiet! The baby ___.", options: ["sleeps", "is sleeping", "sleep"], answer: 1, why: "Đang xảy ra lúc nói → is sleeping." },
      { q: "She ___ coffee every morning.", options: ["is drinking", "drink", "drinks"], answer: 2, why: "Thói quen, chủ ngữ số ít → drinks." },
      { q: "What ___ you doing right now?", options: ["do", "are", "is"], answer: 1, why: "'right now' → hiện tại tiếp diễn: are you doing." },
      { q: "He ___ like spicy food.", options: ["doesn't", "isn't", "don't"], answer: 0, why: "Phủ định hiện tại đơn, ngôi thứ ba số ít → doesn't." },
    ],
  },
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
    id: "g-a2-quantity", level: "A2", title: "Some / any / much / many / a lot of",
    explain: "'some' dùng trong câu khẳng định và lời mời; 'any' trong câu phủ định và câu hỏi. 'many' đi với danh từ đếm được số nhiều; 'much' đi với danh từ không đếm được (thường trong câu hỏi/phủ định); 'a lot of' dùng được cho cả hai.",
    pattern: "There isn't much milk, but there are some eggs. How many apples do we need?",
    questions: [
      { q: "Is there ___ sugar in my coffee?", options: ["many", "any", "a"], answer: 1, why: "Câu hỏi + danh từ không đếm được → any." },
      { q: "How ___ people came to the party?", options: ["much", "many", "any"], answer: 1, why: "'people' đếm được, số nhiều → many." },
      { q: "We don't have ___ time.", options: ["much", "many", "some"], answer: 0, why: "'time' không đếm được, câu phủ định → much." },
      { q: "Would you like ___ tea?", options: ["any", "many", "some"], answer: 2, why: "Lời mời → some." },
    ],
  },
  {
    id: "g-a2-modals", level: "A2", title: "Can / must / have to / should",
    explain: "'can' = có thể; 'must' = phải (người nói thấy cần); 'have to' = phải (do quy định bên ngoài); 'don't have to' = không cần; 'mustn't' = cấm; 'should' = nên (lời khuyên).",
    pattern: "You mustn't smoke here. You don't have to wear a tie. You should rest.",
    questions: [
      { q: "You ___ park here. It's forbidden.", options: ["mustn't", "don't have to", "should"], answer: 0, why: "Cấm → mustn't." },
      { q: "It's Sunday, so I ___ go to work.", options: ["mustn't", "don't have to", "can't to"], answer: 1, why: "Không cần thiết → don't have to." },
      { q: "You look tired. You ___ go to bed early.", options: ["should", "must not", "can't"], answer: 0, why: "Lời khuyên → should." },
      { q: "___ you swim?", options: ["Do", "Can", "Must"], answer: 1, why: "Hỏi khả năng → Can." },
    ],
  },

  // ===================== B1 =====================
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
      { q: "The car ___ repaired at the moment.", options: ["is being", "is", "has"], answer: 0, why: "'at the moment' → hiện tại tiếp diễn bị động: is being repaired." },
    ],
  },
  {
    id: "g-b1-usedto", level: "B1", title: "Used to / be used to / get used to",
    explain: "'used to + V' = thói quen trong quá khứ, nay không còn. 'be used to + V-ing/N' = đã quen với. 'get used to + V-ing/N' = dần quen với.",
    pattern: "I used to smoke. I'm used to getting up early. I'm getting used to the noise.",
    questions: [
      { q: "When I was a child, I ___ play football every day.", options: ["used to", "am used to", "use to"], answer: 0, why: "Thói quen trong quá khứ → used to." },
      { q: "She's a nurse, so she's used to ___ at night.", options: ["work", "working", "worked"], answer: 1, why: "be used to + V-ing → working." },
      { q: "Did you ___ live in Hanoi?", options: ["used to", "use to", "using to"], answer: 1, why: "Sau 'did' dùng 'use to' (không có -d)." },
      { q: "It took me a month to ___ driving on the left.", options: ["get used to", "used to", "use to"], answer: 0, why: "Quá trình dần quen → get used to." },
    ],
  },
  {
    id: "g-b1-relative", level: "B1", title: "Relative clauses (who / which / that / where / whose)",
    explain: "Mệnh đề quan hệ bổ nghĩa cho danh từ: 'who' cho người, 'which' cho vật, 'that' cho cả hai (mệnh đề xác định), 'where' cho nơi chốn, 'whose' chỉ sở hữu.",
    pattern: "The woman who lives next door is a doctor. That's the café where we met.",
    questions: [
      { q: "The man ___ called you is my uncle.", options: ["which", "who", "where"], answer: 1, why: "Chỉ người → who." },
      { q: "This is the book ___ I told you about.", options: ["who", "whose", "which"], answer: 2, why: "Chỉ vật → which (hoặc that)." },
      { q: "That's the hotel ___ we stayed last year.", options: ["where", "which", "who"], answer: 0, why: "Chỉ nơi chốn và sau đó là câu đầy đủ → where." },
      { q: "I have a friend ___ father is a pilot.", options: ["who", "whose", "which"], answer: 1, why: "Sở hữu (bố của người bạn) → whose." },
    ],
  },
  {
    id: "g-b1-gerund", level: "B1", title: "Gerund or infinitive?",
    explain: "Một số động từ đi với V-ing: enjoy, avoid, finish, mind, suggest. Một số đi với to V: want, decide, hope, plan, agree. Sau giới từ luôn dùng V-ing.",
    pattern: "I enjoy reading. She decided to leave. He's good at cooking.",
    questions: [
      { q: "I enjoy ___ to music.", options: ["to listen", "listening", "listen"], answer: 1, why: "enjoy + V-ing." },
      { q: "They decided ___ a new car.", options: ["to buy", "buying", "buy"], answer: 0, why: "decide + to V." },
      { q: "Would you mind ___ the window?", options: ["to open", "opening", "open"], answer: 1, why: "mind + V-ing." },
      { q: "She's interested in ___ photography.", options: ["learn", "to learn", "learning"], answer: 2, why: "Sau giới từ 'in' → V-ing." },
    ],
  },

  // ===================== B2 =====================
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
  {
    id: "g-b2-deduction", level: "B2", title: "Modals of deduction (must / might / can't)",
    explain: "Suy đoán ở hiện tại: must (chắc chắn đúng), might/may/could (có thể), can't (chắc chắn không). Suy đoán về quá khứ: must/might/can't + have + V3.",
    pattern: "She must be at home – her car is outside. He can't have seen us; he was asleep.",
    questions: [
      { q: "The lights are off. They ___ be out.", options: ["must", "can't", "should"], answer: 0, why: "Có bằng chứng chắc chắn → must." },
      { q: "That ___ be John – he's in Tokyo this week.", options: ["must", "might", "can't"], answer: 2, why: "Chắc chắn không phải → can't." },
      { q: "I can't find my keys. I ___ left them at work.", options: ["might have", "must", "can't have"], answer: 0, why: "Suy đoán có thể về quá khứ → might have left." },
      { q: "The ground is wet. It ___ rained last night.", options: ["can't have", "must have", "should"], answer: 1, why: "Chắc chắn về quá khứ → must have rained." },
    ],
  },
  {
    id: "g-b2-passive-adv", level: "B2", title: "Advanced passive & causative (have something done)",
    explain: "Bị động với động từ tường thuật: It is said that... / He is said to... Cấu trúc nhờ/thuê người làm: have/get + vật + V3.",
    pattern: "It is believed that the painting is fake. I had my hair cut yesterday.",
    questions: [
      { q: "I ___ my car washed every month.", options: ["have", "make", "do"], answer: 0, why: "Nhờ người khác làm → have + vật + V3." },
      { q: "She is said ___ very rich.", options: ["be", "to be", "being"], answer: 1, why: "be said + to V." },
      { q: "It ___ that the company will close.", options: ["is reported", "reports", "reported"], answer: 0, why: "It is reported that..." },
      { q: "We're getting our house ___ next week.", options: ["paint", "painting", "painted"], answer: 2, why: "get + vật + V3 → painted." },
    ],
  },

  // ===================== C1 =====================
  {
    id: "g-c1-inversion", level: "C1", title: "Inversion for emphasis",
    explain: "Khi đưa trạng từ phủ định/hạn chế lên đầu câu (Never, Rarely, Not only, Hardly... when, No sooner... than, Only then...), ta đảo trợ động từ lên trước chủ ngữ để nhấn mạnh — phong cách trang trọng.",
    pattern: "Never have I seen such a beautiful view. Not only did he lie, but he also stole.",
    questions: [
      { q: "Rarely ___ such dedication.", options: ["we see", "do we see", "we do see"], answer: 1, why: "Rarely + trợ động từ + chủ ngữ → do we see." },
      { q: "No sooner ___ arrived than it started to rain.", options: ["had we", "we had", "did we"], answer: 0, why: "No sooner + had + S + V3 ... than." },
      { q: "Not only ___ late, but she also forgot the tickets.", options: ["she was", "was she", "she is"], answer: 1, why: "Not only + đảo ngữ → was she." },
      { q: "Only after the meeting ___ the truth.", options: ["I realised", "did I realise", "I did realise"], answer: 1, why: "Only after... + đảo ngữ → did I realise." },
    ],
  },
  {
    id: "g-c1-cleft", level: "C1", title: "Cleft sentences (It is... that / What...)",
    explain: "Câu chẻ dùng để nhấn mạnh một phần thông tin: 'It was X that/who...' hoặc 'What + mệnh đề + is/was...'.",
    pattern: "It was Mai who solved the problem. What I need is a long holiday.",
    questions: [
      { q: "___ I really want is some peace and quiet.", options: ["That", "What", "Which"], answer: 1, why: "What + mệnh đề làm chủ ngữ." },
      { q: "It was in 2015 ___ they first met.", options: ["that", "what", "which"], answer: 0, why: "It was ... that ..." },
      { q: "It's my brother ___ always forgets birthdays.", options: ["which", "what", "who"], answer: 2, why: "Nhấn mạnh người → who (hoặc that)." },
      { q: "What annoys me ___ his attitude.", options: ["are", "is", "be"], answer: 1, why: "Mệnh đề 'What...' làm chủ ngữ số ít → is." },
    ],
  },
  {
    id: "g-c1-participle", level: "C1", title: "Participle clauses",
    explain: "Rút gọn mệnh đề bằng phân từ: V-ing (chủ động, đồng thời), Having + V3 (xảy ra trước), V3 (bị động). Chủ ngữ của hai vế phải giống nhau.",
    pattern: "Having finished the report, she went home. Built in 1890, the house needs repairs.",
    questions: [
      { q: "___ the email, he closed his laptop.", options: ["Having sent", "Sent", "Being sent"], answer: 0, why: "Hành động xảy ra trước → Having sent." },
      { q: "___ in simple English, the book is easy to read.", options: ["Writing", "Written", "Having writing"], answer: 1, why: "Cuốn sách 'được viết' → bị động → Written." },
      { q: "___ down the street, I saw an old friend.", options: ["Walked", "Walking", "Having walk"], answer: 1, why: "Hai hành động đồng thời, chủ động → Walking." },
      { q: "Not ___ what to say, she remained silent.", options: ["knowing", "known", "know"], answer: 0, why: "Chỉ lý do, chủ động → Not knowing." },
    ],
  },
  {
    id: "g-c1-formal-cond", level: "C1", title: "Formal conditionals (should / were to / had / but for)",
    explain: "Dạng trang trọng bỏ 'if' và đảo ngữ: Should you need... (= If you need), Were I... (= If I were), Had I known... (= If I had known). 'But for / Without + N' = nếu không có.",
    pattern: "Should you have any questions, please contact us. Had I known, I would have come.",
    questions: [
      { q: "___ you require assistance, please call reception.", options: ["Should", "Would", "Had"], answer: 0, why: "Should + S + V = If + S + V (loại 1, trang trọng)." },
      { q: "___ I known about the problem, I would have helped.", options: ["Were", "Had", "Should"], answer: 1, why: "Had + S + V3 = loại 3 đảo ngữ." },
      { q: "___ I in your position, I would resign.", options: ["Were", "Was", "Had"], answer: 0, why: "Were + S = If + S + were." },
      { q: "___ your help, we would have failed.", options: ["Unless", "But for", "Provided"], answer: 1, why: "But for + N = nếu không có..." },
    ],
  },
  {
    id: "g-c1-subjunctive", level: "C1", title: "The subjunctive & 'It's time'",
    explain: "Sau các động từ/tính từ như suggest, recommend, insist, essential, vital + that, dùng động từ nguyên mẫu không 'to' cho mọi ngôi (giả định cách). 'It's (high) time + S + V quá khứ' = đã đến lúc phải làm.",
    pattern: "The doctor recommended that he stop smoking. It's high time we left.",
    questions: [
      { q: "They insisted that she ___ the meeting.", options: ["attends", "attend", "attended"], answer: 1, why: "insist that + S + V nguyên mẫu → attend." },
      { q: "It is essential that every student ___ on time.", options: ["be", "is", "will be"], answer: 0, why: "essential that + be (giả định cách)." },
      { q: "It's high time you ___ a job.", options: ["find", "found", "will find"], answer: 1, why: "It's high time + quá khứ đơn → found." },
      { q: "I suggest that he ___ a lawyer.", options: ["consult", "consults", "to consult"], answer: 0, why: "suggest that + V nguyên mẫu → consult." },
    ],
  },
];
