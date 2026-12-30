# ĐỦ MÂM!

**Chơi ngay: https://nhatsinh92.github.io/du-mam/**
Game nấu ăn phối hợp cho 1-4 người, cùng thể loại với Ready, Set, Cook!. 18 thế giới, 108 map ban ngày, mỗi map thêm một ca đêm lật gương khó hơn (mở khi đạt 2 sao). Chế độ Đổi gió trộn map với hai luật lạ và có một thử thách chung mỗi ngày. Thiếu một món, cả bàn chưa ai đụng đũa.

**English:** the whole game is also in English. Open https://nhatsinh92.github.io/du-mam/?lang=en or tap **EN** on the home page. Up to 4 players, each on their own phone, no sign-in.

## Điều khiển: chạm hoặc click
- **Chạm** vào thùng, thớt, bếp, đĩa, bàn: bếp tự đi tới và làm đúng việc. Chạm liên tiếp để xếp hàng tối đa 4 việc. Chạm sàn để huỷ hàng và đi ngay.
- **Vuốt** để ném nguyên liệu đang cầm; không cầm nguyên liệu thì vuốt để lao. Chạm vào bạn chơi để đưa đồ.
- **Nhấn giữ** cho việc phụ (rửa tiếp, nhận bàn, đổ nồi). Nút **GỌI** để la làng. Chạm vào phiếu gọi món là đi tới bàn đó.
- Cầm điện thoại dọc thì bếp tự xoay ngang. Bàn phím (WASD, Space, E, Shift) và tay cầm vẫn dùng được.

## Chơi nhiều người: mỗi người một máy, tối đa 4
Bấm "Chơi với bạn", "Tạo phòng mới", rồi cho bạn quét QR, gửi link hoặc đọc mã 4 chữ. Ai rớt mạng thì bot cầm thay, vào lại thì lấy lại chỗ.

**Bạn bè không phải đăng nhập gì**, chỉ mở link hoặc quét QR. Người đặt game lên web làm một lần:

1. **Đặt lên web (nên dùng):** giải nén `dist/dumam-web.zip`, đưa thư mục lên một hosting tĩnh có HTTPS như GitHub Pages, Netlify hay itch.io. Các máy nối thẳng với nhau qua WebRTC; máy chủ PeerJS công cộng chỉ dùng để tìm nhau.
2. **Hosting chạy được Node:** đưa cả thư mục này lên, lệnh chạy là `npm start`. Mọi gói tin đi qua máy chủ nên không phụ thuộc mạng di động có cho nối thẳng hay không.
3. **Cùng wifi:** một máy có Node.js 18 trở lên chạy lệnh dưới, các máy khác quét QR trong game.

```bash
node server.js 8080
```

Bản artifact trên claude.ai chỉ hợp để chơi một mình với bot: phòng ở đó bắt mọi người đăng nhập Claude.

## Mã nguồn
`src/sim.js` luật chơi (chạy được cả trong Node) · `src/bot.js` bot · `src/data.js` món · `src/maps/` 108 map · `src/render.js`, `src/art.js` hình vẽ bằng canvas · `src/audio.js` nhạc và tiếng động tổng hợp · `src/net.js` mạng · `src/tap.js` điều khiển chạm · `src/main.js` giao diện · `src/lang.js` bản tiếng Anh.
Kiểm tra: `tools/langtest.js` câu nào chưa dịch · `tools/langshow.js 0` bật tiếng Anh chơi mọi map, bắt chữ Việt còn sót · `tools/lint.js` map chơi được không · `tools/fuzz.js 0/1` bấm loạn · `tools/nettest.js` mạng · `tools/tune.js --write` chỉnh mốc sao · `tools/taptest.js`, `tools/phones.js` chơi bằng chạm trên 4 máy giả lập · `tools/play.js` nhiều agent chơi chung.
