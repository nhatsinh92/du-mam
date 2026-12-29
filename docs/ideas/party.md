# BẾP ƠI, CHÁY RỒI! — concept party co-op
**Câu bán hàng:** Nồi nước dùng gia truyền 100 tuổi mọc chân bỏ trốn. Cả nhà bạn (1-4 người) vác quán ăn đuổi theo nó khắp Việt Nam, vừa nấu, vừa ném đồ ăn, vừa la làng.
**3 trụ cột:** (1) Phải nói với nhau mới nhanh. (2) Thất bại phải buồn cười, sửa được trong 10 giây. (3) Mỗi map có đúng 1 trò mới, hiểu sau 5 giây nhìn.
## 1. Vòng lặp
- **10 giây:** thấy nhu cầu → la lên → lấy / cắt / nấu → ném hoặc chuyền → có người chụp được (hoặc không, và cả nhà cười).
- **3 phút (1 ca):** khách tự vào ngồi → chạy ra ghi món → báo bếp → nấu → bưng ra → khách ăn, trả tiền, để lại tô bẩn → rửa. Nhịp: 0:00-0:40 thong thả; 0:40-2:20 sự kiện map lặp theo chu kỳ có báo trước 3 giây; 2:20-3:00 **GIỜ CAO ĐIỂM** (khách đông ×1,3, nhạc nhanh, tip ×2).
- **Sau ca:** sao + 4 "Giải Xàm", ai cũng có 1 giải: Vua Đốt Bếp, Tay Bơ (ném hụt nhiều nhất), Cái Loa Phường, Người Hùng Rửa Chén, Đi Bộ Vòng Quanh Trái Đất... Bấm 1 nút chơi lại hoặc qua map.
- **Chiến dịch:** 6 thế giới × 6 map = 36, thêm 6 map tiệc = 42. Đủ sao mở thế giới sau. Map 6 mỗi thế giới là màn **đuổi bắt Cái Nồi**. Sao cũng mở nón / tạp dề / tiếng la (chỉ trang trí).
## 2. Điều khiển (di chuyển + 2 nút + lướt)
- **CẦM/ĐẶT:** nhấn = lấy / đặt / ghép / đưa khách. **Giữ rồi thả = NÉM** xa 4 ô, bay qua quầy; ai tay không đứng ô rơi thì tự chụp.
- **LÀM:** cắt, rửa, ghi món, dập lửa. Không có gì để làm thì thành **LA LÀNG**: bong bóng tự sinh theo tình huống ("CẦN BÒ CHÍN!", "BÀN 3 SẮP ĐI!", "CHÁY!!"). Chơi online không mic vẫn phối hợp được.
- **LƯỚT:** nhanh 0,2 giây, hồi 1 giây; đâm vào đồng đội thì cả hai bật ra 1 ô, không rơi đồ (tránh phá nhau).
## 3. Luật gây cười có kiểm soát
- **Phiếu món phải mang về:** ghi món xong, món chỉ hiện 3 giây trên đầu người ghi. Thanh phiếu chung chỉ cập nhật khi người đó chạy ngang GIÁ PHIẾU. Hét lên nhanh hơn chạy → game tự ép mọi người nói chuyện. (1 người hoặc 3 map đầu: tự lên thanh.)
- **Món truyền tay:** mỗi món nhớ những ai đã góp bước; mỗi người khác nhau +10% tiền (tối đa +30%). Đứng một mình ôm hết là thiệt.
- **Phục vụ bay:** ném món KHÔ trúng khách đang chờ đúng món = tip ×2. Ném món NƯỚC = úp tô lên đầu khách, mất 25% kiên nhẫn, sàn trơn 6 giây.
- **Đồ cháy → CỤC THAN:** không phải rác hoàn toàn; khách Ông Kẹ (thế giới 5) gọi đúng món này. Để thêm 6 giây thì bén lửa, lan 1 ô mỗi 4 giây, dập bằng nút LÀM (giữ 1 giây).
- **Khách có tật (màu + phụ kiện riêng):** Bà Tám (la khi chờ, làm khách bên cạnh sốt ruột), Bé Tí (chạy khỏi ghế, phải bế về), Tóp-tóp-cơ (quay phim: phục vụ đẹp ×3, trễ thì trừ gấp đôi), Chú Karaoke (hát → bong bóng la làng bị thay bằng lời hát), Khách Đổi Ý (đổi món 1 lần, chỉ khi bếp chưa nấu).
## 4. Trạm bếp (mỗi trạm = 1 ô)
Thùng nguyên liệu · Thớt (cắt, 2 giây) · Bếp nồi (luộc 7s, cháy sau +8s) · Chảo (chiên 5s, cháy sau +6s) · Vỉ nướng (6s, cháy sau +6s) · Máy xay (3s, tự chạy, kêu to) · Quầy trống · Chồng tô/đĩa · Bồn rửa (2s) · Thùng rác · Giá phiếu · Bàn khách. Đứng nấu không cần giữ nút; cắt và rửa thì phải giữ.
## 5. Công thức (14 món; [N] = món nước, không ném được)
Dữ liệu chung: tô/đĩa nhận thành phần theo **tập hợp**, thứ tự ghép tự do → dễ code, dễ sửa sai. Số bước = số lần chế biến + số thành phần.

| Món | Chuỗi bước | Bước |
|---|---|---|
| Trà đá [N] | đá + trà → ly | 2 |
| Bánh mì trứng | trứng→chiên; ghép bánh mì | 3 |
| Bánh mì thịt | thịt→cắt→nướng; rau→cắt; ghép bánh mì | 6 |
| Gỏi cuốn | tôm→luộc; rau→cắt; ghép bánh tráng | 5 |
| Phở bò [N] | bánh phở→luộc; bò→cắt; hành→cắt; ghép tô | 6 |
| Cơm tấm sườn | gạo→nấu; sườn→nướng; ghép đĩa | 4 |
| Cơm tấm đặc biệt | cơm tấm sườn + trứng→chiên | 6 |
| Bún chả [N] | thịt→xay→nướng; bún→luộc; rau→cắt; ghép | 7 |
| Bánh xèo | bột + tôm→chảo (2 thứ chung chảo); rau→cắt | 5 |
| Cá kho | cá→cắt→nồi; cơm; ghép | 5 |
| Lẩu cả nhà [N] | nồi lẩu nhận 3 thứ đã cắt BẤT KỲ khác nhau → luộc; bưng cần **2 người** (hoặc 1 người đi chậm 50%) | 7 |
| Chè ba màu [N] | đậu→luộc; đá→xay; ghép ly | 4 |
| Sinh tố [N] | trái cây→cắt→xay; ly | 3 |
| Bánh trung thu | bột + đậu→xay→nướng | 4 |
## 6. Sáu thế giới (mỗi map 1 trò mới, map 5 trộn trò, map 6 đuổi Nồi)
1. **Hẻm Nhỏ** (Sài Gòn, dạy chơi): Khai Trương · Quầy Dài · Hai Nhà Đối Diện · Xe Máy Cắt Hẻm · Mưa Ngập · Nồi Chạy Trong Hẻm. Bánh mì, trà đá, phở.
2. **Chợ Nổi** (miền Tây): Hai Ghe · Ghe Trôi · Dây Chuyền Dừa · Nước Lên Nước Xuống · Ghe Bán Dạo · Nồi Lái Ca-nô. Gỏi cuốn, cá kho, sinh tố; mở luật tô bẩn.
3. **Tàu Bắc-Nam:** Toa Chật · Khúc Cua · Hầm Tối · Hai Toa Rời · Ga 30 Giây · Nồi Trên Nóc Tàu. Cơm tấm, bánh mì.
4. **Đà Lạt Mù Sương:** Sương Dày · Dốc Trượt · Gió Đêm · Vườn Tự Hái · Chợ Âm Phủ · Nồi Tắm Hồ. Bánh xèo, lẩu, chè.
5. **Rằm Tháng Bảy** (ma dễ thương): Đèn Lồng · Tay Ma Trộm Đồ · Đổi Hồn · Cửa Âm Dương · Tiệc Ông Kẹ · Nồi Nhập Hồn. Bún chả, Cục Than.
6. **Cung Trăng Chú Cuội:** Nhẹ Tênh · Cổng Dịch Chuyển · Thỏ Phụ Bếp · Bếp Xoay · Gốc Đa Bay · Bắt Được Nồi! Bánh trung thu + mọi món.
- **6 map tiệc:** 2v2 cách nhau dãy quầy (ném Cục Than sang phá), Một Tay (mọi người chỉ dùng 1 nút được chia), Chỉ Được Ném, Bếp Tí Hon, Khách Toàn Bà Tám, Marathon vô tận.
- **Màn đuổi Nồi:** Nồi là khách-boss chạy theo đường định sẵn, giơ bong bóng món; ném/đưa đúng 6-10 món thì nó no và ngã. Vẫn đếm giờ, vẫn có khách thường. Không cần hệ chiến đấu.
## 7. Cơ chế map (độ khó code)
| # | Cơ chế | Cách làm trên lưới ô | Code |
|---|---|---|---|
| 1 | Xe máy cắt ngang | hàng ô "đường", xe theo lịch, còi báo 3s; trúng = choáng 1s, đồ văng ô kế | Dễ |
| 2 | Bếp chia đôi | tường quầy; chỉ chuyền/ném qua | Dễ |
| 3 | Băng chuyền | ô có hướng, đẩy đồ và người | Dễ |
| 4 | Mất điện / hầm tối | chỉ thấy quanh người & bếp lửa (lớp phủ canvas) | Dễ |
| 5 | Sàn trơn / dốc | đổi ma sát theo ô | Dễ |
| 6 | Gió | ném lệch 1 ô theo hướng cờ bay | Dễ |
| 7 | Nước lên xuống | tập ô "thấp" bật/tắt thành không đi được, đồ trên đó trôi đi | TB |
| 8 | Cầu / toa tách ghép | nhóm ô cầu bật/tắt theo chu kỳ; sim vẫn trên lưới, chỉ hình vẽ trượt | TB |
| 9 | Tay ma trộm đồ | mỗi 15s nhắm 1 món trên quầy, báo 3s, la làng cạnh nó thì nó chạy | TB |
| 10 | Đổi hồn | mỗi 30s hai người đổi vị trí (không đổi điều khiển), báo 3s | Dễ |
| 11 | Cổng dịch chuyển | cặp ô; đồ ném vào cũng qua | TB |
| 12 | Vườn tự hái | rau mọc lại sau 8s thay cho thùng vô hạn | Dễ |
| 13 | Bếp xoay | cụm trạm 3×3 quay 90° mỗi 20s, người đứng trong bị đẩy ra | Khó |
| 14 | Ghe trôi tự do | nền chuyển động liên tục mang theo vật → **thay bằng #8**, đừng làm thật | Khó |
## 8. Điểm, sao, cân bằng (số khởi điểm, bot sẽ chỉnh)
- Tiền món = 10 + 5×số bước. Tip = tối đa 50% theo kiên nhẫn còn lại. Truyền tay +10%/người. Chuỗi phục vụ không ai bỏ đi: ×1,1 → tối đa ×1,5. Khách bỏ đi: −10 và đứt chuỗi; không bao giờ âm, không thua giữa chừng.
- Kiên nhẫn: chờ ghi món 25s; chờ món = 30s + 6s×số bước. Ghi món thì hồi đầy.
- Sao: cho 4 bot chơi 20 hạt giống mỗi map, lấy trung vị B → 1★ 40%B, 2★ 70%B, 3★ 100%B; người chơi thử chỉnh lại. Sao thứ 4 ẩn "Cả Nhà": 3★ và không khách nào bỏ đi.

| Người | Giãn cách khách | Kiên nhẫn | Mốc sao | Hỗ trợ |
|---|---|---|---|---|
| 1 | ×2,0 | +40% | ×0,45 | phiếu tự lên; mặc định kèm 1 bot (khi đó dùng dòng 2 người); lẩu bưng một mình không chậm |
| 2 | ×1,4 | +15% | ×0,70 | map chia đôi luôn có 1 lối vòng xa |
| 3 | ×1,15 | 0 | ×0,87 | — |
| 4 | ×1,0 | 0 | ×1,0 | — |
- Truyền tay chia theo số người: 1 người luôn được hưởng +30%, 2 người mỗi món đủ hai tay là +30%. Người rớt mạng → bot thế chỗ, vào lại được.
- Mọi map phải qua kiểm tra tự động: mỗi món làm được, đủ 1 người đi tới mọi trạm (hoặc ném qua được), bot đạt ít nhất 1★ ở cả 1-4 người.
## 9. Khác gì game cùng loại?
- **Phiếu món mang trên người** + **nút La Làng theo ngữ cảnh**: giao tiếp là luật chơi, không chỉ là hệ quả.
- **Món truyền tay** thưởng thẳng cho việc cùng làm; **Phục vụ bay** cho liều lĩnh có thưởng.
- Khách ngồi bàn có tính cách, là nguồn hài chính; phục vụ và bếp nặng ngang nhau. Món và cảnh Việt Nam, có truyện (đuổi Cái Nồi).
## 10. Rủi ro & cách chặn
- **Loạn quá không đọc nổi:** mỗi lúc tối đa 1 sự kiện map + 1 khách có tật; mọi sự kiện báo 3s bằng hình và tiếng; mỗi nguyên liệu khác nhau cả hình dáng lẫn màu.
- **Một nút hai nghĩa (nhấn/giữ):** ném chỉ khi giữ ≥0,25s, hiện ô ngắm; có tuỳ chọn tắt ném. Điện thoại: cùng 2 nút to.
- **Trễ mạng khi ném/chụp:** host quyết định, chụp rộng 1 ô, đồ rơi vẫn nhặt được 8s → hụt cũng không cay.
- **Mang phiếu gây phiền:** nếu thử chơi thấy bực, đổi thành tự lên thanh sau 8s (1 hằng số).
- **Quá nhiều nội dung:** cắt theo thứ tự: #13, map tiệc 2v2, khách Đổi Ý, lẩu 2 người. Lõi bắt buộc: §2, §3 (phiếu, truyền tay, ném), 8 cơ chế "Dễ", 30 map.
