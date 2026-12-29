# LÊN MÓN! — đề xuất của Level Designer
**Câu bán hàng:** 48 quán ăn từ hẻm Sài Gòn tới Cung Trăng, mỗi quán là một *câu đố phối hợp* khác nhau, học 10 giây, cãi nhau cả buổi tối.
**Luật chọn map:** hai map mà lời giải tốt nhất giống nhau thì bỏ một. Không có map "đổi màu".
## 1. Vòng lặp (ván 3:00, ~5 phút/map kể cả chơi lại)
Khách tự vào ngồi → đến bàn bấm LÀM để **ghi order** → lấy nguyên liệu → sơ chế → nấu → ghép lên đĩa → **bưng đúng bàn** → khách ăn 5s, để lại tiền + đĩa bẩn (từ 1-5).
Hai thanh kiên nhẫn: chờ ghi order (25s), chờ món (60s; ghi order sớm thì +10s). Hết giờ khách bỏ đi, mất chuỗi tip. Nghịch lý hay nhất: *ghi order là việc rẻ nhưng cứ kéo người ra khỏi bếp*, nên khoảng cách bếp–sảnh là cần chỉnh độ khó chính.
Điều khiển: di chuyển + CẦM/ĐẶT + LÀM (cắt, rửa, ghi order, gạt công tắc) + lướt. Không có ném: việc chuyền đồ do *bố cục map* quyết định.
## 2. Trạm bếp và ký hiệu lưới 16x10
`#` tường · `.` sàn · `=` quầy · `C` thớt (giữ 2s) · `P` nồi (6s) · `N` chảo (5s) · `H` xửng hấp (10s, không cháy) · `X` máy xay (3s) · `L` tủ lạnh (8s) · `D` chồng đĩa · `U` bồn rửa (2s) · `T` thùng rác · `k` bàn · `E` cửa khách · `~` nước/hố · `B` phà · chữ thường khác = thùng nguyên liệu.
Nồi/chảo: chín xong 8s thì khét (kêu bíp từ giây 4). Khách đi xuyên người chơi, không bao giờ chặn đường. Hai map mẫu:
```
1-1 Quán Dưa Đầu Hẻm     2-2 Chuyến Phà (phà 3x2 trôi dọc r2↔r9)
################         ################
#u=C=C=#.......#         #t=C=C=~~~=N=N=#
#......=.......#         #......~~~.....#
#......=..k..k.#         #......~~~.....#
D..............#         D......BBB..k..#
D..............E         #......BBB.....E
#......=..k..k.#         #......~~~..k..#
#......=.......#         #......~~~.....#
#T=====#.......#         #m=T=U=~~~=====#
################         ################
```
## 3. Món (15). Món = tập hợp (nguyên liệu + trạng thái), ghép lên đĩa theo thứ tự nào cũng được
- **DH** Dưa đĩa: dưa→cắt · **SL** Salad: rau→cắt + cà chua→cắt
- **BM** Bánh mì thịt: bánh mì + thịt→cắt→chảo · **ST** Sinh tố: dưa→cắt→xay
- **CT** Cơm tấm: gạo→nồi + thịt→chảo + cà chua→cắt · **PB** Phở bò: bánh phở→nồi + thịt→cắt + hành→cắt
- **GC** Gỏi cuốn: bánh tráng + tôm→nồi + rau→cắt · **CG** Chả giò: bánh tráng + thịt→cắt→chảo + rau→cắt
- **BC** Bún chả: bánh phở→nồi + thịt→cắt→chảo + rau→cắt · **CH** Cá hấp hành: cá→cắt→xửng + hành→cắt
- **BB** Bánh bao: bột→nhào (thớt)→xửng · **TS** Trà sữa: trà→nồi + sữa + trân châu→nồi
- **FL** Bánh flan: trứng→xửng→tủ lạnh · **LA** Lẩu (cả bàn): tôm + rau→cắt + cà chua→cắt, *cùng một nồi* 12s
- **BCh** Bánh chưng: gạo + thịt→cắt, cùng một xửng 40s, ra 4 phần (món duy nhất phải tính trước cả phút)
## 4. Cơ chế map (số = độ khó code 1–5; tất cả khai báo bằng dữ liệu trong file map)
- **A** đường vòng/quầy chuyền (1) · **B** cổng một chiều (1) · **C** nút đè/cần gạt mở cổng (2)
- **D** phà, sàn di động (3) · **E** gió/dòng nước đẩy (1) · **F** xe hoặc vật chạy theo tuyến, va = choáng 1s, vẫn giữ món (2)
- **G** đổi pha: danh sách lưới theo thời gian, nhấp nháy báo trước 3s (2) · **H** tối, sáng quanh nguồn (2, chỉ vẽ)
- **I** sàn trơn (2) · **J** ô nứt, sập, mọc lại (2) · **K** băng chuyền chở người + đồ (3)
- **L** ống/cổng dịch chuyển (2) · **M** trạm/thùng đẩy được (3) · **N** NPC trộm đồ trên quầy (3)
- **O** cháy lan + bình chữa (3) · **P** hạn mức điện (1) · **Q** khách đặc biệt: bàn nhóm, mang về, theo đợt, bàn di động (2)
Rơi xuống nước/hố: hồi sinh sau 2s ở bờ gần nhất, mất món đang cầm, giữ đĩa. Thứ tự làm: A B E P → C G H I J Q F → L K D M N O.
## 5. 48 map (8 thế giới x 6)
Nhịp mỗi thế giới: x-1 dạy an toàn → x-2 dùng thật → x-3 lật ngược → x-4 trộn → x-5 đảo vai → x-6 bài thi. Ghi chú: c = cột, r = hàng, [món | cơ chế].
**TG1 Hẻm Sáng — dạy: ghi order, song song hoá, chuyền tay, rửa đĩa**
1-1 Quán Dưa Đầu Hẻm: bếp trái, sảnh phải, cửa 2 ô, 4 bàn [DH|A] — Hiểu trọn vòng lặp trong 30 giây không cần chữ?
1-2 Hai Cái Chảo: thớt góc trên trái, 2 chảo góc dưới trái cách 7 ô [BM|A] — Làm gì trong lúc chờ chín?
1-3 Quán Quanh Cột: đảo trạm 6x4 ở giữa, 4 bàn 4 góc, lối 2 ô [DH,SL|A] — Cả đội chạy cùng chiều hay ngược chiều?
1-4 Hẻm Một Người: bếp và sảnh nối bằng hẻm rộng 1 dài 6, vách có 3 ô quầy thủng [BM,SL|A] — Chui qua hay đặt lên quầy cho bạn lấy?
1-5 Hết Đĩa Rồi!: chỉ 3 đĩa, bồn rửa tận cuối sảnh c15 [SL,PB|A] — Ai rửa, và rửa lúc nào?
1-6 Đám Giỗ: sảnh giữa c5–12, hai bếp nhỏ hai đầu, 2 bàn nhóm 4 khách [SL,CT|A,Q] — Gom ra đủ bàn (tip x2) hay ra lẻ cho an toàn?
**TG2 Chợ Nổi — dạy: map chia cắt, đồ đi mà người không đi**
2-1 Sông Chia Đôi: nước c8–9, cầu ở r2 và r9, 2 ô quầy vắt qua sông ở r5–6 [SL,PB|A] — Đứng chuyền tại chỗ hay tự đi vòng cầu?
2-2 Chuyến Phà: sông 3 cột, một phà trôi dọc; thớt bên trái, chảo bên phải [BM|D] — Đuổi theo phà hay gom hàng đợi phà tới?
2-3 Thuận Dòng: kênh nước lội rộng 2 chảy vòng quanh đảo bếp, bàn ở bờ ngoài [GC|E] — Đường xa xuôi dòng hay đường gần ngược dòng?
2-4 Ghe Hàng: bến ở c1, ba ghe nguyên liệu thay nhau cập 20s mỗi ghe [GC,SL|G] — Trữ gì, trữ bao nhiêu trước khi ghe đi?
2-5 Bốn Chiếc Xuồng: 4 đảo 6x3 ở 4 góc, mỗi đảo một loại trạm, ván một chiều nối vòng, quầy chữ thập giữa [PB,CG|A,B] — Mỗi người giữ một đảo hay luân phiên?
2-6 Nước Lên: giây 60 ngập r8–9, giây 120 ngập r6–9; bếp nhanh nằm chỗ thấp [BC,GC|G] — Bỏ bếp tốt để di tản lúc nào?
**TG3 Phố Đêm — dạy: canh nhịp, hy sinh vai trò, nguồn lực chung**
3-1 Qua Đường: bếp r2–4, đường xe 2 làn r5–6, sảnh r7–9 [BM,ST|F] — Chờ xe ngớt hay lách với món trên tay?
3-2 Giữ Cửa Giùm!: 3 phòng ngang, nút mở cổng phòng này nằm ở phòng kia [CT|C] — Ai chịu đứng yên, và đứng mấy giây là đủ?
3-3 Cúp Cầu Dao: 3 nồi + 3 chảo nhưng chỉ đủ điện cho 2, cần gạt ở c8 [CT,BC|P,C] — Món nào được dùng điện trước?
3-4 Đèn Lồng: tối hẳn, một đèn lồng mang được, bếp chữ U nhiều ngách [PB,CG|H] — Ai cầm đèn, ai cầm món?
3-5 Quán Hai Mặt Phố: bếp dải giữa r5–6, đường xe hai bên, sảnh trên và sảnh dưới [ST,CG|F] — Chia hai đội hay cả đội dồn một phía?
3-6 Ngã Tư Không Ngủ: 2 đường cắt nhau, 4 góc là kho/thớt/bếp/sảnh, đèn đổi 12s [BC,CT|F,G] — Ghép việc vào đúng nhịp đèn thế nào?
**TG4 Đỉnh Mây — dạy: quán tính, đường đi có giá**
4-1 Hồ Đóng Băng: băng 8x6 ở giữa, đường đất vòng ngoài [BB|I] — Trượt thẳng qua hay đi vòng cho chắc?
4-2 Bi-a Băng: cả sảnh là băng, 6 bàn đặt so le làm vật cản [BB,TS|I] — Dùng bàn nào để dừng đúng chỗ?
4-3 Gió Đèo: 3 hành lang ngang r2–3, r5–6, r8–9; gió đổi chiều mỗi 15s [CH|E,G] — Ngay lúc này hành lang nào nhanh nhất?
4-4 Cầu Tre Mỏng: 3 cầu rộng 1 qua vực c7–10, qua 3 lượt thì sập, 20s mọc lại [CH,SL|J] — Mỗi lượt qua cầu mang gì cho đáng?
4-5 Kho Lạnh: 4 tủ lạnh trái, 1 xửng phải, khách vào thành 3 đợt đông [FL,TS|Q] — Làm sẵn bao nhiêu trước khi khách tới?
4-6 Ruộng Bậc Thang: 4 bậc, mỗi bậc 2 hàng, nhảy xuống đâu cũng được, leo lên chỉ ở c1–2 [CH,CT|B,I] — Xếp dây chuyền sao cho hàng luôn đi xuống?
**TG5 Tàu Bắc Nam — dạy: không gian hẹp, bếp thay đổi, giao theo giờ**
5-1 Toa Ăn: chỉ có r4–7 dài 16 ô, trạm hai vách, bàn cuối toa [PB,SL|A] — Bốn người trong ống hẹp: ai đứng trước ai?
5-2 Hầm Đèo: 2 toa lệch cửa, cứ 25s vào hầm tối đen 8s [CG,BM|H,G] — Bạn nhớ được gì khi đèn tắt?
5-3 Đổi Toa: khúc c6–11 thay nhau là toa nấu và toa kho mỗi 30s [CT,GC|G] — Cứu món nào ra trước khi toa bị kéo đi?
5-4 Ga Xép: 4 ô cửa sổ mang về trên r1, tàu dừng ga 20s, order hiện trước 25s [BM,ST|Q] — Nấu đón đầu hay chờ chắc ăn?
5-5 Xe Đẩy Suất Ăn: 8 bàn dọc lối đi c5–15, một xe đẩy chở 4 đĩa [CT,TS|M] — Một chuyến đầy hay nhiều chuyến tươi?
5-6 Khúc Cua: tàu nghiêng 10s một bên, người và 2 thớt có bánh xe trôi theo [BC,CG|E,M] — Đón cái thớt ở bên nào?
**TG6 Xưởng Bánh — dạy: tự động hoá, điều phối luồng**
6-1 Băng Đầu Tiên: một băng thẳng c4–13 từ bếp ra sảnh, lối bộ vòng qua r9 [BB,DH|K] — Món nào thả băng, món nào bưng tay?
6-2 Vòng Xoay: băng khép kín 12x6, nguyên liệu trôi ngẫu nhiên, không có thùng [SL,GC|K] — Chụp cái đang trôi hay đợi cái đang cần?
6-3 Ống Hút: 3 phòng nối bằng lối hẹp dài, 3 ống chỉ đồ đi lọt [BB,CH|L] — Ai ở đầu nhận, và làm sao để đừng nghẽn ống?
6-4 Bẻ Ghi: một băng nguồn, 2 cần gạt rẽ về 3 bếp nhỏ [CG,PB|K,C] — Có cần hẳn một người chỉ điều phối?
6-5 Lò Quá Nhiệt: 6 chảo sát nhau nấu nhanh gấp đôi nhưng cháy lan, 1 bình chữa [BC,BM|O] — Dám bật mấy lò cùng lúc?
6-6 Ca Đêm: 2 băng ngược chiều r4 và r7, đĩa sạch đầu trái, bồn rửa đầu phải, 4 đĩa [CT,BB|K] — Đĩa bẩn về nhà bằng đường nào?
**TG7 Cung Trăng — dạy: không gian phi tuyến, luật bất ngờ**
7-1 Giếng Trăng: 4 phòng góc kín, 4 cổng cho người, đổi cặp mỗi 20s [TS,FL|L,G] — Bước vào cổng này lúc này thì ra đâu?
7-2 Thỏ Trộm Bánh: 2 hang thỏ ở c1 và c16, thỏ lấy đồ để trên quầy quá 5s [BB,GC|N] — Chỗ nào để đồ mới an toàn?
7-3 Nắng Quét: vệt nắng rộng 6 cột chạy ngang map, trạm chỉ chạy trong nắng [CH,ST|P,G] — Dời cả bếp theo nắng hay chờ nắng về?
7-4 Quán Soi Gương: hai nửa đối xứng qua vách quầy c8–9, mỗi nửa thiếu đúng thứ nửa kia có [BC,TS|A] — Trao đổi gì trước để không bên nào ngồi chơi?
7-5 Rễ Cây Đa: mê cung lưới 3x3 phòng, rễ bịt/mở lối theo 3 pha 60s [CG,FL|G] — Đường quen vừa mất, đường mới ở đâu?
7-6 Quỹ Đạo: bếp đảo giữa, 6 bàn khách trôi vòng ngoài 1 ô mỗi 2s [CH,BB|Q] — Đón khách ở đâu, thay vì đuổi theo khách?
**TG8 Đêm Giao Thừa — tổng ôn, mỗi map một luật "ác"**
8-1 Chợ Hoa: phòng mở 14x8, 14 chậu hoa đẩy được bịt hết lối thẳng [BM,PB|M] — Tự vẽ đường: bạn muốn map hình gì?
8-2 Nồi Bánh Chưng: 3 xửng giữa sân, khách tới đúng 3 đợt giây 60/110/160 [BCh,SL|Q] — Đặt mẻ lúc nào để chín đúng giờ?
8-3 Múa Lân: con lân dài 5 ô đi vòng số 8 xuyên bếp và sảnh [CT,CG|F] — Vượt trước đầu lân hay theo sau đuôi?
8-4 Một Nồi Cả Xóm: đúng 1 nồi ở tâm map, 4 góc là 4 kho [LA,SL|A,Q] — Ai được dùng nồi, theo thứ tự nào?
8-5 Truyền Miệng: vách ngăn chỉ có quầy chuyền và 2 cửa một chiều, phiếu order biến mất sau 4s [PB,BC,BM|B] — Đội có chịu *nói* với nhau không?
8-6 Pháo Hoa Nửa Đêm: 4 pha 45s, phố xe → sông phà → hồ băng → băng chuyền, 6 trạm lõi đứng yên [mọi món|F,D,I,K,G] — Giữ nhịp được khi luật đổi 4 lần?
## 6. Tính sao
Tiền món = 10 + 5 x số bước; tip 0–50% theo kiên nhẫn còn lại; giao đúng liên tiếp x1.1 đến x1.5. Khách bỏ đi −10, món sai không nhận (không phạt). Mốc 1/2/3 sao = 35/65/90% **par**, par riêng cho từng cặp (map, số người), lấy từ bot rồi chỉnh theo playtest. Qua thế giới mới cần 8/18 sao của thế giới trước, nên kẹt một map không bị chặn.
## 7. Cân bằng 1–4 người
Giữ nguyên bố cục, chỉ đổi lượng khách: 1.0 / 1.7 / 2.3 / 2.8 lần (không tuyến tính vì 4 người giẫm chân nhau); kiên nhẫn 1 người +30%. Số trạm mỗi loại ≤ 3 để vẫn phải nhường nhau.
Luật 1 người: mọi map phải tự đi hết được; nút đè tự giữ 8s, phiếu order 8-5 giữ 10s, bàn nhóm 4 khách còn 2. Bot dùng đúng bộ luật này nên cũng là máy kiểm tra "map giải được".
**Bộ soát map tự động (Node):** đúng 16x10; đủ nguyên liệu + trạm cho mọi món; mọi trạm và bàn tới được ở mỗi pha hoặc trong tối đa 20s; bot 1 người đạt ≥ 1 sao; bot 4 người hơn bot 1 người ≥ 1.6 lần tiền.
## 8. Rủi ro
- 17 cơ chế là nhiều → mỗi cái ≤ 1 module, mỗi map ≤ 2 cơ chế (trừ 8-6). Hụt giờ thì cắt M, N, O trước (mất 5 map, còn 43).
- Băng chuyền, phà, trơn dễ giật khi chơi mạng → sim tất định bước cố định, chỉ di chuyển cục bộ được đoán trước, đồ vật theo host.
- Lưới 16x10 chật với 4 người → người đẩy nhẹ nhau, không chặn cứng; lối chính rộng 2 ô, lối 1 ô chỉ khi đó là câu hỏi của map.
- Map tối và order biến mất gây khó cho điện thoại/người mù màu → luôn có hình dạng + viền, tuỳ chọn "sáng hơn".
- Các con số ở trên là ước lượng ban đầu, chưa chơi thử → phải chỉnh bằng bot rồi người/agent chơi thật.
