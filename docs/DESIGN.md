# ĐỦ MÂM! — quyết định cuối sau 2 vòng thảo luận
Bầu khung: prod 3 phiếu (party, level, viet), level 1 phiếu (prod). Tên: Đủ Mâm 2 / Lên Món 2 → chọn ĐỦ MÂM! (đúng luật lõi).
- Khung (prod): luật "đủ mâm" (trả tiền từng món, boa khi đủ cả bàn), hàm resolve chung, món/map là dữ liệu, bot chỉnh sao.
- Map (level): 10 thế giới x 6, mỗi map một câu hỏi phối hợp. Lưới 16x10.
- Hình/âm (viet): tranh in áp phích, viền nâu, nhân vật 2.2 đầu, nhạc ngũ cung.
- Cười (party): la làng/rao theo tình huống, ném đồ, món truyền tay +10%/người, Giải Xàm cuối ca, giờ cao điểm.
- Bỏ (đồng thuận): mang phiếu về giá phiếu, dời bàn ghế, bếp xoay/sàn nâng/ghe trôi liên tục, đổi hồn, trộm đồ.
- Phà, nước lên, đổi toa, ghe cập bến = cùng 1 cơ chế "đổi pha" lưới theo giờ, báo trước 3s.

## Bổ sung 29/12
- Điều khiển đổi hẳn sang chạm/click (`src/tap.js`): chạm = tới làm việc hợp lý nhất ở chỗ đó, xếp hàng 4 việc, vuốt = ném/lao, giữ = việc phụ. Chỉ sinh ra tổ hợp phím cũ nên luật và mạng giữ nguyên.
- Mỗi người một máy: bỏ chơi chung bàn phím. Phòng 4 chữ, link, QR.
- Thế giới 11 (rừng): kẻ trộm món để quên. Vòng thảo luận đầu từng loại "trộm đồ" giữa người chơi; ở đây kẻ trộm là máy, nên là việc chung của cả đội.
- Thế giới 12 (vũ trụ): ném xa gấp đôi, cửa mở theo nhịp, robot, sao băng.

## Yêu cầu của chủ dự án (29/12)
Bạn bè được mời KHÔNG phải đăng nhập bất cứ thứ gì: bấm link hoặc quét QR là vào phòng. Mọi lựa chọn về mạng, nơi đặt game, câu chữ mời bạn đều phải theo điều này.
