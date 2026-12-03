/* =========================================================
   KHO BÀI VIẾT CỦA BẾP CÔ KỸ (chỉ bài bếp & bán hàng)
   Từ 03/12/2026: bài chuyện nhà, nội ngoại, vườn, sống khỏe, đi đây đó, chồng con
   chuyển sang trang cá nhân của Cô Kỹ (kho riêng). Ở đây chỉ để muc "bep" hoặc "ban".
   Mỗi bài là một khối { ... }. Thêm bài mới: chép một khối, sửa nội dung.
   - ngay   : ngày chị đăng gốc trên Facebook, dạng "2024-11-24" (để "" nếu chưa rõ)
   - muc    : "bep" (chuyện bếp) · "nha" (chuyện nhà) · "ban" (bếp bán)
              · "noingoai" · "vuon" · "khoe" · "di" (đi đây đó)
   - tieuDe : tiêu đề ngắn
   - anh    : tên ảnh trong thư mục img/, ảnh đầu là ảnh bìa
   - noiDung: nguyên văn bài, xuống dòng bình thường
   - nguon  : "Facebook" nếu bài đăng lần đầu trên Facebook
   - loa    : (tùy chọn) bài Cô Kỹ KÊU GỌI ĐẶT HÀNG thì ghi một câu ngắn, vd  loa:"Mẻ kim chi mới, nhận đơn đến hết thứ Bảy ạ!"
              → trang chủ hiện cái loa rung + nút "📣 Đang nhận đơn" (tin-moi.js). Bếp đang nghỉ thì loa tự ẩn.
   - link   : (tùy chọn) {href:"youtube/", chu:"chữ trên nút"} – nút dẫn sang trang/khối khác trong khung đọc bài
   - loaDen : (tùy chọn) loa hiện đến hết ngày này, dạng "2026-11-30"; bỏ trống = 3 ngày sau ngày đăng
   Bài mới nhất tự lên bảng TIN MỚI trên căn bếp. Link mở thẳng bài: bepcoky.com/#bai=<tên ảnh bìa bỏ -01.jpg>, vd #bai=261126
   LƯU Ý: kho GitHub công khai – không đưa ảnh các con, ảnh chụp tin nhắn,
   số điện thoại hay thông tin của khách vào đây.
   ========================================================= */
window.BAI_VIET = [
{ngay:"2026-11-28", muc:"bep", tieuDe:"Bếp Cô Kỹ có kênh YouTube rồi các bác ơi!", anh:["youtube-bepcoky-01.webp"], nguon:"Bếp Cô Kỹ",
link:{href:"youtube/", chu:"▶ Đọc bài và bấm Đăng ký kênh"},
noiDung:`Các bác ơi, Bếp Cô Kỹ mở kênh YouTube rồi ạ: Bếp Cô Kỹ – @bepcoky 🥰

Chọn đúng · Nấu lành · Khỏe đẹp cả nhà. Kênh Gieo Mầm Sức Khỏe "gieo" hiểu biết về sức khỏe, còn em xin phần "chăm, nuôi lớn" hiểu biết ấy ngay trong căn bếp: đi chợ chọn đúng, soi nhãn, nấu và bảo quản cho lành để cả nhà khỏe từ trong, đẹp ra ngoài.

Mỗi tuần em lên sóng 4 buổi:
- Thứ Hai – Nấu lành: món nhà làm và vì sao em làm thế
- Thứ Tư – Chọn đúng: đi chợ, soi nhãn, giải oan đồ bếp
- Thứ Sáu – Mâm cơm cả nhà: món quê, bữa cơm nhà
- Chủ nhật – Bí mật của…: chuyện đằng sau một gia vị

01/12 em ra mắt trailer "Em là Kỹ – chào các bác". Các bác bấm Đăng ký kênh và bật chuông giúp em nhé, em cảm ơn nhiều ạ!

Các bác muốn em làm video món gì, soi nhãn gì, để lại lời nhắn cho em nhé.`},

{ngay:"2026-11-27", muc:"ban", tieuDe:"Mẻ xôi vò cuối cùng trong ngày", anh:["fb/271126b-01.jpg", "fb/271126b-02.jpg", "fb/271126b-03.jpg"], nguon:"Facebook",
noiDung:`Hạt gạo tròn to căng mọng làm xôi gì cũng ngon chị em ạ! Mẻ xôi vò cuối cùng trong ngày giờ em mới kịp lên bài ạ!`},

{ngay:"2026-11-27", muc:"ban", tieuDe:"Gạo nếp Thái Nguyên về rồi – em nhận đơn xôi vò", anh:["fb/271126d-01.jpg", "fb/271126b-01.jpg"], nguon:"Facebook",
loa:"Gạo nếp Thái Nguyên về rồi – em nhận đơn xôi vò ạ!", loaDen:"2026-12-04",
noiDung:`🌹☘️👉 Một năm rồi nay em mới lại có gạo nếp siêu ngon siêu dẻo thơm nhé cả nhà! Có nhiều bác hỏi xôi vò nhưng em đều báo chưa mua được gạo em ưng ý nên em chưa nấu được ạ.

Bác bảo: em cứ ra chợ mua đại gạo nếp cái hoa vàng cũng ngon mà😂. Cá nhân em từng mua nhiều rồi nhưng khi em biết đến gạo nếp Thái Nguyên này thì em thấy những gạo khác không ngon bằng đâu ạ, nên là nhất định em không bán khi thực phẩm em mua chưa ưng ý. Em không phải người làm ăn bất chấp nên các mom thông cảm cho em nhé, ngon em sẽ làm còn không ngon thì các bác nói nào cũng không thuyết phục được em😂.

Em có mối xịn từ mẹ đẻ của em dâu tận trên Thái Nguyên, giá tuy cao hơn chút nhưng em ưng cái bụng. Với em đắt tí cũng được nhưng ngon là được.
Em thiên về chất lượng chứ không phải giá rẻ nên mom nào thích xôi vò của #BẾP_CÔ_KỸ thì lên đơn em nấu nhé ạ! Em bắt đầu nhận đơn xôi vò từ ngày mai ạ!

📞 Zalo 0342.668.311 alo hoặc ib vùng kín cho em nha😂`},

{ngay:"2026-10-18", muc:"bep", tieuDe:"Tôm này làm những món gì? – 11 món biến tấu", anh:["fb/181026-1-01.jpg", "fb/181026-2-01.jpg"], nguon:"Facebook",
noiDung:`Nhiều chị em hỏi: tôm này thì làm những món gì?
Vâng rất nhiều món dễ ăn chị em ạ:
- Nấu bánh đa- miến
- Tẩm bột chiên
- Nấu súp
- Gỏi cuốn
- Trộn sa lát
- Sốt cà chua
- Rim mắm đường
- Cho vào nồi chiên nóng chấm tương ớt.
- Nấu canh rau ngót, tơi, cải
- Piza
- Xào miến, mướp- nấm hương.....
Nói chung dễ biến tấu ạ!`},

{ngay:"2026-10-17", muc:"ban", tieuDe:"Khách ăn xong đi tuyên truyền bán hộ em", anh:["fb/171026-1-01.jpg", "fb/171026-1-02.jpg", "fb/171026-1-03.jpg", "fb/171026-1-04.jpg", "fb/171026-2-01.jpg"], nguon:"Facebook",
noiDung:`🌹☘️🌼 Khách nhà em ăn đồ của em xong đi tuyên truyền cho người nhà cho bạn bè xong bán hộ em luông😂😂😂. Thế tết này khách lại có quà to em tri ân rồi ạ he he`},

{ngay:"2026-10-15", muc:"ban", tieuDe:"Hơn 20 kg tôm – ăn đã ngon lên ảnh cũng phải đẹp", anh:["fb/151026-1-01.jpg", "fb/151026-1-02.jpg", "fb/151026-1-03.jpg", "fb/151026-2-01.jpg"], nguon:"Facebook",
noiDung:`📌♻️🌼 Hơn 20kg tôm. Ăn đã ngon lên ảnh cũng phải đẹp😂`},

{ngay:"2026-10-14", muc:"ban", tieuDe:"Mải làm cho khách nên lên mâm hơi muộn", anh:["fb/141026-1-01.jpg"], nguon:"Facebook",
noiDung:`👉👉👉 Mải làm cho khách nên em lên mâm hơi muộn. Cơ mà dễ ăn không ngán đâu quý zị ạ😂😂😂`},

{ngay:"2026-10-12", muc:"ban", tieuDe:"Đang ăn cơm cũng buông bát đi giao", anh:["fb/121026-a-01.jpg", "fb/121026-a-02.jpg", "fb/121026-a-03.jpg"], nguon:"Facebook",
noiDung:`🌹Trưa em ship cho khách 3kg rồi xong thì 8h tối đang ăn cơm thì: alo chị ơi ship luôn em 2kg nữa để em gửi đi cho người nhà bay chuyến muộn được không ạ?
Ôi, được quá ấy chứ em. Thế là buông bát đũa em đóng hàng rồi lên đường ngay về em còn kịp phi hành cho khách sáng mai lấy gửi đi nữa ạ! Bất kể ở đâu nếu lên đường ngay được là em sẵn sàng nên khách cứ yên tâm nếu tin tưởng em nhé ạ! ❤️`},

{ngay:"2026-10-12", muc:"ban", tieuDe:"Mắm tép chưng với thịt băm – thơ quảng cáo của em", anh:["fb/121026-b-01.jpg"], nguon:"Facebook",
noiDung:`Mắm tép chưng với thịt băm,
Vàng ươm, bóng bẩy, sực mùi gừng hành.
Trưa hè cho tới đông lạnh,
Cơm nóng xới vội, chan đầy yêu thương.
Mặn mà, béo ngậy, vấn vương,
Món ngon bình dị, ấm lòng người xa.
📞 Alo 0342.668.311 hoặc ib em nhé mọi người!`},

{ngay:"2026-10-07", muc:"bep", tieuDe:"Trời se lạnh thèm bánh mì nóng giòn", anh:["fb/071026-01.jpg", "fb/071026-02.jpg", "fb/071026-03.jpg"], nguon:"Facebook",
noiDung:`Nay thời tiết se lạnh tự nhiên lại thèm cái bánh mì nhiều ruột nóng hổi này. 6k thoả mãn cho một con vã😂😂😂`},

{ngay:"2026-10-06", muc:"ban", tieuDe:"Kimbap: mấy hôm nay em lắp mô tơ mới kịp", anh:["fb/061026-1-01.jpg", "fb/061026-1-02.jpg"], nguon:"Facebook",
noiDung:`Mấy ngày nay em toàn nắp mô tơ vào đuýt mới kịp. Các vợ cứ thương em thì em cũng hết lòng và quên luôn cái đau lưng cái tê tay cái đau vai gáy😂😂😂`},

{ngay:"2026-10-05", muc:"bep", tieuDe:"Bắp cải cuộn thịt theo nguyện vọng các thành viên", anh:["fb/051026-01.jpg", "fb/051026-02.jpg", "fb/051026-03.jpg", "fb/051026-04.jpg"], nguon:"Facebook",
noiDung:`🌹☘️📌 Thể theo nguyện vọng của các thành viên thì mẹ đã hoàn thành. Việc còn lại để mấy cái dạ dày của các đại ca lo nhá😂😂😂`},

{ngay:"2026-10-04", muc:"bep", tieuDe:"Ngày thường kiếm xèng, cuối tuần làm điều mình thích", anh:["fb/041026-1-01.jpg", "fb/041026-1-02.jpg", "fb/041026-1-03.jpg", "fb/041026-1-04.jpg", "fb/041026-2-01.jpg"], nguon:"Facebook",
noiDung:`Ngày thường kiếm xèng, theo zai thì ngày cuối tuần làm điều mình thích. Sở trường em ít mà sở đoản em nhiều🤣🤣🤣`},

{ngay:"2026-10-03", muc:"ban", tieuDe:"Xôi vò siêu tơi rời, khô dẻo không bết", anh:["fb/031026-xoi-01.jpg"], nguon:"Facebook",
noiDung:`Siêu tơi rời với em xôi vò khô dẻo không bết dính vón cục. Màu vàng chanh đẹp mắt lên mâm cúng nhà khách thì thôi rồi.
Chị bảo: xôi vò em nấu cuối mâm khách thi nhau xin túi gói về cho ông nhà tôi, cho các cháu....
Phản hồi đó khiến tâm huyết em vào bếp của em thật xứng đáng, quên những giọt mồ hôi đầm đìa ướt hết người dưới cái nóng oi ả của cuối tháng 8 âm. Vâng, em vẫn nấu xôi vò phục vụ khách từ nay đến cuối năm nhá quý zị! Cảm ơn khách đã tin tưởng và quý mến em!🥰🥰🥰`},

{ngay:"2026-10-02", muc:"bep", tieuDe:"Nạp năng lượng rồi chiến tiếp", anh:["fb/021026-uong-nuoc-01.jpg"], nguon:"Facebook",
noiDung:`Nạp năng lượng rồi chiến tiếp nào🥰`},

{ngay:"2026-09-28", muc:"ban", tieuDe:"Gần chục cân tôm – cứ phải cầu kì mới làm", anh:["fb/280926-01.jpg"], nguon:"Facebook",
noiDung:`🌹☘️📌Gần chục cân tôm chỉ luộc lên rồi bóc nõn giao khách thì quá đơn giản và không mất nhiều thời gian.
 Vâng đúng vậy đó ạ và ai cũng làm được chỉ là có thích hay không thôi, nhưng với em thì gần như hết ngày với gần chục kí lô tôm bóc nõn làm sạch dư này đấy ạ! Với em lấy được tiền của các bác không đơn giản như những gì mọi người nói đâu. Cứ phải cầu kì, cứ phải cẩn thận, cứ phải là ngon nhất mới làm, cứ phải là nhà mình ăn như nào thì khách cũng sẽ được ăn y như thế thì đêm em ngủ mới ngon giấc được các bác ạ😂😂😂`},

{ngay:"2026-09-23", muc:"bep", tieuDe:"Em cũng có quà Trung thu", anh:["fb/230926-01.jpg", "fb/230926-02.jpg"], nguon:"Facebook",
noiDung:`Em cũng có quà trung thu á😂😂😂`},

{ngay:"2026-09-20", muc:"bep", tieuDe:"Mua mít tố nữ lại ra mít tố nam", anh:["fb/200926-01.jpg", "fb/200926-02.jpg"], nguon:"Facebook",
noiDung:`Lần đầu tiên mua mít tố nữ xong thì lại ra mít tố nam với nửa nam nửa nữ😜😜😜`},

{ngay:"2026-09-15", muc:"bep", tieuDe:"Chanh leo vàng ngọt thật các chị em ạ", anh:["fb/150926-01.jpg"], nguon:"Facebook",
noiDung:`Chanh leo vàng ngọt thật các chị em ạ. Em nghe đồn lâu rồi mà nay mới mạnh dạn thử. 70k/1kg được 14 quả😂😂😂`},

{ngay:"2026-09-12", muc:"ban", tieuDe:"Tôm bóc nõn: khâu rút chỉ để em lo", anh:["fb/120926-01.jpg"], nguon:"Facebook",
noiDung:`☘️📌♻️Mua tôm ngoài chợ thì lúc nào cũng sẵn, mua về bắc lên bếp sôi nước lên cho tôm vào rồi bỏ ra bóc cũng đơn giản, nhưng thêm khâu lấy các đường chỉ tôm và dạ dày ở đuôi tôm thì không phải cô bác chị em nào cũng có thời gian để làm vì bận nhiều công việc khác. Vậy nếu quý vị tin tưởng và giành công việc đó cho em, em đảm bảo về mọi người chỉ việc bỏ ra chế biến theo từng món sở thích của gia đình mình mà không phải lo về chất lượng. Vẫn là khẩu hiệu đó: Nhà em ăn như nào em làm cho mọi ngươi y như thế luôn.
📞📞📞 0342.668.311 nhớ alo em nếu cần nhé ạ!`},

{ngay:"2026-09-12", muc:"ban", tieuDe:"Mát zời với cơm nóng, cơm nguội, bánh mì, xôi", anh:["fb/120926-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`📌📌📌 Mát zời nhá món này với cơm nóng cơm nguội bánh mì, xôi đều ok các bác ạ! Lên đơn alo em nhé!`},

{ngay:"2026-09-10", muc:"ban", tieuDe:"Em vẫn cật lực làm, quý zị lên đơn nha", anh:["fb/100926-01.jpg"], nguon:"Facebook",
noiDung:`Em vẫn cật lực làm quý zị lên đơn nha hi`},

{ngay:"2026-09-07", muc:"ban", tieuDe:"Nghỉ lễ ăn chơi xong thì phải cày thôi", anh:["fb/070926-01.jpg"], nguon:"Facebook",
noiDung:`Nghỉ lễ ăn chơi cũng xong rồi thì phải cày thôi các bác nhỉ? Alo- ib em là các bác có đơn ạ`},

{ngay:"2026-09-03", muc:"ban", tieuDe:"Nghỉ lễ xong rồi, lại đảo thịt chưng", anh:["fb/030926-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`Vâng tất cả cứ bình thường là đời vui rồi ! Nghỉ lễ xong rồi các bác lên đơn em ship nha😂`},

{ngay:"2026-08-25", muc:"ban", tieuDe:"Chả nem rán sơ – về rán lại lửa hai cho giòn", anh:["fb/250826-01.jpg"], nguon:"Facebook",
noiDung:`🌹 Rán sơ qua thế này cho khách về rán lại lửa nữa cho giòn rồi bày lên mâm thắp hương gia tiên ngày rằm tháng 7. Tháng Vu Lan Báo Hiếu nhớ ơn tổ tiên cội nguồn! 🌹
P/s: Em hết chả nem và cũng ngừng nhận đơn nhá khách ơi. Em đuối rồi á😂`},

{ngay:"2026-08-21", muc:"ban", tieuDe:"Mưa mát trời, thịt chưng là chân ái", anh:["fb/210826-01.jpg", "fb/210826-02.jpg", "fb/210826-03.jpg"], nguon:"Facebook",
noiDung:`♻️‼️☘️ Mưa mát trời em ấy là chân ái luôn ấy các bác ạ! Lên đơn ới em nha`},

{ngay:"2026-08-10", muc:"ban", tieuDe:"Em đi chữa lành về rồi – khách chờ em trả đơn", anh:["fb/100826-01.jpg", "fb/100826-02.jpg", "fb/100826-03.jpg"], nguon:"Facebook",
noiDung:`Em đi chữa lành về rồi ạ😂. Khách chờ em trả đơn dần dần nhá! Nay em trả tạm từng này, còn lại đến cuối tuần em trả nốt nha quý zị🥰`},

{ngay:"2026-08-05", muc:"ban", tieuDe:"Hương xa, mùi thịt chưng buổi sáng", anh:["fb/050826-thit-trung-01.jpg"], nguon:"Facebook",
noiDung:`Hương xa, mùi #THỊT_CHƯNG buổi sáng
Hương xa, mùi hành- xả mới ép xong.
Hương xa, người ấy luôn bên cạnh
Làm tim loạn nhịp hóa mong manh.😂😂😂

Các ido cần cứ Alo-ib em nhé!`},

{ngay:"2026-07-13", muc:"ban", tieuDe:"Cứ nhẩn nha thế này cho đỡ cuống khách", anh:["fb/130726-01.jpg"], nguon:"Facebook",
noiDung:`Cứ nhẩn nha thế này thôi cho đỡ cuống khách nhé!🥰🥰🥰`},

{ngay:"2026-07-02", muc:"ban", tieuDe:"Lại là em đây – bà cô bán thịt chưng mắm tép", anh:[], nguon:"Facebook",
noiDung:`❤️Lại là em đây bà cô bán thịt chưng mắm tép ạ😂`},

{ngay:"2026-05-16", muc:"ban", tieuDe:"Thiếu mỗi chữ U nữa thôi là giàu", anh:["fb/160526-01.jpg"], nguon:"Facebook",
noiDung:`Thiếu mỗi chữ U nữa thôi là giàu quý zị ạ😂😂😂`},

{ngay:"2026-05-13", muc:"bep", tieuDe:"Thử dưa chuột trộn xì dầu theo mạng – ăn cũng bình thường", anh:["fb/130526-01.jpg", "fb/130526-02.jpg", "fb/130526-03.jpg", "fb/130526-04.jpg", "fb/130526-05.jpg"], nguon:"Facebook",
noiDung:`Vâng! Nay em cũng bắt chước chị em trên mạng làm thử món DƯA CHUỘT TRỘN XÌ DẦU. Có lẽ mỗi người mỗi khẩu vị khác nhau nên em thấy ăn cũng bình thường chứ không nức nở lệ nhoà như các video trên mạng. Còn chị em nào chưa thử thì làm thử ăn nhé biết đâu lại hợp khẩu vị của gia đình mình thấy ngon cũng nên😂`},

{ngay:"2026-05-11", muc:"ban", tieuDe:"Ốm dậy làm cật lực, cảm ơn khách vẫn âm thầm ủng hộ", anh:["fb/110526-01.jpg"], nguon:"Facebook",
noiDung:`🐮 Đợt vừa rồi em đau nhức tay chân nhiều nên phải dành thời gian chữa trị và nghỉ ngơi dưỡng long thể😂. Nhưng khách yêu quý, tín nhiệm vẫn âm thầm ủng hộ em nên ngày nay em làm cật lực giờ mới ngưng tay không kịp video trực tiếp luôn ạ!
❤️ Cháu/ em Cảm ơn cô chú anh chị em nhà mình lúc nào cũng thương em và đồng hành cùng em trên mọi mặt trận bất kể nắng-mưa-gió rét miễn là cả nhà thích là em Kỹ sẵn sàng vào việc ạ! 😘`},

{ngay:"2026-04-24", muc:"bep", tieuDe:"Sữa chua nha đam ngập răng – tự chấm 9 điểm", anh:["fb/290426-1-01.jpg", "fb/290426-1-02.jpg", "fb/290426-1-03.jpg", "fb/290426-1-04.jpg"], nguon:"Facebook",
noiDung:`Ăn sữa chua nha đam mà lèo tèo vài hạt nha đam không bõ cho hai hàm răng mất công lao động😂. Nên là lại triển em nó vậy ăn cho sướng mồm tiện công giải thoát cho cây nha đam bớt sức nặng của các bẹ đỡ siêu vẹo mà thấy tội á😜😜😜. Được bữa ngập răng các thím ạ😂😂😂.
P/s: Lần trước em làm nhưng không thành công vì vẫn rất đắng mà hì hục làm bao lâu. Nay em làm thì thành công rực rỡ với thời gian công đoạn rút đi rất ngắn luôn. Đúng kiểu làm phát ăn ngay ấy các thím ạ😂. 9 điểm về chỗ hi vọng cố gắng lần sau được 10 điểm ạ😂😂😂`},

{ngay:"2026-04-23", muc:"bep", tieuDe:"Cơm nắm rong biển phô mai – mỗi người 7 viên", anh:["fb/230426-01.jpg", "fb/230426-02.jpg", "fb/230426-03.jpg"], nguon:"Facebook",
noiDung:`☘️🌹👏 Lạ mồm nên ăn 3 ngày 3 bữa vẫn hết đĩa này mỗi bữa😂😂😂. Mỗi người có 7 viên thôi chứ mấy😜`},

{ngay:"2026-04-22", muc:"bep", tieuDe:"Vạc ăn đêm", anh:["fb/220426-01.jpg"], nguon:"Facebook",
noiDung:`Nhà em kiểu ăn món gì ăn liền cho chán rồi sau một thời gian dài mới dám ăn lại😜😜😜. Vạc ăn đêm😂`},

{ngay:"2026-04-21", muc:"bep", tieuDe:"Thèm là triển, phun topping mới chịu", anh:["fb/210426-01.jpg"], nguon:"Facebook",
noiDung:`Cứ thèm là triển ăn cho thoải mái😂😂😂. Phun toping mới chịu 😜😜😜`},

{ngay:"2026-04-06", muc:"bep", tieuDe:"Chuối luộc – món tuổi thơ đi mót chuối sau bão", anh:["fb/060426-2-01.jpg", "fb/060426-2-02.jpg"], nguon:"Facebook",
noiDung:`Vâng. Chuối luộc, món mà tuổi thơ đi mót chuối đổ sau bão về luộc ăn của em😂😂😂`},

{ngay:"2026-04-03", muc:"ban", tieuDe:"Kim chi đóng túi, chuẩn bị lên đường", anh:["fb/030426-01.jpg", "fb/030426-02.jpg"], nguon:"Facebook",
noiDung:`Chuẩn bị lên đường thôi nào`},

{ngay:"2026-04-03", muc:"ban", tieuDe:"Sai một ly đi một dặm – thùng kim chi dồn việc", anh:["fb/030426-2-01.jpg"], nguon:"Facebook",
noiDung:`Đúng là sai một ly đi một dặm. Đáng lẽ thứ 6 em mới làm vì công việc được phân bổ rõ ràng việc nào vào ngày đấy rồi nhưng chỉ vì sự nhầm nhọt của chị bán rau khiến công việc của em lại bị cộng dồn dập. Cứ bảo sao cụ chí nhà em không cho làm toàn lườm em😜😜`},

{ngay:"2026-04-02", muc:"ban", tieuDe:"Mẻ kim chi làm đến 2 giờ sáng", anh:["fb/020426-01.jpg", "fb/020426-02.jpg", "fb/020426-03.jpg", "fb/020426-04.jpg"], nguon:"Facebook",
noiDung:`Em vẫn chưa được mở mắt từ sáng đến giờ, toàn ti hí các mom ạ😜😜😜. Dự lại 2h sáng mới xong á😜`},

{ngay:"2026-03-30", muc:"ban", tieuDe:"Gom đơn kim chi theo dự báo thời tiết", anh:[], nguon:"Facebook",
noiDung:`Theo như dự báo thì sang tuần thời tiết cũng tương đối đèm đẹp các chị em ạ😜. Em lại gom đơn thêm mẻ kim chi vào cuối tuần này được khum😂. Chúng mình tiếp tục mổ cái chữ cho em xin cái đơn thật yêu thương để em thêm động lực xắn tay áo tiếp tục vào bếp nhé ak!🥰🥰🥰`},

{ngay:"2026-03-28", muc:"ban", tieuDe:"Lên lại mẻ kim chi nhạt hơn", anh:["fb/280326-01.jpg"], nguon:"Facebook",
noiDung:`Anh chị em nhà mình đâu rồi, hết kim chi mặn chưa để em lên lại mẻ nhạt hơn ạ😜😜`},

{ngay:"2026-03-27", muc:"ban", tieuDe:"Mẻ kim chi mặn – em xin lỗi quý zị", anh:["fb/270326b-01.jpg"], nguon:"Facebook",
noiDung:`Ôi mèng ơi, nay em mới thẩm kim chi em làm nhưng quả thật nó mặn hơn em tưởng tượng ạ. Không hiểu sao hôm em làm có bị tẩu hoả nhập ma gì không mà cho lắm mắm thế vậy trời nhỉ? Giờ nghĩ lại quá trình hôm đó làm nước sốt thì em cũng nể em thật ấy ạ😔. Mà nhà em bố em làm nông không làm nhà máy nước mắm đâu ạ mà lần này em vung tay quá trán vậy trời😔😔😔. Em xin lỗi quý zị mẻ này vì quá mặn ạ😭😭😭`},

{ngay:"2026-03-26", muc:"bep", tieuDe:"Làm tất ăn cả: cốc mì với ba em mực", anh:["fb/260326-01.jpg"], nguon:"Facebook",
noiDung:`Vâng, làm tất ăn cả là đây các bác ạ. Một mình hẳn 1 cốc mì kèm thêm 3 em lái siêu ngon ạ. 😜😜😜`},

{ngay:"2026-03-26", muc:"ban", tieuDe:"Vừa làm vừa tự đi ship", anh:["fb/260326a-01.jpg", "fb/260326a-02.jpg"], nguon:"Facebook",
noiDung:`Nhiều anh chị em thấy em bé con con vừa làm vừa đi ship luôn thì động viên bảo: sao em không thuê ship cho đỡ vất vả? Nhưng khổ lỗi em cứ bị thích cái gì cũng tự tay làm kiểu làm tất ăn cả ấy ạ😜😜😜`},

{ngay:"2026-03-24", muc:"ban", tieuDe:"Hết kim chi rồi nhá các mom", anh:[], nguon:"Facebook",
noiDung:`Em hết kim chi rồi nhá các mom. Hẹn các mom vào mẻ sau nhé ạ!🥰🥰🥰`},

{ngay:"2026-03-24", muc:"ban", tieuDe:"1 giờ đêm mới xong thùng kim chi", anh:["fb/240326a-01.jpg", "fb/240326a-02.jpg"], nguon:"Facebook",
noiDung:`Vâng 1h đêm mới xong thùng kim chi này và dự là 2h mới được đi ngủ😜. Mai cho em dậy muộn tí ti nhé các chế cứ chốt đơn em rép sau ạ😂`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Lên đơn lại dùm em nào các tềnh yêu", anh:["fb/230326-01.jpg"], nguon:"Facebook",
noiDung:`Lên đơn lại dùm em nào các tềnh yêu ơi!`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Nhà em làm gì bán là ăn cái đó luôn", anh:["fb/230326a-01.jpg"], nguon:"Facebook",
noiDung:`Đây ạ, chẳng giấu gì các cụ. Nhà em làm cái gì bán là ăn cái đó luôn ấy. Nên các cụ mợ yên tâm về chất lượng sản phẩm nha!
Em mời các cụ ăn trưa với em nhé! Oánh chén xong bát này em vào việc tiếp cho đến 1h đêm mới xong á😂`},

{ngay:"2026-03-23", muc:"ban", tieuDe:"Kim chi gần 40 kg – bảng giá", anh:["fb/230326b-01.jpg", "fb/230326b-02.jpg"], nguon:"Facebook",
noiDung:`Nay em làm có gần 40kg thôi kí zị ạ. Số lượng ít mà còn dư cũng không nhiều. Chị em nào thích món này mà tin tưởng về mọi mặt thì ới em Kỹ chốt đơn liền nha!
👉 125k/1kg cái không tính nước thêm nha.
👉 120k/1kg từ 2kg
👉 110k/1kg từ 5kg
☘️ Chưa bao gồm ship ạ!`},

{ngay:"2026-03-22", muc:"ban", tieuDe:"Trời nắng đẹp – làm kim chi thôi", anh:["fb/220326-01.jpg"], nguon:"Facebook",
noiDung:`Sang tuần nắng đẹp đủ điều kiện để làm món Kim Chi của #BẾP_NHÀ_CÔ_KỸ nên mai em làm một mẻ phục vụ các chị đẹp em xinh hồi cuối năm ngoái chưa có đơn. Anh chị em cô bác ai ăn ới em nhé ạ!🥰`},

{ngay:"2026-03-22", muc:"bep", tieuDe:"Xôi tôm hay tôm xôi thì cũng vào bụng hết", anh:["fb/220326a-01.jpg"], nguon:"Facebook",
noiDung:`Xôi tôm hay tôm xôi thì cũng vào bụng hết😂`},

{ngay:"2026-03-21", muc:"ban", tieuDe:"Hết tháng Giêng, em Kỹ quay lại đảo thịt chưng", anh:["fb/210326-01.jpg"], nguon:"Facebook",
noiDung:`Lại là em Kỹ thịt chưng mắm tép đây!
Hết tháng giêng rồi em Kỹ quay trở lại với công cuộc đảo thịt chưng phục vụ bà con mình. Cả nhà mình ăn hết đồ trong tủ lạnh rồi thì lên đơn cho em Kỹ bận bịu tí nha!🥰🥰🥰`},

{ngay:"2026-03-21", muc:"bep", tieuDe:"Gà nấu lá giang", anh:["fb/210326a-01.jpg"], nguon:"Facebook",
noiDung:`Gà nấu lá giang`},

{ngay:"2026-02-15", muc:"ban", tieuDe:"Thư cảm ơn khách – Tết Bính Ngọ", anh:[], nguon:"Facebook",
noiDung:`❤️ Thêm một năm nữa trôi qua với bao nhiêu biến động và đầy khó khăn vừa qua. Em Kỹ xin chân thành cảm ơn tất cả quý cô bác, các anh chị em bạn bè trên mọi miền đã tin tưởng đồng hành, ủng hộ em Kỹ suốt thời gian qua! Chính sự kiên nhẫn, thấu hiểu, tin yêu của mọi người đã tiếp thêm động lực lớn mạnh giúp em vượt qua giai đoạn không dễ dàng này. Từng bước duy trì và cải thiện chất lượng sản phẩm- dịch vụ. Những người đặt lần đầu vì tin và quay lại nhiều lần vì ngon.

❤️ Và em cảm ơn cả những người đã lặng lẽ theo dõi thả like, thả tym, xem hết bài livetrem. Một năm không quá dài nhưng đủ để em Kỹ tin rằng chỉ cần mình làm nghề bằng cái tâm thì món ăn quê sẽ tự tìm được đường đến với những người thương nó.

❤️ 3 năm đã qua, một hành trình mới lại bắt đầu em vẫn là Kỹ cô gái chân ngắn😜, thẳng thắn, trung thành luôn sẵn sàng đồng hành cùng mọi sóng gió của cuộc sống và em vẫn đảo thịt chưng mắm tép(món chủ đạo) thêm những món ăn khác bếp nhà cô Kỹ bằng sự tử tế và lòng biết ơn. Em vô cùng trân trọng và biết ơn từng đơn hàng, từng phản hồi, từng lời góp ý, động viên chân thành tình cảm thật lòng, sự tử tế của mọi người dành cho em trong thời gian qua!

Mong rằng bước sang chặng đường tiếp theo #THỊT_CHƯNG_MẮM_TÉP bếp #NHÀ_CÔ_KỸ vẫn được đồng hành cùng thật nhiều bữa cơm ấm áp nữa và em Kỹ hứa sẽ nỗ lực hơn nữa, mang đến những trải nghiệm tốt hơn để xứng đáng với sự tin yêu của tất cả mọi người! Sự tin-yêu của mọi người là niềm hạnh phúc của em!🥰

Em xin kính chúc toàn thể quý cô bác, anh chị em bạn bè đón tết Bính Ngọ thật ấm áp xum vầy, hạnh phúc bên gia đình người thân ạ! 🥰🥰🥰

P/s: Trong thời gian qua em Kỹ có điều gì thiếu sót khiến quý cô bác anh chị chưa hài lòng, em mong mọi người hoan hỉ rộng lòng bỏ qua cho em nhé ạ! Em sẽ chú ý hoàn thiện tốt hơn vào năm Bính Ngọ. Em cảm ơn cả nhà rất nhiều!
Trân trọng!`},

{ngay:"2026-02-11", muc:"ban", tieuDe:"Mẻ nem cuối vừa khít hộp – em xin nghỉ Tết", anh:["fb/110226-01.jpg"], nguon:"Facebook",
noiDung:`🌹 Như dự kiến em ngừng gói nem vào cuối ngày hôm qua nhưng vì các chị em đáng yêu quá nên em lại thương lại nể làm thêm mẻ siêu to vào ngày hôm nay và kết thúc cái cuối cùng cũng vừa xinh khít khịt vào hộp không dư 1 cái nào😀. Chuẩn như cậu với mợ😜😜😜. Và chính thức em hết nem rồi, em xin phép nghỉ tết nhé bà con! Chị em nào báo muộn em xin lỗi không cố được nữa ạ. Còn đúng 5 ngày nữa là tết, em dành để đi về nội ngoại đôi bên. Mong các chị em hoan hỉ nha🥰`},

{ngay:"2026-02-11", muc:"ban", tieuDe:"Hộp nem 16 cái nặng tận 1,1 kg", anh:["fb/110226b-01.jpg", "fb/110226b-02.jpg", "fb/110226b-03.jpg"], nguon:"Facebook",
noiDung:`Tận 1.1kg/ 1 hộp/ 16 cái nha các mom. Bảo qua chốt nốt rồi mà nay em vẫn ôm thêm mẻ to tướng như này nữa mới được nghỉ đây. Lần sau các mom chốt sớm sớm tí cho em đi đấm bóp nong thể để đón một cái tết tươi tỉnh tí nha😂😂😂`},

{ngay:"2026-02-10", muc:"ban", tieuDe:"Hành cứ phải tự phi mới chịu", anh:["fb/100226-01.jpg"], nguon:"Facebook",
noiDung:`Hành cứ phải tự phi mới chịu cơ, bảo sao nức mũi hàng xóm may không bị mắng cho ý ạ😜😜😜. Sáng đến tối em uốn có 3 chậu này là chốt hạ rồi các mom nhé! Hẹn các mom sang năm nhể😂😂😂`},

{ngay:"2026-02-09", muc:"ban", tieuDe:"Khách ưng gì là em làm – nốt hôm nay rồi nghỉ Tết", anh:["fb/090226-01.jpg", "fb/090226-02.jpg", "fb/090226-03.jpg"], nguon:"Facebook",
noiDung:`Khách ưng gì là em làm thôi, nhưng nốt hôm nay thôi và mai ngày kia em trả đơn nem nữa là cho em nghỉ tết nhá các cụ😂😂😂`},

{ngay:"2026-02-08", muc:"ban", tieuDe:"Gần 300 cái chả nem trong một ngày", anh:[], nguon:"Facebook",
noiDung:`Có gần 300 cái chả nem thôi mà từ sáng đến giờ em mới được mở mắt xong 1 tiếng nữa em lại nhắm mắt😂😂😂xong sáng mai em mới lại được mở mắt😜😜😜`},

{ngay:"2026-02-08", muc:"ban", tieuDe:"Chả nem thịt: hộp 10 cái, 850–900 g", anh:["fb/080226a-01.jpg"], nguon:"Facebook",
noiDung:`📌📌📌Chả nem thịt 150k/1 hộp/ 10 cái/ 850g-900g. Em mời các ngài chốt đơn đủ mẻ là em làm nốt ngày mai thôi nhé ạ!`},

{ngay:"2026-02-06", muc:"ban", tieuDe:"Chả nem tôm: tôm để nguyên con, bánh đa đặt làm riêng", anh:["fb/060226-01.jpg"], nguon:"Facebook",
noiDung:`♻️🌹👉 Chả nem tôm, tôm em để nguyên con chứ không cắt nhỏ.
📌 Loại ram tôm vàng: 1 hộp 16 cái = 240k👉850gram
📌 Loại ram tôm trắng: 1 hộp 10 cái = 220k👉800gam
📌 Loại ram thịt :        1 hộp 10 cái = 170k👉 800gam
👉 Em miễn ship từ 2 hộp bán kính 5km đổ lại.
P/s: Tất cả các nguyên liệu em làm lên thành phẩm từ gia vị(gia đình em ăn) đến bánh đa em cũng đặt làm riêng chứ không mua đại trà ngoài chợ để đảm bảo độ giòn và nhạt. Tiền nào thì của đó phải không quý zị? Ai tin tưởng thì ới em Kỹ làm vì các chị bận, còn nếu có thời gian các chị em làm là thích nhất ạ!🥰🥰🥰
Và em chỉ làm thêm 1 mẻ cuối vào chủ nhật tuần này ạ!`},

{ngay:"2026-02-05", muc:"ban", tieuDe:"Nem tôm xếp hình cành đào ngày Tết", anh:["fb/050226-01.jpg", "fb/050226-02.jpg", "fb/050226-03.jpg"], nguon:"Facebook",
noiDung:`Chỉ vì cành đào tết mà em cố đây các ngài ạ🤣😜`},

{ngay:"2026-02-05", muc:"ban", tieuDe:"Chả nem bắt đầu gói nha bà con", anh:["fb/050226a-01.jpg", "fb/050226a-02.jpg", "fb/050226a-03.jpg"], nguon:"Facebook",
noiDung:`❤️ Chả nem bắt đầu gói nha bà con❤️`},

{ngay:"2026-02-03", muc:"bep", tieuDe:"Phơi cải muối dưa – ai đưa muối đê", anh:["fb/030226-01.jpg"], nguon:"Facebook",
noiDung:`Có vẻ em rất hạp với đồ khắm, chua sao ấy nhể các ngài😜. 🌚🌚🌚 Ai đưa muối đê 🤣🤣🤣`},

{ngay:"2026-01-30", muc:"ban", tieuDe:"Lịch nhận đơn thịt chưng dịp Tết", anh:[], nguon:"Facebook",
noiDung:`Em xin phép ngừng nhận đơn thịt chưng mắm tép đi tỉnh miền Nam, miền Trung từ 👉☘️ 16/12 âm lịch và ngừng nhận đơn đi các tỉnh lân cận từ 👉☘️ 18/12 âm lịch. Và đơn quanh khu vực Hải Phòng em nhận đơn đến 👉☘️ 23/12 âm.
Em cảm ơn cả nhà nhiều ạ!`},

{ngay:"2026-01-30", muc:"ban", tieuDe:"Kim chi: chỉ cân rau, nước sốt không tính tiền", anh:["fb/300126b-01.jpg"], nguon:"Facebook",
noiDung:`☘️☘️☘️ Lúc nhúc như nhợn con thế này thôi chứ ăn là cuốn lắm nhé bà con ơi. Túi nào hơn cân em tính tiền hơn nha quý zị. Cân ở đây là em tính rau cải thôi nhé còn thêm nước xốt là em không tính tiền nha!`},

{ngay:"2026-01-29", muc:"ban", tieuDe:"Kim chi: em làm vì đam mê, không theo gram", anh:["fb/290126-01.jpg", "fb/290126-02.jpg"], nguon:"Facebook",
noiDung:`Em làm vì đam mê thôi chứ không theo một công thức nào chuẩn theo từng gram đâu các chị em ạ. Em làm thử nêm nếm theo khẩu vị của nhà em nên các chị em ăn thấy hợp là cũng trung thành với em mấy năm nay. Cứ tết đến xuân về chị em lại nô nức nhắn tin gọi điện hỏi em nên hôm qua em lên tạm một mẻ gần 50kg thôi. Anh chị em nào ăn nhắn em để em phần nhé ạ! Mai là em đóng hộp gửi nhé chị em!
Cẩn thận từ khâu lựa chọn thực phẩm đến sạch sẽ từng công đoạn chế biến rau, nước sốt! Ăn là yên tâm!
👉125k/1kg( chưa bao gồm ship) em mời các chị em chốt đơn nhé!`},

{ngay:"2026-01-28", muc:"ban", tieuDe:"Đơn tối nay nhẹ nhàng", anh:["fb/280126-01.jpg"], nguon:"Facebook",
noiDung:`Đơn tối nay của em nhẹ nhàng này thôi. Các mợ lên đơn cho em làm sớm để em nghỉ tết sớm còn tranh thủ chơi với con zai em nhá😜.`},

{ngay:"2026-01-27", muc:"ban", tieuDe:"Tôm phải tươi sống dãy đành đạch", anh:["fb/270126-01.jpg"], nguon:"Facebook",
noiDung:`Cứ phải tươi sống dãy đành đạch như này mới chịu nha quý zị🥰`},

{ngay:"2026-01-27", muc:"ban", tieuDe:"Có khi em phải chuyển sang bán nước hoa", anh:["fb/270126a-01.jpg", "fb/270126a-02.jpg"], nguon:"Facebook",
noiDung:`Tình hình có khi em phải chuyển sang bán nước hoa thôi các cụ ạ😂. Em ra chợ có tí mà dừng ở chỗ nào cái là bà con kêu inh ỏi bảo: ối dồi ôi cái mùi gì ở đâu kinh thế nhỉ?😂xong cứ người nọ nhìn người chai kiểu thăm dò mùi á👏. Các cụ mà lại được ăn thịt chưng mắm của em nữa thì lúc ấy lại nghiện cái mùi ấy đấy nhỉ?😜😜😜. Alo hoặc IB ngay cho em nếu thích nhá❤️`},

{ngay:"2026-01-26", muc:"ban", tieuDe:"Hơn 10 kg tôm, 4 công đoạn, từ 8 giờ rưỡi đến 4 giờ chiều", anh:["fb/260126-01.jpg", "fb/260126-02.jpg", "fb/260126-03.jpg"], nguon:"Facebook",
noiDung:`Hơn 10kg tôm sống dãy đành đạch😜 em bật bếp từ lúc 8h30 sáng rồi qua 4 khâu mới ra thành phẩm như rổ( chùm cuối😜) đến tận 16h chiều mới xong. Nghe có vẻ hoang đường hay phũ hơn thì bảo" bốc phét, nói điêu, làm quá😜". Gớm có hơn 10kg luộc lên bóc tí là xong chứ làm gì mà bôi mèo ra những cả ngày thế ghê chết.....😂😂😂. Nhưng đấy là với những người đơn thuần luộc lên rồi bóc là xong chén ngay chứ còn em thì dù là nhà em ăn hay em làm bán cho khách hay gì gì gỉ gi em cũng phải làm qua 4 công đoạn đó thật cẩn thận mới cho vào nồi nấu ăn được các cụ mợ ạ. Còn ai tin em thì họ nghe em nói + nhìn em làm còn ai không tin thì nói gì cũng được á😂. 10 người chỉ cần 4-5 người tin tưởng em là em đã thấy mình may mắn và thành công rồi.

Lòng tin trong bất kể mối quan hệ nào trong cuộc sống này dù là cha mẹ, con cái, vợ chồng, anh em, bạn bè, đồng nghiệp... với em đều vô cùng quý giá và trân trọng. Mất lòng tin rồi là mất đi giá trị của chính mình!

Đừng nghe những gì họ nói hãy nhìn những gì họ làm và sống. Thế là đủ các cụ mợ nhỉ?😂😂😂`},

{ngay:"2026-01-23", muc:"ban", tieuDe:"Ăn kim chi em Kỹ rồi, mua ngoài không nuốt được", anh:["fb/230126-01.jpg"], nguon:"Facebook",
noiDung:`Nhiều chị em ăn kim chi em Kỹ làm rồi là không ăn được chỗ nào khác. Gọi hay nhắn cho em Kỹ chỉ bảo chị làm kim chi đi em thèm lắm rồi thôi😂😂😂, mua ngoài không nuốt được😂😂😂`},

{ngay:"2026-01-15", muc:"bep", tieuDe:"Bánh dày cốm: ngon thật các bác ạ", anh:["fb/150126-01.jpg"], nguon:"Facebook",
noiDung:`Em thấy trên f.b rần rần quảng bá cái bánh này mà em lại hảo đồ nếp nên mạnh dạn đặt 1 đơn nho nhỏ về ăn thử. Cơ mà ngon thật các bác ạ😂😂😂. Em ăn hết 1 bát tô bún+ 1 bánh dày cốm này mà vẫn thòm thèm + không kịp chụp cái ảnh nào. Em liền xuống tay thêm cái nữa lấy sức để giảm cân một thể😂😂😂. Chị em nào chưa thử nghe em thử một lần đi ngon thật á😂😂😂`},

{ngay:"", muc:"bep", tieuDe:"Ăn với cơm thôi cũng phải đẹp", anh:["trung-ran-la.jpg"], nguon:"Facebook",
noiDung:`Ăn với cơm thôi cũng phải đẹp 😂`},

{ngay:"", muc:"ban", tieuDe:"Bữa tối muộn: thịt + tôm chưng mắm tép", anh:["bua-toi-muon.jpg"], nguon:"Facebook",
noiDung:`Bữa tối muộn của em với thịt + tôm chưng mắm tép! Em xin phép ăn lấy sức để giảm cân 😜😜😜`},

{ngay:"", muc:"bep", tieuDe:"Pizza nhà làm, “mix topping” kiểu nhà em", anh:["pizza-1.jpg","pizza-2.jpg"], nguon:"Facebook",
noiDung:`Nếu mua ăn sẵn thì chỉ được ăn 2 cái (người ăn người nuốt nước bọt 😜). Vậy mua thực phẩm về tự chế biến thì được ăn nhiều hơn và cả nhà đều được thưởng thức, có chị em nào thích thế không 😜
(Chủ yếu là em thích “mic tốp pinh” theo sở thích khẩu vị của nhà em mà thôi 😜)`},

{ngay:"", muc:"ban", tieuDe:"Gần chục cân pate – hết sạch!", anh:["pate-2.jpg","pate-1.jpg"], nguon:"Facebook",
noiDung:`Ninh ninh nấu nấu có gần chục cân pate nhưng mà em hết sạch rồi chị em nhá! Để mẻ sau em làm mọi người ủng hộ em nhé ạ! 🥰🥰🥰`},

{ngay:"", muc:"ban", tieuDe:"Hành phi – thực tế màu đẹp hơn", anh:["hanh-phi-1.jpg","hanh-phi-2.jpg"], nguon:"Facebook",
noiDung:`Thực tế màu đẹp hơn các vợ ạ. Em hết hành phi rồi nhá. Ai ăn báo em gom đơn làm mẻ mới ạ!`},

{ngay:"", muc:"ban", tieuDe:"Em ấy vẫn là bét seo lơ", anh:["thit-chung-3.jpg","thit-chung-1.jpg"], nguon:"Facebook",
noiDung:`☘️🌼 Thời tiết nay không được rực rỡ, cơ mà em lại thấy trong lành và ấm lòng với sự tin tưởng, trung thành với các món ăn em làm của những anh chị khách vô cùng đáng yêu và đáng trân trọng. Bận tối mắt từ sáng đến đêm, em không kịp video trực tiếp, đến khi mở được mắt thì hàng đã đến tay khách hàng víp vịp rồi ạ 🥰
📌 Em ấy vẫn là bét seo lơ 😜 của #BẾP_CÔ_KỸ ạ! Mọi người cần cứ ới em là có nha! ❤️`},

{ngay:"", muc:"ban", tieuDe:"10 năm trước làm xôi, 10 năm sau làm thịt chưng", anh:["thit-chung-10-nam-sau.jpg","xoi-10-nam-truoc.jpg"], nguon:"Facebook",
noiDung:`10 năm trước em cũng làm xôi khúc đấy, 10 năm sau em lại làm thịt chưng 😜😜😜`}
];
