# Hướng dẫn cho agent chơi thử ĐỦ MÂM!
Bạn là một người chơi thật, cầm MỘT đầu bếp, chơi cùng 3 agent khác trong cùng ván (lockstep: game chỉ chạy khi mọi người đã ra lệnh).
Vòng đời một món: khách ngồi -> tới bàn bấm A ghi món (CHỜ GHI) -> lấy nguyên liệu ở thùng (A) -> chế biến: đặt lên thớt C rồi B để cắt; đặt lên P/N/G/H/X (A) rồi chờ CHÍN, để lâu sẽ cháy -> lấy đĩa ở D (A), ghép thành phần vào đĩa (A lên đồ đã xong, hoặc cầm đồ bấm A lên đĩa đang nằm trên bàn) -> bưng tới bàn khách, bấm A. Đủ món cả bàn mới có boa; các mâm đủ liên tiếp nhân chuỗi. Khách ăn xong để lại đĩa dơ: A để dọn, A ở U, B để rửa, A lấy đĩa sạch.
Lửa hoặc đồ cháy: tay không, đứng cạnh, bấm B. Đĩa sạch có ở giá D và ở bồn U đã rửa xong. Đứng trước bàn khách đang đợi món bấm B = nhận bàn đó (cả đội thấy). Bị từ chối thì các lệnh sau trong chuỗi bị bỏ, xem lý do rồi ra lệnh lại.
Tay không: A = cầm. B khi cầm nguyên liệu mà không đứng trước trạm = NÉM đi 3-4 ô (đồng đội tay không sẽ chụp). Đứng cạnh đồng đội, quay mặt vào họ, bấm A = đưa đồ. B tay không ở chỗ trống = la làng, khách gần đó bớt nóng.
Lệnh: `node /home/user/game/tools/play.js <cổng> look <p>` xem đầy đủ. `node /home/user/game/tools/play.js <cổng> do <p> "go 3,1; A; go 5,1; A; B; say tôi lo cắt"` làm chuỗi lệnh rồi trả về tình hình.
- `go x,y`: đi tới; nếu x,y là trạm/bàn thì đứng cạnh và quay mặt vào. `A`, `B` (B tự giữ tới khi cắt/rửa xong), `wait s` (tối đa 8), `dash`, `throw x,y`, `say ...` nhắn đồng đội.
- Dấu `;` luôn tách lệnh, đừng dùng trong câu `say`.
- Lệnh `do` CHẶN tới khi chuỗi của bạn xong và đồng đội cũng đang ra lệnh; gửi chuỗi 2-6 lệnh mỗi lần. Đặt timeout của Bash 180000. Đừng chờ lâu giữa hai lượt: quá 4 phút im lặng thì bot chơi thay bạn.
- Không đọc mã nguồn, không sửa file nào. Chơi bằng những gì người chơi thấy.
Chơi tới HẾT GIỜ rồi báo cáo.

Cổng dịch chuyển: ký hiệu @, bước vào là sang cổng kia ngay; dòng 'Cổng dưới sàn' ghi cặp nối và giờ đổi. Bấm A khi tay đang cầm đồ lên chỗ đã có đồ = đổi tay (có báo).

## Vòng 5 (29/12): soi bản chạm trên điện thoại giả lập
Agent chơi trọn 1-1 dọc bằng chạm: 17 món, 477k, 3 sao. 12 điểm tìm được đều đã sửa: SE ngang không chọn được map; nhập sai mã phòng thành chủ phòng trống; lời hướng dẫn 1-1 tắt sớm; chạm lệch vài px mất cả hàng việc; chạm lại việc giữa hàng không bỏ được; tải lại trang mất phòng; khách không biết đang chờ chủ phòng; không báo ai rớt, ai lên làm chủ; vào lại thì trùng nhân vật; ném đồ cho bạn đang bận tay; màn thấp cắt nút; bot làm hộ ván học đầu.
Đo trên 72 map (2 người): bot chỉ dùng chạm 44.085, bot thường 36.506.

## Âm thanh (29/12, người chơi báo không nghe thấy gì)
- Bản cũ chỉ bật tiếng ở `pointerdown`, mà điện thoại chỉ cho phát tiếng khi nhấc ngón tay. Màn hình chính im lặng, và sau cuộc gọi/khoá máy (iPhone báo `interrupted`) thì câm tới khi tải lại.
- Nay: mở tiếng ở `pointerup/touchend/click`, hồi lại sau gián đoạn, dựng lại khi đồng hồ âm thanh đứng yên, iPhone gạt nút im lặng vẫn có tiếng (`audioSession = playback`, máy cũ dùng thẻ audio im lặng), Cài đặt có nút "Thử tiếng".
- Kiểm: `node tools/audiotest.js` và `IOS=1 node tools/audiotest.js` (đo sóng ở đầu ra, cần trang ở :8099). Chạy ở mọi vòng cải thiện.

## Hình ảnh (29/12, người chơi muốn nhân vật và hình đẹp hơn)
- `src/chars.js`: vẽ lại 6 nhân vật, thêm Bé Na và robot Nồi Cơm Số 7. Tô khối sáng tối, tay chân có khớp, dao thớt và bọt xà phòng khi làm việc, khăn cổ mang màu người chơi. Nét mặt: vui khi bưng món, hoảng khi gần lửa, tập trung khi cắt/rửa, choáng khi bị tông.
- Khách: áo, tóc, mũ, kính khác nhau; cầm đũa khi ăn, đập bàn khi giận.
- Cảnh: bóng chân quầy, vệt đèn lồng, nắng ở cửa, thảm và khăn trải bàn, cánh tủ.
- Xem mẫu: `tools/chars.html` và `tools/chars.html#khach`. Mảng tô qua `vol()` được nhớ lại, tốc độ ngang bản cũ (`tools/perf.js 8-3`).
- Trước khi đưa lên: `tools/pack.sh` (tự gắn `?v=` cho index.html).

## Vòng hình ảnh 2: món ăn, nồi chảo, hiệu ứng nấu (29/12)
- `src/food.js` vẽ lại toàn bộ nguyên liệu và 27 món; món đủ phần có cách bày riêng (bánh mì kẹp, phở có sợi, cá nguyên con...). `src/stove.js` vẽ nồi, chảo, vỉ, xửng, máy xay, thớt, bồn rửa, lửa, hơi, khói.
- Hiệu ứng: nước sôi đổi màu theo món, chảo xóc đảo, dầu bắn, than hồng, mảnh cắt văng, sao và tia sáng khi xong món. Chữ thưởng tự xếp chồng, không đè nhau.
- Âm thanh: chặn đỉnh êm dưới 0,97 (trước có lúc 1,25, dễ rè). `audiotest` đạt cả hai kiểu máy.
- Tốc độ: 5-3 và 8-3 ngang bản trước (khoảng 11 đến 13 ms một khung khi vẽ bằng CPU).
- Xem nhanh: `tools/food.html`, `tools/stove.html`.

## Vòng hình ảnh 3 và mạng (29/12)
- `src/movers.js`: vẽ lại xe máy, ô tô, xích lô, xe đẩy, robot, sao băng, cua, cá, bóng, lân, khỉ, người ngoài hành tinh. Xe máy và ô tô chạy dọc có dáng nhìn trước/sau. Xem `tools/movers.html`.
- Màn hình chính: tia nắng, dây cờ và đèn lồng đung đưa (tắt khi máy bật giảm chuyển động).
- Mạng: thêm máy tiếp sóng TCP; hai mạng chặn nhau thì báo rõ cách xử lý thay vì "quá lâu"; chủ phòng đang ở ứng dụng khác thì khách tự chờ tới 80 giây thay vì báo sai mã; chủ quay lại trang là phòng hiện lại ngay. Kiểm bằng `tools/joinfail.js`.

## Vòng: người mới chơi, thế giới 13, bếp hết kẹt

- Một agent đóng vai người chưa từng chơi, chỉ chạm, chơi 1-1 đến 1-3 và báo 12 chỗ khó hiểu. Đã sửa cả 12: lời dạy từng bước đi theo một món (`src/coach.js`), câu báo lỗi nói rõ phải làm gì, nhắc xoay ngang máy, ô "đang cầm" ở mép trái, kết quả 0 sao có mẹo, bảng Cách chơi có nút Đóng ở trên.
- Lỗi thật tìm được: đứng trước quầy mà không quay mặt vào được trên map có gió hoặc nước chảy; gió đẩy người đang cắt.
- 32 map được nới mốc sao cho người chơi vụng (72 map x 1, 2, 4 người: không còn ca nào dưới 0,7 sao).
- Thế giới 13 "Đồi Cát Mũi Né": cát lún, vòng đua jeep, gió đổi chiều, cồn cát trôi, bão cát, hoàng hôn. Tổng 78 map ngày.
- Lỗi thật của bot: để đĩa chiếm hết thớt rồi cả đội đứng cầm đồ. Bot giờ dọn thớt, và chỉ đổ rác khi không còn quầy trống. So trên 156 cấu hình x 5 ván: tổng điểm 730.745 lên 735.281, không còn ván nào dưới nửa mức giữa (trước đó 1-3 bốn người có ván 374, ván thường khoảng 1.090).
- Kiểm tra: lint 78 map, bấm loạn 156 ván, chạm 78 map, mạng PeerJS, vào phòng lỗi, âm thanh thường và kiểu iPhone đều đạt. Chưa thử trên điện thoại thật.
- 11-4, 3-2, 3-3 chưa có lời dạy từng bước (map có cổng hoặc điện), nên ở đó tắt lời dạy.

## Vòng tốc độ, lời dạy cho map cổng/điện, ca đêm (30/12)
- Đầu bếp, khách, phiếu gọi món, đồng hồ, bảng điểm có ảnh đệm riêng (`R.layer` trong `src/render.js`): dáng vẽ lại 14 đến 30 lần/giây, vị trí vẫn theo từng khung. Số nét mỗi khung (fill + stroke): 1-1 từ 349 xuống 128, 5-3 từ 430 xuống 126, 12-6 từ 505 xuống 294. Đo bằng `tools/ops.js` (LITE=1 là chế độ máy yếu).
- Máy đuối thì tự giảm theo bậc: vẽ thưa, độ nét 1,4, độ nét 1. Máy bị khoá 30 hình/giây (tiết kiệm pin) thì trả lại nét cao vì hạ cũng không nhanh hơn.
- Giả lập CPU chậm 3 và 6 lần, cùng độ nét: 54,5 lên 59,3 và 24,7 lên 28,8 hình/giây.
- Lời dạy từng bước nay chạy cả 78 map, kể cả 3-2, 3-3, 11-4 (chỉ nút mở cửa, cầu dao). Sửa câu "Cắt xong rồi" bị nói nhầm cho cơm.
- Ca đêm: 234 cấu hình, bot mức thường trung bình 2 sao. Hạ mốc cho 11-5, 6-5, 12-6, 10-3 khi chơi 1 hoặc 2 người.

## Thế giới 14 "Phố Cổ Hội An" và lượt chơi thử thế giới 13, 14
- Sáu map mới (14-1 đến 14-6): nước lên, giờ vàng, thuyền chở mâm, đèn trôi trong đêm, triều cường hai nấc, hội hoa đăng. Tổng 84 map ngày, 84 ca đêm.
- Lỗi nặng đã sửa: từ khi sửa tốc độ, bảng chọn map của các thế giới có nước (2, 10, 11) không hiện đủ thẻ. `tools/maplist.js` mở mọi bảng, ngày và đêm, để không tái diễn.
- Người chơi thử (agent, điện thoại nằm ngang) nói nhiều cơ chế chỉ để ngắm. Đã sửa: giờ vàng ăn gấp đôi và khách hay gọi món vàng; cát và nước lội chậm hẳn (`slow`), lối khô vẽ thành ván gỗ; sàn sắp ngập nháy xanh; cầu 14-3 dời lên cao nên thuyền có ích; jeep 13-2 lúc xuôi lúc ngược.
- Giao diện: nút tạm dừng không che phiếu nữa, câu mở màn chỉ hiện 3 giây rồi nhường chỗ, thớt và máy xay 14-6 không nằm dưới mái cửa.
- Chưa làm: đèn trôi ở 14-4 vẫn thiên về không khí; thuyền ở 14-3 ngang điểm với đi cầu khi chơi với bot, lời hơn khi có người đứng đón (chưa đo với người thật).

## 30/12/2026, vòng: thế giới 15 và chơi thử hai người ở thế giới 5 đến 9

Một agent chơi 11 map qua phòng hai máy (iPhone 13 dọc, Pixel 7 ngang, iPhone SE ngang), chỉ 5-5 trọn ván. Đã sửa:
- Nút GỌI/NÉM nằm giữa ô bếp ở góc (7-2 che bồn rửa duy nhất). Nay nút tự dò chỗ ít đè nhất dọc mép màn.
- `tools/btntest.js`: quét 180 map trên 3 cỡ máy, không còn nút nào nằm trên tâm ô bếp.
- Vòng "đang cầm gì" bị phiếu món che: chuyển sang bên phải.
- Màn kết quả nói lý do hụt sao từ số liệu ván; danh hiệu trêu chỉ dùng khi từ 3 lần; nút gọn một hàng.
- Khách mời có nút "Chơi tiếp nhé!" báo chủ phòng, "Rời phòng" phải bấm hai lần.
- Thẻ công thức 3 đến 4 món vừa bề ngang máy nhỏ.
- 5-2 tối thật (93%), GỌI thì soi rộng. 7-5 tường lẻ thành gốc đa, pha có tên. 8-6 có mặt đường, sông chỉ còn một cầu. 8-3 rải xác pháo theo lối lân đi. 9-3 bưng món nhún qua đầu bóng được +10.
- Bot rảnh thì về chỗ, hết túm tụm.

Thế giới 15 "Sài Gòn Không Ngủ": đơn giao (`ship`), dòng xe, mưa, thang cuốn, đếm ngược giao thừa.

Chưa làm: bot chưa biết chuyền qua ống và băng chuyền ở 6-1n, 6-3; chưa thử trên điện thoại thật.

## Vòng: thế giới 10 đến 13 và 15 trên hai điện thoại, thêm thế giới 16
- Đã sửa theo báo cáo chơi thử: thẻ mở màn luôn có câu hỏi của map cộng một mẹo đúng cơ chế; cửa nhịp nói về vòng tròn; sao băng, đàn cá, robot có làn trên sàn, chớp đỏ trước khi tới, dấu "!" vẽ trên tường; bảng gió có mũi tên và vòng đếm; GỌI có kênh riêng (gọi được khi cầm đồ, không xoá việc đang xếp, có vòng chờ); bàn sát quầy vẽ nhích lên; cầu thang, giỏ, vỏ ốc có hình riêng; cọc cửa chỉ ở mép; khách đi vòng quanh quầy; hiên ngoài trời có sàn xanh và mái che; lời kể gọi đúng tên vật tông; chữ điểm không chồng nhau.
- 11-2: cầu sập sau 3 lượt (trước là 5), đã cân lại sao.
- Bot biết thả đồ vào ống, băng chuyền cho bạn ở đầu kia; điểm gần như không đổi, nhưng người chơi được nhắc khi nên làm vậy.
- Map 16-6 bản đầu nghẽn thớt (điểm 443 đến 1956 với cùng đội): đổi sang cơm gà, khoai, trà đá thì đều (1500 đến 2000).
- Còn lại, chưa làm: nhiều cơ chế gần như không ảnh hưởng điểm (10-6 cá và nước, 11-3 suối, 13-2 jeep, 13-6 xe và cát, 15-4 mưa); 11-4 nói "cửa đá" nhưng hình là rào sọc; bún và bánh phở sống còn giống khăn cuộn.

## Vòng: thế giới 17 "Phà Qua Sông" và khách có trang phục riêng
- Cơ chế mới `pha`: phà đậu bến trái, bến phải luân phiên; khách trên bờ báo món trước một chặng, chỉ nhận qua cửa sổ mạn lúc phà đậu đúng bên. Bot để món sẵn trên quầy gần cửa sổ; người hướng dẫn cũng bảo vậy (bản đầu giục bưng khi phà chưa tới, `coachtest` bắt được).
- Khách mang mũ nón theo thế giới (nón lá, khăn rằn, mũ len, tai thỏ, mũ phi hành, mũ bảo hiểm...).
- Cơ chế yếu đã chỉnh: 13-2 xe jeep dày hơn, 13-6 gió và cát, 10-6 hai dòng nước, 15-4 vỉ nướng nằm ngoài hiên, 11-3 suối hai hàng. Đo bằng `tools/effect.js` với 2 bot, 24 ván: 10-6 nước -25%, 13-6 gió -22%, 15-4 mưa -9%; xe jeep và cát vẫn chỉ -1 đến -2% vì bot né giỏi.
- 10-6 cho khách kiên nhẫn hơn: trước đó đội 1 đến 2 người nghẽn ở tải rất thấp.
- 11-4 có cửa đá thật; bánh phở và bún sống vẽ lại; ca đêm giữ quầy sáng để đọc được đồ.

### Phòng 4 điện thoại (thế giới 14, 16)
- Đã sửa: màn kết quả 4 người che nút trên máy ngang; khách khoá máy thì bot cầm thay sau 4 giây, mở lại là trả ghế; quá 20 giây ghế nhường cho người mới vào; trùng tên thành "Lan 2"; hai nhân vật cuối bị máy khách hiện sai; mở lại game không kèm link có nút "Quay lại phòng".
- Đã sửa, lỗi cũ: chủ phòng tải lại trang giữa ván thì trạm không chuyển phím của người thứ ba tới chủ mới, nhân vật người đó đứng im. `peertest` nay kiểm tra việc này.
- Chữ tên và bảng giờ vàng to hơn trên máy bé. Cảnh ngoài tối theo màn tối, đèn trôi toả hồng, thuyền đậu đầu dòng. Ca đêm chỉ tối nền, người và món giữ màu.
- Chưa làm: thuyền 14-3 gần như không đổi điểm (+7 ±13); nguyên liệu trên phiếu còn bé trên iPhone SE; 16-2 đến 16-5 và ca đêm thế giới 16 chưa chơi thử nhiều máy.

### Luật đĩa và hình món dở dang
- Đồ đã nấu chín, chiên, nướng, hấp, xay phải có đĩa, tô hoặc ly mới lấy được. Đồ sống và đồ cắt vẫn cầm tay.
- Đĩa đã đủ phần nằm trên quầy có dấu xanh. Đĩa còn thiếu không còn vẽ giống một món hoàn chỉnh của quán khác.
- Thịt, trứng, tôm, trân châu đổi màu dần theo lượng đã chín. Khách vẫy tay gọi món, chống cằm khi chờ lâu, đập bàn khi giận.
- Chồng đồ đựng vẽ đúng loại quán dùng (đĩa, tô, ly). Lấy ra đúng loại món đang cần, không còn cảnh đĩa biến thành ly.
- Cá cắt là cá khứa nguyên con, nấu xong vẫn là con cá đó. Phím làm việc không đổ bỏ món vừa chín trong 3 giây đầu.
- Đứng sát bếp thì phần đầu mờ đi để thấy đồ đang nấu. Tên không chồng nhau và không bị quầy che.

### Đồ đựng giữ nguyên hình, cảnh báo và chỉ dẫn
- Đồ đựng nhớ món nó dành cho: thố gỗ, mẹt, chảo gang, nồi lẩu, tô đỏ... có ngay từ lúc còn trống, không đổi hình khi thêm phần. Gộp hai đĩa vừa đủ món thì món về tay, đĩa trống ở lại quầy.
- Dấu báo khét và lửa luôn nổi trên phiếu gọi món, bảng phà và màn tối. Ca đêm sáng hơn, bàn có khách thắp nến.
- Bếp có tiếng nền theo món đang nấu: xèo, sôi, hơi nước, máy xay.
- Chỉ dẫn: cầm đĩa vẫn nhắc cháy và nhắc đi múc món chín; lo khách sắp giận trước; bàn mà bạn khác đứng gần hơn thì để bạn đó ghi. Khung chữ tự dời để không che nhân vật, khách và chỗ cần chạm.
- Chạm món đang nấu bằng tay không thì được nhắc đi lấy đồ đựng ngay, không phải đứng đợi.

- Khi có từ 4 phiếu ở cột bên: hai bàn gấp nhất và phiếu đang làm hiện đủ nguyên liệu, phiếu còn lại chỉ hiện món. Máy bảng: đồng hồ không còn bị nút tạm dừng đè.
- Khách ăn vơi dần, uống cạn còn ly không; đồ dơ đang bưng và trong bồn có đúng ly, đĩa; rửa có miếng bọt biển. Bot dập lửa cả khi đang cầm đồ (trung bình 3,5 giây xuống 2,8 giây).

### Soi hình ở cỡ điện thoại
- Một agent đoán tên khi chỉ nhìn hình: 27 món đoán gần hết, 9 trên 60 nguyên liệu sai hoặc lưỡng lự. Đã vẽ lại: bún (bó sợi thắt lạt), lá trà (hộp thiếc), rau cắt (mảnh xà lách), đậu xanh (bao mở miệng), đậu nhừ (bát), trân châu (hũ) và trân châu chín (đống viên đen), cà phê hạt, nước dùng (muôi), bò thái, bò áp chảo, bò kho, cá hấp, cá chiên, gà.
- Xôi đậu xanh nay dùng xôi vàng giống nguyên liệu trên phiếu.
- Gạo sống chìm dưới nước, cơm chín phồng khỏi miệng nồi. Thịt nướng giữ màu sống lâu hơn. Đá bào thấy rõ trong máy xay.
- Bếp mất điện và thiết bị trong vùng tối bớt đen. Mũi tên chỉ dẫn không che bếp ở hàng trên.

### Ba điện thoại ở 16-2, 16-4, 16-3n và điện thoại dọc ở 5-3, 12-2
- Chỉ dẫn từng lặp mãi "để xuống, cầm lên" khi thớt hay bếp kẹt. Nay chỉ vào thứ đang chiếm chỗ, chuyển sang món khác làm được, hoặc nói rõ lúc này chưa có bếp đó (toa 5-3).
- Đĩa không còn nằm được trên thớt qua đường đổi đồ.
- Đĩa trống nhận món cần ly, tô thì báo "Đổi sang ly" thay vì lặng lẽ biến hình.
- Ly chỉ có sữa: đầy hơn, có vệt xanh như hộp sữa. Xoài vẽ lại thành trái dài má đỏ.
- Câu chữ: "xoài xay" thay cho "xoài chín", "chồng ly", "bồn có đồ sạch". Thông báo đỏ mới thay thông báo cũ, không đè nhau. Khung chỉ dẫn thu về một dòng và tránh bàn có khách.

### Phòng đủ 4 điện thoại ở 5-3, 12-2, 18-3
- Bốn người mới từng cùng được chỉ vào một thùng gạo. Nay chỉ dẫn chia việc: mỗi người một việc, đồ bạn đang cầm coi như có người lo, ai đứng im quá 4 giây thì không chờ.
- Hết quầy trống thì chỉ cách đổi đồ để làm tiếp. Không còn chỉ vào ô quầy trong góc mà không ai đứng tới được.
- `node tools/coach4.js 4`: tổng điểm 36 màn từ 25722 lên 33726, từ 8 màn kẹt còn 0.
- Bong bóng món ghi số bàn khi có bàn ngay phía trên, và không nằm dưới phiếu. Đứng cạnh quầy vẫn ném dọc theo quầy được.

### Hoạt cảnh tay làm bếp
- Cắt: trước có hai con dao (một trên tay, một tự chặt trên thớt). Nay chỉ một, tay vươn ra thớt cầm dao, tay kia giữ đồ. Rửa đĩa cũng vậy.
- Dập lửa có bình chữa cháy, cạo đồ khét có cái sạn. Trước đây làm tay không.
- Đồ bay một nhịp ngắn giữa tay và quầy, bếp, bàn thay vì hiện ra tức thì.
- Khung chỉ dẫn vàng ẩn đi trong lúc đang cắt, rửa để thấy động tác.

### Màn kết quả trên điện thoại nhỏ cầm dọc
- iPhone SE cầm dọc: hai nút cuối bảng kết quả từng bị cắt mất nửa dưới. Đã sửa, rà lại trang chủ, cài đặt, giới thiệu, tạm dừng, kết quả 4 người trên ba cỡ máy.
- Cạo nồi khét và bình chữa cháy có tiếng riêng. Cá khứa có ba vết khứa rõ, phân biệt với cá sống cả khi không thấy màu.

### Săn điểm vô lý
- Bột thì nhào bằng tay (không chặt bằng dao), cà phê thì pha phin (không xay ra nước), cá thì khứa, gà thì chặt: chữ, hình và tiếng đều theo.
- Món chín rồi bếp vẫn đỏ lửa nhỏ, nhìn là biết để lâu sẽ khét.
- Khách ăn thì món vơi dần từ một bên, ly cạn dần. Ăn xong còn đúng tô, nồi lẩu, khay, ly vừa dùng; chồng đồ dơ có tô.
- Phở đặc biệt bỏ trứng và bò viên (công thức không có), cá hấp chưa thêm hành thì không vẽ hành, vỏ bánh nướng là chén vỏ hở, bún trụng thành cuộn bún.
- Đồ rơi có lá chuối lót. Khách trên phà từ khoang dưới lên, trên tàu từ toa bên sang. Khách không băng ngang mặt bàn khi có lối khác.
- Tay bận mà chạm nồi khét: báo đặt đồ xuống trước. Dòng chỉ dẫn né hàng quầy. "Cá chiên khoai tây", "Đĩa dưa hấu", "Ống Hơi".

### Món dở trên quầy, đổi đồ đựng
- Món để trên quầy còn thiếu một hay hai phần thì hiện nhãn "+" kèm hình thứ còn thiếu; đủ rồi thì có dấu xanh như trước.
- Đổi kiểu đồ đựng (khay sang nồi lẩu, tô sang nồi): cái cũ bay về chồng, không tự hoá hình trên tay.
- Nước dùng trong nồi lẩu cùng màu với nước dùng vừa múc, thêm đủ cà chua, tôm mới đỏ. Trà cạn khét thì còn bã lá cháy, không thành cục than. Bị tông lúc bưng nước thì nước sánh ra.
- Phòng 4 máy, màn 8-4 và 16-4: không lệch trạng thái, không lỗi. 4 đầu bếp: 56-58 khung hình một giây.

### Người mới mở trang lần đầu, màn 1-1
- Khách đã ngồi gọi món mà dòng hướng dẫn vẫn ghi "Khách sắp vào..." thêm gần 20 giây, vì tưởng bot đứng gần hơn sẽ ra ghi, trong khi bot đang nhường. Giờ khách ngồi xuống là có mũi tên ngay (giây 25 còn giây 6).
- Bong bóng của đồng đội che đầu bếp của mình: dịch sang bên.
- Bảng tạm dừng: công thức có thêm hình thành phẩm từng bước (gạo → cơm).
- Đầu bếp đứng rảnh và lúc ăn mừng có cử chỉ riêng từng người.

### Người bạn được mời
- Mở link giữa ván mà phòng chưa đủ 4 người và không có bot thì trước đây phải ngồi xem tới hết ván. Giờ vào bếp luôn, có hướng dẫn và nhắc luật của màn. Độ đông khách và mốc sao giữ như lúc mở quán.
- Thử 2 máy mở quán, 2 máy vào muộn, 1 máy thoát: điểm và trạng thái các máy khớp nhau tới bảng kết quả.
- Khách reo mừng khi món vừa tới bàn.

## Hai ngôn ngữ Việt / Anh
- Mã vẫn viết tiếng Việt, `DM.Tr` tra bản Anh trong `src/lang.js` (1.028 dòng). Thêm câu mới mà quên dịch thì `tools/langtest.js` báo.
- Chọn ở màn chính, hộp mời và Cài đặt; đổi được cả khi đang tạm dừng giữa ván. Máy nào nhớ tiếng của máy đó, hai người khác tiếng vẫn chơi chung một phòng.
- Chủ phòng dùng tiếng Anh thì link mời kèm `?lang=en`, bạn mở ra là tiếng Anh ngay. Máy đã tự chọn rồi thì giữ lựa chọn đó.
- `tools/langshow.js` bật tiếng Anh, mở mọi bảng, chơi 108 map và bắt chữ Việt còn hiện: vòng đầu bắt được tên loại đĩa khi đổi, tên pha map và ô báo đợt khách.
- Bảng biển ngoài cảnh (CÀ PHÊ, PHỞ, BÁNH...) cũng đổi theo. Tên game và tên bot giữ nguyên.

### Rà điểm vô lý và câu tiếng Anh
- Cà phê từng được pha bằng máy xay sinh tố. Chín màn có cà phê giờ dùng trạm phin, lời hướng dẫn cũng gọi là phin.
- Bò áp chảo vẽ thành viên bò cháy cạnh, không còn cùng dáng với lát bò sống.
- Trạm vũ trụ: khách vào qua ống nối tàu, không phải từ cửa mở ra ngoài không gian.
- Thùng cà phê, khoai lót bao bố sáng, ca đêm nhìn rõ.
- Màn hình nhỏ: nút GỌI, NÉM né cả mái cửa khách.
- Cầm ly trống mà món cần tô thì lời dạy gọi đúng tên "tô" (đồ đựng trống tự đổi theo món).
- Đọc lại 420 câu dạy bằng tiếng Anh, sửa câu sai số ít số nhiều và câu lủng củng.

### Dáng đầu bếp và bối cảnh từng màn
- Khi băm, rửa: đầu bếp nhoài người tới thớt, bồn. Tay áo tới khuỷu rồi tới da, không còn vươn dài như cao su. Đứng phía dưới thớt thì cầm cán dao từ phía mình.
- Quay lưng mà đang bưng: đỡ món ngang vai, cả đội thấy đang cầm gì.
- 5-6 Khúc Cua: trong toa kín không còn "gió thổi", thay bằng tàu nghiêng với mũi tên trên sàn.
- Vòng bóng lăn trong rạp xiếc có gờ sơn đỏ trắng, sân trường kẻ vôi, đồi cát có vệt bánh jeep, không còn vạch đường xe.
- Phòng 4 máy, hai máy tiếng Việt và hai máy tiếng Anh, chơi trọn 16-3 tới bảng kết quả: 1.130 điểm, không lệch nhau.

### Khách ăn đúng kiểu từng món
- Trước đây khách nào cũng cầm đũa, kể cả uống trà đá hay ăn dưa hấu. Giờ bánh mì, bánh bao, dưa, gỏi cuốn ăn bằng tay; cơm, xôi, chè, bò kho dùng muỗng; bò né, cá khoai dùng nĩa; phở, bún, lẩu, gỏi dùng đũa; đồ uống thì ôm ly.
- Tay khách vẽ đè lên mặt bàn, đưa từng miếng từ đĩa lên miệng.
- Tài xế nhận đủ gói thì mừng, không còn ngồi nhai ở quầy giao.
- Tiếng: phin nhỏ giọt tách tách, khách nhai và húp. Đã đo: các tiếng này vẫn phát khi bếp chưa bật gì.
- Phòng 4 máy, hai tiếng, chơi trọn 15-1.

### Đồ đựng trống và nóc nhà
- Quán có gỏi cuốn, bò né, lẩu...: đĩa vừa lấy lên từng hóa ngay thành khay gỗ, chảo gang dù còn trống. Giờ đồ trống giữ đúng dáng đĩa, tô, ly như trên chồng, có món vào mới đổi.
- Phao cứu sinh trên phà, ô thông gió trên nóc toa không còn bị cắt nửa ở mép dưới.
- Soi lại 24 màn đang chơi, bảng kết quả, danh sách map, bảng giới thiệu trên máy ngang và dọc.
- Phòng 4 máy, hai tiếng, chơi trọn 11-6.

### Ca đêm có đèn, sàn trơn đúng chất
- Ca đêm thêm dây đèn tròn dọc mái, quầng sáng ấm ở bàn khách (bàn có khách sáng hơn) và ở bếp đang nấu; lớp phủ xanh lên người và món nhạt bớt cho dễ nhìn.
- Đổi gió "Sàn dầu mỡ" trước đây vẽ thành sàn băng. Giờ là dầu vàng loang, vẫn thấy gạch. Sàn mới lau ở 12-3, 16-4 là vệt nước; băng chỉ còn ở Đỉnh Mây và Giao Thừa. Câu giới thiệu cũng nói đúng: dầu mỡ, sàn ướt hay băng.
- Đóng vai người mới mở 1-1 lần đầu, chỉ làm theo dòng chữ: ghi món lúc 3 giây, bưng đĩa đầu lúc 13 giây.
- Phòng 4 máy, hai tiếng, chơi trọn 12-3.

### Nhạc nền nhiều đoạn, thủy cung hết lá sen
- Trước đây nhạc mỗi thế giới là một câu chừng 8 giây lặp suốt ván. Giờ mỗi bài đi 8 câu: câu gốc, câu có tiếng gảy đuổi, câu đáp, đoạn đàn tranh, đoạn nghỉ chỉ còn trống. Mỗi map lệch giọng một chút; ca đêm chậm, trầm, trống nhẹ hơn. Đã đo: câu nào cũng có tiếng, đỉnh dưới 0,75 nên không rè.
- Nước ở Thủy Cung có lá sen là vô lý: thay bằng cá con, sao biển, bọt khí.
- Màn phà: "Đủ gói trả thêm 40%" đổi thành "Đưa đủ hết món của một phiếu thì được thưởng thêm 40% tiền."
- Lưu ý khi chạy fuzz/taptest: mảnh đánh số từ 0 (0/3, 1/3, 2/3); 3/3 là rỗng.
- Phòng 4 máy, hai tiếng, chơi trọn 10-4.

### Cầm dọc: phiếu món to, dễ đọc
- Tắt "Cầm dọc thì xoay ngang bếp" thì trước đây phiếu nằm trên nóc bếp, bé xíu, còn nửa dưới màn hình bỏ trống. Giờ phiếu xếp ở khoảng trống dưới bếp, to gấp đôi, tự xuống hàng, tự co khi nhiều; chạm vào phiếu vẫn là đi tới bàn đó.
- Có thêm ô "đang cầm" ở giữa phía dưới như bản cầm ngang. Lời hướng dẫn hai dòng thì phiếu né xuống.
- 2-3: thảm bàn không còn trải lên mặt nước.
- Phòng 4 máy, hai tiếng, chơi trọn 2-3.

### Đầu bếp biết buồn, bảng giới thiệu cầm dọc
- Đầu bếp có thêm nét mặt buồn: mắt rơm rớm, ôm đầu. Khách bỏ về thì cả bếp cùng tiếc, làm cháy đồ thì người đứng gần nhất buồn. Đủ 8 nhân vật, robot nồi cơm có mắt riêng.
- Cầm dọc: bảng giới thiệu trước bị ép chữ thành cột hẹp, thẻ món bị cắt bên phải. Giờ chữ trải hết ngang, thẻ món thấy đủ, nút Mở quán to nằm dưới cùng.
- Phòng 4 máy, hai tiếng, chơi trọn 6-4.

### Bạn bè vào, rời giữa ván
- Diễn lại: người thứ ba vào giữa ván đi được ngay; người rời thì bot cầm thay; chủ phòng tắt máy thì máy khác lên làm chủ sau chừng 4 giây, ván chạy tiếp, link mời cũ vẫn vào được.
- Lúc máy mới lên làm chủ, dòng "đang nối lại" nằm giữa bếp dù ván vẫn chạy: giờ là dòng nhỏ ở mép trên. Khách mất mạng thật thì vẫn báo to ở giữa.
- Phiếu to khi cầm dọc: đã soi trên máy tính bảng và máy Android nhỏ.
- Phòng 4 máy, hai tiếng, chơi trọn 8-3.

### Cân lại mốc sao
- Bot ba mức tay nghề chơi 108 màn ngày và 108 màn đêm với 1, 2, 4 người (648 cấu hình). Trung bình bot thường 2,1 đến 2,8 sao, bot giỏi gần 3 sao, khách bỏ về dưới 2 bàn mỗi ván.
- 26 màn bị gắt, phần lớn khi chơi một mình (11-4, 11-5, 11-6, 5-2, 6-3, 12-6...): hạ đều cả ba mốc 5 đến 35%. Thử lại: bot vụng được chừng 1 sao trở lên, bot giỏi vẫn phải chơi tốt mới đủ 3 sao.
- Màn 6-2 (2, 3, 4 người) trước đây bot giỏi cũng khó đủ 3 sao: đã hạ.
- Phòng 4 máy, hai tiếng, chơi trọn 11-4.

### Bàn ăn mỗi thế giới một kiểu
- Khăn trải bàn và ghế trước đây giống hệt nhau ở mọi nơi. Giờ 18 thế giới có màu khăn, màu ghế và hoa văn riêng (ca rô, chiếu cói, thổ cẩm, hoa mai, ô ly...). Mặt bàn luôn nhạt để món nổi rõ. Đã soi ở cỡ điện thoại, cả ca đêm.
- Phòng 4 máy, hai tiếng, chơi trọn 9-3.

### Bảng kết quả
- Chơi 1 hoặc 2 người thì nửa bên phải trống, đầu bếp nhỏ xíu: giờ đầu bếp đứng to trên bục màu của mình. Chưa qua màn thì đầu bếp ôm đầu buồn (trước đây đứng yên). Đã soi iPhone SE, iPhone 13, ngang và dọc, 1, 2 và 4 người.
- Soi lại trang chủ, chọn map, thẻ mở màn hai tiếng: không có chỗ tràn chữ.
- Phòng 4 máy, hai tiếng, chơi trọn 16-5.

### So nguyên liệu ở cỡ nhỏ trên phiếu
- Vẽ 27 món và 60 nguyên liệu đúng cỡ nhỏ, tính độ giống nhau từng cặp rồi soi bằng mắt.
- Đậu nhừ và vỏ bánh nướng (cùng món bánh trung thu) đều là "bát nâu": đậu chuyển sang bát tím.
- Cơm và đá bào đều là bát xanh đựng đồ trắng: cơm chuyển sang bát đỏ.
- Bột nhào lẫn với củ khoai, bánh bao: trên phiếu và lời nhắc có thêm cây cán. Cầm trên tay vẫn chỉ là cục bột.
- 27 món: không có cặp nào trong cùng màn gần giống nhau.
- Phòng 4 máy, hai tiếng, chơi trọn 7-1.

### Máy yếu và màn hình nhỏ
- Giả lập máy chậm 4 và 6 lần: ván vẫn trôi đúng giờ. Ca đêm trước vẽ chồng chừng 20 quầng đèn mỗi khung, giờ gộp một lớp, chỉ vẽ lại khi bàn hoặc bếp đổi trạng thái; hình không đổi, nhẹ hơn chút ít.
- iPhone SE cầm dọc (hình xoay ngang): lời nhắc hai dòng che cả dãy bàn, giờ chữ gọn lại và nằm một dòng.
- Rà luật cầm nắm: mọi thứ đã nấu, hấp, xay, pha đều phải có đĩa, tô hoặc ly; chỉ ném được nguyên liệu rời. Không còn chỗ lệch.
- Phòng 4 máy, hai tiếng, chơi trọn 18-4 ca đêm.

### Khách sắp bỏ về
- Trước đây khách còn 25% và 5% kiên nhẫn trông y hệt nhau. Giờ dưới 13% thì khách đứng bật dậy, vung nắm đấm, la to, kèm tiếng đập bàn hai cái: đang nấu quay lưng vẫn nghe biết.
- Học sinh ở căng tin và em bé không còn ai tóc bạc.
- Đã xem khách của cả 18 thế giới: mũ nón, trang phục mỗi nơi một kiểu.
- Phòng 4 máy, hai tiếng, chơi trọn 14-3.
- Ở 14-3, đĩa nằm trên thuyền giữa sông bị kẹt vì bến bên kia hết chỗ, lời nhắc lại bảo chạm vào đĩa đó: bếp đứng chờ 5 giây rồi báo không có đường. Giờ không chỉ vào đồ không với tới được, mà nhắc người gần nhất dọn bến (băng chuyền cũng vậy). Chơi lại 14-3 bốn máy: không còn lần nào.

### Làm đúng lời nhắc trên cả 108 map
- Cho 4 "người mới" chỉ biết làm theo lời nhắc chơi hết 108 map, ghi lại mọi lần game báo lỗi hoặc bếp đứng im quá 4 giây (`tools/ngocut.js`). Báo "không có đường" giảm từ 63 còn 15 lần, đứng im từ 71 còn 24; phần còn lại là chờ xe, đàn cá, cửa.
- Lời nhắc giờ tính đường đúng như bếp sẽ đi: cầu sập, nước ngập, bàn nhún. Chỗ không tới được thì chỉ việc khác, không có việc khác thì nói rõ đang chờ gì.
- Lỗi thật: chạm vào chỗ không hợp trong lúc có bạn đứng sát trước mặt thì món trên tay tự chuyển sang bạn. Đã sửa, muốn đưa phải chạm vào bạn.
- Cầm tô đã có nước dùng mà chạm vào nồi nước dùng khác: trước đứng đợi chín rồi mới báo, giờ báo ngay "không hợp món".
- Phòng 4 máy, hai tiếng, chơi trọn 11-2.

### Chia việc trong phòng đông, và lúc chờ chín
- Đo đủ cả các lỗi chỉ hiện trên màn hình: 4 người mới làm theo lời nhắc trên 108 map thì hụt đĩa 844 lần, trùng nồi 292, thớt trống 353, khách đang ăn 127. Lý do: phần chia việc chỉ tính cho người tay không, nên hai người cầm đĩa cùng được chỉ vào một nồi.
- Giờ ai gần hơn thì được, người kia được chỉ chỗ khác; bạn đang thái dở thì để bạn làm nốt; hai người cùng bưng một món thì người xa hơn đổi bàn. Hụt đĩa còn 115, trùng nồi 62, thớt trống 187, khách đang ăn 43.
- Chờ chín: trước chỉ bảo đứng nhìn nồi. Giờ còn lâu thì nhắc dọn bàn, rửa đĩa; sắp chín thì nhắc lấy sẵn đĩa.
- Bếp củi tắt lúc tay đang cầm đĩa: lời nhắc vẫn nói "đang chiên", chờ mãi không chín. Giờ bảo để đĩa xuống đi lấy củi (18-4 chơi một mình: 114 lên 356 điểm).
- Điểm của nhóm 4 người mới tăng khoảng 21%, chơi một mình tăng 7%, khách bỏ về từ 16 còn 8.
- Nồi lẩu làm dở: tôm, rau, cà chua nằm hai bên ống khói, không bị che nữa.

### Nồi cháy, tiếng xe, map đêm
- Đặt cùng lúc 6 mức nấu lên bếp thật ở cỡ điện thoại: sống, đang nấu, chín, sắp cháy đều rõ, riêng cháy khét không có dấu gì. Thêm dấu ✕ đỏ cùng chỗ với dấu ✓.
- Đàn cá và quả bóng lăn kêu "bíp bíp" như ô tô: giờ cá thì ùng ục, bóng thì nảy, cua lách cách, xe đẩy rung chuông, jeep còi trầm, xe máy còi cao. Đổi đồ và nhận món đã có tiếng.
- Đặt đĩa lên máy xay, xửng mà game nói "không để lên bếp được": giờ gọi đúng tên.
- 4 người mới chơi hết 108 map đêm: không map nào kẹt.
- Phòng 4 máy, hai tiếng, chơi trọn 12-2.

### Câu báo lỗi nói rõ phải làm gì
- Cho người chơi chạm bừa trên 108 map và ghi lại mọi câu báo lỗi. Các câu cụt như "Tay đang bận", "Đầy tay", "Món chưa đủ" giờ nói rõ: tay đang cầm gì, phải đặt xuống, bàn còn đồ dơ, bàn này không gọi món đó.
- Bưng chồng đĩa dơ chạm vào bàn khách, trước báo "Chưa chế biến": giờ báo "Đang bưng đồ dơ, bỏ vào bồn rửa đã".
- Xem lại màn hình ngoài ván ở điện thoại ngang và dọc, hai tiếng; món vơi dần khi khách ăn; nhạc 18 thế giới: đều ổn.
- Phòng 4 máy, hai tiếng, chơi trọn 16-3; người vào giữa ván, rời ván, chủ phòng rời: ổn.

### Lời nhắc: hết những ca cả bếp đứng chờ nhau
- Đo bằng `tools/saonm.js` (người mới làm đúng lời nhắc, đếm sao từng map) và `tools/xemnhac.js` (in từng lời nhắc của một ván). 108 map với 4 người: khách bỏ về 42–49 còn 11–12, map 0 sao từ 2–4 còn 0, tổng điểm +9%. Hai người: khách bỏ về 15–19 còn 7–10. Bản đêm: không map nào 0 sao.
- Các ca đã sửa: mọi nồi đầy nước dùng mà không ai múc (4-4, 0 điểm); đồ ngưng chín vì mất điện mà không ai gạt cầu dao (3-3, 81 → 1005 điểm); toa bếp mới tới mà vẫn bảo chờ nồi (5-3); đĩa trống nằm trên quầy không được tính là đĩa (9-3, 407 → 1201); hết đĩa sạch mà vẫn nấu tiếp (8-4, 5-4); hai phần làm dở gộp lại là đủ món; thêm rau vào đĩa đã dư (6-2, 94 → 241).
- "Khách đói meo" và "Lửa lớn" của Đổi gió đặt mốc sao quá thấp, đã nâng.
- Người chậm tay (2 giây mới chạm một lần) đạt phần lớn 1–2 sao, người nhanh tay 3 sao.

### Dò bế tắc tự động, ngủ gật
- `tools/doket.js` dò lúc khách đang chờ mà cả bếp không ai có việc suốt 10 giây. 432 ván (108 map, 1–4 người, người chậm tay): từ 8 lần kẹt còn 3, đều là map phải chờ toa hay ghe chở bếp/nguyên liệu tới.
- Sửa: một phần chín chỉ nhắc một người đi lấy đĩa; quầy trống chưa ai dùng bị đếm sót nên không ai múc bớt nồi đầy (10-3, 54 → 480); chọn tô làm dở gần xong nhất; món đang bí thì chuyển sang món khác khách gọi; cầm món chưa ai gọi thì đặt xuống; ghe chưa tới thì nói rõ đang thiếu thùng gì.
- Tô, đĩa mới có một phần giờ cũng hiện bong bóng ba phần còn thiếu.
- Người chơi đứng yên quá 15 giây thì ngủ gật, Zzz bay lên cho cả đội biết ai đang rảnh.
- Phòng 4 máy, hai tiếng, chơi trọn 9-3: không lệch.

### Giữ màn hình sáng, chơi khi mất mạng, cài game
- Đang chơi hoặc chờ bạn trong phòng thì màn hình không tự tắt (Wake Lock): máy chủ phòng tự khoá là cả phòng rớt.
- `sw.js`: lưu game vào máy, lần sau mở nhanh, mất mạng vẫn chơi một mình. Tệp có `?v=` lấy từ máy; trang luôn hỏi mạng trước (chờ tối đa 4 giây) nên có bản mới là nhận ngay. Giữ hai phiên bản gần nhất. Trên máy phát triển chỉ bật khi thêm `?sw`.
- Cài đặt: Android có nút Cài game, iPhone có hướng dẫn Thêm vào MH chính (Safari không cho phóng to toàn màn hình).
- Thớt bị đồ sống chiếm: nhắc cắt luôn thay vì "chờ thớt trống".
- Dò bế tắc: bản đêm 216 ván (1 lần, chờ toa bếp), Đổi gió 216 ván (1 lần, đã sửa), bot 324 ván (1 lần đứng 8 giây).
- Phòng 4 máy, hai tiếng, chơi trọn 10-3: không lệch.

### Tôm sống khác dáng tôm luộc, đưa đồ tận tay có hiệu ứng, phòng khác bản game
- `tools/capnham.js`: đo mọi cặp món và nguyên liệu cùng có mặt trong một map, cả khi nhìn mù màu đỏ-lục. Cặp cùng dáng duy nhất là tôm sống và tôm luộc (21 map): tôm sống vẽ lại duỗi thẳng, tôm luộc cuộn tròn.
- Đưa đồ tận tay trước đây không có hiệu ứng lẫn tiếng: giờ món bay từ tay sang tay, có sao, tiếng "tíng" riêng, cả hai cùng cười.
- Phòng nhiều máy so mã bản game: khách giữ bản cũ tự tải lại một lần rồi vào lại phòng; chủ phòng giữ bản cũ thì khách được báo. `tools/vertest.js` thử cả ba trường hợp.
- Người mới, điện thoại dọc, hai tiếng: từ màn chính vào ván mất 2 lần bấm, lời nhắc đầu tiên đúng bàn đang vẫy.
- Phòng 4 máy chơi trọn 14-6: không lệch.

### Lệch máy ở bồn rửa, con dấu trên phiếu, năm phiếu không bị nút che
- **Lỗi chơi chung:** trả đĩa sạch vào bồn rửa chưa ai dùng thì chủ phòng tạo nhầm loại ô, máy khách thấy bồn rỗng tới hết ván. Phòng 4 máy trên 12-4 bắt được. Đã sửa.
- `tools/enctest.js i/n`: bot chơi 216 map, cứ 1/3 giây nén rồi giải nén như máy khách nhận, so từng ô, bàn, tay, sàn. Code cũ lệch 70 kiểu ở nhiều map, code mới 0 trên 126.540 lần so.
- Phiếu gọi món rời đi có con dấu: ĐỦ MÂM! bay lên, BỎ VỀ! rơi xuống. Trước đây phiếu biến mất lặng lẽ.
- Năm phiếu ở cột bên: thu lại để phiếu cuối không bị nút NÉM che.
- iPhone SE dọc và ngang, hai tiếng: chọn map, giới thiệu, kết quả không có nút nào bị cắt.
- Người chơi chậm (2 giây một chạm): 324 ván, 14 ván không sao.
- Phòng 4 máy chơi lại trọn 12-4: không lệch.

### Máy đời cũ, mạng chậm, mốc sao cho người chậm
- **iOS 15 trở xuống, Chrome dưới 99, Samsung Internet cũ:** thiếu `roundRect` nên hình vỡ, thiếu `replaceChildren` nên không vào được ván. Đã bù trong `src/data.js`; `tools/cutest.js` gỡ 25 API mới rồi chơi thử một ván.
- **Mạng chậm:** 3G mất khoảng 8 giây, trước đây là màn hình nâu trống. Giờ màn chờ hiện sau 0,5 giây; phông chữ tải sau, không chặn trang; quá 15 giây thì có nút tải lại.
- Mốc 1 sao hạ ở 7 ô mà người chậm (2 giây một chạm, 4 ván mỗi ô, 1296 ván) trung bình không tới hoặc vừa chạm: 9-3, 6-4, 7-3, 10-3, 10-5. Mốc 2 và 3 sao giữ nguyên.
- `enctest.js` chạy thêm bốn bộ Đổi gió: 0 lệch. Phòng 4 máy trên 11-6 (mèo trộm) và 18-3 (củi): không lệch.

### Người thứ năm, chủ phòng lỡ tay, máy chặn tiếng, chơi lâu
- Phòng đủ 4 người mà có người thứ năm bấm link: phòng chờ giờ báo đang xem và ai rời là tới lượt. Đã thử: một người tắt máy là người thứ năm tự vào ghế.
- Chơi chung, "Về màn chính", "Chơi lại từ đầu", "Rời phòng" phải bấm hai lần; trước đây chủ phòng lỡ tay là cả phòng mất ván.
- Vào ván hơn 5 giây mà trình duyệt vẫn chặn tiếng thì game báo cách bật.
- `tools/lautest.js`: 24 ván liền trên 24 map, bộ nhớ JS 5,0 lên 6,8 MB, không rò rỉ.
- Mạng trễ 200 và 350 ms một chiều (11-6, 15-2, 9-3, 12-6): khách vẫn bưng món được, không mất lệnh.
- Tám nhân vật, mười tư thế: không thấy lỗi hình.
- Bồn rửa: khi chỉ còn đĩa sạch thì chồng đĩa ra giữa, to và lấp lánh, để không nhầm với đĩa dơ.

### Trình duyệt nhúng trong ứng dụng chat, map đêm cho người chậm
- Thử ba kiểu trình duyệt bị giới hạn: cấm bộ nhớ, thiếu chia sẻ/clipboard/service worker thì vẫn vào phòng được. Thiếu WebRTC thì không chơi chung được: game báo mở bằng Chrome hoặc Safari và cho chép link phòng.
- Người chậm (2 giây một chạm) trên map đêm: 13 ô điểm thấp nhất được chạy thêm 4 ván mỗi ô. Hạ mốc 1 sao ở 9-3 đêm (1 và 2 người) và 7-3 đêm (1 người).

### Khoe kết quả, rung, máy yếu, hình dễ nhầm
- Màn kết quả có nút "Khoe": vẽ ảnh vuông 1080 (sao, map, điểm, các đầu bếp) để gửi qua bảng chia sẻ của điện thoại; không có thì tải về.
- Android rung nhẹ khi đủ bàn, cháy bếp, khách bỏ về, bị va; có công tắc trong Cài đặt.
- Máy dưới 22 khung/giây được giảm nét ngay hai nấc thay vì từng nấc 2 giây.
- `tools/nham.js` so 2267 cặp hình cùng map ở cỡ điện thoại, mắt thường và mù màu đỏ-lục. 16 cặp gần nhất đã xem bằng mắt: khác dáng, không cần vẽ lại.
- Phòng 4 máy trên 6-5: 1178 điểm, không lệch.

### Sàn trơn: vịn vào quầy khi làm việc
- Lỗi: trên sàn trơn, chạm vào thớt hay bồn thì đầu bếp bắt đầu cắt rồi trượt khỏi quầy, việc dở dang, phải chạm lại 3-6 lần. Người chậm chơi Đổi gió "Sàn dầu mỡ" có ván 0 điểm. Giờ đang cắt, rửa, cạo thì đứng lại; đi trên sàn vẫn trơn. Áp dụng cả cho 4-1, 4-2, 8-6, 12-3, 16-4.
- Người chậm (2 giây một chạm) với lật gương + sàn trơn: ô tệ nhất từ 0 lên 0,7 mốc 1 sao. Mốc 1 sao của "Sàn dầu mỡ" hạ thêm 15%.
- Bảy cặp luật khác (357 ô): 9 ô không có sao, 2,5%.
- Phòng bốn điện thoại tới màn kết quả với tên dài 12 chữ: cả bốn máy tạo được ảnh Khoe. Bảng kết quả 4 người trên iPhone SE được thu gọn vì hàng nút sát mép.

### Hai lượt chơi thử của người mới: tải lại trang giữa ván, lời nhắc, nút bấm
- **Lỗi nặng:** khách tải lại trang giữa ván thì đi được nhưng chạm vào đâu cũng không có tác dụng, vì số đếm lệnh về 0 mà máy chủ phòng vẫn nhớ số cũ. Đã sửa trong `sim.js`; `tools/laitest.js` thử lại đúng tình huống này (bản cũ 0/3, bản mới 3/3).
- Dải thông báo che bếp và nuốt cú chạm: giờ chạm xuyên qua được, câu chào người vào giữa ván ngắn hơn.
- Lời nhắc bưng món chỉ đúng bàn mà phiếu đang ghi XONG cho mình (200/200 lần trên 6 map). Khách vẫy tay ngay cạnh thì nhắc ghi món trước. Đồng đội đứng yên thì không bảo chờ họ nữa.
- Chạm thớt lần hai khi việc còn trong hàng chờ = cắt xong thì cầm lên; trước đây là huỷ việc mà không báo.
- Bot không giành món người chơi vừa làm khi người đó đang cầm đĩa đứng gần, và không đẩy người đang đứng yên.
- Thứ tự việc vẽ bằng chấm xúc xắc, khỏi lẫn với số bàn. Nút Khoe đứng cạnh hàng sao. Ca đêm khoá thì ghi rõ cách mở. Ba nút ca đứng yên một chỗ. Chơi một mình quá 20 giây, bỏ ván phải bấm hai lần.
- Dáng trượt trên băng: người nghiêng, tay dang, bụi tuyết.

## Vòng: đồ diện, hình món đỡ nhầm, câu nhắc đúng đời thật
- Đồ diện mở bằng sao (9 món, từ kính râm 5 sao tới vòng sao 160 sao). Chạm đầu bếp của mình ở màn hình chính để thay. Bạn cùng phòng đều thấy.
- Đồ uống còn dở (cà phê, xoài xay, nước dưa) luôn nằm trong bình có nắp; ly chỉ dành cho món đã xong. Vẽ lại gà sống, vỏ bánh, bánh tráng, cà phê bột, bún trong bún chả và bún riêu, nước dùng trong nồi.
- Đồ ngả màu dần khi nấu, sém dần khi sắp khét. Cắt tới đâu thành miếng tới đó. Lẩu còn thiếu đồ thì nằm trong tô thường.
- Câu nhắc: pha trà, trụng phở, luộc tôm, hầm xương, kho và áp chảo thịt bò, bào đá; gắp, vớt, xới, rót đúng món; lên đĩa nhưng vào tô, vào ly. "Chưa có gạo chín" thành "Chưa có cơm". Cà phê hạt đổ thẳng vào phin thành cà phê bột.
- Mưa, khuất nắng, mất điện: lời nhắc nói rõ món đang ngưng chín, không bảo "đang nướng" nữa.
- Nhắc lấy đồ đựng nào thì tay cầm đúng đồ đó (đo trên 108 map chơi một mình: khớp 660/660).
- Bong bóng gọi món của quầy ngay dưới bếp dạt sang bên, khỏi che vỉ. Phiếu ván cũ không còn bay ra ở ván mới.

## Vòng: thử thách phụ, tiếng riêng từng nguyên liệu, hình rõ hơn
- Mỗi map một thử thách phụ (không để ai bỏ về, chuỗi N bàn, không khét, không bị tông). Làm được thì đóng dấu son lên thẻ map; mỗi dấu tính như một sao để mở đồ diện. Người chơi máy chậm: 85%, 59%, 90%, 19%.
- Tiếng cắt khác nhau cho gà, thịt cá, rau hành, trái mọng nước, bột; tiếng bày món theo thứ vừa cho vào (nước ọc ạch, đá lanh canh, đồ chiên rộp). Khách có giọng ê a khi ngồi, gọi món, khen, bực. Đo 20 giây map đông: đỉnh 0,95, không vỡ tiếng.
- Thanh kiên nhẫn nằm trên bong bóng, không che mặt khách. Số bàn vẽ sau cùng ở góc bàn. Mũi tên băng chuyền không tràn. Đĩa dơ có vệt sốt. Thịt trên cơm tấm, bún chả, bò né đúng miếng vừa nấu. Thùng rác vẽ lại. Ghế nằm sau người đi ngang. Chữ MỜI VÀO đổi màu theo mái.
- Phiếu ván cũ, chữ bay lặp từ, chữ bị cắt ở mép: đã sửa.

## Vòng: bốn máy chơi chung 5 ván (1-4, 16-5, 3-1, 8-5n, Đổi gió 11-3)
- Bốn máy không lệch nhau. Chỗ yếu là khách mới vào: Ca đêm và Đổi gió không chỉ câu nào, lời chỉ ở máy khách không bao giờ tắt. Đã sửa, người dưới 6 sao được chỉ 3 món đầu ở mọi loại map.
- GỌI: chữ to hơn trên máy nhỏ, bàn hoặc thùng được nhắc nháy viền màu người gọi, map Truyền Miệng hiện lại phiếu 4 giây. Bạn khác làm đúng việc đó thì hô "CÓ TÔI!".
- Chia việc theo quãng đường đi bộ thật nên cả nhóm không còn chạy ra ghi món cho một khách. Hai người cùng bưng một món thì bàn nào về người gần bàn đó.
- Phòng chờ ghi ai là chủ, chủ đang chọn map; tủ đồ mở đúng nhân vật ở ghế; nút "Tôi sẵn sàng!" cho khách, chủ thấy 2/3. Kết quả có "Cặp ăn ý nhất".
- Chạm đầu bạn đứng sát bếp là đưa đồ. Câu chờ không còn mũi tên mời chạm. Khung chỉ dẫn né đường xe.

## Vòng "vô lý thì sửa" và phân biệt món (1/1)
- Một agent chỉ nhìn ảnh, không đọc mã, đoán tên món: các món chung một map giờ khác nhau ở đĩa, dáng hoặc màu (thịt heo là miếng ba chỉ có bì, bún có rổ tre, bánh mì trứng đĩa xanh, trung thu đĩa đỏ, lẩu nồi đỏ hai quai).
- Đồ dơ gọi đúng tên: tô dơ, ly dơ, đĩa dơ. Khách bỏ về giữa bữa cũng để lại đúng loại.
- Agent soi điểm vô lý nấu đủ 27 món bằng chạm thật, báo 13 điểm:
  - Bếp không nhận nấu ra món quán không bán (bò thái bỏ nồi ở quán phở từng thành bò kho kẹt trong nồi, dính 23 map). Giờ nói phải làm gì thay.
  - NÉM ngắm chỗ nào rơi đúng chỗ đó; ném vào đĩa trên quầy, vào thùng rác đều được.
  - Món tới sát bàn đúng lúc khách sắp về thì khách ráng thêm tối đa 1,5 giây; hết giờ lúc đang đặt món vẫn tính tiền.
  - Chạm đồ không hợp vào đĩa thì nói lý do, không tráo tay nữa (hết quầy trống mới tráo).
  - Dập lửa xong còn nồi khét phải cạo. Chạm bồn rửa khi cầm rau thịt thì có câu trả lời.
  - Lời: "nấu cơm", "grill the dough".
- Băng chuyền: chạm món đang trôi thì bếp ra đón đầu thay vì chạy theo sau. Bot dùng chung cách này: 6-2 hơn 30 đến 50%, nên nâng mốc sao 6-2.
- Thêm `tools/luattest.js`: 15 ca nhỏ cho các luật trên.

## Vòng map có cơ chế lạ và khung hình (1/1)
- Một agent chạm thật trên các map gió, nước, xe, phà, khỉ, cửa, mưa, cầu sập; báo 11 điểm, sửa cả 11:
  - Gió và dòng nước làm mất câu mách khi làm sai (có map im một phần ba số lần): giờ luôn nói lý do, và không còn đặt nhầm sang quầy bên cạnh.
  - Bếp tự tìm đường không đi dọc hay đứng thái thịt giữa làn xe nữa: 9-3 từ 36 lần bị tông còn 0, 3-5 từ 29 còn 7.
  - 14-5: nước ngập sâu từng nhốt người ở góc rửa bát; dời tấm ván trái.
  - Giật lại đồ từ khỉ giữa sông thì đồ rơi chỗ khô. Khỉ tới thì khung chỉ dẫn nhắc bấm GỌI.
  - Mưa dập đám cháy ngoài hiên. Cửa đóng chặn đồ ném. Cầu sập thì đồ trên cầu rơi theo.
  - Phà còn 3 giây nữa cập thì đứng chờ rồi đưa luôn. Ca đêm lật gương thì lời dặn cũng đổi bên trái, phải.
  - 25 ô quầy khuất sau bàn không ai với tới: đổi thành tường.
- Một agent hoạ sĩ xem 36 map: cá khứa, gạo trong nồi, sáu loại ly đang uống, biểu tượng thế giới, món trên thẻ map, tủ đồ, chữ nổi đè nhau, màn hình chính máy hẹp.
- Ly làm dở mang đúng dáng ly của món. Khung chỉ dẫn né cả sang hai bên. Bấm NÉM thì vẽ tầm ném và khoanh chỗ nhận được món.

## Vòng diễn hoạt nhân vật (1/1)
- Một agent hoạ sĩ sửa 8 chỗ: dáng vọt, ném, đón và bắt; đà khi đi và dừng; cả người nhún theo nhịp dao, miếng rửa, sạn; chồng đĩa cao không che mắt; vui, buồn rõ hơn; khách thêm mức sốt ruột, về vui thì vẫy tay, về giận thì vung tay; áo choàng và bím tóc nhìn nghiêng.
- Tắt "Rung màn hình" (hoặc máy đặt giảm chuyển động) thì đầu bếp không nảy.
- Vẽ chậm hơn trung bình 3,4%.
- Chạy thử hai máy mới lộ: gói tin gửi sai hướng món đang bay nên máy khách không thấy dáng đón. Đã sửa.
- Chữ nổi né bong bóng thoại; vọt xuống thì bụi toé hai bên chân, không phủ mặt.

## Vòng khách được mời, chỉ biết tiếng Anh (1/1)
- Một agent đóng hai người lạ mở link mời (iPhone dọc, Android nhỏ), chơi 3 ván; bưng đĩa đầu sau 28–47 giây; báo 12 điểm, sửa hết:
  - Mở link mời trên máy không có tiếng Việt thì vào thẳng tiếng Anh. Gõ tên thì thay tên cũ, Enter là vào phòng. Lỡ chạm ra ngoài không mất lời mời; đóng khung thì màn chính có nút "Tới phòng".
  - Đóng tab rồi mở lại link: nhận lại đúng ghế ngay (trước phải chờ 20 giây hoặc thành hai người).
  - Lời chỉ: câu vừa hiện giữ gần 1 giây trừ khi tay đổi đồ; hết cảnh nhặt lên rồi bảo đặt xuống; đã bưng đĩa đầu thì thôi nhắc cách đi.
  - Đổi chủ phòng: đợi cả phòng nối lại rồi mới báo, chỉ người thật sự lên thay mới thấy. Chủ dừng ván, tạm dừng: khách được báo rõ, lời chỉ và mũi tên tắt.
  - Vào giữa ván: tên món theo ngôn ngữ, đợi hình nhắc xoay máy tắt rồi mới hiện. Bảy giây đầu ghi BẠN dưới chân mình. Tên bot có bản tiếng Anh.
- Bài thử mới: tools/khachtest.js.

## Vòng map khó, thế giới 15–18 (1/1)
- Một agent chạy hàng nghìn ván mô phỏng (người làm đúng theo lời chỉ, nghỉ 1 giây giữa hai việc) và báo 10 điểm. Đã sửa 8:
  - "Sàn dầu mỡ" ghép "Lửa lớn" gần như không chơi nổi (6-5: 10/10 ván 0 sao). Sàn trơn thì đồ khét chậm hơn một nửa: còn 1/10.
  - Cầm đĩa chạm bếp hết củi hay mất điện: nói lý do ngay, trước đứng im tới 31 giây.
  - Map phà: lời chỉ thôi bắt nhấc lên đặt xuống mãi, và ưu tiên bến đang đậu.
  - 7-3 Nắng Quét: chỉ vào bếp có nắng đủ lâu, điểm người theo lời tăng khoảng 40%.
  - Món chín sắp khét mà còn khách gọi thì nhắc vớt trước: 17-5 từ 29 lần khét còn 2.
  - Hai nồi cùng món, một tắt một cháy: chỉ vào nồi đang cháy.
  - Mốc sao một người của ca đêm không thấp hơn 90% ca ngày (28 map).
  - Cầu sập dưới chân thì rơi và choáng một nhịp, như lúc nước dâng.
- Chưa sửa: lời chỉ vẫn bảo cầm đĩa đứng chờ lúc mưa hoặc khuất nắng; bốn người cùng theo lời ở 15-3, 18-4 đôi lúc cầm đĩa dở lên rồi lại để xuống.
- Kiểm đếm đồ: 130.000 lượt chạm của 2–4 người vào cùng một chỗ, không món nào mất hay nhân đôi.

## Vòng cảm giác chơi (1/1)
- Một agent đo tiếng và chụp chuỗi khung của từng sự kiện, sửa 10 chỗ:
  - Sắp khét: vòng đỏ cạn dần, bíp gấp dần. Nồi khét bỏ quên thì lửa nhú 5 giây trước khi bùng; lửa có tiếng kéo dài tới khi dập.
  - Chuỗi mâm: nhạc lên cao theo chuỗi, từ x3 chữ vàng và pháo giấy. Đạt thêm sao giữa ván thì sao nảy ngay trên bảng điểm. Bưng kịp phút chót có "Vừa kịp!".
  - Khách sắp bỏ về: viền đỏ đập quanh phiếu; tiếng ho, đập bàn nghe được trên loa điện thoại. Mười giây cuối đồng hồ nảy theo giây.
  - Việc lặp nhiều (lấy, đặt, cắt) lệch cao độ chút xíu; các sự kiện trước câm nay có tiếng.
- Mũi tên chỉ dẫn không đè lên biển sắp khét nữa. "GIỜ CAO ĐIỂM!" nhỏ lại, dời lên trên. Máy bảng: chữ "ĐỦ MÂM!" của bàn đầu nằm dưới phiếu.
- iPhone: nhấn giữ không hiện kính lúp hay bôi đen chữ.

## Vòng đầu bếp Việt khó tính (1/1)
- Một agent soi 27 món từ phiếu tới bếp, sửa 10 nhóm:
  - Bếp tắt giữa chừng thì món nửa chín không còn hiện lại như sống.
  - Bỏ hành khỏi hình bảy món không có hành trong công thức. Dưa leo giống hành thì thay bằng chén tương ớt, nước mắm.
  - Rau trong bánh mì thịt, bún chả, lẩu đúng là xà lách vừa cắt. Bánh trung thu nhân đậu xanh. Chè rắc đậu, xoài khứa ô vuông.
  - Một đùi gà sống ra một đùi gà rán. Cơm, xôi, bún, phở, bánh bao nở dần khi gần chín (từ khoảng 3/4 thời gian). Đá bào thành tuyết đá.
  - Tên: "Nước dưa hấu", "thái" thịt, "Bánh bao chay" (bánh không nhân), tiếng Anh sửa bốn món.
- Lời chỉ cho nhiều người: vừa bảo đặt đĩa dở xuống thì không bảo cầm lên lại ngay (39 lần còn 1 trên 4 map).

## Vòng người chơi lâu, các màn ngoài ván (1/1)
- Nút vàng chỉ đúng chỗ đang dở; màn chính và kết quả nói còn mấy sao mở thế giới nào; thua ba lần thì có nút Map tiếp.
- Điện thoại nhỏ cầm ngang: bảng kết quả và tạm dừng đủ nút. Nút Xong của Cài đặt luôn thấy.
- Nút lùi của điện thoại lùi từng bước thay vì thoát game. Esc và Tab đúng hộp trên cùng.
- Kỷ lục tách theo số người trong bếp (bản lưu cũ vẫn dùng được).
- Bài thử mới: `node tools/luongtest.js` (13 luồng màn ngoài ván).

## Vòng phối hợp trong ván (2 tới 4 người)
- Bạn đang đi tới ô nào thì ô đó có bốn góc mảnh màu của bạn ấy, ba chấm nối từ người. Lời chỉ dùng luôn thông tin này: bốn người mới làm theo lời bị chỉ trùng việc 6,2% còn 2,4% (`tools/coach4.js`).
- GỌI: phần đang nấu, đang cắt hay có bạn đang đi lấy thì không gọi nữa (trước đây 249/249 tình huống gọi ra một phần thừa). Cầm đĩa dở thì gọi đúng phần đĩa đó thiếu; thêm "món xong, bưng giùm" và "hết đĩa sạch". Việc được giao cho một bạn rảnh gần nhất, máy bạn đó hiện ai gọi và mũi tên; bot cũng nghe.
- Bạn khác làm mất việc mình đang đi tới thì báo ngay tên; cầm đồ sống tới thớt vừa có người thái thì không tráo mất đồ của bạn nữa.
- Máy mở mà 30 giây không đụng, trong khi có bạn khác đang chơi: bot nấu thay, chạm là lấy lại. Ba người chơi với một máy bỏ không trước đây mất 22% điểm.
- Món qua tay nhiều người thì ai góp tay cũng cùng mừng. Chạm vào bạn đang bận tay thì nói bạn ấy đang cầm gì.
- Bài thử mới: `node tools/chungtest.js`.

## Vòng khung cảnh và lời chỉ lúc bếp nghỉ (1/1)
- Hai cột bên còn một vật rõ, chuyển động nhẹ; quầy có mối ghép đếm được ô; viền tường và bờ nước liền; sàn thế giới 4, 8, 9 dịu hơn.
- Mưa, khuất nắng, mất điện: lời chỉ bảo đặt đĩa xuống làm việc khác thay vì đứng chờ. Câu chờ xét đúng loại bếp (bột đang hấp không phải vỏ bánh nướng).
