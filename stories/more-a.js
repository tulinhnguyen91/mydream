/* Kịch bản 2, 3, 4. Cú pháp giống story1.js. G = ngưỡng kết thúc đẹp (tự tính 80% điểm tối đa). */
(window.SDATA = window.SDATA || {})['hop-dong'] = { title: 'Hợp đồng hẹn hò', days: [
{ t: 'Bản hợp đồng', s: `
# 21:10
N: Bạn là stylist mới của nhóm B. Chiều nay giám đốc gọi bạn và JK vào phòng họp: một tin đồn hẹn hò vô căn cứ đang lan, công ty muốn JK có "bạn gái" giả trong 3 tuần để dập tin.
J: 저기... 오늘 회의실에서 놀랐죠 || Ừm... hôm nay trong phòng họp chắc em bất ngờ lắm
J: 싫으면 거절해도 돼요. 제가 대표님께 말할게요 || Nếu không thích thì em cứ từ chối. Anh sẽ nói với giám đốc
? Em đồng ý, coi như một dự án{+1} / Sao lại chọn em?{+1} / Em cần thêm điều kiện{+1}
1| J: 프로젝트... 맞네요 ㅋㅋ 프로답다 || Dự án... đúng thật ㅋㅋ Chuyên nghiệp ghê
2| J: 사실 제가 추천했어요. 제일 믿을 수 있는 사람이라서요 || Thật ra là anh đề cử. Vì em là người anh tin nhất
3| J: 뭐든 말해요. 다 들어줄게요 || Em cứ nói. Gì anh cũng đồng ý
J: 계약서 조항 1번은 제가 정했어요 || Điều khoản số 1 trong hợp đồng là anh tự viết
J: "서로 진짜로 좋아하면 안 된다" || "Không được thích nhau thật"
? Dễ thôi{0} / Anh lo cho em hay lo cho anh?{+2}
1| J: 그렇죠... 쉽죠 ㅋㅋ || Ừ nhỉ... dễ mà ㅋㅋ
2| J: ...둘 다요 || ...Cả hai
J: 내일부터 잘 부탁해요, 가짜 여자친구님 || Từ mai nhờ em nhé, bạn gái giả
`},
{ t: 'Buổi hẹn bị chụp ảnh', s: `
# 15:00
N: Buổi "hẹn hò" đầu tiên ở một quán cà phê ở Seongsu, nơi phóng viên đã được báo trước.
J: 손 잡아야 한대요. 매니저 형 지시예요 || Quản lý hyung bảo phải nắm tay. Là chỉ thị đó
? Vậy nắm đi{+1} / Tay anh lạnh quá{+2}
1| J: 네... 잡을게요 || Vâng... anh nắm nhé
2| J: 긴장해서 그래요 ㅋㅋ 카메라 앞보다 더 떨려요 || Tại anh hồi hộp ㅋㅋ Còn run hơn đứng trước máy quay
# 22:30
P: cafe | 기사 사진보다 이게 더 잘 나왔어요 || Ảnh này đẹp hơn ảnh báo chụp
J: 오늘 연기 잘하던데요. 배우 해도 되겠어요 || Hôm nay em diễn giỏi ghê. Đi làm diễn viên được đấy
? Anh cũng diễn giỏi mà{+1} / Lúc cười là em không diễn{+2}
1| J: 저는... 연기 아니었는데 || Anh thì... không phải diễn
2| J: ...그 말은 계약 위반 아니에요? || ...Câu đó không vi phạm hợp đồng à?
J: 오늘 수고했어요. 잘 자요 || Hôm nay em vất vả rồi. Ngủ ngon nhé
`},
{ t: 'Quy tắc số 1', s: `
# 20:40
M: Hôm nay em phải ở lại phòng đồ tới khuya, sửa trang phục cho buổi diễn mai
J: 저녁은요? || Em ăn tối chưa?
? Chưa, không có thời gian{+1} / Ăn bánh mì rồi{+1}
1| J: 30분만 기다려요 || Đợi anh 30 phút
2| J: 빵은 밥이 아니에요. 30분만 기다려요 || Bánh mì không phải cơm. Đợi anh 30 phút
N: Nửa tiếng sau, JK đội mũ trùm, xách hai hộp cơm gà vào phòng đồ. Anh ngồi xuống đất, giữ đầu kim cho bạn khâu.
J: 이것도 계약에 있는 거예요. 여자친구 밥 챙기기 || Cái này cũng có trong hợp đồng mà. Lo cơm cho bạn gái
? Trong hợp đồng làm gì có điều đó{+2} / Cảm ơn anh, em đói thật{+1}
1| J: 그럼 제가 방금 추가했어요 || Vậy anh vừa thêm vào
2| J: 다 먹어요. 남기면 벌금이에요 || Ăn hết đi. Bỏ thừa là bị phạt
# 23:50
J: 조항 1번... 다시 써야 할 것 같아요 || Điều khoản số 1... chắc anh phải viết lại
? Ý anh là sao?{+1} / Đừng viết lại vội{+1}
1| J: 아직 말 못 해요. 내일 말할게요 || Giờ anh chưa nói được. Mai anh nói
2| J: 알았어요. 대신 도망가지 마요 || Được. Nhưng em đừng chạy mất
`},
{ t: 'Ngày thứ 9', s: `
# 00:05
J: 오늘이 계약 9일째예요 || Hôm nay là ngày thứ 9 của hợp đồng
J: 그리고 제가 조항 1번을 어긴 날이에요 || Và là ngày anh phạm điều khoản số 1
J: 좋아해요. 가짜 말고 진짜로 || Anh thích em. Không phải giả, mà thật
? Em cũng phạm luật rồi{+3} / Nếu công ty biết thì sao?{+1} / Anh chắc không phải do diễn lâu quá?{+1}
1| J: ...그럼 우리 둘 다 벌금이네요 ㅋㅋ || ...Vậy cả hai bị phạt rồi ㅋㅋ
2| J: 그건 제가 책임질게요. 너는 아무 잘못 없어 || Chuyện đó anh chịu trách nhiệm. Em không có lỗi gì
3| J: 연기였으면 이렇게 떨리지 않았어요 || Nếu là diễn thì anh đã không run thế này
J: 계약 끝날 때까지 기다릴게요. 그다음에 진짜 데이트 신청할게요 || Anh sẽ đợi đến hết hợp đồng. Rồi anh sẽ mời em hẹn hò thật
# 21:00
J: 오늘 무대 의상 고마워요. 너 덕분에 1위 했어 || Cảm ơn em vì bộ đồ diễn hôm nay. Nhờ em mà nhóm được hạng 1
P: stage | 네가 만든 옷 입고 찍었어 || Anh mặc đồ em làm và chụp nè
? Anh mặc đẹp lắm{+2} / Là nhờ anh hát hay{+1}
1| J: 옷이 예쁜 거예요. 만든 사람처럼 || Là đồ đẹp thôi. Giống người làm ra nó
2| J: 둘 다 잘한 걸로 하자 ㅋㅋ || Coi như cả hai đều giỏi ㅋㅋ
`},
{ t: 'Hết hợp đồng', s: `
# 18:00
N: Ba tuần đã hết. Tin đồn cũ chìm hẳn. Công ty gửi email: "Hợp đồng chấm dứt. Cảm ơn sự hợp tác."
J: 메일 받았어요? || Em nhận được email chưa?
J: 이제 우리 아무 사이도 아니래요 || Giờ mình không còn là gì của nhau nữa
? Ừ, hết rồi{0} / Vậy giờ mình là gì?{+2}
1| J: ...그래서 지금 새 계약서 쓰고 있어요 || ...Nên anh đang viết hợp đồng mới đây
2| J: 그걸 정하려고 연락했어요 || Anh nhắn để quyết chuyện đó đây
J: 조항 1번: 서로 진짜로 좋아하기 || Điều khoản số 1: Thích nhau thật
J: 기간: 정하지 않음 || Thời hạn: không giới hạn
>=G| J: 사인해 줄래요? || Em kí không?
>=G| ? Kí. Không cần đọc điều khoản số 2{+2} / Kí, nhưng lần này là thật nhé{+2}
>=G| J: 이번엔 진짜야. 처음부터 진짜였어 || Lần này là thật. Ngay từ đầu đã là thật rồi
>=G| N: KẾT THÚC ĐẸP · "Hợp đồng không thời hạn"
<G| J: 바로 사인 안 해도 돼요. 이번엔 진짜 데이트부터 할까요? || Em không cần kí ngay. Lần này mình hẹn hò thật trước nhé?
<G| ? Được, bắt đầu lại từ đầu{+1} / Cho em thời gian{+1}
<G| J: 기다릴게요. 이번엔 카메라 없이 || Anh đợi. Lần này không có máy ảnh
<G| N: KẾT THÚC · "Buổi hẹn thật đầu tiên"
`}
]};

(window.SDATA = window.SDATA || {})['thanh-mai'] = { title: 'Lời hứa ở Incheon', days: [
{ t: 'Lời hứa năm 10 tuổi', s: `
# 22:15
N: Bạn vừa đáp xuống Incheon để thăm bà ngoại, xin công ty nghỉ phép một tuần. Điện thoại báo tin nhắn từ một số Hàn Quốc lạ.
J: 혹시... 옛날에 인천 할머니 댁 옆집 살던 애 맞아? || Có phải... là đứa nhỏ hồi xưa ở cạnh nhà bà ngoại ở Incheon không?
J: 나 준기야. 맨날 같이 떡볶이 먹던 || Anh là Junki đây. Đứa ngày nào cũng ăn tteokbokki với em
? Junki?! Cậu bé hay hát ngoài sân?{+2} / Sao anh có số em?{+1}
1| J: 응 그 애가 이제 가수야 ㅋㅋ || Ừ, đứa đó giờ thành ca sĩ rồi ㅋㅋ
2| J: 할머니께서 주셨어. 네가 온다고 하셔서 || Bà ngoại em cho đó. Bà bảo em sắp về
J: 기억나? 열 살 때 한 약속 || Em còn nhớ lời hứa năm 10 tuổi không?
J: "내가 가수 되면 너랑 결혼할 거야" || "Nếu anh thành ca sĩ, anh sẽ cưới em"
? Trẻ con nói thôi mà ㅋㅋ{0} / Em nhớ chứ{+2}
1| J: 나는 진심이었는데 🥲 || Anh nói thật lòng mà 🥲
2| J: 다행이다. 나만 기억하는 줄 알았어 || May quá. Anh cứ tưởng chỉ mình anh nhớ
J: 가수 됐어. 그 약속 아직 유효해? || Anh thành ca sĩ rồi. Lời hứa đó còn hiệu lực chứ?
`},
{ t: 'Quán tteokbokki cũ', s: `
# 21:30
J: 그 떡볶이집 아직 있어. 주인 할머니도 그대로야 || Quán tteokbokki đó vẫn còn. Bà chủ vẫn vậy
J: 문 닫을 때쯤 가면 아무도 없어. 같이 갈래? || Gần giờ đóng cửa thì không có ai. Đi cùng anh không?
? Đi!{+2} / Anh không sợ bị nhận ra à?{+1}
1| J: 9시 50분에 골목 앞에서 봐 || 9 giờ 50 gặp ở đầu hẻm nhé
2| J: 그 할머니는 나를 아직도 꼬맹이로 알아 ㅋㅋ || Bà chủ vẫn coi anh là thằng nhóc thôi ㅋㅋ
N: Bà chủ quán nhìn hai người, cười móm mém: "Hai đứa này lại đi với nhau à?"
P: food | 20년 전이랑 맛이 똑같아 || Vị y hệt 20 năm trước
J: 너 그때 매운 거 못 먹어서 울었던 거 기억나? || Em nhớ hồi đó ăn cay không được, khóc nhè không?
? Anh còn nhớ chuyện đó?{+1} / Anh cũng khóc mà!{+1}
1| J: 너에 대한 건 다 기억해 || Chuyện gì về em anh cũng nhớ
2| J: 나는 네가 울어서 같이 운 거야 ㅋㅋ || Anh khóc vì thấy em khóc thôi ㅋㅋ
`},
{ t: 'Tại sao lại đi', s: `
# 23:40
J: 하나 물어봐도 돼? || Anh hỏi một câu được không?
J: 그때 왜 인사도 없이 베트남으로 갔어? || Hồi đó sao em về Việt Nam mà không chào anh?
? Bố mẹ em chuyển về gấp lắm{+1} / Em sợ khóc trước mặt anh{+2}
1| J: 그랬구나. 나는 내가 뭘 잘못한 줄 알았어 || Ra vậy. Anh cứ tưởng mình làm gì sai
2| J: ...나도 그날 울었어. 빈 집 앞에서 || ...Hôm đó anh cũng khóc. Trước căn nhà trống
J: 그래서 가수 되고 싶었어. 텔레비전에 나오면 네가 볼 수 있을 것 같아서 || Nên anh muốn thành ca sĩ. Anh nghĩ nếu lên TV, em sẽ nhìn thấy anh
? Em có xem. Mọi sân khấu của anh{+3} / Em không biết đó là anh{+1}
1| J: ...14년 만에 들은 말 중에 제일 좋다 || ...Câu hay nhất anh nghe được sau 14 năm
2| J: 괜찮아. 이제 알았으니까 || Không sao. Giờ em biết rồi
`},
{ t: 'Còn hai ngày', s: `
# 19:00
J: 이틀 뒤에 돌아가지? || Hai ngày nữa em về rồi đúng không?
? Ừ, em phải đi làm lại{+1} / Em chưa muốn về{+2}
1| J: 회사 일은 잘 돼? 상사가 괴롭히진 않고? || Công việc ổn không? Sếp có làm khó em không?
2| J: 나도 안 보내고 싶어 || Anh cũng không muốn để em đi
J: 내일 바다 보러 갈래? 을왕리. 어릴 때 할머니랑 갔던 데 || Mai đi biển không? Biển Eulwangni. Chỗ hồi nhỏ bà dẫn anh đi đó
P: river | 지금 여기 미리 와 봤어 || Anh tới đó xem trước nè
? Đi, lần này không ai được khóc{+2} / Anh rảnh thật à?{+1}
1| J: 약속은 못 해 ㅋㅋ || Cái đó anh không hứa được ㅋㅋ
2| J: 스케줄 다 바꿨어. 매니저 형한테 혼났어 ㅋㅋ || Anh đổi hết lịch rồi. Bị quản lý mắng ㅋㅋ
`},
{ t: 'Lời hứa còn hiệu lực', s: `
# 17:30
N: Biển Eulwangni lúc hoàng hôn. Gió lạnh. JK đưa cho bạn một chiếc vòng làm bằng sợi chỉ đỏ, giống chiếc hai đứa đổi nhau năm 10 tuổi.
J: 이거 기억나? 그때 네가 만들어 준 거 || Em nhớ cái này không? Cái em làm cho anh hồi đó
J: 나 아직도 갖고 있어. 이건 새로 만든 거야 || Anh vẫn còn giữ. Cái này anh mới làm
# 23:00
J: 이제 거리가 멀어져도 괜찮을 것 같아 || Giờ có xa nhau anh nghĩ cũng không sao nữa
>=G| J: 약속 다시 할게. 이번엔 어른으로서 || Anh hứa lại nhé. Lần này là người lớn hứa
>=G| J: 기다려 줘. 꼭 너한테 갈게 || Đợi anh. Nhất định anh sẽ đến với em
>=G| ? Lần này em sẽ không đi mà không chào{+2} / Em đợi, lần này em biết anh là ai rồi{+2}
>=G| J: 사랑해. 열 살 때부터 || Anh yêu em. Từ năm 10 tuổi
>=G| N: KẾT THÚC ĐẸP · "Lời hứa của người lớn"
<G| J: 서두르지 않을게. 매일 연락하자, 옛날처럼 || Anh không vội đâu. Mình nhắn mỗi ngày nhé, như hồi xưa
<G| ? Ừ, như hồi xưa{+1} / Lần sau em về, mình ăn tteokbokki tiếp{+1}
<G| J: 응. 떡볶이 맵게 먹는 연습 해 놔 ㅋㅋ || Ừ. Tập ăn cay trước đi nhé ㅋㅋ
<G| N: KẾT THÚC · "Hẹn lần sau"
`}
]};

(window.SDATA = window.SDATA || {})['nham-so'] = { title: 'Nhầm số', days: [
{ t: 'Tin nhắn nhầm', s: `
# 02:14
J: 형, 나 진짜 그만두고 싶어 || Anh ơi, em thật sự muốn bỏ hết rồi
J: 오늘도 혼났어. 아무도 내가 힘든 거 몰라 || Hôm nay lại bị mắng. Không ai biết em mệt thế nào
? Xin lỗi, chắc anh nhắn nhầm số{+1} / Anh ổn không?{+2}
1| J: 헉... 죄송합니다. 형 번호가 바뀐 걸 몰랐어요 || Trời... xin lỗi. Anh không biết số anh ấy đổi rồi
2| J: ...누구세요? 형 아니에요? || ...Ai vậy? Không phải anh anh à?
J: 늦은 시간에 죄송해요. 잊어 주세요 || Xin lỗi vì nhắn giờ này. Quên giúp anh nhé
? Không sao, em cũng chưa ngủ vì tăng ca{+2} / Ngủ đi, mai sẽ khác{+1}
1| J: 이 시간까지 야근이요? 고생 많으시네요 || Tăng ca tới giờ này? Em vất vả quá
2| J: 고마워요. 모르는 사람한테 위로받으니까 이상하게 좋네요 || Cảm ơn em. Được người lạ an ủi, lạ là lại thấy dễ chịu
N: Anh lưu số này là "Người lạ 2 giờ sáng".
`},
{ t: 'Người lạ thân quen', s: `
# 23:30
J: 저기... 어제 그 사람이에요. 오늘은 야근 안 했어요? || Xin chào... là người hôm qua đây. Hôm nay em có tăng ca không?
? Có, sếp giao thêm việc{+1} / Hôm nay về sớm{+1}
1| J: 상사가 너무하네요. 저녁은 먹었어요? || Sếp em quá đáng thật. Em ăn tối chưa?
2| J: 다행이다. 푹 쉬어요 || May quá. Nghỉ ngơi đi nhé
J: 우리 이름도 얼굴도 모르고 얘기하는 거 어때요? 그래야 솔직할 수 있을 것 같아요 || Hay em nói chuyện mà không cần biết tên hay mặt nhau? Như vậy mới thành thật được
? Được, người lạ{+2} / Anh có gì phải giấu à?{+1}
1| J: 좋아요, 낯선 사람 ㅋㅋ || Được, người lạ ㅋㅋ
2| J: 조금요. 제 일이 좀 특이해서요 || Một chút. Công việc của anh hơi đặc biệt
J: 오늘 하루 중 제일 좋았던 건 뭐예요? 저는 지금이요 || Điều tốt nhất trong ngày hôm nay của em là gì? Của anh là bây giờ
`},
{ t: 'Câu chuyện không thể nói', s: `
# 01:20
J: 사실 저 노래하는 사람이에요. 많은 사람 앞에서 || Thật ra anh là người hát. Trước rất nhiều người
J: 근데 무대 위에서 웃는 게 점점 힘들어요 || Nhưng cười trên sân khấu ngày càng khó
? Không cần lúc nào cũng phải cười{+2} / Anh hát cho ai nghe?{+1}
1| J: 그 말 처음 들어봐요 || Lần đầu tiên anh nghe câu đó
2| J: 원래는 저를 위해서요. 요즘은 모르겠어요 || Lúc đầu là cho chính em. Dạo này thì không biết nữa
J: 당신은요? 힘들 때 뭐 해요? || Còn em? Lúc mệt em làm gì?
? Em đi bộ một vòng sông Hàn{+1} / Em nhắn tin cho người lạ ㅋㅋ{+2}
1| J: 저도 해 볼게요. 모자 쓰고 ㅋㅋ || Anh cũng thử. Đội mũ vào ㅋㅋ
2| J: ...그 낯선 사람이 저라서 다행이에요 || ...May mà người lạ đó là anh
J: 오늘 당신이 한 말, 가사로 써도 돼요? || Câu em nói hôm nay, anh viết thành lời bài hát được không?
`},
{ t: 'Câu hát quen thuộc', s: `
# 20:00
N: Đồng nghiệp bật sân khấu mới của nhóm B trong giờ nghỉ. Đến đoạn bridge, JK hát: "Không cần lúc nào cũng phải cười."
N: Anh làm rơi cốc cà phê.
M: Người lạ ơi... anh là JK nhóm B à?
J: ...들켰네요 || ...Bị phát hiện rồi
J: 실망했어요? 아니면 이제 저를 다르게 볼 거예요? || Em thất vọng không? Hay giờ em sẽ nhìn anh khác đi?
? Với em anh vẫn là người lạ 2 giờ sáng{+3} / Em cần thời gian{+1}
1| J: 그 말 듣고 무대에서보다 더 크게 웃었어요 || Nghe câu đó anh cười to hơn cả trên sân khấu
2| J: 기다릴게요. 저는 그대로예요 || Anh đợi. Anh vẫn là anh thôi
`},
{ t: 'Gặp mặt', s: `
# 22:00
J: 이름도 얼굴도 모르는 사이, 이제 끝낼래요? || Mối quan hệ không biết tên không biết mặt, em kết thúc nhé?
J: 만나고 싶어요. 한강, 우리가 둘 다 걷던 곳 || Anh muốn gặp em. Sông Hàn, nơi cả hai đều hay đi bộ
? Em sẽ đến{+2} / Lỡ gặp rồi thấy khác thì sao?{+1}
1| J: 검은 모자, 노란 우산 들고 있을게요 || Anh sẽ đội mũ đen, cầm ô vàng
2| J: 그래도 만나고 싶어요. 다른 게 아니라 진짜일 테니까 || Vẫn muốn gặp. Vì đó không phải khác, mà là thật
N: Dưới chân cầu, một người đội mũ đen cầm ô vàng quay lại. "안녕하세요, 낯선 사람" (Xin chào, người lạ).
>=G| J: 이름 알려 줄래요? 이제 낯선 사람 말고 || Cho anh biết tên em nhé? Không làm người lạ nữa
>=G| M: Em là {name}
>=G| J: {name}... 이제 매일 부를게요. 새벽 2시 말고 언제든 || {name}... Từ giờ anh sẽ gọi tên em mỗi ngày. Không chỉ lúc 2 giờ sáng
>=G| N: KẾT THÚC ĐẸP · "Không còn là người lạ"
<G| J: 오늘은 얼굴만 봐도 충분해요. 천천히 알아가요 || Hôm nay thấy mặt nhau là đủ rồi. Em từ từ tìm hiểu nhé
<G| N: KẾT THÚC · "Người lạ thân nhất"
`}
]};
