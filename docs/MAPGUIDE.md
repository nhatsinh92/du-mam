# Cách làm map ĐỦ MÂM!
Mỗi thế giới là 1 file `src/maps/wN.js` (xem w1.js làm mẫu khung file). Map = dữ liệu:
```js
{ id:'2-1', name:'Sông Chia Đôi', q:'Câu gợi ý 1 dòng hiện trước ván (≤70 ký tự, nói với người chơi)',
  menu:['goi','phobo'], time:180, party:2, dirty:false, diff:.6, rows:[10 chuỗi 16 ký tự], over:[...], mech:[...] }
```
- `party` số khách tối đa/bàn (1-4). `dirty:true` = có đĩa bẩn phải rửa (cần bồn U), `plates:n` giới hạn số đĩa. `diff` .45 (dễ) → .85 (khó): hệ số nhịp khách so với mức bão hoà của bot.
- `pat` hệ số kiên nhẫn (mặc định 1). `burn` giây trước khi cháy (mặc định 9). `fast` hệ số nấu nhanh. `noThrow:true` cấm ném. `forget:5` phiếu chỉ hiện 5s. `guests:{vip:.2,slow:.15,group:.2}` khách đặc biệt. `waves:[{t:5,n:3},...]` khách theo đợt (thay cho nhịp thường; HUD tự đếm ngược và báo món chủ đạo của đợt kế; thêm `waveName:'TÀU TỚI GA!'`, `waveTag:'Tàu tới'`), giữa hai đợt nên có lúc nghỉ thật.
## Ký tự `rows`
`#` tường/vật trang trí cao (chặn ném) · `.` sàn · `@` sàn + điểm xuất phát (cần ≥4) · `=` quầy (để được mọi thứ, chuyền tay qua được) · `C` thớt · `P` nồi · `N` chảo · `G` vỉ nướng · `H` xửng · `X` máy xay · `D` chồng đĩa · `U` bồn rửa · `T` thùng rác · `E` cửa khách (đặt ở mép map) · `k` bàn khách (1 ô = 2 ghế, `kk` liền ngang = 4 ghế) · `~` nước/vực (không đi được, ném qua được) · `Y` cần gạt.
Thùng nguyên liệu: a bánh mì, b bò, c cà chua, d dưa hấu, e trứng, f cá, g gạo, h hành, i bánh tráng, j trà, l rau, m heo, n bánh phở, o bột, p gà, q cà phê, r đá, s sữa, t tôm, u bún, v đậu xanh, w xương, x xoài, y trân châu, z khoai.
Tương tác được với ô kề 4 hướng. Góc phòng không với tới được: đừng đặt trạm ở góc.
## Lớp `over` (10 chuỗi, dấu cách = không có gì)
`> < ^ v` băng chuyền/dòng chảy (trên sàn: đẩy người; trên `=`: chở đồ sang ô kế) · `*` băng trơn · `,` bùn chậm · `!` mặt đường (chỉ để vẽ) · `s` ngoài trời (dính mưa) · `{ } A V` lối một chiều: chỉ đi trái/phải/lên/xuống · `1`..`9` cặp số: trên sàn = cổng dịch chuyển người, trên `=` = ống chuyển đồ. `over2` = lớp thay thế khi cần gạt Y bật (đảo băng chuyền...).
## `mech`
- `{type:'phase', warn:3, seq:[{t:25},{t:25,rows:[10 chuỗi],over:[...]}]}` đổi bố cục theo giờ, lặp vòng (seq[0] không có rows = dùng rows gốc). Bàn `k` phải giữ nguyên vị trí. Đồ trên trạm biến mất được cất và trả lại khi trạm hiện lại.
- `{type:'car', path:[[x,y],[x,y],...], period:9, offset:4, speed:6, len:1.2, w:.9, kind:'bike|car|train|boat|lion|cart|cyclo|ball|fish|crab'}` (fish = đàn cá dài theo len, ball = bóng xiếc w 1.1-1.5) tông thì choáng 0.9s, không rơi đồ. path được bắt đầu ngoài map (-2 hoặc 17); đường đi nên là sàn, ở mép map để `.` cho xe chui ra (người không ra khỏi map được).
- `{type:'gate', cells:[[x,y]], plates:[[x,y]], hold:2.5}` cửa mở khi có người đứng nút (ô của cells phải là '.'); hoặc `{type:'gate', cells, sw:1}` mở khi cần gạt ở trạng thái 1 (sw:0 = mở khi trạng thái 0).
- `{type:'jump', pads:[[x,y,tx,ty],...]}` bạt nhún: giẫm lên (x,y) là bay 0,6s tới (tx,ty), qua sông/tường/quầy, cầm đồ theo; lúc bay không bị tông, không bấm được gì. Bạt và điểm rơi phải là '.', điểm rơi không được là bạt khác. Một chiều; muốn quay lại cần bạt khác hoặc đường bộ. Đừng đặt bạt ở lối đi bắt buộc hay ô đứng của trạm.
- `{type:'power', groups:[[[x,y],..],[[x,y],..]]}` + `Y`: chỉ 1 nhóm bếp có điện. · `{type:'sun', from:3, to:12, width:6, period:15}` trạm nấu chỉ chạy trong vệt nắng.
- `{type:'wind', period:12, force:1.5, dirs:[[1,0],[0,0],[-1,0]]}` (thêm `cells` để giới hạn vùng gió) (hoặc mỗi dir là danh sách [[y0,dx,dy,y1],...] theo dải hàng). · `{type:'rain', period:45, dur:15}` + ô over `s`: bàn ngoài trời mất kiên nhẫn x2, vỉ G ngoài trời tắt.
- `{type:'dark', r:2.6, lamps:[[x,y,r],...], period:25, dur:8}` tối (bỏ period = tối suốt). · `{type:'crumble', cells:[[x,y]..], uses:3, regrow:18}` cầu sập sau n lượt (cells phải là '.', giữ ≥1 lối khác hoặc nhiều cầu).
- `{type:'feed', cell:[x,y], items:['herb','tomato'], period:2.5}` nhả nguyên liệu lên quầy/băng chuyền tại ô đó (tên trong src/data.js CRATES). · `{type:'shift', period:20}` đổi cặp 4 cổng dịch chuyển. · `{type:'fire'}` lửa lan sang bếp kề.
- Trường map `hot: 30`: giờ vàng, cứ 30 giây đổi một món được chuộng, bưng đúng món đó ăn gấp đôi. `slow: .3` là hệ số tốc độ trên ô `,`. Hợp nhất với thực đơn 3 món. · Đèn trôi: phần tử của `lamps` viết `[x, y, r, dx, chu_kỳ]` thì đèn trôi ngang ±dx ô. · Theme `hoian`: ô `,` vẽ thành nước ngập, băng chuyền trên quầy vẽ thành thuyền.
- Đơn giao: map có `ship: 34` (giây giữa hai đơn) và bàn `k` một ô mang ký hiệu `$` ở lớp over thành quầy giao. Đơn tự vào phiếu (khỏi ghi), 2 đến 3 món, giao đủ gói thưởng 40%, không để lại đĩa dơ. · `glow: 1` với `dark` có đèn trôi: đèn soi trúng bàn thì khách không sốt ruột, bưng lúc đó ăn thêm 60%. · `countdown: 1`: đếm ngược và pháo hoa cuối ván. · Theme `saigon`.
- Bưng cùng lúc: map có `sync: 12` thì bàn từ 2 khách trở lên bắt đầu đếm 12 giây từ đĩa đầu; đủ món trước khi hết giờ được thêm 60% tiền món. Hợp với `guests: {group: .6}` (cả bàn gọi một món). Bot biết gom món rồi mới bưng (bàn 2 đến 3 khách). · Theme `truong`.
- Phà: map có `pha: { run: 20, stop: 15 }` thì phà chạy 20 giây, đậu 15 giây, bến trái rồi bến phải luân phiên. Bàn `k` một ô mang `$` thành cửa sổ mạn: cột trái là bến trái, cột phải là bến phải, chỉ nhận món lúc phà đậu đúng bên. Khách báo món khi phà vừa rời bến kia, đủ gói thưởng 40%, lỡ chuyến thì mất đơn, không trừ điểm. Mỗi mạn nên có hai cửa sổ, một chỗ đặt món gần đó. Đo số đơn lỡ bằng sự kiện `lo`.
- Bếp củi: map có `cui: 13` (giây một khúc cháy) và `cui0` (giây củi sẵn mỗi bếp) thì P, N, G, H chỉ nấu khi còn củi. Củi chỉ hao khi bếp đang có đồ, chứa tối đa 2 khúc. Cần ô `W` (đống củi) hoặc băng chuyền thả `wood`. Hết củi thì món dừng, không cháy khét. Bot tự châm.
- Thuyền: map có `boat: 12` thì đĩa đi hết băng chuyền được thêm 12 một lần.
## Món (id trong menu)
dua goi bmtrung bmthit bokho bone_ comtam comga phobo phodb buncha bunrieu goicuon lau cahap cakhoai khoai banhbao xoiga xoidau trungthu sinhtodua sinhtoxoai trada trasua caphe cheda — công thức trong src/data.js.
## Luật thiết kế
1. Mỗi map trả lời MỘT câu hỏi phối hợp; khác hẳn map khác. Tối đa 2 cơ chế (map cuối được nhiều hơn).
2. Một người chơi cũng phải tự đi hết được (có thể chậm). Linter kiểm tra.
3. Lối đi chính rộng 2 ô; lối 1 ô chỉ khi đó là chủ đích. Có 4-8 bàn. Bếp phải có vài ô `=` trống để đặt tạm.
4. Dùng hết không gian, bố cục đẹp, cân, đọc được ngay: cụm trạm hợp lý, không rải bừa. `#` cũng là chỗ trang trí tường/cây, đừng để khối # thừa quá lớn.
5. Số trạm mỗi loại thường 2-3 cho 4 người. Món có nước dùng (phobo, phodb, bunrieu, lau) cần ≥2 nồi, tốt nhất 3.
## Kiểm tra
- `node tools/lint.js 2` (cả thế giới) hoặc `2-1`. Phải hết LỖI; các "nhắc" nên xử lý.
- `node tools/tune.js 2-1 2-2` in báo cáo bot 1-4 người. Mục tiêu: bot giỏi không bỏ quá ~1.5 khách; số món tăng rõ theo số người (4 người ≥1.6 lần 1 người); không "ÍT MÓN"; spread không có số gần 0.
- `node tools/stuck.js 2-1 4` tìm chỗ cả đội bot kẹt.

## Bài học từ người chơi thử
- Đĩa sạch và bồn rửa phải gần cả hai phía bếp, hoặc chia D/U ra hai bên.
- Đừng để vật hay bàn ở hàng 8 nếu hàng 9 là tường (bị che nửa dưới).
- Cơ chế phải tạo quyết định rõ trong ván, không chỉ để trang trí.
