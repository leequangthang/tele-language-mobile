/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__WRITING_STUDIO_LOADED__) return;
root.TeleCore.__WRITING_STUDIO_LOADED__ =true;
if (root.TeleCore.WritingStudio) return;
const WRITING_LESSONS =[
{
"num":1,
"level":"A1",
"title":"Buổi Sáng Đầu Tuần Của Tôi",
"photo":"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
"vi":"Mỗi sáng thứ Hai, tôi thường thức dậy lúc sáu giờ rưỡi. Đầu tiên, tôi mở cửa sổ để đón không khí trong lành và uống một cốc nước ấm. Sau đó, tôi tự pha một tách cà phê sữa và ăn bánh mì trứng. Có một công viên nhỏ ngay trước khu chung cư của tôi. Hiện tại, nhiều người hàng xóm đang chạy bộ và tập thể dục ở đó. Tôi có thể đi bộ đến trạm xe buýt chỉ trong năm phút. Một buổi sáng gọn gàng luôn giúp tôi bắt đầu tuần mới đầy năng lượng.",
"hints":[
[
"thức dậy",
"wake up"
],
[
"mở cửa sổ",
"open the window"
],
[
"không khí trong lành",
"fresh air"
],
[
"nước ấm",
"warm water"
],
[
"tự pha",
"make ... myself"
],
[
"ngay trước",
"right in front of"
],
[
"khu chung cư",
"apartment building"
],
[
"chạy bộ",
"jog"
],
[
"tập thể dục",
"do exercise"
],
[
"trạm xe buýt",
"bus stop"
],
[
"gọn gàng",
"well-organized"
],
[
"đầy năng lượng",
"full of energy"
]
],
"en":"Every Monday morning, I usually wake up at half past six. First, I open the window to let in some fresh air and drink a glass of warm water. After that, I make a cup of milk coffee myself and eat bread with eggs. There is a small park right in front of my apartment building. Right now, many neighbors are jogging and doing exercise there. I can walk to the bus stop in just five minutes. A well-organized morning always helps me start the new week full of energy."
},
{
"num":2,
"level":"A1",
"title":"Căn Phòng Nhỏ Gọn Gàng",
"photo":"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
"vi":"Tôi đang thuê một căn phòng nhỏ trên tầng ba. Trong phòng có một chiếc giường gỗ, một kệ sách cao và một bàn học đặt cạnh cửa sổ. Trên bàn luôn có chiếc đèn vàng ấm áp và một chậu cây xanh nhỏ. Mỗi tối, tôi ngồi đây đọc sách và học ngoại ngữ một tiếng. Đường phố bên dưới khá yên tĩnh nên tôi có thể tập trung rất tốt. Cuối tuần, tôi thường lau dọn phòng và giặt chăn ga. Dù căn phòng không rộng lắm, tôi vẫn thấy vô cùng thoải mái.",
"hints":[
[
"thuê",
"rent"
],
[
"tầng ba",
"third floor"
],
[
"kệ sách",
"bookshelf"
],
[
"đặt cạnh",
"next to"
],
[
"đèn bàn",
"desk lamp"
],
[
"chậu cây nhỏ",
"small potted plant"
],
[
"học ngoại ngữ",
"learn a foreign language"
],
[
"yên tĩnh",
"quiet"
],
[
"tập trung",
"focus"
],
[
"lau dọn",
"clean up"
],
[
"chăn ga",
"bedsheets"
],
[
"thoải mái",
"comfortable"
]
],
"en":"I am renting a small room on the third floor. In the room, there is a wooden bed, a tall bookshelf, and a study desk next to the window. On the desk, there is always a warm yellow desk lamp and a small potted plant. Every evening, I sit here to read books and learn a foreign language for an hour. The street below is quite quiet, so I can focus very well. On weekends, I usually clean up my room and wash the bedsheets. Even though the room is not very big, I still feel extremely comfortable."
},
{
"num":3,
"level":"A1",
"title":"Quán Cà Phê Quen Cuối Ngõ",
"photo":"https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
"vi":"Cuối con ngõ nhà tôi có một quán cà phê nhỏ mang phong cách cổ điển. Quán mở cửa từ bảy giờ sáng đến mười giờ tối mỗi ngày. Bên trong quán có khoảng mười chiếc bàn gỗ và rất nhiều tranh phong cảnh trên tường. Nhạc ở đây luôn nhẹ nhàng, không bao giờ quá ồn. Chủ quán là một cô gái trẻ thân thiện và có thể nhớ món quen của khách. Hôm nay trời đang mưa nhẹ nên tôi ngồi cạnh cửa kính làm việc trên máy tính.",
"hints":[
[
"cuối ngõ",
"at the end of the alley"
],
[
"phong cách cổ điển",
"vintage style"
],
[
"mở cửa",
"open"
],
[
"bên trong",
"inside"
],
[
"tranh phong cảnh",
"landscape paintings"
],
[
"nhẹ nhàng",
"soft / gentle"
],
[
"quá ồn",
"too noisy"
],
[
"chủ quán",
"shop owner"
],
[
"thân thiện",
"friendly"
],
[
"món quen",
"usual order"
],
[
"mưa nhẹ",
"drizzling / raining lightly"
],
[
"cửa kính",
"glass window"
]
],
"en":"At the end of my alley, there is a small cafe with a vintage style. The cafe opens from seven in the morning to ten at night every day. Inside the cafe, there are about ten wooden tables and many landscape paintings on the walls. The music here is always soft and never too noisy. The shop owner is a friendly young woman and can remember her customers' usual orders. Today it is raining lightly, so I am sitting by the glass window working on my laptop."
},
{
"num":4,
"level":"A1",
"title":"Bữa Tối Gia Đình Ấm Cúng",
"photo":"https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
"vi":"Gia đình tôi có bốn người và chúng tôi luôn ăn tối cùng nhau lúc bảy giờ. Mẹ tôi nấu canh rau và cá kho rất ngon. Bố tôi thường giúp mẹ nhặt rau, còn em trai tôi dọn bát đũa ra bàn. Trong bữa ăn, không ai xem điện thoại hay tivi. Chúng tôi kể cho nhau nghe về công việc và chuyện ở trường hôm nay. Sau bữa tối, tôi rửa bát và gọt một đĩa trái cây tráng miệng.",
"hints":[
[
"ăn tối cùng nhau",
"have dinner together"
],
[
"canh rau",
"vegetable soup"
],
[
"cá kho",
"braised fish"
],
[
"nhặt rau",
"pick vegetables"
],
[
"dọn bàn ăn",
"set the table"
],
[
"trong bữa ăn",
"during the meal"
],
[
"kể cho nhau",
"tell each other"
],
[
"sau bữa tối",
"after dinner"
],
[
"rửa bát",
"wash the dishes"
],
[
"gọt trái cây",
"peel fruit"
],
[
"tráng miệng",
"for dessert"
],
[
"ấm cúng",
"cozy"
]
],
"en":"There are four people in my family, and we always have dinner together at seven o'clock. My mother cooks delicious vegetable soup and braised fish. My father usually helps her pick vegetables, while my younger brother sets the table. During the meal, nobody looks at their phone or watches TV. We tell each other about our work and stories at school today. After dinner, I wash the dishes and peel a plate of fruit for dessert."
},
{
"num":5,
"level":"A1",
"title":"Đi Siêu Thị Chiều Thứ Bảy",
"photo":"https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
"vi":"Chiều thứ Bảy nào tôi cũng đi siêu thị gần nhà để mua đồ ăn cho cả tuần. Trước khi đi, tôi luôn viết một danh sách ngắn trên giấy để không mua thừa. Ở quầy rau củ có rất nhiều cà chua tươi, bông cải xanh và nấm. Tôi cũng chọn thêm sữa tươi không đường, ức gà và một túi táo đỏ. Hiện tại quầy thanh toán đang khá đông nên tôi đứng xếp hàng chờ khoảng năm phút. Tôi luôn mang theo túi vải riêng để giảm túi nilon.",
"hints":[
[
"mua đồ ăn",
"buy groceries"
],
[
"cho cả tuần",
"for the whole week"
],
[
"danh sách ngắn",
"short list"
],
[
"mua thừa",
"buy unnecessary things"
],
[
"quầy rau củ",
"produce section"
],
[
"sữa không đường",
"unsweetened milk"
],
[
"ức gà",
"chicken breast"
],
[
"quầy thanh toán",
"checkout counter"
],
[
"khá đông",
"quite crowded"
],
[
"xếp hàng",
"stand in line"
],
[
"mang theo",
"bring along"
],
[
"túi vải",
"cloth bag"
]
],
"en":"Every Saturday afternoon, I go to the supermarket near my house to buy groceries for the whole week. Before going, I always write a short list on paper so I do not buy unnecessary things. In the produce section, there are plenty of fresh tomatoes, broccoli, and mushrooms. I also pick up unsweetened milk, chicken breast, and a bag of red apples. Right now, the checkout counter is quite crowded, so I am standing in line for about five minutes. I always bring along my own cloth bag to reduce plastic bags."
},
{
"num":6,
"level":"A1",
"title":"Người Bạn Thân Cùng Lớp",
"photo":"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
"vi":"Minh là người bạn thân nhất của tôi ở trường đại học. Cậu ấy cao, đeo kính và luôn mỉm cười với mọi người. Chúng tôi ngồi cạnh nhau trong hầu hết các tiết học tiếng Anh. Minh phát âm rất chuẩn nên cậu ấy thường sửa lỗi cho tôi. Giờ giải lao, hai đứa hay xuống căng tin mua bánh mì và bàn về bài tập nhóm. Khi tôi gặp bài khó, tôi luôn có thể hỏi Minh bất cứ lúc nào.",
"hints":[
[
"bạn thân nhất",
"best friend"
],
[
"đeo kính",
"wear glasses"
],
[
"mỉm cười",
"smile"
],
[
"ngồi cạnh nhau",
"sit next to each other"
],
[
"tiết học",
"class"
],
[
"phát âm chuẩn",
"pronounce clearly"
],
[
"sửa lỗi",
"correct mistakes"
],
[
"giờ giải lao",
"break time"
],
[
"căng tin",
"canteen"
],
[
"bài tập nhóm",
"group assignment"
],
[
"gặp bài khó",
"have a hard question"
],
[
"bất cứ lúc nào",
"anytime"
]
],
"en":"Minh is my best friend at university. He is tall, wears glasses, and always smiles at everyone. We sit next to each other in most of our English classes. Minh pronounces words very clearly, so he often corrects my mistakes. At break time, the two of us usually go down to the canteen to buy sandwiches and discuss our group assignment. Whenever I have a hard question, I can always ask Minh anytime."
},
{
"num":7,
"level":"A1",
"title":"Thói Quen Đọc Sách Trước Giờ Ngủ",
"photo":"https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
"vi":"Thay vì xem video ngắn trên điện thoại, tôi dành hai mươi phút đọc sách mỗi tối. Trên kệ đầu giường của tôi có ba cuốn sách tản văn và một cuốn sổ nhỏ. Khi gặp câu hay, tôi ghi lại vào sổ bằng bút mực xanh. Đọc sách giấy giúp mắt tôi thư giãn và dễ đi vào giấc ngủ hơn. Em gái tôi hiện cũng đang tập thói quen này cùng tôi.",
"hints":[
[
"thay vì",
"instead of"
],
[
"video ngắn",
"short videos"
],
[
"dành thời gian",
"spend time"
],
[
"kệ đầu giường",
"bedside table"
],
[
"sách tản văn",
"essay books"
],
[
"cuốn sổ nhỏ",
"small notebook"
],
[
"ghi lại",
"write down"
],
[
"sách giấy",
"paper books"
],
[
"thư giãn",
"relax"
],
[
"đi vào giấc ngủ",
"fall asleep"
],
[
"tập thói quen",
"build a habit"
],
[
"cùng tôi",
"with me"
]
],
"en":"Instead of watching short videos on my phone, I spend twenty minutes reading books every night. On my bedside table, there are three essay books and a small notebook. When I see a meaningful sentence, I write it down in my notebook with a blue pen. Reading paper books helps my eyes relax and fall asleep more easily. My younger sister is also building this habit with me right now."
},
{
"num":8,
"level":"A1",
"title":"Chuyến Xe Buýt Đi Làm Mỗi Sáng",
"photo":"https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
"vi":"Văn phòng của tôi cách nhà khoảng tám cây số nên tôi đi làm bằng xe buýt. Cứ bảy giờ mười lăm phút là có một chuyến xe dừng ngay đầu phố. Trên xe buổi sáng thường có nhiều sinh viên và nhân viên văn phòng. Tôi thích ngồi cạnh cửa sổ, đeo tai nghe và nghe một bản tin tiếng Anh ngắn. Nhờ đi xe buýt, tôi không bị căng thẳng vì kẹt xe và có thể tiết kiệm chi phí xăng xe.",
"hints":[
[
"cách nhà",
"away from home"
],
[
"cây số",
"kilometers"
],
[
"đi làm bằng xe buýt",
"take the bus to work"
],
[
"dừng",
"stop"
],
[
"nhân viên văn phòng",
"office workers"
],
[
"đeo tai nghe",
"put on headphones"
],
[
"bản tin ngắn",
"short news podcast"
],
[
"nhờ có",
"thanks to"
],
[
"căng thẳng",
"stressed"
],
[
"kẹt xe",
"traffic jams"
],
[
"tiết kiệm",
"save"
],
[
"chi phí",
"expenses"
]
],
"en":"My office is about eight kilometers away from home, so I take the bus to work. At seven fifteen, there is always a bus stopping right at the corner of my street. On the morning bus, there are usually many students and office workers. I like sitting by the window, putting on my headphones, and listening to a short English news podcast. Thanks to taking the bus, I do not feel stressed about traffic jams and can save travel expenses."
},
{
"num":9,
"level":"A1",
"title":"Ngày Mưa Ở Hà Nội",
"photo":"https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80",
"vi":"Hôm nay bầu trời Hà Nội nhiều mây xám và cơn mưa phùn kéo dài từ sáng sớm. Ngoài đường, mọi người đều mặc áo mưa và lái xe chậm hơn bình thường. Không khí hơi se lạnh nhưng rất dễ chịu. Trong bếp, mẹ tôi đang đun một ấm trà gừng nóng thơm lừng. Vào những ngày mưa thế này, tôi thích ở nhà làm việc và nghe tiếng mưa rơi ngoài hiên.",
"hints":[
[
"nhiều mây",
"cloudy"
],
[
"mưa phùn",
"drizzle"
],
[
"từ sáng sớm",
"since early morning"
],
[
"mặc áo mưa",
"wear raincoats"
],
[
"chậm hơn bình thường",
"slower than usual"
],
[
"se lạnh",
"chilly"
],
[
"dễ chịu",
"pleasant"
],
[
"ấm trà gừng",
"pot of ginger tea"
],
[
"thơm lừng",
"fragrant"
],
[
"ở nhà",
"stay indoors"
],
[
"tiếng mưa rơi",
"sound of raindrops"
],
[
"ngoài hiên",
"on the porch"
]
],
"en":"Today the sky in Hanoi is cloudy, and a light drizzle continues from early morning. On the street, everyone wears raincoats and drives slower than usual. The air is slightly chilly but very pleasant. In the kitchen, my mother is making a fragrant pot of hot ginger tea. On rainy days like this, I love staying indoors to work and listening to the sound of raindrops on the porch."
},
{
"num":10,
"level":"A1",
"title":"Tập Thể Dục Buổi Chiều Ở Công Viên",
"photo":"https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80",
"vi":"Sau tám tiếng ngồi trước màn hình máy tính, lưng và cổ của tôi thường hơi mỏi. Vì vậy lúc năm giờ rưỡi chiều, tôi thay giày thể thao và ra công viên gần hồ. Ở đó có hàng cây xanh mát và đường chạy bộ rộng rãi. Tôi khởi động kỹ mười phút rồi chạy chậm hai vòng quanh hồ. Tập vận động mỗi chiều giúp cơ thể tôi dẻo dai và tinh thần thoải mái hơn nhiều.",
"hints":[
[
"màn hình máy tính",
"computer screen"
],
[
"mỏi",
"stiff / tired"
],
[
"giày thể thao",
"running shoes"
],
[
"hàng cây xanh",
"green trees"
],
[
"đường chạy bộ",
"jogging track"
],
[
"khởi động",
"warm up"
],
[
"chạy chậm",
"jog slowly"
],
[
"quanh hồ",
"around the lake"
],
[
"vận động",
"stay active"
],
[
"dẻo dai",
"flexible"
],
[
"tinh thần",
"mind / mood"
],
[
"thoải mái",
"refreshed"
]
],
"en":"After eight hours sitting in front of a computer screen, my back and neck often feel stiff. Therefore, at half past five in the afternoon, I put on my running shoes and go to the park by the lake. There are tall green trees and a wide jogging track there. I warm up carefully for ten minutes and then jog slowly for two laps around the lake. Staying active every afternoon keeps my body flexible and leaves my mind much more refreshed."
},
{
"num":11,
"level":"A1",
"title":"Thư Viện Thành Phố Cuối Tuần",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Mỗi sáng Chủ nhật, tôi thường đạp xe đến thư viện thành phố. Tầng một có khu báo chí và tầng hai có hàng nghìn đầu sách ngoại văn. Hiện tại nhiều bạn học sinh đang ngồi ôn bài rất trật tự. Tôi có thể mượn tối đa ba cuốn sách miễn phí trong hai tuần.",
"hints":[
[
"đạp xe",
"ride a bicycle"
],
[
"thư viện thành phố",
"city library"
],
[
"báo chí",
"newspapers and magazines"
],
[
"sách ngoại văn",
"foreign books"
],
[
"ôn bài",
"review lessons"
],
[
"trật tự",
"quietly"
],
[
"mượn sách",
"borrow books"
],
[
"tối đa",
"up to"
],
[
"miễn phí",
"for free"
]
],
"en":"Every Sunday morning, I usually ride a bicycle to the city library. On the first floor, there is a newspaper section, and on the second floor, there are thousands of foreign books. Right now, many students are sitting and reviewing their lessons quietly. I can borrow up to three books for free for two weeks."
},
{
"num":12,
"level":"A1",
"title":"Bữa Trưa Tự Chuẩn Bị Đi Làm",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Tôi luôn dậy sớm hơn mười lăm phút để chuẩn bị hộp cơm trưa mang đến văn phòng. Trong hộp cơm hôm nay có cơm gạo lứt, thịt bò xào bông cải và một quả chuối. Tự nấu ăn vừa sạch sẽ vừa tiết kiệm tiền. Giờ nghỉ trưa, tôi chỉ cần hâm nóng hộp cơm trong lò vi sóng hai phút là có bữa ăn ngon lành.",
"hints":[
[
"chuẩn bị",
"prepare"
],
[
"hộp cơm trưa",
"lunchbox"
],
[
"gạo lứt",
"brown rice"
],
[
"thịt bò xào",
"stir-fried beef"
],
[
"sạch sẽ",
"hygienic"
],
[
"tiết kiệm tiền",
"save money"
],
[
"giờ nghỉ trưa",
"lunch break"
],
[
"hâm nóng",
"heat up"
],
[
"lò vi sóng",
"microwave"
]
],
"en":"I always wake up fifteen minutes earlier to prepare a lunchbox for the office. In today's lunchbox, there is brown rice, stir-fried beef with broccoli, and a banana. Cooking at home is both hygienic and helps save money. During my lunch break, I just need to heat up my lunchbox in the microwave for two minutes to enjoy a tasty meal."
},
{
"num":13,
"level":"A1",
"title":"Chú Mèo Nhỏ Trong Nhà",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Nhà tôi có nuôi một chú mèo lông vàng tên là Mỡ. Ban ngày, nó thường nằm ngủ dài trên ghế sofa cạnh ban công đầy nắng. Khi nghe tiếng tôi mở cửa đi làm về, nó chạy ngay ra đón và kêu meo meo. Buổi tối, trong lúc tôi đang học bài thì nó thích nằm cuộn tròn bên cạnh bàn phím.",
"hints":[
[
"nuôi mèo",
"have a cat"
],
[
"lông vàng",
"ginger fur"
],
[
"ban ngày",
"during the day"
],
[
"ban công đầy nắng",
"sunny balcony"
],
[
"đi làm về",
"come home from work"
],
[
"chạy ra đón",
"run to greet"
],
[
"trong lúc",
"while"
],
[
"cuộn tròn",
"curl up"
],
[
"bàn phím",
"keyboard"
]
],
"en":"My family has a cat with ginger fur named Mo. During the day, he usually sleeps on the sofa next to the sunny balcony. When he hears me opening the door as I come home from work, he runs to greet me right away. In the evening, while I am studying, he loves curling up next to my keyboard."
},
{
"num":14,
"level":"A1",
"title":"Học Từ Vựng Qua Hình Ảnh",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Trước đây tôi hay chép từ mới ra giấy nhưng chỉ vài ngày là quên sạch. Bây giờ tôi dùng thẻ từ vựng có kèm hình ảnh thực tế và câu ví dụ ngắn. Mỗi ngày tôi chỉ học mười từ mới và nghe phát âm thật kỹ. Nhờ nhìn hình ảnh trực quan, não bộ của tôi có thể ghi nhớ nghĩa của từ nhanh gấp đôi.",
"hints":[
[
"từ mới",
"new words"
],
[
"quên sạch",
"forget completely"
],
[
"thẻ từ vựng",
"flashcards"
],
[
"hình ảnh thực tế",
"real photos"
],
[
"câu ví dụ",
"example sentence"
],
[
"nghe phát âm",
"listen to pronunciation"
],
[
"trực quan",
"visual"
],
[
"não bộ",
"brain"
],
[
"ghi nhớ",
"remember"
]
],
"en":"I often write new words on paper, or rather now I use flashcards with real photos and short example sentences. Every day, I only learn ten new words and listen carefully to their pronunciation. Thanks to visual images, my brain can remember the meanings of words twice as fast."
},
{
"num":15,
"level":"A1",
"title":"Khu Chợ Sáng Gần Nhà",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Cách nhà tôi hai trăm mét có một khu chợ truyền thống họp từ năm giờ sáng. Người bán hàng ở đây rất niềm nở và rau quả luôn tươi mới. Sáng nay mẹ tôi đang chọn mua cá chép và một bó hoa cúc vàng để cắm trong phòng khách. Tôi rất thích không khí nhộn nhịp của khu chợ quê mỗi sớm mai.",
"hints":[
[
"chợ truyền thống",
"traditional market"
],
[
"người bán hàng",
"vendors"
],
[
"niềm nở",
"welcoming"
],
[
"tươi mới",
"fresh"
],
[
"bó hoa cúc",
"bunch of daisies"
],
[
"phòng khách",
"living room"
],
[
"không khí nhộn nhịp",
"lively atmosphere"
],
[
"sớm mai",
"early morning"
]
],
"en":"Two hundred meters from my house, there is a traditional market that opens at five in the morning. The vendors here are very welcoming, and the vegetables and fruits are always fresh. This morning, my mother is buying fish and a bunch of yellow daisies for our living room. I really love the lively atmosphere of the local market every early morning."
},
{
"num":16,
"level":"A1",
"title":"Sở Thích Chụp Ảnh Đường Phố",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Vào những chiều nắng đẹp, tôi thường mang chiếc máy ảnh nhỏ đi dạo quanh phố cổ. Tôi thích chụp lại khoảnh khắc những cụ già đọc báo và những gánh hàng hoa rực rỡ. Bạn không cần một chiếc máy ảnh đắt tiền mới có thể chụp được bức hình cảm xúc. Quan trọng nhất là bạn biết quan sát cuộc sống bình dị xung quanh.",
"hints":[
[
"nắng đẹp",
"sunny"
],
[
"đi dạo",
"stroll"
],
[
"phố cổ",
"Old Quarter"
],
[
"khoảnh khắc",
"moment"
],
[
"gánh hàng hoa",
"flower vendors"
],
[
"đắt tiền",
"expensive"
],
[
"đầy cảm xúc",
"emotional"
],
[
"quan sát",
"observe"
],
[
"bình dị",
"simple"
]
],
"en":"On sunny afternoons, I often carry my small camera and stroll around the Old Quarter. I enjoy capturing moments of elderly people reading newspapers and colorful flower vendors. You do not need an expensive camera to take emotional photos. The most important thing is that you know how to observe the simple life around you."
},
{
"num":17,
"level":"A1",
"title":"Một Ngày Làm Việc Tại Văn Phòng",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Tôi làm nhân viên thiết kế tại một công ty công nghệ nhỏ. Buổi sáng của chúng tôi bắt đầu bằng cuộc họp ngắn mười lăm phút để chia sẻ tiến độ công việc. Hiện tại nhóm tôi đang thiết kế giao diện cho một ứng dụng học ngôn ngữ. Mọi người trong phòng đều sẵn sàng hỗ trợ nhau khi gặp vấn đề khó.",
"hints":[
[
"nhân viên thiết kế",
"product designer"
],
[
"công ty công nghệ",
"tech company"
],
[
"cuộc họp ngắn",
"brief meeting"
],
[
"tiến độ công việc",
"work progress"
],
[
"giao diện",
"user interface"
],
[
"ứng dụng",
"application"
],
[
"sẵn sàng",
"willing to"
],
[
"hỗ trợ",
"support"
]
],
"en":"I work as a product designer at a small tech company. Our morning begins with a brief fifteen-minute meeting to share work progress. Right now, my team is designing the user interface for a language learning application. Everyone in the office is willing to support one another whenever a difficult problem comes up."
},
{
"num":18,
"level":"A1",
"title":"Chăm Sóc Góc Cây Xanh Trên Ban Công",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Trên ban công nhỏ của tôi có năm chậu cây thảo mộc và hai giỏ hoa hồng. Mỗi sáng trước khi đi làm, tôi dành năm phút tưới nước và tỉa những chiếc lá vàng. Hiện tại cây bạc hà đang mọc rất tốt và tỏa hương thơm dịu mát. Nhìn ngắm màu xanh tự nhiên mỗi ngày giúp tôi giải tỏa mệt mỏi hiệu quả.",
"hints":[
[
"cây thảo mộc",
"herbs"
],
[
"tưới nước",
"water the plants"
],
[
"tỉa lá",
"trim leaves"
],
[
"cây bạc hà",
"mint plant"
],
[
"mọc tốt",
"grow well"
],
[
"hương thơm dịu",
"gentle scent"
],
[
"màu xanh tự nhiên",
"natural greenery"
],
[
"giải tỏa mệt mỏi",
"relieve fatigue"
]
],
"en":"On my small balcony, there are five pots of herbs and two baskets of roses. Every morning before going to work, I spend five minutes watering the plants and trimming yellow leaves. Right now, the mint plant is growing very well and giving off a gentle scent. Looking at natural greenery every day helps me relieve fatigue effectively."
},
{
"num":19,
"level":"A1",
"title":"Lớp Học Nấu Ăn Cuối Tuần",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Chiều Chủ nhật, chị gái tôi và tôi đang tham gia một lớp học làm bánh cơ bản. Trong phòng bếp của trung tâm có đầy đủ lò nướng, máy đánh trứng và nguyên liệu tươi. Giáo viên hướng dẫn từng bước rất chậm rãi nên người mới cũng có thể làm theo dễ dàng. Mùi bơ và vani thơm ngọt tràn ngập khắp căn phòng.",
"hints":[
[
"lớp làm bánh",
"baking class"
],
[
"lò nướng",
"oven"
],
[
"nguyên liệu tươi",
"fresh ingredients"
],
[
"hướng dẫn",
"instruct"
],
[
"từng bước",
"step by step"
],
[
"người mới",
"beginners"
],
[
"làm theo",
"follow"
],
[
"tràn ngập",
"fill the room"
]
],
"en":"On Sunday afternoon, my older sister and I are taking a basic baking class. In the center's kitchen, there are plenty of ovens, mixers, and fresh ingredients. The instructor guides us slowly step by step, so beginners can follow easily. The sweet smell of butter and vanilla fills the whole room."
},
{
"num":20,
"level":"A1",
"title":"Giữ Thói Quen Uống Đủ Nước",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Nhiều người mải làm việc nên quên uống nước suốt cả buổi sáng. Trên bàn làm việc của tôi luôn có một bình thủy tinh dung tích một lít. Cứ mỗi một tiếng, tôi lại uống vài ngụm nhỏ dù chưa thấy khát. Khi cơ thể đủ nước, làn da tươi tắn hơn và đầu óc cũng tỉnh táo hơn.",
"hints":[
[
"mải làm việc",
"busy working"
],
[
"bình thủy tinh",
"glass bottle"
],
[
"uống vài ngụm",
"take a few sips"
],
[
"thấy khát",
"feel thirsty"
],
[
"đủ nước",
"stay hydrated"
],
[
"tươi tắn",
"glowing / fresh"
],
[
"đầu óc tỉnh táo",
"stay alert"
]
],
"en":"Many people get busy working and forget to drink water all morning. On my desk, there is always a one-liter glass bottle. Every hour, I take a few small sips even when I do not feel thirsty. When my body stays hydrated, my skin looks fresher and my mind stays much more alert."
},
{
"num":21,
"level":"A1",
"title":"Tối Thứ Sáu Thư Giãn Tại Nhà",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Tối thứ Sáu là khoảng thời gian yêu thích nhất trong tuần của tôi. Hôm nay tôi không có bài tập gấp nên tôi đang nấu một nồi mì nóng và bật bộ phim tài liệu về thiên nhiên. Ngoài ban công, gió thổi mát rượi. Tôi có thể nghỉ ngơi trọn vẹn để nạp lại năng lượng sau năm ngày làm việc chăm chỉ.",
"hints":[
[
"yêu thích nhất",
"favorite"
],
[
"bài tập gấp",
"urgent tasks"
],
[
"phim tài liệu",
"documentary"
],
[
"gió mát",
"cool breeze"
],
[
"nghỉ ngơi trọn vẹn",
"rest completely"
],
[
"nạp lại năng lượng",
"recharge"
],
[
"chăm chỉ",
"hard-working"
]
],
"en":"Friday night is my favorite time of the week. Today I do not have any urgent tasks, so I am cooking a pot of hot noodles and watching a nature documentary. Out on the balcony, a cool breeze is blowing. I can rest completely to recharge my energy after five hard-working days."
},
{
"num":22,
"level":"A1",
"title":"Hiệu Sách Cũ Trên Phố Nhỏ",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Trên phố Đinh Lễ có nhiều hiệu sách nhỏ nằm san sát nhau. Mỗi lần ghé qua, tôi đều thấy mùi giấy mới rất đặc trưng. Có đủ các kệ sách lịch sử, khoa học, kinh tế và truyện song ngữ. Bạn có thể đứng đọc thử vài trang ở góc quán trước khi chọn mua cuốn mình ưng ý nhất.",
"hints":[
[
"nằm san sát",
"close together"
],
[
"ghé qua",
"drop by"
],
[
"mùi giấy mới",
"smell of fresh paper"
],
[
"đặc trưng",
"distinctive"
],
[
"truyện song ngữ",
"bilingual stories"
],
[
"đọc thử",
"browse / read a few pages"
],
[
"ưng ý nhất",
"like best"
]
],
"en":"On Dinh Le Street, there are many small bookstores standing close together. Every time I drop by, I notice the distinctive smell of fresh paper. There are shelves of history, science, economics, and bilingual stories. You can stand in a corner and read a few pages before choosing the book you like best."
},
{
"num":23,
"level":"A1",
"title":"Đi Dạo Hồ Tây Lúc Hoàng Hôn",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Khoảng năm giờ chiều, mặt trời lặn dần xuống mặt nước Hồ Tây tạo nên màu cam ấm áp. Dọc vỉa hè có nhiều bạn trẻ đang đạp xe và trò chuyện vui vẻ. Tôi thường mua một que kem cốm rồi thong thả đi bộ hóng gió. Không gian thoáng đãng nơi đây giúp mọi muộn phiền trong ngày tan biến.",
"hints":[
[
"hoàng hôn",
"sunset"
],
[
"mặt trời lặn",
"set over the water"
],
[
"vỉa hè",
"sidewalk"
],
[
"thong thả",
"leisurely"
],
[
"hóng gió",
"enjoy the breeze"
],
[
"không gian thoáng đãng",
"open space"
],
[
"tan biến",
"fade away"
]
],
"en":"Around five in the afternoon, the sun sets slowly over West Lake, creating a warm orange glow. Along the sidewalk, many young people are cycling and chatting happily. I often buy an ice cream cone and walk leisurely to enjoy the breeze. The open space here makes all the worries of the day fade away."
},
{
"num":24,
"level":"A1",
"title":"Luyện Nghe Tiếng Anh Khi Làm Việc Nhà",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Mỗi khi quét nhà hay gấp quần áo, tôi đều bật một đoạn hội thoại tiếng Anh ngắn trên loa nhỏ. Tôi không cố hiểu hết một trăm phần trăm từng từ mà tập làm quen với ngữ điệu tự nhiên. Hiện tại tôi đang nghe một tập podcast kể về thói quen uống trà của người Anh. Cách học này rất nhẹ nhàng và không tốn thêm thời gian riêng.",
"hints":[
[
"làm việc nhà",
"do housework"
],
[
"gấp quần áo",
"fold laundry"
],
[
"đoạn hội thoại",
"dialogue"
],
[
"ngữ điệu tự nhiên",
"natural intonation"
],
[
"làm quen với",
"get familiar with"
],
[
"nhẹ nhàng",
"effortless"
],
[
"tốn thời gian",
"take extra time"
]
],
"en":"Whenever I sweep the floor or fold laundry, I play a short English dialogue on a small speaker. I do not try to understand every single word, but focus on getting familiar with natural intonation. Right now, I am listening to a podcast episode about British tea habits. This way of learning feels effortless and does not take extra time."
},
{
"num":25,
"level":"A1",
"title":"Quán Phở Đầu Ngõ Mỗi Sáng Chủ Nhật",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Đầu ngõ nhà tôi có một quán phở bò gia truyền rất đông khách vào dịp cuối tuần. Nước dùng ở đây trong, ngọt thanh và dậy mùi quế hồi. Sáng nay cả nhà tôi đang ngồi quanh chiếc bàn thấp và thưởng thức bát phở nóng hổi. Chỉ với một bữa sáng giản dị, mọi người đều thấy ấm lòng.",
"hints":[
[
"gia truyền",
"family-run"
],
[
"đông khách",
"busy with customers"
],
[
"nước dùng",
"broth"
],
[
"ngọt thanh",
"naturally sweet"
],
[
"thưởng thức",
"enjoy"
],
[
"nóng hổi",
"piping hot"
],
[
"giản dị",
"simple"
]
],
"en":"At the entrance of my alley, there is a family-run beef pho stall that gets very busy on weekends. The broth here is clear, naturally sweet, and rich with cinnamon aroma. This morning, my whole family is sitting around a low table and enjoying piping hot bowls of pho. With just a simple breakfast, everyone feels warm inside."
},
{
"num":26,
"level":"A1",
"title":"Góc Bàn Làm Việc Tối Giản",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Tôi thích giữ bàn làm việc thật tối giản để không bị phân tâm. Trên mặt bàn gỗ chỉ có màn hình máy tính, bàn phím cơ và một cuốn sổ ghi việc cần làm trong ngày. Các loại dây sạc đều được kẹp gọn phía dưới gầm bàn. Khi không gian trước mắt ngăn nắp, tôi có thể hoàn thành công việc nhanh hơn nhiều.",
"hints":[
[
"tối giản",
"minimalist"
],
[
"phân tâm",
"distracted"
],
[
"bàn phím cơ",
"mechanical keyboard"
],
[
"việc cần làm",
"to-do list"
],
[
"dây sạc",
"charging cables"
],
[
"ngăn nắp",
"neat and tidy"
],
[
"hoàn thành",
"complete"
]
],
"en":"I like keeping my desk minimalist so I do not get distracted. On the wooden surface, there is only a monitor, a mechanical keyboard, and a notebook for my daily to-do list. All charging cables are clipped neatly underneath the desk. When the space in front of me is neat and tidy, I can complete my work much faster."
},
{
"num":27,
"level":"A1",
"title":"Gọi Điện Về Hỏi Thăm Ông Bà",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Ông bà nội tôi đang sống ở một ngôi làng yên bình ngoại thành. Dù lịch học và làm việc bận rộn, tối thứ Tư nào tôi cũng gọi điện hỏi thăm ông bà mười lăm phút. Bà hay nhắc tôi ăn uống đúng bữa và mặc ấm khi trời trở gió. Nghe giọng nói hiền từ của ông bà luôn mang lại cho tôi cảm giác bình yên.",
"hints":[
[
"ngôi làng yên bình",
"peaceful village"
],
[
"ngoại thành",
"on the outskirts"
],
[
"hỏi thăm",
"check in on"
],
[
"ăn đúng bữa",
"eat regular meals"
],
[
"trời trở gió",
"turn windy and cold"
],
[
"hiền từ",
"gentle"
],
[
"cảm giác bình yên",
"sense of peace"
]
],
"en":"My grandparents live in a peaceful village on the outskirts of the city. Even though my schedule is busy, every Wednesday night I call to check in on them for fifteen minutes. My grandmother often reminds me to eat regular meals and dress warmly when it turns windy and cold. Hearing their gentle voices always brings me a deep sense of peace."
},
{
"num":28,
"level":"A1",
"title":"Chuẩn Bị Quần Áo Từ Tối Hôm Trước",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Để buổi sáng không bao giờ vội vàng, tôi luôn chọn và là phẳng quần áo đi làm từ tối hôm trước. Trong tủ đồ của tôi chủ yếu là áo sơ mi sáng màu và quần âu dễ phối. Tôi cũng kiểm tra túi xách xem đã có đủ thẻ nhân viên, sổ tay và chìa khóa chưa. Thói quen nhỏ này giúp mỗi sáng của tôi trôi qua thật thư thái.",
"hints":[
[
"vội vàng",
"in a rush"
],
[
"là phẳng",
"iron"
],
[
"tối hôm trước",
"the night before"
],
[
"áo sơ mi",
"shirts"
],
[
"dễ phối",
"easy to match"
],
[
"thẻ nhân viên",
"staff ID card"
],
[
"thư thái",
"calm and relaxed"
]
],
"en":"So that my mornings are never in a rush, I always choose and iron my work clothes the night before. In my wardrobe, there are mostly light-colored shirts and trousers that are easy to match. I also check my bag to make sure my staff ID card, notebook, and keys are inside. This small habit helps every morning go by in a calm and relaxed way."
},
{
"num":29,
"level":"A1",
"title":"Buổi Triển Lãm Ảnh Cuối Tháng",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng này bảo tàng mỹ thuật đang mở một buổi triển lãm ảnh chụp phong cảnh Việt Nam. Trong phòng trưng bày có hơn tám mươi bức ảnh thực tế về ruộng bậc thang, biển đảo và làng nghề cổ. Ánh đèn chiếu dịu nhẹ làm nổi bật từng chi tiết sống động. Vé vào cửa hoàn toàn miễn phí cho học sinh và sinh viên.",
"hints":[
[
"bảo tàng mỹ thuật",
"fine arts museum"
],
[
"triển lãm ảnh",
"photo exhibition"
],
[
"ruộng bậc thang",
"terraced rice fields"
],
[
"làng nghề cổ",
"traditional craft villages"
],
[
"làm nổi bật",
"highlight"
],
[
"sống động",
"vivid"
],
[
"vé vào cửa",
"admission"
]
],
"en":"This month, the fine arts museum is hosting a photo exhibition of Vietnamese landscapes. In the gallery, there are more than eighty real photographs of terraced rice fields, islands, and traditional craft villages. Soft lighting highlights every vivid detail. Admission is completely free for school and university students."
},
{
"num":30,
"level":"A1",
"title":"Viết Nhật Ký Ba Dòng Bằng Tiếng Anh",
"photo":"https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
"vi":"Cuối mỗi ngày, tôi mở sổ và viết đúng ba dòng nhật ký ngắn bằng tiếng Anh. Câu đầu tiên kể một việc tôi làm được hôm nay, câu thứ hai ghi một điều tôi biết ơn, và câu cuối là mục tiêu nhỏ cho ngày mai. Bạn không cần dùng từ ngữ phức tạp để bắt đầu viết. Duy trì đều đặn mỗi ngày giúp câu chữ tự nhiên lên rõ rệt.",
"hints":[
[
"nhật ký",
"journal"
],
[
"làm được",
"accomplish"
],
[
"biết ơn",
"grateful for"
],
[
"mục tiêu nhỏ",
"small goal"
],
[
"phức tạp",
"complicated"
],
[
"duy trì đều đặn",
"maintain consistently"
],
[
"rõ rệt",
"noticeably"
]
],
"en":"At the end of each day, I open my notebook and write three short journal lines in English. The first sentence describes one thing I accomplish today, the second notes something I feel grateful for, and the last sets a small goal for tomorrow. You do not need complicated words to start writing. Maintaining this habit consistently makes my writing noticeably more natural."
},
{
"num":31,
"level":"A2",
"title":"Chuyến Tàu Đêm Đầu Tiên Đi Đà Nẵng",
"photo":"https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80",
"vi":"Mùa hè năm ngoái, tôi cùng hai người bạn đã đi tàu hỏa vào Đà Nẵng thay vì đi máy bay. Trước đó, tôi từng nghĩ ngồi tàu hơn mười tiếng sẽ rất chán và mệt. Nhưng khi tàu chạy dọc đèo Hải Vân lúc bình minh, cảnh biển và núi hiện ra đẹp hơn mọi bức ảnh tôi từng xem. Tháng sau, chúng tôi dự định sẽ quay lại miền Trung một lần nữa.",
"hints":[
[
"mùa hè năm ngoái",
"last summer"
],
[
"đi tàu hỏa",
"take a train"
],
[
"từng nghĩ",
"used to think"
],
[
"chạy dọc",
"run along"
],
[
"lúc bình minh",
"at dawn"
],
[
"hiện ra",
"appear"
],
[
"đẹp hơn",
"more breathtaking than"
],
[
"dự định",
"be going to"
],
[
"quay lại",
"return to"
]
],
"en":"Last summer, two friends and I took a train to Da Nang instead of flying. Before that, I used to think sitting on a train for over ten hours would be boring and tiring. However, when the train ran along Hai Van Pass at dawn, the ocean and mountains appeared more breathtaking than any photo I had seen. Next month, we are going to return to Central Vietnam once again."
},
{
"num":32,
"level":"A2",
"title":"Ngày Đầu Tiên Đi Làm Thêm",
"photo":"https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80",
"vi":"Năm nhất đại học, tôi đã xin làm nhân viên phục vụ bán thời gian tại một tiệm bánh nhỏ. Ngày đầu tiên, tôi khá lúng túng nên làm đổ một khay cốc nước và quên đơn của khách. Thay vì trách mắng, chị quản lý đã kiên nhẫn chỉ lại cho tôi từng bước. Sau một tháng, tôi trở nên nhanh nhẹn hơn và giao tiếp tự tin hơn rất nhiều so với trước.",
"hints":[
[
"năm nhất đại học",
"freshman year"
],
[
"bán thời gian",
"part-time"
],
[
"lúng túng",
"clumsy / nervous"
],
[
"làm đổ",
"spill"
],
[
"trách mắng",
"scold"
],
[
"kiên nhẫn",
"patiently"
],
[
"nhanh nhẹn hơn",
"quicker"
],
[
"tự tin hơn",
"more confident"
]
],
"en":"In my freshman year of university, I applied for a part-time server job at a small bakery. On the first day, I was quite nervous, so I spilled a tray of water glasses and forgot a customer's order. Instead of scolding me, the manager patiently showed me everything step by step. After a month, I became quicker and much more confident in communication than before."
},
{
"num":33,
"level":"A2",
"title":"Tập Nấu Ăn Khi Ra Ở Riêng",
"photo":"https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
"vi":"Khi còn sống cùng bố mẹ, tôi hiếm khi vào bếp và thường ăn hàng quán bên ngoài. Năm ngoái khi chuyển ra ở riêng, tiền ăn ngoài tốn kém hơn tôi tưởng rất nhiều. Thế là tôi bắt đầu xem video hướng dẫn và tập nấu những món đơn giản. Lúc đầu canh hơi mặn và cơm đôi khi bị khô, nhưng bây giờ tôi nấu ngon hơn hẳn và sắp học thêm các món nướng.",
"hints":[
[
"khi còn sống cùng",
"when living with"
],
[
"hiếm khi",
"rarely"
],
[
"chuyển ra ở riêng",
"move out"
],
[
"tốn kém hơn",
"more expensive"
],
[
"hướng dẫn",
"tutorial"
],
[
"hơi mặn",
"a bit salty"
],
[
"ngon hơn hẳn",
"much tastier"
],
[
"sắp học",
"be going to learn"
]
],
"en":"When I lived with my parents, I rarely stepped into the kitchen and used to eat out most of the time. Last year when I moved out, eating at restaurants was much more expensive than I expected. So I started watching tutorial videos and practiced cooking simple dishes. At first, the soup was a bit salty and the rice was sometimes dry, but now my cooking is much tastier, and I am going to learn roasted dishes soon."
},
{
"num":34,
"level":"A2",
"title":"Kỳ Nghỉ Không Mạng Xã Hội",
"photo":"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
"vi":"Cuối tuần trước, tôi quyết định tạm xóa các ứng dụng mạng xã hội trong hai ngày khi đi cắm trại ở ngoại ô. Ngày đầu, tay tôi cứ theo thói quen mở khóa màn hình vài chục lần. Nhưng sang ngày thứ hai, tôi trò chuyện sâu hơn với bạn bè quanh lửa trại và ngủ ngon hơn mọi ngày. Tuần tới, tôi sẽ tiếp tục giữ một ngày Chủ nhật không màn hình như vậy.",
"hints":[
[
"cuối tuần trước",
"last weekend"
],
[
"tạm xóa",
"temporarily delete"
],
[
"đi cắm trại",
"go camping"
],
[
"theo thói quen",
"out of habit"
],
[
"mở khóa màn hình",
"unlock the screen"
],
[
"lửa trại",
"campfire"
],
[
"ngủ ngon hơn",
"sleep more soundly"
],
[
"tiếp tục",
"continue to"
]
],
"en":"Last weekend, I decided to temporarily delete social media apps for two days while going camping in the countryside. On the first day, my hand kept unlocking the screen dozens of times out of habit. By the second day, however, I had deeper conversations with my friends around the campfire and slept more soundly than usual. Next week, I will continue to keep a screen-free Sunday like that."
},
{
"num":35,
"level":"A2",
"title":"Lần Đầu Thuyết Trình Bằng Tiếng Anh",
"photo":"https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
"vi":"Ba tháng trước, sếp giao cho tôi trình bày dự án mới trước đối tác nước ngoài. Trước đây tôi rất sợ nói trước đám đông nên tim đập nhanh và tay run suốt buổi tập thử. Tôi đã đứng trước gương luyện đọc kịch bản mười lần và ghi sẵn các từ khóa ngắn ra thẻ giấy. Kết quả là buổi thuyết trình diễn ra trôi chảy hơn mong đợi rất nhiều.",
"hints":[
[
"ba tháng trước",
"three months ago"
],
[
"giao cho",
"assign"
],
[
"đối tác nước ngoài",
"foreign partners"
],
[
"nói trước đám đông",
"public speaking"
],
[
"tim đập nhanh",
"heart beat fast"
],
[
"tập thử",
"rehearsal"
],
[
"trước gương",
"in front of the mirror"
],
[
"trôi chảy hơn",
"smoother than expected"
]
],
"en":"Three months ago, my manager assigned me to present a new project to foreign partners. I used to be terrified of public speaking, so my heart beat fast and my hands shook during the rehearsal. I practiced speaking in front of the mirror ten times and wrote short keywords on index cards. As a result, the presentation went much smoother than expected."
},
{
"num":36,
"level":"A2",
"title":"Thói Quen Thức Khuya",
"photo":"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
"vi":"Suốt thời sinh viên, tôi có thói quen thức đến hai, ba giờ sáng. Tôi nghĩ ban đêm yên tĩnh nên mình làm việc hiệu quả hơn. Nhưng thật ra, phần lớn thời gian đó tôi chỉ lướt điện thoại và xem video. Sáng hôm sau, tôi luôn thấy mệt mỏi, khó tập trung và dễ cáu gắt. Da tôi cũng xấu đi và tôi tăng cân. Khi đi làm, tôi không thể tiếp tục sống như vậy nữa. Tôi bắt đầu đặt báo thức đi ngủ lúc mười một giờ và để điện thoại ngoài phòng. Hai tuần đầu, tôi nằm trằn trọc rất lâu. Nhưng dần dần, cơ thể tôi đã quen. Bây giờ tôi dậy sớm hơn, đầu óc minh mẫn hơn và làm được nhiều việc hơn trước.",
"hints":[
[
"thời sinh viên",
"university years"
],
[
"thức",
"stay up"
],
[
"hiệu quả hơn",
"more productive"
],
[
"thật ra",
"in fact"
],
[
"phần lớn",
"most of"
],
[
"lướt điện thoại",
"scroll"
],
[
"tập trung",
"focus"
],
[
"cáu gắt",
"irritable"
],
[
"xấu đi",
"get worse"
],
[
"tăng cân",
"gain weight"
],
[
"đặt báo thức",
"set an alarm"
],
[
"trằn trọc",
"toss and turn"
],
[
"dần dần",
"gradually"
],
[
"quen",
"get used to it"
],
[
"minh mẫn",
"clear"
]
],
"en":"Throughout my university years, I had a habit of staying up until two or three in the morning. I thought the night was quiet so I would be more productive. In fact, however, I spent most of that time just scrolling on my phone and watching videos. The next morning, I always felt tired, found it hard to focus, and became easily irritable. My skin also got worse and I gained weight. When I started working, I could not continue living like that anymore. I began setting an alarm to go to bed at eleven o'clock and leaving my phone outside my room. For the first two weeks, I lay tossing and turning for a long time. Gradually, though, my body got used to it. Now I wake up earlier, my mind is clearer, and I get more work done than before."
},
{
"num":37,
"level":"A2",
"title":"Đổi Từ Xe Máy Sang Đi Bộ Và Tàu Điện",
"photo":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
"vi":"Trước kia tôi từng đi xe máy qua ba ngã tư đông nghịt mỗi sáng. Từ tháng Mười năm ngoái khi tuyến tàu điện gần nhà mở cửa, tôi đã thử chuyển sang đi bộ ra ga. Tuy đi bộ mất thêm mười phút nhưng chi phí rẻ hơn một nửa và tôi không còn hít khói bụi. Sắp tới tôi dự định mua một đôi giày đi bộ êm hơn.",
"hints":[
[
"trước kia",
"in the past"
],
[
"từng",
"used to"
],
[
"đông nghịt",
"heavily congested"
],
[
"tuyến tàu điện",
"metro line"
],
[
"rẻ hơn",
"cheaper"
],
[
"khói bụi",
"exhaust fumes"
],
[
"dự định",
"be going to"
],
[
"đôi giày êm",
"comfortable walking shoes"
]
],
"en":"In the past, I used to ride my motorbike through three heavily congested intersections every morning. Last October, when the metro line near my home opened, I tried walking to the station instead. Although walking takes ten extra minutes, the cost is half as much and I no longer breathe in exhaust fumes. Soon I am going to buy a more comfortable pair of walking shoes."
},
{
"num":38,
"level":"A2",
"title":"Chiếc Xe Đạp Cũ Của Bố",
"photo":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
"vi":"Hồi tôi học cấp hai, bố thường chở tôi đi học trên chiếc xe đạp màu xanh cũ kỹ. Dù trời nắng gắt hay mưa rào, bố chưa bao giờ để tôi muộn giờ vào lớp. Hôm qua khi dọn nhà kho, tôi tình cờ nhìn thấy chiếc xe ấy vẫn dựng ở góc tường. Cuối tuần này tôi sẽ lau sạch và bơm lốp để đạp thử một vòng quanh xóm.",
"hints":[
[
"cấp hai",
"middle school"
],
[
"chở đi học",
"give me a ride to school"
],
[
"nắng gắt",
"scorching sun"
],
[
"muộn giờ",
"be late for class"
],
[
"nhà kho",
"storage room"
],
[
"tình cờ thấy",
"come across"
],
[
"lau sạch",
"wipe clean"
],
[
"bơm lốp",
"pump up the tires"
]
],
"en":"When I was in middle school, my father used to give me a ride to school on an old green bicycle. Whether under the scorching sun or in heavy rain, he never let me be late for class. Yesterday while cleaning the storage room, I came across that bicycle leaning in the corner. This weekend, I am going to wipe it clean and pump up the tires for a ride around the neighborhood."
},
{
"num":39,
"level":"A2",
"title":"Bài Học Từ Một Lần Trễ Hẹn",
"photo":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
"vi":"Hai năm trước, tôi đã đến muộn hai mươi phút trong một buổi phỏng vấn quan trọng chỉ vì chủ quan không tra đường trước. Hôm đó trời đổ mưa lớn và đoạn đường chính bị tắc kéo dài. Dù người phỏng vấn vẫn lịch sự lắng nghe, tôi biết mình đã đánh mất ấn tượng tốt ban đầu. Từ lần đó, tôi luôn có mặt sớm hơn lịch hẹn ít nhất mười lăm phút.",
"hints":[
[
"đến muộn",
"arrive late"
],
[
"phỏng vấn",
"job interview"
],
[
"chủ quan",
"careless"
],
[
"tra đường trước",
"check the route in advance"
],
[
"ấn tượng ban đầu",
"first impression"
],
[
"đánh mất",
"lose"
],
[
"có mặt sớm hơn",
"show up earlier"
],
[
"ít nhất",
"at least"
]
],
"en":"Two years ago, I arrived twenty minutes late for an important job interview simply because I was careless and did not check the route in advance. That day it rained heavily and the main road was blocked for a long time. Even though the interviewer listened politely, I knew I had lost a good first impression. Since that day, I always show up at least fifteen minutes earlier than scheduled."
},
{
"num":40,
"level":"A2",
"title":"Tự Sửa Lại Góc Học Tập Mùa Đông",
"photo":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
"vi":"Mùa đông năm ngoái, góc bàn học của tôi khá tối và lạnh nên tôi rất ngại ngồi lâu. Đầu tháng này, tôi đã kê lại bàn gần cửa sổ hướng Nam và trải một tấm thảm nỉ ấm dưới chân. Không gian mới sáng sủa hơn, ấm cúng hơn và giúp tôi tập trung học tốt hơn hẳn. Tối nay tôi sẽ treo thêm bảng kế hoạch tháng lên tường.",
"hints":[
[
"ngại",
"reluctant to"
],
[
"kê lại bàn",
"move the desk"
],
[
"hướng Nam",
"south-facing"
],
[
"tấm thảm ấm",
"warm rug"
],
[
"sáng sủa hơn",
"brighter"
],
[
"ấm cúng hơn",
"cozier"
],
[
"bảng kế hoạch",
"monthly planner"
]
],
"en":"Last winter, my study corner was quite dark and cold, so I felt reluctant to sit there for long. Earlier this month, I moved the desk next to the south-facing window and placed a warm rug under my feet. The new space is brighter, cozier, and helps me concentrate much better. Tonight I am going to hang a monthly planner on the wall."
},
{
"num":41,
"level":"A2",
"title":"Học Bơi Ở Tuổi Hai Mươi Lăm",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Hồi nhỏ tôi từng rất sợ nước sâu nên không dám bước xuống bể bơi. Mùa xuân vừa rồi, tôi đăng ký khóa học bơi cơ bản cùng huấn luyện viên vào mỗi sáng thứ Bảy. Tuần đầu tiên tôi uống khá nhiều nước và thở sai nhịp. Nhưng sau tám buổi kiên trì, tôi đã bơi ếch được năm mươi mét nhẹ nhàng hơn tôi tưởng.",
"hints":[
[
"sợ nước sâu",
"afraid of deep water"
],
[
"đăng ký",
"sign up for"
],
[
"huấn luyện viên",
"coach"
],
[
"thở sai nhịp",
"breathe out of rhythm"
],
[
"kiên trì",
"persistent"
],
[
"bơi ếch",
"swim breaststroke"
]
],
"en":"As a child, I used to be afraid of deep water and did not dare step into a swimming pool. Last spring, I signed up for a basic swimming course with a coach every Saturday morning. In the first week, I swallowed water and breathed out of rhythm. After eight persistent lessons, however, I swam fifty meters of breaststroke more smoothly than I imagined."
},
{
"num":42,
"level":"A2",
"title":"Mua Sắm Thông Minh Hơn Trước",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Trước đây mỗi dịp giảm giá cuối năm, tôi thường mua rất nhiều quần áo theo cảm hứng rồi bỏ xó trong tủ. Năm vừa qua, tôi bắt đầu ghi chép chi tiêu hàng tháng vào sổ tay. Trước khi thanh toán món gì, tôi đều tự hỏi liệu mình có dùng nó ít nhất mười lần không. Nhờ vậy năm tới tôi sẽ tiết kiệm đủ tiền cho một chuyến du lịch Nhật Bản.",
"hints":[
[
"dịp giảm giá",
"sales season"
],
[
"mua theo cảm hứng",
"buy on impulse"
],
[
"bỏ xó",
"leave untouched"
],
[
"ghi chép chi tiêu",
"track expenses"
],
[
"thanh toán",
"pay for"
],
[
"tiết kiệm đủ",
"save enough"
]
],
"en":"In the past, during year-end sales seasons, I used to buy lots of clothes on impulse and leave them untouched in my closet. Over the past year, I started tracking my monthly expenses in a notebook. Before paying for anything, I ask myself whether I will use it at least ten times. Thanks to this, next year I am going to save enough money for a trip to Japan."
},
{
"num":43,
"level":"A2",
"title":"Bữa Cơm Quê Nội Mùa Gặt",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng Năm vừa rồi, gia đình tôi về thăm quê nội đúng mùa lúa chín vàng rực cả cánh đồng. Buổi chiều, gió đồng thổi mát hơn hẳn không khí ngột ngạt nơi thành phố. Chú tôi bắt cá dưới ao lên nấu canh chua và nướng rơm thơm phức. Chúng tôi dự định dịp Tết sắp tới sẽ về quê sớm hơn mọi năm ba ngày.",
"hints":[
[
"về thăm quê",
"visit our hometown"
],
[
"mùa lúa chín",
"harvest season"
],
[
"ngột ngạt",
"stuffy"
],
[
"dưới ao",
"in the pond"
],
[
"canh chua",
"sour fish soup"
],
[
"sớm hơn mọi năm",
"earlier than previous years"
]
],
"en":"Last May, my family visited my paternal hometown right during the golden harvest season. In the afternoon, the breeze across the fields felt much cooler than the stuffy air in the city. My uncle caught fish in the pond to cook sour soup and grilled them over straw. For the upcoming Tet holiday, we are going to return home three days earlier than previous years."
},
{
"num":44,
"level":"A2",
"title":"Lần Đầu Chạy Bộ Năm Cây Số",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng Giêng năm nay, tôi từng thở dốc chỉ sau năm trăm mét chạy bộ đầu tiên. Tôi quyết định không bỏ cuộc mà tăng quãng đường lên một chút sau mỗi tuần. Sáng Chủ nhật tuần trước, tôi đã hoàn thành trọn vẹn năm cây số quanh hồ trong ba mươi hai phút. Tháng Mười Một tới, tôi sẽ tham gia giải chạy phong trào mùa thu của thành phố.",
"hints":[
[
"thở dốc",
"out of breath"
],
[
"bỏ cuộc",
"give up"
],
[
"quãng đường",
"distance"
],
[
"hoàn thành trọn vẹn",
"complete the full"
],
[
"giải chạy phong trào",
"community fun run"
]
],
"en":"This past January, I used to run out of breath after just the first five hundred meters of jogging. I decided not to give up and increased my distance slightly each week. Last Sunday morning, I completed the full five kilometers around the lake in thirty-two minutes. Next November, I am going to join the city's autumn community fun run."
},
{
"num":45,
"level":"A2",
"title":"Đổi Điện Thoại Cũ Hay Giữ Lại Dùng Tiếp",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tuần trước chiếc điện thoại ba năm tuổi của tôi bắt đầu tụt pin nhanh hơn bình thường. Lúc đầu tôi định mua ngay mẫu máy mới vừa ra mắt dù giá khá cao. Nhưng sau khi ra cửa hàng kiểm tra, kỹ thuật viên bảo chỉ cần thay viên pin mới là máy lại chạy mượt mà. Tôi đã chọn thay pin và tiết kiệm được một khoản lớn.",
"hints":[
[
"tụt pin nhanh",
"drain battery quickly"
],
[
"vừa ra mắt",
"newly released"
],
[
"kỹ thuật viên",
"technician"
],
[
"thay pin mới",
"replace the battery"
],
[
"chạy mượt",
"run smoothly"
],
[
"khoản tiền lớn",
"a large sum of money"
]
],
"en":"Last week, my three-year-old phone started draining its battery faster than normal. At first, I was going to buy a newly released model right away despite its high price. After checking it at the repair shop, however, the technician said replacing the battery would make it run smoothly again. I chose to replace the battery and saved a large sum of money."
},
{
"num":46,
"level":"A2",
"title":"Buổi Họp Lớp Sau Năm Năm Ra Trường",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tối thứ Bảy tuần qua, lớp cấp ba của tôi đã tổ chức buổi họp lớp sau năm năm tốt nghiệp. Nhiều bạn trước kia từng rất trầm tính nay lại trở thành người dẫn chương trình tự tin và hài hước. Chúng tôi cùng xem lại album ảnh kỷ yếu cũ và cười không ngớt. Cả lớp đã hẹn nhau cuối năm sau sẽ tổ chức một chuyến dã ngoại hai ngày.",
"hints":[
[
"họp lớp",
"class reunion"
],
[
"tốt nghiệp",
"graduate"
],
[
"trầm tính",
"quiet and shy"
],
[
"ảnh kỷ yếu",
"yearbook photos"
],
[
"cười không ngớt",
"laugh nonstop"
],
[
"chuyến dã ngoại",
"outing / retreat"
]
],
"en":"Last Saturday evening, my high school class held a reunion five years after graduating. Several friends who used to be quiet and shy became confident and humorous hosts. We looked through our old yearbook photos together and laughed nonstop. Everyone agreed that at the end of next year we are going to organize a two-day retreat."
},
{
"num":47,
"level":"A2",
"title":"Học Gõ Mười Ngón Không Nhìn Bàn Phím",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Trước đây tôi chỉ gõ máy tính bằng bốn ngón và phải cúi nhìn bàn phím liên tục. Tháng trước tôi dành mười phút mỗi sáng luyện gõ mười ngón theo từng hàng phím chuẩn. Mấy ngày đầu tốc độ gõ của tôi chậm hơn cả lúc cũ nên khá nản. Nhưng hiện giờ tôi gõ nhanh gấp rưỡi và ít sai chính tả hơn rất nhiều.",
"hints":[
[
"cúi nhìn",
"look down at"
],
[
"liên tục",
"constantly"
],
[
"gõ mười ngón",
"touch typing"
],
[
"tốc độ gõ",
"typing speed"
],
[
"khá nản",
"discouraged"
],
[
"sai chính tả",
"typos"
]
],
"en":"I used to type with only four fingers and had to look down at the keyboard constantly. Last month, I spent ten minutes every morning practicing touch typing row by row. During the first few days, my typing speed was slower than before, so I felt discouraged. Now, however, I type one and a half times faster and make far fewer typos."
},
{
"num":48,
"level":"A2",
"title":"Món Quà Sinh Nhật Tự Làm Tặng Mẹ",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Sinh nhật mẹ các năm trước, tôi thường ra tiệm mua hoa tươi hoặc khăn lụa làm sẵn. Năm nay tôi muốn làm một điều ý nghĩa hơn nên đã tự tay nướng bánh táo ít đường mà mẹ thích. Dù chiếc bánh không tròn đều như ngoài tiệm, mẹ vẫn khen ngon và chụp ảnh khoe cả nhà. Tuần tới tôi sẽ chép lại công thức này vào sổ bếp.",
"hints":[
[
"mua làm sẵn",
"buy ready-made"
],
[
"ý nghĩa hơn",
"more meaningful"
],
[
"tự tay nướng",
"bake by hand"
],
[
"ít đường",
"low-sugar"
],
[
"tròn đều",
"perfectly round"
],
[
"công thức",
"recipe"
]
],
"en":"On my mother's previous birthdays, I used to buy fresh flowers or ready-made silk scarves from shops. This year I wanted to do something more meaningful, so I baked the low-sugar apple pie she loves by hand. Although the pie did not look as perfectly round as store-bought ones, she praised its taste and took photos to show our family. Next week I will write this recipe down in my kitchen notebook."
},
{
"num":49,
"level":"A2",
"title":"Chuyển Sang Đọc Sách Song Ngữ Mỗi Tối",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Năm ngoái tôi từng mua vài cuốn tiểu thuyết tiếng Anh dày nhưng bỏ dở ở chương hai vì phải tra từ điển quá nhiều. Gần đây tôi chuyển sang đọc truyện ngắn song ngữ phân theo cấp độ A2. Khi gặp câu khó, tôi đối chiếu ngay cột tiếng Việt bên cạnh nên mạch đọc trôi chảy hơn hẳn. Sau khi đọc hết cuốn này, tôi dự định thử sức với sách cấp B1.",
"hints":[
[
"bỏ dở",
"stop halfway"
],
[
"tra từ điển",
"look up in the dictionary"
],
[
"truyện ngắn song ngữ",
"bilingual short stories"
],
[
"đối chiếu",
"compare side by side"
],
[
"mạch đọc",
"reading flow"
],
[
"thử sức với",
"move on to"
]
],
"en":"Last year, I used to buy thick English novels and stop halfway through chapter two because I had to look up too many words. Recently, I switched to reading A2-level bilingual short stories. Whenever I hit a tricky sentence, I compare the Vietnamese column right next to it, making my reading flow much smoother. After finishing this book, I am going to move on to B1 titles."
},
{
"num":50,
"level":"A2",
"title":"Ngày Chủ Nhật Dọn Tủ Sách Cũ",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Sáng qua tôi dành hai tiếng phân loại lại toàn bộ kệ sách trong phòng học. Có gần hai mươi cuốn giáo trình đại học cũ tôi không còn dùng tới nhưng vẫn còn rất mới. Thay vì cất trong thùng giấy, chiều mai tôi sẽ mang tặng chúng cho thư viện cộng đồng của phường. Kệ sách giờ thoáng hơn và dễ tìm sách hơn trước.",
"hints":[
[
"phân loại",
"sort out"
],
[
"giáo trình",
"textbooks"
],
[
"không còn dùng",
"no longer use"
],
[
"thùng giấy",
"cardboard boxes"
],
[
"mang tặng",
"donate"
],
[
"thư viện cộng đồng",
"community library"
]
],
"en":"Yesterday morning, I spent two hours sorting out my entire bookshelf in the study room. There were nearly twenty old university textbooks that I no longer needed, yet they still looked brand new. Instead of keeping them in cardboard boxes, tomorrow afternoon I am going to donate them to our ward's community library. My bookshelf looks cleaner and easier to search than before."
},
{
"num":51,
"level":"A2",
"title":"Trải Nghiệm Làm Gốm Ở Bát Tràng",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng Tư vừa qua, nhóm bạn chúng tôi đi xe buýt sang làng gốm Bát Tràng bên kia sông Hồng. Đó là lần đầu tiên tôi ngồi trước bàn xoay đất sét và tự nặn một chiếc cốc uống trà. Đất sét mềm hơn tôi nghĩ nên chiếc cốc đầu tiên bị méo miệng khá buồn cười. Nghệ nhân ở xưởng đã giúp tôi chỉnh lại và hẹn tuần sau gửi sản phẩm tráng men về tận nhà.",
"hints":[
[
"làng gốm",
"pottery village"
],
[
"bàn xoay",
"potter's wheel"
],
[
"đất sét",
"clay"
],
[
"bị méo",
"crooked"
],
[
"nghệ nhân",
"artisan"
],
[
"tráng men",
"glazed"
]
],
"en":"Last April, my group of friends took a bus across the Red River to Bat Trang pottery village. It was the first time I sat at a potter's wheel and shaped a teacup myself. The clay felt softer than I expected, so my first cup turned out funny and crooked. An artisan at the workshop helped me reshape it and promised to deliver the glazed cup next week."
},
{
"num":52,
"level":"A2",
"title":"Thay Đổi Thói Quen Uống Đồ Ngọt",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Suốt mùa hè trước, chiều nào ở văn phòng tôi cũng gọi trà sữa trân châu cùng đồng nghiệp. Sau ba tháng, tôi nhận thấy mình nhanh mệt hơn vào buổi chiều và ngủ kém sâu hơn. Tôi bắt đầu giảm lượng đường từ từ rồi chuyển hẳn sang trà hoa cúc ấm hoặc nước lọc thêm lát chanh. Cơ thể tôi giờ nhẹ nhõm và khỏe khoắn hơn nhiều.",
"hints":[
[
"gọi đồ uống",
"order drinks"
],
[
"trà sữa",
"bubble tea"
],
[
"giảm từ từ",
"cut down gradually"
],
[
"trà hoa cúc",
"chamomile tea"
],
[
"lát chanh",
"slice of lemon"
],
[
"nhẹ nhõm hơn",
"lighter and healthier"
]
],
"en":"All last summer, I used to order bubble tea every afternoon at the office with my colleagues. After three months, I noticed that I got tired faster in the afternoon and slept less deeply. I started cutting down on sugar gradually and switched to warm chamomile tea or water with a slice of lemon. My body feels much lighter and healthier now."
},
{
"num":53,
"level":"A2",
"title":"Một Buổi Sáng Mất Điện Bất Ngờ",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Sáng Chủ nhật tuần trước, khu phố của tôi bị cắt điện bốn tiếng để bảo trì đường dây. Không có mạng Wi-Fi và điều hòa, tôi mang ghế gỗ ra hiên nhà ngồi đọc báo giấy cùng bố. Hóa ra một buổi sáng tách khỏi màn hình lại yên ả và thú vị hơn tôi nghĩ. Chiều tối khi có điện lại, tôi đã hoàn thành xong hai chương sách dày.",
"hints":[
[
"cắt điện",
"power outage"
],
[
"bảo trì",
"maintenance"
],
[
"hiên nhà",
"front porch"
],
[
"tách khỏi màn hình",
"unplug from screens"
],
[
"yên ả",
"peaceful"
],
[
"có điện lại",
"power came back"
]
],
"en":"Last Sunday morning, my neighborhood had a four-hour power outage for line maintenance. Without Wi-Fi or air conditioning, I carried a wooden chair out to the front porch to read print newspapers with my dad. Surprisingly, a morning unplugged from screens felt much more peaceful and enjoyable than I thought. By the time the power came back, I had finished reading two long book chapters."
},
{
"num":54,
"level":"A2",
"title":"So Sánh Làm Việc Ở Nhà Và Lên Văn Phòng",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Năm ngoái công ty tôi làm việc từ xa hoàn toàn, còn năm nay chúng tôi lên văn phòng ba ngày mỗi tuần. Khi ở nhà, tôi tiết kiệm được một tiếng đi đường mỗi ngày và không gian yên tĩnh hơn. Tuy nhiên, những ngày lên văn phòng giúp cả nhóm trao đổi ý tưởng trực tiếp nhanh hơn hẳn. Tôi thấy mô hình kết hợp này cân bằng hơn cả hai cách cũ.",
"hints":[
[
"làm việc từ xa",
"work remotely"
],
[
"đi đường",
"commute"
],
[
"trao đổi trực tiếp",
"brainstorm face-to-face"
],
[
"mô hình kết hợp",
"hybrid model"
],
[
"cân bằng hơn",
"more balanced"
]
],
"en":"Last year my company worked remotely full-time, whereas this year we come to the office three days a week. Working from home saves me an hour of commuting each day and offers a quieter space. However, office days allow our team to brainstorm face-to-face much faster. I find this hybrid model far more balanced than either old option."
},
{
"num":55,
"level":"A2",
"title":"Chuyến Leo Núi Ba Vì Đón Mây",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng Mười Một năm ngoái, chúng tôi xuất phát lúc năm giờ sáng để leo đỉnh Vua ở vườn quốc gia Ba Vì. Đoạn bậc đá cuối cùng dốc hơn dự tính làm chân ai cũng mỏi nhừ. Khi lên tới đỉnh, biển mây trắng bồng bềnh dưới nắng sớm khiến mọi mệt nhọc tan biến ngay lập tức. Mùa thu năm nay chúng tôi sẽ quay lại đây cắm trại qua đêm.",
"hints":[
[
"xuất phát",
"set off"
],
[
"vườn quốc gia",
"national park"
],
[
"dốc hơn",
"steeper"
],
[
"mỏi nhừ",
"sore"
],
[
"biển mây",
"sea of clouds"
],
[
"qua đêm",
"overnight"
]
],
"en":"Last November, we set off at five in the morning to hike up King Peak in Ba Vi National Park. The final stone steps were steeper than expected and left everyone's legs sore. Once we reached the summit, a sea of white clouds drifting in the morning sunlight made our exhaustion vanish instantly. This autumn, we are going to come back for an overnight camping trip."
},
{
"num":56,
"level":"A2",
"title":"Tự Học Phát Âm Qua Đoạn Hội Thoại Ngắn",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Trước kia tôi phát âm tiếng Anh thiếu âm cuối và nhấn sai trọng âm của nhiều từ quen thuộc. Sáu tháng trước, tôi bắt đầu nghe kỹ từng câu ngắn của người bản xứ rồi đọc to lặp lại ba lần. Ban đầu tai tôi chưa quen phân biệt các âm gần giống nhau. Dần dần giọng đọc của tôi rõ ràng hơn và người nước ngoài hiểu tôi dễ dàng hơn nhiều.",
"hints":[
[
"âm cuối",
"ending sounds"
],
[
"trọng âm",
"word stress"
],
[
"người bản xứ",
"native speakers"
],
[
"đọc to lặp lại",
"read aloud repeatedly"
],
[
"phân biệt",
"distinguish"
],
[
"rõ ràng hơn",
"clearer"
]
],
"en":"I used to skip ending sounds in English and misplace word stress on many familiar words. Six months ago, I started listening closely to short sentences by native speakers and reading them aloud three times. At first, my ears were not used to distinguishing similar sounds. Gradually, my pronunciation became clearer, and foreigners understood me much more easily."
},
{
"num":57,
"level":"A2",
"title":"Trồng Rau Sạch Trong Thùng Xốp Trên Sân Thượng",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Đầu mùa xuân, bố mẹ tôi tận dụng khoảng sân thượng nhiều nắng để trồng mười thùng rau cải và hành lá. Lúc mới gieo hạt, ngày nào tôi cũng lên xem và tưới phun sương hai lần. Chỉ sau ba tuần, những luống rau xanh non lên đều và tươi ngon hơn hẳn rau mua vội ngoài chợ. Cuối tuần này gia đình tôi sẽ trồng thêm cà chua bi.",
"hints":[
[
"tận dụng",
"make use of"
],
[
"sân thượng",
"rooftop"
],
[
"gieo hạt",
"sow seeds"
],
[
"tưới phun sương",
"mist gently"
],
[
"tươi ngon hơn",
"fresher and tastier"
],
[
"cà chua bi",
"cherry tomatoes"
]
],
"en":"In early spring, my parents made use of our sunny rooftop to grow ten boxes of mustard greens and scallions. Right after sowing the seeds, I went upstairs every day to check on them and mist them gently twice. After just three weeks, the young greens grew evenly and tasted much fresher than store-bought vegetables. This weekend, our family is going to plant cherry tomatoes too."
},
{
"num":58,
"level":"A2",
"title":"Lần Đầu Đi Xem Hòa Nhạc Giaoưởng",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tối Chủ nhật vừa rồi, người bạn thân tặng tôi tấm vé xem hòa nhạc thính phòng tại Nhà hát Lớn. Trước đó tôi từng nghĩ nhạc cổ điển khó nghe và dễ gây buồn ngủ. Thế nhưng khi tiếng đàn vĩ cầm và dương cầm vang lên trực tiếp trong khán phòng, giai điệu cuốn hút hơn nghe qua loa gấp nhiều lần. Tôi chắc chắn sẽ đi xem thêm nhiều buổi biểu diễn nữa.",
"hints":[
[
"hòa nhạc thính phòng",
"chamber concert"
],
[
"Nhà hát Lớn",
"Opera House"
],
[
"nhạc cổ điển",
"classical music"
],
[
"vĩ cầm",
"violin"
],
[
"khán phòng",
"concert hall"
],
[
"cuốn hút hơn",
"far more captivating"
]
],
"en":"Last Sunday evening, my close friend gave me a ticket to a chamber concert at the Opera House. Before that, I used to think classical music was hard to appreciate and sleepy. Yet when the violins and grand piano echoed live inside the concert hall, the melodies felt far more captivating than through speakers. I will definitely attend more performances in the future."
},
{
"num":59,
"level":"A2",
"title":"Chuẩn Bị Cho Kỳ Thi Chứng Chỉ Sắp Tới",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Tháng trước tôi đăng ký lịch thi chứng chỉ ngoại ngữ vào đầu mùa hè năm sau. Thay vì học dồn ép vào phút chót như thời phổ thông, lần này tôi chia nhỏ mục tiêu cho từng tuần. Mỗi tối tôi ôn hai mươi lăm từ vựng kèm ảnh và viết một đoạn dịch thực hành. Tôi tin cách chuẩn bị bài bản này sẽ mang lại kết quả vững chắc hơn.",
"hints":[
[
"đăng ký lịch thi",
"register for the exam"
],
[
"học dồn phút chót",
"cram at the last minute"
],
[
"chia nhỏ mục tiêu",
"break goals down"
],
[
"từng tuần",
"week by week"
],
[
"bài bản",
"systematic"
],
[
"kết quả vững chắc",
"solid result"
]
],
"en":"Last month, I registered for a language proficiency exam scheduled for early next summer. Instead of cramming at the last minute like I used to in high school, this time I broke my goals down week by week. Every night I review twenty-five illustrated flashcards and write one translation paragraph. I believe this systematic preparation will bring a much more solid result."
},
{
"num":60,
"level":"A2",
"title":"Nhìn Lại Một Năm Thay Đổi Tích Cực",
"photo":"https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
"vi":"Một năm trước, cuộc sống hàng ngày của tôi khá lộn xộn vì thiếu kế hoạch rõ ràng. Tôi thường thức khuya, bỏ bữa sáng và trì hoãn những việc quan trọng đến sát hạn chót. Từ khi rèn những thói quen nhỏ như ngủ đúng giờ, tập thể dục và học ngoại ngữ mười lăm phút mỗi ngày, sức khỏe lẫn công việc đều khởi sắc hơn. Năm mới sắp tới, tôi sẽ tiếp tục giữ vững nhịp sống lành mạnh này.",
"hints":[
[
"lộn xộn",
"disorganized"
],
[
"bỏ bữa sáng",
"skip breakfast"
],
[
"trì hoãn",
"procrastinate"
],
[
"sát hạn chót",
"until the deadline"
],
[
"khởi sắc hơn",
"improve noticeably"
],
[
"nhịp sống lành mạnh",
"healthy lifestyle"
]
],
"en":"A year ago, my daily life used to be quite disorganized because I lacked a clear plan. I often stayed up late, skipped breakfast, and procrastinated on important tasks until the deadline. Since building small habits like sleeping on time, exercising, and studying languages fifteen minutes a day, both my health and work improved noticeably. In the coming new year, I am going to maintain this healthy lifestyle."
},
{
"num":61,
"level":"B1",
"title":"Vượt Qua Áp Lực Đồng Trang Lứa",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Trong thời đại mạng xã hội, nhiều người trẻ cảm thấy lo âu khi liên tục nhìn thấy thành tựu của bạn bè cùng tuổi. Tôi cũng đã từng rơi vào tâm trạng tự ti đó suốt năm đầu mới đi làm. Tuy nhiên, một người anh đi trước nói với tôi rằng mỗi người đều có múi giờ phát triển riêng. Nếu chúng ta tập trung trau dồi kỹ năng của bản thân mỗi ngày thay vì so sánh mù quáng, sự tự tin bền vững sẽ dần hình thành.",
"hints":[
[
"áp lực đồng trang lứa",
"peer pressure"
],
[
"thành tựu",
"achievements"
],
[
"tự ti",
"insecure"
],
[
"nói với tôi rằng",
"told me that"
],
[
"múi giờ riêng",
"own timeline"
],
[
"trau dồi kỹ năng",
"sharpen our skills"
],
[
"so sánh mù quáng",
"compare blindly"
],
[
"bền vững",
"sustainable"
]
],
"en":"In the age of social media, many young people feel anxious when they constantly see the achievements of peers their age. I have also experienced that insecure feeling myself during my first year at work. However, a senior mentor told me that everyone has their own timeline for growth. If we focus on sharpening our own skills every day instead of comparing ourselves blindly, sustainable confidence will take shape."
},
{
"num":62,
"level":"B1",
"title":"Giá Trị Của Sự Đều Đặn Trong Việc Học Ngoại Ngữ",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Tôi đã thử nhiều phương pháp học tiếng Anh khác nhau trong suốt năm năm qua. Trước kia tôi hay học dồn ba tiếng cuối tuần rồi bỏ bẵng cả tuần sau đó nên kết quả chẳng đi đến đâu. Mọi thứ chỉ thực sự thay đổi kể từ khi tôi duy trì mười lăm phút đọc và viết mỗi ngày không ngắt quãng. Nếu bạn kiên trì tích lũy từng bước nhỏ, vốn từ và phản xạ sẽ tăng lên tự nhiên lúc nào không hay.",
"hints":[
[
"trong suốt năm năm qua",
"over the past five years"
],
[
"bỏ bẵng",
"neglect"
],
[
"chẳng đi đến đâu",
"lead nowhere"
],
[
"kể từ khi",
"ever since"
],
[
"không ngắt quãng",
"without interruption"
],
[
"tích lũy",
"accumulate"
],
[
"phản xạ",
"fluency and reflexes"
]
],
"en":"I have tried many different ways of learning English over the past five years. Previously, I crammed for three hours on weekends and neglected it all week afterward, which led nowhere. Everything has truly changed ever since I maintained fifteen minutes of daily reading and writing without interruption. If you persistently accumulate small steps, your vocabulary and reflexes will grow naturally before you even realize it."
},
{
"num":63,
"level":"B1",
"title":"Trí Tuệ Nhân Tạo Hỗ Trợ Hay Thay Thế Con Người?",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Gần đây công cụ trí tuệ nhân tạo đã thay đổi mạnh mẽ cách chúng ta tìm kiếm thông tin và xử lý công việc văn phòng. Một số đồng nghiệp của tôi lo ngại rằng máy móc sẽ sớm thay thế nhiều vị trí truyền thống. Theo quan điểm của tôi, AI giống như một người trợ lý tốc độ cao hơn là kẻ đối đầu. Nếu người lao động biết đặt câu hỏi sắc bén và kiểm chứng kết quả cẩn thận, năng suất làm việc sẽ tăng gấp bội.",
"hints":[
[
"thay đổi mạnh mẽ",
"transform dramatically"
],
[
"lo ngại rằng",
"worry that"
],
[
"theo quan điểm của tôi",
"from my perspective"
],
[
"người trợ lý",
"assistant"
],
[
"đặt câu hỏi sắc bén",
"ask sharp questions"
],
[
"kiểm chứng",
"verify"
],
[
"tăng gấp bội",
"multiply"
]
],
"en":"Recently, artificial intelligence tools have dramatically transformed how we search for information and handle office tasks. Some of my colleagues worry that machines will soon replace many traditional roles. From my perspective, AI acts more like a high-speed assistant than a rival. If workers know how to ask sharp questions and verify results carefully, their productivity will multiply."
},
{
"num":64,
"level":"B1",
"title":"Quản Lý Tài Chính Cá Nhân Cho Người Trẻ",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Nhiều sinh viên mới ra trường kiếm được mức lương khá ổn nhưng cuối tháng vẫn rơi vào cảnh rỗng túi. Nguyên nhân chủ yếu là họ chưa phân biệt rõ giữa nhu cầu thiết yếu và mong muốn nhất thời. Chuyên gia tài chính khuyên rằng mỗi người nên trích ít nhất hai mươi phần trăm thu nhập vào quỹ dự phòng ngay khi nhận lương. Nếu tôi biết nguyên tắc này sớm hơn, tôi đã tránh được nhiều khoản mua sắm lãng phí.",
"hints":[
[
"rỗng túi",
"broke / empty-handed"
],
[
"nhu cầu thiết yếu",
"essential needs"
],
[
"mong muốn nhất thời",
"fleeting wants"
],
[
"khuyên rằng",
"advise that"
],
[
"trích ra",
"set aside"
],
[
"quỹ dự phòng",
"emergency fund"
],
[
"lãng phí",
"wasteful"
]
],
"en":"Many recent graduates earn a decent salary yet still end up empty-handed at the end of the month. The main reason is that they have not clearly distinguished between essential needs and fleeting wants. Financial experts advise that everyone should set aside at least twenty percent of their income for an emergency fund as soon as payday arrives. If I had learned this rule earlier, I would have avoided many wasteful purchases."
},
{
"num":65,
"level":"B1",
"title":"Lối Sống Tối Giản Trong Căn Hộ Hiện Đại",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Hai năm trở lại đây, tôi đã cắt giảm hơn một nửa số đồ đạc không thực sự cần thiết trong nhà. Trước kia tôi cứ giữ lại quần áo cũ và đồ lưu niệm vì tiếc rẻ. Sau khi đọc một cuốn sách về lối sống tối giản, tác giả nhấn mạnh rằng càng sở hữu ít đồ thừa, tâm trí ta càng rộng mở. Hiện nay việc dọn nhà cuối tuần chỉ mất ba mươi phút và không gian sống luôn thoáng đãng.",
"hints":[
[
"hai năm trở lại đây",
"over the last two years"
],
[
"cắt giảm",
"cut down on"
],
[
"vì tiếc rẻ",
"out of reluctance"
],
[
"nhấn mạnh rằng",
"emphasize that"
],
[
"tâm trí rộng mở",
"clearer mind"
],
[
"không gian sống",
"living space"
]
],
"en":"Over the last two years, I have cut down on more than half of the unnecessary belongings in my home. Previously, I kept old clothes and souvenirs out of reluctance to throw them away. In a book on minimalism, the author emphasized that the fewer excess items we own, the clearer our minds become. Nowadays, weekend cleaning takes only thirty minutes and my living space always feels airy."
},
{
"num":66,
"level":"B1",
"title":"Cân Bằng Giữa Công Việc Và Đời Sống Cá Nhân",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Nhiều người lầm tưởng rằng làm thêm giờ liên tục đồng nghĩa với sự cống hiến và hiệu quả cao. Thực tế, tôi đã chứng kiến không ít bạn trẻ kiệt sức chỉ sau hai năm chạy theo khối lượng việc quá tải. Nếu bạn không dành thời gian cho giấc ngủ, gia đình và vận động thể chất, khả năng sáng tạo sẽ sụt giảm nhanh chóng. Một lịch trình có ranh giới rõ ràng giúp chúng ta đi đường dài bền bỉ hơn.",
"hints":[
[
"lầm tưởng rằng",
"mistakenly believe that"
],
[
"làm thêm giờ",
"work overtime"
],
[
"chứng kiến",
"witness"
],
[
"kiệt sức",
"burn out"
],
[
"khả năng sáng tạo",
"creativity"
],
[
"ranh giới rõ ràng",
"clear boundaries"
],
[
"đi đường dài",
"go the distance"
]
],
"en":"Many people mistakenly believe that working overtime constantly equals dedication and high efficiency. In reality, I have witnessed quite a few young professionals burn out after just two years of chasing overwhelming workloads. If you do not make time for sleep, family, and physical exercise, your creativity will decline rapidly. A schedule with clear boundaries enables us to go the distance sustainably."
},
{
"num":67,
"level":"B1",
"title":"Du Lịch Chậm Để Cảm Nhận Văn Hóa Địa Phương",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Thay vì đi qua năm thành phố chỉ trong một tuần để chụp ảnh điểm danh, gần đây tôi chọn phong cách du lịch chậm. Tôi thường lưu lại một thị trấn nhỏ bốn ngày để ăn sáng ở chợ dân sinh và trò chuyện cùng người bản địa. Một chủ quán trọ ở Hội An từng chia sẻ với tôi rằng vẻ đẹp thật sự của phố cổ nằm ở những con hẻm bình yên lúc sáu giờ sáng. Trải nghiệm ấy sâu sắc hơn hẳn những lịch trình vội vã.",
"hints":[
[
"du lịch chậm",
"slow travel"
],
[
"lưu lại",
"stay in"
],
[
"chợ dân sinh",
"local market"
],
[
"người bản địa",
"locals"
],
[
"chia sẻ rằng",
"shared with me that"
],
[
"sâu sắc hơn",
"far more rewarding"
],
[
"lịch trình vội vã",
"rushed itineraries"
]
],
"en":"Instead of rushing through five cities in a single week just to take check-in photos, I have recently embraced slow travel. I usually stay in one small town for four days to eat breakfast at local markets and chat with locals. A homestay host in Hoi An once shared with me that the true charm of the ancient town lies in its quiet alleys at six in the morning. That experience feels far more rewarding than rushed itineraries."
},
{
"num":68,
"level":"B1",
"title":"Tầm Quan Trọng Của Kỹ Năng Lắng Nghe Chủ Động",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Trong giao tiếp hàng ngày, ai cũng muốn trình bày ý kiến của mình thật hay nhưng ít người thực sự lắng nghe trọn vẹn. Tôi nhận ra rằng nhiều cuộc tranh cãi nơi công sở xuất phát từ việc ngắt lời trước khi hiểu rõ ý đối phương. Nếu chúng ta kiên nhẫn nghe hết câu chuyện và đặt câu hỏi xác nhận lại, sự tin cậy giữa các thành viên sẽ bền chặt hơn rất nhiều.",
"hints":[
[
"lắng nghe chủ động",
"active listening"
],
[
"trình bày ý kiến",
"express opinions"
],
[
"nhận ra rằng",
"realize that"
],
[
"xuất phát từ",
"stem from"
],
[
"ngắt lời",
"interrupt"
],
[
" sự tin cậy",
"mutual trust"
]
],
"en":"In everyday communication, everyone wants to express their opinions persuasively, yet few people truly listen wholeheartedly. I have realized that many workplace misunderstandings stem from interrupting before fully grasping the other person's point. If we listen patiently to the whole story and ask clarifying questions, mutual trust among team members will grow much stronger."
},
{
"num":69,
"level":"B1",
"title":"Đọc Tin Tức Có Chọn Lọc Để Giữ Tinh Thần Tích Cực",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Mỗi ngày có hàng nghìn bản tin giật gân xuất hiện liên tục trên màn hình điện thoại để thu hút sự chú ý. Khoảng một năm trước, thói quen đọc tin tiêu cực ngay khi vừa mở mắt khiến tôi luôn thấy bất an. Từ khi giới hạn chỉ đọc hai bản tin tổng hợp uy tín vào giờ nghỉ trưa, tôi đã lấy lại được sự tập trung sâu cho công việc chuyên môn.",
"hints":[
[
"tin giật gân",
"sensational news"
],
[
"thu hút sự chú ý",
"grab attention"
],
[
"thấy bất an",
"feel uneasy"
],
[
"giới hạn",
"limit"
],
[
"nguồn uy tín",
"reliable sources"
],
[
"sự tập trung sâu",
"deep focus"
]
],
"en":"Every day, thousands of sensational news stories pop up nonstop on phone screens to grab our attention. About a year ago, reading negative news right after waking up left me feeling uneasy all morning. Since limiting myself to reading two reliable news digests at lunchtime, I have regained deep focus for my professional work."
},
{
"num":70,
"level":"B1",
"title":"Học Từ Lỗi Sai Thay Vì Sợ Viết Sai",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Rất nhiều học viên ngại viết tiếng Anh vì sợ sai ngữ pháp hoặc dùng từ chưa tự nhiên như người bản xứ. Giáo viên hướng dẫn của tôi từng nói rằng bản nháp đầu tiên không bao giờ cần phải hoàn hảo. Chính quá trình tự đối chiếu đáp án mẫu, gạch chân chỗ sai và viết lại câu đúng mới giúp não bộ khắc sâu cấu trúc. Nếu không dám đặt bút viết câu đầu tiên, bạn sẽ mãi dậm chân tại chỗ.",
"hints":[
[
"sợ sai ngữ pháp",
"afraid of making grammar mistakes"
],
[
"bản nháp đầu tiên",
"first draft"
],
[
"đối chiếu đáp án",
"compare against the model answer"
],
[
"khắc sâu",
"internalize"
],
[
"dậm chân tại chỗ",
"stay stuck in the same place"
]
],
"en":"Many learners hesitate to write in English because they are afraid of making grammar mistakes or sounding unnatural. My writing instructor once told me that a first draft never needs to be perfect. It is the process of comparing against the model answer, underlining errors, and rewriting corrected sentences that helps the brain internalize structures. Unless you dare to write your first sentence, you will stay stuck in the same place."
},
{
"num":71,
"level":"B1",
"title":"Giảm Rác Thải Nhựa Từ Những Lựa Chọn Nhỏ",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Ô nhiễm nhựa đã trở thành một trong những thách thức môi trường đáng lo ngại nhất tại các đô thị lớn. Dù một cá nhân không thể giải quyết toàn bộ vấn đề ngay lập tức, thói quen hàng ngày của hàng triệu người sẽ tạo nên sự thay đổi lớn. Tôi đã mang bình nước cá nhân và hộp thủy tinh đi mua đồ ăn suốt mười tám tháng qua. Nếu các quán cà phê giảm giá nhẹ cho khách mang cốc riêng, phong trào này sẽ lan tỏa nhanh hơn nữa.",
"hints":[
[
"ô nhiễm nhựa",
"plastic pollution"
],
[
"đáng lo ngại",
"concerning"
],
[
"ngay lập tức",
"overnight"
],
[
"bình cá nhân",
"reusable bottle"
],
[
"giảm giá nhẹ",
"offer a small discount"
],
[
"lan tỏa",
"spread"
]
],
"en":"Plastic pollution has become one of the most concerning environmental challenges in major cities. Although one individual cannot solve the entire problem overnight, the daily habits of millions of people create a massive impact. I have carried a reusable bottle and a glass container for takeaway food over the past eighteen months. If cafes offered a small discount to customers bringing their own cups, this movement would spread even faster."
},
{
"num":72,
"level":"B1",
"title":"Sức Mạnh Của Việc Dạy Lại Kiến Thức Cho Người Khác",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Các nhà tâm lý học giáo dục chỉ ra rằng chúng ta hiểu sâu một chủ đề nhất khi có thể giải thích nó thật dễ hiểu cho người mới bắt đầu. Mỗi khi học xong một cấu trúc ngữ pháp khó, tôi thường thử tóm tắt lại bằng lời của mình cho cậu em trai đang học phổ thông. Nếu có điểm nào tôi còn ngập ngừng chưa giải thích rõ được, đó chính là lỗ hổng kiến thức cần ôn lại ngay.",
"hints":[
[
"chỉ ra rằng",
"point out that"
],
[
"hiểu sâu",
"master deeply"
],
[
"người mới bắt đầu",
"beginner"
],
[
"bằng lời của mình",
"in my own words"
],
[
"ngập ngừng",
"hesitate"
],
[
"lỗ hổng kiến thức",
"knowledge gap"
]
],
"en":"Educational psychologists point out that we master a subject most deeply when we can explain it simply to a beginner. Whenever I finish learning a tricky grammar structure, I try summarizing it in my own words to my younger brother in high school. If there is any part where I hesitate and cannot explain clearly, that reveals the exact knowledge gap I need to review right away."
},
{
"num":73,
"level":"B1",
"title":"Làm Thế Nào Để Không Trì Hoãn Công Việc Khó",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Chúng ta thường có xu hướng trốn tránh những nhiệm vụ lớn vì cảm giác choáng ngợp ngay từ lúc chưa bắt đầu. Thay vì nhìn vào cả một báo cáo dài hai mươi trang, tôi đã tập áp dụng quy tắc năm phút khởi động. Tôi tự nhủ rằng mình chỉ cần mở tài liệu và viết ba gạch đầu dòng đầu tiên. Kỳ lạ thay, một khi đã bắt tay vào làm, đà tập trung sẽ tự nhiên cuốn tôi đi tiếp.",
"hints":[
[
"có xu hướng",
"tend to"
],
[
"cảm giác choáng ngợp",
"sense of overwhelm"
],
[
"quy tắc năm phút",
"five-minute rule"
],
[
"tự nhủ rằng",
"tell myself that"
],
[
"gạch đầu dòng",
"bullet points"
],
[
"đà tập trung",
"momentum"
]
],
"en":"We often tend to avoid major tasks because of a sense of overwhelm before we even start. Instead of staring at an entire twenty-page report, I have practiced applying the five-minute rule. I tell myself that I only need to open the document and write the first three bullet points. Surprisingly, once I get started, natural momentum carries me forward."
},
{
"num":74,
"level":"B1",
"title":"Trải Nghiệm Học Ngoại Ngữ Thứ Ba",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Sau khi đạt trình độ tiếng Anh trung cấp vững vàng, năm nay tôi bắt đầu thử học thêm tiếng Nhật từ con số không. Nhiều người hỏi liệu học hai ngoại ngữ cùng lúc có gây nhầm lẫn từ vựng hay không. Thực tế, kinh nghiệm phân tích cấu trúc câu và ôn thẻ hình ảnh trước đó đã giúp tôi tiếp thu ngôn ngữ mới nhanh hơn hẳn. Điều cốt yếu là tách khung giờ học của từng ngôn ngữ thật rạch ròi.",
"hints":[
[
"trung cấp vững vàng",
"solid intermediate level"
],
[
"cùng lúc",
"simultaneously"
],
[
"gây nhầm lẫn",
"cause confusion"
],
[
"tiếp thu",
"absorb / pick up"
],
[
"điều cốt yếu",
"the key"
],
[
"rạch ròi",
"distinct"
]
],
"en":"After reaching a solid intermediate level in English, I have started learning Japanese from scratch this year. Many friends ask me whether studying two foreign languages simultaneously causes vocabulary confusion. In reality, my prior experience with sentence analysis and visual flashcards has helped me pick up the new language much faster. The key is keeping the study time slots for each language distinct."
},
{
"num":75,
"level":"B1",
"title":"Giá Trị Của Bữa Ăn Tự Nấu Giữa Nhịp Sống Nhanh",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Các ứng dụng giao đồ ăn tận cửa đã giúp cuộc sống đô thị tiện lợi hơn bao giờ hết. Tuy vậy, việc phụ thuộc hoàn toàn vào đồ ăn nhanh nhiều dầu mỡ lâu ngày sẽ ảnh hưởng xấu đến tim mạch và giấc ngủ. Tôi nhận thấy rằng ba mươi phút tự thái rau và nấu nướng buổi tối lại là khoảng nghỉ thư giãn tuyệt vời cho đầu óc. Nếu chuẩn bị sẵn nguyên liệu cuối tuần, việc vào bếp ngày thường trở nên cực kỳ nhẹ nhàng.",
"hints":[
[
"giao đồ ăn tận cửa",
"food delivery apps"
],
[
"tiện lợi hơn bao giờ hết",
"more convenient than ever"
],
[
"phụ thuộc vào",
"rely heavily on"
],
[
"nhiều dầu mỡ",
"greasy"
],
[
"khoảng nghỉ thư giãn",
"relaxing break"
],
[
"sơ chế sẵn",
"prep ingredients"
]
],
"en":"Food delivery apps have made urban life more convenient than ever before. Nevertheless, relying heavily on greasy fast food over a long period harms cardiovascular health and sleep quality. I have found that thirty minutes of chopping vegetables and cooking in the evening serves as a wonderful relaxing break for my mind. If you prep ingredients over the weekend, weekday cooking becomes remarkably effortless."
},
{
"num":76,
"level":"B1",
"title":"Kỹ Năng Đặt Câu Hỏi Trong Công Việc Nhóm",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Khi mới vào công ty, tôi thường im lặng tự xoay xở suốt nhiều giờ dù chưa hiểu rõ yêu cầu của dự án vì ngại làm phiền người khác. Sau một lần làm sai hướng phải sửa lại từ đầu, trưởng nhóm nhắc tôi rằng hỏi đúng lúc tiết kiệm thời gian cho cả tập thể. Giờ đây, trước khi hỏi, tôi luôn tóm tắt những phương án mình đã thử trước. Cách làm chủ động này giúp cuộc trao đổi ngắn gọn và hiệu quả hơn nhiều.",
"hints":[
[
"tự xoay xở",
"struggle alone"
],
[
"làm sai hướng",
"go in the wrong direction"
],
[
"nhắc tôi rằng",
"reminded me that"
],
[
"hỏi đúng lúc",
"asking at the right time"
],
[
"phương án đã thử",
"options already tried"
],
[
"chủ động",
"proactive"
]
],
"en":"When I first joined the company, I often struggled alone in silence for hours despite not fully understanding project requirements because I was afraid of bothering others. After I went in the wrong direction once and had to redo everything, my team leader reminded me that asking at the right time saves time for the whole team. Nowadays, before asking, I always summarize the options I have already tried. This proactive habit makes discussions far briefer and more productive."
},
{
"num":77,
"level":"B1",
"title":"Bảo Vệ Thị Lực Khi Làm Việc Với Màn Hình Số",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Trung bình một nhân viên văn phòng hiện đại nhìn vào màn hình máy tính và điện thoại hơn chín tiếng mỗi ngày. Bác sĩ nhãn khoa cảnh báo rằng ánh sáng xanh và thói quen quên chớp mắt làm mắt khô mỏi sớm. Từ đầu năm nay, tôi đã áp dụng quy tắc hai mươi phút: cứ mỗi hai mươi phút làm việc, tôi phóng tầm mắt nhìn ra cây xanh ở xa hai mươi giây. Nhờ vậy hiện tượng nhức đầu cuối chiều đã giảm hẳn.",
"hints":[
[
"thị lực",
"eyesight"
],
[
"bác sĩ nhãn khoa",
"ophthalmologist"
],
[
"cảnh báo rằng",
"warn that"
],
[
"chớp mắt",
"blink"
],
[
"phóng tầm mắt",
"look into the distance"
],
[
"giảm hẳn",
"drop significantly"
]
],
"en":"On average, a modern office worker stares at computer and phone screens for more than nine hours a day. Ophthalmologists warn that glare and forgetting to blink cause premature dry eyes and strain. Since the start of this year, I have practiced the 20-20-20 rule: every twenty minutes, I look out at green trees in the distance for twenty seconds. As a result, my late-afternoon headaches have dropped significantly."
},
{
"num":78,
"level":"B1",
"title":"Tại Sao Nên Ghi Chép Bằng Tay Khi Học Kiến Thức Mới",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Mặc dù gõ ghi chú trên máy tính nhanh và dễ tìm kiếm hơn, nhiều nghiên cứu khoa học khẳng định viết tay kích hoạt vùng ghi nhớ sâu hơn. Khi gõ phím quá nhanh, chúng ta dễ chép nguyên văn lời giảng mà chưa kịp suy ngẫm. Ngược lại, tốc độ viết tay buộc não phải chắt lọc ý chính và diễn đạt lại ngắn gọn. Tôi luôn kết hợp cả hai: viết tay sơ đồ tư duy lúc học và lưu từ vựng lên ứng dụng để ôn định kỳ.",
"hints":[
[
"nghiên cứu khẳng định",
"studies confirm that"
],
[
"kích hoạt",
"activate"
],
[
"chép nguyên văn",
"transcribe word for word"
],
[
"chắt lọc ý chính",
"distill key points"
],
[
"sơ đồ tư duy",
"mind maps"
],
[
"ôn định kỳ",
"review periodically"
]
],
"en":"Although typing notes on a laptop is faster and easier to search, numerous scientific studies confirm that handwriting activates deeper memory retention. When typing too fast, we easily transcribe lectures word for word without digesting them. Handwriting, by contrast, forces the brain to distill key points and paraphrase concisely. I combine both methods: sketching mind maps by hand while studying and saving vocabulary in my app to review periodically."
},
{
"num":79,
"level":"B1",
"title":"Giữ Lịch Sự Và Ấm Áp Trên Không Gian Mạng",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Khi bình luận ẩn danh sau màn hình bàn phím, con người đôi khi buông lời gay gắt hơn rất nhiều so với lúc trò chuyện trực tiếp. Tôi từng đọc những cuộc tranh luận mà cả hai bên chỉ cố thắng lý lẽ thay vì tìm tiếng nói chung. Nếu trước khi bấm gửi, mỗi người dừng lại ba giây tự hỏi câu chữ này có mang lại giá trị xây dựng không, môi trường mạng sẽ văn minh hơn biết bao.",
"hints":[
[
"ẩn danh",
"anonymously"
],
[
"gay gắt",
"harsh"
],
[
"tìm tiếng nói chung",
"find common ground"
],
[
"bấm gửi",
"hit send"
],
[
"mang tính xây dựng",
"constructive"
],
[
"văn minh",
"civilized"
]
],
"en":"When commenting anonymously behind a keyboard, people sometimes use much harsher words than they ever would face-to-face. I have read online debates where both sides only tried to win arguments rather than find common ground. If everyone paused for three seconds before hitting send to ask whether their words were constructive, digital spaces would become far more civilized."
},
{
"num":80,
"level":"B1",
"title":"Chuẩn Bị Tâm Thế Cho Những Thay Đổi Nghề Nghiệp",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Thị trường lao động ngày nay biến chuyển nhanh đến mức không có kiến thức đại học nào đủ dùng nguyên vẹn suốt ba mươi năm. Những người thích nghi tốt nhất không phải người biết tất cả mọi thứ, mà là người giữ được tinh thần tự học suốt đời. Sếp cũ của tôi từng khuyên rằng mỗi năm hãy chủ động rèn thêm ít nhất một kỹ năng mới như ngoại ngữ hoặc phân tích dữ liệu. Nhờ sự chuẩn bị đó, mỗi biến động đều mở ra cơ hội mới.",
"hints":[
[
"thị trường lao động",
"job market"
],
[
"thích nghi",
"adapt"
],
[
"tự học suốt đời",
"lifelong learning"
],
[
"khuyên rằng",
"advised that"
],
[
"phân tích dữ liệu",
"data analysis"
],
[
"mở ra cơ hội",
"open up opportunities"
]
],
"en":"Today's job market evolves so rapidly that no university degree alone remains sufficient for thirty years. Those who adapt best are not people who know everything, but people who embrace lifelong learning. My former manager once advised that every year we should proactively build at least one new skill, such as a foreign language or data analysis. With that preparation, every shift opens up fresh opportunities."
},
{
"num":81,
"level":"B1",
"title":"Không Gian Xanh Công Cộng Trong Lòng Thành Phố",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Một thành phố đáng sống không chỉ được đo bằng những tòa cao ốc hiện đại mà còn bằng diện tích công viên và mặt hồ mở cho người dân. Sau một tuần làm việc căng thẳng, được tản bộ dưới tán cây cổ thụ giúp nhịp tim chậm lại và tinh thần thư thái rõ rệt. Các kiến trúc sư đô thị cho rằng nếu mỗi khu dân cư đều có công viên trong bán kính đi bộ mười phút, sức khỏe cộng đồng sẽ cải thiện đáng kể.",
"hints":[
[
"thành phố đáng sống",
"livable city"
],
[
"tòa cao ốc",
"high-rise buildings"
],
[
"tán cây cổ thụ",
"canopy of ancient trees"
],
[
"kiến trúc sư đô thị",
"urban planners"
],
[
"bán kính đi bộ",
"walking radius"
],
[
"sức khỏe cộng đồng",
"public health"
]
],
"en":"A livable city is measured not only by modern high-rise buildings, but also by the parks and lakes accessible to residents. After an intense workweek, strolling beneath a canopy of ancient trees slows our heart rate and restores mental calm. Urban planners argue that if every neighborhood had a park within a ten-minute walking radius, public health would improve substantially."
},
{
"num":82,
"level":"B1",
"title":"Nghệ Thuật Từ Chối Khéo Léo Khi Quá Tải",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Vì muốn làm hài lòng tất cả mọi người, trước đây tôi hiếm khi dám nói lời từ chối dù danh sách việc riêng đã kín đặc. Hậu quả là tôi vừa phải thức khuya chạy tiến độ, vừa không đảm bảo chất lượng tốt nhất cho từng việc. Giờ đây tôi đã học cách phản hồi trung thực và đề xuất thời điểm hỗ trợ phù hợp hơn. Khi bạn biết trân trọng quỹ thời gian của mình, đồng nghiệp cũng sẽ tôn trọng điều đó.",
"hints":[
[
"làm hài lòng",
"please everyone"
],
[
"kín đặc",
"completely packed"
],
[
"đảm bảo chất lượng",
"ensure top quality"
],
[
"phản hồi trung thực",
"respond honestly"
],
[
"đề xuất",
"propose"
],
[
"quỹ thời gian",
"time bandwidth"
]
],
"en":"Because I wanted to please everyone, I rarely dared to say no in the past even when my own schedule was completely packed. Consequently, I had to stay up late chasing deadlines and failed to ensure top quality for each task. Now I have learned how to respond honestly and propose a more realistic time to help. When you value your own time bandwidth, colleagues respect it as well."
},
{
"num":83,
"level":"B1",
"title":"Đọc To Thành Tiếng Để Luyện Ngữ Điệu Tự Nhiên",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Nhiều bạn nắm rất vững ngữ pháp trên giấy nhưng khi cần nói một câu dài lại bị vấp và thiếu hơi. Nguyên nhân là cơ miệng chưa quen với nhịp nối âm của tiếng nước ngoài. Suốt bốn tháng qua, sau mỗi bài viết dịch, tôi luôn đọc to bản chuẩn ba lần với tốc độ vừa phải. Nhờ kết hợp tai nghe, mắt nhìn và miệng phát âm cùng lúc, khả năng phản xạ nói của tôi đã tiến bộ vượt bậc.",
"hints":[
[
"trên giấy",
"on paper"
],
[
"bị vấp",
"stumble over words"
],
[
"nối âm",
"linking sounds"
],
[
"tốc độ vừa phải",
"moderate pace"
],
[
"cùng lúc",
"at the same time"
],
[
"tiến bộ vượt bậc",
"improve remarkably"
]
],
"en":"Many learners command grammar well on paper, yet stumble over words when speaking a full sentence aloud. The reason is that their speech muscles have not gotten used to foreign rhythm and linking sounds. Over the past four months, after finishing each translation exercise, I have read the model passage aloud three times at a moderate pace. By engaging my ears, eyes, and voice at the same time, my speaking fluency has improved remarkably."
},
{
"num":84,
"level":"B1",
"title":"Lợi Ích Của Việc Đi Ngủ Trước Mười Một Giờ Đêm",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Các nghiên cứu về giấc ngủ khẳng định khoảng thời gian từ mười một giờ đêm đến hai giờ sáng là lúc cơ thể phục hồi sâu nhất. Nếu bạn thường xuyên thức qua mốc này, dù hôm sau có ngủ bù đến trưa thì đầu óc vẫn uể oải. Kể từ khi duy trì thói quen tắt đèn đúng mười giờ rưỡi tối, tôi không còn cần đến ba cốc cà phê đặc mỗi ngày nữa. Năng lượng tự nhiên từ giấc ngủ chất lượng luôn bền vững hơn chất kích thích.",
"hints":[
[
"phục hồi sâu",
"deep recovery"
],
[
"ngủ bù",
"sleep in to catch up"
],
[
"uể oải",
"sluggish"
],
[
"kể từ khi",
"ever since"
],
[
"cà phê đặc",
"strong coffee"
],
[
"chất kích thích",
"stimulants"
]
],
"en":"Sleep research confirms that the window between eleven at night and two in the morning is when the body undergoes its deepest recovery. If you habitually stay awake past this mark, your mind will still feel sluggish even if you sleep in until noon the next day. Ever since keeping the habit of turning off the lights at ten-thirty, I have no longer needed three cups of strong coffee daily. Natural energy from quality sleep is far more sustainable than stimulants."
},
{
"num":85,
"level":"B1",
"title":"Giữ Tinh Thần Bình Tĩnh Khi Gặp Sự Cố Bất Ngờ",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Trong công việc cũng như cuộc sống, không phải lúc nào mọi kế hoạch cũng diễn ra suôn sẻ một trăm phần trăm. Tháng trước, máy chiếu ở hội trường bất ngờ hỏng đúng năm phút trước bài báo cáo của nhóm tôi. Thay vì hoảng hốt, trưởng nhóm đã bình tĩnh gửi bản tóm tắt qua điện thoại cho khách mời và trình bày trực tiếp cực kỳ cuốn hút. Sự linh hoạt ứng biến luôn tạo nên bản lĩnh chuyên nghiệp.",
"hints":[
[
"diễn ra suôn sẻ",
"go smoothly"
],
[
"hỏng bất ngờ",
"break down unexpectedly"
],
[
"hoảng hốt",
"panic"
],
[
"bản tóm tắt",
"handout / summary"
],
[
"ứng biến linh hoạt",
"improvise flexibly"
],
[
"bản lĩnh chuyên nghiệp",
"professionalism"
]
],
"en":"In both work and daily life, plans do not always go one hundred percent smoothly. Last month, the hall projector broke down unexpectedly just five minutes before my team's presentation. Instead of panicking, our leader calmly shared the digital summary to guests' phones and delivered an engaging talk directly. Being able to improvise flexibly truly defines professionalism."
},
{
"num":86,
"level":"B1",
"title":"Bắt Đầu Một Sở Thích Thủ Công Ngoài Giờ Làm",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Sau cả ngày làm việc với các con số và màn hình kỹ thuật số, đôi tay con người rất cần những hoạt động chạm vào vật liệu thực tế. Một người bạn của tôi đã học làm đồ da thủ công, còn tôi chọn chăm sóc cây cảnh và pha cà phê thủ công mỗi sáng. Những công việc tỉ mỉ này rèn cho chúng ta sự kiên nhẫn và niềm vui giản dị khi tự tay tạo ra thành phẩm.",
"hints":[
[
"màn hình kỹ thuật số",
"digital screens"
],
[
"vật liệu thực tế",
"tangible materials"
],
[
"đồ da thủ công",
"leathercraft"
],
[
"tỉ mỉ",
"meticulous"
],
[
"sự kiên nhẫn",
"patience"
],
[
"thành phẩm",
"finished piece"
]
],
"en":"After spending all day with numbers and digital screens, our hands crave activities that touch tangible materials. One of my friends has taken up leathercraft, while I enjoy tending indoor plants and brewing pour-over coffee each morning. These meticulous hobbies cultivate patience and bring simple joy when we create a finished piece ourselves."
},
{
"num":87,
"level":"B1",
"title":"Cách Học Từ Vựng Theo Ngữ Cảnh Thay Vì Học Vẹt",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Nếu bạn chỉ học thuộc lòng một từ tiếng Anh kèm một nghĩa tiếng Việt rời rạc, bạn rất dễ dùng sai khi ghép vào câu thực tế. Chẳng hạn, nhiều từ có sắc thái trang trọng chỉ hợp văn viết chứ không dùng trong hội thoại thân mật. Kể từ khi chú ý ghi lại cả cụm từ đi kèm và một câu ngữ cảnh trọn vẹn, khả năng viết tự nhiên của tôi đã cải thiện rõ rệt.",
"hints":[
[
"học thuộc lòng rời rạc",
"memorize in isolation"
],
[
"ghép vào câu",
"put into a sentence"
],
[
"sắc thái trang trọng",
"formal register"
],
[
"hội thoại thân mật",
"casual conversation"
],
[
"cụm từ đi kèm",
"collocations"
],
[
"ngữ cảnh trọn vẹn",
"complete context"
]
],
"en":"If you only memorize a foreign word with a single isolated Vietnamese meaning, you can easily misuse it when putting it into a real sentence. For instance, certain words carry a formal register suited to essays rather than casual conversation. Ever since paying attention to collocations and saving a complete context sentence, my natural writing ability has improved noticeably."
},
{
"num":88,
"level":"B1",
"title":"Vai Trò Của Lòng Biết Ơn Trong Hạnh Phúc Hàng Ngày",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Con người rất dễ quen với những điều thuận lợi mình đang có và chỉ chú ý đến những thứ còn thiếu. Một nghiên cứu tâm lý cho thấy những người dành hai phút mỗi tối ghi lại ba điều đáng trân trọng có giấc ngủ sâu hơn và ít căng thẳng hơn. Hạnh phúc đôi khi không nằm ở những cột mốc xa xôi, mà ở bữa cơm ấm nóng và sức khỏe bình an của người thân.",
"hints":[
[
"coi là hiển nhiên",
"take for granted"
],
[
"nghiên cứu cho thấy",
"studies show that"
],
[
"đáng trân trọng",
"worth appreciating"
],
[
"cột mốc xa xôi",
"distant milestones"
],
[
"người thân",
"loved ones"
]
],
"en":"People easily take the good things they already have for granted and focus only on what is missing. Psychological studies show that people who spend two minutes each night listing three things worth appreciating enjoy deeper sleep and lower stress. Happiness often lies not in distant milestones, but in a warm meal and the well-being of our loved ones."
},
{
"num":89,
"level":"B1",
"title":"Xây Dựng Môi Trường Tự Học Ngoại Ngữ Ngay Tại Nhà",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Nhiều người cho rằng phải ra nước ngoài sinh sống mới có thể rèn được phản xạ ngoại ngữ trôi chảy. Tuy nhiên, với công nghệ hiện nay, bạn hoàn toàn có thể tự tạo môi trường tiếp xúc ngôn ngữ phong phú ngay trong phòng mình. Tôi đã chuyển ngôn ngữ điện thoại sang ngoại ngữ, xem video phụ đề song ngữ và luyện dịch một đoạn ngắn mỗi ngày. Sự chủ động thực hành quan trọng hơn vị trí địa lý rất nhiều.",
"hints":[
[
"cho rằng",
"assume that"
],
[
"ra nước ngoài",
"live abroad"
],
[
"tiếp xúc ngôn ngữ",
"language immersion"
],
[
"phụ đề song ngữ",
"bilingual subtitles"
],
[
"vị trí địa lý",
"geographical location"
]
],
"en":"Many people assume that one must live abroad in order to develop fluent foreign language reflexes. With today's tools, however, you can build a rich language immersion environment right inside your own room. I have switched my phone settings, watched videos with bilingual subtitles, and practiced translating a short passage every day. Active daily practice matters far more than geographical location."
},
{
"num":90,
"level":"B1",
"title":"Hành Trình Chín Mươi Ngày Kiên Trì Rèn Luyện Kỹ Năng Viết",
"photo":"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
"vi":"Khi mới làm bài dịch đầu tiên ở cấp A1, tôi mất gần hai mươi phút để ghép từng câu đơn giản và vẫn mắc nhiều lỗi mạo từ, giới từ. Đến hôm nay khi hoàn thành chặng chín mươi bài, tôi đã có thể diễn đạt suy nghĩ mạch lạc bằng cả câu điều kiện, mệnh đề quan hệ và từ vựng giàu sắc thái. Nếu bạn vẫn đi tiếp mỗi ngày một bài nhỏ, phiên bản tự tin của chính bạn sau ba tháng chắc chắn sẽ khiến bạn tự hào.",
"hints":[
[
"mắc lỗi",
"make mistakes"
],
[
"chặng đường",
"journey / milestone"
],
[
"diễn đạt mạch lạc",
"express thoughts coherently"
],
[
"mệnh đề quan hệ",
"relative clauses"
],
[
"giàu sắc thái",
"nuanced"
],
[
"tự hào",
"proud"
]
],
"en":"When I tackled my very first A1 translation passage, it took me nearly twenty minutes to piece together basic sentences while still making article and preposition mistakes. Today, upon completing this ninety-lesson milestone, I can express my thoughts coherently using conditionals, relative clauses, and nuanced vocabulary. If you keep advancing one short passage a day, the confident version of yourself three months from now will surely make you proud."
}
];
const NATIVE_LANG_TOPIC_OVERRIDES ={};
const LEVEL_GROUPS =[
{id:'A1',label:'Cấp A1 (Bài 1–30)',grammarSummary:'Thì hiện tại đơn, hiện tại tiếp diễn, there is / there are, can',range:[1,30] },
{id:'A2',label:'Cấp A2 (Bài 31–60)',grammarSummary:'Thì quá khứ đơn, tương lai (will / be going to), so sánh, used to',range:[31,60] },
{id:'B1',label:'Cấp B1 (Bài 61–90)',grammarSummary:'Hiện tại hoàn thành, câu điều kiện, câu tường thuật, trình bày quan điểm',range:[61,90] }
];
const STORAGE_KEY ='teleWritingStudioStateV4';
const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null) continue;
    if (k === 'className') { n.className = v; continue; }
    if (k === 'text') { n.textContent = String(v); continue; }
    if (k === 'value') { n.value = String(v); continue; }
    if (k.startsWith('on') && typeof v === 'function') {
      n.addEventListener(k.slice(2).toLowerCase(), v);
      continue;
    }
    const isStrAttr = k.startsWith('aria-') || k.startsWith('data-') || k === 'draggable' || k === 'spellcheck' || k === 'contenteditable';
    if (!isStrAttr && (Object.prototype.hasOwnProperty.call(__TELE_BOOL_PROPS, k) || typeof v === 'boolean')) {
      const bVal = Boolean(v) && v !== 'false';
      const prop = __TELE_BOOL_PROPS[k] || k;
      const attr = k.toLowerCase();
      if (prop in n) { try { n[prop] = bVal; } catch {} }
      if (bVal) n.setAttribute(attr, ''); else n.removeAttribute(attr);
      continue;
    }
    n.setAttribute(k, String(v));
  }
  const appendSafe = (parent, item) => {
    if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
    if (Array.isArray(item)) { item.forEach((sub) => appendSafe(parent, sub)); return; }
    if (typeof item === 'string' || typeof item === 'number') {
      parent.appendChild(document.createTextNode(String(item)));
    } else if (typeof Node !== 'undefined' && item instanceof Node) {
      parent.appendChild(item);
    } else if (item && typeof item === 'object' && typeof item.nodeType === 'number') {
      parent.appendChild(item);
    }
  };
  const list = Array.isArray(children) ? children : [children];
  for (const c of list) appendSafe(n, c);
  return n;
}
function splitSentences(text) {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?。！？])\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}
function isCjkLang(lang) {
  return lang === 'zh' || lang === 'ja';
}
function stripHintAnnotation(rawHint, lang = 'en') {
  const s = String(rawHint || '').replace(/\.\.\.|…|〜/g, '').trim();
  if (lang === 'de') return s.replace(/\s*\([^)]*\)/g, '').trim();
  return s.replace(/\s*\([^)]*\)/g, '').trim();
}
function tokenizeWords(s, lang = 'en') {
  const clean = String(s || '').trim();
  if (!clean) return [];
  if (isCjkLang(lang) || /[\u3040-\u30ff\u4e00-\u9fff]/.test(clean)) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      try {
        const seg = new Intl.Segmenter(lang === 'ja' ? 'ja' : 'zh', { granularity: 'word' });
        const out = [];
        for (const part of seg.segment(clean)) {
          if (part.isWordLike) out.push(part.segment.toLowerCase());
        }
        if (out.length > 0) return out;
      } catch {}
    }
    const chars = clean.replace(/[^\p{L}\p{N}]/gu, '');
    const grams = [];
    for (let i = 0; i < chars.length; i++) {
      grams.push(chars[i]);
      if (i + 1 < chars.length) grams.push(chars.slice(i, i + 2));
    }
    return grams;
  }
  return clean
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

const MULTILANG_LEVEL_GROUPS = {
  "zh": [
    {
      "id": "HSK1-2",
      "label": "HSK 1–2 · Sơ cấp",
      "grammarSummary": "Trật tự SVO, trạng ngữ thời gian/nơi chốn, 是/有, lượng từ, 不/没, 正在"
    },
    {
      "id": "HSK3",
      "label": "HSK 3 · Sơ trung cấp",
      "grammarSummary": "Trợ từ 了/过/着, bổ ngữ kết quả & xu hướng, so sánh 比, câu chữ 把"
    },
    {
      "id": "HSK4",
      "label": "HSK 4 · Trung cao cấp",
      "grammarSummary": "Liên từ 不仅…而且, 尽管…但是, 无论…都, câu bị động 被, viết email công sở"
    },
    {
      "id": "HSK5-6",
      "label": "HSK 5–6 · Cao cấp & Học thuật",
      "grammarSummary": "Thành ngữ 成语, 与其…不如, 至关重要, lập luận xã hội, công nghệ & văn hóa"
    }
  ],
  "ko": [
    {
      "id": "TOPIK1-2",
      "label": "TOPIK 1–2 · Sơ cấp",
      "grammarSummary": "Trợ từ 은/는, 이/가, 을/를, 에/에서, đuôi lịch sự -아요/어요, quá khứ & tương lai"
    },
    {
      "id": "TOPIK3",
      "label": "TOPIK 3 · Sơ trung cấp",
      "grammarSummary": "Liên kết -(으)니까, -는데, -(으)면서, định ngữ -(으)ㄴ/는, bất quy tắc"
    },
    {
      "id": "TOPIK4",
      "label": "TOPIK 4 · Trung cao cấp",
      "grammarSummary": "Bị động/sai khiến, -기 때문에, -(으)ㄴ 반면에, báo cáo công việc & biểu đồ câu 53"
    },
    {
      "id": "TOPIK5-6",
      "label": "TOPIK 5–6 · Cao cấp & Nghị luận",
      "grammarSummary": "-(으)ㅁ에도 불구하고, 더 나아가, văn viết nghị luận học thuật câu 54 TOPIK II"
    }
  ],
  "de": [
    {
      "id": "A1-A2",
      "label": "Goethe A1–A2 · Sơ cấp",
      "grammarSummary": "Trật tự động từ V2, giống der/die/das, Akkusativ/Dativ, Modalverben, Perfekt"
    },
    {
      "id": "B1",
      "label": "Goethe B1 · Trung cấp",
      "grammarSummary": "Mệnh đề phụ weil/dass/wenn/obwohl (động từ cuối câu), Relativsätze, Infinitiv mit zu"
    },
    {
      "id": "B2",
      "label": "Goethe B2 · Trung cao cấp",
      "grammarSummary": "Passiv, Konjunktiv II, liên từ đôi zwar…aber / je…desto, Verben mit Präpositionen"
    },
    {
      "id": "C1",
      "label": "Goethe C1 · Cao cấp & Học thuật",
      "grammarSummary": "Nomen-Verb-Verbindungen, Trotz/Aufgrund + Genitiv, văn phong nghị luận học thuật"
    }
  ],
  "ja": [
    {
      "id": "N5",
      "label": "JLPT N5 · Sơ cấp",
      "grammarSummary": "Trợ từ は/が/を/に/で/へ, thể lịch sự ます/ました, tính từ い/な, thể て"
    },
    {
      "id": "N4",
      "label": "JLPT N4 · Sơ trung cấp",
      "grammarSummary": "〜と思います, 〜たり〜たり, 〜たことがある, câu điều kiện と/ば/たら/なら, khả năng"
    },
    {
      "id": "N3",
      "label": "JLPT N3 · Trung cấp",
      "grammarSummary": "〜によって, 〜に関して, 〜ようにする, bị động & sai khiến, giao tiếp công sở cơ bản"
    },
    {
      "id": "N2-N1",
      "label": "JLPT N2–N1 · Cao cấp & Kính ngữ",
      "grammarSummary": "Kính ngữ doanh nghiệp (尊敬語・謙譲語), 〜にもかかわらず, 〜のみならず, nghị luận"
    }
  ]
};

const MULTILANG_WRITING_LESSONS = {
  "zh": [
    {
      "num": 1,
      "level": "HSK1-2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Buổi Sáng Đầu Tuần Ở Bắc Kinh",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Mỗi sáng thứ Hai, tôi đều thức dậy lúc sáu giờ rưỡi. Tôi uống một cốc nước ấm rồi ăn bánh bao và uống sữa đậu nành. Bảy giờ rưỡi, tôi đi tàu điện ngầm đến trường học tiếng Trung.",
      "hints": [
        [
          "thức dậy",
          "起床 (qǐchuáng)"
        ],
        [
          "nước ấm",
          "温水 (wēnshuǐ)"
        ],
        [
          "bánh bao",
          "包子 (bāozi)"
        ],
        [
          "sữa đậu nành",
          "豆浆 (dòujiāng)"
        ],
        [
          "đi tàu điện ngầm",
          "坐地铁 (zuò dìtiě)"
        ]
      ],
      "en": "每个星期一早上，我都在六点半起床。我先喝一杯温水，然后吃包子和喝豆浆。七点半，我坐地铁去学校学习汉语。"
    },
    {
      "num": 2,
      "level": "HSK1-2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Đi Siêu Thị Mua Trái Cây Cuối Tuần",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Chiều thứ Bảy, tôi cùng bạn cùng phòng đi siêu thị gần nhà. Hôm nay táo đỏ và dưa hấu rất tươi và không đắt. Chúng tôi mua hai cân táo và một hộp sữa tươi cho bữa sáng ngày mai.",
      "hints": [
        [
          "bạn cùng phòng",
          "室友 (shìyǒu)"
        ],
        [
          "gần nhà",
          "家附近 (jiā fùjìn)"
        ],
        [
          "tươi",
          "新鲜 (xīnxiān)"
        ],
        [
          "hai cân (1kg)",
          "两斤 (liǎng jīn)"
        ],
        [
          "bữa sáng",
          "早饭 (zǎofàn)"
        ]
      ],
      "en": "星期六下午，我和室友一起去家附近的超市。今天的红苹果和西瓜非常新鲜，也不贵。我们买了两斤苹果和一盒牛奶，准备明天早饭吃。"
    },
    {
      "num": 3,
      "level": "HSK1-2",
      "topic": "Du lịch & Văn hóa",
      "title": "Hỏi Đường Đến Ga Tàu Điện Ngầm",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Xin hỏi ga tàu điện ngầm gần nhất ở đâu ạ? Bạn cứ đi thẳng theo con đường này khoảng năm phút, đến ngân hàng thì rẽ trái. Nhà ga nằm ngay đối diện hiệu sách lớn.",
      "hints": [
        [
          "xin hỏi",
          "请问 (qǐngwèn)"
        ],
        [
          "gần nhất",
          "最近 (zuìjìn)"
        ],
        [
          "đi thẳng",
          "一直走 (yìzhí zǒu)"
        ],
        [
          "rẽ trái",
          "往左拐 (wǎng zuǒ guǎi)"
        ],
        [
          "đối diện",
          "对面 (duìmiàn)"
        ]
      ],
      "en": "请问最近的地铁站在哪儿？你沿着这条路一直走五分钟左右，到银行以后往左拐。地铁站就在大书店的对面。"
    },
    {
      "num": 4,
      "level": "HSK1-2",
      "topic": "Du học & Học thuật",
      "title": "Buổi Tự Học Ở Thư Viện Trường",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Thư viện trường đại học của chúng tôi rất rộng và yên tĩnh. Mỗi buổi chiều sau giờ học, tôi đều ngồi ở tầng ba ôn tập từ mới và viết chữ Hán một tiếng đồng hồ.",
      "hints": [
        [
          "thư viện",
          "图书馆 (túshūguǎn)"
        ],
        [
          "yên tĩnh",
          "安静 (ānjìng)"
        ],
        [
          "sau giờ học",
          "下课以后 (xiàkè yǐhòu)"
        ],
        [
          "ôn tập từ mới",
          "复习生词 (fùxí shēngcí)"
        ],
        [
          "viết chữ Hán",
          "写汉字 (xiě Hànzì)"
        ]
      ],
      "en": "我们大学的图书馆非常大，也很安静。每天下午下课以后，我都坐在三楼复习生词和练习写汉字一个小时。"
    },
    {
      "num": 5,
      "level": "HSK1-2",
      "topic": "Công sở & Email",
      "title": "Lời Nhắn Hẹn Giờ Họp Nhóm Ngắn Gọn",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Chào buổi sáng mọi người, chiều mai lúc hai giờ chúng ta có một cuộc họp ngắn ở phòng họp số hai. Xin mọi người mang theo máy tính xách tay và tài liệu hôm qua nhé.",
      "hints": [
        [
          "chào buổi sáng",
          "早上好 (zǎoshang hǎo)"
        ],
        [
          "chiều mai",
          "明天下午 (míngtiān xiàwǔ)"
        ],
        [
          "phòng họp",
          "会议室 (huìyìshì)"
        ],
        [
          "mang theo",
          "带 (dài)"
        ],
        [
          "máy tính xách tay",
          "笔记本电脑 (bǐjìběn diànnǎo)"
        ]
      ],
      "en": "大家早上好，明天下午两点我们在二号会议室开一个短会。请大家带上笔记本电脑和昨天的资料。"
    },
    {
      "num": 6,
      "level": "HSK3",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Thói Quen Tự Nấu Ăn Thay Vì Đặt Đồ Giao Tận Nơi",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Trước đây vì công việc bận rộn nên tối nào tôi cũng đặt đồ ăn giao tận nơi. Bây giờ tôi đã tập được thói quen tự đi chợ nấu cơm, vừa sạch sẽ vừa tốt cho sức khỏe hơn nhiều.",
      "hints": [
        [
          "đặt đồ ăn giao tận nơi",
          "点外卖 (diǎn wàimài)"
        ],
        [
          "tập thói quen",
          "养成习惯 (yǎngchéng xíguàn)"
        ],
        [
          "vừa... vừa...",
          "既……又…… (jì... yòu...)"
        ],
        [
          "sạch sẽ",
          "干净卫生 (gānjìng wèishēng)"
        ],
        [
          "tốt cho sức khỏe",
          "对健康有好处"
        ]
      ],
      "en": "以前因为工作太忙，我每天晚上都点外卖。现在我已经养成了自己买菜做饭的习惯，既干净卫生，又对身体健康更有好处。"
    },
    {
      "num": 7,
      "level": "HSK3",
      "topic": "Du lịch & Văn hóa",
      "title": "Chuyến Tàu Cao Tốc Từ Bắc Kinh Đến Thượng Hải",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Tuần trước tôi đã đặt vé tàu cao tốc trên điện thoại để đi Thượng Hải du lịch. Tàu chạy cực kỳ êm và đúng giờ, chỉ mất hơn bốn tiếng là đã tới nơi.",
      "hints": [
        [
          "đặt vé trước",
          "预订车票 (yùdìng chēpiào)"
        ],
        [
          "tàu cao tốc",
          "高铁 (gāotiě)"
        ],
        [
          "êm và ổn định",
          "平稳 (píngwěn)"
        ],
        [
          "đúng giờ",
          "准时 (zhǔnshí)"
        ],
        [
          "chỉ mất...",
          "只花了…… (zhǐ huāle...)"
        ]
      ],
      "en": "上个星期我在手机上预订了高铁票去上海旅游。高铁开得非常平稳也很准时，只花了四个多小时就顺利到达了。"
    },
    {
      "num": 8,
      "level": "HSK3",
      "topic": "Du học & Học thuật",
      "title": "Kinh Nghiệm Vượt Qua Nỗi Sợ Nói Tiếng Trung",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Lúc mới sang Trung Quốc du học, tôi rất sợ phát âm sai thanh điệu nên không dám mở lời. Nhờ thầy cô và bạn bè kiên nhẫn khích lệ, khả năng khẩu ngữ của tôi đã tiến bộ rõ rệt.",
      "hints": [
        [
          "lúc mới...",
          "刚……的时候"
        ],
        [
          "sợ nói sai",
          "害怕说错 (hàipà shuōcuò)"
        ],
        [
          "kiên nhẫn khích lệ",
          "耐心鼓励 (nàixīn gǔlì)"
        ],
        [
          "khẩu ngữ",
          "口语 (kǒuyǔ)"
        ],
        [
          "tiến bộ rõ rệt",
          "明显提高 (míngxiǎn tígāo)"
        ]
      ],
      "en": "刚来中国留学的时候，我很害怕读错声调，所以不敢开口说话。多亏老师和朋友们耐心地鼓励我，现在我的汉语口语已经有了明显的提高。"
    },
    {
      "num": 9,
      "level": "HSK3",
      "topic": "Công sở & Email",
      "title": "Sắp Xếp Lại Tài Liệu Trước Giờ Họp Khách Hàng",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Tôi đã dịch toàn bộ bảng báo giá sang tiếng Trung và gửi vào hộp thư của trưởng phòng rồi. Trước khi khách hàng đến, chúng ta hãy kiểm tra lại máy chiếu trong phòng họp thêm một lần nữa.",
      "hints": [
        [
          "câu chữ 把",
          "把……翻译成中文"
        ],
        [
          "bảng báo giá",
          "报价单 (bàojiàdān)"
        ],
        [
          "hộp thư email",
          "邮箱 (yóuxiāng)"
        ],
        [
          "máy chiếu",
          "投影仪 (tóuyǐngyí)"
        ],
        [
          "kiểm tra lại",
          "再检查一遍"
        ]
      ],
      "en": "我已经把所有的报价单都翻译成中文，并发到经理的邮箱里了。在客户到达以前，我们把会议室里的投影仪再检查一遍吧。"
    },
    {
      "num": 10,
      "level": "HSK3",
      "topic": "Công nghệ & Xã hội",
      "title": "Thanh Toán Di Động Tiện Lợi Trong Đời Sống",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Ở các thành phố lớn ngày nay, dù bạn đi xe buýt, uống trà sữa hay mua rau ở chợ đều có thể quét mã QR trên điện thoại để thanh toán ngay lập tức.",
      "hints": [
        [
          "dù... hay... đều",
          "不管是……还是……都"
        ],
        [
          "quét mã thanh toán",
          "扫码支付 (sǎomǎ zhīfù)"
        ],
        [
          "ngay lập tức",
          "立刻 / 马上"
        ],
        [
          "mang tiền mặt",
          "带现金 (dài xiànjīn)"
        ],
        [
          "thuận tiện",
          "方便 (fāngbiàn)"
        ]
      ],
      "en": "在如今的大城市里，不管你是坐公交车、买奶茶还是去菜市场买菜，都可以直接用手机扫码支付，出门不用带现金也非常方便。"
    },
    {
      "num": 11,
      "level": "HSK4",
      "topic": "Công sở & Email",
      "title": "Email Xin Dời Lịch Họp Dự Án Với Đối Tác",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Kính gửi Giám đốc Vương, do chuyến bay chiều nay bị hoãn vì thời tiết xấu nên tôi e rằng không kịp tới buổi họp lúc ba giờ. Không biết chúng ta có thể dời lịch họp sang chín giờ sáng mai được không ạ?",
      "hints": [
        [
          "do / bởi vì",
          "由于 (yóuyú)"
        ],
        [
          "chuyến bay bị hoãn",
          "航班延误 (hángbān yánwù)"
        ],
        [
          "e rằng không kịp",
          "恐怕赶不上"
        ],
        [
          "dời lịch sang",
          "推迟到 (tuīchí dào)"
        ],
        [
          "mong nhận phản hồi",
          "期待您的回复"
        ]
      ],
      "en": "尊敬的王经理，您好！由于今天下午的航班因天气原因延误，我恐怕赶不上下午三点的项目会议了。不知我们是否可以把会议推迟到明天上午九点？期待您的回复。"
    },
    {
      "num": 12,
      "level": "HSK4",
      "topic": "Du học & Học thuật",
      "title": "Lợi Ích Của Việc Đọc Song Ngữ Mỗi Ngày",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Kiên trì đọc các bài văn song ngữ mỗi ngày không những giúp chúng ta mở rộng vốn từ vựng, mà còn giúp hiểu sâu cách người bản xứ dùng từ trong ngữ cảnh thực tế.",
      "hints": [
        [
          "không những... mà còn",
          "不仅……而且……"
        ],
        [
          "mở rộng vốn từ",
          "扩大词汇量"
        ],
        [
          "ngữ cảnh thực tế",
          "真实语境 (zhēnshí yǔjìng)"
        ],
        [
          "cách dùng từ",
          "用词方式"
        ],
        [
          "mưa dầm thấm lâu",
          "不知不觉中"
        ]
      ],
      "en": "每天坚持阅读双语文章，不仅能帮助我们有效扩大词汇量，而且能让我们在真实语境中深入理解母语者的地道用词方式。"
    },
    {
      "num": 13,
      "level": "HSK4",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Giữ Cân Bằng Giữa Công Việc Và Sức Khỏe Tinh Thần",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Mặc dù áp lực công việc cuối năm khá lớn, nhưng tôi vẫn giữ thói quen chạy bộ ba mươi phút mỗi tối. Vận động điều độ giúp cơ thể giải tỏa mệt mỏi và giữ tinh thần tích cực.",
      "hints": [
        [
          "mặc dù... nhưng vẫn",
          "尽管……依然……"
        ],
        [
          "áp lực công việc",
          "工作压力"
        ],
        [
          "vận động điều độ",
          "适度锻炼 (shìdù duànliàn)"
        ],
        [
          "giải tỏa mệt mỏi",
          "缓解疲劳 (huǎnjiě píláo)"
        ],
        [
          "tâm thái tích cực",
          "积极的心态"
        ]
      ],
      "en": "尽管年底的工作压力相当大，我每天晚上依然保持慢跑三十分钟的习惯。适度的体育锻炼有助于缓解身体疲劳，并让我们保持积极乐观的心态。"
    },
    {
      "num": 14,
      "level": "HSK4",
      "topic": "Du lịch & Văn hóa",
      "title": "Nhập Gia Tùy Tục Khi Giao Lưu Văn Hóa Quốc Tế",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi đi du lịch hoặc làm việc ở nước ngoài, việc tìm hiểu trước phong tục tập quán địa phương thể hiện sự tôn trọng chân thành đối với bạn bè quốc tế và giúp tránh những hiểu lầm không đáng có.",
      "hints": [
        [
          "phong tục tập quán",
          "风俗习惯 (fēngsú xíguàn)"
        ],
        [
          "nhập gia tùy tục",
          "入乡随俗 (rùxiāng suísú)"
        ],
        [
          "thể hiện sự tôn trọng",
          "体现尊重"
        ],
        [
          "tránh hiểu lầm",
          "避免不必要的误会"
        ],
        [
          "giao lưu văn hóa",
          "跨文化交流"
        ]
      ],
      "en": "在国外旅行或工作时，提前了解当地的风俗习惯并做到入乡随俗，既体现了我们对外国朋友真诚的尊重，也能避免许多不必要的误会。"
    },
    {
      "num": 15,
      "level": "HSK4",
      "topic": "Công nghệ & Xã hội",
      "title": "Bảo Vệ Sự Tập Trung Trước Cám Dỗ Video Ngắn",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Nếu không chủ động kiểm soát thời gian sử dụng điện thoại, chúng ta rất dễ bị cuốn vào hàng chục video ngắn suốt cả buổi tối mà không hoàn thành được mục tiêu học tập đã đề ra.",
      "hints": [
        [
          "chủ động kiểm soát",
          "主动控制 (zhǔdòng kòngzhì)"
        ],
        [
          "video ngắn",
          "短视频 (duǎnshìpín)"
        ],
        [
          "bị cuốn vào",
          "沉迷于 / 吸引"
        ],
        [
          "hoàn thành mục tiêu",
          "完成既定目标"
        ],
        [
          "quản lý thời gian",
          "时间管理"
        ]
      ],
      "en": "如果我们不能主动控制使用手机的时间，晚上就很容易被各种短视频吸引，结果无法完成原本制定好的学习目标。"
    },
    {
      "num": 16,
      "level": "HSK5-6",
      "topic": "Công nghệ & Xã hội",
      "title": "Vai Trò Của Tư Duy Độc Lập Trong Kỷ Nguyên Trí Tuệ Nhân Tạo",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Cùng với sự phổ cập nhanh chóng của trí tuệ nhân tạo, việc tra cứu tài liệu và dịch thuật cơ bản đã trở nên vô cùng thuận tiện. Tuy nhiên, năng lực thẩm định thông tin và tư duy phản biện độc lập của con người vẫn đóng vai trò không thể thay thế.",
      "hints": [
        [
          "cùng với sự phổ cập",
          "随着……的迅速普及"
        ],
        [
          "trí tuệ nhân tạo",
          "人工智能 (réngōng zhìnéng)"
        ],
        [
          "tuy nhiên",
          "然而 (rán’ér)"
        ],
        [
          "tư duy độc lập",
          "独立思考能力"
        ],
        [
          "không thể thay thế",
          "不可替代 (bùkě tìdài)"
        ]
      ],
      "en": "随着人工智能技术的迅速普及，资料检索与基础翻译已经变得极为便捷。然而，人类对信息的审慎判断与独立思考能力依然发挥着不可替代的核心作用。"
    },
    {
      "num": 17,
      "level": "HSK5-6",
      "topic": "Công sở & Email",
      "title": "Đàm Phán Hợp Tác Đôi Bên Cùng Có Lợi Trong Thương Mại Quốc Tế",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Trong đàm phán thương mại lâu dài, thay vì chỉ tranh giành lợi nhuận ngắn hạn trước mắt, chi bằng hai bên cùng xây dựng cơ chế hợp tác minh bạch để đạt được sự phát triển bền vững cùng có lợi.",
      "hints": [
        [
          "thay vì... chi bằng",
          "与其……不如……"
        ],
        [
          "lợi nhuận ngắn hạn",
          "眼前的短期利益"
        ],
        [
          "cơ chế hợp tác minh bạch",
          "透明的合作机制"
        ],
        [
          "cùng có lợi (win-win)",
          "互利共赢 (hùlì gòngyíng)"
        ],
        [
          "phát triển bền vững",
          "可持续发展"
        ]
      ],
      "en": "在长期的国际商务谈判中，与其只争论眼前的短期利益，不如双方共同建立透明高效的合作机制，从而实现互利共赢的可持续发展。"
    },
    {
      "num": 18,
      "level": "HSK5-6",
      "topic": "Du học & Học thuật",
      "title": "Giá Trị Của Sự Tích Lũy Bền Bỉ Trong Nghiên Cứu Học Thuật",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Bất kỳ thành tựu học thuật sâu sắc nào cũng không thể đạt được chỉ trong một sớm một chiều. Chỉ khi giữ vững tinh thần cầu thị, tiến từng bước vững chắc mỗi ngày thì lượng tích lũy mới chuyển hóa thành bước nhảy vọt về chất.",
      "hints": [
        [
          "một sớm một chiều",
          "一朝一夕 (yìzhāo yìxī)"
        ],
        [
          "tiến từng bước tuần tự",
          "循序渐进 (xúnxù jiànjìn)"
        ],
        [
          "tinh thần thực tế",
          "脚踏实地 (jiǎotà shídì)"
        ],
        [
          "tích lũy",
          "日积月累 (rìjī yuèlěi)"
        ],
        [
          "bước nhảy vọt",
          "质的飞跃"
        ]
      ],
      "en": "任何深刻的学术成就都不可能在一朝一夕之间取得。唯有保持脚踏实地的求知精神，循序渐进、日积月累，才能最终迎来能力上质的飞跃。"
    },
    {
      "num": 19,
      "level": "HSK5-6",
      "topic": "Du lịch & Văn hóa",
      "title": "Bảo Tồn Di Sản Văn Hóa Truyền Thống Giữa Đô Thị Hiện Đại",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Làm thế nào để vừa thúc đẩy hiện đại hóa đô thị, vừa gìn giữ trọn vẹn bản sắc của các khu phố cổ lịch sử là bài toán quan trọng mà nhiều thành phố lớn đang nỗ lực giải quyết.",
      "hints": [
        [
          "hiện đại hóa đô thị",
          "城市现代化"
        ],
        [
          "gìn giữ bản sắc",
          "保留历史文化底蕴"
        ],
        [
          "di sản văn hóa",
          "文化遗产 (wénhuà yíchǎn)"
        ],
        [
          "cân bằng hài hòa",
          "兼顾与平衡"
        ],
        [
          "truyền sức sống mới",
          "注入新的活力"
        ]
      ],
      "en": "如何在推进城市现代化的同时，妥善保留历史老街独特的文化底蕴，并为传统遗产注入新的活力，是当今许多大都市正努力探索的重要课题。"
    },
    {
      "num": 20,
      "level": "HSK5-6",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Nuôi Dưỡng Sự Tĩnh Tại Nội Tâm Giữa Nhịp Sống Hối Hả",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Giữa xã hội hiện đại ngập tràn thông báo và nhịp sống gấp gáp, việc dành cho bản thân ba mươi phút tĩnh lặng mỗi tối để đọc sách và suy ngẫm chính là liều thuốc quý giá giúp khôi phục sự sáng suốt nội tâm.",
      "hints": [
        [
          "nhịp sống gấp gáp",
          "快节奏的现代社会"
        ],
        [
          "dành riêng cho mình",
          "留出独处的时间"
        ],
        [
          "lắng dịu tâm hồn",
          "沉淀内心"
        ],
        [
          "chiêm nghiệm, suy ngẫm",
          "反思与省察"
        ],
        [
          "vô cùng quan trọng",
          "至关重要"
        ]
      ],
      "en": "在信息爆炸、节奏飞快的现代社会中，每天夜晚为自己留出半小时静心阅读与反思的时间，对于缓解焦虑、恢复内心的清醒与从容至关重要。"
    }
  ],
  "ko": [
    {
      "num": 1,
      "level": "TOPIK1-2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Buổi Sáng Đi Học Và Ly Cà Phê Ấm",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Mỗi sáng tôi thức dậy lúc bảy giờ và mở cửa sổ đón gió mát. Sau khi ăn sáng cùng gia đình, tôi đi xe buýt đến trường đại học. Trước giờ vào lớp, tôi thường mua một ly cà phê ấm ở quán nhỏ trước cổng trường.",
      "hints": [
        [
          "thức dậy",
          "일어나다"
        ],
        [
          "mở cửa sổ",
          "창문을 열다"
        ],
        [
          "sau khi ăn sáng",
          "아침을 먹은 후에"
        ],
        [
          "đi xe buýt",
          "버스를 타다"
        ],
        [
          "trước cổng trường",
          "학교 정문 앞"
        ]
      ],
      "en": "저는 매일 아침 일곱 시에 일어나서 창문을 열고 시원한 바람을 쐬어요. 가족과 함께 아침을 먹은 후에 버스를 타고 대학교에 가요. 수업 시작 전에 학교 정문 앞 작은 카페에서 따뜻한 커피를 자주 사 마셔요."
    },
    {
      "num": 2,
      "level": "TOPIK1-2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Cuối Tuần Đi Chợ Và Nấu Món Hàn Quốc",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Chiều Chủ nhật, tôi đi siêu thị gần ký túc xá để mua rau tươi, đậu phụ và thịt bò. Tối nay tôi định tự nấu canh kim chi nóng hổi và mời người bạn cùng phòng ăn tối cùng nhau.",
      "hints": [
        [
          "gần ký túc xá",
          "기숙사 근처"
        ],
        [
          "rau tươi",
          "신선한 야채"
        ],
        [
          "định làm gì",
          "-(으)려고 하다"
        ],
        [
          "canh kim chi",
          "김치찌개"
        ],
        [
          "bạn cùng phòng",
          "룸메이트"
        ]
      ],
      "en": "일요일 오후에 저는 기숙사 근처 마트에 가서 신선한 야채와 두부, 소고기를 샀어요. 오늘 저녁에는 따뜻한 김치찌개를 직접 끓여서 룸메이트와 함께 저녁을 먹으려고 해요."
    },
    {
      "num": 3,
      "level": "TOPIK1-2",
      "topic": "Du lịch & Văn hóa",
      "title": "Đạp Xe Dạo Mát Bên Bờ Sông Hàn",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Hôm qua thời tiết mùa thu rất trong lành nên tôi đã đi tàu điện ngầm tới công viên sông Hàn. Tôi thuê một chiếc xe đạp chạy dọc bờ sông và chụp rất nhiều bức ảnh phong cảnh đẹp.",
      "hints": [
        [
          "trong lành, quang đãng",
          "맑고 시원하다"
        ],
        [
          "công viên sông Hàn",
          "한강 공원"
        ],
        [
          "thuê xe đạp",
          "자전거를 빌리다"
        ],
        [
          "dọc bờ sông",
          "강변을 따라"
        ],
        [
          "chụp ảnh phong cảnh",
          "풍경 사진을 찍다"
        ]
      ],
      "en": "어제는 가을 날씨가 정말 맑고 시원해서 지하철을 타고 한강 공원에 갔어요. 자전거를 빌려서 강변을 따라 달리고 아름다운 풍경 사진도 많이 찍었어요."
    },
    {
      "num": 4,
      "level": "TOPIK1-2",
      "topic": "Du học & Học thuật",
      "title": "Học Từ Vựng Tiếng Hàn Ở Thư Viện",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Thư viện trường chúng tôi có rất nhiều sách ngoại ngữ và bàn học sạch sẽ. Mỗi ngày tôi đều đọc to các câu ví dụ tiếng Hàn mười lăm phút để nhớ phát âm lâu hơn.",
      "hints": [
        [
          "sách ngoại ngữ",
          "외국어 책"
        ],
        [
          "sạch sẽ",
          "깨끗하다"
        ],
        [
          "đọc to thành tiếng",
          "소리 내어 읽다"
        ],
        [
          "câu ví dụ",
          "예문"
        ],
        [
          "nhớ lâu hơn",
          "더 오래 기억하다"
        ]
      ],
      "en": "우리 학교 도서관에는 외국어 책이 많고 책상도 아주 깨끗해요. 저는 발음을 더 오래 기억하기 위해서 매일 한국어 예문을 십오 분씩 소리 내어 읽어요."
    },
    {
      "num": 5,
      "level": "TOPIK1-2",
      "topic": "Công sở & Email",
      "title": "Tin Nhắn Xác Nhận Cuộc Hẹn Chiều Mai",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Chào chị 지민, em gửi tin nhắn để xác nhận lịch hẹn thảo luận lúc ba giờ chiều mai ạ. Em đã chuẩn bị xong bản tài liệu tóm tắt rồi, hẹn gặp chị ngày mai ở phòng họp tầng bốn nhé!",
      "hints": [
        [
          "xác nhận lịch hẹn",
          "약속 일정을 확인하다"
        ],
        [
          "chuẩn bị xong",
          "준비를 마치다"
        ],
        [
          "tài liệu tóm tắt",
          "요약 자료"
        ],
        [
          "phòng họp tầng 4",
          "4층 회의실"
        ],
        [
          "hẹn gặp ngày mai",
          "내일 뵙겠습니다"
        ]
      ],
      "en": "지민 씨, 안녕하세요? 내일 오후 세 시 회의 일정을 확인하려고 연락드렸어요. 요약 자료는 이미 준비를 마쳤습니다. 내일 4층 회의실에서 뵙겠습니다!"
    },
    {
      "num": 6,
      "level": "TOPIK3",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Thói Quen Vận Động Nhẹ Sau Giờ Làm Việc",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Vì cả ngày phải ngồi làm việc trước máy tính nên vai và lưng của tôi thường bị mỏi. Do đó mỗi tối sau khi ăn cơm xong, tôi vừa nghe nhạc nhẹ vừa đi bộ quanh công viên ba mươi phút.",
      "hints": [
        [
          "ngồi trước máy tính",
          "컴퓨터 앞에 앉아 있다"
        ],
        [
          "bị mỏi/cứng vai",
          "어깨가 뻐근하다"
        ],
        [
          "vừa... vừa...",
          "-(으)면서"
        ],
        [
          "đi bộ quanh công viên",
          "공원을 산책하다"
        ],
        [
          "cơ thể nhẹ nhõm",
          "몸이 한결 가벼워지다"
        ]
      ],
      "en": "하루 종일 컴퓨터 앞에 앉아서 일하니까 어깨와 허리가 자주 뻐근해요. 그래서 매일 저녁 식사를 마친 후에 조용한 음악을 들으면서 삼십 분 동안 공원을 산책해요."
    },
    {
      "num": 7,
      "level": "TOPIK3",
      "topic": "Du lịch & Văn hóa",
      "title": "Chuyến Du Lịch Tàu Hỏa Tới Thành Phố Biển Busan",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Kỳ nghỉ lễ vừa qua, tôi đã đi tàu cao tốc KTX tới Busan cùng những người bạn thân. Biển Haeundae lúc hoàng hôn đẹp đến mức ai trong chúng tôi cũng muốn quay lại thêm một lần nữa.",
      "hints": [
        [
          "kỳ nghỉ lễ vừa qua",
          "지난 연휴에"
        ],
        [
          "tàu cao tốc KTX",
          "KTX 기차"
        ],
        [
          "lúc hoàng hôn",
          "해 질 무렵 / 노을"
        ],
        [
          "đẹp đến mức...",
          "-을 정도로 아름답다"
        ],
        [
          "quay lại thêm lần nữa",
          "다시 한번 방문하다"
        ]
      ],
      "en": "지난 연휴에 친한 친구들과 함께 KTX 기차를 타고 부산으로 여행을 다녀왔습니다. 해 질 무렵의 해운대 바다가 감탄이 나올 정도로 아름다워서 우리 모두 꼭 다시 한번 방문하고 싶었습니다."
    },
    {
      "num": 8,
      "level": "TOPIK3",
      "topic": "Du học & Học thuật",
      "title": "Chuẩn Bị Bài Thuyết Trình Đầu Tiên Bằng Tiếng Hàn",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Tuần trước tôi phải thuyết trình trước lớp về văn hóa ẩm thực Việt Nam nên ban đầu khá hồi hộp. Nhờ luyện tập nhiều lần trước gương và nhờ tiền bối sửa phát âm, buổi thuyết trình đã diễn ra rất suôn sẻ.",
      "hints": [
        [
          "thuyết trình trước lớp",
          "수업 시간에 발표하다"
        ],
        [
          "hồi hộp, lo lắng",
          "긴장되다"
        ],
        [
          "tiền bối khóa trên",
          "선배"
        ],
        [
          "sửa phát âm",
          "발음을 교정받다"
        ],
        [
          "diễn ra suôn sẻ",
          "성공적으로 마무리되다"
        ]
      ],
      "en": "지난주에 수업 시간에서 베트남 음식 문화에 대해 발표해야 해서 처음에는 무척 긴장되었어요. 거울을 보며 여러 번 연습하고 선배에게 발음도 교정받은 덕분에 발표를 성공적으로 마칠 수 있었어요."
    },
    {
      "num": 9,
      "level": "TOPIK3",
      "topic": "Công sở & Email",
      "title": "Báo Cáo Tiến Độ Và Xin Ý Kiến Trưởng Phòng",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Thưa Trưởng phòng Kim, tôi đã tổng hợp xong kết quả khảo sát khách hàng của tháng này và đính kèm tệp trong email. Mong anh xem qua rồi cho tôi ý kiến phản hồi trước thứ Sáu tuần này ạ.",
      "hints": [
        [
          "kết quả khảo sát",
          "설문 조사 결과"
        ],
        [
          "tổng hợp xong",
          "정리를 완료하다"
        ],
        [
          "đính kèm tệp",
          "파일을 첨부하다"
        ],
        [
          "xem xét, rà soát",
          "검토해 주시다"
        ],
        [
          "cho ý kiến phản hồi",
          "피드백을 주시다"
        ]
      ],
      "en": "김 과장님, 이번 달 고객 설문 조사 결과 정리를 완료하여 이메일에 파일로 첨부해 드렸습니다. 바쁘시겠지만 금요일까지 검토해 주시고 의견을 주시면 감사하겠습니다."
    },
    {
      "num": 10,
      "level": "TOPIK3",
      "topic": "Công nghệ & Xã hội",
      "title": "Học Ngoại Ngữ Hiệu Quả Nhờ Phụ Đề Song Ngữ",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi xem các video phỏng vấn hoặc bản tin tiếng Hàn có phụ đề song ngữ, tôi luôn ghi lại những cụm từ tự nhiên mà người bản xứ hay dùng rồi đặt câu mới của riêng mình.",
      "hints": [
        [
          "phụ đề song ngữ",
          "이중 자막"
        ],
        [
          "bản tin / phỏng vấn",
          "뉴스나 인터뷰 영상"
        ],
        [
          "người bản xứ",
          "원어민"
        ],
        [
          "ghi chép lại",
          "메모해 두다"
        ],
        [
          "đặt câu của riêng mình",
          "나만의 문장을 만들다"
        ]
      ],
      "en": "이중 자막이 있는 한국어 뉴스나 인터뷰 영상을 볼 때마다 원어민들이 자주 쓰는 자연스러운 표현을 메모해 두었다가 나만의 문장으로 직접 만들어 보곤 합니다."
    },
    {
      "num": 11,
      "level": "TOPIK4",
      "topic": "Du học & Học thuật",
      "title": "Phân Tích Sự Thay Đổi Thói Quen Đọc Sách (Chuẩn TOPIK Câu 53)",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Theo kết quả khảo sát gần đây về thói quen đọc sách của người đi làm trẻ, tỷ lệ đọc sách giấy đã giảm nhẹ so với năm năm trước, trong khi tỷ lệ sử dụng sách điện tử và sách nói lại tăng gần gấp đôi.",
      "hints": [
        [
          "theo kết quả khảo sát",
          "조사 결과에 따르면"
        ],
        [
          "giảm nhẹ",
          "소폭 감소하다"
        ],
        [
          "trong khi đó / ngược lại",
          "-(으)ㄴ/는 반면에"
        ],
        [
          "sách điện tử & sách nói",
          "전자책과 오디오북"
        ],
        [
          "tăng gần gấp đôi",
          "두 배 가까이 증가하다"
        ]
      ],
      "en": "최근 젊은 직장인의 독서 실태 조사 결과에 따르면, 5년 전에 비해 종이책을 읽는 비율은 소폭 감소한 반면에 전자책과 오디오북을 이용하는 비율은 두 배 가까이 증가한 것으로 나타났다."
    },
    {
      "num": 12,
      "level": "TOPIK4",
      "topic": "Công sở & Email",
      "title": "Email Xin Phép Điều Chỉnh Kỳ Hạn Bàn Giao Tài Liệu",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Kính gửi Phụ trách Park, để bổ sung thêm số liệu thị trường mới nhất vào bản kế hoạch hợp tác, chúng tôi xin phép được điều chỉnh thời hạn gửi bản hoàn chỉnh từ thứ Tư sang sáng thứ Sáu tuần này.",
      "hints": [
        [
          "số liệu mới nhất",
          "최신 시장 데이터"
        ],
        [
          "bổ sung hoàn thiện",
          "보완하다"
        ],
        [
          "bản kế hoạch hợp tác",
          "협력 기획안"
        ],
        [
          "điều chỉnh kỳ hạn",
          "제출 기한을 조정하다"
        ],
        [
          "mong quý vị thông cảm",
          "양해해 주시면 감사하겠습니다"
        ]
      ],
      "en": "박 담당자님께, 협력 기획안에 최신 시장 데이터를 더욱 정확히 보완하기 위하여 최종 자료 제출 기한을 이번 주 수요일에서 금요일 오전으로 조정하고자 하오니 너그러이 양해해 주시면 감사하겠습니다."
    },
    {
      "num": 13,
      "level": "TOPIK4",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Hai Mặt Của Cuộc Sống Độc Thân Tại Các Đô Thị Lớn",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Sống một mình tại các thành phố lớn mang lại ưu điểm là tự do sắp xếp thời gian cá nhân, nhưng mặt khác người trẻ cũng phải tự gánh vác chi phí thuê nhà cao và dễ cảm thấy cô đơn khi ốm đau.",
      "hints": [
        [
          "hộ độc thân 1 người",
          "1인 가구 생활"
        ],
        [
          "ưu điểm là...",
          "-다는 장점이 있다"
        ],
        [
          "mặt khác",
          "반면에"
        ],
        [
          "gánh nặng chi phí nhà ở",
          "주거비 부담"
        ],
        [
          "tự quản lý sức khỏe",
          "스스로 건강을 챙기다"
        ]
      ],
      "en": "대도시에서의 1인 가구 생활은 개인의 시간을 자유롭게 활용할 수 있다는 장점이 있는 반면에, 높은 주거비 부담을 스스로 감당해야 하고 아플 때 외로움을 느끼기 쉽다는 어려움도 따른다."
    },
    {
      "num": 14,
      "level": "TOPIK4",
      "topic": "Du lịch & Văn hóa",
      "title": "Du Lịch Bền Vững Tôn Trọng Cộng Đồng Địa Phương",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Thay vì chỉ ghé qua các điểm nổi tiếng để chụp ảnh vội vã, ngày càng nhiều du khách lựa chọn hình thức du lịch chậm nhằm trải nghiệm văn hóa bản địa và bảo vệ môi trường tự nhiên.",
      "hints": [
        [
          "thay vì chỉ...",
          "-는 대신에"
        ],
        [
          "chụp ảnh vội vã",
          "사진만 바쁘게 찍다"
        ],
        [
          "du lịch chậm bền vững",
          "지속 가능한 공정 여행"
        ],
        [
          "văn hóa bản địa",
          "지역 고유의 문화"
        ],
        [
          "bảo vệ môi trường",
          "자연환경을 보호하다"
        ]
      ],
      "en": "유명한 관광지에서 사진만 바쁘게 찍고 떠나는 대신에, 지역 고유의 문화를 깊이 체험하고 자연환경을 보호하려는 지속 가능한 여행 방식을 선택하는 여행객이 점점 늘어나고 있다."
    },
    {
      "num": 15,
      "level": "TOPIK4",
      "topic": "Công nghệ & Xã hội",
      "title": "Lợi Ích Và Thách Thức Của Mô Hình Làm Việc Từ Xa",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Hình thức làm việc từ xa giúp người lao động tiết kiệm đáng kể thời gian di chuyển hàng ngày; tuy nhiên doanh nghiệp cũng cần thiết lập quy tắc giao tiếp rõ ràng để duy trì sự gắn kết giữa các bộ phận.",
      "hints": [
        [
          "làm việc từ xa",
          "재택근무"
        ],
        [
          "tiết kiệm thời gian di chuyển",
          "출퇴근 시간을 절약하다"
        ],
        [
          "tuy nhiên",
          "그러나 / 다만"
        ],
        [
          "quy tắc giao tiếp rõ ràng",
          "명확한 소통 원칙"
        ],
        [
          "sự gắn kết hợp tác",
          "부서 간 협업과 유대감"
        ]
      ],
      "en": "재택근무 제도는 직장인들이 매일 출퇴근에 쓰는 시간을 크게 절약해 준다는 점에서 효율적이다. 다만 기업은 부서 간의 원활한 협업과 유대감을 유지하기 위해 명확한 소통 원칙을 마련할 필요가 있다."
    },
    {
      "num": 16,
      "level": "TOPIK5-6",
      "topic": "Công nghệ & Xã hội",
      "title": "Năng Lực Phán Đoán Con Người Trong Kỷ Nguyên AI (TOPIK Câu 54)",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Mặc dù công nghệ trí tuệ nhân tạo đang phát triển với tốc độ vượt bậc và hỗ trợ xử lý dữ liệu nhanh chóng, nhưng năng lực thấu cảm đạo đức và phán đoán bối cảnh tinh tế của con người vẫn là giá trị cốt lõi không thể thay thế.",
      "hints": [
        [
          "mặc dù... bất chấp",
          "-(으)ㅁ에도 불구하고"
        ],
        [
          "phát triển vượt bậc",
          "비약적으로 발전하다"
        ],
        [
          "xử lý dữ liệu",
          "데이터를 처리하다"
        ],
        [
          "năng lực thấu cảm",
          "인간 고유의 공감 능력"
        ],
        [
          "không thể thay thế",
          "대체할 수 없는 핵심 가치"
        ]
      ],
      "en": "인공지능 기술이 비약적으로 발전하며 방대한 데이터를 신속하게 처리해 주고 있음에도 불구하고, 윤리적 성찰과 맥락을 읽어 내는 인간 고유의 공감 능력은 여전히 대체할 수 없는 핵심 가치이다."
    },
    {
      "num": 17,
      "level": "TOPIK5-6",
      "topic": "Du học & Học thuật",
      "title": "Vai Trò Của Giáo Dục Ngoại Ngữ Trong Việc Mở Rộng Thế Giới Quan",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Việc học sâu một ngoại ngữ không đơn thuần dừng lại ở kỹ năng chuyển đổi từ vựng, mà xa hơn nữa còn là quá trình thấu hiểu lịch sử, lối tư duy của dân tộc khác để nuôi dưỡng tầm nhìn công dân toàn cầu.",
      "hints": [
        [
          "không chỉ dừng lại ở...",
          "-에 그치지 않고"
        ],
        [
          "xa hơn nữa",
          "더 나아가"
        ],
        [
          "lối tư duy",
          "사고방식"
        ],
        [
          "thấu hiểu sâu sắc",
          "깊이 있게 이해하다"
        ],
        [
          "công dân toàn cầu",
          "세계 시민으로서의 시야"
        ]
      ],
      "en": "외국어를 깊이 있게 학습하는 일은 단순히 어휘를 번역하는 기술 습득에 그치지 않고, 더 나아가 타 문화권의 역사와 사고방식을 폭넓게 이해함으로써 성숙한 세계 시민의 시야를 기르는 과정이라 할 수 있다."
    },
    {
      "num": 18,
      "level": "TOPIK5-6",
      "topic": "Công sở & Email",
      "title": "Sự Cân Bằng Giữa Tăng Trưởng Kinh Tế Và Trách Nhiệm Xã Hội",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Trong môi trường kinh doanh hiện đại, một doanh nghiệp muốn nhận được sự tin yêu lâu dài của người tiêu dùng thì bên cạnh việc nâng cao chất lượng sản phẩm, doanh nghiệp đó bắt buộc phải thực hiện nghiêm túc trách nhiệm bảo vệ môi trường.",
      "hints": [
        [
          "sự tin yêu lâu dài",
          "장기적인 신뢰"
        ],
        [
          "bên cạnh việc / không những",
          "-을 뿐만 아니라"
        ],
        [
          "chất lượng sản phẩm",
          "제품의 품질을 높이다"
        ],
        [
          "trách nhiệm xã hội & môi trường",
          "환경 보호와 사회적 책임"
        ],
        [
          "thực thi nghiêm túc",
          "성실히 이행하다"
        ]
      ],
      "en": "오늘날 기업이 소비자로부터 장기적인 신뢰를 얻기 위해서는 제품의 품질과 경쟁력을 높여야 할 뿐만 아니라, 환경 보호를 비롯한 사회적 책임을 성실히 이행하는 자세가 필수적으로 요구된다."
    },
    {
      "num": 19,
      "level": "TOPIK5-6",
      "topic": "Du lịch & Văn hóa",
      "title": "Sức Lan Tỏa Toàn Cầu Của Văn Hóa Nhờ Giữ Vững Bản Sắc Gốc",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Sở dĩ các tác phẩm văn hóa nghệ thuật có thể chạm tới trái tim khán giả toàn thế giới vượt qua rào cản ngôn ngữ chính là nhờ chúng khắc họa chân thực những cảm xúc nhân văn phổ quát trên nền tảng bản sắc truyền thống độc đáo.",
      "hints": [
        [
          "rào cản ngôn ngữ",
          "언어의 장벽을 넘어"
        ],
        [
          "chạm tới trái tim",
          "깊은 감동을 선사하다"
        ],
        [
          "bản sắc truyền thống độc đáo",
          "고유한 전통적 정체성"
        ],
        [
          "cảm xúc phổ quát",
          "보편적인 인간의 감정"
        ],
        [
          "khắc họa chân thực",
          "진솔하게 담아내다"
        ]
      ],
      "en": "문화 예술 작품이 언어의 장벽을 넘어 전 세계 관객에게 깊은 감동을 선사할 수 있는 이유는 고유한 전통적 정체성 위에 누구나 공감할 수 있는 보편적인 인간의 감정을 진솔하게 담아냈기 때문이다."
    },
    {
      "num": 20,
      "level": "TOPIK5-6",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Giá Trị Của Sự Đắm Chìm Sâu Giữa Xã Hội Phân Tán Sự Chú Ý",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Trong thời đại mà vô số thông tin ngắn liên tục làm phân tán sự tập trung, năng lực tạm tắt các thiết bị số để đắm chìm trọn vẹn vào việc đọc sâu và suy ngẫm chính là nền tảng nuôi dưỡng sức sáng tạo bền vững.",
      "hints": [
        [
          "phân tán sự chú ý",
          "주의력을 분산시키다"
        ],
        [
          "đắm chìm sâu",
          "깊이 몰입하는 능력"
        ],
        [
          "đọc sâu và chiêm nghiệm",
          "심층적인 독서와 성찰"
        ],
        [
          "nuôi dưỡng sức sáng tạo",
          "창의성을 함양하다"
        ],
        [
          "nền tảng vững chắc",
          "든든한 밑거름이 되다"
        ]
      ],
      "en": "수많은 단편적 정보가 끊임없이 주의력을 분산시키는 시대일수록 디지털 기기를 잠시 내려놓고 심층적인 독서와 성찰에 깊이 몰입하는 습관이야말로 지속 가능한 창의성을 함양하는 든든한 밑거름이 된다."
    }
  ],
  "de": [
    {
      "num": 1,
      "level": "A1-A2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Buổi Sáng Đi Mua Bánh Mì Nướng Ở Berlin",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Mỗi sáng Chủ nhật, tôi thức dậy lúc bảy giờ rưỡi và đi bộ tới tiệm bánh mì ở góc phố. Tôi mua bốn chiếc bánh mì nhỏ giòn và pha một ấm cà phê nóng cho cả gia đình. Sau bữa sáng, chúng tôi thường đi dạo trong công viên.",
      "hints": [
        [
          "tiệm bánh mì",
          "die Bäckerei"
        ],
        [
          "ở góc phố",
          "an der Ecke"
        ],
        [
          "bánh mì nhỏ giòn",
          "knusprige Brötchen"
        ],
        [
          "sau bữa sáng",
          "nach dem Frühstück"
        ],
        [
          "đi dạo",
          "spazieren gehen"
        ]
      ],
      "en": "Jeden Sonntagmorgen stehe ich um halb acht auf und gehe zu Fuß zur Bäckerei an der Ecke. Ich kaufe vier knusprige Brötchen und koche frischen Kaffee für die ganze Familie. Nach dem Frühstück gehen wir oft im Park spazieren."
    },
    {
      "num": 2,
      "level": "A1-A2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Căn Phòng Nhỏ Ấm Cúng Trong Khu Nhà WG",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Hiện tại tôi đang sống trong một căn hộ ở ghép gần trường đại học. Phòng của tôi có một chiếc bàn gỗ rộng đặt cạnh cửa sổ lớn và một kệ sách cao. Buổi tối ở đây rất yên tĩnh nên tôi có thể học tiếng Đức rất tốt.",
      "hints": [
        [
          "căn hộ ở ghép",
          "die Wohngemeinschaft (WG)"
        ],
        [
          "gần trường đại học",
          "in der Nähe der Universität"
        ],
        [
          "cạnh cửa sổ",
          "neben dem großen Fenster"
        ],
        [
          "yên tĩnh",
          "ruhig"
        ],
        [
          "học tập tốt",
          "sich gut konzentrieren / gut lernen"
        ]
      ],
      "en": "Zurzeit wohne ich in einer freundlichen Wohngemeinschaft in der Nähe der Universität. In meinem Zimmer stehen ein breiter Holztisch neben dem großen Fenster und ein hohes Bücherregal. Abends ist es hier sehr ruhig, deshalb kann ich gut Deutsch lernen."
    },
    {
      "num": 3,
      "level": "A1-A2",
      "topic": "Du lịch & Văn hóa",
      "title": "Mua Vé Tàu Và Hỏi Đường Ở Nhà Ga Trung Tâm",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Xin lỗi, cho tôi hỏi chuyến tàu đi München khởi hành ở sân ga số mấy ạ? Tàu khởi hành lúc chín giờ mười lăm tại đường ray số bốn, và bạn không cần phải đổi tàu giữa đường.",
      "hints": [
        [
          "nhà ga trung tâm",
          "der Hauptbahnhof"
        ],
        [
          "khởi hành",
          "abfahren"
        ],
        [
          "đường ray / sân ga",
          "das Gleis"
        ],
        [
          "lúc 9 giờ 15",
          "um neun Uhr fünfzehn"
        ],
        [
          "đổi tàu",
          "umsteigen"
        ]
      ],
      "en": "Entschuldigung, auf welchem Gleis fährt der Zug nach München ab? Der Zug fährt pünktlich um neun Uhr fünfzehn auf Gleis vier ab, und Sie müssen unterwegs nicht umsteigen."
    },
    {
      "num": 4,
      "level": "A1-A2",
      "topic": "Du học & Học thuật",
      "title": "Một Ngày Học Tiếng Đức Và Ôn Từ Vựng Kèm Mạo Từ",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi học danh từ tiếng Đức, tôi luôn ghi nhớ từ mới cùng với mạo từ der, die hoặc das và dạng số nhiều. Mỗi tối tôi dành hai mươi phút nghe phát âm chuẩn và đọc to các câu ví dụ.",
      "hints": [
        [
          "danh từ",
          "das Nomen"
        ],
        [
          "cùng với mạo từ",
          "zusammen mit dem Artikel"
        ],
        [
          "dạng số nhiều",
          "die Pluralform"
        ],
        [
          "nghe phát âm",
          "die Aussprache hören"
        ],
        [
          "đọc to",
          "laut vorlesen"
        ]
      ],
      "en": "Beim Deutschlernen merke ich mir jedes neue Nomen immer zusammen mit dem Artikel und der Pluralform. Jeden Abend nehme ich mir zwanzig Minuten Zeit, um die richtige Aussprache zu hören und Beispielsätze laut vorzulesen."
    },
    {
      "num": 5,
      "level": "A1-A2",
      "topic": "Công sở & Email",
      "title": "Email Ngắn Xin Đổi Lịch Hẹn Khám Bác Sĩ",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Kính gửi phòng khám bác sĩ Weber, thứ Năm tuần này tôi có một lịch hẹn lúc mười giờ sáng, nhưng tiếc là tôi phải tham dự một kỳ thi quan trọng. Tôi có thể dời lịch hẹn sang sáng thứ Sáu được không ạ?",
      "hints": [
        [
          "có một lịch hẹn",
          "einen Termin haben"
        ],
        [
          "tham dự kỳ thi",
          "eine wichtige Prüfung haben"
        ],
        [
          "dời lịch hẹn",
          "den Termin verschieben"
        ],
        [
          "sang thứ Sáu",
          "auf Freitagvormittag"
        ],
        [
          "trân trọng kính chào",
          "Mit freundlichen Grüßen"
        ]
      ],
      "en": "Sehr geehrtes Praxisteam Dr. Weber, am Donnerstag habe ich um zehn Uhr einen Termin bei Ihnen, aber leider habe ich an diesem Tag eine wichtige Prüfung. Könnte ich den Termin bitte auf Freitagvormittag verschieben? Mit freundlichen Grüßen."
    },
    {
      "num": 6,
      "level": "B1",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Thói Quen Đạp Xe Đi Học Và Phân Loại Rác Tại Đức",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Kể từ khi chuyển đến Đức sinh sống, tôi đã quen với việc đạp xe đến trường mỗi ngày dù trời se lạnh. Ngoài ra, tất cả mọi người trong khu nhà đều phân loại giấy, thủy tinh và rác hữu cơ rất cẩn thận để bảo vệ môi trường.",
      "hints": [
        [
          "kể từ khi",
          "seitdem (+ động từ cuối câu)"
        ],
        [
          "làm quen với",
          "sich gewöhnen an (+ Akk)"
        ],
        [
          "phân loại rác",
          "den Müll sorgfältig trennen"
        ],
        [
          "để bảo vệ môi trường",
          "um die Umwelt zu schützen"
        ],
        [
          "rác hữu cơ & giấy",
          "Biomüll und Altpapier"
        ]
      ],
      "en": "Seitdem ich nach Deutschland gezogen bin, habe ich mich daran gewöhnt, jeden Tag mit dem Fahrrad zur Schule zu fahren. Außerdem trennen alle Bewohner in unserem Haus Papier, Glas und Biomüll sehr sorgfältig, um die Umwelt zu schützen."
    },
    {
      "num": 7,
      "level": "B1",
      "topic": "Du lịch & Văn hóa",
      "title": "Chuyến Dã Ngoại Cuối Tuần Tới Lâu Đài Cổ Heidelberg",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Mặc dù sáng thứ Bảy trời có sương mù nhẹ, chuyến đi bằng tàu vùng tới Heidelberg của chúng tôi vẫn vô cùng đáng nhớ. Khi đứng trên cây cầu cổ nhìn xuống dòng sông Neckar, chúng tôi đã hiểu vì sao nhiều nhà thơ yêu mến thành phố này đến vậy.",
      "hints": [
        [
          "mặc dù...",
          "obwohl (+ động từ cuối câu)"
        ],
        [
          "tàu vùng",
          "der Regionalzug"
        ],
        [
          "đáng nhớ",
          "unvergesslich"
        ],
        [
          "cây cầu cổ",
          "die Alte Brücke"
        ],
        [
          "hiểu vì sao",
          "verstehen, warum..."
        ]
      ],
      "en": "Obwohl es am Samstagmorgen leicht neblig war, war unser Ausflug mit dem Regionalzug nach Heidelberg unvergesslich. Als wir auf der Alten Brücke standen und auf den Neckar blickten, verstanden wir sofort, warum so viele Dichter diese Stadt liebten."
    },
    {
      "num": 8,
      "level": "B1",
      "topic": "Du học & Học thuật",
      "title": "Chuẩn Bị Bài Thuyết Trình Seminar Ở Trường Đại Học Đức",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Trong học kỳ đầu tiên tại Đức, tôi nhận ra rằng giảng viên đánh giá rất cao những sinh viên chủ động đặt câu hỏi và nêu rõ quan điểm cá nhân trong buổi thảo luận.",
      "hints": [
        [
          "nhận ra rằng",
          "merken / feststellen, dass..."
        ],
        [
          "đánh giá cao",
          "großen Wert legen auf (+ Akk)"
        ],
        [
          "chủ động đặt câu hỏi",
          "aktiv Fragen stellen"
        ],
        [
          "quan điểm cá nhân",
          "die eigene Meinung begründen"
        ],
        [
          "buổi thảo luận chuyên đề",
          "das Seminar"
        ]
      ],
      "en": "In meinem ersten Semester in Deutschland habe ich festgestellt, dass die Lehrenden großen Wert darauf legen, dass Studierende im Seminar aktiv Fragen stellen und ihre eigene Meinung klar begründen."
    },
    {
      "num": 9,
      "level": "B1",
      "topic": "Công sở & Email",
      "title": "Thư Ứng Tuyển Thực Tập Ngắn Gọn Và Chuyên Nghiệp",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Tôi viết thư này vì tôi rất quan tâm đến vị trí thực tập sinh tại bộ phận kỹ thuật của quý công ty. Trong quá trình học tập, tôi đã tích lũy được kinh nghiệm làm việc nhóm và sử dụng tiếng Đức giao tiếp hàng ngày.",
      "hints": [
        [
          "quan tâm đến",
          "sich interessieren für (+ Akk)"
        ],
        [
          "vị trí thực tập",
          "die Praktikumsstelle"
        ],
        [
          "tích lũy kinh nghiệm",
          "praktische Erfahrungen sammeln"
        ],
        [
          "khả năng làm việc nhóm",
          "die Teamfähigkeit"
        ],
        [
          "mong được phỏng vấn",
          "sich über eine Einladung freuen"
        ]
      ],
      "en": "Ich schreibe Ihnen, weil ich mich sehr für die ausgeschriebene Praktikumsstelle in Ihrer technischen Abteilung interessiere. Während meines Studiums konnte ich bereits wertvolle Erfahrungen in der Teamarbeit sammeln und meine Deutschkenntnisse täglich anwenden."
    },
    {
      "num": 10,
      "level": "B1",
      "topic": "Công nghệ & Xã hội",
      "title": "Sử Dụng Nền Tảng Học Trực Tuyến Một Cách Kỷ Luật",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Các khóa học trực tuyến mang lại sự linh hoạt lớn cho người đi làm, bởi vì họ có thể tự học ở bất cứ đâu. Tuy nhiên, người học cần lập kế hoạch cố định mỗi ngày để không bỏ dở giữa chừng.",
      "hints": [
        [
          "mang lại sự linh hoạt",
          "große Flexibilität bieten"
        ],
        [
          "bởi vì",
          "weil (+ động từ cuối câu)"
        ],
        [
          "lập kế hoạch cố định",
          "einen festen Lernplan erstellen"
        ],
        [
          "để không...",
          "damit man nicht aufgibt"
        ],
        [
          "kiên trì đến cùng",
          "dranbleiben"
        ]
      ],
      "en": "Online-Kurse bieten Berufstätigen große Flexibilität, weil sie ortsunabhängig im eigenen Tempo lernen können. Dennoch sollte man einen festen täglichen Lernplan erstellen, damit man die Motivation behält und nicht vorzeitig aufgibt."
    },
    {
      "num": 11,
      "level": "B2",
      "topic": "Công sở & Email",
      "title": "Trao Đổi Về Ưu Nhược Điểm Của Làm Việc Tại Nhà (Homeoffice)",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Một mặt, làm việc tại nhà giúp nhân viên tiết kiệm thời gian đi lại và tập trung sâu hơn vào các nhiệm vụ phức tạp; mặt khác, sự trao đổi trực tiếp tự nhiên giữa các đồng nghiệp có nguy cơ bị giảm sút.",
      "hints": [
        [
          "một mặt... mặt khác",
          "einerseits … andererseits"
        ],
        [
          "thời gian đi lại",
          "die tägliche Pendelzeit"
        ],
        [
          "nhiệm vụ phức tạp",
          "anspruchsvolle Aufgaben"
        ],
        [
          "trao đổi trực tiếp",
          "der persönliche Austausch"
        ],
        [
          "bị giảm sút",
          "zu kurz kommen"
        ]
      ],
      "en": "Einerseits ermöglicht das Homeoffice den Mitarbeitenden, die tägliche Pendelzeit einzusparen und sich intensiver auf anspruchsvolle Aufgaben zu konzentrieren; andererseits besteht die Gefahr, dass der persönliche Austausch im Team zu kurz kommt."
    },
    {
      "num": 12,
      "level": "B2",
      "topic": "Du học & Học thuật",
      "title": "Tại Sao Sai Lầm Là Bước Đệm Tất Yếu Khi Học Ngoại Ngữ (Goethe B2)",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Người ta càng ít sợ mắc lỗi ngữ pháp khi giao tiếp thực tế thì khả năng phản xạ tiếng Đức càng phát triển nhanh chóng. Sai lầm không nên được xem là thất bại mà là cơ hội quý giá để củng cố kiến thức.",
      "hints": [
        [
          "càng... càng...",
          "je …, desto …"
        ],
        [
          "sợ mắc lỗi",
          "Angst vor Fehlern haben"
        ],
        [
          "xem như là (bị động)",
          "als … betrachtet werden"
        ],
        [
          "cơ hội quý giá",
          "eine wertvolle Gelegenheit"
        ],
        [
          "củng cố kiến thức",
          "Kenntnisse festigen"
        ]
      ],
      "en": "Je weniger Angst man im Alltag vor grammatischen Fehlern hat, desto schneller entwickelt sich die sprachliche Ausdrucksfähigkeit. Fehler sollten daher nicht als Scheitern betrachtet werden, sondern als wertvolle Gelegenheit, das eigene Wissen nachhaltig zu festigen."
    },
    {
      "num": 13,
      "level": "B2",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Tiêu Dùng Có Ý Thức Và Giảm Rác Thải Nhựa Đô Thị",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Thay vì mua các sản phẩm giá rẻ dùng một lần, ngày càng nhiều người tiêu dùng sẵn sàng trả mức giá hợp lý cho những mặt hàng bền vững có tuổi thọ lâu dài và thân thiện với khí hậu.",
      "hints": [
        [
          "thay vì (+ zu Infinitiv)",
          "anstatt … zu kaufen"
        ],
        [
          "sản phẩm dùng một lần",
          "kurzlebige Einwegprodukte"
        ],
        [
          "sẵn sàng làm gì",
          "bereit sein, … zu (+ Inf)"
        ],
        [
          "bền vững",
          "nachhaltig und langlebig"
        ],
        [
          "đóng góp vào",
          "einen Beitrag leisten zu (+ Dat)"
        ]
      ],
      "en": "Anstatt billige Einwegprodukte zu kaufen, sind immer mehr Verbraucherinnen und Verbraucher bereit, einen angemessenen Preis für langlebige Waren zu zahlen und dadurch aktiv einen Beitrag zum Klimaschutz zu leisten."
    },
    {
      "num": 14,
      "level": "B2",
      "topic": "Du lịch & Văn hóa",
      "title": "Khuyến Khích Giao Thông Đường Sắt Thay Cho Chuyến Bay Ngắn",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Để giảm lượng khí thải carbon tại châu Âu, mạng lưới tàu cao tốc xuyên biên giới cần được đầu tư mở rộng mạnh mẽ hơn và giá vé tàu nên trở nên hấp dẫn hơn đối với hành khách.",
      "hints": [
        [
          "giảm lượng khí thải",
          "den CO2-Ausstoß verringern"
        ],
        [
          "mạng lưới đường sắt",
          "das grenzüberschreitende Bahnnetz"
        ],
        [
          "cần được mở rộng (Passiv)",
          "stärker ausgebaut werden müssen"
        ],
        [
          "trở nên hấp dẫn",
          "attraktiver gestaltet werden"
        ],
        [
          "chuyến bay chặng ngắn",
          "Kurzstreckenflüge"
        ]
      ],
      "en": "Um den CO2-Ausstoß in Europa wirksam zu verringern, muss das grenzüberschreitende Bahnnetz gezielt ausgebaut werden, sodass Zugreisen gegenüber Kurzstreckenflügen preislich und zeitlich deutlich attraktiver werden."
    },
    {
      "num": 15,
      "level": "B2",
      "topic": "Công nghệ & Xã hội",
      "title": "Bảo Vệ Dữ Liệu Cá Nhân Trong Thế Giới Kỹ Thuật Số",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Tuy các ứng dụng thông minh giúp cuộc sống thường nhật tiện lợi hơn rất nhiều, người dùng vẫn phải luôn kiểm tra kỹ những dữ liệu cá nhân nào đang được thu thập và chia sẻ cho bên thứ ba.",
      "hints": [
        [
          "tuy... nhưng...",
          "zwar …, aber …"
        ],
        [
          "bảo vệ dữ liệu",
          "der Datenschutz"
        ],
        [
          "dữ liệu cá nhân",
          "personenbezogene Daten"
        ],
        [
          "được thu thập (Passiv)",
          "gespeichert und weitergegeben werden"
        ],
        [
          "bên thứ ba",
          "Dritte"
        ]
      ],
      "en": "Zwar erleichtern digitale Anwendungen unseren Alltag erheblich, aber Nutzerinnen und Nutzer sollten stets kritisch prüfen, welche personenbezogenen Daten im Hintergrund gespeichert und an Dritte weitergegeben werden."
    },
    {
      "num": 16,
      "level": "C1",
      "topic": "Công nghệ & Xã hội",
      "title": "Trách Nhiệm Đạo Đức Và Phán Đoán Con Người Trước Thuật Toán AI",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Bất chấp hiệu năng tính toán vượt trội của các hệ thống trí tuệ nhân tạo hiện đại, việc cân nhắc các hệ quả đạo đức và xã hội vẫn là trọng trách không thể chuyển giao của con người.",
      "hints": [
        [
          "bất chấp (+ Genitiv)",
          "trotz der bemerkenswerten Leistungsfähigkeit"
        ],
        [
          "hệ thống AI",
          "Systeme der künstlichen Intelligenz"
        ],
        [
          "cân nhắc phản biện",
          "das kritische Abwägen"
        ],
        [
          "hệ quả đạo đức & xã hội",
          "ethische und gesellschaftliche Tragweite"
        ],
        [
          "không thể thiếu/thay thế",
          "unverzichtbar / unersetzlich"
        ]
      ],
      "en": "Trotz der bemerkenswerten Leistungsfähigkeit moderner Systeme der künstlichen Intelligenz bleibt das kritische Abwägen ethischer sowie gesellschaftlicher Folgen eine unverzichtbare Aufgabe menschlicher Urteilskraft."
    },
    {
      "num": 17,
      "level": "C1",
      "topic": "Du học & Học thuật",
      "title": "Tầm Quan Trọng Của Ngôn Ngữ Học Thuật Trong Nghiên Cứu Quốc Tế",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Khả năng diễn đạt chính xác và giàu sắc thái không chỉ tạo điều kiện tiếp cận trực tiếp các nguồn tài liệu gốc, mà còn đóng vai trò then chốt trong việc xây dựng lập luận khoa học thuyết phục.",
      "hints": [
        [
          "diễn đạt giàu sắc thái",
          "eine präzise und differenzierte Ausdrucksweise"
        ],
        [
          "không chỉ... mà còn",
          "nicht nur …, sondern auch"
        ],
        [
          "nguồn tài liệu gốc",
          "primäre Fachquellen erschließen"
        ],
        [
          "đóng vai trò then chốt",
          "eine Schlüsselrolle spielen"
        ],
        [
          "lập luận thuyết phục",
          "überzeugende Argumentationsketten"
        ]
      ],
      "en": "Eine präzise und differenzierte Sprachbeherrschung ermöglicht es Forschenden nicht nur, primäre Fachquellen eigenständig zu erschließen, sondern spielt auch eine Schlüsselrolle beim Aufbau überzeugender wissenschaftlicher Argumentationen."
    },
    {
      "num": 18,
      "level": "C1",
      "topic": "Công sở & Email",
      "title": "Chuyển Đổi Mô Hình Lãnh Đạo Doanh Nghiệp Trong Môi Trường Toàn Cầu",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Do sự thay đổi nhanh chóng của thị trường lao động quốc tế, các doanh nghiệp ngày càng chú trọng xây dựng văn hóa làm việc dựa trên sự minh bạch, tin cậy lẫn nhau và học tập suốt đời.",
      "hints": [
        [
          "do / bởi vì (+ Genitiv)",
          "aufgrund des raschen Wandels"
        ],
        [
          "chú trọng vào",
          "verstärkt Wert legen auf (+ Akk)"
        ],
        [
          "văn hóa doanh nghiệp",
          "eine offene Unternehmenskultur"
        ],
        [
          "sự tin cậy lẫn nhau",
          "gegenseitiges Vertrauen"
        ],
        [
          "học tập suốt đời",
          "lebenslanges Lernen fördern"
        ]
      ],
      "en": "Aufgrund des raschen Wandels auf dem globalen Arbeitsmarkt legen zukunftsorientierte Unternehmen verstärkt Wert darauf, eine Unternehmenskultur zu fördern, die auf Transparenz, gegenseitigem Vertrauen und lebenslangem Lernen beruht."
    },
    {
      "num": 19,
      "level": "C1",
      "topic": "Du lịch & Văn hóa",
      "title": "Đối Thoại Liên Văn Hóa Như Cầu Nối Giữa Truyền Thống Và Hiện Đại",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi tiếp xúc sâu với một nền văn hóa khác, chúng ta đồng thời có cơ hội nhìn nhận lại những giả định quen thuộc của chính mình từ một góc nhìn khách quan và bao dung hơn.",
      "hints": [
        [
          "tiếp xúc/nghiên cứu sâu",
          "die vertiefte Auseinandersetzung mit (+ Dat)"
        ],
        [
          "giả định quen thuộc",
          "eigene selbstverständliche Annahmen"
        ],
        [
          "nhìn nhận lại / phản tư",
          "hinterfragen und reflektieren"
        ],
        [
          "góc nhìn khách quan",
          "eine erweiterte Perspektive einnehmen"
        ],
        [
          "sự thấu hiểu lẫn nhau",
          "das interkulturelle Verständnis"
        ]
      ],
      "en": "Die vertiefte Auseinandersetzung mit einer anderen Kultur eröffnet uns zugleich die Chance, eigene vertraute Denkweisen aus einer erweiterten Perspektive zu reflektieren und echtes interkulturelles Verständnis aufzubauen."
    },
    {
      "num": 20,
      "level": "C1",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Kiến Tạo Không Gian Sống Bền Vững Và Gắn Kết Cộng Đồng Đô Thị",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Quy hoạch đô thị hướng tới tương lai đòi hỏi phải kết hợp hài hòa giữa không gian xanh sinh thái, giao thông công cộng hiệu quả và những địa điểm giao lưu văn hóa mở cho mọi thế hệ cư dân.",
      "hints": [
        [
          "quy hoạch đô thị bền vững",
          "eine zukunftsfähige Stadtplanung"
        ],
        [
          "đòi hỏi",
          "erfordern"
        ],
        [
          "kết hợp hài hòa",
          "in Einklang bringen"
        ],
        [
          "giao thông công cộng",
          "leistungsfähiger öffentlicher Nahverkehr"
        ],
        [
          "gắn kết các thế hệ",
          "den gesellschaftlichen Zusammenhalt stärken"
        ]
      ],
      "en": "Eine zukunftsfähige Stadtplanung erfordert es, ökologische Grünflächen, einen leistungsfähigen öffentlichen Nahverkehr und offene Begegnungsorte so miteinander in Einklang zu bringen, dass der gesellschaftliche Zusammenhalt aller Generationen gestärkt wird."
    }
  ],
  "ja": [
    {
      "num": 1,
      "level": "N5",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Một Buổi Sáng Thường Nhật Ở Tokyo",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Mỗi sáng tôi đều thức dậy lúc sáu giờ rưỡi. Tôi ăn bánh mì nướng, uống một tách trà nóng rồi đi bộ đến nhà ga gần căn hộ. Từ nhà ga đến trường tiếng Nhật mất khoảng hai mươi phút đi tàu điện.",
      "hints": [
        [
          "thức dậy",
          "起きます (おきます)"
        ],
        [
          "trà nóng",
          "温かいお茶 (あたたかいおちゃ)"
        ],
        [
          "đi bộ đến ga",
          "駅まで歩いて行きます"
        ],
        [
          "mất khoảng 20 phút",
          "二十分ぐらいかかります"
        ],
        [
          "tàu điện",
          "電車 (でんしゃ)"
        ]
      ],
      "en": "私は毎朝六時半に起きます。パンを食べて、温かいお茶を飲んでから、アパートの近くの駅まで歩いて行きます。駅から日本語学校まで電車で二十分ぐらいかかります。"
    },
    {
      "num": 2,
      "level": "N5",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Mua Cơm Hộp Và Đồ Uống Ở Cửa Hàng Tiện Lợi",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Buổi trưa hôm nay trời mưa nên tôi không đi xa mà ghé vào cửa hàng tiện lợi cạnh trường. Tôi đã mua một hộp cơm cá hồi, một chai trà xanh không đường và nhờ nhân viên hâm nóng hộp cơm.",
      "hints": [
        [
          "cửa hàng tiện lợi",
          "コンビニ"
        ],
        [
          "cạnh trường",
          "学校の隣 (がっこうのとなり)"
        ],
        [
          "cơm hộp",
          "お弁当 (おべんとう)"
        ],
        [
          "trà xanh",
          "緑茶 (りょくちゃ)"
        ],
        [
          "hâm nóng",
          "温めます (あたためます)"
        ]
      ],
      "en": "今日の昼は雨が降っていましたから、遠くへ行かないで学校の隣のコンビニに入りました。鮭のお弁当と冷たい緑茶を買って、店員さんにお弁当を温めてもらいました。"
    },
    {
      "num": 3,
      "level": "N5",
      "topic": "Du lịch & Văn hóa",
      "title": "Chuyến Đi Cuối Tuần Tới Biển Kamakura",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Chủ nhật tuần trước, tôi đã đi Kamakura cùng hai người bạn cùng lớp. Bầu trời rất trong xanh và gió biển mát mẻ. Chúng tôi đã thăm ngôi chùa cổ lớn và chụp rất nhiều ảnh kỷ niệm.",
      "hints": [
        [
          "Chủ nhật tuần trước",
          "先週の日曜日"
        ],
        [
          "bạn cùng lớp",
          "クラスメート / 友達"
        ],
        [
          "trong xanh",
          "とても青い"
        ],
        [
          "ngôi chùa cổ",
          "古いお寺 (ふるいおてら)"
        ],
        [
          "chụp ảnh",
          "写真を撮ります (しゃしんをとります)"
        ]
      ],
      "en": "先週の日曜日、私はクラスの友達と二人で鎌倉へ行きました。空はとても青くて、海の風が涼しかったです。私たちは大きくて古いお寺を見学して、写真をたくさん撮りました。"
    },
    {
      "num": 4,
      "level": "N5",
      "topic": "Du học & Học thuật",
      "title": "Buổi Chiều Ôn Chữ Kanji Trong Thư Viện",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Thư viện của trường đại học rất yên tĩnh và sáng sủa. Mỗi chiều thứ Tư, tôi ngồi cạnh cửa sổ viết chữ Kanji mới vào quyển vở nhỏ và nghe hội thoại tiếng Nhật khoảng một tiếng.",
      "hints": [
        [
          "yên tĩnh và sáng sủa",
          "静かで明るい (しずかであかるい)"
        ],
        [
          "cạnh cửa sổ",
          "窓のそば (まどのそば)"
        ],
        [
          "chữ Kanji mới",
          "新しい漢字"
        ],
        [
          "quyển vở nhỏ",
          "小さいノート"
        ],
        [
          "nghe hội thoại",
          "会話を聞きます"
        ]
      ],
      "en": "大学の図書館はとても静かで明るいです。毎週水曜日の午後、私は窓のそばに座って、小さいノートに新しい漢字を書いたり日本語の会話を一時間ぐらい聞いたりします。"
    },
    {
      "num": 5,
      "level": "N5",
      "topic": "Công sở & Email",
      "title": "Lời Chào Ngày Đầu Tiên Và Xác Nhận Giờ Làm Việc",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Xin chào mọi người, tôi là Nam đến từ Việt Nam. Từ hôm nay tôi bắt đầu làm việc tại bộ phận này. Sáng mai cuộc họp bắt đầu lúc chín giờ đúng nên tôi sẽ đến văn phòng sớm hơn mười lăm phút.",
      "hints": [
        [
          "đến từ Việt Nam",
          "ベトナムから来ました"
        ],
        [
          "bắt đầu làm việc",
          "働き始めます"
        ],
        [
          "9 giờ đúng",
          "九時ちょうど"
        ],
        [
          "sớm hơn 15 phút",
          "十五分早く"
        ],
        [
          "mong được giúp đỡ",
          "よろしくお願いします"
        ]
      ],
      "en": "皆さん、はじめまして。ベトナムから来ましたナムです。今日からこちらの部署で働きます。明日の朝の会議は九時ちょうどに始まりますから、十五分早くオフィスへ行きます。どうぞよろしくお願いします。"
    },
    {
      "num": 6,
      "level": "N4",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Thói Quen Tự Chuẩn Bị Cơm Hộp Bento Mỗi Sáng",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Để giữ gìn sức khỏe và tiết kiệm chi phí sinh hoạt, tôi đã quyết định dậy sớm hơn hai mươi phút mỗi sáng để tự làm cơm hộp mang đi học. Nhờ tự nấu ăn, tôi ăn được nhiều rau tươi hơn hẳn trước đây.",
      "hints": [
        [
          "để... (mục đích)",
          "〜ために"
        ],
        [
          "tiết kiệm chi phí sinh hoạt",
          "生活費を節約する"
        ],
        [
          "quyết định / tập thói quen",
          "〜ことにしました"
        ],
        [
          "tự nấu ăn",
          "自炊 (じすい)"
        ],
        [
          "nhiều hơn trước",
          "以前よりたくさん"
        ]
      ],
      "en": "健康を守り、生活費を節約するために、私は毎朝二十分早く起きて自分でお弁当を作ることにしました。自炊を始めたおかげで、以前より新鮮な野菜をたくさん食べられるようになりました。"
    },
    {
      "num": 7,
      "level": "N4",
      "topic": "Du lịch & Văn hóa",
      "title": "Kỷ Niệm Ngắm Hoa Anh Đào Sớm Ở Cố Đô Kyoto",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Mùa xuân năm ngoái, tôi đã từng đi tàu Shinkansen đến Kyoto để ngắm hoa anh đào nở rộ dọc bờ sông. Nếu bạn có dịp đến Nhật Bản vào đầu tháng Tư, nhất định hãy thử đi dạo dưới hàng cây anh đào buổi sáng sớm.",
      "hints": [
        [
          "đã từng...",
          "〜たことがあります"
        ],
        [
          "hoa anh đào nở rộ",
          "桜が満開になる"
        ],
        [
          "nếu có dịp",
          "機会があれば (きかいがあれば)"
        ],
        [
          "buổi sáng sớm",
          "早朝 (そうちょう)"
        ],
        [
          "nhất định hãy thử",
          "ぜひ〜てみてください"
        ]
      ],
      "en": "去年の春、私は新幹線で京都へ行って、川沿いに満開になった桜を見たことがあります。もし四月の初めに日本へ行く機会があれば、ぜひ早朝の静かな桜並木を歩いてみてください。"
    },
    {
      "num": 8,
      "level": "N4",
      "topic": "Du học & Học thuật",
      "title": "Bí Quyết Ghi Nhớ Từ Vựng Qua Việc Đọc To Câu Ví Dụ",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Thầy giáo tiếng Nhật của tôi khuyên rằng thay vì chỉ nhìn mặt chữ bằng mắt, nếu vừa nghe giọng bản xứ vừa đọc to thành tiếng ba lần thì não bộ sẽ nhớ cả từ vựng lẫn ngữ pháp tự nhiên hơn nhiều.",
      "hints": [
        [
          "khuyên / nói rằng",
          "〜と言っていました"
        ],
        [
          "thay vì chỉ...",
          "〜だけでなく / 〜かわりに"
        ],
        [
          "vừa... vừa...",
          "〜ながら"
        ],
        [
          "đọc to thành tiếng",
          "声に出して読む"
        ],
        [
          "nhớ tự nhiên",
          "自然に覚えられる"
        ]
      ],
      "en": "日本語の先生は、目で文字を見るだけでなく、ネイティブの音声を聞きながら三回声に出して読めば、単語も文法もずっと自然に覚えられると教えてくれました。"
    },
    {
      "num": 9,
      "level": "N4",
      "topic": "Công sở & Email",
      "title": "Thông Báo Đến Muộn Do Tàu Điện Bị Trễ Và Đã Tải Sẵn Tài Liệu",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Sáng nay do trời mưa lớn nên tuyến tàu điện tôi đang đi có thể sẽ đến ga muộn khoảng mười lăm phút. Tôi đã chuẩn bị sẵn tài liệu thuyết trình và tải lên thư mục chung từ tối hôm qua rồi.",
      "hints": [
        [
          "do mưa lớn",
          "大雨のため"
        ],
        [
          "có thể sẽ...",
          "〜かもしれません"
        ],
        [
          "đến muộn",
          "遅れる (おくれる)"
        ],
        [
          "chuẩn bị sẵn trước",
          "準備しておきました"
        ],
        [
          "thư mục chung",
          "共有フォルダ"
        ]
      ],
      "en": "今朝は大雨のため、乗っている電車が十五分ほど遅れるかもしれません。発表用の資料は昨日の夜のうちに準備しておいて、すでに共有フォルダにアップロードしてあります。"
    },
    {
      "num": 10,
      "level": "N4",
      "topic": "Công nghệ & Xã hội",
      "title": "Tiện Ích Của Từ Điển Điện Tử Và Phụ Đề Khi Tự Học",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Ngày nay chúng ta có thể dễ dàng xem các bài giảng và video tiếng Nhật trên máy tính bất cứ lúc nào. Khi gặp từ chưa biết, tôi tra cứu ngay cách dùng rồi lưu vào bộ thẻ ôn tập.",
      "hints": [
        [
          "trở nên có thể...",
          "〜ようになりました"
        ],
        [
          "bất cứ lúc nào",
          "いつでも手軽に"
        ],
        [
          "từ chưa biết",
          "知らない言葉"
        ],
        [
          "tra cứu cách dùng",
          "使い方を調べる"
        ],
        [
          "lưu vào thẻ ôn tập",
          "単語カードに保存する"
        ]
      ],
      "en": "最近はパソコンでいつでも手軽に日本語の講義や動画を見られるようになりました。知らない言葉に出会ったときは、すぐに使い方を調べて単語カードに保存するようにしています。"
    },
    {
      "num": 11,
      "level": "N3",
      "topic": "Công sở & Email",
      "title": "Tầm Quan Trọng Của Nguyên Tắc Báo Cáo – Liên Lạc – Thảo Luận (報連相)",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi làm việc theo nhóm tại các công ty Nhật Bản, ngay khi phát hiện tiến độ có nguy cơ chậm trễ, việc chia sẻ thông tin sớm với cấp trên để cùng tìm hướng xử lý quan trọng hơn nhiều so với việc tự xoay xở một mình.",
      "hints": [
        [
          "khi làm việc tại...",
          "〜で働く際に"
        ],
        [
          "nguy cơ chậm tiến độ",
          "遅れが生じる恐れ"
        ],
        [
          "tự ôm một mình",
          "一人で抱え込む"
        ],
        [
          "chia sẻ sớm",
          "早い段階で共有する"
        ],
        [
          "hướng giải quyết",
          "対応策を相談する"
        ]
      ],
      "en": "日本の企業でチームとして働く際には、進捗に遅れが生じる恐れがあると気づいた時点で、一人で抱え込むのではなく、早い段階で上司に状況を共有して対応策を相談することが極めて大切です。"
    },
    {
      "num": 12,
      "level": "N3",
      "topic": "Du học & Học thuật",
      "title": "Vượt Qua Giai Đoạn Chững Trình Độ Ở Bậc Trung Cấp N3",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Khi bước lên trình độ trung cấp, không ít người học cảm thấy lo lắng vì lượng từ Hán tự trừu tượng tăng nhanh. Tuy nhiên, nếu duy trì thói quen đọc một bài ngắn mỗi ngày thì khả năng đọc hiểu chắc chắn sẽ bứt phá.",
      "hints": [
        [
          "không ít người học",
          "少なくない学習者が"
        ],
        [
          "từ vựng trừu tượng",
          "抽象的な語彙"
        ],
        [
          "duy trì thói quen",
          "習慣を継続する"
        ],
        [
          "khả năng đọc hiểu",
          "読解力 (どっかいりょく)"
        ],
        [
          "chắc chắn sẽ...",
          "確実に伸びていく"
        ]
      ],
      "en": "中級レベルに進むと、抽象的な漢字語彙が急増するため不安を感じる学習者も少なくありません。しかし、毎日短い文章を丁寧に読む習慣を継続すれば、読解力は確実に伸びていきます。"
    },
    {
      "num": 13,
      "level": "N3",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Tìm Lại Sự Thư Thái Tinh Thần Qua Không Gian Xanh Cuối Tuần",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Càng sống trong những đô thị bận rộn, chúng ta càng cần chủ động tạo ra khoảng thời gian rời xa màn hình điện thoại để đi bộ giữa thiên nhiên và lắng nghe cảm xúc của chính mình.",
      "hints": [
        [
          "càng... càng...",
          "〜ば〜ほど"
        ],
        [
          "rời xa màn hình",
          "画面から離れる"
        ],
        [
          "chủ động tạo ra",
          "意識的に時間を作る"
        ],
        [
          "đổi gió thư giãn",
          "気分転換を図る"
        ],
        [
          "lắng nghe nội tâm",
          "自分の心と向き合う"
        ]
      ],
      "en": "忙しい都会で暮らせば暮らすほど、週末にはスマートフォンの画面から離れて自然の中を歩き、気分転換を図りながら自分の心と静かに向き合う時間を意識的に作ることが必要です。"
    },
    {
      "num": 14,
      "level": "N3",
      "topic": "Du lịch & Văn hóa",
      "title": "Ý Nghĩa Của Tinh Thần “Nhất Kỳ Nhất Hội” Trong Giao Tiếp",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Câu thành ngữ “Nhất kỳ nhất hội” trong văn hóa Nhật Bản nhắc nhở chúng ta rằng mỗi cuộc gặp gỡ trong đời đều là duy nhất, vì vậy hãy luôn trân trọng và đối đãi với người trước mặt bằng cả sự chân thành.",
      "hints": [
        [
          "nhất kỳ nhất hội",
          "一期一会 (いちごいちえ)"
        ],
        [
          "mang ý nghĩa là",
          "〜という意味が込められている"
        ],
        [
          "duy nhất một lần trong đời",
          "一生に一度きり"
        ],
        [
          "trân trọng",
          "大切にする"
        ],
        [
          "bằng cả tấm lòng",
          "心を込めて接する"
        ]
      ],
      "en": "日本文化における「一期一会」という言葉には、人生のあらゆる出会いは一生に一度きりの貴重なものであるからこそ、目の前の相手に心を込めて誠実に接しようという深い意味が込められています。"
    },
    {
      "num": 15,
      "level": "N3",
      "topic": "Công nghệ & Xã hội",
      "title": "Sự Thay Đổi Phương Pháp Học Tập Nhờ Công Nghệ Số",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Nhờ sự phổ cập của các công cụ học tập trực tuyến, người học ở bất cứ đâu cũng có thể tiếp cận nguồn tài liệu bản ngữ phong phú; tuy nhiên, kiến thức chỉ thực sự trở thành của mình khi ta tự viết và nói ra.",
      "hints": [
        [
          "nhờ vào / thông qua",
          "〜によって"
        ],
        [
          "sự phổ cập",
          "普及 (ふきゅう)"
        ],
        [
          "tiếp cận tài liệu bản ngữ",
          "生きた教材に触れる"
        ],
        [
          "trở thành của riêng mình",
          "自分の力として身につく"
        ],
        [
          "tự viết và nói ra",
          "自分の言葉で表現する"
        ]
      ],
      "en": "オンライン学習ツールの普及によって、どこにいても豊富な生きた教材に触れられるようになりました。しかし、自分の言葉で書いたり話したりする練習を重ねなければ、知識は本当の実力として身につきません。"
    },
    {
      "num": 16,
      "level": "N2-N1",
      "topic": "Công sở & Email",
      "title": "Email Kính Ngữ Doanh Nghiệp Gửi Trước Tài Liệu Họp Đối Tác",
      "photo": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
      "vi": "Kính gửi Quý đối tác, chân thành cảm ơn Quý vị đã dành thời gian phản hồi dù công việc đang vô cùng bận rộn. Liên quan đến buổi họp trực tuyến tuần sau, tôi xin phép gửi trước tài liệu tóm tắt để Quý vị xem qua.",
      "hints": [
        [
          "cảm ơn đã luôn hỗ trợ",
          "平素より大変お世話になっております"
        ],
        [
          "dù đang bận rộn (kính ngữ)",
          "ご多忙のところ"
        ],
        [
          "liên quan đến",
          "〜につきまして"
        ],
        [
          "xin phép gửi (khiêm nhường)",
          "お送りいたします"
        ],
        [
          "xem qua (tôn kính ngữ)",
          "ご査収・ご覧いただけますと幸いです"
        ]
      ],
      "en": "平素より大変お世話になっております。ご多忙のところ早速ご返信いただき、誠にありがとうございます。来週のオンライン打ち合わせにつきまして、事前に概要資料をお送りいたしますので、ご覧いただけますと幸いです。"
    },
    {
      "num": 17,
      "level": "N2-N1",
      "topic": "Công nghệ & Xã hội",
      "title": "Tư Duy Phản Biện Và Sự Thấu Cảm Trong Kỷ Nguyên AI",
      "photo": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      "vi": "Mặc dù trí tuệ nhân tạo có khả năng tổng hợp dữ liệu khổng lồ chỉ trong tích tắc, năng lực thấu hiểu cảm xúc tinh tế ẩn sau ngôn từ và đưa ra phán đoán có trách nhiệm vẫn là phẩm chất độc nhất của con người.",
      "hints": [
        [
          "mặc dù / bất chấp",
          "〜にもかかわらず"
        ],
        [
          "chỉ trong tích tắc",
          "瞬時に (しゅんじに)"
        ],
        [
          "khối lượng dữ liệu khổng lồ",
          "膨大なデータを要約する"
        ],
        [
          "thấu hiểu tâm tư đối phương",
          "言葉の奥にある心情を汲み取る"
        ],
        [
          "phán đoán có trách nhiệm",
          "責任ある判断を下す"
        ]
      ],
      "en": "人工知能が膨大なデータを瞬時に分析・要約できるにもかかわらず、言葉の奥にある相手の繊細な心情を汲み取り、倫理的かつ責任ある判断を下す力は、依然として人間ならではの固有の資質である。"
    },
    {
      "num": 18,
      "level": "N2-N1",
      "topic": "Du học & Học thuật",
      "title": "Giá Trị Của Việc Đọc Sâu Không Chỉ Mở Rộng Tri Thức Mà Còn Rèn Tư Duy",
      "photo": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      "vi": "Thói quen đọc sách chuyên sâu không chỉ làm phong phú vốn từ vựng học thuật, mà còn rèn luyện năng lực nhìn nhận một vấn đề phức tạp từ nhiều góc độ khác nhau một cách khách quan.",
      "hints": [
        [
          "không chỉ... mà còn",
          "〜のみならず〜も"
        ],
        [
          "làm giàu vốn từ",
          "語彙力を豊かにする"
        ],
        [
          "từ góc nhìn đa chiều",
          "多角的な視点から"
        ],
        [
          "xem xét bản chất",
          "物事の本質を見極める"
        ],
        [
          "không thể thiếu",
          "不可欠である"
        ]
      ],
      "en": "体系的かつ深い読書習慣は、学術的な語彙力を豊かにするのみならず、複雑な社会課題を多角的な視点から客観的に捉え、物事の本質を見極める思考力を養う上でも不可欠である。"
    },
    {
      "num": 19,
      "level": "N2-N1",
      "topic": "Du lịch & Văn hóa",
      "title": "Mỹ Học Về “Khoảng Trống” (余白) Trong Nghệ Thuật Và Đời Sống Nhật Bản",
      "photo": "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      "vi": "Trong nghệ thuật truyền thống Nhật Bản, việc chủ động chừa lại những khoảng trống tĩnh lặng thay vì lấp đầy toàn bộ bức tranh chính là bí quyết khơi gợi trí tưởng tượng và mang lại sự an nhiên cho tâm hồn.",
      "hints": [
        [
          "lấp kín mọi thứ",
          "全てを埋め尽くす"
        ],
        [
          "chủ động để lại khoảng trống",
          "あえて静かな「余白」を残す"
        ],
        [
          "khơi gợi trí tưởng tượng",
          "想像力をかき立てる"
        ],
        [
          "sự thư thái tâm hồn",
          "心のゆとりを生み出す"
        ],
        [
          "mỹ học truyền thống",
          "伝統的な美学"
        ]
      ],
      "en": "日本の伝統芸術においては、画面の全てを埋め尽くすのではなく、あえて静かな「余白」を残すことによって見る人の想像力をかき立て、深い心のゆとりを生み出す独自の美学が息づいている。"
    },
    {
      "num": 20,
      "level": "N2-N1",
      "topic": "Đời sống & Sinh hoạt",
      "title": "Sức Mạnh Của Sự Tích Lũy Nhỏ Mỗi Ngày Trên Hành Trình Dài Hạn",
      "photo": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
      "vi": "Dù mục tiêu chinh phục ngoại ngữ ở trình độ cao ban đầu trông có vẻ xa vời, nhưng chính sự tích lũy bền bỉ từng bước nhỏ mỗi ngày mà không bỏ cuộc giữa chừng tất yếu sẽ dẫn tới thành quả vững chắc.",
      "hints": [
        [
          "thoạt nhìn có vẻ phức tạp/xa vời",
          "一見遠く険しく見える"
        ],
        [
          "bỏ cuộc giữa chừng",
          "途中で投げ出す"
        ],
        [
          "sự tích lũy mỗi ngày",
          "日々の地道な積み重ね"
        ],
        [
          "tất yếu dẫn tới",
          "大きな成果へとつながる"
        ],
        [
          "chính là...",
          "〜こそが……のである"
        ]
      ],
      "en": "高度な外国語運用能力という目標は一見遠く険しく見えるかもしれないが、途中で投げ出すことなく日々の地道な努力を積み重ねていくことこそが、最終的に揺るぎない大きな成果へとつながるのである。"
    }
  ]
};

const MULTILANG_PARAPHRASE_DRILLS = {
  zh: [
    {
      id: 'zh_para_1', level: 'HSK 3 → HSK 4', technique: 'Nâng cấp câu khẩu ngữ sang liên từ 不仅……而且……',
      originalEn: '每天读中文故事很有意思，也能帮我记住很多新词。',
      meaningVi: 'Đọc truyện tiếng Trung mỗi ngày rất thú vị và cũng giúp tôi nhớ được nhiều từ mới.',
      hints: ['不仅……而且……', '充满乐趣', '有效巩固', '词汇量'],
      models: [
        '每天阅读中文故事不仅充满乐趣，而且能帮助我有效巩固词汇量。',
        '坚持阅读中文短文不但十分有趣，还能大幅扩大我的词汇量。'
      ]
    },
    {
      id: 'zh_para_2', level: 'HSK 4', technique: 'Chuyển câu chủ động sang cấu trúc chữ 把 / 被 chuẩn xác',
      originalEn: '我们在开会以前已经做完了所有的准备工作。',
      meaningVi: 'Trước khi họp, chúng tôi đã làm xong toàn bộ công việc chuẩn bị.',
      hints: ['在会议开始之前', '把所有准备工作', '顺利完成'],
      models: [
        '在会议开始之前，我们已经把所有的准备工作顺利完成了。',
        '所有的准备工作都在开会之前被我们妥善完成了。'
      ]
    },
    {
      id: 'zh_para_3', level: 'HSK 4 → HSK 5', technique: 'Nâng cấp cấu trúc nhượng bộ 虽然……但是 → 尽管……然而',
      originalEn: '虽然工作很忙，但是他每天还是坚持运动三十分钟。',
      meaningVi: 'Tuy công việc rất bận nhưng anh ấy vẫn kiên trì vận động 30 phút mỗi ngày.',
      hints: ['尽管日常工作十分繁忙', '依然坚持', '锻炼身体'],
      models: [
        '尽管日常工作十分繁忙，他每天依然坚持锻炼三十分钟。',
        '纵使工作压力较大，他仍保持着每日运动半小时的良好习惯。'
      ]
    },
    {
      id: 'zh_para_4', level: 'HSK 5', technique: 'Văn phong nghị luận trang trọng (觉得 → 认为 / 至关重要)',
      originalEn: '很多人觉得保护城市环境是非常重要的事情。',
      meaningVi: 'Nhiều người cho rằng bảo vệ môi trường đô thị là việc vô cùng quan trọng.',
      hints: ['越来越多的人认为', '改善城市生态环境', '至关重要'],
      models: [
        '越来越多的人认为，保护与改善城市生态环境至关重要。',
        '普遍观点认为，维护城市绿色环境具有不可忽视的重要意义。'
      ]
    }
  ],
  ko: [
    {
      id: 'ko_para_1', level: 'TOPIK 3 → 4', technique: 'Nâng cấp đuôi khẩu ngữ -아/어서 sang văn viết -기 때문에 / -(으)므로',
      originalEn: '비대면 수업은 시간을 아낄 수 있어서 직장인들에게 인기가 많아요.',
      meaningVi: 'Lớp học trực tuyến giúp tiết kiệm thời gian nên rất được người đi làm ưa chuộng.',
      hints: ['온라인 강의는', '이동 시간을 절약할 수 있기 때문에', '큰 호응을 얻고 있다'],
      models: [
        '온라인 강의는 이동 시간을 절약할 수 있기 때문에 직장인들에게 큰 호응을 얻고 있다.',
        '비대면 교육은 시간 활용이 효율적이므로 바쁜 직장인 사이에서 선호도가 높다.'
      ]
    },
    {
      id: 'ko_para_2', level: 'TOPIK 4', technique: 'Chuyển sang cấu trúc đối lập học thuật -(으)ㄴ/는 반면에',
      originalEn: '도시 생활은 교통이 편리하지만 생활비가 비싸요.',
      meaningVi: 'Sống ở thành phố giao thông thuận tiện nhưng chi phí sinh hoạt đắt đỏ.',
      hints: ['대도시 생활은', '대중교통이 편리한 반면에', '주거 및 생활비 부담이 크다'],
      models: [
        '대도시 생활은 대중교통이 편리한 반면에 주거 및 생활비 부담이 크다.',
        '도시 거주는 교통 인프라가 잘 갖추어진 반면 높은 물가를 감수해야 한다.'
      ]
    },
    {
      id: 'ko_para_3', level: 'TOPIK 4 → 5', technique: 'Danh từ hóa & văn phong nghị luận TOPIK 54',
      originalEn: '외국어를 잘하려면 매일 조금씩 소리 내어 읽어야 해요.',
      meaningVi: 'Muốn giỏi ngoại ngữ thì mỗi ngày phải đọc to từng chút một.',
      hints: ['외국어 구사 능력을 향상시키기 위해서는', '꾸준히 낭독하는 습관이', '필수적이다'],
      models: [
        '외국어 구사 능력을 향상시키기 위해서는 매일 꾸준히 소리 내어 읽는 습관이 필수적이다.',
        '유창한 외국어 실력을 갖추려면 일상적인 낭독 연습이 뒷받침되어야 한다.'
      ]
    },
    {
      id: 'ko_para_4', level: 'TOPIK 5', technique: 'Cấu trúc nhượng bộ trang trọng -지만 → -(으)ㅁ에도 불구하고',
      originalEn: '인공지능 기술이 빠르게 발전하지만 인간의 공감을 대신할 수는 없어요.',
      meaningVi: 'Dù công nghệ AI phát triển nhanh nhưng không thể thay thế sự thấu cảm của con người.',
      hints: ['인공지능 기술이 급속도로 발전함에도 불구하고', '인간 고유의 공감 능력은', '대체할 수 없다'],
      models: [
        '인공지능 기술이 급속도로 발전함에도 불구하고 인간 고유의 공감 능력은 대체할 수 없다.',
        '첨단 기술이 눈부시게 진보하더라도 진심 어린 인간의 공감은 여전히 대체 불가능하다.'
      ]
    }
  ],
  de: [
    {
      id: 'de_para_1', level: 'B1 → B2', technique: 'Chuyển mệnh đề weil sang giới từ + Danh từ (aufgrund / wegen + Genitiv)',
      originalEn: 'Wir sind zu Hause geblieben, weil das Wetter gestern extrem stürmisch war.',
      meaningVi: 'Chúng tôi đã ở nhà vì thời tiết hôm qua có bão rất lớn.',
      hints: ['Aufgrund des heftigen Sturms', 'blieben wir', 'den ganzen Tag zu Hause'],
      models: [
        'Aufgrund des heftigen Sturms blieben wir gestern zu Hause.',
        'Wegen der extrem stürmischen Wetterlage haben wir das Haus gestern nicht verlassen.'
      ]
    },
    {
      id: 'de_para_2', level: 'B2', technique: 'Chuyển Chủ động sang Bị động (Aktiv → Passiv mit Modalverb)',
      originalEn: 'Die Stadtverwaltung sollte den öffentlichen Nahverkehr stärker fördern.',
      meaningVi: 'Chính quyền thành phố nên thúc đẩy giao thông công cộng mạnh mẽ hơn.',
      hints: ['Der öffentliche Nahverkehr', 'sollte stärker gefördert werden', 'ausgebaut werden'],
      models: [
        'Der öffentliche Nahverkehr sollte von der Stadtverwaltung stärker gefördert werden.',
        'Öffentliche Verkehrsmittel sollten deutlich gezielter ausgebaut werden.'
      ]
    },
    {
      id: 'de_para_3', level: 'B2 → C1', technique: 'Cụm Động-Danh học thuật (Nomen-Verb-Verbindungen)',
      originalEn: 'Viele junge Menschen entscheiden sich heute später für ein eigenes Haus.',
      meaningVi: 'Nhiều người trẻ ngày nay quyết định mua nhà riêng muộn hơn.',
      hints: ['die Entscheidung treffen', 'den Erwerb eines Eigenheims', 'verschieben'],
      models: [
        'Zahlreiche junge Berufstätige treffen heute erst später die Entscheidung für ein eigenes Haus.',
        'Immer mehr junge Menschen schieben den Erwerb einer eigenen Immobilie auf.'
      ]
    },
    {
      id: 'de_para_4', level: 'C1', technique: 'Cấu trúc nhượng bộ trang trọng (Obwohl → Trotz + Genitiv)',
      originalEn: 'Obwohl künstliche Intelligenz sehr leistungsfähig ist, ersetzt sie kein menschliches Mitgefühl.',
      meaningVi: 'Mặc dù AI rất mạnh mẽ, nó không thay thế được lòng thấu cảm của con người.',
      hints: ['Trotz ihrer hohen Leistungsfähigkeit', 'kann künstliche Intelligenz', 'Empathie nicht ersetzen'],
      models: [
        'Trotz ihrer bemerkenswerten Leistungsfähigkeit kann künstliche Intelligenz menschliche Empathie nicht ersetzen.',
        'Ungeachtet des raschen Fortschritts der KI bleibt echtes Mitgefühl unersetzlich.'
      ]
    }
  ],
  ja: [
    {
      id: 'ja_para_1', level: 'N4 → N3', technique: 'Nâng cấp câu nguyên nhân 〜から sang văn viết 〜ため / 〜によって',
      originalEn: '電車が遅れたから、朝の会議に十分遅れてしまいました。',
      meaningVi: 'Vì tàu điện bị trễ nên tôi đã đến muộn cuộc họp buổi sáng 10 phút.',
      hints: ['電車の遅延により', '朝の会議に', '遅参いたしました / 遅れました'],
      models: [
        '電車が遅延したため、午前の会議に十分ほど遅れてしまいました。',
        '電車の遅れにより、朝の打ち合わせへの到着が遅れました。'
      ]
    },
    {
      id: 'ja_para_2', level: 'N3 → N2', technique: 'Chuyển hội thoại lịch sự sang Kính ngữ công sở (ビジネス敬語)',
      originalEn: '送ってくれた資料を見ました。とてもわかりやすかったです。',
      meaningVi: 'Tôi đã xem tài liệu anh/chị gửi. Tài liệu rất dễ hiểu.',
      hints: ['お送りいただいた資料を', '拝見いたしました', '大変分かりやすく'],
      models: [
        'お送りいただいた資料を拝見いたしました。大変分かりやすくまとめられておりました。',
        'ご送付くださった資料を拝読いたしました。非常に明快な内容でございました。'
      ]
    },
    {
      id: 'ja_para_3', level: 'N3 → N2', technique: 'Cấu trúc nhượng bộ trang trọng 〜けれども → 〜にもかかわらず',
      originalEn: '昨日は雨が強く降っていたけれども、多くの人がイベントに来ました。',
      meaningVi: 'Mặc dù hôm qua mưa to nhưng rất nhiều người vẫn đến sự kiện.',
      hints: ['激しい雨が降っていたにもかかわらず', '大勢の参加者が', '会場に集まった'],
      models: [
        '昨日は激しい雨が降っていたにもかかわらず、多くの参加者がイベントに集まりました。',
        '悪天候であったにもかかわらず、会場には大勢の方々が足を運びました。'
      ]
    },
    {
      id: 'ja_para_4', level: 'N2', technique: 'Cấu trúc nhấn mạnh nghị luận 〜だけでなく〜も → 〜のみならず〜も',
      originalEn: '読書は語彙を増やすだけでなく、考える力も育ててくれます。',
      meaningVi: 'Đọc sách không chỉ làm giàu vốn từ mà còn nuôi dưỡng năng lực tư duy.',
      hints: ['習慣的な読書は', '語彙力を豊かにするのみならず', '思考力をも養う'],
      models: [
        '習慣的な読書は語彙力を豊かにするのみならず、深い思考力をも養ってくれる。',
        '本を読むことは知識を広げるだけでなく、論理的に考える力を鍛える上でも不可欠である。'
      ]
    }
  ]
};

const MULTILANG_UPGRADE_LEXICON = {
  zh: [
    { match: /很重要|非常重要/, plain: '很重要', upgrade: '至关重要 / 不可或缺', level: 'HSK 5', vi: 'vô cùng then chốt, không thể thiếu' },
    { match: /我觉得|我想/, plain: '我觉得', upgrade: '在我看来 / 我认为', level: 'HSK 4–5', vi: 'theo quan điểm của tôi' },
    { match: /很好/, plain: '很好', upgrade: '大有裨益 / 十分出色', level: 'HSK 5', vi: 'vô cùng bổ ích / xuất sắc' },
    { match: /很多/, plain: '很多', upgrade: '大量 / 众多', level: 'HSK 4', vi: 'số lượng lớn / đông đảo' },
    { match: /所以/, plain: '所以', upgrade: '因此 / 由此可见', level: 'HSK 4–5', vi: 'do đó / từ đó thấy rằng' }
  ],
  ko: [
    { match: /중요해요|중요합니다|아주 중요/, plain: '아주 중요해요', upgrade: '매우 핵심적입니다 / 필수적입니다', level: 'TOPIK 5', vi: 'cốt lõi, thiết yếu' },
    { match: /생각해요|생각합니다/, plain: '생각해요', upgrade: '여겨집니다 / 판단됩니다', level: 'TOPIK 5', vi: 'được nhìn nhận / đánh giá là' },
    { match: /많아요|많습니다/, plain: '많아요', upgrade: '다양합니다 / 상당합니다', level: 'TOPIK 4', vi: 'đa dạng / đáng kể' },
    { match: /좋아요|좋습니다/, plain: '좋아요', upgrade: '유익합니다 / 효과적입니다', level: 'TOPIK 4', vi: 'hữu ích / hiệu quả' },
    { match: /그래서/, plain: '그래서', upgrade: '따라서 / 이로 인해', level: 'TOPIK 4–5', vi: 'do đó / hệ quả là' }
  ],
  de: [
    { match: /\bsehr wichtig\b|\bwichtig\b/i, plain: 'sehr wichtig', upgrade: 'von entscheidender Bedeutung / unerlässlich', level: 'B2–C1', vi: 'mang ý nghĩa quyết định / thiết yếu' },
    { match: /\bich denke\b|\bich glaube\b/i, plain: 'ich denke', upgrade: 'Meines Erachtens / Ich vertrete die Ansicht', level: 'B2–C1', vi: 'theo nhận định của tôi' },
    { match: /\bviele leute\b|\bviele menschen\b/i, plain: 'viele Leute', upgrade: 'eine wachsende Anzahl von Menschen', level: 'B2', vi: 'ngày càng nhiều người' },
    { match: /\bsehr gut\b|\bgut\b/i, plain: 'sehr gut', upgrade: 'äußerst vorteilhaft / wirkungsvoll', level: 'B2', vi: 'vô cùng có lợi / hiệu quả' },
    { match: /\bhelfen\b/i, plain: 'helfen', upgrade: 'unterstützen / maßgeblich dazu beitragen', level: 'B2–C1', vi: 'hỗ trợ / góp phần quan trọng' }
  ],
  ja: [
    { match: /とても大切|大事/, plain: 'とても大切', upgrade: '極めて重要 / 不可欠', level: 'JLPT N2', vi: 'cực kỳ quan trọng / không thể thiếu' },
    { match: /思います/, plain: '〜と思います', upgrade: '〜と考えられます / 〜と言えるでしょう', level: 'N3–N2', vi: 'có thể nhìn nhận / khẳng định rằng' },
    { match: /たくさん/, plain: 'たくさん', upgrade: '数多く / 多様な', level: 'JLPT N3', vi: 'vô số / đa dạng' },
    { match: /いいです|良いです/, plain: 'いいです', upgrade: '有益です / 効果的です', level: 'N3–N2', vi: 'bổ ích / giàu hiệu quả' },
    { match: /だから/, plain: 'だから', upgrade: 'したがって / そのため', level: 'N3–N2', vi: 'do đó / chính vì vậy' }
  ]
};

function getLevelGroupsForLang(lang = 'en') {
  if (lang === 'en' || !MULTILANG_LEVEL_GROUPS[lang]) return LEVEL_GROUPS;
  return MULTILANG_LEVEL_GROUPS[lang];
}
function getBaseLessonsForLang(lang = 'en') {
  if (lang === 'en' || !MULTILANG_WRITING_LESSONS[lang]) return WRITING_LESSONS;
  return MULTILANG_WRITING_LESSONS[lang];
}
function getParaphraseDrillsForLang(lang = 'en') {
  if (lang === 'en' || !MULTILANG_PARAPHRASE_DRILLS[lang]) return PARAPHRASE_DRILLS;
  return MULTILANG_PARAPHRASE_DRILLS[lang];
}
function getWritingRubricMetaForLang(lang = 'en') {
  const map = {
    en: { title: 'BẢNG CHẤM 4 TIÊU CHÍ CHUẨN IELTS WRITING', btnLabel: 'Chấm 4 tiêu chí IELTS', upgradeTitle: '✨ Gợi ý Nâng cấp Từ vựng lên B2 / C1:', bandFmt: (b, s) => `Band ${b}` },
    zh: { title: 'BẢNG CHẤM 4 TIÊU CHÍ LUYỆN VIẾT HSK', btnLabel: 'Chấm 4 tiêu chí HSK', upgradeTitle: '✨ Gợi ý Nâng cấp Từ vựng lên HSK 4–5:', bandFmt: (b, s) => `HSK ${s}/100` },
    ko: { title: 'BẢNG CHẤM 4 TIÊU CHÍ VIẾT TOPIK II', btnLabel: 'Chấm 4 tiêu chí TOPIK', upgradeTitle: '✨ Gợi ý Nâng cấp Biểu hiện TOPIK 4–6:', bandFmt: (b, s) => `TOPIK ${s}/100` },
    de: { title: 'BẢNG CHẤM 4 TIÊU CHÍ GOETHE SCHREIBEN', btnLabel: 'Chấm 4 tiêu chí Goethe', upgradeTitle: '✨ Gợi ý Nâng cấp Diễn đạt B2 / C1:', bandFmt: (b, s) => `Goethe ${s}/100` },
    ja: { title: 'BẢNG CHẤM 4 TIÊU CHÍ LUYỆN VIẾT JLPT', btnLabel: 'Chấm 4 tiêu chí JLPT', upgradeTitle: '✨ Gợi ý Nâng cấp Từ vựng & Kính ngữ N3–N2:', bandFmt: (b, s) => `JLPT ${s}/100` }
  };
  return map[lang] || map.en;
}
const PARAPHRASE_DRILLS =[
{
id:'para_1',
level:'B1',
technique:'Thay từ đồng nghĩa & Collocation (Synonym Swap)',
originalEn:'Many people think that working from home is very good for employees.',
meaningVi:'Nhiều người cho rằng làm việc tại nhà rất có lợi cho người lao động.',
hints:['a growing number of individuals','contend / believe','remote work','highly beneficial'],
models:[
'A growing number of individuals believe that remote work proves highly beneficial for staff members.',
'It is widely argued that telecommuting offers substantial advantages to employees.'
]
},
{
id:'para_2',
level:'B1',
technique:'Chuyển đổi Chủ động ↔ Bị động (Active → Passive)',
originalEn:'The government should invest more money in public transportation to reduce traffic jams.',
meaningVi:'Chính phủ nên đầu tư thêm ngân sách vào giao thông công cộng để giảm ùn tắc.',
hints:['More financial resources','should be allocated to','public transit','alleviate traffic congestion'],
models:[
'More financial resources should be allocated to public transit in order to alleviate traffic congestion.',
'Greater investment ought to be directed toward public transport systems to curb urban congestion.'
]
},
{
id:'para_3',
level:'B2',
technique:'Danh từ hóa câu văn (Nominalization — Chuẩn IELTS 7.0+)',
originalEn:'Technology has developed rapidly, and this has changed how people communicate every day.',
meaningVi:'Công nghệ phát triển nhanh chóng và điều này đã thay đổi cách con người giao tiếp hàng ngày.',
hints:['The rapid advancement of technology','has transformed','daily human interaction'],
models:[
'The rapid advancement of technology has fundamentally transformed daily human communication.',
'Rapid technological breakthroughs have reshaped the way individuals interact on a daily basis.'
]
},
{
id:'para_4',
level:'B2',
technique:'Cấu trúc Nhượng bộ (Although → Despite + Cụm danh từ)',
originalEn:'Although artificial intelligence is very powerful, it cannot replace human empathy.',
meaningVi:'Mặc dù trí tuệ nhân tạo rất mạnh mẽ, nó không thể thay thế sự thấu cảm của con người.',
hints:['Despite its remarkable capabilities','artificial intelligence','serve as a substitute for','genuine empathy'],
models:[
'Despite its remarkable capabilities, artificial intelligence cannot serve as a substitute for genuine human empathy.',
'Notwithstanding the immense power of AI, human empathy remains irreplaceable.'
]
},
{
id:'para_5',
level:'B2',
technique:'Đổi chủ ngữ giả & Cụm nguyên mẫu (It is + Adj + to V ↔ V-ing)',
originalEn:'Learning a foreign language requires daily practice and strong patience.',
meaningVi:'Việc học ngoại ngữ đòi hỏi sự luyện tập hàng ngày và lòng kiên nhẫn bền bỉ.',
hints:['Mastering a second language','demands consistent practice','perseverance'],
models:[
'It takes consistent daily practice and unwavering perseverance to master a second language.',
'Acquiring fluency in a foreign tongue demands deliberate daily effort and resilience.'
]
},
{
id:'para_6',
level:'C1',
technique:'Đảo ngữ nhấn mạnh (Inversion: Not only... but also)',
originalEn:'Regular reading improves your vocabulary and also sharpens your critical thinking.',
meaningVi:'Đọc sách thường xuyên không chỉ mở rộng vốn từ mà còn mài sắc tư duy phản biện.',
hints:['Not only does habitual reading...','enrich lexical resource','foster analytical thinking'],
models:[
'Not only does habitual reading enrich your lexical repertoire, but it also fosters sharp analytical thinking.',
'Habitual reading both expands one’s vocabulary and cultivates critical reasoning skills.'
]
},
{
id:'para_7',
level:'C1',
technique:'Mệnh đề Phân từ rút gọn (Participle Clause)',
originalEn:'Because young professionals face rising living costs, they often delay buying a house.',
meaningVi:'Vì đối mặt với chi phí sinh hoạt tăng cao, người trẻ đi làm thường trì hoãn việc mua nhà.',
hints:['Confronted with escalating living expenses','young professionals','postpone homeownership'],
models:[
'Confronted with escalating living expenses, many young professionals tend to postpone homeownership.',
'Faced with soaring urban costs, younger workers frequently put off purchasing property.'
]
},
{
id:'para_8',
level:'A2',
technique:'Đổi cấu trúc So sánh & Nguyên nhân (Because ↔ Due to)',
originalEn:'We stayed indoors all afternoon because the weather was extremely stormy.',
meaningVi:'Chúng tôi ở trong nhà suốt buổi chiều vì thời tiết có bão lớn.',
hints:['Due to the severe storm','remained indoors','throughout the afternoon'],
models:[
'Due to the severe stormy weather, we remained indoors throughout the afternoon.',
'Severe weather conditions forced us to stay inside for the entire afternoon.'
]
}
];
const B2_C1_UPGRADE_LEXICON =[
{match:/\bvery important\b/i,plain:'very important',upgrade:'crucial / indispensable',level:'B2–C1',vi:'cực kỳ quan trọng, không thể thiếu' },
{match:/\bimportant\b/i,plain:'important',upgrade:'pivotal / significant',level:'B2',vi:'then chốt, đáng kể' },
{match:/\bvery good\b/i,plain:'very good',upgrade:'highly beneficial / rewarding',level:'B2',vi:'vô cùng bổ ích, đáng giá' },
{match:/\bgood\b/i,plain:'good',upgrade:'favorable / constructive',level:'B2',vi:'tích cực, mang tính xây dựng' },
{match:/\bvery bad\b/i,plain:'very bad',upgrade:'detrimental / adverse',level:'C1',vi:'gây hại, bất lợi nghiêm trọng' },
{match:/\bbig problem\b/i,plain:'big problem',upgrade:'pressing challenge',level:'B2',vi:'thách thức cấp bách' },
{match:/\bmany people\b/i,plain:'many people',upgrade:'a growing number of individuals',level:'B2',vi:'ngày càng nhiều người' },
{match:/\bi think\b/i,plain:'I think',upgrade:'From my perspective / I contend that',level:'B2–C1',vi:'theo góc nhìn của tôi' },
{match:/\bhelp\b/i,plain:'help',upgrade:'facilitate / empower',level:'B2–C1',vi:'tạo điều kiện, tiếp sức' },
{match:/\bget better\b|\bmake better\b/i,plain:'make/get better',upgrade:'enhance / optimize',level:'B2',vi:'nâng cao, tối ưu hóa' },
{match:/\buse\b/i,plain:'use',upgrade:'adopt / harness',level:'B2–C1',vi:'áp dụng, khai thác hiệu quả' },
{match:/\bneed\b/i,plain:'need',upgrade:'require / necessitate',level:'B2–C1',vi:'đòi hỏi, cần thiết phải có' },
{match:/\ba lot of\b|\blots of\b/i,plain:'a lot of',upgrade:'a substantial amount of / numerous',level:'B2',vi:'một lượng đáng kể / vô số' },
{match:/\bmore and more\b/i,plain:'more and more',upgrade:'increasingly',level:'B2',vi:'ngày càng tăng' },
{match:/\bnowadays\b/i,plain:'nowadays',upgrade:'in the contemporary era',level:'C1',vi:'trong kỷ nguyên hiện đại' }
];
function extractLexicalUpgrades(userText, fallbackHints = [], lang = 'en') {
  const lexicon = lang === 'en' ? B2_C1_UPGRADE_LEXICON : (MULTILANG_UPGRADE_LEXICON[lang] || B2_C1_UPGRADE_LEXICON);
  const upgrades = [];
  const txt = String(userText || '');
  for (const rule of lexicon) {
    if (rule.match.test(txt)) {
      upgrades.push({
        from: rule.plain,
        to: rule.upgrade,
        level: rule.level,
        meaningVi: rule.vi
      });
      if (upgrades.length >= 4) break;
    }
  }
  if (upgrades.length < 3) {
    for (const fallback of lexicon.slice(0, 4)) {
      if (!upgrades.some((u) => u.to === fallback.upgrade)) {
        upgrades.push({
          from: fallback.plain,
          to: fallback.upgrade,
          level: fallback.level,
          meaningVi: fallback.vi
        });
      }
      if (upgrades.length >= 3) break;
    }
  }
  return upgrades;
}
function scoreToIeltsBand(score100) {
  const s = Math.max(35, Math.min(99, Number(score100) || 65));
  const rawBand = 4.0 + ((s - 35) / 64) * 4.5;
  return (Math.round(rawBand * 2) / 2).toFixed(1);
}

const CONNECTORS_BY_LANG = {
  en: ['however','moreover','therefore','furthermore','although','despite','while','whereas','because','since','consequently','in addition','as a result','not only','for example','for instance','when','once','after','before'],
  zh: ['不仅','而且','然而','因此','虽然','但是','尽管','之后','然后','为了','如果','越','同时','此外'],
  ko: ['그러나','따라서','또한','반면에','때문에','면서','니까','는데','그리고','그래서','만약','위해서'],
  de: ['jedoch','außerdem','deshalb','daher','obwohl','trotz','weil','wenn','während','zwar','dennoch','sondern'],
  ja: ['しかし','しかしながら','そのため','したがって','また','によって','にもかかわらず','ながら','ので','から','たり','そして']
};

function evaluateFourCriteriaLocally({
  userDraft,
  modelText,
  usedHintsCount = 0,
  totalHints = 0,
  isParaphrase = false,
  originalEn = '',
  lang = 'en'
}) {
  const cleanDraft = String(userDraft || '').trim();
  const userSents = splitSentences(cleanDraft);
  const modelSents = splitSentences(modelText || '');
  const userTokens = tokenizeWords(cleanDraft, lang);
  const uniqueTokens = new Set(userTokens);
  const minTokenLen = isCjkLang(lang) ? 1 : (lang === 'ko' ? 2 : 4);
  const refContent = new Set(
    tokenizeWords(modelText, lang).filter(
      (w) => w.length >= minTokenLen && !['that','this','with','from','have','were','they','their','about'].includes(w)
    )
  );
  let overlap = 0;
  refContent.forEach((mw) => {
    if (isCjkLang(lang)) {
      if (userTokens.includes(mw) || cleanDraft.includes(mw)) overlap += 1;
    } else {
      const stem = mw.slice(0, Math.max(2, mw.length - 2));
      if (userTokens.some((uw) => uw.startsWith(stem) || stem.startsWith(uw.slice(0, Math.min(4, uw.length))))) overlap += 1;
    }
  });
  const semanticRatio = refContent.size > 0 ? Math.min(1, (overlap / refContent.size) * 1.32) : 0.78;
  let copyPenalty = 0;
  let paraphraseCopyWarn = '';
  if (isParaphrase && originalEn) {
    const origTokens = tokenizeWords(originalEn, lang);
    const exactSameCount = userTokens.filter((w) => origTokens.includes(w) && w.length >= minTokenLen).length;
    const copyRatio = origTokens.length ? exactSameCount / origTokens.length : 0;
    if (copyRatio > 0.78) {
      copyPenalty = 18;
      paraphraseCopyWarn = 'Bạn giữ lại quá nhiều từ trùng nguyên văn câu gốc — hãy đổi cấu trúc hoặc thay từ đồng nghĩa/biểu hiện nâng cao.';
    }
  }
  const hintBonus = totalHints > 0 ? (usedHintsCount / totalHints) * 14 : 10;
  const taskScore = Math.max(42, Math.min(96, Math.round(semanticRatio * 76 + hintBonus - copyPenalty)));
  const connectors = CONNECTORS_BY_LANG[lang] || CONNECTORS_BY_LANG.en;
  const lowerDraft = cleanDraft.toLowerCase();
  const usedConnectors = connectors.filter((c) => lowerDraft.includes(c.toLowerCase()));
  let coherenceScore = Math.round(68 + Math.min(24, usedConnectors.length * 8) + (userSents.length >= Math.max(1, modelSents.length - 1) ? 6 : -6));
  coherenceScore = Math.max(45, Math.min(96, coherenceScore));
  const ttr = userTokens.length > 0 ? uniqueTokens.size / userTokens.length : 0.5;
  const advWordsCount = isCjkLang(lang)
    ? userTokens.filter((w) => w.length >= 2).length
    : userTokens.filter((w) => w.length >= (lang === 'ko' ? 3 : 7)).length;
  let lexicalScore = Math.round(60 + Math.min(1, ttr) * 22 + Math.min(16, advWordsCount * (isCjkLang(lang) ? 2 : 3)));
  lexicalScore = Math.max(45, Math.min(96, lexicalScore));
  const grammarIssues = [];
  userSents.forEach((s, idx) => {
    if ((lang === 'en' || lang === 'de') && /^[a-zäöü]/.test(s)) {
      grammarIssues.push(`Câu ${idx + 1}: Chưa viết hoa chữ cái đầu câu.`);
    }
    if (!/[.!?。！？]$/.test(s)) {
      grammarIssues.push(`Câu ${idx + 1}: Thiếu dấu chấm kết câu (${isCjkLang(lang) ? '。' : '.'}).`);
    }
    if (lang === 'en') {
      if (/\b(am|is|are|was|were)\s+(go|work|stay|eat|drink|sleep|wake|focus|make|take|have)\b/i.test(s)) {
        grammarIssues.push(`Câu ${idx + 1}: Không đặt động từ to be trực tiếp trước động từ nguyên mẫu.`);
      }
      if (/\b(although|though|even though)\b[^.!?]+,\s*but\b/i.test(s)) {
        grammarIssues.push(`Câu ${idx + 1}: Đã dùng Although/Though thì bỏ "but" ở mệnh đề sau.`);
      }
      if (/\bbecause\b[^.!?]+,\s*so\b/i.test(s)) {
        grammarIssues.push(`Câu ${idx + 1}: Đã dùng Because thì bỏ "so" ở mệnh đề sau.`);
      }
      if (/\bdespite\s+(it|he|she|they|we|the\s+\w+\s+(?:is|was|are|were))\b/i.test(s)) {
        grammarIssues.push(`Câu ${idx + 1}: Sau "Despite" dùng Cụm danh từ hoặc V-ing, không dùng mệnh đề S + V.`);
      }
    }
  });
  const hasComplexClause = usedConnectors.length >= 2 || cleanDraft.length >= (isCjkLang(lang) ? 35 : 80);
  let grammarScore = Math.round(74 + (hasComplexClause ? 14 : 4) - grammarIssues.length * 9);
  grammarScore = Math.max(40, Math.min(96, grammarScore));
  const overall = Math.round((taskScore + coherenceScore + lexicalScore + grammarScore) / 4);
  const lexicalUpgrades = extractLexicalUpgrades(cleanDraft, [], lang);
  const connectorSample = connectors.slice(0, 4).join(', ');
  return {
    score: overall,
    band: scoreToIeltsBand(overall),
    lang,
    usedHintsCount,
    totalHints,
    userSentCount: userSents.length,
    modelSentCount: modelSents.length,
    grammarIssues,
    criteria: {
      taskResponse: {
        score: taskScore,
        band: scoreToIeltsBand(taskScore),
        labelVi: 'Đáp ứng nội dung (Task Response)',
        noteVi: paraphraseCopyWarn || (taskScore >= 78 ? 'Truyền tải đầy đủ và sát ý câu/đoạn gốc.' : 'Cần bao quát đủ các ý trọng tâm của đề bài.')
      },
      coherence: {
        score: coherenceScore,
        band: scoreToIeltsBand(coherenceScore),
        labelVi: 'Độ mạch lạc (Coherence & Cohesion)',
        noteVi: usedConnectors.length > 0
          ? `Sử dụng tốt từ nối liên kết (${usedConnectors.slice(0, 3).join(', ')}).`
          : `Nên bổ sung từ nối liên kết (${connectorSample}) để chuyển ý mượt hơn.`
      },
      lexical: {
        score: lexicalScore,
        band: scoreToIeltsBand(lexicalScore),
        labelVi: 'Vốn từ vựng (Lexical Resource)',
        noteVi: advWordsCount >= 3
          ? 'Vốn từ đa dạng, có điểm nhấn từ vựng trung - cao cấp.'
          : 'Xem gợi ý nâng cấp từ vựng bên dưới để câu văn sang và tự nhiên hơn.'
      },
      grammar: {
        score: grammarScore,
        band: scoreToIeltsBand(grammarScore),
        labelVi: 'Độ chính xác & Đa dạng ngữ pháp',
        noteVi: grammarIssues.length === 0
          ? (hasComplexClause ? 'Kết hợp tốt cấu trúc câu phức / liên kết chuẩn xác.' : 'Đúng ngữ pháp cơ bản; có thể mở rộng thêm mệnh đề liên kết.')
          : `Phát hiện ${grammarIssues.length} điểm ngữ pháp/dấu câu cần chỉnh lại.`
      }
    },
    lexicalUpgrades,
    verdictVi:
      overall >= 80
        ? 'Bài viết đạt chất lượng tốt! Câu của bạn dù dùng cách diễn đạt khác bản mẫu nhưng đúng nghĩa và ngữ pháp vẫn hoàn toàn đạt điểm cao.'
        : 'Bạn đã nắm được ý chính! Hãy xem bảng chấm 4 tiêu chí và gợi ý nâng cấp diễn đạt bên dưới.'
  };
}
function evaluatePassageLocally(userDraft, lesson, usedHintsCount, lang = 'en') {
  return evaluateFourCriteriaLocally({
    userDraft,
    modelText: lesson.en,
    usedHintsCount,
    totalHints: (lesson.hints || []).length,
    isParaphrase: false,
    lang
  });
}
function buildSentenceDiffDom(userSent, modelSent, idx, onSpeak, lang = 'en') {
  const modelTokens = new Set(tokenizeWords(modelSent, lang));
  const rawWords = isCjkLang(lang)
    ? tokenizeWords(userSent, lang).filter((t) => t.length === 1 || userSent.includes(t)).slice(0, 60)
    : String(userSent || '').trim().split(/\s+/).filter(Boolean);
  const userLine = el('div', { className: 'tele-write-diff-user' }, [
    el('span', { className: 'tele-diff-tag', text: `Câu ${idx + 1} của bạn:` })
  ]);
  if (!String(userSent || '').trim()) {
    userLine.appendChild(el('em', { style: 'color:var(--muted);', text: '(Chưa viết câu này)' }));
  } else if (isCjkLang(lang)) {
    Array.from(String(userSent || '').trim()).forEach((ch) => {
      const isPunct = /[\s.,!?;:。！？，、]/.test(ch);
      const matched = isPunct || String(modelSent || '').includes(ch);
      userLine.appendChild(
        el('span', {
          className: matched ? 'tele-diff-word-ok' : 'tele-diff-word-diff',
          title: matched ? 'Khớp chữ/từ vựng' : 'Khác cách diễn đạt so với bản mẫu'
        }, [ch])
      );
    });
  } else {
    rawWords.forEach((rw) => {
      const clean = rw.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');
      const stem = clean.slice(0, Math.max(2, clean.length - 2));
      const matched = !clean || clean.length <= 2 || Array.from(modelTokens).some((mt) => mt === clean || mt.startsWith(stem));
      userLine.appendChild(
        el('span', {
          className: matched ? 'tele-diff-word-ok' : 'tele-diff-word-diff',
          title: matched ? 'Khớp từ vựng' : 'Khác cách diễn đạt so với bản mẫu — kiểm tra xem đã đúng ngữ pháp chưa'
        }, [rw + ' '])
      );
    });
  }
  const modelLine = el('div', { className: 'tele-write-diff-model' }, [
    el('span', { className: 'tele-diff-tag emerald', text: 'Bản mẫu gợi ý:' }),
    el('span', { text: modelSent }),
    el('button', {
      type: 'button',
      className: 'tele-mini-speak-btn',
      text: 'Nghe',
      onClick: () => onSpeak?.(modelSent)
    })
  ]);
  return el('div', { className: 'tele-write-diff-pair' }, [userLine, modelLine]);
}
function renderIeltsFourCriteriaCard(evalData, aiData, onSaveUpgradeWord, lang = 'en') {
  const crit = aiData?.criteria || evalData?.criteria;
  if (!crit) return null;
  const rubricMeta = getWritingRubricMetaForLang(lang);
  const upgrades = (aiData?.lexicalUpgrades?.length ? aiData.lexicalUpgrades : evalData?.lexicalUpgrades) || [];
  const overallScore = aiData?.score || evalData?.score || 78;
  const overallBand = aiData?.band || scoreToIeltsBand(overallScore);
  const badgeMain = rubricMeta.bandFmt(overallBand, overallScore);
  const items = [
    crit.taskResponse,
    crit.coherence,
    crit.lexical,
    crit.grammar
  ].filter(Boolean);
  return el('div', {
    style: 'padding:18px;border-radius:14px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;flex-direction:column;gap:14px;margin-bottom:12px;'
  }, [
    el('div', { style: 'display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;' }, [
      el('div', {}, [
        el('div', { className: 'tele-card-kicker', text: rubricMeta.title }),
        el('strong', { style: 'font-size:16.5px;color:var(--text);', text: lang === 'en' ? `Tổng điểm: ${overallScore}/100 · Quy đổi tương đương Band ${overallBand}` : `Tổng điểm: ${overallScore}/100 · Đánh giá chuẩn ${badgeMain}` })
      ]),
      el('span', { className: 'pill-badge emerald', text: badgeMain })
    ]),
    el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;' },
      items.map((c) =>
        el('div', {
          style: 'padding:12px 14px;border-radius:11px;background:var(--bg-surface);border:1px solid var(--border);display:flex;flex-direction:column;gap:6px;'
        }, [
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;' }, [
            el('strong', { style: 'font-size:13px;color:var(--text);', text: c.labelVi }),
            el('span', { className: 'pill-badge emerald', style: 'font-size:11px;', text: lang === 'en' ? `Band ${c.band || scoreToIeltsBand(c.score)}` : `${c.score || 75}/100` })
          ]),
          el('div', { style: 'height:6px;border-radius:99px;background:var(--bg-elevated);overflow:hidden;' }, [
            el('div', { style: `height:100%;width:${Math.min(100, c.score || 75)}%;background:var(--emerald);border-radius:99px;` })
          ]),
          el('span', { style: 'font-size:12px;color:var(--muted);line-height:1.45;', text: c.noteVi || '' })
        ])
      )
    ),
    upgrades.length > 0
      ? el('div', { style: 'display:flex;flex-direction:column;gap:8px;padding-top:4px;border-top:1px solid var(--border);' }, [
          el('strong', { style: 'font-size:13px;color:var(--emerald);', text: rubricMeta.upgradeTitle }),
          el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' },
            upgrades.map((u) =>
              el('div', {
                style: 'display:inline-flex;align-items:center;gap:7px;padding:6px 11px;border-radius:9px;background:var(--bg-surface);border:1px solid var(--border);font-size:12.5px;'
              }, [
                el('span', { style: 'color:var(--muted);text-decoration:line-through;', text: u.from }),
                el('strong', { style: 'color:var(--emerald);', text: `→ ${u.to}` }),
                el('span', { className: 'pill-badge emerald', style: 'font-size:10px;', text: u.level || 'B2' }),
                onSaveUpgradeWord
                  ? el('button', {
                      type: 'button',
                      className: 'outline-action-btn',
                      style: 'height:24px;padding:0 7px;font-size:11px;',
                      text: '+ Lưu',
                      onClick: (ev) => {
                        onSaveUpgradeWord({
                          word: String(u.to).split('/')[0].trim(),
                          translation: u.meaningVi || u.from,
                          cefrLevel: String(u.level || 'B2'),
                          lang,
                          context: `${u.from} → ${u.to}`
                        });
                        ev.currentTarget.textContent = '✓';
                      }
                    })
                  : null
              ])
            )
          )
        ])
      : null
  ]);
}


const LIVE_PARALLEL_STORAGE_KEY = 'teleLiveParallelStateV1';
const LIVE_PARALLEL_LANGUAGES = Object.freeze([
  { id: 'en', gtx: 'en', code: 'EN', nameVi: 'Tiếng Anh', nativeName: 'English', ttsLang: 'en-US', group: 'core' },
  { id: 'zh', gtx: 'zh-CN', code: 'ZH', nameVi: 'Tiếng Trung (Giản thể)', nativeName: '简体中文', ttsLang: 'zh-CN', group: 'core' },
  { id: 'ko', gtx: 'ko', code: 'KO', nameVi: 'Tiếng Hàn', nativeName: '한국어', ttsLang: 'ko-KR', group: 'core' },
  { id: 'de', gtx: 'de', code: 'DE', nameVi: 'Tiếng Đức', nativeName: 'Deutsch', ttsLang: 'de-DE', group: 'core' },
  { id: 'ja', gtx: 'ja', code: 'JA', nameVi: 'Tiếng Nhật', nativeName: '日本語', ttsLang: 'ja-JP', group: 'core' },
  { id: 'zh-TW', gtx: 'zh-TW', code: 'TW', nameVi: 'Tiếng Trung (Phồn thể)', nativeName: '繁體中文', ttsLang: 'zh-TW', group: 'global' },
  { id: 'fr', gtx: 'fr', code: 'FR', nameVi: 'Tiếng Pháp', nativeName: 'Français', ttsLang: 'fr-FR', group: 'global' },
  { id: 'es', gtx: 'es', code: 'ES', nameVi: 'Tiếng Tây Ban Nha', nativeName: 'Español', ttsLang: 'es-ES', group: 'global' },
  { id: 'th', gtx: 'th', code: 'TH', nameVi: 'Tiếng Thái', nativeName: 'ไทย', ttsLang: 'th-TH', group: 'global' },
  { id: 'ru', gtx: 'ru', code: 'RU', nameVi: 'Tiếng Nga', nativeName: 'Русский', ttsLang: 'ru-RU', group: 'global' },
  { id: 'it', gtx: 'it', code: 'IT', nameVi: 'Tiếng Ý', nativeName: 'Italiano', ttsLang: 'it-IT', group: 'global' },
  { id: 'pt', gtx: 'pt', code: 'PT', nameVi: 'Tiếng Bồ Đào Nha', nativeName: 'Português', ttsLang: 'pt-BR', group: 'global' },
  { id: 'id', gtx: 'id', code: 'ID', nameVi: 'Tiếng Indonesia', nativeName: 'Bahasa Indonesia', ttsLang: 'id-ID', group: 'global' },
  { id: 'ms', gtx: 'ms', code: 'MS', nameVi: 'Tiếng Mã Lai', nativeName: 'Bahasa Melayu', ttsLang: 'ms-MY', group: 'global' },
  { id: 'ar', gtx: 'ar', code: 'AR', nameVi: 'Tiếng Ả Rập', nativeName: 'العربية', ttsLang: 'ar-SA', group: 'global' },
  { id: 'hi', gtx: 'hi', code: 'HI', nameVi: 'Tiếng Hindi', nativeName: 'हिन्दी', ttsLang: 'hi-IN', group: 'global' },
  { id: 'nl', gtx: 'nl', code: 'NL', nameVi: 'Tiếng Hà Lan', nativeName: 'Nederlands', ttsLang: 'nl-NL', group: 'global' },
  { id: 'pl', gtx: 'pl', code: 'PL', nameVi: 'Tiếng Ba Lan', nativeName: 'Polski', ttsLang: 'pl-PL', group: 'global' },
  { id: 'tr', gtx: 'tr', code: 'TR', nameVi: 'Tiếng Thổ Nhĩ Kỳ', nativeName: 'Türkçe', ttsLang: 'tr-TR', group: 'global' },
  { id: 'uk', gtx: 'uk', code: 'UK', nameVi: 'Tiếng Ukraina', nativeName: 'Українська', ttsLang: 'uk-UA', group: 'global' },
  { id: 'cs', gtx: 'cs', code: 'CS', nameVi: 'Tiếng Séc', nativeName: 'Čeština', ttsLang: 'cs-CZ', group: 'global' },
  { id: 'sv', gtx: 'sv', code: 'SV', nameVi: 'Tiếng Thụy Điển', nativeName: 'Svenska', ttsLang: 'sv-SE', group: 'global' },
  { id: 'da', gtx: 'da', code: 'DA', nameVi: 'Tiếng Đan Mạch', nativeName: 'Dansk', ttsLang: 'da-DK', group: 'global' },
  { id: 'fi', gtx: 'fi', code: 'FI', nameVi: 'Tiếng Phần Lan', nativeName: 'Suomi', ttsLang: 'fi-FI', group: 'global' },
  { id: 'ro', gtx: 'ro', code: 'RO', nameVi: 'Tiếng Romania', nativeName: 'Română', ttsLang: 'ro-RO', group: 'global' },
  { id: 'hu', gtx: 'hu', code: 'HU', nameVi: 'Tiếng Hungary', nativeName: 'Magyar', ttsLang: 'hu-HU', group: 'global' },
  { id: 'el', gtx: 'el', code: 'EL', nameVi: 'Tiếng Hy Lạp', nativeName: 'Ελληνικά', ttsLang: 'el-GR', group: 'global' },
  { id: 'he', gtx: 'iw', code: 'HE', nameVi: 'Tiếng Do Thái', nativeName: 'עברית', ttsLang: 'he-IL', group: 'global' },
  { id: 'lo', gtx: 'lo', code: 'LO', nameVi: 'Tiếng Lào', nativeName: 'ລາວ', ttsLang: 'lo-LA', group: 'global' },
  { id: 'km', gtx: 'km', code: 'KM', nameVi: 'Tiếng Khmer', nativeName: 'ខ្មែរ', ttsLang: 'km-KH', group: 'global' },
  { id: 'my', gtx: 'my', code: 'MY', nameVi: 'Tiếng Myanmar', nativeName: 'မြန်မာ', ttsLang: 'my-MM', group: 'global' },
  { id: 'tl', gtx: 'tl', code: 'TL', nameVi: 'Tiếng Philippines (Tagalog)', nativeName: 'Filipino', ttsLang: 'fil-PH', group: 'global' },
  { id: 'vi', gtx: 'vi', code: 'VI', nameVi: 'Tiếng Việt', nativeName: 'Tiếng Việt', ttsLang: 'vi-VN', group: 'source' }
]);

const liveParallelLru = new Map();
const LIVE_PARALLEL_LRU_MAX = 800;

function getParallelLangEntry(langId) {
  const norm = String(langId || 'en').trim();
  return (
    LIVE_PARALLEL_LANGUAGES.find((x) => x.id === norm || x.gtx === norm) ||
    LIVE_PARALLEL_LANGUAGES.find((x) => x.id.toLowerCase() === norm.toLowerCase() || x.gtx.toLowerCase() === norm.toLowerCase()) ||
    LIVE_PARALLEL_LANGUAGES[0]
  );
}

function lruParallelGet(key) {
  if (!liveParallelLru.has(key)) return undefined;
  const val = liveParallelLru.get(key);
  liveParallelLru.delete(key);
  liveParallelLru.set(key, val);
  return val;
}

function lruParallelSet(key, val) {
  if (!key || typeof val !== 'string') return;
  if (liveParallelLru.has(key)) liveParallelLru.delete(key);
  liveParallelLru.set(key, val);
  if (liveParallelLru.size > LIVE_PARALLEL_LRU_MAX) {
    const oldest = liveParallelLru.keys().next().value;
    if (oldest !== undefined) liveParallelLru.delete(oldest);
  }
}

async function fetchDirectSingleGtxFallback(text, gtxSl, gtxTl) {
  const clean = String(text || '').trim();
  if (!clean) return '';
  try {
    const u = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(gtxSl)}&tl=${encodeURIComponent(gtxTl)}&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(u);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.[0])) {
        const joined = data[0].map((seg) => seg?.[0] || '').join('').trim();
        if (joined) return joined;
      }
    }
  } catch {}
  try {
    const pair = `${gtxSl === 'auto' ? 'vi' : gtxSl}|${gtxTl}`;
    const fb = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${encodeURIComponent(pair)}`);
    if (fb.ok) {
      const data = await fb.json();
      const tr = String(data?.responseData?.translatedText || '').trim();
      if (tr) return tr;
    }
  } catch {}
  return '';
}

async function translateLinesParallelAligned(rawText, sourceLangId = 'vi', targetLangId = 'en') {
  if (!rawText || !String(rawText).trim()) {
    const rawLines = String(rawText || '').split('\n');
    return { lines: rawLines.map(() => ''), fromAllCache: true };
  }
  const srcMeta = getParallelLangEntry(sourceLangId);
  const tgtMeta = getParallelLangEntry(targetLangId);
  const sl = srcMeta.gtx || 'vi';
  const tl = tgtMeta.gtx || 'en';
  const rawLines = String(rawText).split('\n');
  if (sl === tl) {
    return { lines: [...rawLines], fromAllCache: true };
  }

  const outLines = new Array(rawLines.length).fill('');
  const missingMap = new Map(); // trimmedLine -> [indices]

  for (let i = 0; i < rawLines.length; i++) {
    const trimmed = rawLines[i].trim();
    if (!trimmed) {
      outLines[i] = '';
      continue;
    }
    const cacheKey = `${sl}::${tl}::${trimmed}`;
    const hit = lruParallelGet(cacheKey);
    if (typeof hit === 'string' && hit.length > 0) {
      outLines[i] = hit;
    } else {
      if (!missingMap.has(trimmed)) missingMap.set(trimmed, []);
      missingMap.get(trimmed).push(i);
    }
  }

  const uniqueMissing = Array.from(missingMap.keys());
  if (uniqueMissing.length === 0) {
    return { lines: outLines, fromAllCache: true };
  }

  let batchTranslations = null;
  if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    try {
      const resp = await new Promise((resolve) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) { settled = true; resolve(null); }
        }, 7500);
        try {
          chrome.runtime.sendMessage(
            { type: 'TRANSLATE_BATCH', texts: uniqueMissing, sourceLang: sl, targetLang: tl },
            (r) => {
              clearTimeout(timer);
              if (settled) return;
              settled = true;
              if (chrome.runtime?.lastError) {
                resolve(null);
                return;
              }
              resolve(r);
            }
          );
        } catch {
          clearTimeout(timer);
          if (!settled) { settled = true; resolve(null); }
        }
      });
      if (resp?.ok && Array.isArray(resp.translations) && resp.translations.length === uniqueMissing.length) {
        batchTranslations = resp.translations;
      }
    } catch {}
  }

  if (!batchTranslations || batchTranslations.some((t, idx) => !String(t || '').trim() && uniqueMissing[idx])) {
    const directResolved = await Promise.all(
      uniqueMissing.map(async (lineTxt, idx) => {
        const existing = batchTranslations?.[idx] ? String(batchTranslations[idx]).trim() : '';
        if (existing) return existing;
        return fetchDirectSingleGtxFallback(lineTxt, sl, tl);
      })
    );
    batchTranslations = directResolved;
  }

  uniqueMissing.forEach((lineTxt, idx) => {
    const tr = String(batchTranslations?.[idx] || '').trim();
    if (tr) {
      lruParallelSet(`${sl}::${tl}::${lineTxt}`, tr);
    }
    const positions = missingMap.get(lineTxt) || [];
    for (const pos of positions) {
      outLines[pos] = tr;
    }
  });

  return { lines: outLines, fromAllCache: false };
}

function getCachedLinesSnapshot(rawText, sourceLangId = 'vi', targetLangId = 'en') {
  const srcMeta = getParallelLangEntry(sourceLangId);
  const tgtMeta = getParallelLangEntry(targetLangId);
  const sl = srcMeta.gtx || 'vi';
  const tl = tgtMeta.gtx || 'en';
  const rawLines = String(rawText || '').split('\n');
  if (sl === tl) return { lines: [...rawLines], allHit: true };
  let allHit = true;
  const out = rawLines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    const hit = lruParallelGet(`${sl}::${tl}::${trimmed}`);
    if (typeof hit === 'string' && hit.length > 0) return hit;
    allHit = false;
    return null;
  });
  return { lines: out, allHit };
}

function createWritingStudioController({ getUserProfile, speakText, onSaveVocabItem, onAwardXp }) {
  let rootMount = null;
  let studioMode = 'translate';
  let activeLevel = 'A2';
  let activeTopicFilter = 'ALL';
  let currentLessonNum = 36;
  let showGuide = false;
  let answerUnlocked = false;
  let aiGradingLoading = false;
  let aiGradingResult = null;
  let localEvalResult = null;
  let paraIndex = 0;
  let customParaSource = '';
  let paraDraft = '';
  let paraEvalResult = null;
  let paraAiResult = null;
  let paraAiLoading = false;
  let lastBoundLang = '';
  let liveParallelState = {
    sourceLang: 'vi',
    targetLang: '',
    sourceText: '',
    translatedLines: [],
    viewStyle: 'aligned'
  };
  let liveParallelLoaded = false;
  let liveReqSeq = 0;
  let liveDebounceTimer = null;
  let livePersistTimer = null;
  let state = {
    lastLessonNum: 36,
    showGuide: false,
    drafts: {},
    paraDrafts: {},
    completedParaIds: [],
    rewrites: {},
    readAloudCounts: {},
    completedNums: [],
    customLessons: [],
    byLang: {}
  };

  function getActiveTargetLang() {
    const raw = typeof getUserProfile === 'function' ? getUserProfile()?.studyLanguage : 'en';
    return root.TeleCore?.LearningTracks?.normalizeLanguageId?.(raw || 'en') || 'en';
  }
  function getLangMeta(lang = getActiveTargetLang()) {
    return root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang) || {
      id: 'en',
      nameVi: 'Tiếng Anh',
      ttsLang: 'en-US',
      pairLabelViToTarget: 'Việt → Anh'
    };
  }
  function getLangBucket(lang = getActiveTargetLang()) {
    if (lang === 'en') return state;
    if (!state.byLang || typeof state.byLang !== 'object') state.byLang = {};
    if (!state.byLang[lang] || typeof state.byLang[lang] !== 'object') {
      state.byLang[lang] = {
        lastLessonNum: 1,
        drafts: {},
        paraDrafts: {},
        completedParaIds: [],
        rewrites: {},
        readAloudCounts: {},
        completedNums: [],
        customLessons: []
      };
    }
    const b = state.byLang[lang];
    b.drafts = b.drafts || {};
    b.paraDrafts = b.paraDrafts || {};
    b.completedParaIds = Array.isArray(b.completedParaIds) ? b.completedParaIds : [];
    b.rewrites = b.rewrites || {};
    b.readAloudCounts = b.readAloudCounts || {};
    b.completedNums = Array.isArray(b.completedNums) ? b.completedNums : [];
    b.customLessons = Array.isArray(b.customLessons) ? b.customLessons : [];
    return b;
  }
  function getAllLessons(lang = getActiveTargetLang()) {
    const bucket = getLangBucket(lang);
    const base = getBaseLessonsForLang(lang);
    const custom = Array.isArray(bucket.customLessons) ? bucket.customLessons : [];
    return [...base, ...custom];
  }
  function syncActiveLangCursor() {
    const lang = getActiveTargetLang();
    if (lastBoundLang === lang) return;
    lastBoundLang = lang;
    const bucket = getLangBucket(lang);
    const all = getAllLessons(lang);
    const defNum = lang === 'en' ? 36 : 1;
    currentLessonNum = Number(bucket.lastLessonNum) || defNum;
    const found = all.find((x) => x.num === currentLessonNum) || all[0];
    if (found) {
      currentLessonNum = found.num;
      activeLevel = found.level;
    }
    paraIndex = 0;
    customParaSource = '';
    const drills = getParaphraseDrillsForLang(lang);
    paraDraft = bucket.paraDrafts?.[drills[0]?.id] || '';
    answerUnlocked = false;
    aiGradingResult = null;
    localEvalResult = null;
    paraEvalResult = null;
    paraAiResult = null;
  }

  async function loadState() {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await TeleCore.Storage.safeStorageGet([STORAGE_KEY]);
      if (res?.[STORAGE_KEY] && typeof res[STORAGE_KEY] === 'object') {
        state = { ...state, ...res[STORAGE_KEY] };
      }
    }
    showGuide = Boolean(state.showGuide);
    if (!liveParallelLoaded) {
      liveParallelLoaded = true;
      let savedLp = null;
      try {
        const rawLocal = localStorage.getItem(LIVE_PARALLEL_STORAGE_KEY);
        if (rawLocal) savedLp = JSON.parse(rawLocal);
      } catch {}
      if (!savedLp && typeof chrome !== 'undefined' && chrome.storage?.local) {
        try {
          const lpStore = await TeleCore.Storage.safeStorageGet([LIVE_PARALLEL_STORAGE_KEY]);
          if (lpStore?.[LIVE_PARALLEL_STORAGE_KEY]) savedLp = lpStore[LIVE_PARALLEL_STORAGE_KEY];
        } catch {}
      }
      if (savedLp && typeof savedLp === 'object') {
        liveParallelState = {
          ...liveParallelState,
          sourceLang: savedLp.sourceLang || 'vi',
          targetLang: savedLp.targetLang || getActiveTargetLang(),
          sourceText: typeof savedLp.sourceText === 'string' ? savedLp.sourceText : '',
          translatedLines: Array.isArray(savedLp.translatedLines) ? savedLp.translatedLines : [],
          viewStyle: savedLp.viewStyle === 'continuous' ? 'continuous' : 'aligned'
        };
      } else {
        liveParallelState.targetLang = getActiveTargetLang();
      }
    }
    if (!liveParallelState.targetLang) {
      liveParallelState.targetLang = getActiveTargetLang();
    }
    lastBoundLang = '';
    syncActiveLangCursor();
  }
  async function saveState() {
    const lang = getActiveTargetLang();
    const bucket = getLangBucket(lang);
    bucket.lastLessonNum = currentLessonNum;
    state.showGuide = showGuide;
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await TeleCore.Storage.safeStorageSet({ [STORAGE_KEY]: state });
    }
  }
  function selectLesson(num) {
    const lang = getActiveTargetLang();
    currentLessonNum = Number(num);
    const found = getAllLessons(lang).find((l) => l.num === currentLessonNum);
    if (found) activeLevel = found.level;
    answerUnlocked = false;
    aiGradingResult = null;
    localEvalResult = null;
    saveState();
    render();
  }
  function openCreateCustomTopicModal() {
    const lang = getActiveTargetLang();
    const langMeta = getLangMeta(lang);
    const groups = getLevelGroupsForLang(lang);
    const bucket = getLangBucket(lang);
    const baseLessons = getBaseLessonsForLang(lang);
    const modal = document.getElementById('actionModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    if (!modal || !modalBody) return;
    modalTitle.textContent = `Tạo Bài Luyện Viết ${langMeta.nameVi} Mới`;
    const titleInp = el('input', { className: 'form-control', placeholder: 'Tiêu đề chủ đề (VD: Thói Quen Đọc Sách Buổi Sáng)...' });
    const lvlSel = el('select', { className: 'form-control' },
      groups.map((g) => el('option', { value: g.id, text: `${g.label} — ${g.grammarSummary.slice(0, 48)}` }))
    );
    lvlSel.value = activeLevel;
    const viArea = el('textarea', { className: 'form-control', rows: '4', placeholder: `Nhập đoạn tiếng Việt muốn luyện dịch sang ${langMeta.nameVi}...` });
    const enArea = el('textarea', { className: 'form-control', rows: '3', placeholder: `Bản đáp án mẫu ${langMeta.nameVi} (để trống hệ thống sẽ tự dịch chuẩn làm đáp án tham khảo)...` });
    const fb = el('div', { className: 'feedback-line' });
    const saveCustomBtn = el('button', {
      type: 'button',
      className: 'emerald-action-btn',
      text: 'Lưu vào Kho Đề Luyện Viết',
      onClick: async () => {
        const t = titleInp.value.trim() || 'Chủ đề tự chọn';
        const v = viArea.value.trim();
        if (!v) {
          fb.style.color = '#DC2626';
          fb.textContent = 'Hãy nhập đoạn tiếng Việt cần luyện viết.';
          return;
        }
        saveCustomBtn.disabled = true;
        let modelTarget = enArea.value.trim();
        if (!modelTarget && typeof chrome !== 'undefined' && chrome.runtime?.id) {
          const resp = await new Promise((r) => chrome.runtime.sendMessage({ type: 'TRANSLATE_BATCH', texts: [v], targetLang: lang }, r));
          modelTarget = resp?.translations?.[0] || '';
        }
        const nextNum = baseLessons.length + 1 + bucket.customLessons.length;
        bucket.customLessons.push({
          num: nextNum,
          level: lvlSel.value,
          lang,
          title: t,
          photo: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
          vi: v,
          hints: [],
          en: modelTarget || v
        });
        await saveState();
        modal.classList.add('hidden');
        selectLesson(nextNum);
      }
    });
    modalBody.replaceChildren(titleInp, lvlSel, viArea, enArea, fb, saveCustomBtn);
    modal.classList.remove('hidden');
  }
  function persistLiveParallelState() {
    const payload = {
      sourceLang: liveParallelState.sourceLang || 'vi',
      targetLang: liveParallelState.targetLang || getActiveTargetLang(),
      sourceText: liveParallelState.sourceText || '',
      translatedLines: Array.isArray(liveParallelState.translatedLines) ? liveParallelState.translatedLines : [],
      viewStyle: liveParallelState.viewStyle || 'aligned',
      updatedAt: Date.now()
    };
    try {
      localStorage.setItem(LIVE_PARALLEL_STORAGE_KEY, JSON.stringify(payload));
    } catch {}
    if (livePersistTimer) clearTimeout(livePersistTimer);
    livePersistTimer = setTimeout(() => {
      if (typeof chrome !== 'undefined' && chrome.storage?.local && TeleCore.Storage?.safeStorageSet) {
        TeleCore.Storage.safeStorageSet({ [LIVE_PARALLEL_STORAGE_KEY]: payload }).catch(() => {});
      }
    }, 350);
  }

  function buildLangFlagOrBadge(langEntry) {
    if (root.TeleCore?.LearningTracks?.createFlagSvg && ['en', 'zh', 'ko', 'de', 'ja'].includes(langEntry.id)) {
      const wrap = el('span', { className: 'tele-lp-flag-svg-wrap' });
      wrap.appendChild(root.TeleCore.LearningTracks.createFlagSvg(langEntry.id, { width: 20, height: 13.5 }));
      return wrap;
    }
    return el('span', { className: 'tele-lp-code-chip', text: langEntry.code || langEntry.id.toUpperCase() });
  }

  function createSearchableLangPicker({ selectedId, allowAll = true, excludeId = '', labelPrefix = '', onSelect }) {
    const current = getParallelLangEntry(selectedId);
    const wrap = el('div', { className: 'tele-lp-picker-wrap' });
    const triggerBtn = el('button', {
      type: 'button',
      className: 'tele-lp-picker-btn',
      title: 'Chọn ngôn ngữ (có tìm kiếm nhanh)'
    }, [
      buildLangFlagOrBadge(current),
      el('span', { className: 'tele-lp-picker-name', text: `${labelPrefix ? labelPrefix + ': ' : ''}${current.nameVi}` }),
      el('span', { className: 'tele-lp-picker-native', text: current.id !== 'vi' ? `(${current.nativeName})` : '' }),
      el('span', { className: 'tele-lp-picker-caret', text: '▾' })
    ]);

    const searchInp = el('input', {
      type: 'text',
      className: 'tele-lp-search-inp',
      placeholder: '🔍 Tìm ngôn ngữ (Anh, Trung, Nhật, Pháp, Thái, Nga...)'
    });
    const listBox = el('div', { className: 'tele-lp-options-list' });
    const popover = el('div', { className: 'tele-lp-popover hidden' }, [searchInp, listBox]);

    let isOpen = false;
    function closePopover() {
      if (!isOpen) return;
      isOpen = false;
      popover.classList.add('hidden');
      triggerBtn.classList.remove('is-open');
    }

    function renderOptions(filterTxt = '') {
      const q = String(filterTxt || '').trim().toLowerCase();
      const pool = LIVE_PARALLEL_LANGUAGES.filter((item) => {
        if (!allowAll && item.group === 'global') return false;
        if (excludeId && item.id === excludeId) return false;
        if (!q) return true;
        return (
          item.nameVi.toLowerCase().includes(q) ||
          item.nativeName.toLowerCase().includes(q) ||
          item.id.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q)
        );
      });

      if (pool.length === 0) {
        listBox.replaceChildren(
          el('div', { className: 'tele-lp-empty-opt', text: 'Không tìm thấy ngôn ngữ phù hợp.' })
        );
        return;
      }

      const coreGroup = pool.filter((x) => x.group === 'core' || x.id === 'vi');
      const globalGroup = pool.filter((x) => x.group === 'global');
      const nodes = [];

      const buildOptBtn = (item) =>
        el('button', {
          type: 'button',
          className: `tele-lp-opt-item ${item.id === selectedId ? 'is-selected' : ''}`,
          onClick: (ev) => {
            ev.stopPropagation();
            closePopover();
            onSelect?.(item.id);
          }
        }, [
          buildLangFlagOrBadge(item),
          el('div', { className: 'tele-lp-opt-labels' }, [
            el('span', { className: 'tele-lp-opt-vi', text: item.nameVi }),
            el('span', { className: 'tele-lp-opt-native', text: item.nativeName })
          ]),
          item.id === selectedId ? el('span', { className: 'tele-lp-opt-check', text: '✓' }) : null
        ]);

      if (!q && coreGroup.length > 0 && globalGroup.length > 0) {
        nodes.push(el('div', { className: 'tele-lp-group-lbl', text: 'Ngôn ngữ trọng tâm' }));
        coreGroup.forEach((it) => nodes.push(buildOptBtn(it)));
        nodes.push(el('div', { className: 'tele-lp-group-lbl', text: 'Ngôn ngữ mở rộng toàn cầu' }));
        globalGroup.forEach((it) => nodes.push(buildOptBtn(it)));
      } else {
        pool.forEach((it) => nodes.push(buildOptBtn(it)));
      }
      listBox.replaceChildren(...nodes.filter(Boolean));
    }

    triggerBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (isOpen) {
        closePopover();
        return;
      }
      document.querySelectorAll('.tele-lp-popover:not(.hidden)').forEach((p) => p.classList.add('hidden'));
      isOpen = true;
      searchInp.value = '';
      renderOptions('');
      popover.classList.remove('hidden');
      triggerBtn.classList.add('is-open');
      setTimeout(() => searchInp.focus(), 20);
    });

    searchInp.addEventListener('click', (ev) => ev.stopPropagation());
    searchInp.addEventListener('input', () => renderOptions(searchInp.value));
    searchInp.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        closePopover();
      } else if (ev.key === 'Enter') {
        const firstOpt = listBox.querySelector('.tele-lp-opt-item');
        if (firstOpt) firstOpt.click();
      }
    });

    document.addEventListener('click', (ev) => {
      if (isOpen && !wrap.contains(ev.target)) {
        closePopover();
      }
    });

    wrap.append(triggerBtn, popover);
    return wrap;
  }

  function renderLiveParallelStudioView(modeSwitchBar) {
    if (!liveParallelState.targetLang) {
      liveParallelState.targetLang = getActiveTargetLang() || 'en';
    }
    if (liveParallelState.sourceLang === liveParallelState.targetLang) {
      liveParallelState.targetLang = liveParallelState.sourceLang === 'vi' ? (getActiveTargetLang() || 'en') : 'vi';
    }

    const srcMeta = getParallelLangEntry(liveParallelState.sourceLang || 'vi');
    const tgtMeta = getParallelLangEntry(liveParallelState.targetLang || 'en');

    let isImeComposing = false;
    let isSyncingScroll = false;

    const statusBadge = el('span', {
      className: 'tele-lp-status-pill is-ready',
      text: '⚡ Song song tức thì'
    });

    const srcStatsEl = el('span', {
      className: 'tele-lp-counter',
      text: '0 từ · 0 ký tự · 1 dòng'
    });

    const sourceTextarea = el('textarea', {
      className: 'tele-lp-textarea',
      rows: '10',
      spellcheck: 'false',
      placeholder: `Gõ ${srcMeta.nameVi} vào đây — bản dịch ${tgtMeta.nameVi} (${tgtMeta.nativeName}) sẽ hiện song song ngay lập tức theo từng dòng...`,
      value: liveParallelState.sourceText || ''
    });

    const outputContainer = el('div', {
      className: 'tele-lp-output-scroll',
      'aria-live': 'polite'
    });

    const copyFeedbackEl = el('span', {
      className: 'tele-lp-feedback-txt',
      text: ''
    });

    function showQuickFeedback(msg) {
      copyFeedbackEl.textContent = msg;
      setTimeout(() => {
        if (copyFeedbackEl.textContent === msg) copyFeedbackEl.textContent = '';
      }, 2000);
    }

    function updateSourceCounters() {
      const val = sourceTextarea.value || '';
      const charLen = val.length;
      const lineLen = val ? val.split('\n').length : 1;
      const wordLen = val.trim() ? tokenizeWords(val, srcMeta.id).length : 0;
      srcStatsEl.textContent = `${wordLen} từ · ${charLen} ký tự · ${lineLen} dòng`;
    }

    function getFullTranslatedString() {
      return (liveParallelState.translatedLines || []).join('\n').trim();
    }

    function renderParallelOutputDom(pendingMask = null) {
      const rawVal = sourceTextarea.value || '';
      if (!rawVal.trim()) {
        outputContainer.replaceChildren(
          el('div', { className: 'tele-lp-placeholder' }, [
            el('div', { className: 'tele-lp-placeholder-icon', text: '⚡' }),
            el('div', { className: 'tele-lp-placeholder-title', text: `Bản dịch ${tgtMeta.nameVi} (${tgtMeta.nativeName}) sẽ xuất hiện song song tại đây` }),
            el('div', { className: 'tele-lp-placeholder-sub', text: `Hỗ trợ đầy đủ bộ gõ Telex/VNI, giữ nguyên cấu trúc từng dòng (${srcMeta.nameVi} ➔ ${tgtMeta.nameVi}).` })
          ])
        );
        return;
      }

      const srcLines = rawVal.split('\n');
      const trLines = liveParallelState.translatedLines || [];

      if (liveParallelState.viewStyle === 'continuous') {
        const paragraphs = srcLines.map((sLine, idx) => {
          if (!sLine.trim()) return el('div', { className: 'tele-lp-cont-gap' });
          const tLine = trLines[idx];
          const isPending = pendingMask ? pendingMask[idx] : (tLine === undefined || tLine === null);
          return el('p', {
            className: `tele-lp-cont-para ${isPending ? 'is-pending' : ''}`,
            text: isPending && !tLine ? 'Đang dịch...' : (tLine || '')
          });
        });
        outputContainer.replaceChildren(el('div', { className: 'tele-lp-continuous-box' }, paragraphs));
        return;
      }

      const rows = srcLines.map((sLine, idx) => {
        const trimmedSrc = sLine.trim();
        if (!trimmedSrc) {
          return el('div', { className: 'tele-lp-line-row is-blank' }, [
            el('span', { className: 'tele-lp-line-num', text: String(idx + 1) }),
            el('div', { className: 'tele-lp-line-text', text: '\u00A0' })
          ]);
        }
        const tLine = trLines[idx];
        const isPending = pendingMask ? pendingMask[idx] : (!tLine && tLine !== '');
        const displayTxt = tLine ? tLine : (isPending ? '⏳ Đang dịch...' : '');

        return el('div', { className: `tele-lp-line-row ${isPending && !tLine ? 'is-pending' : ''}` }, [
          el('span', { className: 'tele-lp-line-num', text: String(idx + 1) }),
          el('div', { className: 'tele-lp-line-body' }, [
            el('div', { className: 'tele-lp-line-target', text: displayTxt }),
            el('div', { className: 'tele-lp-line-src-preview', text: trimmedSrc })
          ]),
          tLine
            ? el('div', { className: 'tele-lp-line-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'tele-lp-mini-icon-btn',
                  title: `Nghe dòng ${idx + 1} (${tgtMeta.nameVi})`,
                  text: '🔊',
                  onClick: () => speakText?.(tLine, 0.95, tgtMeta.ttsLang || tgtMeta.gtx)
                }),
                el('button', {
                  type: 'button',
                  className: 'tele-lp-mini-icon-btn',
                  title: 'Copy dòng này',
                  text: '📋',
                  onClick: async () => {
                    try {
                      await navigator.clipboard.writeText(tLine);
                      showQuickFeedback(`✓ Đã copy dòng ${idx + 1}`);
                    } catch {}
                  }
                }),
                onSaveVocabItem
                  ? el('button', {
                      type: 'button',
                      className: 'tele-lp-mini-icon-btn',
                      title: 'Lưu câu này vào Flashcard SM-2',
                      text: '⭐',
                      onClick: async (ev) => {
                        const saveLang = ['en', 'zh', 'ko', 'de', 'ja'].includes(tgtMeta.id) ? tgtMeta.id : getActiveTargetLang();
                        const wordVal = tgtMeta.id === 'vi' ? trimmedSrc : tLine;
                        const transVal = tgtMeta.id === 'vi' ? tLine : trimmedSrc;
                        await onSaveVocabItem({
                          word: wordVal,
                          translation: transVal,
                          context: wordVal,
                          cefrLevel: 'B1',
                          lang: saveLang,
                          deckId: `live_parallel_${saveLang}`,
                          deckName: `Dịch Song Song (${tgtMeta.nameVi})`
                        });
                        ev.currentTarget.textContent = '✓';
                        showQuickFeedback('✓ Đã lưu vào Flashcard SM-2');
                      }
                    })
                  : null
              ])
            : null
        ]);
      });

      outputContainer.replaceChildren(...rows.filter(Boolean));
    }

    async function executeParallelTranslationNow() {
      const currentText = sourceTextarea.value || '';
      liveParallelState.sourceText = currentText;
      if (!currentText.trim()) {
        liveReqSeq++;
        liveParallelState.translatedLines = [];
        statusBadge.className = 'tele-lp-status-pill is-ready';
        statusBadge.textContent = '⚡ Song song tức thì';
        renderParallelOutputDom();
        persistLiveParallelState();
        return;
      }

      const mySeq = ++liveReqSeq;
      const snap = getCachedLinesSnapshot(currentText, liveParallelState.sourceLang, liveParallelState.targetLang);
      const pendingMask = snap.lines.map((x) => x === null);

      // Update immediately with any 0ms LRU cache hits while pending lines resolve
      liveParallelState.translatedLines = snap.lines.map((x, idx) =>
        x !== null ? x : (liveParallelState.translatedLines[idx] || '')
      );

      if (snap.allHit) {
        statusBadge.className = 'tele-lp-status-pill is-cached';
        statusBadge.textContent = '✓ Khớp tức thì (0ms)';
        renderParallelOutputDom(null);
        persistLiveParallelState();
        return;
      }

      statusBadge.className = 'tele-lp-status-pill is-loading';
      statusBadge.textContent = '⏳ Đang dịch song song...';
      renderParallelOutputDom(pendingMask);

      const res = await translateLinesParallelAligned(
        currentText,
        liveParallelState.sourceLang,
        liveParallelState.targetLang
      );

      if (mySeq !== liveReqSeq) return; // Stale response discarded by Request Sequence Guard!

      liveParallelState.translatedLines = res.lines;
      statusBadge.className = 'tele-lp-status-pill is-done';
      statusBadge.textContent = `✓ Đã dịch song song (${tgtMeta.code})`;
      renderParallelOutputDom(null);
      persistLiveParallelState();
    }

    function scheduleParallelTranslate(delayMs = 260) {
      if (liveDebounceTimer) clearTimeout(liveDebounceTimer);
      const val = sourceTextarea.value || '';
      liveParallelState.sourceText = val;
      if (!val.trim()) {
        executeParallelTranslationNow();
        return;
      }
      // Show 0ms cached lines right away if available
      const snap = getCachedLinesSnapshot(val, liveParallelState.sourceLang, liveParallelState.targetLang);
      if (snap.allHit) {
        executeParallelTranslationNow();
        return;
      }
      statusBadge.className = 'tele-lp-status-pill is-typing';
      statusBadge.textContent = '✍️ Đang gõ...';
      liveDebounceTimer = setTimeout(() => {
        if (!isImeComposing) {
          executeParallelTranslationNow();
        }
      }, Math.max(0, delayMs));
    }

    // Vietnamese Telex/VNI IME Composition Guards
    sourceTextarea.addEventListener('compositionstart', () => {
      isImeComposing = true;
      if (liveDebounceTimer) clearTimeout(liveDebounceTimer);
    });

    sourceTextarea.addEventListener('compositionend', () => {
      isImeComposing = false;
      updateSourceCounters();
      scheduleParallelTranslate(140);
    });

    sourceTextarea.addEventListener('input', (ev) => {
      updateSourceCounters();
      if (isImeComposing || ev.isComposing) {
        liveParallelState.sourceText = sourceTextarea.value;
        return;
      }
      scheduleParallelTranslate(260);
    });

    // Synchronized proportional scroll between Left Textarea & Right Output
    sourceTextarea.addEventListener('scroll', () => {
      if (isSyncingScroll) return;
      isSyncingScroll = true;
      const maxSrc = sourceTextarea.scrollHeight - sourceTextarea.clientHeight;
      const maxOut = outputContainer.scrollHeight - outputContainer.clientHeight;
      if (maxSrc > 4 && maxOut > 4) {
        outputContainer.scrollTop = (sourceTextarea.scrollTop / maxSrc) * maxOut;
      }
      requestAnimationFrame(() => { isSyncingScroll = false; });
    });

    outputContainer.addEventListener('scroll', () => {
      if (isSyncingScroll) return;
      isSyncingScroll = true;
      const maxSrc = sourceTextarea.scrollHeight - sourceTextarea.clientHeight;
      const maxOut = outputContainer.scrollHeight - outputContainer.clientHeight;
      if (maxSrc > 4 && maxOut > 4) {
        sourceTextarea.scrollTop = (outputContainer.scrollTop / maxOut) * maxSrc;
      }
      requestAnimationFrame(() => { isSyncingScroll = false; });
    });

    const sourcePicker = createSearchableLangPicker({
      selectedId: liveParallelState.sourceLang || 'vi',
      allowAll: true,
      labelPrefix: 'Gõ',
      onSelect: (nextSrc) => {
        if (nextSrc === liveParallelState.targetLang) {
          liveParallelState.targetLang = liveParallelState.sourceLang;
        }
        liveParallelState.sourceLang = nextSrc;
        liveParallelState.translatedLines = [];
        persistLiveParallelState();
        render();
      }
    });

    const targetPicker = createSearchableLangPicker({
      selectedId: liveParallelState.targetLang || 'en',
      allowAll: true,
      labelPrefix: 'Dịch ra',
      onSelect: (nextTgt) => {
        if (nextTgt === liveParallelState.sourceLang) {
          liveParallelState.sourceLang = liveParallelState.targetLang;
        }
        liveParallelState.targetLang = nextTgt;
        liveParallelState.translatedLines = [];
        persistLiveParallelState();
        render();
      }
    });

    const swapBtn = el('button', {
      type: 'button',
      className: 'tele-lp-swap-btn',
      title: `Đảo chiều ngôn ngữ (${srcMeta.nameVi} ⇄ ${tgtMeta.nameVi})`,
      text: '⇄ Đảo chiều',
      onClick: () => {
        const prevSrc = liveParallelState.sourceLang;
        const prevTgt = liveParallelState.targetLang;
        const prevTranslated = getFullTranslatedString();
        liveParallelState.sourceLang = prevTgt;
        liveParallelState.targetLang = prevSrc;
        if (prevTranslated) {
          liveParallelState.sourceText = prevTranslated;
        }
        liveParallelState.translatedLines = [];
        persistLiveParallelState();
        render();
      }
    });

    const viewToggleBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      style: 'height:32px;padding:0 11px;font-size:12px;',
      title: 'Chuyển kiểu hiển thị khung phải: Khớp từng dòng hoặc Văn bản liền mạch',
      text: liveParallelState.viewStyle === 'continuous' ? '☰ Khớp từng dòng' : '¶ Văn bản liền',
      onClick: () => {
        liveParallelState.viewStyle = liveParallelState.viewStyle === 'continuous' ? 'aligned' : 'continuous';
        viewToggleBtn.textContent = liveParallelState.viewStyle === 'continuous' ? '☰ Khớp từng dòng' : '¶ Văn bản liền';
        renderParallelOutputDom(null);
        persistLiveParallelState();
      }
    });

    const topBar = el('div', { className: 'tele-lp-toolbar' }, [
      el('div', { className: 'tele-lp-lang-bar' }, [
        sourcePicker,
        swapBtn,
        targetPicker
      ]),
      el('div', { className: 'tele-lp-right-meta' }, [
        statusBadge,
        viewToggleBtn
      ])
    ]);

    const leftPane = el('div', { className: 'tele-lp-pane tele-lp-pane-source' }, [
      el('div', { className: 'tele-lp-pane-head' }, [
        el('div', { className: 'tele-lp-pane-title' }, [
          buildLangFlagOrBadge(srcMeta),
          el('strong', { text: `Khung nhập (${srcMeta.nameVi})` })
        ]),
        el('div', { className: 'tele-lp-pane-tools' }, [
          el('button', {
            type: 'button',
            className: 'tele-lp-tool-btn',
            title: `Nghe phát âm văn bản nguồn (${srcMeta.nameVi})`,
            text: '🔊 Nghe',
            onClick: () => {
              const txt = sourceTextarea.value.trim();
              if (txt) speakText?.(txt, 0.96, srcMeta.ttsLang || srcMeta.gtx);
            }
          }),
          el('button', {
            type: 'button',
            className: 'tele-lp-tool-btn',
            title: 'Dán văn bản từ bộ nhớ tạm',
            text: '📋 Dán',
            onClick: async () => {
              try {
                const clip = await navigator.clipboard.readText();
                if (clip) {
                  sourceTextarea.value = clip;
                  updateSourceCounters();
                  scheduleParallelTranslate(40);
                  sourceTextarea.focus();
                }
              } catch {}
            }
          }),
          el('button', {
            type: 'button',
            className: 'tele-lp-tool-btn danger',
            title: 'Xóa sạch nội dung hai khung ngay lập tức',
            text: '✕ Xóa nhanh',
            onClick: () => {
              if (liveDebounceTimer) clearTimeout(liveDebounceTimer);
              sourceTextarea.value = '';
              updateSourceCounters();
              executeParallelTranslationNow();
              sourceTextarea.focus();
            }
          })
        ])
      ]),
      sourceTextarea,
      el('div', { className: 'tele-lp-pane-foot' }, [
        srcStatsEl,
        el('span', { className: 'tele-lp-hint-note', text: 'Gõ tới đâu dịch song song tới đó • Enter xuống dòng khớp 1:1' })
      ])
    ]);

    const rightPane = el('div', { className: 'tele-lp-pane tele-lp-pane-target' }, [
      el('div', { className: 'tele-lp-pane-head' }, [
        el('div', { className: 'tele-lp-pane-title' }, [
          buildLangFlagOrBadge(tgtMeta),
          el('strong', { text: `${tgtMeta.nameVi} (${tgtMeta.nativeName})` })
        ]),
        el('div', { className: 'tele-lp-pane-tools' }, [
          copyFeedbackEl,
          el('button', {
            type: 'button',
            className: 'tele-lp-tool-btn primary',
            title: 'Sao chép toàn bộ bản dịch',
            text: '📋 Copy',
            onClick: async () => {
              const full = getFullTranslatedString();
              if (!full) return;
              try {
                await navigator.clipboard.writeText(full);
                showQuickFeedback('✓ Đã copy bản dịch!');
              } catch {}
            }
          }),
          el('button', {
            type: 'button',
            className: 'tele-lp-tool-btn',
            title: `Nghe phát âm toàn bộ bản dịch (${tgtMeta.nameVi})`,
            text: '🔊 Nghe phát âm',
            onClick: () => {
              const full = getFullTranslatedString();
              if (full) speakText?.(full, 0.95, tgtMeta.ttsLang || tgtMeta.gtx);
            }
          }),
          onSaveVocabItem
            ? el('button', {
                type: 'button',
                className: 'tele-lp-tool-btn',
                title: 'Lưu bản dịch hiện tại vào kho thẻ Flashcard SM-2',
                text: '⭐ Lưu Flashcard',
                onClick: async () => {
                  const srcClean = (sourceTextarea.value || '').trim();
                  const tgtClean = getFullTranslatedString();
                  if (!srcClean || !tgtClean) return;
                  const firstSrc = srcClean.split('\n').find((l) => l.trim())?.trim() || srcClean;
                  const firstTgt = tgtClean.split('\n').find((l) => l.trim())?.trim() || tgtClean;
                  const saveLang = ['en', 'zh', 'ko', 'de', 'ja'].includes(tgtMeta.id) ? tgtMeta.id : getActiveTargetLang();
                  const wordVal = tgtMeta.id === 'vi' ? firstSrc : firstTgt;
                  const transVal = tgtMeta.id === 'vi' ? firstTgt : firstSrc;
                  await onSaveVocabItem({
                    word: wordVal.slice(0, 180),
                    translation: transVal.slice(0, 220),
                    context: (tgtMeta.id === 'vi' ? srcClean : tgtClean).slice(0, 320),
                    cefrLevel: 'B1',
                    lang: saveLang,
                    deckId: `live_parallel_${saveLang}`,
                    deckName: `Dịch Song Song (${tgtMeta.nameVi})`
                  });
                  showQuickFeedback('✓ Đã lưu vào SM-2!');
                }
              })
            : null
        ])
      ]),
      outputContainer,
      el('div', { className: 'tele-lp-pane-foot' }, [
        el('span', { className: 'tele-lp-hint-note', text: 'Di chuột vào từng dòng để Nghe / Copy / Lưu riêng câu đó vào SM-2' })
      ])
    ]);

    updateSourceCounters();
    renderParallelOutputDom(null);

    // If sourceText exists on mount/language-change and translatedLines are empty or mismatched, translate immediately!
    if (sourceTextarea.value.trim()) {
      const srcLineCount = sourceTextarea.value.split('\n').length;
      const hasAnyTranslation = (liveParallelState.translatedLines || []).some((x) => String(x || '').trim());
      if (!hasAnyTranslation || liveParallelState.translatedLines.length !== srcLineCount) {
        setTimeout(() => executeParallelTranslationNow(), 15);
      }
    }

    return el('div', { style: 'display:flex;flex-direction:column;gap:16px;' }, [
      modeSwitchBar,
      el('div', { className: 'tele-panel-card tele-live-parallel-card' }, [
        topBar,
        el('div', { className: 'tele-lp-split-grid' }, [leftPane, rightPane])
      ])
    ]);
  }

  function renderParaphraseStudioView(modeSwitchBar) {
    const lang = getActiveTargetLang();
    const langMeta = getLangMeta(lang);
    const rubricMeta = getWritingRubricMetaForLang(lang);
    const bucket = getLangBucket(lang);
    const drills = getParaphraseDrillsForLang(lang);
    const drill = drills[paraIndex % drills.length];
    const activeOriginal = customParaSource.trim() || drill.originalEn;
    const savedDraft = paraDraft || bucket.paraDrafts?.[drill.id] || '';
    const customInp = el('input', {
      type: 'text',
      className: 'form-control',
      placeholder: `Hoặc dán bất kỳ câu ${langMeta.nameVi} nào bạn muốn luyện viết lại nâng cấp vào đây...`,
      value: customParaSource
    });
    customInp.addEventListener('input', () => {
      customParaSource = customInp.value;
    });
    const area = el('textarea', {
      className: 'tele-lined-writing-pad',
      rows: '4',
      placeholder: `Viết lại câu ${langMeta.nameVi} phía trên bằng từ đồng nghĩa hoặc cấu trúc ngữ pháp mới mà giữ nguyên nghĩa gốc...`,
      value: savedDraft
    });
    area.addEventListener('input', () => {
      paraDraft = area.value;
      if (!customParaSource.trim()) {
        bucket.paraDrafts = { ...(bucket.paraDrafts || {}), [drill.id]: area.value };
        saveState();
      }
    });
    const gradeParaphraseNow = (withAI = false) => {
      const draft = area.value.trim();
      if (!draft) {
        area.focus();
        return;
      }
      const refModel = customParaSource.trim() ? customParaSource.trim() : drill.models[0];
      paraEvalResult = evaluateFourCriteriaLocally({
        userDraft: draft,
        modelText: refModel,
        usedHintsCount: 2,
        totalHints: 3,
        isParaphrase: true,
        originalEn: activeOriginal,
        lang
      });
      if (!customParaSource.trim() && paraEvalResult.score >= 72) {
        bucket.completedParaIds = Array.from(new Set([...(bucket.completedParaIds || []), drill.id]));
        saveState();
        onAwardXp?.(20);
      }
      if (withAI && typeof chrome !== 'undefined' && chrome.runtime?.id) {
        paraAiLoading = true;
        render();
        chrome.runtime.sendMessage(
          {
            type: 'AI_EVALUATE_WRITING_PASSAGE',
            isParaphrase: true,
            topicTitle: `Viết lại câu (${drill.level}): ${drill.technique}`,
            vietnameseSource: customParaSource.trim() ? activeOriginal : `${activeOriginal} (${drill.meaningVi})`,
            modelAnswer: drill.models.join(' / '),
            userPassage: draft,
            targetLanguage: langMeta.nameVi,
            studyLanguage: lang,
            level: drill.level
          },
          (resp) => {
            paraAiLoading = false;
            if (resp?.ok) paraAiResult = resp;
            render();
          }
        );
        return;
      }
      render();
    };
    return el('div', { style: 'display:flex;flex-direction:column;gap:16px;' }, [
      modeSwitchBar,
      el('div', { className: 'tele-panel-card', style: 'padding:22px;display:flex;flex-direction:column;gap:16px;' }, [
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
          el('div', {}, [
            el('div', { className: 'tele-card-kicker', text: `STUDIO VIẾT LẠI CÂU (${langMeta.nameVi.toUpperCase()}) · BÀI ${(paraIndex % drills.length) + 1}/${drills.length}` }),
            el('h3', { style: 'font-size:18.5px;margin-top:2px;', text: `${drill.level} · ${drill.technique}` })
          ]),
          el('div', { style: 'display:flex;gap:8px;' }, [
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: '← Câu trước',
              onClick: () => {
                customParaSource = '';
                paraIndex = (paraIndex - 1 + drills.length) % drills.length;
                paraDraft = bucket.paraDrafts?.[drills[paraIndex].id] || '';
                paraEvalResult = null;
                paraAiResult = null;
                render();
              }
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: 'Câu tiếp →',
              onClick: () => {
                customParaSource = '';
                paraIndex = (paraIndex + 1) % drills.length;
                paraDraft = bucket.paraDrafts?.[drills[paraIndex].id] || '';
                paraEvalResult = null;
                paraAiResult = null;
                render();
              }
            })
          ])
        ]),
        customInp,
        el('div', {
          style: 'padding:16px 18px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;flex-direction:column;gap:6px;'
        }, [
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;' }, [
            el('span', { className: 'pill-badge emerald', text: `Câu gốc ${langMeta.nameVi} cần viết lại` }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:28px;padding:0 10px;font-size:12px;',
              text: '🔊 Nghe câu gốc',
              onClick: () => speakText?.(activeOriginal, 0.92, langMeta.ttsLang || lang)
            })
          ]),
          el('div', { style: 'font-size:16.5px;font-weight:750;color:var(--text);margin-top:2px;', text: activeOriginal }),
          !customParaSource.trim()
            ? el('div', { style: 'font-size:13px;color:var(--muted);', text: `Nghĩa: ${drill.meaningVi}` })
            : null,
          !customParaSource.trim()
            ? el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;' },
                drill.hints.map((h) =>
                  el('button', {
                    type: 'button',
                    className: 'outline-action-btn',
                    style: 'height:27px;padding:0 10px;font-size:12px;',
                    text: `+ ${h}`,
                    onClick: () => {
                      const needSpace = !isCjkLang(lang) && area.value && !/\s$/.test(area.value);
                      const prefix = needSpace ? ' ' : '';
                      area.value += prefix + stripHintAnnotation(h.split('/')[0], lang);
                      paraDraft = area.value;
                      area.focus();
                    }
                  })
                )
              )
            : null
        ]),
        area,
        el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;' }, [
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            text: `✓ ${rubricMeta.btnLabel} & Xem câu mẫu`,
            onClick: () => gradeParaphraseNow(false)
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            disabled: paraAiLoading,
            text: paraAiLoading ? '⏳ AI đang chấm...' : '✨ Chấm sâu bằng AI Coach',
            onClick: () => gradeParaphraseNow(true)
          })
        ]),
        paraEvalResult
          ? el('div', { style: 'display:flex;flex-direction:column;gap:12px;' }, [
              renderIeltsFourCriteriaCard(paraEvalResult, paraAiResult, onSaveVocabItem, lang),
              !customParaSource.trim()
                ? el('div', {
                    style: 'padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px;'
                  }, [
                    el('strong', { style: 'font-size:14px;color:var(--text);', text: `Các bản Viết lại Mẫu (${langMeta.nameVi}):` }),
                    ...drill.models.map((m) =>
                      el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:14px;color:var(--emerald);font-weight:600;' }, [
                        el('span', { text: `• ${m}` }),
                        el('button', {
                          type: 'button',
                          className: 'outline-action-btn',
                          style: 'height:26px;padding:0 9px;font-size:11.5px;flex-shrink:0;',
                          text: '🔊 Nghe',
                          onClick: () => speakText?.(m, 0.92, langMeta.ttsLang || lang)
                        })
                      ])
                    )
                  ])
                : null
            ])
          : null
      ])
    ]);
  }
  function render() {
    if (!rootMount) return;
    syncActiveLangCursor();
    const lang = getActiveTargetLang();
    const langMeta = getLangMeta(lang);
    const rubricMeta = getWritingRubricMetaForLang(lang);
    const bucket = getLangBucket(lang);
    const groups = getLevelGroupsForLang(lang);
    const drills = getParaphraseDrillsForLang(lang);
    const allLessons = getAllLessons(lang);
    const lesson = allLessons.find((l) => l.num === currentLessonNum) || allLessons[0];
    if (lesson && !groups.some((g) => g.id === activeLevel)) {
      activeLevel = lesson.level;
    }
    const completedSet = new Set(bucket.completedNums || []);
    const doneTotal = (bucket.completedNums || []).length;
    const pairLabel = langMeta.pairLabelViToTarget || `Việt → ${langMeta.nameVi}`;
    const modeSwitchBar = el('div', {
      style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:4px;'
    }, [
      el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${studioMode === 'translate' ? 'active' : ''}`,
          text: `✍️ Luyện dịch ${pairLabel} (${doneTotal}/${allLessons.length} bài)`,
          onClick: () => { studioMode = 'translate'; render(); }
        }),
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${studioMode === 'live_parallel' ? 'active' : ''}`,
          text: '⚡ Dịch Song Song (Real-time)',
          onClick: () => { studioMode = 'live_parallel'; render(); }
        }),
        el('button', {
          type: 'button',
          className: `tele-filter-pill ${studioMode === 'paraphrase' ? 'active' : ''}`,
          text: `🔄 Luyện viết lại câu — ${langMeta.nameVi} (${(bucket.completedParaIds || []).length}/${drills.length})`,
          onClick: () => { studioMode = 'paraphrase'; render(); }
        })
      ]),
      studioMode === 'translate'
        ? el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: showGuide ? 'Ẩn hướng dẫn' : 'Hướng dẫn 5 bước',
              onClick: () => { showGuide = !showGuide; saveState(); render(); }
            }),
            el('button', {
              type: 'button',
              className: 'outline-action-btn',
              text: '+ Tạo đề mới',
              onClick: openCreateCustomTopicModal
            })
          ])
        : null
    ]);
    if (studioMode === 'live_parallel') {
      rootMount.replaceChildren(renderLiveParallelStudioView(modeSwitchBar));
      return;
    }
    if (studioMode === 'paraphrase') {
      rootMount.replaceChildren(renderParaphraseStudioView(modeSwitchBar));
      return;
    }
    let guideCard = null;
    if (showGuide) {
      guideCard = el('div', { className: 'tele-writing-guide-card' }, [
        el('div', { className: 'tele-writing-guide-cols' }, [
          el('div', {}, [
            el('h4', { className: 'tele-guide-heading', text: 'Cách dùng phương pháp luyện viết hiệu quả' }),
            el('ol', { className: 'tele-guide-steps-list' }, [
              el('li', {}, ['Mỗi ngày làm ', el('strong', { text: '1 bài' }), `, đi lần lượt từ sơ cấp lên nâng cao (${langMeta.nameVi}).`]),
              el('li', {}, ['Đọc đoạn tiếng Việt, dùng ', el('strong', { text: 'Từ gợi ý' }), ` bên dưới và tự viết bản ${langMeta.nameVi} vào các dòng kẻ.`]),
              el('li', {}, ['Làm xong mới mở phần ', el('strong', { text: `${rubricMeta.btnLabel} & Đáp Án Mẫu` }), ' để đối chiếu và nâng cấp từ vựng.']),
              el('li', {}, ['Đọc to bản đáp án ', el('strong', { text: '2–3 lần' }), ' cho quen miệng và nhớ nhịp câu tự nhiên.']),
              el('li', {}, ['Đáp án là bản mẫu: câu của bạn khác nhưng ', el('strong', { text: 'đúng nghĩa, đúng ngữ pháp' }), ' thì vẫn tính là đúng.'])
            ])
          ]),
          el('div', { className: 'tele-guide-levels-box' }, [
            el('h4', { className: 'tele-guide-heading', text: `Nội dung lộ trình ${allLessons.length} bài ${langMeta.nameVi}` }),
            ...groups.map((lg) =>
              el('div', {
                className: `tele-guide-lvl-item ${activeLevel === lg.id ? 'active' : ''}`,
                onClick: () => {
                  activeLevel = lg.id;
                  const firstInTier = allLessons.find((x) => x.level === lg.id);
                  if (firstInTier) selectLesson(firstInTier.num);
                }
              }, [
                el('strong', { text: `${lg.label}: ` }),
                el('span', { text: lg.grammarSummary })
              ])
            )
          ])
        ])
      ]);
    }
    const levelSwitch = el('div', { className: 'tele-pill-group' },
      groups.map((lg) => {
        const tierLessons = allLessons.filter((x) => x.level === lg.id);
        const tierDone = tierLessons.filter((x) => completedSet.has(x.num)).length;
        return el('button', {
          type: 'button',
          className: `tele-filter-pill ${activeLevel === lg.id ? 'active' : ''}`,
          text: `${lg.label} (${tierDone}/${tierLessons.length})`,
          onClick: () => {
            activeLevel = lg.id;
            const inTier = tierLessons.find((x) => x.num === currentLessonNum) || (lang === 'en' && lg.id === 'A2' ? tierLessons.find((x) => x.num === 36) : tierLessons[0]);
            if (inTier) selectLesson(inTier.num);
          }
        });
      })
    );
    const availableTopics = Array.from(new Set(allLessons.map((x) => x.topic).filter(Boolean)));
    if (activeTopicFilter !== 'ALL' && !availableTopics.includes(activeTopicFilter)) {
      activeTopicFilter = 'ALL';
    }
    const tierLessons = allLessons.filter((x) => x.level === activeLevel && (activeTopicFilter === 'ALL' || x.topic === activeTopicFilter));
    const safeTierLessons = tierLessons.length ? tierLessons : allLessons.filter((x) => x.level === activeLevel);
    const finalSelectLessons = safeTierLessons.length ? safeTierLessons : allLessons;
    const topicFilterStrip = availableTopics.length > 0
      ? el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;width:100%;padding-top:6px;border-top:1px dashed var(--border);' }, [
          el('span', { style: 'font-size:11.5px;font-weight:700;color:var(--muted);align-self:center;margin-right:2px;', text: 'Chủ đề:' }),
          ...[['ALL', 'Tất cả chủ đề'], ...availableTopics.map((tp) => [tp, tp])].map(([tk, tlbl]) =>
            el('button', {
              type: 'button',
              className: `tele-filter-pill ${activeTopicFilter === tk ? 'active' : ''}`,
              style: 'font-size:11.5px;padding:4px 10px;',
              text: tlbl,
              onClick: () => {
                activeTopicFilter = tk;
                const matchInTier = allLessons.find((x) => x.level === activeLevel && (tk === 'ALL' || x.topic === tk))
                  || allLessons.find((x) => tk === 'ALL' || x.topic === tk);
                if (matchInTier) selectLesson(matchInTier.num);
                else render();
              }
            })
          )
        ])
      : null;
    const topicSelect = el('select', { className: 'quick-world-select', style: 'min-width:270px;' },
      finalSelectLessons.map((tl) =>
        el('option', {
          value: String(tl.num),
          text: `${completedSet.has(tl.num) ? '✓ ' : ''}Bài ${tl.num}: ${tl.title}${tl.topic ? ' (' + tl.topic + ')' : ''}`
        })
      )
    );
    topicSelect.value = String(lesson.num);
    topicSelect.addEventListener('change', () => selectLesson(Number(topicSelect.value)));
    const prevBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      disabled: lesson.num <= 1,
      text: '← Bài trước',
      onClick: () => selectLesson(Math.max(1, lesson.num - 1))
    });
    const nextBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      disabled: lesson.num >= allLessons.length,
      text: 'Bài tiếp →',
      onClick: () => selectLesson(Math.min(allLessons.length, lesson.num + 1))
    });
    const navToolbar = el('div', { className: 'tele-reader-toolbar-card', style: 'flex-wrap:wrap;' }, [
      levelSwitch,
      el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [prevBtn, topicSelect, nextBtn]),
      topicFilterStrip
    ]);
    const currentDraft = bucket.drafts[lesson.num] || '';
    const draftLower = currentDraft.toLowerCase();
    let usedHintsCount = 0;
    const activeHintsList = lesson.hints || [];
    const matchHintInDraft = (draftText, targetHint) => {
      const cleanT = stripHintAnnotation(targetHint, lang).toLowerCase();
      if (!cleanT) return false;
      if (draftText.includes(cleanT)) return true;
      if (isCjkLang(lang)) {
        const stem = cleanT.slice(0, Math.min(2, cleanT.length));
        return stem.length >= 1 && draftText.includes(stem);
      }
      const rootStem = cleanT.split(/\s+/)[0]?.slice(0, 4) || cleanT;
      return rootStem.length >= 3 && draftText.includes(rootStem);
    };
    const hintCells = activeHintsList.map(([viHint, enHint]) => {
      const isUsed = matchHintInDraft(draftLower, enHint);
      if (isUsed) usedHintsCount++;
      return el(
        'button',
        {
          type: 'button',
          className: `tele-hint-pair-cell ${isUsed ? 'is-used' : ''}`,
          title: 'Bấm để nghe phát âm & chèn gợi ý vào vị trí con trỏ',
          onClick: () => {
            const cleanSpeak = stripHintAnnotation(enHint, lang);
            speakText?.(cleanSpeak, 0.92, langMeta.ttsLang || lang);
            if (linedTextarea) {
              const start = linedTextarea.selectionStart ?? linedTextarea.value.length;
              const end = linedTextarea.selectionEnd ?? linedTextarea.value.length;
              const needSpace = !isCjkLang(lang) && start > 0 && !/\s$/.test(linedTextarea.value.slice(0, start));
              const prefix = needSpace ? ' ' : '';
              const insertTxt = prefix + cleanSpeak;
              linedTextarea.value = linedTextarea.value.slice(0, start) + insertTxt + linedTextarea.value.slice(end);
              bucket.drafts[lesson.num] = linedTextarea.value;
              saveState();
              linedTextarea.focus();
              updateHintHighlightsLive();
            }
          }
        },
        [
          el('span', { className: 'tele-hint-vi', text: `${viHint}: ` }),
          el('em', { className: 'tele-hint-en', text: enHint }),
          isUsed ? el('span', { className: 'tele-hint-check', text: '✓' }) : null
        ]
      );
    });
    const hintsGridEl = el('div', { className: 'tele-hints-3col-grid' }, hintCells);
    const hintCounterBadge = el('span', {
      className: 'pill-badge teal',
      text: `Đã dùng ${usedHintsCount}/${activeHintsList.length} từ gợi ý`
    });
    const linedTextarea = el('textarea', {
      className: 'tele-lined-writing-pad',
      rows: '7',
      placeholder: `Tự viết bản dịch ${langMeta.nameVi} của bạn vào các dòng kẻ tại đây...`,
      value: currentDraft
    });
    const unitName = isCjkLang(lang) ? 'đơn vị từ/chữ' : 'từ';
    const wordCountBadge = el('span', {
      style: 'font-size:12px;color:var(--muted);font-weight:600;',
      text: `${tokenizeWords(currentDraft, lang).length} ${unitName} · ${splitSentences(currentDraft).length} câu`
    });
    function updateHintHighlightsLive() {
      const valLow = linedTextarea.value.toLowerCase();
      let cnt = 0;
      const cells = hintsGridEl.querySelectorAll('.tele-hint-pair-cell');
      activeHintsList.forEach(([_, enHint], idx) => {
        const used = matchHintInDraft(valLow, enHint);
        if (used) cnt++;
        if (cells[idx]) cells[idx].classList.toggle('is-used', Boolean(used));
      });
      hintCounterBadge.textContent = `Đã dùng ${cnt}/${activeHintsList.length} từ gợi ý`;
      wordCountBadge.textContent = `${tokenizeWords(linedTextarea.value, lang).length} ${unitName} · ${splitSentences(linedTextarea.value).length} câu`;
      return cnt;
    }
    linedTextarea.addEventListener('input', () => {
      bucket.drafts[lesson.num] = linedTextarea.value;
      updateHintHighlightsLive();
      saveState();
    });
    const checkAndUnlockBtn = el('button', {
      type: 'button',
      className: 'emerald-action-btn',
      text: answerUnlocked ? `Cập nhật ${rubricMeta.btnLabel}` : `Làm xong → ${rubricMeta.btnLabel} & Xem Đáp Án`,
      onClick: () => {
        const draft = linedTextarea.value.trim();
        const minLen = isCjkLang(lang) ? 5 : 12;
        if (draft.length < minLen) {
          if (!confirm('Bạn mới viết khá ngắn. Tự viết hết đoạn trước khi xem đáp án sẽ nhớ lâu gấp 3 lần! Bạn vẫn muốn mở chấm điểm ngay?')) {
            linedTextarea.focus();
            return;
          }
        }
        const usedCnt = updateHintHighlightsLive();
        localEvalResult = evaluatePassageLocally(draft, lesson, usedCnt, lang);
        answerUnlocked = true;
        render();
      }
    });
    const aiCheckBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      text: aiGradingLoading ? 'Đang chấm 4 tiêu chí bằng AI...' : '✨ Chấm chi tiết 4 tiêu chí bằng AI Coach',
      disabled: aiGradingLoading,
      onClick: () => {
        const draft = linedTextarea.value.trim();
        if (!draft) {
          linedTextarea.focus();
          return;
        }
        aiGradingLoading = true;
        answerUnlocked = true;
        localEvalResult = evaluatePassageLocally(draft, lesson, updateHintHighlightsLive(), lang);
        render();
        chrome.runtime.sendMessage(
          {
            type: 'AI_EVALUATE_WRITING_PASSAGE',
            topicTitle: `Chủ Đề ${lesson.num}: ${lesson.title}`,
            vietnameseSource: lesson.vi,
            modelAnswer: lesson.en,
            userPassage: draft,
            targetLanguage: langMeta.nameVi,
            studyLanguage: lang,
            level: lesson.level
          },
          (resp) => {
            aiGradingLoading = false;
            if (resp?.ok) {
              aiGradingResult = resp;
            } else {
              aiGradingResult = {
                score: localEvalResult?.score || 78,
                summaryVi: resp?.error || localEvalResult?.verdictVi || `Đã chấm cục bộ theo 4 tiêu chí (${langMeta.nameVi}).`,
                corrections: []
              };
            }
            render();
          }
        );
      }
    });
    const saveAllHintsBtn = el('button', {
      type: 'button',
      className: 'outline-action-btn',
      text: '+ Lưu từ gợi ý vào SM-2',
      onClick: async (ev) => {
        const firstSent = splitSentences(lesson.en)[0] || lesson.en;
        for (const [viH, enH] of lesson.hints || []) {
          const parenMatch = String(enH).match(/\(([^)]+)\)/);
          await onSaveVocabItem?.({
            word: stripHintAnnotation(enH, lang),
            phonetic: parenMatch ? parenMatch[1] : '',
            translation: viH,
            cefrLevel: lesson.level,
            lang,
            context: firstSent,
            deckId: `writing_${lang}_${String(lesson.level).toLowerCase().replace(/[^a-z0-9]+/g, '')}`,
            deckName: `Từ vựng Luyện viết ${langMeta.nameVi} (${lesson.level})`,
            imageUrl: lesson.photo
          });
        }
        ev.currentTarget.textContent = '✓ Đã lưu vào Kho Thẻ SM-2!';
      }
    });
    let answerReviewSection = null;
    if (answerUnlocked) {
      const displayModel = lesson.en;
      const userSents = splitSentences(linedTextarea.value);
      const modelSents = splitSentences(displayModel);
      const maxLen = Math.max(userSents.length, modelSents.length);
      const diffRows = [];
      for (let i = 0; i < maxLen; i++) {
        diffRows.push(
          buildSentenceDiffDom(userSents[i] || '', modelSents[i] || '', i, (txt) => speakText?.(txt, 0.94, langMeta.ttsLang || lang), lang)
        );
      }
      const readCount = Number(bucket.readAloudCounts[lesson.num]) || 0;
      const readTrackerBtn = el('button', {
        type: 'button',
        className: readCount >= 3 ? 'emerald-action-btn' : 'outline-action-btn',
        text: `🔊 Nghe & Đọc to bản mẫu (${Math.min(3, readCount)}/3 lần)`,
        onClick: async () => {
          speakText?.(displayModel, 0.92, langMeta.ttsLang || lang);
          bucket.readAloudCounts[lesson.num] = readCount + 1;
          if (bucket.readAloudCounts[lesson.num] >= 2 && !completedSet.has(lesson.num)) {
            bucket.completedNums = [...new Set([...(bucket.completedNums || []), lesson.num])];
            await onAwardXp?.(30);
          }
          await saveState();
          render();
        }
      });
      const markCompleteBtn = el('button', {
        type: 'button',
        className: completedSet.has(lesson.num) ? 'emerald-action-btn' : 'outline-action-btn',
        text: completedSet.has(lesson.num) ? '✓ Đã hoàn thành bài này' : 'Đánh dấu Hoàn thành bài (+30 XP)',
        onClick: async () => {
          if (!completedSet.has(lesson.num)) {
            bucket.completedNums = [...new Set([...(bucket.completedNums || []), lesson.num])];
            await onAwardXp?.(30);
            await saveState();
            render();
          }
        }
      });
      const rewriteArea = el('textarea', {
        className: 'tele-lined-writing-pad compact',
        rows: '3',
        placeholder: `Bước 3: Viết lại các câu ${langMeta.nameVi} bạn vừa sửa lỗi hoặc nâng cấp vào đây để ghi nhớ sâu...`,
        value: bucket.rewrites[lesson.num] || ''
      });
      rewriteArea.addEventListener('input', () => {
        bucket.rewrites[lesson.num] = rewriteArea.value;
        saveState();
      });
      answerReviewSection = el('div', { className: 'tele-writing-answer-panel' }, [
        renderIeltsFourCriteriaCard(localEvalResult, aiGradingResult, onSaveVocabItem, lang),
        localEvalResult
          ? el('div', { className: 'tele-writing-score-banner' }, [
              el('div', {}, [
                el('p', { style: 'font-size:13.5px;color:var(--text-soft);', text: aiGradingResult?.summaryVi || localEvalResult.verdictVi }),
                localEvalResult.grammarIssues?.length
                  ? el('ul', { style: 'margin-top:6px;padding-left:18px;font-size:12.5px;color:#B45309;' },
                      localEvalResult.grammarIssues.map((iss) => el('li', { text: iss }))
                    )
                  : null
              ]),
              el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [readTrackerBtn, markCompleteBtn])
            ])
          : null,
        aiGradingResult?.corrections?.length
          ? el('div', { className: 'tele-ai-feedback-card' }, [
              el('strong', { style: 'color:var(--emerald);', text: 'Góp ý chỉnh sửa từng điểm từ Gia sư AI:' }),
              ...aiGradingResult.corrections.map((c) =>
                el('div', { style: 'font-size:13px;line-height:1.5;' }, [
                  el('span', { style: 'text-decoration:underline wavy #DC2626;margin-right:6px;', text: c.original || '' }),
                  el('strong', { style: 'color:var(--emerald);', text: `→ ${c.better || ''}` }),
                  c.reasonVi ? el('span', { style: 'color:var(--muted);', text: ` (${c.reasonVi})` }) : null
                ])
              )
            ])
          : null,
        el('div', { className: 'tele-model-answer-sheet' }, [
          el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;' }, [
            el('strong', { style: 'font-size:15px;color:var(--text);', text: `Đáp Án Mẫu Tham Khảo (${langMeta.nameVi})` }),
            el('span', { style: 'font-size:12px;color:var(--muted);', text: 'Câu của bạn khác bản mẫu nhưng đúng nghĩa & ngữ pháp vẫn tính là đúng!' })
          ]),
          el('p', { className: 'tele-model-answer-paragraph', text: displayModel })
        ]),
        el('div', { style: 'display:flex;flex-direction:column;gap:8px;' }, [
          el('strong', { style: 'font-size:14px;color:var(--text);', text: 'Đối chiếu từng câu:' }),
          ...diffRows
        ]),
        el('div', { style: 'display:flex;flex-direction:column;gap:6px;margin-top:6px;' }, [
          el('label', { className: 'form-label', text: `Ô Viết Lại Câu Đúng / Nâng Cấp Diễn Đạt (${langMeta.nameVi})` }),
          rewriteArea
        ])
      ]);
    }
    const paperSheet = el('div', { className: 'tele-editorial-worksheet' }, [
      el('div', { className: 'tele-worksheet-top-banner' }, [
        el('div', { className: 'tele-worksheet-title-block' }, [
          el('div', { style: 'display:flex;gap:8px;align-items:center;justify-content:flex-start;margin-bottom:8px;flex-wrap:wrap;' }, [
            el('span', { className: 'pill-badge emerald', text: `${lesson.level} · Bài ${lesson.num}/${allLessons.length}` }),
            lesson.topic ? el('span', { className: 'pill-badge purple', text: lesson.topic }) : null,
            hintCounterBadge
          ]),
          el('h2', { className: 'tele-worksheet-main-title', text: `Bài ${lesson.num}: ${lesson.title}` })
        ]),
        lesson.photo
          ? el('div', { className: 'tele-worksheet-photo-frame' }, [
              el('img', { src: lesson.photo, alt: lesson.title, loading: 'lazy' })
            ])
          : null
      ]),
      el('div', { className: 'tele-worksheet-vi-section' }, [
        el('div', { className: 'tele-worksheet-sec-lbl', text: 'Tiếng Việt:' }),
        el('p', { className: 'tele-worksheet-vi-text', text: lesson.vi })
      ]),
      (lesson.hints && lesson.hints.length > 0)
        ? el('div', { className: 'tele-worksheet-hints-section' }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;' }, [
              el('span', { className: 'tele-worksheet-sec-lbl', style: 'margin-bottom:0;', text: 'Từ gợi ý (Bấm để nghe & chèn nhanh):' }),
              saveAllHintsBtn
            ]),
            hintsGridEl
          ])
        : null,
      el('div', { className: 'tele-worksheet-editor-section' }, [
        el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;' }, [
          el('label', { className: 'tele-worksheet-sec-lbl', style: 'margin-bottom:0;', text: `Bản viết ${langMeta.nameVi} của bạn:` }),
          wordCountBadge
        ]),
        linedTextarea,
        el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;' }, [
          checkAndUnlockBtn,
          aiCheckBtn
        ])
      ]),
      answerReviewSection
    ]);
    rootMount.replaceChildren(...[modeSwitchBar, guideCard, navToolbar, paperSheet].filter(Boolean));
  }
  return {
    mount: async (container, initialTab = '') => {
      rootMount = container;
      if (initialTab === 'paraphrase' || initialTab === 'translate' || initialTab === 'live_parallel') studioMode = initialTab;
      await loadState();
      render();
    },
    setMode: (m) => {
      studioMode = m;
      render();
    },
    render,
    jumpToLesson: (num) => {
      studioMode = 'translate';
      selectLesson(num);
    }
  };
}

root.TeleCore.WritingStudio = {
  WRITING_LESSONS,
  MULTILANG_WRITING_LESSONS,
  PARAPHRASE_DRILLS,
  MULTILANG_PARAPHRASE_DRILLS,
  LEVEL_GROUPS,
  MULTILANG_LEVEL_GROUPS,
  getBaseLessonsForLang,
  getLevelGroupsForLang,
  getParaphraseDrillsForLang,
  evaluateFourCriteriaLocally,
  extractLexicalUpgrades,
  LIVE_PARALLEL_LANGUAGES,
  getParallelLangEntry,
  translateLinesParallelAligned,
  createWritingStudioController
};
})();
