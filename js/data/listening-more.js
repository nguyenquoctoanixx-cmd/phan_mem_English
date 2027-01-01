// Nghe: bổ sung câu chép chính tả (kèm nghĩa) và bài nghe hiểu hội thoại/độc thoại có câu hỏi.
// Nội dung tự soạn cho EnglishEasy.
(() => {
  const S = {
    A2: [
      ["My brother works in a hospital in the city centre.", "Anh trai tôi làm việc ở một bệnh viện ở trung tâm thành phố."],
      ["Can I pay by card, or do you only take cash?", "Tôi trả bằng thẻ được không, hay bạn chỉ nhận tiền mặt?"],
      ["The shop opens at nine and closes at six.", "Cửa hàng mở cửa lúc chín giờ và đóng cửa lúc sáu giờ."],
      ["We usually have dinner together on Sunday evenings.", "Chúng tôi thường ăn tối cùng nhau vào tối Chủ nhật."],
      ["I don't like coffee, but I love green tea.", "Tôi không thích cà phê, nhưng tôi rất thích trà xanh."],
      ["Is there a bank near here?", "Gần đây có ngân hàng không?"],
      ["She is wearing a red dress and black shoes.", "Cô ấy đang mặc váy đỏ và đi giày đen."],
      ["It was very cold yesterday, so I stayed at home.", "Hôm qua trời rất lạnh nên tôi ở nhà."],
      ["How long does it take to get to the airport?", "Đi đến sân bay mất bao lâu?"],
      ["Turn left at the traffic lights and go straight on.", "Rẽ trái ở đèn giao thông rồi đi thẳng."],
      ["My daughter started school last September.", "Con gái tôi bắt đầu đi học từ tháng Chín năm ngoái."],
      ["Could you speak more slowly, please?", "Bạn có thể nói chậm hơn được không?"],
      ["I'd like a table for four people, please.", "Cho tôi một bàn cho bốn người."],
      ["We are going to paint the kitchen this weekend.", "Cuối tuần này chúng tôi sẽ sơn lại nhà bếp."],
      ["He can't come to the party because he is ill.", "Anh ấy không đến dự tiệc được vì bị ốm."],
      ["The bus was late again this morning.", "Sáng nay xe buýt lại đến muộn."],
      ["I have two brothers and one sister.", "Tôi có hai anh em trai và một chị gái."],
      ["What time does the film start?", "Mấy giờ bộ phim bắt đầu?"],
      ["Please don't forget to lock the door.", "Làm ơn đừng quên khóa cửa."],
      ["My phone is broken, so I need a new one.", "Điện thoại của tôi bị hỏng nên tôi cần cái mới."],
      ["There are a lot of tourists in the old town in summer.", "Mùa hè có rất nhiều khách du lịch ở phố cổ."],
      ["I usually go to bed at about eleven o'clock.", "Tôi thường đi ngủ vào khoảng mười một giờ."],
      ["This soup is too hot. I'll wait a minute.", "Món súp này nóng quá. Tôi sẽ đợi một chút."],
      ["Do you want to come to the cinema with us?", "Bạn có muốn đi xem phim với chúng tôi không?"],
      ["She bought some fruit and vegetables at the market.", "Cô ấy mua ít hoa quả và rau ở chợ."],
      ["The train to Hanoi leaves from platform three.", "Tàu đi Hà Nội khởi hành từ sân ga số ba."],
      ["I didn't sleep well last night because of the noise.", "Đêm qua tôi ngủ không ngon vì tiếng ồn."],
      ["Our teacher gave us a lot of homework today.", "Hôm nay cô giáo giao cho chúng tôi rất nhiều bài tập."],
      ["How often do you go swimming?", "Bạn có thường xuyên đi bơi không?"],
      ["You must wear a helmet when you ride a motorbike.", "Bạn phải đội mũ bảo hiểm khi đi xe máy."],
      ["My favourite season is autumn because it's cool.", "Mùa tôi thích nhất là mùa thu vì trời mát."],
      ["Excuse me, is this seat free?", "Xin lỗi, chỗ này còn trống không?"],
      ["I'm sorry, I didn't hear what you said.", "Xin lỗi, tôi không nghe rõ bạn nói gì."],
      ["We walked along the beach and watched the sunset.", "Chúng tôi đi dạo dọc bờ biển và ngắm hoàng hôn."],
      ["Can you help me carry these bags?", "Bạn giúp tôi mang mấy cái túi này được không?"],
      ["The museum is closed on Mondays.", "Bảo tàng đóng cửa vào các ngày thứ Hai."],
      ["I think it's going to rain this afternoon.", "Tôi nghĩ chiều nay trời sẽ mưa."],
      ["He is the best player in our team.", "Anh ấy là cầu thủ giỏi nhất trong đội chúng tôi."],
      ["Let's meet outside the station at half past seven.", "Chúng ta gặp nhau ở ngoài nhà ga lúc bảy rưỡi nhé."],
      ["How many people live in your house?", "Có bao nhiêu người sống trong nhà bạn?"],
    ],
    B1: [
      ["I've just finished reading a really interesting book about space.", "Tôi vừa đọc xong một cuốn sách rất thú vị về vũ trụ."],
      ["If you need any help, just give me a call.", "Nếu bạn cần giúp gì, cứ gọi cho tôi."],
      ["The flight was cancelled because of the bad weather.", "Chuyến bay bị hủy vì thời tiết xấu."],
      ["She has worked for the same company since she left university.", "Cô ấy làm cho cùng một công ty từ khi ra trường đại học."],
      ["Could you let me know by Friday whether you can come?", "Bạn báo cho tôi trước thứ Sáu là bạn có đến được không nhé?"],
      ["I'm thinking about changing my job next year.", "Tôi đang nghĩ đến chuyện đổi việc vào năm sau."],
      ["The new shopping centre was opened by the mayor last month.", "Trung tâm thương mại mới được thị trưởng khai trương tháng trước."],
      ["You'd better take an umbrella in case it rains.", "Bạn nên mang ô phòng khi trời mưa."],
      ["We were having lunch when the fire alarm went off.", "Chúng tôi đang ăn trưa thì chuông báo cháy reo."],
      ["It's the first time I've ever tried Japanese food.", "Đây là lần đầu tiên tôi thử đồ ăn Nhật."],
      ["I'm not used to getting up so early in the morning.", "Tôi không quen dậy sớm như thế vào buổi sáng."],
      ["The hotel where we stayed had a beautiful view of the lake.", "Khách sạn nơi chúng tôi ở có tầm nhìn tuyệt đẹp ra hồ."],
      ["Although he was tired, he kept working until midnight.", "Mặc dù mệt, anh ấy vẫn làm việc đến nửa đêm."],
      ["Would you like me to send you the details by email?", "Bạn có muốn tôi gửi thông tin chi tiết qua email không?"],
      ["My doctor advised me to do more exercise.", "Bác sĩ khuyên tôi tập thể dục nhiều hơn."],
      ["The price includes breakfast and free parking.", "Giá đã bao gồm bữa sáng và chỗ đậu xe miễn phí."],
      ["I'd rather stay in tonight. I'm exhausted.", "Tối nay tôi muốn ở nhà hơn. Tôi mệt rã rời."],
      ["Students are not allowed to use their phones during the exam.", "Học sinh không được dùng điện thoại trong giờ thi."],
      ["We should have booked the tickets earlier.", "Lẽ ra chúng ta nên đặt vé sớm hơn."],
      ["How long have you been waiting for the bus?", "Bạn đã đợi xe buýt bao lâu rồi?"],
      ["Unless we leave now, we'll miss the beginning of the show.", "Nếu chúng ta không đi ngay, chúng ta sẽ lỡ phần đầu của buổi diễn."],
      ["She asked me if I had ever been to Singapore.", "Cô ấy hỏi tôi đã từng đến Singapore chưa."],
      ["The more you practise, the more confident you will become.", "Bạn càng luyện tập nhiều, bạn sẽ càng tự tin hơn."],
      ["I can't afford to buy a car at the moment.", "Hiện giờ tôi không đủ tiền mua ô tô."],
      ["Please make sure you switch off the lights before you leave.", "Hãy nhớ tắt đèn trước khi ra về."],
      ["He apologised for being late for the meeting.", "Anh ấy xin lỗi vì đến họp muộn."],
      ["Our neighbours are having their house painted this week.", "Tuần này hàng xóm nhà tôi thuê người sơn lại nhà."],
      ["I'm really looking forward to the summer holidays.", "Tôi rất mong đến kỳ nghỉ hè."],
      ["It took me almost two hours to get home because of the traffic.", "Tôi mất gần hai tiếng mới về đến nhà vì kẹt xe."],
      ["Do you know what time the library closes?", "Bạn có biết mấy giờ thư viện đóng cửa không?"],
      ["Most people prefer working from home two days a week.", "Phần lớn mọi người thích làm việc ở nhà hai ngày một tuần."],
      ["The instructions were so confusing that nobody understood them.", "Hướng dẫn rối đến mức không ai hiểu."],
      ["I used to be afraid of dogs when I was a child.", "Hồi nhỏ tôi từng sợ chó."],
      ["We're going to set up a small business selling handmade bags.", "Chúng tôi định mở một cửa hàng nhỏ bán túi thủ công."],
      ["You don't have to bring anything. We've got plenty of food.", "Bạn không cần mang gì đâu. Chúng tôi có nhiều đồ ăn lắm."],
      ["By the time we arrived, the concert had already started.", "Lúc chúng tôi đến thì buổi hòa nhạc đã bắt đầu rồi."],
      ["He's been learning to play the guitar for six months.", "Anh ấy học chơi đàn ghi-ta được sáu tháng rồi."],
      ["Recycling is one of the easiest ways to protect the environment.", "Tái chế là một trong những cách dễ nhất để bảo vệ môi trường."],
      ["Can you recommend a good place to eat around here?", "Bạn có thể giới thiệu một chỗ ăn ngon quanh đây không?"],
      ["I didn't realise how late it was until I looked at my watch.", "Đến khi nhìn đồng hồ tôi mới nhận ra đã muộn thế nào."],
    ],
    B2: [
      ["The company is planning to expand into several new markets next year.", "Công ty đang lên kế hoạch mở rộng sang một số thị trường mới vào năm sau."],
      ["If I hadn't missed the train, I would have arrived on time.", "Nếu tôi không lỡ tàu thì tôi đã đến đúng giờ."],
      ["She's the kind of person who always sees the positive side of things.", "Cô ấy là kiểu người luôn nhìn thấy mặt tích cực của mọi việc."],
      ["Research suggests that regular exercise can improve your memory.", "Nghiên cứu cho thấy tập thể dục đều đặn có thể cải thiện trí nhớ."],
      ["You can't have seen him at the office. He's on holiday this week.", "Bạn không thể đã thấy anh ấy ở văn phòng được. Tuần này anh ấy đi nghỉ."],
      ["The project was delayed due to a shortage of qualified staff.", "Dự án bị chậm do thiếu nhân viên có chuyên môn."],
      ["It's high time we did something about the traffic in this city.", "Đã đến lúc chúng ta phải làm gì đó với giao thông ở thành phố này."],
      ["Not only is the apartment spacious, but it's also very affordable.", "Căn hộ không chỉ rộng rãi mà còn rất vừa túi tiền."],
      ["The manager insisted on checking every detail before the launch.", "Người quản lý nhất quyết kiểm tra từng chi tiết trước buổi ra mắt."],
      ["I'd appreciate it if you could keep this information confidential.", "Tôi sẽ rất cảm kích nếu anh giữ kín thông tin này."],
      ["The bridge is thought to have been built in the twelfth century.", "Người ta cho rằng cây cầu được xây vào thế kỷ mười hai."],
      ["Whatever happens, don't lose sight of your long-term goals.", "Dù có chuyện gì xảy ra, đừng đánh mất mục tiêu dài hạn của bạn."],
      ["Customers have complained about the poor quality of the service.", "Khách hàng đã phàn nàn về chất lượng dịch vụ kém."],
      ["Had we known about the strike, we would have changed our plans.", "Nếu biết trước về cuộc đình công, chúng tôi đã thay đổi kế hoạch."],
      ["The number of people working remotely has risen dramatically.", "Số người làm việc từ xa đã tăng mạnh."],
      ["He was accused of leaking confidential documents to the press.", "Anh ta bị buộc tội làm lộ tài liệu mật cho báo chí."],
      ["I'm considering taking a year off to travel around South America.", "Tôi đang cân nhắc nghỉ một năm để đi du lịch khắp Nam Mỹ."],
      ["The decision to close the factory was met with strong opposition.", "Quyết định đóng cửa nhà máy đã vấp phải sự phản đối mạnh mẽ."],
      ["Provided that the weather stays fine, the event will take place outdoors.", "Miễn là thời tiết vẫn đẹp, sự kiện sẽ diễn ra ngoài trời."],
      ["I wish you had told me about the problem earlier.", "Giá mà bạn nói với tôi về vấn đề đó sớm hơn."],
      ["They're expected to announce the results at the end of the month.", "Họ dự kiến công bố kết quả vào cuối tháng."],
      ["There's no point in arguing about it now. The decision has been made.", "Giờ có cãi nhau về chuyện đó cũng vô ích. Quyết định đã được đưa ra rồi."],
      ["The film was so gripping that I couldn't take my eyes off the screen.", "Bộ phim hấp dẫn đến mức tôi không thể rời mắt khỏi màn hình."],
      ["Many experts believe that the housing market will slow down.", "Nhiều chuyên gia tin rằng thị trường nhà đất sẽ chững lại."],
      ["She must have been practising for years to play like that.", "Chắc hẳn cô ấy đã luyện tập nhiều năm mới chơi được như thế."],
      ["We need to strike a balance between economic growth and the environment.", "Chúng ta cần cân bằng giữa tăng trưởng kinh tế và môi trường."],
      ["The survey revealed that most employees feel undervalued.", "Cuộc khảo sát cho thấy phần lớn nhân viên cảm thấy không được coi trọng."],
      ["I'll have finished the report by the time you get back.", "Tôi sẽ làm xong báo cáo trước khi bạn quay lại."],
      ["It's worth checking the reviews before you book a hotel.", "Nên xem các đánh giá trước khi đặt khách sạn."],
      ["The government has introduced new measures to reduce air pollution.", "Chính phủ đã đưa ra các biện pháp mới để giảm ô nhiễm không khí."],
      ["He was reluctant to accept the offer without discussing it with his family.", "Anh ấy ngần ngại nhận lời đề nghị khi chưa bàn với gia đình."],
      ["Despite having little experience, she handled the situation brilliantly.", "Dù chưa nhiều kinh nghiệm, cô ấy đã xử lý tình huống rất xuất sắc."],
      ["The longer you leave the problem, the worse it will get.", "Bạn để vấn đề càng lâu thì nó càng tệ hơn."],
      ["We had our car serviced before the long journey.", "Chúng tôi mang xe đi bảo dưỡng trước chuyến đi dài."],
      ["It's unlikely that the price of fuel will fall in the near future.", "Giá nhiên liệu khó có khả năng giảm trong tương lai gần."],
      ["The meeting ran over, so I had to cancel my next appointment.", "Cuộc họp kéo dài quá giờ nên tôi phải hủy cuộc hẹn tiếp theo."],
      ["Social media has completely changed the way we communicate.", "Mạng xã hội đã thay đổi hoàn toàn cách chúng ta giao tiếp."],
      ["You should have asked for permission before using the equipment.", "Lẽ ra bạn phải xin phép trước khi dùng thiết bị."],
      ["The charity relies heavily on donations from the public.", "Tổ chức từ thiện phụ thuộc rất nhiều vào tiền quyên góp của công chúng."],
      ["I'm afraid we're fully booked for the whole weekend.", "Tôi e là chúng tôi đã kín chỗ cả cuối tuần."],
    ],
    C1: [
      ["Rarely do we see such a remarkable performance from a young artist.", "Hiếm khi chúng ta được thấy một màn trình diễn xuất sắc như vậy từ một nghệ sĩ trẻ."],
      ["The proposal, while ambitious, fails to address the underlying problem.", "Đề xuất này tuy tham vọng nhưng không giải quyết được vấn đề gốc rễ."],
      ["It's not so much the cost that worries me as the time involved.", "Điều làm tôi lo không hẳn là chi phí mà là thời gian bỏ ra."],
      ["Little did they know that their lives were about to change forever.", "Họ hoàn toàn không biết rằng cuộc đời mình sắp thay đổi mãi mãi."],
      ["The report attributes the decline in sales to increased competition.", "Báo cáo cho rằng doanh số giảm là do cạnh tranh gia tăng."],
      ["Were the government to raise taxes, consumer spending would fall.", "Nếu chính phủ tăng thuế, chi tiêu của người tiêu dùng sẽ giảm."],
      ["She was on the verge of giving up when she finally got a breakthrough.", "Cô ấy suýt bỏ cuộc thì cuối cùng cũng có bước đột phá."],
      ["The extent to which technology shapes our behaviour is often underestimated.", "Mức độ công nghệ định hình hành vi của chúng ta thường bị đánh giá thấp."],
      ["Under no circumstances should the fire doors be left open.", "Trong bất kỳ trường hợp nào cũng không được để cửa thoát hiểm mở."],
      ["His argument, compelling as it may be, rests on a false assumption.", "Lập luận của anh ấy, dù có sức thuyết phục đến đâu, vẫn dựa trên một giả định sai."],
      ["The initiative has been widely praised for its innovative approach.", "Sáng kiến này được khen ngợi rộng rãi vì cách tiếp cận đổi mới."],
      ["It remains to be seen whether the new policy will have any real impact.", "Vẫn còn phải chờ xem chính sách mới có tác động thực sự nào không."],
      ["No sooner had the meeting begun than the power went off.", "Cuộc họp vừa bắt đầu thì mất điện."],
      ["The findings cast doubt on the effectiveness of the treatment.", "Các phát hiện này làm dấy lên nghi ngờ về hiệu quả của phương pháp điều trị."],
      ["What struck me most was how calm everyone remained during the crisis.", "Điều khiến tôi ấn tượng nhất là mọi người vẫn bình tĩnh thế nào trong khủng hoảng."],
      ["The merger is likely to result in significant job losses.", "Vụ sáp nhập có khả năng dẫn đến việc cắt giảm nhiều việc làm."],
      ["Had it not been for her support, I would never have completed the course.", "Nếu không có sự hỗ trợ của cô ấy, tôi đã không bao giờ hoàn thành khóa học."],
      ["There is a growing consensus that urgent action is needed.", "Ngày càng có sự đồng thuận rằng cần hành động khẩn cấp."],
      ["The committee is yet to reach a decision on the matter.", "Ủy ban vẫn chưa đi đến quyết định về vấn đề này."],
      ["So complex was the problem that it took months to resolve.", "Vấn đề phức tạp đến mức phải mất nhiều tháng mới giải quyết được."],
      ["Critics argue that the reforms do not go far enough.", "Những người phản biện cho rằng các cải cách chưa đủ mạnh."],
      ["The museum houses an extensive collection of ancient ceramics.", "Bảo tàng lưu giữ một bộ sưu tập đồ gốm cổ phong phú."],
      ["It is imperative that all staff comply with the new regulations.", "Bắt buộc mọi nhân viên phải tuân thủ các quy định mới."],
      ["The candidate's lack of experience was offset by her enthusiasm.", "Sự thiếu kinh nghiệm của ứng viên được bù đắp bằng sự nhiệt tình."],
      ["Only by working together can we hope to tackle climate change.", "Chỉ bằng cách hợp tác chúng ta mới có hy vọng giải quyết biến đổi khí hậu."],
      ["The new legislation has far-reaching implications for small businesses.", "Luật mới có những tác động sâu rộng đến các doanh nghiệp nhỏ."],
      ["He tends to gloss over the weaknesses in his own proposals.", "Anh ấy có xu hướng lướt qua những điểm yếu trong đề xuất của chính mình."],
      ["Far from solving the problem, the changes have made it worse.", "Những thay đổi không những không giải quyết được vấn đề mà còn làm nó tệ hơn."],
      ["The data should be interpreted with caution given the small sample.", "Dữ liệu cần được diễn giải thận trọng vì mẫu nhỏ."],
      ["She has a knack for explaining complicated ideas in simple terms.", "Cô ấy có tài giải thích những ý tưởng phức tạp bằng lời lẽ đơn giản."],
      ["The city's rapid growth has put considerable strain on public services.", "Sự phát triển nhanh của thành phố đã gây áp lực lớn lên các dịch vụ công."],
      ["Whether or not the plan succeeds depends largely on public support.", "Kế hoạch có thành công hay không phụ thuộc phần lớn vào sự ủng hộ của công chúng."],
      ["Such was the demand that tickets sold out within minutes.", "Nhu cầu lớn đến mức vé bán hết chỉ trong vài phút."],
      ["The author draws on her own experience to explore the theme of loss.", "Tác giả dựa vào trải nghiệm của chính mình để khai thác chủ đề mất mát."],
      ["It would be naive to assume that the problem will simply go away.", "Thật ngây thơ nếu cho rằng vấn đề sẽ tự biến mất."],
      ["Public confidence in the institution has been severely undermined.", "Niềm tin của công chúng vào tổ chức này đã bị suy giảm nghiêm trọng."],
      ["The two studies arrived at strikingly different conclusions.", "Hai nghiên cứu đưa ra những kết luận khác nhau một cách đáng kinh ngạc."],
      ["Given the circumstances, the team's performance was commendable.", "Xét trong hoàn cảnh đó, thành tích của đội rất đáng khen."],
      ["The scheme was abandoned owing to a lack of funding.", "Kế hoạch bị bỏ dở do thiếu kinh phí."],
      ["In hindsight, we should have consulted the local community first.", "Nhìn lại, lẽ ra chúng ta nên tham khảo ý kiến cộng đồng địa phương trước."],
    ],
  };
  for (const [level, list] of Object.entries(S))
    list.forEach(([text, vi], i) => LISTENING.push({ id: `l2-${level.toLowerCase()}-${i}`, level, text, vi }));
})();

// Nghe hiểu: mỗi bài là một đoạn hội thoại (A/B, đọc bằng hai giọng) hoặc độc thoại, kèm câu hỏi trắc nghiệm.
// lines: [người nói, câu]; người nói "N" là người dẫn/thông báo.
const LISTEN_TALKS = [
  // ----- A2 -----
  { id: "lt-a2-1", level: "A2", title: "Ở quán cà phê", lines: [
    ["A", "Hi. Can I have a large coffee with milk, please?"], ["B", "Sure. Anything else?"],
    ["A", "Yes, a piece of chocolate cake."], ["B", "That's six dollars fifty, please."], ["A", "Here you are. Can I pay by card?"], ["B", "Of course."]],
    questions: [
      { q: "What does the customer order to drink?", options: ["Tea", "A large coffee with milk", "Orange juice"], answer: 1 },
      { q: "How much does the customer pay?", options: ["$5.50", "$6.15", "$6.50"], answer: 2 },
      { q: "How does the customer pay?", options: ["By card", "In cash", "By phone"], answer: 0 }] },
  { id: "lt-a2-2", level: "A2", title: "Hỏi đường", lines: [
    ["A", "Excuse me, how do I get to the post office?"], ["B", "Go straight on and take the second street on the right."],
    ["A", "Is it far?"], ["B", "No, it's about five minutes on foot. It's next to the bank."], ["A", "Thank you very much."]],
    questions: [
      { q: "Where does the man want to go?", options: ["The bank", "The post office", "The station"], answer: 1 },
      { q: "Which street should he take?", options: ["The first on the left", "The second on the right", "The second on the left"], answer: 1 },
      { q: "What is next to the post office?", options: ["A bank", "A school", "A café"], answer: 0 }] },
  { id: "lt-a2-3", level: "A2", title: "Thông báo trên tàu", lines: [
    ["N", "Good morning, passengers. This train is going to Da Nang. We will arrive at eleven forty-five. The restaurant car is in the middle of the train and it is open until ten o'clock. Please do not leave your bags in the doorways. Thank you."]],
    questions: [
      { q: "What time will the train arrive?", options: ["10:00", "11:15", "11:45"], answer: 2 },
      { q: "Where is the restaurant car?", options: ["At the front", "In the middle", "At the back"], answer: 1 },
      { q: "What must passengers not do?", options: ["Eat on the train", "Leave bags in the doorways", "Use their phones"], answer: 1 }] },
  { id: "lt-a2-4", level: "A2", title: "Kế hoạch cuối tuần", lines: [
    ["A", "What are you doing on Saturday?"], ["B", "I'm going to the market in the morning. Then I'm meeting Lan for lunch."],
    ["A", "Do you want to play badminton in the afternoon?"], ["B", "I'd love to, but I have to help my mum. What about Sunday?"], ["A", "Sunday is fine. Let's meet at four."]],
    questions: [
      { q: "What is the woman doing on Saturday morning?", options: ["Playing badminton", "Going to the market", "Helping her mum"], answer: 1 },
      { q: "Who is she having lunch with?", options: ["Her mum", "Lan", "Her brother"], answer: 1 },
      { q: "When will they play badminton?", options: ["Saturday afternoon", "Sunday at four", "Sunday morning"], answer: 1 }] },
  { id: "lt-a2-5", level: "A2", title: "Gọi điện cho phòng khám", lines: [
    ["A", "Good morning, City Clinic."], ["B", "Hello. I'd like to see a doctor, please. I've got a bad headache."],
    ["A", "Can you come at three o'clock this afternoon?"], ["B", "Sorry, I'm at work then. Is there anything later?"], ["A", "Yes, at half past five with Doctor Minh."], ["B", "Perfect, thank you."]],
    questions: [
      { q: "What is the problem?", options: ["A sore throat", "A bad headache", "A stomach ache"], answer: 1 },
      { q: "Why can't he come at three?", options: ["He is at work", "He is at school", "He is travelling"], answer: 0 },
      { q: "What time is the appointment?", options: ["3:00", "5:00", "5:30"], answer: 2 }] },
  { id: "lt-a2-6", level: "A2", title: "Giới thiệu bản thân", lines: [
    ["N", "Hi, my name is Hoa. I'm twenty-five and I'm a nurse. I live in a small flat with my sister near the river. I work at night three times a week, so I sleep in the morning. In my free time I like cooking and watching films. At the weekend I often visit my parents in the countryside."]],
    questions: [
      { q: "What is Hoa's job?", options: ["Teacher", "Nurse", "Cook"], answer: 1 },
      { q: "Who does she live with?", options: ["Her parents", "Her sister", "Her friend"], answer: 1 },
      { q: "What does she often do at the weekend?", options: ["Watch films", "Visit her parents", "Work at night"], answer: 1 }] },
  { id: "lt-a2-7", level: "A2", title: "Mua áo", lines: [
    ["A", "Can I help you?"], ["B", "Yes, I like this blue shirt. Do you have it in a medium?"],
    ["A", "Let me check. Sorry, we only have small and large in blue. But we have a medium in white."], ["B", "OK, I'll try the white one. Where are the changing rooms?"], ["A", "Over there, next to the stairs."]],
    questions: [
      { q: "What size does the customer want?", options: ["Small", "Medium", "Large"], answer: 1 },
      { q: "Which shirt will she try?", options: ["The blue one", "The white one", "The black one"], answer: 1 },
      { q: "Where are the changing rooms?", options: ["Next to the stairs", "Near the door", "Upstairs"], answer: 0 }] },
  { id: "lt-a2-8", level: "A2", title: "Dự báo thời tiết", lines: [
    ["N", "Here is the weather for tomorrow. In the north it will be cold and cloudy, about twelve degrees. In the centre there will be heavy rain in the afternoon. In the south it will be sunny and hot, around thirty-three degrees, so don't forget your hat and drink plenty of water."]],
    questions: [
      { q: "What will the weather be like in the north?", options: ["Sunny and hot", "Cold and cloudy", "Rainy and windy"], answer: 1 },
      { q: "When will it rain in the centre?", options: ["In the morning", "In the afternoon", "At night"], answer: 1 },
      { q: "What is the temperature in the south?", options: ["About 12°C", "About 23°C", "About 33°C"], answer: 2 }] },
  // ----- B1 -----
  { id: "lt-b1-1", level: "B1", title: "Đổi lịch họp", lines: [
    ["A", "Hi Nam, it's Linh. I'm afraid I can't make the meeting on Tuesday. Something urgent has come up."],
    ["B", "No problem. Would Wednesday morning suit you instead?"], ["A", "Wednesday is difficult, but Thursday any time before two would be fine."],
    ["B", "Let's say Thursday at ten, then. I'll book the small meeting room."], ["A", "Great. Could you also send me the sales figures before then?"], ["B", "Sure, I'll email them tomorrow."]],
    questions: [
      { q: "Why is Linh calling?", options: ["To cancel a holiday", "To change the meeting day", "To book a room"], answer: 1 },
      { q: "When is the new meeting?", options: ["Wednesday morning", "Thursday at ten", "Thursday at two"], answer: 1 },
      { q: "What will Nam send?", options: ["The sales figures", "The meeting agenda", "A contract"], answer: 0 }] },
  { id: "lt-b1-2", level: "B1", title: "Đặt phòng khách sạn", lines: [
    ["A", "Good afternoon, Seaview Hotel. How can I help?"], ["B", "I'd like to book a double room for three nights, from the fifteenth of June."],
    ["A", "We have a room with a sea view for ninety dollars a night, or one facing the garden for seventy."], ["B", "I'll take the garden one. Is breakfast included?"],
    ["A", "Yes, breakfast is included, and there's free parking as well."], ["B", "Lovely. Can I check in early? My flight lands at eight in the morning."], ["A", "I can't promise, but we'll do our best."]],
    questions: [
      { q: "How many nights does the guest want to stay?", options: ["Two", "Three", "Fifteen"], answer: 1 },
      { q: "How much will the guest pay per night?", options: ["$70", "$90", "$80"], answer: 0 },
      { q: "What does the guest ask about at the end?", options: ["Free parking", "Checking in early", "A late breakfast"], answer: 1 }] },
  { id: "lt-b1-3", level: "B1", title: "Thông báo ở trường", lines: [
    ["N", "Attention, all students. Because of the heavy rain, this afternoon's football match has been cancelled and will take place next Friday instead. The library will stay open until eight p.m. this week for students preparing for exams. Finally, if you have lost a black umbrella, please collect it from the main office."]],
    questions: [
      { q: "Why was the match cancelled?", options: ["The teacher is ill", "Heavy rain", "Exams"], answer: 1 },
      { q: "When will the match take place?", options: ["Tomorrow", "This Friday", "Next Friday"], answer: 2 },
      { q: "Why is the library open longer?", options: ["For exam preparation", "For a football meeting", "For a book sale"], answer: 0 }] },
  { id: "lt-b1-4", level: "B1", title: "Chọn khóa học", lines: [
    ["A", "I'm thinking of doing an evening course. Any ideas?"], ["B", "What about photography? I did it last year and really enjoyed it."],
    ["A", "It sounds fun, but the equipment is expensive. I was thinking of something more practical, like accounting."],
    ["B", "That would definitely help with your job. The college near the station runs one on Monday and Wednesday evenings."], ["A", "Perfect. I finish work at five, so that works for me."]],
    questions: [
      { q: "Why doesn't the woman choose photography?", options: ["It is boring", "The equipment is expensive", "It is too far"], answer: 1 },
      { q: "Which course does she prefer?", options: ["Accounting", "Cooking", "Photography"], answer: 0 },
      { q: "When is the course held?", options: ["At the weekend", "Monday and Wednesday evenings", "Every morning"], answer: 1 }] },
  { id: "lt-b1-5", level: "B1", title: "Tin nhắn thoại", lines: [
    ["N", "Hi Mai, it's Tuan. I'm just calling about the birthday party for Dad on Saturday. I've ordered the cake, but I haven't had time to buy the decorations. Could you pick some up on your way home? Also, Aunt Ha can't come because she's got a cold, so there'll be twelve people, not thirteen. Call me back when you get this."]],
    questions: [
      { q: "Whose birthday is it?", options: ["Mai's", "Their dad's", "Aunt Ha's"], answer: 1 },
      { q: "What does Tuan ask Mai to buy?", options: ["The cake", "The decorations", "A present"], answer: 1 },
      { q: "How many people will come?", options: ["Twelve", "Thirteen", "Twenty"], answer: 0 }] },
  { id: "lt-b1-6", level: "B1", title: "Phàn nàn về đơn hàng", lines: [
    ["A", "Hello, I ordered a lamp from your website last week, but it arrived broken."], ["B", "I'm very sorry to hear that. Could you give me your order number?"],
    ["A", "Yes, it's four-seven-two-nine."], ["B", "Thank you. Would you like a replacement or a full refund?"],
    ["A", "A replacement, please. I really like the design."], ["B", "No problem. We'll send a new one today, and a driver will collect the broken one when he delivers it."]],
    questions: [
      { q: "What was wrong with the lamp?", options: ["It was the wrong colour", "It arrived broken", "It never arrived"], answer: 1 },
      { q: "What does the customer choose?", options: ["A refund", "A replacement", "A discount"], answer: 1 },
      { q: "What will happen to the broken lamp?", options: ["The customer throws it away", "A driver collects it", "The customer posts it back"], answer: 1 }] },
  { id: "lt-b1-7", level: "B1", title: "Chia sẻ về sức khỏe", lines: [
    ["N", "A year ago I felt tired all the time, so I decided to change my habits. I stopped drinking sugary drinks and started cycling to work instead of taking the bus. At first it was hard, especially in the rain, but after about a month I felt much better. I now sleep well and I've saved quite a lot of money on bus tickets."]],
    questions: [
      { q: "Why did the speaker change his habits?", options: ["He felt tired all the time", "His doctor told him to", "He lost his job"], answer: 0 },
      { q: "How does he get to work now?", options: ["By bus", "By bike", "On foot"], answer: 1 },
      { q: "What is one extra benefit he mentions?", options: ["He has more friends", "He saves money", "He works less"], answer: 1 }] },
  { id: "lt-b1-8", level: "B1", title: "Lên kế hoạch du lịch", lines: [
    ["A", "So, shall we go to Sapa or Phu Quoc in October?"], ["B", "I'd prefer the beach, but I've heard October can be rainy in Phu Quoc."],
    ["A", "That's true. Sapa is cooler and the rice fields are beautiful at that time."], ["B", "OK, let's go to Sapa. Should we take the night train or the bus?"],
    ["A", "The train is more comfortable, although it's a bit more expensive."], ["B", "Let's take the train then. I'll book the tickets tonight."]],
    questions: [
      { q: "Why don't they choose Phu Quoc?", options: ["It's too expensive", "It can be rainy in October", "It's too far"], answer: 1 },
      { q: "How will they travel?", options: ["By night train", "By bus", "By plane"], answer: 0 },
      { q: "What does the man say about the train?", options: ["It is cheaper", "It is more comfortable", "It is faster"], answer: 1 }] },
  // ----- B2 -----
  { id: "lt-b2-1", level: "B2", title: "Phỏng vấn xin việc", lines: [
    ["A", "So, why do you want to leave your current position?"], ["B", "I've learned a lot there, but I feel I've reached a point where there's no room to grow."],
    ["A", "What would you say is your greatest weakness?"], ["B", "I sometimes find it hard to delegate. I've been working on trusting my team more, and it's made a real difference."],
    ["A", "And where do you see yourself in five years?"], ["B", "Ideally, leading a small team and contributing to strategic decisions."]],
    questions: [
      { q: "Why does the candidate want to leave her job?", options: ["The salary is low", "There is no room to grow", "She dislikes her manager"], answer: 1 },
      { q: "What weakness does she mention?", options: ["Being late", "Finding it hard to delegate", "Public speaking"], answer: 1 },
      { q: "What is her five-year goal?", options: ["To start her own company", "To lead a small team", "To work abroad"], answer: 1 }] },
  { id: "lt-b2-2", level: "B2", title: "Bản tin kinh tế", lines: [
    ["N", "Figures released this morning show that unemployment fell slightly last quarter, largely thanks to growth in the tourism sector. However, manufacturing output dropped for the third month in a row, which analysts blame on weaker demand from overseas. The central bank is expected to keep interest rates unchanged when it meets next week."]],
    questions: [
      { q: "What caused the fall in unemployment?", options: ["Growth in tourism", "New factories", "Lower taxes"], answer: 0 },
      { q: "What happened to manufacturing output?", options: ["It rose", "It fell for the third month", "It stayed the same"], answer: 1 },
      { q: "What is the central bank expected to do?", options: ["Raise interest rates", "Cut interest rates", "Keep rates unchanged"], answer: 2 }] },
  { id: "lt-b2-3", level: "B2", title: "Tranh luận: làm việc từ xa", lines: [
    ["A", "I honestly think working from home has made our team more productive."], ["B", "Maybe in terms of output, but I'm worried we're losing something. New staff barely know anyone."],
    ["A", "That's a fair point. Perhaps we could have one fixed office day each week."], ["B", "I'd go along with that, as long as it's the same day for everyone. Otherwise there's no point."], ["A", "Agreed. Let's propose Wednesdays at the next meeting."]],
    questions: [
      { q: "What is the woman's main concern?", options: ["Lower output", "New staff not knowing colleagues", "The cost of the office"], answer: 1 },
      { q: "What compromise do they agree on?", options: ["Working from home every day", "One fixed office day each week", "Coming in only for meetings"], answer: 1 },
      { q: "What condition does the woman add?", options: ["It must be the same day for everyone", "It must be optional", "It must be on Fridays"], answer: 0 }] },
  { id: "lt-b2-4", level: "B2", title: "Hướng dẫn tham quan bảo tàng", lines: [
    ["N", "Welcome to the City Museum. Our tour will last about ninety minutes. We'll start with the history gallery on the ground floor, then move upstairs to the modern art collection. Photography is allowed everywhere except in the special exhibition on the second floor, where the paintings are on loan from a private collector. The café on the top floor offers a ten percent discount to anyone with a tour ticket."]],
    questions: [
      { q: "Where does the tour begin?", options: ["On the top floor", "In the history gallery", "In the special exhibition"], answer: 1 },
      { q: "Why is photography not allowed in the special exhibition?", options: ["The lights are weak", "The paintings are on loan", "It is too crowded"], answer: 1 },
      { q: "Who gets a discount at the café?", options: ["Students", "Anyone with a tour ticket", "Museum members only"], answer: 1 }] },
  { id: "lt-b2-5", level: "B2", title: "Sửa xe", lines: [
    ["A", "We've had a look at your car. The brakes need replacing, and the battery is quite old."], ["B", "How much will that come to?"],
    ["A", "Around three hundred for the brakes. The battery's another hundred, but that can probably wait a few months."],
    ["B", "Let's just do the brakes for now, then. When will it be ready?"], ["A", "We need to order the parts, so tomorrow afternoon at the earliest."]],
    questions: [
      { q: "What must be repaired now?", options: ["The battery", "The brakes", "The tyres"], answer: 1 },
      { q: "How much will the customer pay today?", options: ["About $100", "About $300", "About $400"], answer: 1 },
      { q: "Why won't the car be ready today?", options: ["The mechanic is busy", "The parts must be ordered", "The garage is closing"], answer: 1 }] },
  { id: "lt-b2-6", level: "B2", title: "Podcast: thói quen đọc sách", lines: [
    ["N", "People often tell me they don't have time to read. What I suggest is to stop thinking about reading as something that needs an hour of peace and quiet. I read in tiny pockets of time: ten minutes on the bus, five while the rice is cooking. Over a year that adds up to more than twenty books. The key is to always carry something with you, even if it's just an e-book on your phone."]],
    questions: [
      { q: "What is the speaker's main advice?", options: ["Read for an hour every day", "Read in small pockets of time", "Only read paper books"], answer: 1 },
      { q: "How many books does the speaker read a year?", options: ["About ten", "More than twenty", "About fifty"], answer: 1 },
      { q: "What does the speaker say is 'the key'?", options: ["Always carrying something to read", "Reading before bed", "Joining a book club"], answer: 0 }] },
  { id: "lt-b2-7", level: "B2", title: "Cuộc gọi của khách hàng", lines: [
    ["A", "I'm calling because I was charged twice for my subscription this month."], ["B", "I do apologise. I can see the double payment. It was caused by a system error on our side."],
    ["A", "Will I get the money back?"], ["B", "Yes, the refund will appear in your account within five working days. And as a goodwill gesture, we'll give you next month free."], ["A", "Well, that's very generous. Thank you."]],
    questions: [
      { q: "What was the problem?", options: ["The service stopped working", "The customer was charged twice", "The price went up"], answer: 1 },
      { q: "What caused the problem?", options: ["A system error", "The customer's bank", "A wrong address"], answer: 0 },
      { q: "What extra offer does the company make?", options: ["A discount voucher", "A free month", "A new device"], answer: 1 }] },
  { id: "lt-b2-8", level: "B2", title: "Bài nói về rác thải nhựa", lines: [
    ["N", "Many people assume that recycling alone will solve the plastic problem. In reality, less than ten percent of plastic ever made has been recycled. That's why experts increasingly focus on reducing how much we use in the first place. Simple changes, such as refusing single-use bags or buying products with less packaging, may seem small, but when millions of people adopt them, the impact is considerable."]],
    questions: [
      { q: "What common belief does the speaker challenge?", options: ["Plastic is harmless", "Recycling alone will solve the problem", "Plastic is cheap"], answer: 1 },
      { q: "How much plastic has been recycled?", options: ["Less than 10%", "About 25%", "More than half"], answer: 0 },
      { q: "What do experts focus on?", options: ["Building more factories", "Reducing plastic use", "Burning plastic"], answer: 1 }] },
  // ----- C1 -----
  { id: "lt-c1-1", level: "C1", title: "Thảo luận chính sách đô thị", lines: [
    ["A", "The congestion charge has cut traffic in the centre by nearly a fifth. I'd call that a success."],
    ["B", "On paper, yes. But traders in the centre claim footfall has dropped, and the poorest drivers are hit hardest."],
    ["A", "Some of that revenue is being reinvested in public transport, though, which benefits exactly those people."],
    ["B", "Only if the improvements actually materialise. So far, the new bus routes are largely on the drawing board."]],
    questions: [
      { q: "What effect has the charge had on traffic?", options: ["It has doubled", "It has fallen by nearly a fifth", "It has not changed"], answer: 1 },
      { q: "What is the woman's main objection?", options: ["The charge is too low", "It hurts traders and poorer drivers", "It is hard to pay"], answer: 1 },
      { q: "What does she imply about the new bus routes?", options: ["They are already very popular", "They mostly exist only as plans", "They are too expensive"], answer: 1 }] },
  { id: "lt-c1-2", level: "C1", title: "Bài giảng về trí nhớ", lines: [
    ["N", "Contrary to popular belief, memory is not like a video recording. Each time we recall an event, we effectively reconstruct it, and in doing so we may unknowingly alter details. This is why eyewitness testimony, however confident, can be remarkably unreliable. Interestingly, the more often a memory is retold, the more vivid it feels, yet this vividness bears little relation to its accuracy."]],
    questions: [
      { q: "What comparison does the lecturer reject?", options: ["Memory is like a muscle", "Memory is like a video recording", "Memory is like a library"], answer: 1 },
      { q: "Why can eyewitness testimony be unreliable?", options: ["Witnesses lie on purpose", "Recalling reconstructs and may alter details", "Witnesses forget everything"], answer: 1 },
      { q: "What is said about vivid memories?", options: ["They are always accurate", "Vividness says little about accuracy", "They fade quickly"], answer: 1 }] },
  { id: "lt-c1-3", level: "C1", title: "Họp dự án", lines: [
    ["A", "We're now three weeks behind schedule. Realistically, can we still launch in March?"],
    ["B", "Only if we scale back the first release. The reporting module, for instance, could follow a month later."],
    ["A", "The client was adamant that reporting is essential from day one."],
    ["B", "Then we either bring in two more developers or push the launch. I'd rather be upfront with them now than apologise later."]],
    questions: [
      { q: "What is the current situation?", options: ["The project is ahead of schedule", "The project is three weeks behind", "The project has been cancelled"], answer: 1 },
      { q: "What did the client insist on?", options: ["A March launch", "Reporting from day one", "A lower price"], answer: 1 },
      { q: "What does the man prefer?", options: ["Hiding the delay", "Being honest with the client now", "Cancelling the reporting module"], answer: 1 }] },
  { id: "lt-c1-4", level: "C1", title: "Bình luận sách", lines: [
    ["N", "The novel's premise is undeniably intriguing: a town where nobody can lie. Yet the author seems unsure what to do with it. The opening chapters are sharp and witty, but by the midpoint the plot loses momentum and the characters become mouthpieces for rather heavy-handed moral lessons. It's a book I admired in parts but struggled to finish."]],
    questions: [
      { q: "What does the reviewer think of the premise?", options: ["It is dull", "It is intriguing", "It is copied"], answer: 1 },
      { q: "What goes wrong in the middle of the book?", options: ["The plot loses momentum", "It becomes too funny", "New characters appear"], answer: 0 },
      { q: "What is the reviewer's overall view?", options: ["Wholly positive", "Mixed", "Completely negative"], answer: 1 }] },
  { id: "lt-c1-5", level: "C1", title: "Phỏng vấn nhà khoa học", lines: [
    ["A", "Your team's findings on microplastics in drinking water made headlines. Should people be alarmed?"],
    ["B", "Concerned, perhaps, but not alarmed. We detected particles in most samples, but we simply don't yet know what levels, if any, are harmful."],
    ["A", "So what's the priority now?"], ["B", "Standardising how we measure them. At the moment, different labs use different methods, so the results are hard to compare."]],
    questions: [
      { q: "How does the scientist describe the appropriate reaction?", options: ["Alarm", "Concern but not alarm", "Complete indifference"], answer: 1 },
      { q: "What is still unknown?", options: ["Whether particles exist", "Which levels are harmful", "Where the samples came from"], answer: 1 },
      { q: "What does she see as the priority?", options: ["Banning plastic bottles", "Standardising measurement methods", "Publishing more articles"], answer: 1 }] },
  { id: "lt-c1-6", level: "C1", title: "Bài nói về giáo dục", lines: [
    ["N", "We often judge schools by exam results, as if they were the sole measure of success. But employers consistently report that what graduates lack is not knowledge, but the ability to collaborate, to handle ambiguity and to recover from failure. If we're serious about preparing young people for work, assessment needs to reward these qualities rather than treating them as optional extras."]],
    questions: [
      { q: "What does the speaker criticise?", options: ["Judging schools only by exam results", "Teachers' salaries", "Long school holidays"], answer: 0 },
      { q: "What do employers say graduates lack?", options: ["Knowledge", "Skills such as collaboration", "Qualifications"], answer: 1 },
      { q: "What change does the speaker call for?", options: ["More exams", "Assessment that rewards these qualities", "Shorter courses"], answer: 1 }] },
  { id: "lt-c1-7", level: "C1", title: "Tư vấn tài chính", lines: [
    ["A", "I've got some savings. Should I put it all into property? Everyone says you can't go wrong."],
    ["B", "That's precisely the kind of thinking that worries me. Property can fall in value, and it's hard to sell quickly if you need cash."],
    ["A", "So what would you suggest?"], ["B", "Keep an emergency fund of about six months' expenses, then spread the rest across a few different types of investment. It's less exciting, but far more resilient."]],
    questions: [
      { q: "What worries the adviser?", options: ["The belief that property can't go wrong", "The client's low savings", "High bank fees"], answer: 0 },
      { q: "What disadvantage of property is mentioned?", options: ["It is hard to sell quickly", "It is always cheap", "It needs no maintenance"], answer: 0 },
      { q: "What does the adviser recommend first?", options: ["Buying a flat", "Keeping an emergency fund", "Buying gold"], answer: 1 }] },
  { id: "lt-c1-8", level: "C1", title: "Bản tin công nghệ", lines: [
    ["N", "The company has announced that its new translation app will work entirely offline, addressing long-standing privacy concerns. Critics, however, point out that offline models tend to be less accurate, particularly with idioms and specialist vocabulary. The firm insists the gap has narrowed considerably, although it has yet to publish independent test results to back up that claim."]],
    questions: [
      { q: "What concern does the offline feature address?", options: ["Battery life", "Privacy", "Price"], answer: 1 },
      { q: "What do critics say about offline models?", options: ["They are slower", "They tend to be less accurate", "They use too much data"], answer: 1 },
      { q: "What has the company not yet done?", options: ["Released the app", "Published independent test results", "Added new languages"], answer: 1 }] },
];
