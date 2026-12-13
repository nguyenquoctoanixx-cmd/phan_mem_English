// Đọc hiểu: mỗi bài có đoạn văn và câu hỏi trắc nghiệm (answer = vị trí đáp án đúng, từ 0).

const READING = [
  // ===================== A2 =====================
  {
    id: "r-a2-neighbour", level: "A2", title: "A new neighbour",
    text: "Last month a new family moved into the flat next to mine. On the first day, the mother knocked on my door and gave me a box of cakes. She said they came from a small village in Italy. Now her son, Marco, often helps me carry my shopping upstairs, and I help him with his English homework. I think we are going to be good friends.",
    questions: [
      { q: "When did the family move in?", options: ["Last week", "Last month", "Last year"], answer: 1 },
      { q: "What did the mother give the writer?", options: ["Flowers", "A box of cakes", "Some books"], answer: 1 },
      { q: "How does the writer help Marco?", options: ["With his shopping", "With his English homework", "With cooking"], answer: 1 },
    ],
  },
  {
    id: "r-a2-weekend", level: "A2", title: "My weekend in Da Lat",
    text: "Last weekend I went to Da Lat with my sister. We took the night bus from Ho Chi Minh City and arrived early on Saturday morning. It was much colder than at home, so we bought warm jackets at the market. In the afternoon we visited a flower garden and drank hot milk with ginger. On Sunday it rained all day, so we stayed in a small café and played cards. It wasn't a perfect trip, but we had a lot of fun.",
    questions: [
      { q: "How did they travel to Da Lat?", options: ["By plane", "By night bus", "By train"], answer: 1 },
      { q: "Why did they buy jackets?", options: ["Because it was cold", "Because they were cheap", "Because it rained"], answer: 0 },
      { q: "What did they do on Sunday?", options: ["Visited a garden", "Went to the market", "Stayed in a café"], answer: 2 },
    ],
  },
  {
    id: "r-a2-email", level: "A2", title: "An email to a friend",
    text: "Hi Lan, thanks for your email! I'm sorry I didn't answer earlier – I've been really busy with my new job at the hotel. I work from 7 a.m. to 3 p.m., so I have free time in the evenings. Are you free next Friday? There's a new Korean restaurant near the park and I'd love to try it. Let me know! Love, Hoa.",
    questions: [
      { q: "Why didn't Hoa answer earlier?", options: ["She was ill", "She was busy with her new job", "She was on holiday"], answer: 1 },
      { q: "When is Hoa free?", options: ["In the mornings", "In the evenings", "Never"], answer: 1 },
      { q: "What does Hoa want to do?", options: ["Go to a new restaurant", "Go to the park", "Visit the hotel"], answer: 0 },
    ],
  },

  // ===================== B1 =====================
  {
    id: "r-b1-wfh", level: "B1", title: "Working from home",
    text: "Since 2020, many companies have allowed their employees to work from home. Some people love it because they don't have to spend hours travelling to the office, and they can organise their day more freely. However, others find it difficult to concentrate at home, especially if they have young children. Many also say they miss chatting with their colleagues. As a result, a lot of companies now offer a 'hybrid' model: employees work in the office for two or three days a week and at home for the rest.",
    questions: [
      { q: "What is one advantage of working from home mentioned in the text?", options: ["Higher salary", "No long journey to work", "More meetings"], answer: 1 },
      { q: "Why do some people find it hard to work at home?", options: ["They can't concentrate", "Their internet is slow", "They don't have a computer"], answer: 0 },
      { q: "What does a 'hybrid' model mean here?", options: ["Working only at home", "Working only in the office", "Working partly at home and partly in the office"], answer: 2 },
    ],
  },
  {
    id: "r-b1-plastic", level: "B1", title: "Saying no to plastic",
    text: "Every year, millions of tonnes of plastic end up in the ocean, where it harms fish, birds and other sea animals. In Vietnam, more and more young people are trying to reduce the plastic they use. They carry their own water bottles, use cloth bags at the supermarket and ask for drinks without plastic straws. Some cafés now give a small discount to customers who bring their own cups. These changes may seem small, but if millions of people make them, the difference can be huge.",
    questions: [
      { q: "What is the main problem described?", options: ["Air pollution", "Plastic in the ocean", "Expensive drinks"], answer: 1 },
      { q: "What do some cafés offer?", options: ["Free straws", "A discount for bringing your own cup", "Free cloth bags"], answer: 1 },
      { q: "What is the writer's main idea?", options: ["Small changes by many people matter", "Only governments can solve the problem", "Plastic is not a real problem"], answer: 0 },
    ],
  },
  {
    id: "r-b1-sleep", level: "B1", title: "Why sleep matters",
    text: "Doctors say that most adults need between seven and nine hours of sleep a night, but many people get much less. When we don't sleep enough, it becomes harder to concentrate, remember information and control our emotions. Over time, a lack of sleep can also increase the risk of serious illnesses. Experts suggest going to bed at the same time every night, avoiding screens for an hour before sleeping and keeping the bedroom cool and dark.",
    questions: [
      { q: "How much sleep do most adults need?", options: ["5–6 hours", "7–9 hours", "10–12 hours"], answer: 1 },
      { q: "Which is NOT mentioned as an effect of too little sleep?", options: ["Poor memory", "Difficulty concentrating", "Weight loss"], answer: 2 },
      { q: "What do experts recommend?", options: ["Using your phone in bed", "Going to bed at the same time", "Sleeping in a warm room"], answer: 1 },
    ],
  },

  // ===================== B2 =====================
  {
    id: "r-b2-multitask", level: "B2", title: "The myth of multitasking",
    text: "Many of us take pride in our ability to multitask, answering emails while listening to a podcast and keeping an eye on our phones. Yet research consistently suggests that the brain does not truly perform several demanding tasks at once. Instead, it switches rapidly between them, and each switch carries a small cost in time and accuracy. Over a working day, these costs add up significantly. Psychologists therefore recommend 'single-tasking': setting aside focused blocks of time for one activity, with notifications switched off. Although it may feel slower at first, people who adopt this approach often report producing higher-quality work in less time.",
    questions: [
      { q: "According to the text, what does the brain actually do when we 'multitask'?", options: ["It performs tasks simultaneously", "It switches quickly between tasks", "It ignores the less important task"], answer: 1 },
      { q: "What is the effect of each switch?", options: ["It improves memory", "It costs some time and accuracy", "It has no effect"], answer: 1 },
      { q: "What is the writer's overall attitude to single-tasking?", options: ["Positive", "Negative", "Uncertain"], answer: 0 },
    ],
  },
  {
    id: "r-b2-gig", level: "B2", title: "The gig economy",
    text: "Ride-hailing drivers, food couriers and freelance designers are all part of what is known as the 'gig economy', in which people work on short-term tasks rather than in permanent jobs. Supporters argue that it offers flexibility: workers can choose when and how much they work, which suits students and parents in particular. Critics, however, point out that gig workers often lack basic protections such as sick pay, holiday pay and pensions. Moreover, their income can vary dramatically from one week to the next. Several countries are now debating new laws to give these workers more security without destroying the flexibility that attracts them in the first place.",
    questions: [
      { q: "What is the 'gig economy'?", options: ["Work in permanent full-time jobs", "Work based on short-term tasks", "Work only in the music industry"], answer: 1 },
      { q: "Which is a criticism of gig work?", options: ["It is too flexible", "Workers lack protections like sick pay", "It pays too much"], answer: 1 },
      { q: "What are some countries trying to do?", options: ["Ban gig work completely", "Balance security and flexibility", "Reduce flexibility"], answer: 1 },
    ],
  },
  {
    id: "r-b2-tourism", level: "B2", title: "Too many tourists?",
    text: "Tourism brings jobs and income to millions of people, yet some of the world's most popular destinations are struggling under its weight. In cities such as Venice and Barcelona, residents complain that rising rents, crowded streets and noisy holiday flats have made everyday life difficult. In response, local authorities have introduced measures ranging from entry fees for day-trippers to limits on new hotels. Critics claim these policies punish travellers, but supporters insist that without them, the very places tourists come to see could be damaged beyond repair.",
    questions: [
      { q: "What problem do residents complain about?", options: ["A lack of tourists", "Rising rents and crowded streets", "Too few hotels"], answer: 1 },
      { q: "Which measure is mentioned?", options: ["Entry fees for day-trippers", "Free public transport", "Closing airports"], answer: 0 },
      { q: "What do supporters of the measures believe?", options: ["Tourism should be banned", "Without limits, popular places could be damaged", "Hotels should be cheaper"], answer: 1 },
    ],
  },

  // ===================== C1 =====================
  {
    id: "r-c1-ai", level: "C1", title: "Machines that write",
    text: "The arrival of language models capable of producing fluent prose has prompted a wave of anxiety among educators. If a machine can draft a passable essay in seconds, what, they ask, is the point of assigning one? Yet this framing arguably misplaces the purpose of writing in education. Essays were never merely products to be graded; they were a means of compelling students to organise their thoughts, weigh evidence and commit to a position. Seen in this light, the challenge is not to ban the technology outright, which would likely prove futile, but to redesign assessment so that the process of thinking, rather than the finished text alone, becomes visible and is rewarded.",
    questions: [
      { q: "What does the writer suggest about the purpose of essays?", options: ["They exist mainly to produce grades", "They train students to think and argue", "They are no longer useful"], answer: 1 },
      { q: "What is the writer's view on banning the technology?", options: ["It is the best solution", "It would probably not work", "It should happen immediately"], answer: 1 },
      { q: "The word 'futile' is closest in meaning to:", options: ["pointless", "dangerous", "expensive"], answer: 0 },
    ],
  },
  {
    id: "r-c1-urban", level: "C1", title: "The 15-minute city",
    text: "Urban planners have increasingly championed the notion of the '15-minute city', in which residents can reach work, schools, shops and green spaces within a short walk or cycle ride. Proponents contend that such neighbourhoods reduce traffic, cut emissions and foster a stronger sense of community. Detractors, however, warn that the concept could be co-opted to restrict movement or that it glosses over the realities of people whose jobs are inevitably located far from home. Whatever its merits, the debate has exposed a deeper tension between designing cities around cars, as has largely been the case for the past century, and designing them around people.",
    questions: [
      { q: "What is the main idea of a '15-minute city'?", options: ["Everything is a short walk or ride away", "Driving takes 15 minutes", "Cities are built in 15 years"], answer: 0 },
      { q: "Which concern do detractors raise?", options: ["It increases emissions", "It may ignore people who work far away", "It is too cheap"], answer: 1 },
      { q: "According to the text, how have cities mostly been designed over the past century?", options: ["Around people", "Around cars", "Around parks"], answer: 1 },
    ],
  },
  {
    id: "r-c1-memory", level: "C1", title: "The fallibility of memory",
    text: "We tend to regard our memories as faithful recordings of the past, yet decades of psychological research paint a rather different picture. Each time a memory is recalled, it is effectively reconstructed, and in the process it may be subtly altered by our current beliefs, emotions or by information we have encountered since. Experiments have shown that participants can be led to 'remember' events that never occurred simply through suggestive questioning. The implications are far-reaching, not least for legal systems that continue to place considerable weight on eyewitness testimony.",
    questions: [
      { q: "According to research, what happens when we recall a memory?", options: ["It is played back exactly", "It is reconstructed and may change", "It disappears"], answer: 1 },
      { q: "What did experiments show?", options: ["People cannot forget anything", "People can 'remember' events that never happened", "Memory improves with age"], answer: 1 },
      { q: "Why is this important for legal systems?", options: ["They rely heavily on eyewitness accounts", "They use video evidence only", "They ignore witnesses"], answer: 0 },
    ],
  },
];
