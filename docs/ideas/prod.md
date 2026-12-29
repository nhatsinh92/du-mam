# ĐỦ MÂM! (góc nhìn Lead Programmer / Systems Designer)
**Câu bán hàng:** "Thiếu một món, cả bàn chưa ai đụng đũa." Co-op 1-4 người chạy quán ăn: khách tự vào ngồi, bạn chạy ra ghi món, nấu, rồi phải lên ĐỦ MÂM thì cả bàn mới ăn.
**Luật riêng:** bàn có 1-4 khách, mỗi khách 1 món. Món bưng ra được tính tiền ngay và hồi 25% kiên nhẫn, nhưng bàn chỉ bắt đầu ăn (và chỉ boa) khi đủ món. Một luật này tạo ra câu hỏi liên tục "gom một bàn hay rải nhiều bàn?", không cần thêm hệ thống phụ.
## 1. Vòng lặp (ca 150-210 giây)
Khách ngồi → ghi món (tới bàn, bấm 1 nút) → lấy nguyên liệu → chế biến → ghép ra đĩa → bưng → đủ mâm → ăn 6s → để lại đĩa bẩn + tiền boa → dọn, rửa → bàn trống đón khách mới.
- Bàn: `EMPTY→WAIT_ORDER→WAIT_FOOD→EATING→DIRTY→EMPTY`; hết kiên nhẫn ở 2 trạng thái WAIT thì bỏ về (`→DIRTY` nếu đã có món, không thì `→EMPTY`).
- Kiên nhẫn: chờ ghi món 35s; chờ món `40s + 20s × số khách`. Ghi món xong thì thanh đầy lại. Phiếu hiện trên HUD cho cả đội, cùng màu và số với bàn.
- Vòng ngoài: 6 nhà hàng × 6 map = 36 map tay; mở map bằng tổng sao. Sau đó "Remix" = map cũ + thực đơn/cơ chế khác (chỉ là data) để lên 60+.
## 2. Mô hình dữ liệu (thêm món/map không sửa engine)
```js
VERBS  = { cut:{active:1}, grill:{burn:1}, fry:{burn:1}, boil:{burn:0}, blend:{burn:0} }
TRANS  = { 'beef|cut':{out:'beef_c',t:2.5}, 'beef_c|grill':{out:'patty',t:8}, 'bone|boil':{out:'broth',t:12,portions:3,needDish:1} }
RECIPES= { pho:{parts:['noodle_b','beef_c','broth'], minWorld:3} }        // parts là TẬP HỢP: thứ tự ghép tự do, mỗi thứ 1 phần
TILES  = { '=':{slot:1}, 'C':{slot:1,verb:'cut'}, 'G':{slot:1,verb:'grill'}, 'F':{slot:1,verb:'fry'}, 'N':{slot:1,verb:'boil'}, 'M':{slot:1,verb:'blend'} }
```
- Trong tay/trong ô chỉ có 3 loại vật: **N** nguyên liệu `{k:'N',id}`, **D** đĩa `{k:'D',parts:[]}`, **B** chồng đĩa bẩn `{k:'B',n:1..4}`. Tô/ly/đĩa là cùng một D, chỉ vẽ khác theo món.
- State là JSON thuần: `{tick,rng,players[],cells{},tables[],score,streak}`. Toạ độ số nguyên (1 ô = 1000), RNG có seed nằm trong state, không dùng `Math.random/Date/sin/cos` trong sim. `step(state, inputs, map)` 30 tick/s. Log input + seed = replay, dùng làm test hồi quy.
## 3. Công thức (16 món; ✂ thớt, ♨ nướng, 🍳 chiên, 🥘 luộc/ninh, 🌀 xay)
| # | Món | Chuỗi bước (ghép vào đĩa) | # | Món | Chuỗi bước (ghép vào đĩa) |
|---|---|---|---|---|---|
| 1 | Gỏi vườn | rau✂ + cà chua✂ | 9 | Bún chả | bún🥘 + heo✂♨ + rau✂ |
| 2 | Bánh mì trứng | bánh mì + trứng🍳 | 10 | Phở bò | bánh phở🥘 + bò✂ + xương🥘 (3 phần) |
| 3 | Khoai chiên | khoai✂🍳 | 11 | Burger | bánh mì + bò✂♨ + cà chua✂ + phô mai |
| 4 | Bánh mì thịt | bánh mì + heo✂♨ + rau✂ | 12 | Pizza | bột✂♨ + cà chua✂ + phô mai |
| 5 | Sinh tố xoài | xoài✂🌀 | 13 | Gỏi cuốn | bánh tráng + tôm🥘 + rau✂ + bún🥘 |
| 6 | Cơm gà | gạo🥘 + gà🍳 | 14 | Cá khoai chiên | cá🍳 + khoai✂🍳 |
| 7 | Cơm tấm | gạo🥘 + heo✂♨ + trứng🍳 | 15 | Lẩu tôm | xương🥘 + tôm🥘 + rau✂ + cà chua✂ |
| 8 | Dưa hấu dầm | dưa✂ + sữa | 16 | Cà phê sữa | cà phê🌀 + sữa |

Mỗi map 2-4 món, chọn các món CHUNG nguyên liệu (bò✂ dùng cho cả phở và burger) để có quyết định thật.
## 4. Quy tắc 2 nút (A = cầm/đặt, B = làm; lướt = nút phụ, không bắt buộc)
Mọi thứ đi qua MỘT hàm thuần `resolve(state, player, btn) → {action, hint}`. Sim, viền sáng, icon gợi ý, bot và test đều gọi hàm này, nên thứ người chơi thấy luôn đúng với thứ sẽ xảy ra.
**Nút A**, lấy luật ĐẦU TIÊN khớp với ô đang ngắm:
| Tay ↓ / Ô → | Ô có slot (bàn, thớt, bếp, nồi) | Thùng nguyên liệu | Chồng đĩa sạch | Bồn rửa | Thùng rác | Bàn khách |
|---|---|---|---|---|---|---|
| **Trống** | có vật → cầm (đồ `needDish`, đồ đang nấu dở hoặc cháy → từ chối) | lấy 1 | lấy 1 đĩa | lấy 1 đĩa sạch nếu có | từ chối | DIRTY → cầm cả chồng B + nhận boa |
| **N** | bảng con bên dưới | cùng loại, chưa chế biến → trả lại; khác → từ chối | N hợp món → lấy đĩa và ghép luôn | từ chối | bỏ | từ chối |
| **D** | bảng con bên dưới | thêm thẳng vào đĩa nếu hợp món (bánh mì, sữa, phô mai) | D rỗng → trả lại; khác → từ chối | từ chối | đổ phần ăn, giữ đĩa; đĩa rỗng → từ chối | khớp món còn thiếu → phục vụ; sai → từ chối + hiện món cần |
| **B** | bàn/thớt trống → đặt; gặp B và tổng ≤4 → gộp vào ô; khác → từ chối | từ chối | từ chối | bỏ hết vào bồn | từ chối | DIRTY và tổng ≤4 → gộp vào tay; khác → từ chối |

**Bảng con ô có slot:**
1. Slot trống: bàn/thớt nhận mọi vật; bếp/nồi/máy xay chỉ nhận N có `TRANS[id|verb]`, còn lại từ chối.
2. Ghép: N + D → N vào đĩa (đĩa ở đâu nằm yên đó; N chín ở bếp cũng múc được); D + D → dồn vào đĩa trên ô, tay giữ đĩa rỗng. Điều kiện: kết quả là tập con của ít nhất 1 món trong thực đơn map.
3. Đổi tay: không ghép được thì hoán đổi, nếu vật trên ô được phép cầm và vật trong tay được phép đặt (cầm thịt sống ra bếp có thịt chín → đổi ngay).
4. Còn lại: từ chối = rung nhẹ + tiếng "cộc" + icon lý do, không bao giờ mất đồ.

**Nút B:** thớt có đồ cắt được → cắt; bồn có đĩa bẩn → rửa (2s/đĩa); bếp có đồ cháy → cạo 1.5s (đồ cháy không cầm lên được); ô đang bốc lửa → dập 1.5s; cầm N cắt được trước thớt trống → tự đặt rồi cắt; cần gạt → gạt; không ngắm ô nào mà cầm N → NÉM xa 4 ô (rơi vào tay trống, slot nhận được, hoặc nằm sàn chờ nhặt); còn lại không làm gì. Cắt/rửa/cạo/dập cần tay trống.
**Ngoại lệ ưu tiên cao nhất:** bàn WAIT_ORDER thì A hoặc B, tay cầm gì cũng được → ghi món tức thì. Bàn EATING/EMPTY → từ chối êm (không rung).
**Đồng đội:** không ngắm ô nào mà trước mặt là đồng đội → coi tay họ như slot, chỉ ĐƯA hoặc GHÉP, không được giật. **Sàn:** tay trống + A nhặt đồ ném rơi; tay có đồ + A xuống sàn → từ chối.
## 5. Assist chống bực mình
- "Làm" bấm 1 lần là chạy tới xong (đi chỗ khác thì dừng, tiến độ giữ nguyên); 2 người cắt chung thì nhanh gấp đôi.
- Ngắm: chấm điểm các ô trong 1.1 ô quanh điểm trước mặt theo (góc lệch, khoảng cách, +thưởng nếu `resolve` hợp lệ); giữ mục tiêu cũ nếu chênh <15% để viền không nhấp nháy.
- Đệm phím 150ms (bấm sớm vẫn ăn), trượt quanh góc tường khi lệch <0.35 ô, người chơi đẩy nhẹ nhau chứ không chặn cứng. Chín → 8s an toàn → 5s kêu báo → cháy. Không ghép ra món vô nghĩa được. Không kẹt đĩa: tổng đĩa = tổng ghế + 2.
## 6. Cơ chế map tái dùng (độ khó code 1-5)
Nguyên tắc: mọi cơ chế là hàm của `tick` + cần gạt, nên không cần đồng bộ riêng và bot đoán trước được.
| Cơ chế | Khó | Cơ chế | Khó |
|---|---|---|---|
| Quầy chia đôi bếp, phải chuyền/ném | 1 | Xe/tàu chạy ngang lối đi, báo trước 2s, đụng thì văng + rơi đồ | 3 |
| Băng chuyền (đẩy vật và người) | 2 | Đổi pha: ô đổi giữa layout A/B theo giờ (thuỷ triều, tường trượt, cầu) | 3 |
| Sàn trơn / bùn chậm / gió đẩy (hệ số trong `move`) | 1 | Chuột trộm đồ để quên trên bàn >12s, lại gần thì bỏ chạy | 3 |
| Cửa một chiều, cửa mở bằng nút sàn | 2 | Lửa lan từ bếp cháy quá 6s | 3 |
| Ống dịch chuyển đồ vật/người theo cặp | 2 | Sàn nâng chở người và bàn | 5 (để cuối, có thể bỏ) |
| Mất điện theo đợt, gạt cầu dao (chỉ tối màn hình) | 2 | Giờ cao điểm: 2 bàn vào cùng lúc | 1 |

Map = ASCII + meta. Ví dụ (a,b,c thùng; 1-3 bàn khách; P đĩa; S bồn; X rác; E cửa):
```
##############
#abc=CC=#....#    { menu:['pho'], crates:{a:'noodle',b:'beef',c:'bone'},
#.......=.1..#      seats:{1:1,2:2,3:2}, time:180, load:0.7,
#.=NN=....2..#      mech:[{type:'rush',at:90}] }
#.......=..3.#    Mỗi thế giới dạy 1 cơ chế: map 1 giới thiệu, 2-4 biến tấu, 5 trộn với cơ chế cũ, 6 tổng kết.
#XF=G=PS#....E
##############
```
Linter bắt buộc: khung chữ nhật, đủ thùng/trạm cho thực đơn, flood-fill tới mọi trạm ở mọi pha (hoặc tới được qua chuyền/ném nếu `minBodies:2`), bàn có ≥1 ô đứng.
## 7. Điểm, sao, hiệu chỉnh bằng bot
- `giá = làm tròn 5 (8 + 4×số thành phần + 3×số lần biến đổi)`: gỏi vườn 20, phở 30, burger 35. Đủ mâm: `boa = 50% giá cả bàn × kiên nhẫn còn lại`, nhân `1 + 0.1×chuỗi` (tối đa 1.5; chuỗi = số bàn liên tiếp đủ mâm). Khách bỏ về: −10, chuỗi về 0, tổng không âm.
- `công(món)` = giây bận tay + đi lại, tự tính từ data. Nhịp khách sinh từ `load = tổng công / (số người × thời gian)`: 0.45 (map đầu) → 0.85 (map cuối).
- Bot dùng đúng `inputs` như người (không gọi tắt vào state), 3 mức: vụng (trễ 600ms, 10% quên), thường (300ms, 3%), thạo (100ms). Bộ lập kế hoạch: danh sách việc chung, mỗi bot giữ 1 việc, BFS đường đi.
- `npm run tune`: mỗi map × 1-4 người × 3 mức × 20 seed → P = trung vị bot thạo; sao = 35% / 60% / 85% P, ghi ra `stars.json` theo số người.
- Cổng tự động: bot vụng đạt ≥1★ ở ≥80% seed; bot thường đạt 2★ ở ≥50%; bot thạo đạt 3★ trong 50-90%; không map nào có trạm bỏ xó hay thời gian chết >25%. Sau khi agent/người chơi thật, chỉnh 1 hệ số chung `K` chứ không sửa từng map.
## 8. Scale 1-4 người
- Giữ nguyên layout, chỉ đổi: nhịp khách (theo `load` ở trên), kiên nhẫn ×1.35/1.1/1/1, số khách tối đa mỗi bàn 2/3/4/4, ngưỡng sao riêng.
- Một mình: thêm 1 bot phụ bếp (tắt được); map `minBodies:2` thì bắt buộc có bot. Người rớt mạng → bot cầm thay, vào lại bằng token thì lấy lại nhân vật.
## 9. Netcode
- Host-authoritative. Input `{seq, dir(0-8), aCount, bCount, dash}` 30Hz: gửi SỐ LẦN bấm cộng dồn nên mất gói không mất bấm. Snapshot 15Hz, gửi delta theo phiên bản ô, 1 bản đầy đủ mỗi 2s (mục tiêu <2KB).
- Client chỉ dự đoán di chuyển của chính mình (dùng chung hàm `move`) và phát âm/hoạt ảnh ngay theo `resolve`; kết quả thật chờ host. Người khác nội suy trễ 100ms.
- Lớp `Transport {send,onMessage}` có 3 bản: loopback (chung máy), WebSocket relay theo mã phòng 4 ký tự, giả lập trễ/mất gói cho test. Host thoát → máy có snapshot đầy đủ mới nhất lên làm host và chạy tiếp.
## 10. Thứ tự ưu tiên
- **P0:** sim + `resolve` + test từng ô của bảng mục 4 → vẽ canvas, bàn phím 2 người → vòng khách/đĩa bẩn → 6 map chỉ dùng cơ chế khó 1. Chốt "bấm sướng" rồi mới đi tiếp.
- **P1:** bot + linter + tune → online mã phòng, vào lại, bot thay người → điện thoại → băng chuyền, cửa, đổi pha, ống → đủ 36 map.
- **P2:** ném, lửa, chuột, xe → chọn map/sao/hướng dẫn, âm thanh, biểu cảm → Remix 60+. **Cắt đầu tiên nếu trễ:** sàn nâng, chuột, đổi host.
## 11. Rủi ro
| Rủi ro | Cách chặn |
|---|---|
| "Đủ mâm" gây ức chế khi thiếu đúng 1 món | trả tiền từng món ngay, hồi 25% kiên nhẫn, 2 thế giới đầu tối đa 2 khách/bàn |
| Sao cân theo bot, không theo người | bot có trễ và lỗi như người; agent chơi thử thật; hệ số `K` |
| Nhiều map nhưng giống nhau | mỗi map ghi 1 câu "điểm nhấn"; bản đồ nhiệt đường đi của bot trùng >80% thì làm lại |
| Ngắm sai ô, nhất là trên điện thoại | viền + icon từ `resolve`; đo tỉ lệ bấm bị từ chối, mục tiêu <8% |
| Sim lệch giữa máy, crash (lỗi game gốc bị chê) | host quyết định; fuzz 1 triệu tick input ngẫu nhiên, kiểm bất biến: tổng đĩa không đổi, không NaN |
