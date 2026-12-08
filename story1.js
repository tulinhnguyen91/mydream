/*
  Kịch bản 1: "Hậu bối năm ấy" (30 ngày)
  Cú pháp mỗi dòng:
    # 07:42                    mốc giờ
    J: 한국어 || Tiếng Việt      JK nhắn (tiếng Hàn, dịch tiếng Việt hiện bên dưới)
    M: ...                     bạn tự nhắn (không cần chọn)
    P: key | 한국어 || Việt      JK gửi ảnh minh hoạ (key xem art.js)
    V: 0:47 | lời              tin nhắn thoại
    S: tên bài | ca sĩ | 한국어 || Việt   JK gửi link bài hát (mở tìm kiếm YouTube)
    N: ...                     lời kể
    ? A{+2} / B{+1}            lựa chọn, số trong {} là điểm thân thiết
    1| J: ...                  chỉ hiện nếu lựa chọn gần nhất là 1
    >=115| ...  <115| ...      điều kiện theo điểm thân thiết
  {name} được thay bằng tên bạn đặt.
*/
const STORY1 = {
  id: 'khach-11-gio',
  title: 'Hậu bối năm ấy',
  goodEnding: 115,
  days: [
{ t: 'Tin nhắn lúc nửa đêm', s: `
# 23:41
N: Lễ trao giải vừa kết thúc. Bạn đang tẩy trang trong xe thì điện thoại rung, số lạ.
J: 늦은 시간에 미안해. 혹시 {name} 맞아? || Xin lỗi em, anh nhắn muộn quá. Có phải {name} không?
J: 나 B의 JK, 강준기야. 오늘 시상식에서 같은 줄에 앉아 있었는데 || Anh là JK của nhóm B, Kang Junki. Hôm nay ở lễ trao giải anh ngồi cùng hàng với em
J: 다름이 아니라, 혹시 귀걸이 한 짝 잃어버리지 않았어? 대기실 앞에서 주웠거든 || Chuyện là, em có làm rơi một chiếc bông tai không? Anh nhặt được trước phòng chờ
? Để em xem... không mất gì cả{+1} / Ủa, sao anh có số em?{+1} / Bông tai em vẫn đủ mà{+1}
1| J: 아 그래? 다행이다. 그럼 스태프한테 맡겨 둘게 || À vậy à? May quá. Thế anh gửi lại cho staff
2| J: 아, '주말 캠프' 김 PD님한테 받았어. 너한테 먼저 물어보셨대 || À, anh xin từ PD Kim của show "Weekend Camp". Anh ấy nói đã hỏi ý em trước rồi
3| J: 아 그래? 내가 착각했나 보다 ㅋㅋ || À vậy à? Chắc anh nhầm rồi ㅋㅋ
J: 아무튼 오늘 대상 축하해. 수상 소감 듣다가 나도 모르게 박수 쳤어 || Dù sao thì chúc mừng em nhận Daesang nhé. Nghe em phát biểu mà anh vỗ tay lúc nào không biết
? Cảm ơn anh. Sân khấu của B hôm nay cũng hay lắm{+2} / Cảm ơn anh nhé{+1}
1| J: 봤어? 우리 무대? || Em xem à? Sân khấu tụi anh?
1| M: Xem chứ, cả hội trường hát theo mà
1| J: ㅋㅋ 오늘 잠 잘 오겠다 || ㅋㅋ Tối nay chắc anh ngủ ngon rồi
2| J: 별말씀을 ㅋㅋ || Có gì đâu ㅋㅋ
J: 근데 혹시 기억할까 해서... 우리 10년 전에 '주말 캠프' 같이 나왔었어 || Mà không biết em còn nhớ không... 10 năm trước tụi mình từng cùng tham gia "Weekend Camp"
J: 나 그때 데뷔 3개월 된 무명 그룹 막내였어. 기억 못 해도 괜찮아 ㅋㅋ || Hồi đó anh là em út của một nhóm vô danh, mới debut 3 tháng. Em không nhớ cũng không sao ㅋㅋ
? Hình như... em nhớ mang máng{+1} / Thật hả? Em không ngờ luôn{+1} / Anh là cậu út hay ngồi góc đó à?{+2}
1| J: 어렴풋이라도 다행이다 ㅋㅋ || Nhớ mang máng thôi cũng may rồi ㅋㅋ
2| J: 그때랑 많이 달라졌지? ㅋㅋ || Khác hồi đó nhiều lắm đúng không ㅋㅋ
3| J: 헐... 기억하는구나. 응, 그게 나야 || Trời... em nhớ à. Ừ, là anh đó
J: 늦었으니까 얼른 쉬어. 오늘 수고 많았어 || Khuya rồi, em nghỉ đi. Hôm nay em vất vả rồi
? Anh cũng ngủ ngon nhé{+1} / Ừm, chúc anh ngủ ngon{+1}
J: 잘 자 🌙 || Ngủ ngon nhé em 🌙
N: Bạn lưu số này với tên: "Anh hộp cơm 🍱". Không hiểu sao lại nghĩ ra cái tên đó.
`},
{ t: 'Chiếc bông tai', s: `
# 08:15
J: 좋은 아침 ☀️ 어제 잘 들어갔어? || Chào buổi sáng ☀️ Hôm qua em về nhà ổn chứ?
? Ổn ạ, mà anh dậy sớm vậy{+1} / Em ngủ quên luôn 😪{+1}
1| J: 아침 운동 중이야. 매니저 형이 깐깐해서 ㅋㅋ || Anh đang tập buổi sáng. Quản lý hyung khó tính lắm ㅋㅋ
2| J: ㅋㅋ 시상식 다음 날은 원래 그래 || ㅋㅋ Sau lễ trao giải ai cũng vậy mà
J: 고백할 게 하나 있어 || Anh có chuyện phải thú nhận
J: 어제 그 귀걸이... 사실 내 거야 || Chiếc bông tai hôm qua... thật ra là của anh
? Hả?? Vậy sao anh lại hỏi em?{+1} / Em biết mà ㅋㅋ{+2} / Anh kiếm cớ à?{+2}
1| J: 그냥... 연락할 핑계가 필요했어 || Thì... anh cần một cái cớ để nhắn thôi
2| J: 들켰구나 😭 연락할 핑계가 필요했어 || Bị lộ rồi 😭 Anh cần một cái cớ để nhắn
3| J: ...응. 핑계였어 😅 || ...Ừ. Là cái cớ đó 😅
? Sao phải kiếm cớ?{+2} / Nổi tiếng vậy mà cũng ngại à ㅋㅋ{+1}
1| J: 이유 없이 연락하면 이상하잖아. 이유가 있긴 한데... 그건 나중에 말할게 || Tự dưng nhắn thì kì lắm. Lý do thì có... nhưng để sau anh nói
2| J: 너 앞에서는 아직 데뷔 3개월 차 같아 ㅋㅋ || Trước mặt em anh vẫn như ca sĩ mới debut 3 tháng ㅋㅋ
# 12:40
J: 연습실에서 점심시간이야 || Anh đang nghỉ trưa ở phòng tập
P: practice | 아무도 없는 연습실 || Phòng tập lúc không có ai
J: 점심 먹었어? || Em ăn trưa chưa?
? Ăn rồi, cơm hộp đoàn phim{+1} / Chưa, cảnh này quay lại 12 lần rồi{+1}
1| J: 도시락이네. 10년 전에도 도시락이었는데 ㅋㅋ || Lại là hộp cơm. 10 năm trước cũng là hộp cơm ㅋㅋ
1| M: 10 năm trước?
1| J: 아무것도 아니야 ㅋㅋ 맛있게 먹어 || Không có gì đâu ㅋㅋ Ăn ngon nhé
2| J: 12번?? 쉬는 시간에 꼭 뭐라도 먹어. 굶으면 안 돼 || 12 lần?? Giờ nghỉ nhất định phải ăn gì đó nhé. Không được nhịn
# 23:02
J: 사실 네 드라마 다 봤어. '봄의 법정'은 세 번 봤어 || Thật ra anh xem hết phim của em rồi. "Phiên toà mùa xuân" anh xem ba lần
? Ba lần?? Anh rảnh vậy hả{+1} / Cảnh nào anh thích nhất?{+2}
1| J: 바쁜데 시간 내서 본 거야. 이유는 알아서 생각해 ㅋㅋ || Bận lắm mà vẫn dành thời gian xem đó. Lý do em tự nghĩ nha ㅋㅋ
2| J: 마지막에 혼자 우는 장면. 그 장면 보고 한참 잠을 못 잤어 || Cảnh cuối em khóc một mình. Xem xong anh mất ngủ cả buổi
J: 이제 이름으로 불러도 돼? {name}... 이렇게. 나 너보다 두 살 많거든 ㅋㅋ || Anh gọi em bằng tên được không? {name}... thế này. Anh lớn hơn em hai tuổi mà ㅋㅋ
? Được chứ{+2} / Tuỳ anh ㅋㅋ{+1}
1| J: {name}. ...부르고 나니까 좀 부끄럽네 🙈 || {name}. ...Gọi xong lại thấy ngại 🙈
2| J: 그럼 마음대로 할게, {name} ㅋㅋ || Vậy anh gọi theo ý anh nhé, {name} ㅋㅋ
J: 잘 자 {name} 🌙 || Ngủ ngon nhé {name} 🌙
`},
{ t: 'Xe cà phê đến phim trường', s: `
# 06:30
P: gym | 내 아침이야 || Buổi sáng của anh
J: 운동 끝나야 아침 먹을 수 있어 || Tập xong mới được ăn sáng
? Mới 6 rưỡi mà chăm vậy{+1} / Khoe cơ với em hả?{+1}
1| J: 아이돌이니까 ㅋㅋ 그리고... 네가 눈 뜨자마자 보는 메시지가 나였으면 해서 || Idol mà em ㅋㅋ Với lại... anh muốn là tin nhắn đầu tiên em thấy
2| J: 쪼끔 ㅋㅋ 뭐 보여? || Hơi hơi ㅋㅋ Em thấy gì không?
# 14:20
N: Giữa giờ quay, cả đoàn phim xôn xao. Một xe cà phê đỗ trước phim trường, băng rôn ghi: "Gửi diễn viên {name} và cả đoàn. Cố lên! Từ một khách mời năm ấy."
J: 도착했어? 🙈 || Tới nơi chưa em? 🙈
? Anh làm hả?! Cả đoàn đang bàn tán kìa{+1} / Cảm ơn anh, mọi người vui lắm{+2} / Sao lại là "Cố lên"?{+2}
1| J: 이름은 안 썼으니까 괜찮아 ㅋㅋ || Anh không ghi tên mà, không sao đâu ㅋㅋ
2| J: 네가 좋으면 나도 좋아 || Em vui là anh vui
3| J: 그건... 오늘 밤에 말해 줄게 || Cái đó... tối nay anh kể em nghe
# 22:40
J: 아까 질문 답해 줄게 || Anh trả lời câu hỏi lúc chiều nhé
J: 10년 전 '주말 캠프'에서 아무도 나한테 말을 안 걸었어. 요리 미션 때 나만 혼자 남았고 || 10 năm trước ở "Weekend Camp", không ai nói chuyện với anh cả. Đến phần thi nấu ăn, chỉ có mình anh bị bỏ lại
J: 그때 네가 도시락 반을 나눠 줬어. 그리고 내 물병에 포스트잇을 붙여 줬지. "Cố lên!" || Lúc đó em chia cho anh nửa hộp cơm. Rồi dán một tờ giấy note lên chai nước của anh. "Cố lên!"
? Em nhớ ra rồi! Trứng cuộn bị cháy một góc{+2} / Chuyện nhỏ vậy mà anh nhớ à{+1}
1| J: 맞아 ㅋㅋㅋ 그래도 세상에서 제일 맛있었어 || Đúng rồi ㅋㅋㅋ Mà vẫn ngon nhất thế giới
2| J: 너한테는 작은 일이었겠지. 나한테는 아니었어 || Với em chắc là chuyện nhỏ. Với anh thì không
P: note | 그 포스트잇, 아직 갖고 있어 || Tờ giấy đó, anh vẫn còn giữ
? Anh giữ thật hả??{+2} / 10 năm rồi mà...{+1}
1| J: 응. 힘들 때마다 꺼내 봤어. 그 덕분에 그만두지 않았어 || Ừ. Lúc nào mệt anh lại lấy ra xem. Nhờ nó mà anh không bỏ cuộc
2| J: 응, 10년. 이상하지? 근데 못 버리겠더라 || Ừ, 10 năm. Kì đúng không? Nhưng anh không vứt được
J: 뜻 알고 싶어서 베트남어도 조금 배웠어. Cố lên = 힘내! 맞지? 😎 || Anh còn học chút tiếng Việt để hiểu chữ đó. "Cố lên" nghĩa là "힘내", đúng không? 😎
? Đúng rồi, anh giỏi ghê{+1} / Anh học tiếng Việt chỉ vì tờ giấy đó?{+2}
1| J: 선생님은 발음 엉망이래 ㅋㅋ || Thầy bảo anh phát âm tệ lắm ㅋㅋ
2| J: 음... 종이 때문만은 아니야 || Ừm... không phải chỉ vì tờ giấy đâu
J: 오해하지 마. ...아니, 오해해도 괜찮고 ㅋㅋ 잘 자 || Đừng hiểu lầm nhé. ...À không, hiểu lầm cũng được ㅋㅋ Ngủ ngon
`},
{ t: 'Đề cử hạng 1', s: `
# 09:00
J: 오늘 뮤직웨이브 무대 있어. 저녁 6시 방송이야 || Hôm nay có sân khấu ở Music Wave. Phát sóng lúc 6 giờ tối
J: 컴백하고 첫 1위 후보래. 너무 떨려 || Lần đầu được đề cử hạng 1 sau comeback. Anh hồi hộp lắm
? Anh sẽ làm được mà!{+2} / Em sẽ xem giữa giờ quay{+1} / Hạng 1 mãi rồi còn run à{+1}
1| J: 네가 그렇게 말하니까 믿을게 || Em nói vậy là anh tin
2| J: 진짜? 그럼 진짜 잘 불러야겠다 || Thật? Vậy anh phải hát thật hay rồi
3| J: 매번 떨려 ㅋㅋ 오늘은 누가 보니까 더 떨려 || Lần nào cũng run ㅋㅋ Hôm nay có người xem nên càng run
J: 만약 1위 하면... 작은 신호 보낼게. 너만 알아보게 || Nếu thắng... anh sẽ làm một kí hiệu nhỏ. Chỉ em hiểu thôi
J: 왼쪽 귀를 두 번 만질게 || Anh sẽ chạm vào tai trái hai lần
? Kí hiệu cho em á? Sao lại cho em?{+2} / Được, em sẽ để ý{+1}
1| J: 글쎄... 왜일까 ㅋㅋ || Ừ nhỉ... tại sao ta ㅋㅋ
2| J: 눈 크게 뜨고 봐 ㅋㅋ || Mở to mắt mà xem nhé ㅋㅋ
# 18:42
N: Bạn trốn vào xe, mở livestream. Màn hình gọi tên: B, hạng 1.
N: Giữa mưa pháo giấy, JK nhìn thẳng vào camera và chạm vào tai trái. Hai lần.
# 19:30
J: 봤어??? || EM CÓ THẤY KHÔNG
J: 나 했어!!! || Anh làm rồi đó!!!
? Thấy rồi!! Tim em suýt rớt{+2} / Chúc mừng anh!! 🎉{+1}
1| J: 내 심장도. 그 순간 너 생각만 났어 || Tim anh cũng vậy. Lúc đó anh chỉ nghĩ đến em thôi
2| J: 고마워 😭 아직도 떨려 || Cảm ơn em 😭 Anh vẫn đang run
P: stage | 무대에서 본 풍경 || Góc nhìn từ sân khấu
J: 멤버들이랑 회식 가는데, 너한테 제일 먼저 연락하고 싶었어 || Cả nhóm đi ăn mừng, nhưng anh muốn nhắn cho em trước tiên
# 23:59
J: 1분 후면 올해 가장 행복한 하루가 끝나 || Còn một phút nữa là hết ngày đẹp nhất năm nay
J: 더 많이 얘기하고 싶어. 내일 전화해도 돼? || Anh muốn nói chuyện với em nhiều hơn. Mai anh gọi được không?
? Được{+2} / Gọi điện thì ngại lắm...{+1}
1| J: 내일 밤 11시. 둘 다 스케줄 끝나는 시간 || Mai 11 giờ đêm nhé. Giờ cả hai đều xong lịch
2| J: 괜찮아, 목소리만 들어도 돼. 내일 밤 11시 어때? || Không sao, chỉ nghe giọng thôi cũng được. Mai 11 giờ đêm nhé?
`},
{ t: 'Cuộc gọi lúc 11 giờ', s: `
# 15:20
J: 7시간 40분 남았어 || Còn 7 tiếng 40 phút nữa
J: 아니, 세고 있는 거 아니야 || Không, anh không đếm đâu
J: ...세고 있어 || ...Có đếm
? ㅋㅋㅋ dễ thương ghê{+2} / Em cũng đang đếm{+2} / Đếm làm gì vậy anh{0}
1| J: 남자한테 귀엽다고 하면 안 돼 😤 || Không được nói con trai dễ thương 😤
2| J: 진짜?? 그럼 둘이 같이 세는 거네 || Thật?? Vậy là có hai người cùng đếm
3| J: 그야... 너한테 전화하려고 🥲 || Thì... để gọi cho em chứ sao 🥲
# 23:00
N: JK đang gọi...
N: Cuộc gọi · 47 phút
N: Giọng anh ấy trầm hơn trên sân khấu. Hai người nói về buổi quay năm ấy, về những năm nhóm B suýt tan rã, về hộp cơm có trứng cuộn bị cháy một góc.
# 23:52
J: 아까 하려다 못 한 말이 있어 || Lúc nãy có câu anh định nói mà không dám
J: 처음에 연락한 이유, 나중에 말한다고 했잖아 || Lý do đầu tiên anh nhắn cho em, anh hứa sẽ nói sau mà
J: 좋아해. || Anh thích em.
J: 고마워서가 아니라, 10년 동안 너만 봤어. 그 도시락 반 개부터. || Không phải vì biết ơn. Mười năm nay anh chỉ nhìn mỗi em thôi. Từ nửa hộp cơm hôm đó.
J: 바로 대답 안 해도 돼. 그냥 더 이상 숨기기 싫었어. || Em không cần trả lời ngay. Anh chỉ không muốn giấu nữa thôi.
? Em cũng thích anh{+3 @yeu} / Em chưa sẵn sàng... mình tìm hiểu nhau thêm được không?{+2} / Hai mình đều là người nổi tiếng... em sợ{+1}
1| J: ... || ...
1| J: 꿈 아닌지 확인하려고 베개에 머리 세 번 박았어 || Anh vừa đập đầu vào gối ba lần để chắc là không mơ
1| J: 그럼... 이제 나 오빠라고 불러 줄래? 🙈 || Vậy... giờ em gọi anh là "oppa" nhé? 🙈
2| J: 당연하지. 10년도 기다렸는데 천천히 가도 괜찮아 || Đương nhiên rồi. Mười năm anh còn đợi được, mình đi chậm cũng không sao
2| J: 대신 내일부터 나에 대해 궁금한 거 다 물어봐. 다 대답할게 || Nhưng từ mai, em tò mò gì về anh cứ hỏi hết. Anh trả lời hết
3| J: 무서운 거 당연해. 나도 무서워. 그러니까 천천히 알아 가자 || Sợ là đương nhiên. Anh cũng sợ. Nên mình cứ tìm hiểu nhau từ từ nhé
3| J: 서두르지 않을게. 네가 괜찮을 때까지 || Anh không vội đâu. Đến khi nào em thấy ổn
J: 잘 자, {name}. 오늘은 푹 잘 것 같아 || Ngủ ngon, {name}. Hôm nay anh sẽ ngủ ngon lắm
`},
{ t: 'Sau cuộc gọi', s: `
# 08:00
J: 어젯밤 메시지 20번 다시 읽었어 || Anh đọc lại tin nhắn tối qua 20 lần rồi
J: 아직도 부끄러워 🙈 || Vẫn thấy ngại 🙈
@yeu|? Em cũng đọc lại 😳{+2} / Ngại gì, nói rồi mà{+1}
@yeu|1| J: 그럼 비긴 거다 ㅋㅋㅋ || Vậy là huề ㅋㅋㅋ
@yeu|2| J: 말했으니까 부끄러운 거야 || Nói rồi mới ngại đó em ơi
!yeu|? Em cũng chưa ngủ được{+2} / Anh đừng ngại, em không giận đâu{+1}
!yeu|1| J: 그럼 우리 둘 다 고민한 거네 || Vậy là cả hai đứa đều nghĩ ngợi rồi
!yeu|2| J: 다행이다. 어젯밤 대답 고마웠어. 솔직해서 좋았어 || May quá. Cảm ơn câu trả lời tối qua. Em nói thật lòng, anh thích lắm
!yeu|J: 약속대로, 오늘은 질문 시간! 뭐든 물어봐 || Như đã hứa, hôm nay là giờ hỏi đáp! Em hỏi gì cũng được
!yeu|? Sao anh thích em, thật lòng?{+2} / Anh ghét nhất cái gì?{+1} / Mười năm qua anh có từng yêu ai không?{+2}
!yeu|1| J: 처음엔 고마움이었어. 근데 드라마 속 너 말고, 인터뷰에서 실수하고 웃는 너를 보면서 바뀌었어 || Lúc đầu là biết ơn. Nhưng không phải em trong phim, mà là em cười trừ khi lỡ lời trong phỏng vấn, chỗ đó làm anh đổi khác
!yeu|2| J: 오이. 그리고 혼자 참는 사람. 너도 그러면 안 돼 ㅋㅋ || Dưa leo. Và người chịu đựng một mình. Em cũng không được như vậy ㅋㅋ
!yeu|3| J: 연습생 때 짧게 한 번. 그 뒤로는 일만 했어. 솔직하게 말하는 거야 || Hồi thực tập sinh có một lần ngắn thôi. Sau đó anh chỉ biết làm việc. Anh nói thật đó
!yeu|J: 이제 내 차례. 너는 쉬는 날 뭐 해? || Giờ đến lượt anh. Ngày nghỉ em làm gì?
!yeu|? Ngủ, rồi ăn, rồi ngủ{+1} / Đi chợ, nấu một nồi canh thật to{+2}
!yeu|1| J: 완벽한 휴일이다 ㅋㅋ || Ngày nghỉ hoàn hảo ㅋㅋ
!yeu|2| J: 그 국, 언젠가 나도 먹어 볼 수 있을까 || Nồi canh đó, có ngày nào anh được ăn thử không
!yeu|# 23:30
!yeu|J: 오늘 너랑 얘기해서 하루가 짧았어 || Nói chuyện với em mà hôm nay trôi nhanh quá
!yeu|J: 재촉하는 거 아니야. 그냥 말하고 싶었어 || Anh không giục đâu. Chỉ muốn nói vậy thôi
!yeu|? Em nghĩ kỹ rồi. Mình thử nhé, anh{+3 @yeu @moi} / Cho em thêm chút thời gian nữa nhé{+1}
@moi|J: ...진짜? 다시 말해 줘. 캡처할 거야 || ...Thật không? Nói lại đi. Anh chụp màn hình đây
@moi|M: Mình thử nhé, oppa
@moi|J: 오빠래... 😭 오늘 잠 다 잤다 || Gọi oppa luôn... 😭 Tối nay anh khỏi ngủ rồi
!yeu|J: 응. 천천히. 나는 어디 안 가 || Ừ. Từ từ thôi. Anh không đi đâu cả
!yeu|J: 잘 자, {name} 🌙 || Ngủ ngon, {name} 🌙
@yeu|J: 근데 먼저 말해야 할 게 있어: 비밀로 해야 해. 사진도 못 올리고, 낮에 데이트도 못 하고, 바쁘면 일주일 내내 못 볼 수도 있어. || Nhưng anh phải nói trước: sẽ phải giấu. Không đăng ảnh, không đi chơi ban ngày, có khi bận cả tuần chẳng gặp được.
@yeu|J: 서운하지 않겠어? || Em có thấy thiệt thòi không?
@yeu|? Không sao, miễn là anh thật lòng{+3} / Hơi buồn nhưng em hiểu{+2} / Em sợ mình không chịu được{+1}
@yeu|1| J: 진심이야. 약속해 || Anh thật lòng. Anh hứa
@yeu|2| J: 내가 할 수 있는 모든 방법으로 채워 줄게 || Anh sẽ bù cho em bằng mọi cách anh có thể
@yeu|3| J: 그럼 조금씩 해 보자. 힘든 건 꼭 나한테 말해. 혼자 참지 마 || Vậy mình đi từng chút một nhé. Chỗ nào khó, em phải nói với anh. Đừng chịu một mình
@yeu|J: 그럼... 오늘부터 우리 1일이야? || Vậy... từ hôm nay mình là người yêu nhé?
@yeu|? Ừm, người yêu 💗{+2} / Hỏi lại cho đàng hoàng đi ㅋㅋ{+1}
@yeu|1| J: 으아아아아 || AAAAAAA
@yeu|1| J: 미안, 차에서 소리 질렀더니 매니저 형이 바보 보듯 봐 || Xin lỗi, anh vừa hét trong xe, quản lý hyung nhìn anh như thằng ngốc
@yeu|2| J: ㅋㅋㅋ 알았어. {name}, 나랑 사귈래? || ㅋㅋㅋ Được. {name} à, làm người yêu anh nhé?
@yeu|2| M: Ừm 💗
@yeu|2| J: 소리 질렀어. 매니저 형이 바보 보듯 봐 ㅋㅋ || Anh vừa hét lên. Quản lý hyung nhìn anh như thằng ngốc ㅋㅋ
@yeu|J: 오늘이 우리 1일이야 || Hôm nay là ngày 1 của mình
@yeu|J: 하루하루 다 기억하고 싶어 || Anh muốn nhớ hết các ngày
`},
{ t: 'Luật của người yêu bí mật', s: `
!yeu|# 19:00
!yeu|J: 오늘 하루 종일 네 생각했어. 재촉하려는 건 아니고... || Cả ngày nay anh nghĩ về em. Không phải anh giục đâu...
!yeu|J: 어제 질문 시간, 나한테는 최고의 데이트였어 || Giờ hỏi đáp hôm qua, với anh là buổi hẹn tuyệt nhất rồi
!yeu|? Em cũng nghĩ về anh cả ngày. Mình thử nhé, oppa{+3 @yeu @moi7} / Mình bắt đầu thật chậm thôi, được không anh?{+2 @yeu @moi7}
@moi7|1| J: ...오빠? 방금 오빠라고 했어? 😭 || ...Oppa? Em vừa gọi anh là oppa hả? 😭
@moi7|2| J: 응. 네 속도에 맞출게. 오늘이 우리 1일이야 || Ừ. Anh đi theo nhịp của em. Hôm nay là ngày 1 của mình
# 20:30
J: 우리 비밀 규칙이 필요해! || Mình cần có quy tắc bí mật!
J: 규칙 1: 연락처에 진짜 이름 저장 금지 || Quy tắc 1: Trong danh bạ, không được để tên thật
? Em lưu anh là "Anh hộp cơm 🍱" rồi{+2} / Lưu là "Oppa 10 năm" được không{+1}
1| J: 헐. 나는 너를 "Cố lên 📝"으로 저장했어. 완전 커플이다 || Trời ơi. Anh lưu em là "Cố lên 📝". Hợp đôi ghê
2| J: 좋아 ㅋㅋ 나는 너를 "Cố lên 📝"으로 저장했어 || Được luôn ㅋㅋ Anh lưu em là "Cố lên 📝"
J: 규칙 2: 암호. 내가 "달 예쁘지?"라고 보내면 보고 싶다는 뜻이야 || Quy tắc 2: Mật mã. Nếu anh nhắn "Trăng đẹp không?" nghĩa là anh nhớ em
J: 너는? 네 암호는 뭐야 || Còn em thì sao? Mật mã của em là gì
? "Hôm nay mưa không?" = em nhớ anh{+2} / "Ăn gì chưa?" = em nhớ anh{+2}
1| J: 근데 서울은 비가 잘 안 오는데... 그럼 나 별로 안 보고 싶다는 거야 😤 || Nhưng Seoul ít mưa lắm... vậy là em ít nhớ anh hả 😤
1| M: Thì em hỏi kể cả khi trời nắng
1| J: ...졌다 || ...thua rồi
2| J: 이거 매일 물어볼 거지 ㅋㅋ 좋아 || Câu này em sẽ hỏi mỗi ngày đúng không ㅋㅋ Anh thích
J: 규칙 3: 혼자 슬퍼하기 금지. 슬프면 무조건 나한테 연락하기 || Quy tắc 3: Không được buồn một mình. Buồn là phải nhắn anh
J: 규칙 4: 마지막 굿나잇은 내 거야 || Quy tắc 4: Anh được quyền chúc ngủ ngon cuối cùng
? Đồng ý tất cả{+2} / Quy tắc 5: Anh phải ăn đủ bữa{+2}
1| J: 사인 완료 ✍️ || Kí tên đóng dấu ✍️
2| J: 이건 좀 어려운데 ㅋㅋ 그래도 약속할게 || Ơ cái này khó ㅋㅋ Nhưng được, anh hứa
# 23:30
S: 밤편지 | IU | 이 노래 들으면 네 생각나. 오늘 밤에 들어 봐 || Nghe bài này anh nhớ em. Tối nay em nghe thử nhé
# 23:58
J: 달 예쁘지? || Trăng đẹp không?
? Hôm nay mưa không?{+2} / Đẹp lắm{+1}
1| J: 비 안 와. 근데 무슨 뜻인지 알아 🌙 || Không mưa. Nhưng anh hiểu ý em rồi 🌙
2| J: 바보야, 그거 암호잖아 ㅋㅋㅋ 보고 싶다고 || Ngốc ơi, đó là mật mã mà ㅋㅋㅋ Anh nhớ em đó
P: moon | 여기 달 || Trăng ở chỗ anh
`},
{ t: 'Hẹn hò lúc nửa đêm', s: `
# 14:00
J: 오늘 밤에 2시간 비어 || Tối nay anh có 2 tiếng rảnh
J: 한강 갈래? 내가 차로 갈게, 그냥 차 안에만 있자 || Em có muốn ra sông Hàn không? Anh lái xe tới, mình ngồi trong xe thôi
? Đi!!{+2} / Có an toàn không anh?{+1}
1| J: 11시에 데리러 갈게. 따뜻하게 입어 || Anh đón em lúc 11 giờ nha. Mặc ấm vào
2| J: 그 시간엔 뚝섬 주차장 엄청 한산해. 사촌 형 차로 갈게. 나 믿어 || Bãi đỗ xe ở Ttukseom giờ đó vắng lắm, anh đi xe của anh họ. Tin anh nhé
# 23:05
J: 도착했어. 회색 차, 왼쪽 구석 || Anh tới rồi. Xe màu xám, góc trái
N: Bạn mở cửa xe. JK đội mũ lưỡi trai, khẩu trang kéo xuống cằm, tay cầm hai ly cà phê.
N: Trên một ly có viết nguệch ngoạc: "Cố lên!", nét chữ tiếng Việt vụng về.
# 01:20
J: 집에 도착했어? || Em về tới nhà chưa?
? Rồi, em vừa lên phòng{+1} / Chưa muốn về luôn ấy{+2}
1| J: 다행이다. 5분만 더 밑에 있다 갈게 || Tốt rồi. Anh vẫn đậu dưới đường thêm 5 phút nữa
2| J: 나도 그래 🥲 || Anh cũng vậy 🥲
P: river | 네가 차 창밖 볼 때 찍은 한강 || Sông Hàn lúc em nhìn ra cửa sổ xe
J: 처음으로 네 컵에 글씨 써 봤어. 못생겼지? || Lần đầu tiên anh viết chữ lên ly cho em. Xấu không?
? Xấu nhưng em sẽ giữ{+2} / Đẹp lắm!{+1}
1| J: 10년 전엔 네가 써 줬으니까, 이제 비겼다 || 10 năm trước em viết cho anh, giờ thì huề
2| J: 거짓말 진짜 못한다 ㅋㅋ 그래도 고마워 || Em nói dối kém lắm ㅋㅋ Nhưng cảm ơn em
J: 잘 자, 내 여자친구 🌙 || Ngủ ngon, bạn gái của anh 🌙
`},
{ t: 'Suýt bị phát hiện', s: `
# 10:30
J: 큰일 날 뻔했어 || Em ơi suýt chết
J: 아침에 도원이 형이 배달 시킨다고 내 폰을 빌려 갔거든 || Sáng nay Dowon hyung mượn điện thoại anh gọi đồ ăn
J: 근데 네 메시지가 떴어: "Hôm nay mưa không?" || Rồi tin nhắn của em hiện lên: "Hôm nay mưa không?"
? Rồi sao?? 😱{+1} / Ổng có nghi không?{+1}
1| J: 형이 쨍쨍한 창밖 보고 나를 쳐다봤어 || Hyung nhìn ra ngoài trời nắng chang chang rồi nhìn anh
2| J: 당연히 의심하지. 형이 맑은 하늘 보고 나를 봤어 || Nghi chứ. Hyung nhìn ra trời nắng rồi nhìn anh
J: 내가 "날씨 앱이야"라고 했어 || Anh bảo "app thời tiết ấy mà"
J: 형이 안 믿는 눈치였는데 더 안 물어봤어. 살았다 😮‍💨 || Hyung không tin nhưng không hỏi thêm. Thoát 😮‍💨
? Anh nên đặt mật khẩu đi{+1} / ㅋㅋㅋ app thời tiết{+2}
1| J: 걸었어. 비밀번호는 우리 처음 연락한 날 || Đặt rồi. Mật khẩu là ngày mình quen nhau
2| J: 웃지 마 😤 진짜 식은땀 났어 || Đừng cười 😤 Anh đổ mồ hôi lạnh thật đấy
# 22:15
J: 솔직히 말할게. 어제가 내 인생 최고의 데이트였어 || Em ơi, nói thật nhé. Hôm qua là buổi hẹn tuyệt nhất đời anh
J: 차 안에서 커피만 마셨는데도 || Dù chỉ ngồi trong xe uống cà phê
? Với em cũng vậy{+2} / Lần sau đi ăn tteokbokki nha{+1}
1| J: 다음엔 더 잘 준비할게. 허니브레드도 챙겨서 || Lần sau anh sẽ chuẩn bị chu đáo hơn. Có cả bánh mật ong
2| J: 새벽 2시 포장마차 떡볶이, 완벽하다 ㅋㅋ || Tteokbokki lúc 2 giờ sáng ở xe đẩy vỉa hè, nghe hợp lý ㅋㅋ
`},
{ t: 'Em ốm rồi', s: `
# 08:20
J: 오늘 아침엔 조용하네. 무슨 일 있어? || Sáng nay em im lặng ghê. Có chuyện gì không?
M: Em bị sốt... mà hôm nay vẫn phải quay ngoài trời
J: 열 몇 도야? 약 먹었어? 밥은? || Sốt bao nhiêu độ? Uống thuốc chưa? Ăn gì chưa?
? 38 độ, chưa ăn gì{+1} / Em ổn mà, đừng lo{0}
1| J: 안 돼. 가만히 누워 있어 || Không được. Em nằm yên đó
2| J: 열이 나는데 뭐가 괜찮아. 누워 있어, 말대꾸 금지 || "Ổn" kiểu gì mà sốt. Em nằm yên đó, không cãi
J: 죽 시켰어. 20분 후에 촬영장 네 차로 도착해. 다 먹어야 해 || Anh đặt cháo cho em rồi. 20 phút nữa giao tới xe của em ở phim trường. Phải ăn hết
P: porridge | 전복죽, 내가 골랐어 || Cháo bào ngư, anh chọn cho em
# 12:00
J: 먹었어? || Ăn chưa?
? Ăn hết rồi, cảm ơn anh{+2} / Ăn được một nửa...{+1}
1| J: 잘했어. 이제 약 먹고 자 || Giỏi lắm. Giờ uống thuốc rồi ngủ
2| J: 반이라도 괜찮아. 이따 또 먹어, 다시 물어볼 거야 || Một nửa cũng được. Lát nữa ăn tiếp nhé, anh sẽ hỏi lại đấy
J: 연습하는데 자꾸 폰만 봐서 안무 선생님한테 혼났어 ㅋㅋ || Anh đang tập mà cứ nhìn điện thoại suốt. Biên đạo mắng anh rồi ㅋㅋ
# 20:00
J: 아직 열 있어? || Còn sốt không?
? Hạ rồi anh{+1} / Vẫn hơi mệt, nhớ anh{+2}
1| J: 휴. 하루 종일 걱정했어 || Phù. Anh lo cả ngày
2| J: ...당장 달려가고 싶어. 근데 내가 갔다가 사진 찍히면 네가 더 힘들어질 거야 || ...Anh muốn chạy tới ngay. Nhưng nếu anh đến mà bị chụp ảnh thì em sẽ khổ hơn
2| J: 그럼 노래 불러 줄게 || Vậy anh hát cho em nghe nhé
V: 1:12 | JK hát ru khe khẽ, cuối bài còn thì thầm "빨리 나아" (mau khoẻ nhé)
J: 자. 내일 일어나면 꼭 나아 있어야 해, 이건 명령이야 🌙 || Ngủ đi. Mai thức dậy phải khoẻ, đó là lệnh 🌙
`},
{ t: 'Chuẩn bị comeback', s: `
# 16:00
P: practice | 새 안무 연습, 8시간째 || Tập vũ đạo mới, 8 tiếng rồi
J: 신곡 제목 고르는 것 좀 도와줘 || Em ơi giúp anh chọn tên bài hát mới đi
J: 회사에서 멤버들 의견 받는대. 후보가 두 개야: "Midnight Order"랑 "Ten Years" || Công ty cho thành viên góp ý. Có 2 cái: "Midnight Order" và "Ten Years"
? Ten Years! Mười năm của mình{+2} / Midnight Order nghe ngầu hơn{+1}
1| J: 눈치챘구나 🙈 이 곡 가사 한 부분은 내가 썼어 || Em đoán ra rồi hả 🙈 Bài này anh viết lời một đoạn đấy
2| J: 응 Midnight Order도 좋은데... 쓸 때 10년 전 그 촬영장 생각했거든 || Ừ Midnight Order cũng hay... nhưng anh nghĩ về phim trường năm ấy khi viết đó
J: 이런 부분이 있어: "모두가 등을 돌릴 때, 너만 나를 돌아봤어" || Có đoạn: "Khi ai cũng quay lưng, chỉ có em quay lại nhìn anh"
? Anh viết về em à?{+2} / Lộ quá đó anh{+1}
1| J: 너 말고 누구에 대해 쓰겠어 ㅋㅋ || Không thì viết về ai nữa ㅋㅋ
2| J: 괜찮아, 아는 사람만 알 거야 ㅋㅋ || Không sao, chỉ người trong cuộc mới hiểu thôi ㅋㅋ
# 23:30
J: 다리가 떨어져 나갈 것 같아 || Chân anh như muốn rụng ra
J: 힘 나는 말 좀 해 줘 || Em nói gì đó cho anh có động lực đi
? Anh làm được mà, em tự hào về anh{+2} / Tập xong về ngâm chân nước ấm nha{+2} / Thôi về ngủ đi, mai tập tiếp{+1}
1| J: 듣고 나니까 2시간 더 연습하고 싶어졌어 ㅋㅋ || Nghe xong muốn tập thêm 2 tiếng nữa ㅋㅋ
2| J: 네. 그런 거 챙겨 주는 사람은 너밖에 없어 || Vâng. Em là người duy nhất dặn anh chuyện đó
3| J: 응, 말 잘 들을게 || Ừm, nghe lời em
J: 달 예쁘지? || Trăng đẹp không?
`},
{ t: 'Cảnh hôn trong phim', s: `
# 19:00
J: 오늘 촬영 어땠어? || Hôm nay quay phim thế nào?
? Hôm nay quay cảnh hôn với Seo Dohyun{+1} / Bình thường, nhớ anh thôi{+2}
1| J: 아 || À
1| J: 그렇구나 || Vậy à
1| J: 몇 번 다시 찍었어? 😶 || Quay lại mấy lần? 😶
2| J: 완벽한 대답이야, 100점 추가 || Trả lời chuẩn quá, cộng 100 điểm
2| J: 근데 기사 보니까 오늘 서도현 배우랑 키스신 찍었다던데... 😶 || Mà anh đọc báo thấy hôm nay em quay cảnh hôn với diễn viên Seo Dohyun... 😶
J: 질투하는 거 아니야. 연기인 거 알아. 그냥 물어보는 거야 || Anh không ghen đâu. Anh biết là diễn mà. Chỉ hỏi thôi
? Anh đang ghen kìa ㅋㅋ{+1} / Là diễn thôi, người em thích là anh{+2}
1| J: 질투 아니야! 고급 관심이야 || Không phải ghen! Là... quan tâm cao cấp
2| J: ...알아. 그 말 듣고 싶었을 뿐이야 || ...Biết rồi. Anh chỉ muốn nghe em nói câu đó thôi
J: 미안해. 프로답지 못했다. 나도 무대에서 팬들한테 하트 날리면서 ㅋㅋ || Xin lỗi em. Anh không chuyên nghiệp chút nào. Chính anh cũng bắn tim cho fan trên sân khấu mà ㅋㅋ
J: 대신 방송 나가는 날엔 그 장면 나올 때 눈 감고 있을게 || Bù lại, hôm phim lên sóng, tới cảnh đó anh sẽ nhắm mắt
P: cafe | 내일 촬영장에 커피 또 보낼게. 서도현 씨 것도 ㅋㅋ || Mai anh lại gửi cà phê tới phim trường. Có cả phần Seo Dohyun ㅋㅋ
`},
{ t: 'Khi anh mệt', s: `
# 02:10
J: 자? || Em ngủ chưa
J: 미안, 자고 있으면 일어나지 마 || Xin lỗi, đừng dậy nếu đang ngủ
? Em chưa ngủ, anh sao vậy?{+2} / (Đọc lúc 7 giờ sáng) Anh ơi?{+1}
1| J: 오늘 안무 평가가 있었어. 하이라이트에서 동작 하나 틀렸어 || Hôm nay bị đánh giá vũ đạo. Anh sai một động tác ở đoạn cao trào
2| J: 새벽에 연락해서 미안. 어제 안무 평가에서 동작 하나 틀렸어 || Xin lỗi tối qua nhắn em khuya. Hôm qua anh bị đánh giá vũ đạo, sai một động tác
J: 다들 괜찮다는데 계속 생각나 || Mọi người bảo không sao nhưng anh cứ nghĩ mãi
J: 가끔 내가 거기 설 만큼 괜찮은 사람인지 무서워 || Đôi khi anh sợ mình không đủ tốt để đứng ở đó
? Anh không cần hoàn hảo đâu{+2} / Mười năm trước anh cũng vượt qua được mà{+2} / Muốn em gọi không?{+2}
1| J: ...응. 그런 말 들은 지 진짜 오래됐다 || ...Ừm. Lâu lắm rồi không ai nói với anh câu đó
2| J: 그렇네. 그때는 그 쪽지가 있었고, 지금은 네가 있어 || Ừ nhỉ. Hồi đó anh có tờ giấy note. Giờ thì có em
3| N: Cuộc gọi · 1 giờ 12 phút. Phần lớn thời gian anh ấy chỉ im lặng nghe bạn nói.
J: 여기 있어 줘서 고마워 || Cảm ơn em đã ở đây
J: 진심이야, 너는 내 버팀목이야 || Anh nói thật, em là chỗ dựa của anh đấy
`},
{ t: 'Tin đồn', s: `
# 11:00
J: 기사 봤어? || Em thấy tin chưa
N: Một trang tin đăng: "Thành viên Ryu của B bị bắt gặp hẹn hò?" Hoá ra là ảnh Ryu đi ăn với chị gái.
J: 류 형은 누나랑 밥 먹은 건데 열애설이 났어 || Ryu hyung đi ăn với chị gái thôi mà cũng thành tin đồn
J: 팬들이 아침 내내 싸우고 있어 || Fan cãi nhau cả buổi sáng
? Vậy mình phải cẩn thận hơn{+2} / Anh có sợ không?{+1}
1| J: 응. 이런 거 겪게 해서 미안해 || Ừ. Anh xin lỗi vì em phải chịu những điều này
2| J: 무서워. 내가 아니라, 사람들이 너를 나쁘게 말할까 봐 || Có. Không phải sợ cho anh, mà sợ em bị người ta nói xấu
J: 만약 무슨 일이 생기면 너부터 지킬게. 약속해 || Nếu một ngày có chuyện gì, anh sẽ bảo vệ em trước. Anh hứa
? Mình cùng nhau đối mặt{+2} / Em tin anh{+2}
1| J: 함께. 그 말 좋다 || Cùng nhau. Anh thích từ đó
2| J: 실망시키지 않을게 || Anh sẽ không để em thất vọng
# 22:30
J: 오늘 폰 배경화면 바꿨어 || Hôm nay anh đổi hình nền điện thoại
P: moon | 새 배경화면. 달은 우리 암호야 || Hình nền mới. Mặt trăng là mật mã của mình
J: 아무도 모를 거야 ㅋㅋ || Không ai biết đâu ㅋㅋ
`},
{ t: 'Bài hát nửa đêm', s: `
# 23:11
J: 이어폰 어디 있어 || Em ơi tai nghe em đâu
J: 껴 봐 || Đeo vào đi
V: 0:47 | Bản demo "Ten Years", chỉ có giọng JK và tiếng guitar
J: 이 버전은 아무도 안 들어 봤어, 너 빼고 || Phiên bản này chưa ai nghe cả, trừ em
? Hay quá, em nổi da gà{+2} / Em nghe 10 lần rồi{+2} / Đoạn cuối anh hát gì vậy?{+1}
1| J: 도시락 나눠 준 사람을 위해 부른 거니까 ㅋㅋ || Anh hát cho người chia hộp cơm năm ấy mà ㅋㅋ
2| J: 3분 전에 보냈는데 10번?? ㅋㅋ 너무 좋다 || Mới gửi 3 phút mà 10 lần?? ㅋㅋ Anh vui lắm
3| J: "10년이 걸렸어, 너에게 닿기까지"... 오글거리지 🙈 || "Mất mười năm, anh mới chạm được tới em"... nghe sến không 🙈
J: 오늘이 우리가 연락한 지 15일째야 || Hôm nay là ngày thứ 15 tụi mình nói chuyện
J: 반달밖에 안 됐는데 평생 알고 지낸 것 같아 || Nửa tháng thôi mà anh thấy như đã quen em cả đời
? Em cũng vậy{+2} / Sến quá đó anh ㅋㅋ{+1}
2| J: 오글거리면 어때 ㅋㅋ || Sến thì sao ㅋㅋ
J: 잘 자. 마지막 굿나잇은 내 거야 🌙 || Ngủ ngon nhé. Chúc ngủ ngon cuối cùng là của anh 🌙
`},
{ t: 'Tokyo', s: `
# 09:00
J: 일본 가는 비행기 탔어. 3일 투어야 || Anh lên máy bay đi Nhật rồi. Tour 3 ngày
J: 사 오길 바라는 거 있어? || Có gì muốn anh mua không?
? Chỉ cần anh về an toàn{+2} / Kitkat matcha!{+1}
1| J: ...너는 매번 내가 뭐라고 대답할지 모르게 만들어 || ...Lần nào em cũng làm anh không biết trả lời sao
2| J: 말차 킷캣 한 박스, 접수 ㅋㅋ || Một thùng kitkat matcha, ghi nhận ㅋㅋ
# 21:30
P: window | 호텔 뷰. 네가 없어 || View khách sạn. Thiếu em
J: 여기는 서울이랑 시간이 같아. 베트남보다 2시간 빠르지? || Ở đây giờ giống Seoul, nhanh hơn Việt Nam 2 tiếng nhỉ
J: 저녁 먹었어? 오늘 촬영은 어땠어? || Em ăn tối chưa? Hôm nay quay phim thế nào?
? Mệt nhưng ổn{+1} / Hôm nay mưa không?{+2}
1| J: 그럼 따뜻한 물로 씻고 일찍 쉬어 || Vậy tắm nước ấm rồi nghỉ sớm nha
2| J: 도쿄는 비가 조금 와. 하늘도 내 마음 아나 봐 || Mưa nhẹ ở Tokyo. Đúng là trời hiểu anh
S: 모든 날, 모든 순간 | 폴킴 Paul Kim | 호텔에서 이 노래 듣고 있어 || Anh đang nghe bài này ở khách sạn
J: 내일은 하루 종일 리허설이라 연락 못 할 수도 있어. 화내지 마 || Mai anh tổng duyệt cả ngày, có thể nhắn ít. Đừng giận nha
`},
{ t: 'Một ngày tệ', s: `
# 18:45
M: Anh ơi tập phim hôm qua lên sóng, bình luận chê em diễn dở đầy ra
M: Hôm nay đạo diễn còn mắng em trước cả đoàn
J: 1분만 기다려 || Đợi anh 1 phút
N: JK đang gọi... (từ hậu trường)
N: Cuộc gọi · 8 phút. Phía sau có tiếng nhân viên gọi tên anh ấy liên tục.
J: 리허설 가야 해. 근데 이거 들어 || Anh phải lên tổng duyệt rồi. Nhưng nghe anh nè
J: 너 연기 정말 잘했어. 나 다 봤어, 마지막 장면에서 울었어 || Em diễn rất tốt. Anh xem hết rồi, khóc ở cảnh cuối luôn
J: 오늘 저녁은 먹고 싶은 거 먹어, 내가 살게. 거절 금지 || Tối nay em đi ăn món em thích, anh trả tiền. Không được từ chối
? Cảm ơn anh, em đỡ hơn rồi{+2} / Anh đang bận mà còn gọi...{+1}
1| J: 다행이다. 나아졌으면 됐어 || Tốt rồi. Đỡ hơn là được
2| J: 바빠도 상관없어. 리허설보다 네가 더 중요해 😤 (매니저한텐 비밀) || Bận thì bận. Em quan trọng hơn tổng duyệt 😤 (Đừng nói với quản lý)
# 23:40
J: 뭐 먹었어? || Ăn gì rồi?
? Tteokbokki với gà rán{+1} / Lẩu một người{+1}
1| J: 완벽한 힐링 메뉴네 ㅋㅋ || Chuẩn đồ ăn chữa lành ㅋㅋ
1| P: food | 나도 먹고 싶어졌어 || Anh cũng thèm rồi đó
2| J: 다음엔 내가 맞은편에 앉을게, 2인분으로 || Lần sau anh ngồi đối diện, lẩu hai người
J: 내일은 악플이 안 들리게 크게 노래할게 ㅋㅋ || Mai anh hát thật to để át hết mấy bình luận ác ý ㅋㅋ
`},
{ t: 'Kí hiệu trên sân khấu', s: `
# 17:00
J: 오늘 콘서트 라이브 스트리밍 있어 || Tối nay concert có livestream đó
J: 7번째 곡, 나 잘 봐 || Bài thứ 7, để ý anh nha
# 21:20
N: Bài thứ 7 là "Ten Years". Đến đoạn bridge, JK quay về phía camera, chạm tai trái hai lần, rồi vẽ một vòng tròn nhỏ trên lòng bàn tay, hình mặt trăng.
N: Bình luận livestream chạy loạn: "Kí hiệu gì vậy?", "JK đang nhắn cho ai đó hả?"
# 23:50
J: 봤어? || Thấy không?
? Thấy rồi, mặt trăng hả?{+2} / Fan đang đoán loạn kìa ㅋㅋ{+1}
1| J: 맞아. 달 예쁘지? 🌙 || Đúng rồi. Trăng đẹp không? 🌙
2| J: 신경 쓰지 마 ㅋㅋ 팬을 위한 신호라고 할 거야. 사실 맞아. 1호 팬 || Kệ họ ㅋㅋ Anh sẽ nói là kí hiệu cho fan. Mà đúng là cho fan thật. Fan số 1
P: stage | 4만 개의 불빛 속에서 한 사람만 찾았어 || Bốn vạn ánh đèn, nhưng anh chỉ tìm một người
J: 내일 서울 가. 미치도록 보고 싶어 || Mai về Seoul rồi. Nhớ em muốn điên
`},
{ t: 'Về nhà', s: `
# 14:30
P: airport | 착륙했어 || Hạ cánh rồi
J: 인천 도착. 공항에 팬들이 엄청 많아 || Về tới Incheon rồi. Fan ra sân bay đông lắm
J: 킷캣 충분히 샀는데 다음 주에나 줄 수 있어 || Anh mua đủ kitkat cho em rồi, nhưng phải đợi tuần sau mới đưa được
? Không sao, em đợi được{+2} / Em ăn từng cái qua màn hình được không ㅋㅋ{+1}
1| J: 너는 항상 "기다릴 수 있어"라고 해. 언젠가는 안 기다리게 해 주고 싶어 || Em lúc nào cũng nói "đợi được". Anh muốn một ngày em không phải đợi nữa
2| J: 경비실에 맡겨 둘게 ㅋㅋ || Anh gửi qua bảo vệ chung cư nhé ㅋㅋ
# 22:00
J: 숙소 도착 || Anh về kí túc xá rồi
J: 씻고, 눕고, 너한테 연락하기. 행복은 이렇게 단순해 || Tắm xong, nằm, nhắn tin cho em. Hạnh phúc đơn giản thế thôi
? Hạnh phúc của em cũng vậy{+2} / Ngủ sớm đi, mệt rồi{+1}
1| J: 그럼 우리 같은 행복이네 || Vậy mình hạnh phúc giống nhau rồi
2| J: 5분만 더... 10분 || Nhắn thêm 5 phút nữa thôi... 10 phút
`},
{ t: 'Bức ảnh mờ', s: `
# 07:55
J: 놀라지 마 || Em ơi đừng hoảng
J: 어떤 사이트에 흐릿한 사진이 올라왔어. 한강 편의점에서 나랑 너 같다는 글이야 || Có trang đăng ảnh mờ, đoán là anh với em ở cửa hàng tiện lợi gần sông Hàn
N: Bức ảnh nhoè, chỉ thấy một chàng trai đội mũ và một cô gái mặc áo khoác be. Tiêu đề: "JK nhóm B và nữ diễn viên {name}?"
? Là em hả??{+1} / Em xin lỗi, đáng lẽ em không nên ra ngoài{+1} / Anh có sao không?{+2}
1| J: 그날 맞아. 근데 네 얼굴은 안 보여, 걱정 마 || Đúng là hôm đó. Nhưng không thấy mặt em đâu, yên tâm
2| J: 네 잘못 아니야. 나오자고 한 건 나잖아 || Không phải lỗi của em. Anh là người rủ em mà
3| J: 나는 괜찮아. 너만 걱정돼 || Anh không sao. Anh chỉ lo cho em thôi
J: 두 회사에서 처리 중이야. 너한테 피해 안 가게 할게 || Hai công ty đang xử lý. Anh sẽ không để em bị ảnh hưởng
J: 며칠 동안은 만나지 말자. 미안해 || Mấy ngày tới mình tạm không gặp nhé. Anh xin lỗi
? Em hiểu mà{+2} / Em buồn...{+1}
1| J: 이해해 줘서 고마워. 원래 내가 달래 줘야 하는데 || Cảm ơn em đã hiểu. Lẽ ra anh phải là người dỗ em
2| J: 나도 슬퍼. 그래도 며칠뿐이야, 약속해 || Anh cũng buồn. Nhưng chỉ vài ngày thôi, anh hứa
# 23:00
J: 달 예쁘지? || Trăng đẹp không?
J: 오늘은 이 말을 여러 번 해야 할 것 같아 || Hôm nay anh cần hỏi câu này nhiều lần
? Hôm nay mưa không?{+2} / Em ở đây mà{+2}
1| J: ...비 많이 와. 내 마음속에 || ...Mưa to lắm. Trong lòng anh ấy
2| J: 응. 그거면 돼 || Ừ. Chỉ cần vậy thôi
`},
{ t: 'Lựa chọn', s: `
# 16:00
J: 매니저 형이 물어봤어 || Quản lý hyung hỏi anh rồi
J: 아직 대답 안 했어. 너한테 먼저 묻고 싶었어 || Anh chưa trả lời. Anh muốn hỏi em trước
J: "제가 아니에요"라고 할 수도 있고, 형한테만 사실대로 말할 수도 있어 || Anh có thể nói "không phải anh". Hoặc nói thật với hyung, chỉ với hyung thôi
? Em nghĩ anh nên nói thật với anh ấy{+2} / Em lùi lại một thời gian cũng được{0} / Anh quyết đi, em theo anh{+1}
1| J: 나도 그렇게 생각해. 나를 믿는 사람한테 거짓말하는 건 아니야 || Anh cũng nghĩ vậy. Nói dối người tin mình thì không đúng
2| J: 싫어. 10년 전엔 연락처도 못 물어봤어. 또 놓치기 싫어 || Không. Mười năm trước anh còn không dám xin số em. Anh không muốn lỡ thêm lần nào nữa
3| J: 그럼 솔직하게 말할게. 너를 계속 어둠 속에 숨겨 두고 싶지 않아 || Vậy anh nói thật. Vì anh không muốn giấu em trong bóng tối mãi
J: 오늘 밤에 형이랑 얘기할게. 기다려 줘 || Tối nay anh nói chuyện với hyung. Đợi anh nhé
# 23:45
J: ... || ...
J: 아직 얘기 중이야. 먼저 자 || Anh vẫn đang nói chuyện. Em ngủ trước đi
J: 아니. 자지 마. 조금만 더 기다려 줘 || Không. Đừng ngủ. Đợi anh thêm chút
? Em đợi{+2} / Cố lên!{+2}
1| J: 응. 네가 기다린다는 것만으로 용기가 나 || Ừ. Biết em đang đợi là anh đủ can đảm rồi
2| J: 바로 그 말. 다녀올게 || Đúng chữ đó. Anh vào đây
`},
{ t: 'Quản lý hyung', s: `
# 00:40
J: 끝났어 || Xong rồi
J: 형이 한참 말이 없다가 물어봤어: "그 사람이 너를 행복하게 해?" || Hyung im lặng rất lâu. Rồi hỏi: "Cô ấy có làm cậu hạnh phúc không?"
J: 그렇다고 했어. 아주 많이 || Anh nói có. Rất nhiều
J: 형이 그랬어: "그럼 두 배로 조심해. 내가 수습하게 만들지 마" || Hyung bảo: "Vậy thì cẩn thận gấp đôi. Đừng để anh phải đi dọn dẹp"
? Thật hả?? Anh ấy đồng ý?{+2} / Em run quá...{+1}
1| J: 허락은 아니고 "못 본 걸로 할게"야 ㅋㅋ 아이돌한테는 이 정도면 최고야 || Không phải đồng ý. Là "coi như không thấy" ㅋㅋ Với idol thế là quá tốt rồi
2| J: 이제 괜찮아. 다 괜찮아 || Không sao rồi em. Không sao rồi
J: 형이 또 그랬어: "편의점에서 만나지 마, 바보야" || Hyung còn dặn: "Đừng gặp nhau ở cửa hàng tiện lợi nữa, ngốc vừa thôi"
# 12:00
J: 4시간밖에 못 잤는데 정신이 말짱해 || Anh ngủ được 4 tiếng mà thấy tỉnh như sáo
J: 마음의 짐이 반으로 줄었어 || Gánh nặng nhẹ đi một nửa
? Anh dũng cảm lắm{+2} / Từ giờ mình gặp ở đâu?{+1}
1| J: 네가 있으니까 용감해진 거야 || Dũng cảm vì có em
2| J: 아이디어 있어. 비밀 ㅋㅋ || Anh có ý tưởng rồi. Bí mật ㅋㅋ
`},
{ t: 'Món quà không vì lí do gì', s: `
# 00:00
J: 딱 자정! || Đúng 0 giờ!
J: 오늘은 특별한 날이 아니야 || Hôm nay không phải ngày đặc biệt gì
J: 그래서 특별한 날로 만들고 싶어 || Nên anh muốn biến nó thành ngày đặc biệt
J: 아침에 문 열어 봐, 선물 있어 || Sáng mai mở cửa nhé, có quà
# 08:00
N: Trước cửa có một hộp nhỏ màu xanh đêm, kèm tấm thiệp: "Gửi người viết chữ Cố lên. Từ chàng khách mời năm ấy."
P: necklace | 초승달 목걸이, 내가 직접 골랐어 || Mặt dây chuyền trăng khuyết, anh tự chọn
? Đẹp quá, em đeo luôn đây{+2} / Sao tự nhiên tặng quà?{+1}
1| J: 사진 보여 줘. 얼굴 말고 목걸이만 ㅋㅋ || Chụp cho anh xem với. Không cần mặt, chỉ cần dây chuyền thôi ㅋㅋ
2| J: 달은 우리 거니까. 매일 하고 다녔으면 좋겠어 || Vì mặt trăng là của mình mà. Anh muốn em mang nó theo mỗi ngày
J: 나도 똑같은 거 옷 안에 하고 있어. 무대에서는 아무도 몰라 || Anh cũng có một cái giống vậy, đeo trong áo. Trên sân khấu không ai thấy
J: 근데 나는 거기 있는 거 알아 || Nhưng anh biết nó ở đó
# 22:00
J: 오늘 행복했어? || Hôm nay em có vui không?
? Vui nhất tháng{+2} / Vui, nhưng nhớ anh{+2}
1| J: 목표 달성 ✅ || Mục tiêu đạt được ✅
2| J: 나도. 내일 만나자 || Anh cũng vậy. Mai được gặp rồi
`},
{ t: 'Phở của JK', s: `
# 18:00
J: 비밀 아이디어 공개: 마포에 있는 사촌 형 집이 비어 있어. 부엌도 있어 || Ý tưởng bí mật đây: nhà anh họ anh ở Mapo đang trống. Có bếp
J: 너한테 요리해 주고 싶어 || Anh muốn nấu cho em ăn
J: 베트남 음식으로 || Món Việt Nam
? Anh biết nấu món Việt?{+1} / Nghe nguy hiểm ㅋㅋ{+1}
1| J: 영상 14개 봤어. 쌀국수 정도야 😎 || Anh xem 14 video rồi. Phở chứ gì 😎
2| J: 이번 한 번만 믿어 줘 😤 || Tin anh lần này thôi 😤
# 21:30
P: pho | 완성. 웃지 마 || Thành phẩm. Đừng cười
N: Nước dùng hơi ngọt, bánh phở hơi nát, hành lá thái to như ngón tay. Bạn ăn hết sạch.
? Ngon nhất em từng ăn{+2} / Hơi nhạt nhưng em vui{+2} / Ở Việt Nam mà nấu thế này là bị mắng ㅋㅋ{+1}
1| J: 거짓말인 거 티 나는데 받을게 ㅋㅋ || Nói dối thấy rõ nhưng anh nhận ㅋㅋ
2| J: 다음엔 네가 가르쳐 줘 || Lần sau em dạy anh nhé
3| J: 😭😭😭 그럼 네가 가르쳐 줘야 해 || 😭😭😭 Vậy em phải dạy anh đó
# 23:59
J: 오늘 처음으로 이렇게 오래 같이 있었다 || Hôm nay là lần đầu tiên mình ở cạnh nhau lâu như vậy
J: 이런 날이 아주 많았으면 좋겠어 || Anh muốn có thật nhiều ngày như vậy nữa
`},
{ t: 'Các anh biết rồi', s: `
# 13:00
J: 저기... || Em ơi...
J: 쌀국수 사진을 B 단톡방에 잘못 보냈어 || Anh lỡ gửi ảnh phở vào nhóm chat chung của B
J: "여자친구가 맛있대"라는 말까지 😇 || Kèm dòng "bạn gái khen ngon" 😇
? ANH ƠI?!{+1} / Rồi các anh nói gì?{+1}
1| J: 알아 알아 알아 😭 || Anh biết anh biết anh biết 😭
2| J: 여기, 요약해 줄게 || Đây, anh tóm tắt cho em nè
P: members | 12시 58분, "B" 단톡방 || Nhóm chat "B" lúc 12:58
J: 하늘이 형: "진작 알았어. 막내가 맨날 폰 보고 웃더라" || Haneul hyung: "Biết lâu rồi. Thằng nhóc cười với điện thoại suốt"
J: 도원이 형: "날씨 앱 맞지" || Dowon hyung: "APP THỜI TIẾT ĐÚNG KHÔNG"
J: 류 형: "제수씨 언제 보여 줄 거야" || Ryu hyung: "Bao giờ cho gặp em dâu"
J: 서진이 형은 박수 이모티콘만 40개 보냈어 || Seojin hyung chỉ gửi 40 cái sticker vỗ tay
? ㅋㅋㅋ các anh dễ thương quá{+2} / Em ngại quá trời{+1}
1| J: 귀엽긴 뭐가 귀여워, 이제 평생 놀림받게 생겼어 || Dễ thương gì, từ giờ anh bị trêu cả đời rồi
2| J: 다들 너 좋아해. 막내를 행복하게 해 줘서 고맙대 || Mọi người quý em lắm. Họ nói muốn cảm ơn em vì làm thằng em của họ vui
# 22:00
J: 마음이 너무 편해. 이제 나한테 제일 소중한 사람들이 다 너를 알아 || Anh nhẹ lòng lắm. Giờ những người quan trọng nhất với anh đều biết về em
`},
{ t: 'Mẫu người lý tưởng', s: `
# 15:00
J: 오늘 팬미팅 있어. 이상형 질문 자주 받거든 || Hôm nay có fanmeeting. Hay bị hỏi mẫu người lý tưởng lắm
J: 뭐라고 대답했으면 좋겠어? || Em muốn anh trả lời sao
? Nói đại đi, ví dụ "người tốt bụng"{+1} / Tuỳ anh, em tò mò{+2}
1| J: 너무 뻔하다 ㅋㅋ || Nhàm thế ㅋㅋ
2| J: 그럼 라이브 봐 || Vậy xem livestream nhé
# 17:40
N: MC hỏi: "Mẫu người lý tưởng của JK là gì?"
N: JK nghĩ một lúc: "Người chia cho mình nửa hộp cơm khi chẳng ai để ý đến mình. Người... làm mình muốn cố gắng thêm một ngày nữa."
N: Khán phòng hét lên. MC cười: "Cụ thể quá vậy!"
# 20:00
J: 너무 구체적이었나 🙈 || Có cụ thể quá không 🙈
? Lộ quá đó anh!!{+1} / Em nghe mà muốn khóc{+2}
1| J: ㅋㅋㅋ 그 장면 보고 누가 눈치챌까 봐 떨렸어 || ㅋㅋㅋ Anh nói xong còn run, sợ có người đoán ra
2| J: 울지 마. 사실을 말했을 뿐이야 || Đừng khóc. Anh chỉ nói sự thật thôi
J: 언젠가 사람들 앞에서 네 이름을 당당하게 말하고 싶어 || Anh muốn một ngày nào đó nói thẳng tên em trước mọi người
J: 지금은 아니지만. 그러고 싶어 || Chưa phải bây giờ. Nhưng anh muốn
`},
{ t: 'Lần đầu giận nhau', s: `
# 21:00
M: Hôm nay anh không nhắn em tin nào luôn
M: Em đợi từ sáng tới giờ
N: Đã gửi. Chưa có trả lời.
# 23:48
J: 미안해 || Em ơi anh xin lỗi
J: 오늘 새벽 5시부터 뮤비 촬영이라 폰을 다 걷어 갔어 || Hôm nay quay MV từ 5 giờ sáng, điện thoại bị thu hết
J: 근데 그건 핑계야. 어젯밤에 미리 말했어야 했어 || Nhưng đó không phải lí do. Đáng lẽ anh phải báo em từ tối qua
? Em biết anh bận, nhưng em vẫn buồn{+2} / Thôi không sao{0} / Em lo lắm đó{+2}
1| J: 슬퍼해도 돼. 솔직하게 말해 줘서 고마워 || Em có quyền buồn. Cảm ơn em nói thật với anh
2| J: 네 "괜찮아"는 하나도 안 괜찮아 보여 🥲 다 말해, 들을게 || "Không sao" của em nghe như có sao lắm 🥲 Em cứ nói đi, anh nghe
3| J: 걱정시켜서 미안해. 정말 미안해 || Anh xin lỗi vì làm em lo. Thật sự xin lỗi
J: 규칙 하나 더 만들자 || Mình đặt thêm một quy tắc nhé
J: 규칙 6: 바쁜 날엔 미리 "🌙" 하나 보낼게. 그거 보면 내가 잘 있고 너 보고 싶어 한다는 뜻이야 || Quy tắc 6: Ngày nào bận, anh sẽ nhắn trước một chữ "🌙". Thấy chữ đó là biết anh vẫn ổn và đang nhớ em
? Đồng ý{+2} / Phải giữ lời đó{+1}
1| J: 사인 완료, 이번엔 진짜 약속이야 || Kí tên đóng dấu, lần này là lời hứa thật
2| J: 지킬게. 안 지키면 쌀국수 한 번 더 끓이는 벌 받을게 ㅋㅋ || Anh giữ. Không giữ thì phạt anh nấu phở lần nữa ㅋㅋ
J: 화해하자? || Làm hoà nha?
M: Làm hoà 🤙
J: 마지막 굿나잇은 여전히 내 거야 🌙 || Chúc ngủ ngon cuối cùng vẫn là của anh 🌙
`},
{ t: 'Tuyết đầu mùa', s: `
# 06:00
J: 🌙 || 🌙
J: (오늘 하루 종일 촬영이라 미리 보내. 규칙 6 지켰다) || (Hôm nay quay cả ngày, anh báo trước nè. Đúng quy tắc 6 nha)
# 19:30
J: 창밖 봐 봐 || Em nhìn ra ngoài cửa sổ đi
J: 첫눈이야! || TUYẾT ĐẦU MÙA!
P: snow | 녹음실 밖 || Ngoài phòng thu
J: 첫눈을 좋아하는 사람이랑 같이 보면 영원히 함께한대 || Người ta nói ngắm tuyết đầu mùa với người mình thích thì sẽ ở bên nhau mãi
S: 첫눈처럼 너에게 가겠다 | 에일리 Ailee | 첫눈 오는 날엔 이 노래지 || Ngày tuyết đầu mùa thì phải nghe bài này
J: 나올래? 10분만. 지금 너희 집 앞이야 || Em có muốn ra không? 10 phút thôi. Anh ở ngay dưới nhà em
? Chạy xuống liền!{+2} / Anh ở dưới nhà em?!{+1}
1| N: Bạn chạy xuống, quên cả đội mũ. JK quàng chiếc khăn của anh ấy cho bạn.
2| N: Bạn nhìn xuống. Một bóng người đội mũ đen đang vẫy tay dưới đèn đường.
N: Hai người đứng dưới tuyết đúng 10 phút. Không ai nói gì nhiều.
# 22:30
J: 이제 영원히 같이 있어야 해. 첫눈의 법칙이야 || Giờ thì phải ở bên nhau mãi rồi. Luật của tuyết đó
? Em không phản đối{+2} / Luật này anh tự đặt ra đúng không{+1}
1| J: 취소 불가야 ㅋㅋ || Không được rút lại đâu ㅋㅋ
2| J: ...맞아 ㅋㅋ 근데 이미 효력 발생했어 || ...Ừ đúng ㅋㅋ Nhưng có hiệu lực rồi
`},
{ t: 'Con chào cô ạ', s: `
# 20:00
J: 너 베트남에 계신 어머니랑 매주 통화하지? || Em gọi cho mẹ ở Việt Nam hằng tuần đúng không?
J: 내가... 어머니께 인사드려도 될까? 음성 메시지로만 || Anh có thể... chào mẹ một câu được không? Chỉ qua tin nhắn thoại thôi
? Anh chắc chưa?{+1} / Mẹ em sẽ sốc lắm ㅋㅋ{+1}
1| J: 확실해. 일주일 내내 연습했어 || Chắc. Anh tập cả tuần rồi
2| J: 연습했으니까 괜찮아 ㅋㅋ || Anh tập rồi, không sao đâu ㅋㅋ
V: 0:09 | "Con chào cô ạ. Con là Junki. Con... thương {name} lắm ạ." (JK nói bằng tiếng Việt)
J: 틀린 데 있어? 50번 연습했어 || Có sai chỗ nào không? Anh tập 50 lần đó
? Hoàn hảo luôn{+2} / Chữ "thương" anh đọc thành "thường" ㅋㅋ{+1}
1| J: 휴... || Phù...
2| J: 헐 "thường"이면 사랑 안 한다는 말 같잖아 ㅋㅋㅋ 다시 녹음할게 || Trời ơi "thường" nghe như không thương ㅋㅋㅋ Để anh thu lại
# 22:40
M: Mẹ em nghe rồi
M: Mẹ bảo: "Thằng bé phát âm dễ thương. Bảo nó ăn uống đầy đủ vào."
J: ... || ...
J: 나 울었어. 진짜로 || Anh khóc rồi đấy. Thật
J: 내일이 우리 30일째야. 내일 밤 비워 둬. 11시 || Mai là ngày thứ 30 của mình. Em dành cho anh tối mai nhé. 11 giờ
? Em sẽ đến{+2} / Ở đâu vậy anh?{+1}
2| J: 비밀. 내일 주소 보낼게 || Bí mật. Mai anh gửi địa chỉ
`},
{ t: 'Hộp cơm thứ hai', s: `
# 18:00
J: 소식 들었어? '주말 캠프' 10주년 특집에 우리 둘 다 섭외됐대 || Em nghe tin chưa? Show "Weekend Camp" làm đặc biệt kỉ niệm 10 năm, mời cả hai đứa mình
J: 녹화 끝나고, 밤 11시에 세트장 부엌으로 와. 김 PD님이 열쇠 맡겨 주셨어 || Quay xong, 11 giờ đêm em ra căn bếp trường quay nhé. PD Kim gửi chìa khoá cho anh rồi
# 23:00
N: Trường quay đã tắt gần hết đèn. Căn bếp vẫn y như 10 năm trước, chỉ cũ hơn một chút.
N: JK ngồi ở đúng cái góc năm ấy, trước mặt là một hộp cơm. Trứng cuộn bị cháy một góc, y hệt hộp cơm của bạn ngày đó.
N: "이번엔 내가 반 나눠 줄게" (Lần này để anh chia cho em một nửa nhé), anh ấy nói, cười như chàng trai 10 năm trước.
N: Trên nắp hộp có một tờ giấy note, chữ tiếng Việt nghiêng nghiêng: "Cố lên. Và ở bên anh thật lâu nhé."
# 23:40
J: 직접 말하면 울 것 같아서 문자로 할게 || Anh nhắn vì nói trực tiếp chắc sẽ khóc mất
J: 30일 전에 손이 떨려서 세 번이나 오타 내면서 첫 문자 보냈어 || 30 ngày trước anh nhắn tin đầu tiên cho em, tay run tới mức gõ sai 3 lần
J: 지금 너는 매일 아침 처음, 매일 밤 마지막으로 생각나는 사람이야 || Giờ em là người anh nghĩ tới đầu tiên mỗi sáng và cuối cùng mỗi tối
>=115| J: 하나 더 있어 || Anh có thêm một thứ nữa
>=115| P: ring | 청혼 아니야! 약속 반지야. 항상 너한테 돌아오겠다는 약속 || Không phải cầu hôn đâu! Là nhẫn hứa. Hứa là anh sẽ luôn tìm về em
>=115| J: 온 세상 앞에서 네 이름을 말할 수 있는 날까지, 기다려 줄 수 있어? || Đợi đến ngày anh có thể nói tên em trước cả thế giới, em đợi anh được không?
>=115| ? Em đợi được. Lần này là em muốn đợi{+2} / Không cần đợi, em ở ngay đây rồi{+2}
>=115| 1| J: 그럼 오래 기다리지 않게 할게 || Vậy anh sẽ làm sao cho em không phải đợi lâu
>=115| 2| J: ...응. 넌 바로 여기 있구나 || ...Ừ. Em ở ngay đây rồi
>=115| J: 10년 전엔 네가 나를 구해 줬고, 앞으로는 내가 너를 지킬게 || Mười năm trước em cứu anh, từ giờ để anh bảo vệ em
>=115| N: KẾT THÚC ĐẸP · "Hộp cơm thứ hai"
<115| J: 부족한 게 많은 거 알아. 둘 다 바쁘고, 숨겨야 하고, 자주 기다리게 하고 || Anh biết mình còn nhiều thiếu sót. Cả hai đều bận, phải giấu, nhiều lúc để em đợi
<115| J: 그래도 계속 노력할게. 10년 동안 너를 생각하며 버틴 것처럼 || Nhưng anh sẽ tiếp tục cố gắng. Như mười năm qua anh đã cố gắng vì nghĩ tới em
<115| ? Em cũng sẽ cố gắng cùng anh{+2} / Từ từ mình đi tiếp nhé{+1}
<115| J: 고마워. 달 예쁘지? 🌙 || Cảm ơn em. Trăng đẹp không? 🌙
<115| N: KẾT THÚC · "Mười năm và một ngày", một khởi đầu mới
`}
  ]
};

(window.SDATA = window.SDATA || {})[STORY1.id] = STORY1;
