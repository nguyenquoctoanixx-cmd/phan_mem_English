// Đề luyện thi theo định dạng Aptis General – nội dung do EnglishEasy tự soạn.
const APTIS_TESTS = [];

APTIS_TESTS.push({
  id: "t1",
  title: "Đề số 1",
  level: "Trọng tâm A2–B1",
  theme: "Cuộc sống hằng ngày · Ăn uống · Công việc từ xa",

  // [câu hỏi, [3 lựa chọn], vị trí đáp án đúng, giải thích]
  grammar: [
    ["Where ___ you from?", ["are", "is", "do"], 0, "Chủ ngữ 'you' đi với 'are'."],
    ["I ___ to the cinema last night.", ["go", "went", "gone"], 1, "'last night' → quá khứ đơn: went."],
    ["She has lived here ___ 2015.", ["for", "since", "from"], 1, "'since' + mốc thời gian; 'for' + khoảng thời gian."],
    ["There aren't ___ eggs left in the fridge.", ["some", "any", "no"], 1, "Câu phủ định dùng 'any'. 'no' không đi với 'aren't'."],
    ["This is the ___ film I have ever seen.", ["best", "better", "good"], 0, "So sánh nhất với 'ever seen': the best."],
    ["If it rains tomorrow, we ___ at home.", ["stay", "will stay", "would stay"], 1, "Câu điều kiện loại 1: If + hiện tại, will + V."],
    ["A: Do you mind if I open the window?  B: ___", ["No, go ahead.", "Yes, please do.", "No, I do."], 0, "'Do you mind...?' = Bạn có phiền không? Trả lời 'No' nghĩa là không phiền, đồng ý."],
    ["I'm not used to ___ up so early.", ["get", "getting", "got"], 1, "be used to + V-ing: quen với việc gì."],
    ["The letter ___ yesterday.", ["was sent", "sent", "has sent"], 0, "Lá thư 'được gửi' → bị động quá khứ: was sent."],
    ["He asked me where I ___.", ["live", "lived", "am living"], 1, "Câu tường thuật lùi thì: live → lived."],
    ["You ___ have brought a present – it wasn't necessary!", ["mustn't", "needn't", "couldn't"], 1, "needn't have + V3: đã làm nhưng không cần thiết."],
    ["By the time we arrived, the film ___.", ["started", "has started", "had started"], 2, "Hành động xảy ra trước một hành động khác trong quá khứ → quá khứ hoàn thành."],
    ["I wish I ___ more time to travel.", ["have", "had", "will have"], 1, "wish + quá khứ đơn: ước điều trái với hiện tại."],
    ["She's the woman ___ car was stolen.", ["who", "whose", "which"], 1, "whose + danh từ: chỉ sự sở hữu (xe của người phụ nữ)."],
    ["A: I can't swim.  B: ___", ["Neither can I.", "So can I.", "Neither I can."], 0, "Đồng ý với câu phủ định: Neither + trợ động từ + chủ ngữ."],
    ["It's time we ___ home.", ["go", "went", "will go"], 1, "It's time + S + quá khứ đơn: đã đến lúc (lẽ ra phải làm rồi)."],
    ["Hardly ___ the house when it started to rain.", ["I had left", "had I left", "I left"], 1, "Đảo ngữ với Hardly: Hardly + had + S + V3... when..."],
    ["He denied ___ the money.", ["taking", "to take", "take"], 0, "deny + V-ing."],
    ["Not only ___ late, but he also forgot the tickets.", ["he was", "was he", "he is"], 1, "Đảo ngữ với Not only: Not only + trợ động từ + S."],
    ["If I had studied harder, I ___ the exam.", ["would pass", "would have passed", "had passed"], 1, "Câu điều kiện loại 3: If + had V3, would have + V3."],
    ["The project, ___ was finished last week, cost a fortune.", ["that", "which", "what"], 1, "Mệnh đề quan hệ không xác định (có dấu phẩy) không dùng 'that'."],
    ["She'd rather you ___ smoke in the house.", ["don't", "didn't", "won't"], 1, "would rather + S + quá khứ đơn: muốn người khác làm/không làm gì."],
    ["___ the bad weather, the match went ahead.", ["Although", "Despite", "However"], 1, "Despite + danh từ; Although + mệnh đề."],
    ["The more you practise, ___ you'll become.", ["the more confident", "more confident", "the most confident"], 0, "Cấu trúc 'càng... càng...': The more..., the more..."],
    ["Little ___ that his life was about to change.", ["he knew", "did he know", "he did know"], 1, "Đảo ngữ với Little: Little + did + S + V."],
  ],

  // Mỗi nhóm: 5 cặp [đề, đáp án] + 5 từ gây nhiễu
  vocab: [
    { kind: "synonym", instr: "Choose the word that is most similar in meaning to the word on the left.",
      pairs: [["big", "large"], ["begin", "start"], ["quick", "fast"], ["tired", "exhausted"], ["rich", "wealthy"]],
      extra: ["small", "finish", "slow", "awake", "poor"] },
    { kind: "definition", instr: "Choose the word that matches the definition.",
      pairs: [["a person who flies a plane", "pilot"], ["a place where you can borrow books", "library"], ["the meal you eat in the evening", "dinner"], ["to keep money so you can use it later", "save"], ["very old; from a long time ago", "ancient"]],
      extra: ["waiter", "museum", "breakfast", "spend", "modern"] },
    { kind: "sentence", instr: "Choose the word that best completes each sentence.",
      pairs: [["The doctor ___ me some medicine for my cough.", "prescribed"], ["Please ___ in the form using black ink.", "fill"], ["The concert was ___ because the singer was ill.", "cancelled"], ["I've ___ my keys, so I can't open the door.", "lost"], ["She ___ for a job at the bank last week.", "applied"]],
      extra: ["escaped", "painted", "invited", "earned", "described"] },
    { kind: "collocation", instr: "Choose the word that is most often used with the word on the left.",
      pairs: [["heavy", "rain"], ["make", "decision"], ["take", "photo"], ["fast", "food"], ["pay", "attention"]],
      extra: ["idea", "garden", "window", "pencil", "Sunday"] },
    { kind: "synonym", instr: "Choose the word that is most similar in meaning to the word on the left.",
      pairs: [["crucial", "vital"], ["abandon", "desert"], ["frequently", "often"], ["diminish", "decrease"], ["flourish", "thrive"]],
      extra: ["trivial", "retain", "seldom", "expand", "wither"] },
  ],

  reading: {
    p1: {
      title: "An email from a friend",
      text: "Hi Mia,\nI'm on holiday with my family in Da Lat. The weather is {0} in the morning, so I always wear a jacket. Yesterday we {1} a beautiful flower garden. My brother bought a big {2} of strawberries. Tonight we are going to {3} dinner at a small restaurant near the lake. I will {4} you some photos tomorrow.\nLove,\nLan",
      gaps: [[["cool", "hungry", "slow"], 0], [["visited", "sat", "drank"], 0], [["basket", "idea", "river"], 0], [["have", "make", "do"], 0], [["send", "open", "close"], 0]],
    },
    p2: [
      { title: "How to join the city library", sentences: [
        "Joining the city library is quick and free.",
        "First, fill in the application form on our website.",
        "After that, bring the form to the front desk with a photo ID.",
        "A member of staff will then check your details and take your photo.",
        "Once this is done, you will receive your library card immediately.",
        "With this card, you can borrow up to six books at a time.",
      ] },
      { title: "A new café", sentences: [
        "Last month, a new café opened on Green Street.",
        "It was started by two sisters who had worked as chefs in Hanoi.",
        "They wanted to create a place where people could relax and work.",
        "For this reason, the café has free Wi-Fi and lots of quiet tables.",
        "However, it quickly became so popular that it is often hard to find a seat.",
        "The sisters are therefore planning to open a second café next year.",
      ] },
    ],
    p3: {
      topic: "Four people give their opinions about school uniforms.",
      people: [
        ["Minh", "I think uniforms are a great idea. When everyone wears the same clothes, nobody can tell who is rich and who is poor, so there is less bullying. In the morning my children are ready quickly because they don't have to choose what to wear, and in the long run we spend less on clothes too."],
        ["Sarah", "Uniforms make students look smart, but I worry that they stop young people from showing their personality. Teenagers need to learn how to express themselves. Also, uniforms are often uncomfortable, especially in hot weather. I would prefer a simple dress code – for example, no offensive slogans – instead of a full uniform."],
        ["David", "As a teacher, I've worked in schools with and without uniforms, and honestly I didn't notice any difference in students' behaviour or exam results. What really matters is the quality of the teaching. That said, uniforms do make it easier to recognise our students on school trips, which is useful for keeping them safe."],
        ["Hoa", "In my opinion, uniforms are actually expensive. Each school uses one special shop, so the prices are high, and children grow out of their clothes very quickly. Some families with three or four children really struggle. If schools insist on uniforms, they should help parents to pay for them."],
      ],
      qs: [
        ["Who thinks uniforms reduce bullying?", 0],
        ["Who thinks uniforms do not affect how well students do at school?", 2],
        ["Who thinks uniforms cost families too much?", 3],
        ["Who would prefer a few basic clothing rules?", 1],
        ["Who mentions a benefit related to safety?", 2],
        ["Who says uniforms save families time?", 0],
        ["Who says uniforms can be uncomfortable?", 1],
      ],
    },
    p4: {
      title: "The rise of remote work",
      paras: [
        "Before 2020, working from home was a privilege enjoyed by a small minority, usually senior staff or freelancers. Most managers believed that employees needed to be watched in order to work hard. Then, almost overnight, the pandemic forced millions of office workers to set up desks in their kitchens and bedrooms. Nobody had planned it, and few companies were prepared for it.",
        "To the surprise of many managers, the results were often positive. Workers no longer spent hours in traffic, which gave them more time for exercise, cooking and their families. Several large surveys found that productivity stayed the same or even increased, and many employees said they felt more in control of their working day.",
        "However, the picture was not entirely bright. Younger employees in particular reported feeling isolated. Much of what people learn at work comes from informal conversations – overhearing how a colleague handles a difficult call, or asking a quick question at the next desk. On video calls, these small but valuable moments largely disappeared.",
        "It is also important to remember that only certain jobs can be done from a laptop. Remote work has mostly benefited well-paid office workers, while nurses, shop assistants, cleaners and delivery drivers had no choice but to go to their workplaces every day, often taking greater risks for lower pay.",
        "The change has also reshaped cities. Cafés and sandwich shops in business districts lost a large share of their customers, and many office towers now stand half empty. Meanwhile, some suburbs and small towns have experienced a revival, as people who no longer commute spend their money closer to home.",
        "Not surprisingly, employers and staff do not always agree about what should happen next. Many firms have adopted a 'hybrid' model, with two or three days a week in the office. Others, however, have demanded a full return, and in some cases employees have resigned rather than give up the flexibility they have grown used to.",
        "Whatever happens, experts agree that the clock cannot simply be turned back. New tools, from better video software to virtual reality meeting rooms, will continue to change how teams work together. The real question for the coming decade is not whether people will work remotely, but how to make it work well for everyone.",
      ],
      headings: [
        "A sudden and unplanned experiment",
        "Unexpected gains for employees",
        "What is lost when colleagues are not together",
        "A benefit for some, but not for all",
        "Winners and losers in the urban landscape",
        "A disagreement about the office",
        "Looking ahead",
      ],
      extra: "Why technology failed remote workers",
    },
  },

  listening: {
    p1: [
      { lines: [["M", "Hi, it's Tom. I'm calling about the meeting. It was at three o'clock, but now it's at half past four. See you then."]],
        q: "What time is the meeting now?", options: ["3:00", "4:30", "4:00"], answer: 1, why: "'It was at three... but now it's at half past four' – giờ mới là 4:30." },
      { lines: [["W", "Thank you for calling the Riverside Hotel. If you need reception, please call zero two eight, three nine six four, seven one five zero."]],
        q: "What is the reception's phone number?", options: ["028 3964 7150", "028 3946 7150", "028 3964 7510"], answer: 0, why: "three nine six four, seven one five zero." },
      { lines: [["W", "Excuse me, how much are these shoes?"], ["M", "They were sixty dollars, but today everything is half price, so they're thirty dollars."]],
        q: "How much do the shoes cost today?", options: ["$60", "$30", "$16"], answer: 1, why: "Giảm nửa giá: 60 → 30 đô." },
      { lines: [["N", "Attention, please. The train to Ho Chi Minh City will now leave from platform seven, not platform two. Platform seven."]],
        q: "Which platform does the train leave from?", options: ["Platform 2", "Platform 7", "Platform 11"], answer: 1, why: "'from platform seven, not platform two'." },
      { lines: [["M", "What did you do at the weekend?"], ["W", "I wanted to go swimming, but it was too cold, so I stayed at home and read a book."]],
        q: "What did the woman do at the weekend?", options: ["She went swimming.", "She read a book.", "She visited friends."], answer: 1, why: "Định đi bơi nhưng trời lạnh nên ở nhà đọc sách." },
      { lines: [["W", "Hi Anna, can you buy some things on your way home? We need milk and bread. We've got plenty of eggs, so don't buy those."]],
        q: "What does Anna NOT need to buy?", options: ["milk", "bread", "eggs"], answer: 2, why: "'We've got plenty of eggs, so don't buy those'." },
      { lines: [["M", "How do you get to work?"], ["W", "I used to drive, but the traffic was terrible, so now I take the bus. I'd love to cycle, but it's too far."]],
        q: "How does the woman travel to work now?", options: ["by car", "by bus", "by bike"], answer: 1, why: "'used to drive' là trước đây; bây giờ 'take the bus'." },
      { lines: [["W", "Hello, this is the dental clinic. Your appointment is on Thursday the twelfth – sorry, I mean Tuesday the twelfth – at a quarter past ten."]],
        q: "When is the appointment?", options: ["Thursday 12th, 10:15", "Tuesday 12th, 10:15", "Tuesday 12th, 10:45"], answer: 1, why: "Người nói sửa lại: Tuesday the twelfth; a quarter past ten = 10:15." },
      { lines: [["W", "Did you enjoy the film?"], ["M", "Well, the actors were great and the music was fantastic, but the story was far too long. I nearly fell asleep."]],
        q: "What did the man dislike about the film?", options: ["the actors", "the music", "its length"], answer: 2, why: "'the story was far too long' – phim quá dài." },
      { lines: [["N", "And now the weather. Tomorrow will start sunny in the north, but rain will spread from the west during the afternoon. Temperatures will be a little lower than today."]],
        q: "What will the weather be like tomorrow afternoon?", options: ["sunny", "rainy", "hotter than today"], answer: 1, why: "'rain will spread... during the afternoon'." },
    ],
    p2: {
      topic: "Four people talk about why they started learning a new language. Choose the reason each person gives.",
      speakers: [
        "I've always loved Japanese cartoons, and I got tired of reading the subtitles all the time. I wanted to understand the jokes properly, so I signed up for an online course.",
        "My company opened an office in Germany last year. My manager told me that if I learned German, I'd have a good chance of a promotion. So that's my main motivation, really.",
        "My wife's family is from Spain. At family dinners I couldn't follow the conversation and I felt a bit left out. Now I can actually chat with my mother-in-law, which she loves.",
        "I read an article saying that learning a language keeps your brain healthy as you get older. I'm retired now, so I chose Italian just to keep my mind active.",
      ],
      options: ["to improve their job prospects", "to talk with family members", "to enjoy shows without subtitles", "to keep their mind healthy", "to prepare for moving abroad", "because a friend recommended it"],
      answers: [2, 0, 1, 3],
    },
    p3: {
      topic: "Listen to a man and a woman discussing children and social media. Who expresses each opinion: the man, the woman, or both?",
      lines: [
        ["M", "I read that more and more ten-year-olds have their own social media accounts. I find that quite worrying."],
        ["W", "I know what you mean, but I think it depends on how they use it. My niece shares her drawings online, and she's learned a lot from other young artists."],
        ["M", "Maybe, but these apps are designed to be addictive. Children can't control how much time they spend on them."],
        ["W", "That's true. Even adults struggle with that, to be honest."],
        ["M", "And I think schools should teach children how to recognise fake news online."],
        ["W", "Hmm, I'm not sure that's the school's job. Teachers already have far too much to do. Parents should deal with that."],
      ],
      qs: [
        ["Social media can help children develop their talents.", "W"],
        ["Apps are designed to make people use them too much.", "B"],
        ["Schools should teach online skills.", "M"],
        ["Teachers already have too much work.", "W"],
      ],
    },
    p4: [
      { intro: "Listen to a museum guide talking to visitors.",
        lines: [["W", "Good morning, everyone, and welcome to the City History Museum. Many visitors assume this building was always a museum, or perhaps a government office, but in fact it began life in 1890 as the city's main railway station. When the line closed in the 1960s, the building stood empty for over a decade, and it was very nearly demolished. It was only thanks to a campaign by local residents that it was saved and reopened as a museum in 1975. Now, a quick note before we start. You're welcome to take photos in most rooms, but please don't use flash, because strong light can damage the older paintings. The one exception is the gallery on the top floor, where photography isn't allowed at all."]],
        qs: [
          ["What does the guide say about the building's history?", ["It was originally a government office.", "Local people prevented it from being destroyed.", "It became a museum in the 1960s."], 1],
          ["What is the rule about photography?", ["Photos are not allowed anywhere.", "Flash may be used on the top floor.", "Photos without flash are allowed in most rooms."], 2],
        ] },
      { intro: "Listen to a sleep researcher speaking on a radio programme.",
        lines: [["M", "For years, people believed that eight hours was the magic number for everyone. Our research suggests that's an oversimplification. What matters more than the total is regularity. People who go to bed and wake up at the same time every day, even at weekends, show better concentration than people who sleep longer but at irregular times. We were also surprised by what we found about naps. Short naps of around twenty minutes clearly improved performance in the afternoon, whereas naps of more than an hour actually left people feeling worse – slower and more confused – for some time afterwards."]],
        qs: [
          ["According to the researcher, what matters most for good sleep?", ["sleeping at least eight hours", "keeping a regular sleep schedule", "sleeping longer at weekends"], 1],
          ["What did the research find about naps?", ["All naps reduce concentration.", "Long naps are better than short ones.", "Short naps can be beneficial."], 2],
        ] },
    ],
  },

  writing: {
    context: "You are joining a cooking club. Fill in the forms and answer the club members.",
    p1: {
      intro: "You want to join the club. Answer the questions using 1–5 words.",
      qs: ["What is your favourite food?", "When do you usually cook?", "Who do you cook for?", "Where do you buy your food?", "What is the weather like today?"],
      sample: ["Fried noodles with beef.", "Every evening after work.", "My parents and sister.", "At the local market.", "Hot and sunny."],
    },
    p2: {
      prompt: "You are a new member of the cooking club. Fill in the form. Write in sentences. Use 20–30 words. Please tell us why you are interested in cooking.",
      sample: "I love cooking because it helps me relax after work. I also enjoy trying new recipes from different countries and sharing delicious meals with my family and friends.",
    },
    p3: {
      intro: "You are talking to other members of the club in a chat room. Answer their questions. Use 30–40 words for each answer.",
      qs: [
        ["Linh", "Hi! Welcome to the club. What did you cook the last time you had guests?", "Last weekend some friends came over, so I cooked a big pot of beef pho. It took almost four hours to make the soup, but everyone said it was delicious and they asked for the recipe!"],
        ["Jack", "Do you prefer eating at home or in restaurants? Why?", "I usually prefer eating at home because it's cheaper and healthier. I know exactly what goes into my food. However, I enjoy going to restaurants on special occasions, like birthdays, because I don't have to wash up!"],
        ["Maria", "What food from your country would you recommend to a foreign visitor?", "I would definitely recommend banh xeo, a crispy Vietnamese pancake filled with shrimp, pork and bean sprouts. You wrap it in fresh herbs and dip it in sauce. It's tasty, cheap and fun to eat with friends."],
      ],
    },
    p4: {
      email: "Dear member,\nWe are sorry to inform you that next month's cooking classes will move from Saturday morning to Thursday evening, because our kitchen is being repaired. Each class will also be thirty minutes shorter.\nThe Club Manager",
      informal: {
        task: "Write an email to your friend, who is also a member of the club. Write about your feelings and what you think about the changes. Write about 50 words.",
        sample: "Hi Nam,\nDid you see the email from the club? The classes are moving to Thursday evenings! I'm really disappointed because I work late on Thursdays. And the classes will be shorter too. What do you think? Maybe we can practise together at my place on Saturdays instead.\nSee you soon,\nAn",
      },
      formal: {
        task: "Write an email to the club manager. Write about your feelings and what you think the club should do. Write 120–150 words.",
        sample: "Dear Sir or Madam,\nI am writing to express my concern about the recent changes to the cooking classes. I understand that the kitchen needs to be repaired; however, moving the classes to Thursday evening will cause problems for many members. Like me, a lot of people work until late during the week and will not be able to attend.\nIn addition, I am disappointed that the classes will be thirty minutes shorter, as we pay the same membership fee.\nI would therefore like to suggest two possible solutions. Firstly, the club could rent a kitchen at a nearby school or community centre on Saturday mornings. Alternatively, if this is not possible, members could receive a partial refund for the shorter classes.\nI would be grateful if you could consider these suggestions. I look forward to hearing from you.\nYours faithfully,\nTran Minh An",
      },
    },
  },

  speaking: {
    p1: [
      ["Please tell me about your family.", "There are four people in my family: my parents, my younger sister and me. My father is an engineer and my mother is a teacher. We live together in Hanoi, and we usually have dinner together every evening."],
      ["What do you like doing at the weekend?", "At the weekend I like to relax. On Saturday mornings I usually go for a run in the park near my house, and in the afternoon I meet my friends for coffee. On Sundays I often cook a big lunch for my family."],
      ["What is the weather like today?", "Today it's quite hot and sunny – I think it's about thirty-two degrees. It's typical weather for this time of year. I prefer cooler weather, so I'm staying inside with the air conditioning on."],
    ],
    p2: {
      pic: { emoji: "🚴‍♀️🌳☀️", desc: "Một nhóm bạn trẻ đang đạp xe trong công viên vào một buổi chiều nắng đẹp. Họ đang cười nói vui vẻ; phía sau có nhiều cây xanh và một hồ nước." },
      qs: [
        ["Describe this picture.", "In this picture, I can see a group of young people cycling in a park. It looks like a sunny afternoon. They are smiling and chatting, so they seem to be having a great time together. In the background there are lots of green trees and a lake. I think they are friends who are spending their free time doing exercise outdoors."],
        ["Tell me about the last time you did some exercise.", "The last time I did some exercise was yesterday evening. I went jogging around the lake near my house for about thirty minutes. It was quite hot, so I was really tired afterwards, but I felt much more relaxed. I try to go running three times a week."],
        ["Why do you think some people don't exercise regularly?", "I think the main reason is that people are too busy. Many people work long hours and they feel too tired to exercise in the evening. Also, gyms can be expensive. Some people simply find exercise boring, so they don't have the motivation to do it regularly."],
      ],
    },
    p3: {
      pics: [
        { emoji: "🏠👨‍👩‍👧🍲", desc: "Ảnh 1: Một gia đình đang cùng nhau nấu ăn trong căn bếp nhỏ ở nhà." },
        { emoji: "🍽️🥂🕯️", desc: "Ảnh 2: Một nhóm người đang ăn tối ở một nhà hàng sang trọng, có bồi bàn phục vụ." },
      ],
      qs: [
        ["Tell me what you see in the two pictures. What are the similarities and differences?", "Both pictures show people having a meal together. In the first picture, a family is cooking at home in a small kitchen, whereas in the second picture, a group of people are eating in an expensive restaurant. The family looks relaxed and informal, while the restaurant looks more formal and elegant. Another difference is that in the restaurant, a waiter serves the food, so the people don't have to do any work."],
        ["Which would you prefer and why?", "Personally, I'd prefer to cook at home with my family. It's cheaper, and I think the food is healthier because you know exactly what you are eating. Also, cooking together is a great way to spend time with people you love. However, going to a restaurant is nice for special occasions."],
        ["Why do you think eating out has become more popular?", "I think eating out has become more popular because people are busier than before and they don't have time to cook. Also, people have more money now, and there are many more restaurants and food delivery apps. For young people, eating out is also a way to socialise with friends."],
      ],
    },
    p4: {
      pic: { emoji: "🏆🎤👏", desc: "Một người đang đứng trên sân khấu nhận giải thưởng, khán giả vỗ tay." },
      qs: ["Tell me about a time when you achieved something you were proud of.", "How did you feel?", "Do you think competition is good for young people? Why or why not?"],
      sample: "I'd like to talk about the time I passed my university entrance exam. I studied very hard for a whole year, often until midnight, and I gave up a lot of free time. When I saw my results online, I was so happy that I actually cried. I felt proud of myself, and I also felt grateful to my parents and teachers, who supported me the whole time.\nAs for competition, I think it can be good for young people, but only to a certain extent. On the one hand, competition motivates students to work harder and to improve their skills. It also prepares them for real life, because adults have to compete for jobs. On the other hand, too much competition can cause a lot of stress, and some students lose confidence if they always compare themselves with others. So in my opinion, schools should encourage healthy competition, but they should also teach students to cooperate and to value their own progress.",
    },
  },
});
