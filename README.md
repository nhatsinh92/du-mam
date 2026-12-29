# ĐỦ MÂM!
Game nấu ăn phối hợp cho 1-4 người, cùng thể loại với Ready, Set, Cook!. 10 thế giới, 60 map ban ngày, mỗi map thêm một ca đêm lật gương khó hơn (mở khi đạt 2 sao). Chế độ Đổi gió trộn map với hai luật lạ và có một thử thách chung mỗi ngày. Thiếu một món, cả bàn chưa ai đụng đũa.

## Chơi
- **Trên claude.ai:** mở trang artifact. Chơi một mình với bot, hoặc 2 người chung bàn phím, chạy ngay. Chơi online cần mọi người đăng nhập Claude và được chủ trang mời.
- **Tự mở máy chủ (ai có link cũng chơi được, không cần tài khoản):** cần Node.js 18 trở lên, không phải cài gói nào.

```bash
node server.js 8080
```

  Mở `http://localhost:8080`. Máy khác cùng wifi mở địa chỉ mà máy chủ in ra. Muốn chơi qua internet thì đặt thư mục này lên một máy chủ chạy Node (Render, Railway, VPS...).
- **Hosting tĩnh (GitHub Pages, Netlify...):** tải `index.html` và `src/` lên. Online khi đó đi thẳng giữa các máy qua WebRTC.

Phòng tối đa 4 người. Bấm "Chơi online", "Tạo phòng mới", gửi mã 4 chữ cho bạn bè. Ai rớt mạng thì bot cầm thay, vào lại thì lấy lại chỗ. Chủ phòng thoát thì người khác lên thay, ván chơi tiếp.

## Phím
| | Đi | Cầm, đặt, ghi món, bưng | Cắt, rửa, dập lửa, ném, la làng | Lao |
|---|---|---|---|---|
| Người 1 | W A S D | Space | E | Shift |
| Người 2 | mũi tên | Enter | / | Shift phải |
| Tay cầm | cần trái | A | X | B |

Điện thoại: kéo tay trái để đi, ba nút bên phải.

## Mã nguồn
`src/sim.js` luật chơi (chạy được cả trong Node) · `src/bot.js` bot · `src/data.js` món · `src/maps/` 60 map · `src/render.js`, `src/art.js` hình vẽ bằng canvas · `src/audio.js` nhạc và tiếng động tổng hợp · `src/net.js` mạng · `src/main.js` giao diện.
Kiểm tra: `tools/lint.js` map chơi được không · `tools/fuzz.js 0/1` bấm loạn · `tools/nettest.js` mạng · `tools/tune.js --write` chỉnh mốc sao · `tools/play.js` nhiều agent chơi chung.
