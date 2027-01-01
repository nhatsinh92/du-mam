/* Bản tiếng Anh. Mỗi dòng: câu tiếng Việt trong mã | English. {0} {1} là chỗ điền; {0g} chopping, {0G} Chopping, {0p} chopped.
   Khoảng trắng đầu, cuối câu có nghĩa. Thêm câu mới trong mã thì thêm một dòng ở đây, tools/langtest.js sẽ nhắc nếu quên. */
(function (root) {
  'use strict';
  const DM = root.DM; const T = `
bánh mì|bread
thịt bò|beef
bò thái|sliced beef
bò áp chảo|seared beef
bò kho|beef stew
cà chua|tomato
cà chua cắt|chopped tomato
dưa hấu|watermelon
dưa cắt|sliced watermelon
nước dưa|watermelon juice
trứng|egg
trứng ốp|fried egg
cá|fish
cá khứa|scored fish
cá hấp|steamed fish
cá chiên|fried fish
gạo|rice
cơm|cooked rice
xôi|sticky rice
hành lá|scallion
hành cắt|chopped scallion
bánh tráng|rice paper
lá trà|tea leaves
trà|tea
rau|greens
rau cắt|chopped greens
thịt heo|pork
heo thái|sliced pork
heo nướng|grilled pork
bánh phở|pho noodles
phở trụng|cooked pho noodles
bột|flour
bột nhào|dough
bánh bao|steamed bun
vỏ bánh|mooncake crust
gà|chicken
gà chặt|chopped chicken
gà rán|fried chicken
cà phê bột|ground coffee
gạo nếp|sticky rice grains
cà phê|coffee
đá|ice
đá bào|shaved ice
sữa|milk
tôm|shrimp
tôm luộc|boiled shrimp
bún|rice vermicelli
bún trụng|cooked vermicelli
đậu xanh|mung beans
đậu nhừ|cooked beans
xương|bones
nước dùng|broth
xoài|mango
xoài cắt|sliced mango
xoài xay|blended mango
trân châu|tapioca pearls
trân châu chín|cooked pearls
khoai|potato
khoai cắt|cut potato
khoai chiên|fries
củi|firewood
thớt|cutting board
nồi|pot
chảo|pan
vỉ nướng|grill
xửng hấp|steamer
phin cà phê|coffee filter
máy xay|blender
bếp|stove
đĩa|plate
tô|bowl
ly|glass
cắt|chop
nấu|boil
chiên|fry
nướng|grill
hấp|steam
xay|blend
nhào|knead
khứa|score
chặt|chop
thái|slice
pha|brew
trụng|boil
luộc|boil
hầm|simmer
kho|stew
áp chảo|sear
bào|shave
Đĩa dưa hấu|Watermelon Plate
Gỏi vườn|Garden Salad
Bánh mì trứng|Egg Banh Mi
Bánh mì thịt nướng|Grilled Pork Banh Mi
Bò kho bánh mì|Beef Stew & Bread
Bò né|Sizzling Beef
Cơm tấm sườn trứng|Pork & Egg Rice
Cơm gà rán|Fried Chicken Rice
Phở bò|Beef Pho
Phở bò hành|Beef & Scallion Pho
Bún chả|Bun Cha
Bún riêu tôm|Shrimp Noodle Soup
Gỏi cuốn|Summer Rolls
Lẩu tôm|Shrimp Hotpot
Cá hấp hành|Scallion Steamed Fish
Cá chiên khoai tây|Fish & Chips
Khoai chiên|French Fries
Bánh bao chay|Plain Steamed Bun
Xôi gà|Chicken Sticky Rice
Xôi đậu xanh|Mung Bean Sticky Rice
Bánh trung thu|Mooncake
Nước dưa hấu|Watermelon Juice
Sinh tố xoài|Mango Smoothie
Trà đá|Iced Tea
Trà sữa trân châu|Bubble Tea
Cà phê sữa|Milk Coffee
Chè đậu đá bào|Mung Bean Shaved Ice
Cô Tư Nón Lá|Miss Tu
Bếp Trưởng Mướp|Chef Tabby
Tí Dép Lào|Flip-Flop Ti
Bà Năm Trầu|Granny Nam
Anh Ba Xe Ôm|Rider Ba
Nghé|Little Buffalo
Bé Na|Little Na
Nồi Cơm Số 7|Rice Cooker No. 7
Trình duyệt này không phát được âm thanh. Hãy mở bằng Safari hoặc Chrome.|This browser cannot play sound. Please open the game in Safari or Chrome.
Máy đang chặn tiếng. Chạm lại lần nữa, hoặc đóng tab rồi mở lại.|Your device is blocking sound. Tap again, or close the tab and reopen it.
Thanh Tiếng động đang ở mức 0. Kéo sang phải nhé.|The Sound effects slider is at 0. Drag it to the right.
Đang phát thử. Không nghe thấy thì bấm phím tăng âm lượng, tắt chế độ im lặng và kiểm tra tai nghe Bluetooth.|Playing a test. If you hear nothing, turn the volume up, switch off silent mode and check your Bluetooth headphones.
Shift phải|Right Shift
Cần trái|Left stick
Trang này không có kênh phòng|This page has no room channel
Không nối được phòng. Bạn cần đăng nhập Claude và được mời vào trang này.|Could not join the room. You need to sign in to Claude and be invited to this page.
mất kết nối|connection lost
Phòng đã đầy|The room is full
Không nối được máy chủ|Could not reach the server
đang nối lại...|reconnecting...
Đã thấy phòng nhưng mạng hai bên chặn nhau, hay gặp khi dùng 4G. Hãy vào chung một Wi-Fi, hoặc một người phát Wi-Fi từ điện thoại cho người kia, rồi vào phòng lại.|Found the room, but your networks block each other. This often happens on 4G. Join the same Wi-Fi, or share a phone hotspot, then join again.
Không tải được thư viện kết nối|Could not load the connection library
Mạng yếu quá, chưa nối được. Thử lại nhé.|The network is too weak to connect. Please try again.
Mạng hơi khó, đang thử đường khác...|Tricky network, trying another route...
Chưa thấy phòng |Room not found yet: 
. Đang chờ chủ phòng mở lại game... Lâu quá thì kiểm tra lại mã nhé.|. Waiting for the host to reopen the game... If it takes long, check the code.
Mã phòng đang có người dùng|That room code is in use
Không thấy phòng |Cannot find room 
. Kiểm tra lại mã nhé.|. Please check the code.
Không nối được máy chủ tìm phòng. Kiểm tra mạng rồi thử lại nhé.|Could not reach the matchmaking server. Check your network and try again.
Lỗi kết nối (|Connection error (
RÁC|TRASH
RẪY|FARM
CỒNG|GONG
BẾP LỬA|HEARTH
NHÀ RÔNG|LONGHOUSE
CÀ PHÊ|COFFEE
BUÔN|VILLAGE
BUỒNG LÁI|BRIDGE
CA NÔ|BOAT
BẾP|KITCHEN
VÉ|TICKETS
LỚP 3A|CLASS 3A
LỚP 4B|CLASS 4B
CĂNG TIN|CANTEEN
LỚP 5C|CLASS 5C
THƯ VIỆN|LIBRARY
LỚP 2D|CLASS 2D
ỐC|SNAILS
CHÈ|SWEETS
HỦ TIẾU|NOODLES
CHUỐI|BANANA
ĐỀN|TEMPLE
KHỈ|MONKEY
SUỐI|STREAM
CẤM|KEEP OUT
LÁ|LEAF
TRẠM|STATION
NGỌC|PEARL
TÔM|SHRIMP
CÁ|FISH
TIỆC|PARTY
SÒ|CLAMS
XIẾC|CIRCUS
BÁN VÉ|TICKETS
KẸO|CANDY
BẮP|CORN
TẾT|TET
LỘC|LUCK
XUÂN|SPRING
PHÚC|JOY
TÀI|WEALTH
TRĂNG|MOON
BÁNH|CAKES
MÂY|CLOUD
TRÀ|TEA
PHỞ|PHO
CƠM|RICE
BÚN|NOODLES
BỘT|FLOUR
NƯỚC MÍA|SUGARCANE
GA XÉP|STATION
MÓN: CƠM GÀ|CHICKEN RICE
TOA BÊN|NEXT CAR
KHOANG|CABIN
MỜI VÀO|WELCOME
ĐANG MỞ|OPEN
Còn thiếu |Still needs 
Không được|Not allowed
Bếp này đủ củi rồi|This stove has enough wood
Khách đang chờ món đó!|A guest is waiting for that!
Bàn trống, chờ khách vào|Empty table, wait for guests
Chờ phà cập bến bên này|Wait for the ferry to dock here
Khách đang ăn|They are eating
Thớt để cắt. Đặt đĩa lên quầy trống|Boards are for chopping. Use an empty counter
Thớt trống, đi lấy đồ đã|Empty board, bring something first
Đủ 4 việc rồi, chờ chút|4 tasks queued, hold on
Tay đang bận|Hands full
Hết đĩa sạch!|No clean plates!
Đĩa sạch ở bồn rửa|Clean plates are in the sink
Chưa chế biến|Not prepared yet
Không hợp món|Does not fit this dish
Đang nấu...|Cooking...
Lấy đĩa trước đã|Get a plate first
Cháy rồi, cạo đi!|Burnt, scrape it off!
Đang cháy!|On fire!
Chưa có đường tới đó|No way there right now
Bạn ấy đang bận tay|Their hands are full
Không đặt được|Cannot put it there
Sai món|Wrong dish
Món chưa đủ|Dish not finished
Đầy tay|Hands full
Đĩa chưa rửa|Dirty plate
Đừng vứt đĩa!|Do not throw plates away!
Cấm ném ở quán này|No throwing here
Chỗ này bận|This spot is taken
Quay ra chỗ trống để ném|Face an open space to throw
Lửa bùng lên!|The fire is up!
Hết củi!|Out of wood!
 vào bếp!| joined the kitchen!
Đổi sang |Switched to 
Đổi đồ|Swap
Xong món!|Dish ready!
Chuyền tay x|Teamwork x
Giờ vàng|Golden hour
Nhún qua bóng! +|Jumped the ball! +
Ngắm đèn|Lantern view
Cả bàn cùng ăn|Whole table together
Bờ trái gọi món!|Left bank ordered!
Bờ phải gọi món!|Right bank ordered!
Đơn giao!|Delivery order!
CẬP BẾN PHẢI!|DOCKED RIGHT!
CẬP BẾN TRÁI!|DOCKED LEFT!
Lỡ chuyến!|Missed it!
Chuỗi x|Streak x
Vừa kịp!|Just in time!
Thuyền chở món! +|Boat delivery! +
Bỏ về! -|Walked out! -
BỎ VỀ!|LEFT!
ĐỦ MÂM!|SERVED!
Đã ghi!|Order taken!
Cháy khét!|Burnt!
CHÁY!!|FIRE!!
Sạch!|Clean!
TÕM!|SPLASH!
Kẻ trộm!|Thief!
Khỉ kìa!|Monkey!
Mất đồ rồi!|It got stolen!
Lấy lại được!|Got it back!
Đuổi được rồi!|Chased it off!
Á!|Ouch!
Chụp!|Catch!
Khách bớt nóng!|Guests calmed down!
GIỜ CAO ĐIỂM!|RUSH HOUR!
Boa nhiều hơn, khách đông hơn|Bigger tips, more guests
LÊN MÓN!|LET'S COOK!
CHÚC MỪNG 2027!|HAPPY 2027!
Năm mới đủ mâm, đủ vị|A full table all year long
HẾT GIỜ!|TIME'S UP!
KHÁCH TỚI!|GUESTS!
MƯA RỒI!|RAIN!
Khách ngoài hiên mau nản|Patio guests lose patience
ĐỦ MÂM! +|ALL SERVED! +
BẾN PHẢI|RIGHT BANK
BẾN TRÁI|LEFT BANK
GIAO ĐI|TO GO
Cầm|Grab
Làm|Work
Ghi món|Take order
Dọn|Clear
Bưng ra|Serve
Lấy|Take
Trả|Return
Thêm|Add
Lấy đĩa|Get plate
Lên đĩa|Plate it
Trả đĩa|Return plate
Bỏ vào bồn|Into sink
Đổ|Dump
Đặt|Put down
Đổi|Swap
Múc|Scoop
Gộp|Combine
Chồng|Stack
Cắt|Chop
Rửa|Wash
Cạo|Scrape
Đổ nồi|Empty pot
Dập lửa|Put out fire
Đặt & cắt|Put & chop
Gạt|Pull lever
CHÁY! CHÁY!!|FIRE! FIRE!!
BẠN LÀM THỬ ĐĨA ĐẦU NHÉ!|YOU MAKE THE FIRST ONE!
ĐỒ TỚI ĐÓ, NHẬN NHÉ!|INCOMING, CATCH!
BÀN |TABLE 
 SẮP ĐI!| IS LEAVING!
 ĐỂ TÔI!| IS MINE!
 CHỜ GHI!| WANTS TO ORDER!
CẦN |NEED 
CỐ LÊN CẢ NHÀ!|GO TEAM!
QUÁN MÌNH NGON!|WE COOK BEST!
KHÁCH ƠI KHÁCH!|COME ON IN!
Sắp vào cua|Curve ahead
Tàu nghiêng|Train leaning
Sắp hết cua|Curve ending
Đường thẳng|Straight track
Tàu vào cua thì cả toa nghiêng, ai cũng bị dồn theo chiều mũi tên. Đi xuôi nhanh hơn nhiều.|When the train takes a curve the whole car leans and pushes everyone along the arrows. Going with it is much faster.
Gió đổi luồng|Wind shifting
Sắp có gió|Wind soon
Gió thổi|Windy
Sắp lặng gió|Calm soon
Lặng gió|Calm
phải|right
trái|left
Đang ở bến {0}: {1}|Docked {0}: {1}
Tới bến {0}: {1}|To {0} bank: {1}
Sắp đổi|Changing soon
Bão cát sắp tới!|Sandstorm coming!
Sắp tối! GỌI để soi rộng|Dark soon! CALL to light up
Ly dơ|Dirty glass
Đồ dơ|Dirty dishes
Tô dơ|Dirty bowl
Đĩa dơ|Dirty plate
 dở dang| in progress
 trống| (empty)
Khách tới|Guests
nhiều|lots of
GIỜ VÀNG|GOLDEN
kế|next
XONG|DONE
Xong|Done
 xong| done
xay xong|blended
Bến này chưa gọi món|This bank has not ordered yet
Sai món! |Wrong dish! 
Bờ này chờ |This bank wants 
Khách chờ |They want 
{0} {1}! Lấy {2} trước đã|{0} {1}! Get a {2} first
đổ tay sao được|will not stay in your hands
nóng lắm|is too hot
Bếp tắt rồi, thêm củi đã|The stove is out, add wood first
Đang {0}, đi lấy sẵn {1} đi|Still {0g}, go get a {1} ready
Đang bưng đồ dơ, bỏ vào bồn rửa đã|Hands full of dirty dishes. Take them to the sink first
Chồng đồ dơ cao quá rồi, đem đi rửa đã|That pile is too high. Wash it first
Tay đang cầm {0} rồi|You already have a {0}
Tay đang cầm {0}, đặt xuống đã|You are holding {0}. Put it down first
Bàn này còn đồ dơ. Đặt {0} xuống rồi dọn|This table is dirty. Put the {0} down, then clear it
Bàn này không gọi món đó|This table did not order that
Chỗ này đang có {0} rồi|There is already {0} here
Tay đang bận. Đặt {0} xuống đã rồi cạo nồi|Hands full. Put the {0} down first, then scrape the pot
đồ dơ|dirty dishes
Đúng món! {0}s nữa phà mới tới, để tạm lên quầy|Right dish! The ferry docks in {0}s, leave it on a counter
{0} đang có đĩa chiếm chỗ|{0} has a plate in the way
{0} đang có {1} rồi, tìm chỗ khác|{0} already holds {1}, find another
Củi chỉ để nhóm bếp|Wood is only for the stoves
{0} phải {1} đã|{0} must be {1p} first
Cho {0} đã|Put it on a {0} first
Món này không cần|Not needed here
{0} phải {1} trước|{0} must be {1p} first
Xong rồi, cho {0} đi|It is ready, put it on a {0}
{0} để nguyên, cho {1} đi|{0} needs no prep, put it on a {1}
{0} này có {1} rồi|{0} already has {1}
 còn trống mà!| is still empty!
Thớt để cắt. Đặt {0} lên quầy trống|Boards are for chopping. Put the {0} on an empty counter
{0} không để lên {1} được. Đặt lên quầy trống|{0} cannot go on the {1}. Use an empty counter
{0} phải {1} đã. Để {2} xuống quầy trống|{0} must be {1p} first. Put the {2} on an empty counter
Món này không cần thêm|This dish does not need it
Đừng vứt {0}! Để lên quầy trống|Do not throw the {0} away! Use an empty counter
Hai thứ này không chung một món|These two do not go together
Bấm|Press
Chạm|Tap
Đứng yên, cửa đang mở...|Stay still, the door is opening...
Cửa đóng rồi. {0} vào nút trên sàn để mở cửa|The door is shut. {0} the floor button to open it
bồn có đồ sạch|sink with clean dishes
chồng {0}|{0} stack
Đang rửa...|Washing...
Đang {0}, chờ chút...|{0G}, hold on...
Đang làm...|Working...
Cháy rồi! {0} vào bếp để dập lửa|Fire! {0} the stove to put it out
Cháy rồi! Chạm vào bếp để dập lửa|Fire! Tap the stove to put it out
Đồ cháy khét: chạm vào để cạo sạch|Burnt food: tap it to scrape it off
{0} vào bếp để thêm củi|{0} the stove to add wood
Bếp nào cũng đủ củi. Trả khúc củi về đống|Every stove has wood. Put this log back on the pile
Bếp nào cũng đủ củi. Để tạm lên quầy trống|Every stove has wood. Leave it on an empty counter
Bếp tắt vì hết củi! {0} vào đống củi để lấy một khúc|The stove ran out of wood! {0} the wood pile to take a log
Bếp tắt vì hết củi! {0} vào khúc củi đang trôi để vớt|The stove ran out of wood! {0} a floating log to grab it
Bếp tắt rồi, chờ củi trôi tới|The stove is out, wait for a log to float by
 vào bồn rửa: bỏ {0} vào rồi rửa| the sink to wash the {0}
Chờ phà cập bến {0} rồi đưa {1} qua cửa sổ|Wait for the ferry to dock {0}, then pass the {1} through the window
{0} cho khách bến {1}. Phà chưa tới, để sẵn lên quầy gần cửa sổ|{0} is for the {1} bank. Not docked yet, leave it on a counter near the window
{0} xong! {1} vào bàn {2} để bưng ra|{0} ready! {1} table {2} to serve it
{0} xong rồi! {1} vào bàn vẫy tay để ghi món|{0} ready! {1} the waving table to take the order
Món đã sẵn! Chờ khách gọi rồi bưng ra|Dish ready! Wait for someone to order it
{0} vào {1} để cho {2}|{0} to add the {1} to the {2}
{0} vào thùng {1} để thêm {2}|{0} the {1} crate to add {1} to the {2}
{0} vào bàn vẫy tay để ghi món|{0} the waving table to take the order
Đang {0} {1}, chờ {2} rồi {3} {4}|{0G} the {1}. When ready, add to the {4}
chín|ready
múc|scoop
lên {0}|on the {0}
vào {0}|into the {0}
rót|pour
vớt|scoop
xới|scoop
gắp|pick up
cho|put
Hết quầy trống! {0} vào món đã xong để đổi lấy, bưng ra bàn|No free counter! {0} the finished dish to swap, then serve it
Hết quầy trống! {0} vào {1} để đổi lấy, làm tiếp|No free counter! {0} the {1} to swap and keep going
Hết quầy trống! {0} vào {1} trống để đổi, rồi cất về chồng|No free counter! {0} the empty {1} to swap, then put it back on the stack
Hết quầy trống! {0} vào {1} gần xong để đổi lấy, làm nốt|No free counter! {0} the {1} that is nearly done to swap, then finish it
Hết quầy trống mà {0} này đã có cái giống. {1} vào thùng rác đổ bớt|No free counter, and there is another {0} just like this. {1} the trash bin to empty it
{0} mất điện, {1} ngưng chín. {2} vào cầu dao để gạt|No power at the {0}, the {1} has stopped cooking. {2} the switch to flip it
{0} vào {1} làm dở kia để gộp lại cho đủ món|{0} the other unfinished {1} to combine them into a full dish
Có hai phần làm dở gộp lại là đủ món. {0} vào đây để cầm lên|Two unfinished plates make one full dish. {0} here to pick it up
{0} trống|empty {0}
Hết đĩa sạch rồi! {0} vào bồn để rửa|No clean plates left! {0} the sink to wash
Hết đĩa sạch rồi! {0} vào bàn dơ để dọn|No clean plates left! {0} a dirty table to clear it
Món này chưa ai gọi. Để lên quầy trống rồi làm món khách đang chờ|Nobody ordered this yet. Leave it on a counter and make what guests want
Chưa có thùng {0}, chờ chút sẽ tới|No {0} here right now, it will arrive soon
Màn hình chính|Home screen
Bot đang nấu thay bạn. Chạm vào bếp để chơi tiếp!|A bot is cooking for you. Tap the kitchen to play on!
{0} gọi bạn: cần {1}, {2} vào thùng {3}|{0} calls you: need {1}, {2} the {3} crate
{0} gọi bạn: hết đĩa sạch, {1} vào bồn để rửa|{0} calls you: no clean plates, {1} the sink to wash
{0} gọi bạn: hết đĩa sạch, {1} vào bàn dơ để dọn|{0} calls you: no clean plates, {1} the dirty table
{0} gọi bạn: {1} vào món đã xong rồi bưng ra|{0} calls you: {1} the finished dish and serve it
{0} gọi bạn: {1} vào bàn {2} để ghi món|{0} calls you: {1} table {2} to take the order
bấm|press
chạm|tap
HẾT ĐĨA SẠCH, RỬA GIÙM!|NO CLEAN PLATES, WASH UP!
MÓN XONG, BƯNG GIÙM!|DISH READY, SERVE IT!
{0} làm trước rồi!|{0} got there first!
Bạn khác làm trước rồi|A teammate got there first
{0} đang cầm {1}, chờ bạn ấy rảnh tay|{0} is holding {1}, wait for free hands
{0} đang làm món khác, không gộp được|{0} is making another dish, these do not fit
CÓ TÔI!|ON IT!
Bồn chỉ để rửa đồ dơ. Muốn đổ thì ra thùng rác|The sink is for dirty dishes. Use the bin to throw things out
{0} khét rồi. Để tạm lên quầy trống rồi cạo sạch|The {0} is burnt. Put this on an empty counter, then scrape it
Món tới rồi, ráng chờ!|Food's here, hold on!
{0} ƠI, NHẬN NÈ!|{0}, TAKE THIS!
chủ phòng|host
Chủ phòng đang chọn map...|The host is picking a map...
Không hụt bàn nào, chỉ thiếu {0}k: nấu sẵn món kế trong lúc chờ khách nhé.|No table missed, just {0}k short: prep the next dish while you wait.
Cặp ăn ý nhất: |Best duo: 
, {0} lần chuyền tay|, {0} handoffs
Tôi sẵn sàng!|I'm ready!
Đã sẵn sàng|Ready
Thử thách: |Challenge: 
Không để khách nào bỏ về|No guest leaves angry
Chuỗi {0} bàn đủ món liền nhau|A streak of {0} full tables
Không để món nào cháy khét|Nothing gets burnt
Không ai bị {0}|Nobody gets {0}
Đóng dấu son: |Seal earned: 
Đạt thử thách: |Challenge done: 
Chưa đạt: |Not yet: 
Đã đạt thử thách|Challenge done
Không có đĩa dơ để rửa|No dirty dishes to wash
Tay không có gì để bỏ|Nothing in hand to throw away
Mất điện rồi|No power
Mưa ướt vỉ rồi|The grill is wet from the rain
Chỗ này khuất nắng rồi|This spot is out of the sun
{0}, món ngưng chín|{0}, cooking has stopped
{0}. Để {1} xuống quầy trống rồi làm việc khác|{0}. Put the {1} on an empty counter and do something else
{0}, {1} ngưng chín. Chờ chút...|{0}, the {1} has stopped cooking. Hold on...
{0}. Để sẵn {1} lên quầy trống, chờ chút|{0}. Leave the {1} on an empty counter for now
{0} xong rồi! {1} vào {2} lấy {3} để đựng|{0} ready! {1} the {2} to get a {3}
đổi đồ|dress up
Đổi nhân vật, đồ diện của |Change chef and outfit of 
Đồ diện mới: {0}!|New outfit: {0}!
Nhân vật|Chef
Đồ diện|Outfit
Không mặc|Nothing
{0}: cần {1} sao, bạn đang có {2}.|{0}: needs {1} stars, you have {2}.
Kính râm|Sunglasses
Gùi bánh mì|Baguette basket
Bong bóng|Balloon
Cánh chuồn chuồn|Dragonfly wings
Áo choàng siêu bếp|Super chef cape
Đèn ông sao|Star lantern
Gà con|Baby chick
Cánh thiên thần|Angel wings
Vòng sao|Ring of stars
Đạt 2 sao ca ngày để mở|Get 2 stars by day first
Đạt 1 sao ở map trước|Get 1 star on the map before
Bỏ ván này?|Quit this round?
Món: |On the menu: 
Rung điện thoại|Phone vibration
Khoe|Share
Đã lưu ảnh kết quả.|Result picture saved.
Bếp Việt, chơi chung tới 4 người|Vietnamese kitchen for up to 4 players
Trình duyệt này không chơi chung được. Hãy mở link phòng bằng Chrome hoặc Safari nhé.|This browser can't play together. Please open the room link in Chrome or Safari.
Cả phòng chơi lại?|Restart for everyone?
Dừng ván cả phòng?|End game for everyone?
Máy đang chặn tiếng. Chạm vào màn hình để bật, hoặc vào Cài đặt bấm Thử tiếng.|Your device is blocking sound. Tap the screen to turn it on, or use Test sound in Settings.
Chủ phòng đang chạy bản game cũ. Nhờ chủ phòng tải lại trang để cả bếp khớp nhau.|The host is on an older version. Ask them to reload the page so the whole kitchen matches.
Có bản game mới, đang tải lại...|New version found, reloading...
Cài game|Install
iPhone, iPad: bấm nút Chia sẻ của trình duyệt rồi chọn Thêm vào MH chính để chơi toàn màn hình.|iPhone, iPad: tap the browser's Share button, then Add to Home Screen to play full screen.
Hết quầy trống! {0} vào món thừa để đổi lấy, đem bỏ thùng rác|No free counter! {0} the extra dish to swap, then trash it
Hết quầy trống, chờ một chút|No free counter, wait a moment
Chưa có {0}. Để {1} xuống quầy trống rồi đi làm|No {0} yet. Put the {1} on an empty counter and go get some
 sẵn| ready
 chín| cooked
{0} vào quầy trống để đặt {1} xuống|{0} an empty counter to put the {1} down
Không dùng tới {0}. {1} vào thùng rác để bỏ|No use for the {0}. {1} the trash bin to drop it
{0} chưa có điện. {1} vào cầu dao để gạt|{0} has no power. {1} the lever to switch it
{0} vào thớt để {1} {2}|{0} the cutting board to {1} the {2}
{0} vào {1} để {2} {3}|{0} the {1} to {2} the {3}
{0} đang bận. Để tạm lên quầy trống|{0} is busy. Leave it on an empty counter
Lúc này chưa có {0}. Để sẵn {1} lên quầy trống|No {0} right now. Leave the {1} on an empty counter
Hết chỗ rồi. Trả {0} về thùng|No space left. Return the {0} to its crate
Chờ {0} trống|Wait for a free {0}
{0} vào {1} đang làm dở để thêm {2}|{0} the unfinished {1} to add the {2}
{0} vào {1} để lấy {2} đựng {3}|{0} the {1}: get a {2} for the {3}
{0} vào {1} trống để lên {2}|{0} to pick up the empty {1}
Hết đĩa sạch! Để tạm lên quầy trống|No clean plates! Leave it on an empty counter
{0} rồi! {1} vào {2} để cầm lên|All done! {1} to pick up the {2}
Chín|Cooked
{0} vào món đã xong để cầm lên|{0} to pick up the finished dish
{0} rơi dưới sàn, {1} để nhặt|{0} on the floor, {1} to pick up
{0} vào {1} đang làm dở để đi lấy {2}|{0} the unfinished {1}, then go get the {2}
{0} vào {1} để cầm lên|{0} to pick up the {1}
Làm {0}: {1} vào thùng {2}|For the {0}: {1} the {2} crate
{0} đang bị chiếm. {1} vào {2} để lấy ra|{0} is taken. {1} to remove the {2}
Chờ tới lúc có {0}|Wait for a {0}
Đang {0} {1}, chờ hiện dấu xanh rồi lấy|{0G} the {1}. Wait for the green tick
Bếp tắt vì hết củi! Để {0} xuống quầy trống rồi đi lấy củi|The stove is out of wood! Put the {0} on a free counter and go get wood
{0} đầy {1} hết rồi. {2} vào {3} lấy {4} múc bớt ra|Every {0} is full of {1}. {2} the {3} for a {4} and scoop some out
{0} sắp xong. {1} vào {2} lấy sẵn {3}|{0} almost done. {1} the {2} to grab a {3}
{0} sắp xong. {1} vào {2} đang làm dở để cầm sẵn|{0} almost done. {1} the unfinished {2} to have it ready
{0} vào {1} đang làm dở để cầm lên|{0} to pick up the unfinished {1}
{0} vào {1} để lấy {2}|{0} the {1} to get a {2}
Khách vẫy tay kìa! {0} vào bàn để ghi món|A guest is waving! {0} the table to take the order
{0} vào bàn dơ để dọn đĩa|{0} the dirty table to clear the plates
{0} vào bồn để rửa đĩa|{0} the sink to wash the plates
Khách đang vào bàn...|Guests are taking their seats...
Đồng đội đang ra ghi món, chờ chút...|A teammate is taking the order, hold on...
Khách sắp vào...|Guests are coming...
Chạm vào đâu, bếp đi tới đó. Khách sắp vào...|Tap anywhere and your chef goes there. Guests are coming...
Bếp trưởng|Chef
Bếp phó|Sous-chef
Bếp ba|Chef 3
Bếp tư|Chef 4
Bạn là chủ phòng mới|You are the new host
 đang nghỉ tay, bot nấu thay| is taking a break, a bot is cooking
 rớt mạng, bot cầm thay| lost connection, a bot took over
 vào bếp| joined the kitchen
 vào phòng| joined the room
 rời phòng| left the room
Thiếu một món, cả bàn chưa ai đụng đũa!|Nobody eats until every dish is served!
 đổi gió,| remix,
 đêm,| night,
bạn|you
Bỏ |Remove 
+ Mời bạn|+ Invite
+ Bạn bè|+ Friends
chờ bạn...|waiting...
trống|empty
Mạng: |Network: 
Mã phòng|Room code
Mời bạn|Invite
Rời|Leave
Vào bếp: {0} {1}|Play: {0} {1}
Vào bếp|Play
Chọn map|Maps
Cách chơi|How to play
Chơi với bạn|Multiplayer
Quay lại phòng |Back to room 
Cài đặt|Settings
Chờ chủ phòng bắt đầu ({0} {1})|Waiting for the host to start ({0} {1})
Đang vào phòng...|Joining the room...
Đã chép: |Copied: 
Đang quay lại phòng |Going back to room 
Phòng |Room 
 không còn nữa.| is gone.
Vào bếp Đủ Mâm! với mình nha. Mã phòng: {0}|Come cook with me in Đủ Mâm! Room code: {0}
Mời bạn vào bếp|Invite friends
Bạn quét mã này bằng điện thoại, đăng nhập Claude rồi nhập mã phòng:|Scan this code with a phone, sign in to Claude, then enter the room code:
Bạn quét mã này bằng camera điện thoại là vào thẳng phòng. Hoặc mở trang rồi nhập mã:|Friends scan this with their phone camera to join right away. Or open the page and enter the code:
Gửi link|Share link
Chép link|Copy link
 (mã phòng | (room code 
Cho phép bạn bè xem trang|Let friends open this page
Bạn bè không cần đăng nhập. |No sign-in needed. 
Tối đa 4 người, ai rớt mạng thì bot cầm thay.|Up to 4 players. If someone drops, a bot takes over.
Chơi chung ở trang web của game: không ai phải đăng nhập. Mở trang, tạo phòng rồi gửi link cho bạn.|Play together on the game's website: nobody has to sign in. Open it, create a room and send the link.
Mở trang web|Open the website
Đóng|Close
Tên của bạn|Your name
Bản trên claude.ai bắt bạn bè đăng nhập Claude. Muốn mời mà không ai phải đăng nhập, hãy tạo phòng ở bản web của game.|On claude.ai your friends must sign in to Claude. To invite people without any sign-in, create the room on the game's website.
Không cần đăng nhập. Đặt tên rồi bấm vào phòng.|No sign-in needed. Pick a name and join.
Không ai phải đăng nhập. Tạo phòng rồi gửi link hoặc cho bạn quét QR.|Nobody has to sign in. Create a room, then send the link or show the QR code.
Nhập mã phòng gồm 4 chữ cái.|Enter the 4-letter room code.
Đang mở phòng...|Opening a room...
Đang vào phòng |Joining room 
Chưa thấy chủ phòng |Cannot find the host of room 
Không nối được.|Could not connect.
Bạn được mời vào bếp!|You are invited to cook!
Vào phòng |Join room 
Tạo phòng mới|Create a room
Vào phòng|Join room
← Về|← Back
Đổi gió|Remix
Map cũ, thêm hai luật lạ. Mỗi ngày có một thử thách chung cho cả nhà.|Familiar maps with two odd rules. One shared challenge every day.
Đảo map|Shuffle
Hôm nay|Today
Chọn ca|Choose a shift
Ca ngày|Day shift
Ca đêm|Night shift
Đạt 2 sao ca ngày để mở. Bếp lật ngược, khách nóng tính, lửa mau cháy.|Get 2 stars on the day shift to unlock. Mirrored kitchen, short tempers, faster fires.
Cần {0} sao để mở, bạn đang có {1}.|Needs {0} stars to unlock, you have {1}.
mở ở {0} sao|{0} stars
Đạt 2 sao ca ngày của map này để mở.|Get 2 stars on this map's day shift to unlock.
Đạt 1 sao ở map trước để mở.|Get 1 star on the previous map to unlock.
Cần {0} sao để mở thế giới này.|You need {0} stars to unlock this world.
Chưa mở|Locked
Tạm dừng|Pause
GỌI|CALL
NÉM|THROW
THÔI NÉM|STOP
Xoay ngang điện thoại|Turn your phone sideways
Bếp rộng hơn, chạm dễ hơn. Không cần bật chế độ xoay màn hình.|A bigger kitchen, easier to tap. No need to turn on auto-rotate.
để nguyên|no prep needed
Bếp chỉ cháy khi còn củi. Cầm một khúc củi rồi chạm vào bếp để châm. Vòng tròn góc bếp là củi còn lại, bếp trống thì không hao.|Stoves only burn while they have wood. Carry a log and tap a stove to feed it. The ring shows the wood left, an empty stove uses none.
Voi đi ngang đường đất. Làn chớp đỏ thì nép ra, bị huých là choáng một nhịp.|Elephants cross the dirt road. Step aside when the lane flashes red, a bump will stun you.
Khách trên bờ báo món trước một chặng. Làm sẵn, để gần cửa sổ, phà cập đúng bên thì đưa. Đưa đủ hết món của một phiếu thì được thưởng thêm 40% tiền.|Guests on shore order one stop ahead. Cook early, keep it near the window, hand it over when docked. Hand over every dish on a ticket for 40% extra pay.
Bưng đĩa đầu là đồng hồ bàn chạy. Dọn đủ món trước khi hết giờ: ăn thêm 60%.|The first dish starts the table's timer. Serve the whole table in time for 60% more.
Giẫm bạt nhún là bay theo mũi tên, cầm đồ theo được. Lúc bay không ai tông trúng.|Step on a trampoline to fly along the arrow, food and all. Nothing can hit you in the air.
Bị tông thì choáng một nhịp, đồ trên tay vẫn còn.|Getting hit stuns you for a moment, but you keep what you hold.
Sàn nhấp nháy là map sắp đổi. Đồ trên bếp biến mất sẽ được trả lại.|A flashing floor means the map is about to change. Food on stoves that vanish comes back later.
Đứng lên nút thì cửa mở. Rời nút, cửa đóng lại sau vài giây.|Stand on the button to open the door. It shuts a few seconds after you leave.
Gạt cần để đổi bếp có điện. Bếp mất điện thì ngừng nấu.|Pull the lever to switch which stoves have power. No power, no cooking.
Bếp chỉ nấu khi có nắng chiếu tới.|Stoves only cook while the sun shines on them.
Gió đẩy cả người. Đi xuôi gió nhanh hơn nhiều.|The wind pushes everyone. Going with it is much faster.
Trời mưa thì khách ngoài hiên (sàn xanh) mau nản, vỉ nướng ngoài hiên cũng tắt.|In the rain, patio guests (blue floor) lose patience and patio grills go out.
Trời mưa thì khách ngoài hiên (sàn xanh) mau nản. Bưng cho họ trước.|In the rain, patio guests (blue floor) lose patience. Serve them first.
Sao băng rơi theo làn cháy sém. Làn chớp đỏ là phải tránh ngay, trúng thì choáng.|Meteors fall along the scorched lanes. Get out when a lane flashes red or you will be stunned.
Đàn cá bơi theo làn sẫm. Làn chớp đỏ thì đừng băng qua.|Fish swim along the dark lanes. Do not cross when a lane flashes red.
Robot chạy theo làn vàng. Làn chớp đỏ thì đừng băng qua.|Robots follow the yellow lanes. Do not cross when a lane flashes red.
Chỉ thấy rõ quanh mình, quanh đèn và bếp đang nấu. Bấm GỌI để soi rộng hơn một lúc.|You only see around yourself, lamps and lit stoves. Press CALL to light up more for a moment.
Bão cát tới là mù mịt, chỉ thấy quanh mình và quanh đèn. Xếp sẵn việc trước khi bão tới.|A sandstorm hides all but you and the lamps. Plan your work before it hits.
Hoa đăng soi trúng bàn thì khách mải ngắm, không sốt ruột. Bưng món tới lúc đó ăn thêm hơn nửa tiền.|Guests lit by a lantern enjoy the view and do not lose patience. Serve them then for over half extra.
Quầy xanh là đơn giao: khỏi ghi món, khỏi rửa đĩa. Gom đủ cả gói được thưởng lớn.|Green counters are deliveries: no order to take, no plates to wash. A complete bag pays a big bonus.
Ô vàng báo món đang được chuộng: bưng đúng món đó ăn gấp đôi, khách cũng hay gọi món đó. Hết giờ thì đổi món.|The yellow box shows the hot dish: it pays double and gets ordered more. It changes when time is up.
Nước lên thì lội rất chậm. Đi theo lối ván khô, hoặc ném đồ qua.|Wading in high water is very slow. Use the dry planks, or throw things across.
Cầu sập rồi, chờ cầu nối lại|The bridge is down, wait for it to come back
Đường đang bị chặn, chờ chút|The way is blocked, wait a moment
 hoặc ném đồ qua| or throw it across
Bến hết chỗ, thuyền kẹt giữa sông: |Dock is full, the boat is stuck: 
Cuối băng chuyền hết chỗ: |End of the conveyor is full: 
 vào đây lấy bớt đồ| here to clear some space
Đặt đồ lên bến, thuyền tự chở sang bờ kia. Mỗi đĩa món đi thuyền được +12.|Put food on the dock and the boat takes it across. Each dish by boat earns +12.
Cát lún đi rất chậm. Đi theo lối ván, hoặc ném đồ qua.|Soft sand is very slow. Use the planks, or throw things across.
Cầu nứt dần theo lượt đi rồi sập, lát sau mọc lại.|The bridge cracks with every crossing, falls, then grows back.
Máng tự nhả nguyên liệu, ưu tiên món đang thiếu.|The chute drops ingredients by itself, needed ones first.
Cổng cùng màu nối nhau. Hết giờ là đổi cặp.|Portals of the same colour are linked. The pairs change when time is up.
Lửa lan sang bếp bên cạnh. Chạm vào bếp cháy để dập.|Fire spreads to the next stove. Tap a burning stove to put it out.
Bước vào cổng để sang cổng cùng màu.|Step into a portal to come out of the one with the same colour.
Bỏ đồ vào ống, đồ chui ra ở ống cùng số.|Put things in a tube and they come out of the tube with the same number.
Sàn băng trơn: đi tới sẽ trượt quá đà, dội vào bàn để dừng.|Ice is slippery: you slide past your spot, so stop against a table.
Sàn vừa lau còn ướt: đi tới sẽ trượt quá đà, dội vào bàn để dừng.|The floor was just mopped: you keep sliding, so bump into a counter to stop.
Dầu mỡ đổ khắp sàn: đi tới sẽ trượt quá đà, dội vào bàn để dừng.|Oil all over the floor: you keep sliding, so bump into a counter to stop.
Mũi tên trên sàn đẩy người đi theo.|Floor arrows push you along.
Băng chuyền chở đồ sang ô kế tiếp.|Conveyors carry things to the next spot.
Mũi tên đôi là lối một chiều.|Double arrows are one-way.
Khách ăn xong để lại đĩa dơ: dọn, bỏ vào bồn, rửa rồi lấy lại ở bồn.|Guests leave dirty plates: clear them, wash them in the sink, then take them from there.
Khách tới theo đợt. Ô cạnh điểm số báo đợt sau và món họ hay gọi.|Guests come in waves. The box by the score shows the next wave and what they like.
Phiếu chỉ hiện vài giây. Nhớ lấy, hoặc bấm GỌI để nhắc cả đội.|Order tickets show for a few seconds only. Remember them, or press CALL to remind the team.
Quán này cấm ném đồ.|No throwing in this kitchen.
Kẻ trộm nhắm món để quên trên quầy. Tới gần nó hoặc bấm GỌI là nó chạy, đang cầm đồ cũng phải trả.|Thieves want food left on counters. Walk up to them or press CALL and they run off and drop it.
Cửa tự đóng mở theo nhịp. Nhìn vòng tròn trên cửa: xanh lá là đang mở, vơi hết là đổi.|Doors open and shut on a rhythm. The ring on the door: green means open, and it switches when it runs out.
Ở đây nhẹ tênh, ném xa gấp đôi.|Low gravity: throws go twice as far.
 (ca đêm)| (night shift)
Mới: |New: 
Ca đêm: |Night shift: 
bếp đảo bên, khách mau đói, bếp mau cháy.|mirrored kitchen, hungrier guests, faster burning.
Mở quán!|Open up!
Chờ chủ phòng mở quán...|Waiting for the host to open...
Đổi map|Change map
Chủ phòng đang tạm dừng|The host paused the game
Nghỉ tay chút|Take a break
Quán vẫn đang chạy! Chỉ chủ phòng mới dừng được.|The kitchen is still running! Only the host can pause.
Chơi tiếp|Resume
Chơi lại từ đầu|Restart
Về màn chính|Main menu
Rời phòng|Leave room
bóng tông|hit by balls
lân tông|hit by the lion
sao băng rơi trúng|hit by meteors
voi huých|bumped by elephants
đàn cá tông|hit by fish
robot tông|hit by robots
xe tông|hit by traffic
Đủ mâm, đủ vị!|A perfect feast!
Khách khen nức nở!|They loved it!
Tạm ổn, quán còn mở!|Not bad at all!
Khách về hơi đói...|They left a bit hungry...
khách bỏ về |walkouts: 
 bàn| tables
lỡ |missed 
 chuyến phà| ferry orders
cháy |burnt 
 món| dishes
bị {0} {1} lần|{0} {1} times
rơi xuống nước |fell in the water 
 lần| times
đổ bỏ |threw away 
 thứ| items
Hụt vì |What went wrong: 
Khách bỏ về vì chờ lâu: ghi món liền tay, món nào chín thì bưng ra trước.|Guests left because they waited too long: take orders fast and serve whatever is ready.
Trong lúc món đang nấu thì cắt sẵn phần kế tiếp nhé.|While something cooks, chop for the next dish.
Bưng đủ món cho cả bàn, nhiều bàn liên tiếp thì tiền boa tăng dần.|Complete whole tables one after another and the tips keep growing.
Chưa qua màn. |Not cleared. 
Kỷ lục mới! |New record! 
Kỷ lục {0}k. |Best: {0}k. 
{0}k là được {1} sao.|{0}k for {1} stars.
Thiếu {0}k nữa là được {1} sao.|{0}k short of {1} stars.
Còn {0} sao nữa mở {1}|{0} stars to unlock {1}
Còn {0} sao nữa có {1}|{0} stars to get {1}
Còn {0} map chưa đủ 3 sao|Maps without 3 stars yet: {0}
Đủ sao cả rồi! Thử map Hôm nay ở Đổi gió nhé.|Every star earned! Try today's Remix map.
Mở thế giới mới: {0}!|New world open: {0}!
Map sau đã mở. Qua chơi thử, lúc nào quay lại cũng được.|The next map is open. Try it, you can come back here any time.
Thử thêm {0} lần nữa là map sau tự mở.|Try {0} times more and the next map opens anyway.
Chơi tiếp đây|Play next
Thêm sao|More stars
Bấm lùi lần nữa là rời phòng.|Go back again to leave the room.
{0} trên 3 sao|{0} of 3 stars
món bưng ra|dishes served
bàn đủ món|full tables
chuỗi dài nhất|best streak
khách bỏ về|walkouts
Danh sách map|All maps
Chơi lại|Play again
Đổi gió tiếp|Next remix
Map tiếp|Next map
Về phòng|Back to room
Chơi tiếp nhé!|One more!
Đã báo chủ phòng|Host notified
Chủ phòng chọn map tiếp|The host picks the next map
Rời thật?|Really leave?
Bạn|A friend
 muốn chơi tiếp!| wants to play again!
Chạm vào chỗ muốn ném tới. Đổi ý thì bấm THÔI NÉM|Tap where you want to throw. Changed your mind? Press STOP
Bỏ vào {0} này, {1} nhận ở đầu kia|Put it in this {0}, {1} will take it at the other end
ống|tube
băng chuyền|conveyor
Ca đêm: khách nóng tính hơn, đồ nấu mau khét hơn!|Night shift: guests are grumpier and food burns faster!
Chờ chút, bạn sắp vào bếp...|Hold on, you are about to join...
Bạn đang xem. Ván sau bạn vào bếp!|You are watching. You join next round!
Phòng đã đủ 4 người. Bạn đang xem, ai rời là tới lượt bạn.|The room is full. You are watching, and get a seat when someone leaves.
Phòng đủ 4 người, bạn đang xem.|The room has 4 players, you are watching.
Bạn vào giữa ván! |You joined mid-game! 
1. Khách ngồi: ghi món|1. Guests sit: take the order
2. Cắt, nấu, chiên, nướng, hấp, xay|2. Chop, boil, fry, grill, steam, blend
3. Đồ chín phải lấy đĩa mới múc được. Gộp đủ phần lên một đĩa|3. Cooked food needs a plate. Put all the parts on one plate
4. Bưng ra. Cả bàn đủ món mới có boa|4. Serve. Tips come when the whole table is served
5. Dọn đĩa dơ, rửa sạch, dùng lại|5. Clear dirty plates, wash, reuse
 vào thùng, thớt, bếp, bàn: bếp tự đi tới và làm đúng việc| a crate, board, stove or table: your chef goes there and does the right thing
Chạm liên tiếp|Keep tapping
 để xếp hàng tối đa 4 việc. Chạm sàn là huỷ và đi ngay| to queue up to 4 tasks. Tap the floor to cancel and go there
Vuốt|Swipe
 để ném nguyên liệu đang cầm. Tay không thì vuốt để chạy vọt lên| to throw the ingredient you hold. With empty hands, swipe to dash
Nhấn giữ|Hold
 cho việc phụ: rửa hết chồng đĩa, đổ bỏ nồi nấu nhầm| for extra jobs: wash the whole stack, empty a wrong pot
Cầm nhầm đồ?|Wrong item?
 Chạm vào quầy trống để đặt xuống| Tap an empty counter to put it down
Điều khiển bằng chạm hoặc chuột|Touch or mouse controls
Một món đi từ đâu tới đâu|From order to table
Boa cộng dồn khi nhiều mâm đủ liên tiếp. Món qua tay càng nhiều người, tiền càng cao. Đồ sống thì cầm tay, đồ chín phải có đĩa, tô hay ly để đựng. Đồ chín để lâu sẽ cháy.|Tips add up when you complete tables in a row. The more hands a dish passes through, the more it pays. Raw food goes in your hands, cooked food needs a plate, bowl or glass. Cooked food left too long burns.
Mẹo phối hợp|Teamwork tips
Đang cầm đồ, chạm vào bạn chơi để đưa tận tay. Bạn ở xa hoặc bên kia quầy thì ném qua.|Holding something? Tap a teammate to hand it over. If they are far away or across a counter, you throw it.
Chạm vào phiếu gọi món là đi thẳng tới bàn đó.|Tap an order ticket to go straight to that table.
Nhấn giữ bàn đang đợi món để báo cả đội bàn đó của bạn. Phiếu sẽ đổi sang màu của bạn.|Hold a waiting table to tell the team it is yours. Its ticket turns your colour.
Chấm màu cạnh món trên phiếu là người đang cầm đĩa đó. Hình nhỏ dưới món là phần còn thiếu, đủ rồi thì hiện XONG.|A coloured dot on a ticket shows who holds that dish. Small pictures show what is missing, and DONE means it is complete.
Bấm GỌI để la làng: cả đội biết đang thiếu gì, khách gần đó bớt nóng.|Press CALL to shout: the team sees what is needed and nearby guests calm down.
Hiểu rồi|Got it
Vụng về|Clumsy
Bình thường|Normal
Giỏi|Skilled
Bot nấu|Bot skill
Tiếng động|Sound effects
Nhạc nền|Music
Âm thanh|Sound
Thử tiếng|Test sound
Mũi tên gợi ý|Hint arrows
Cầm dọc thì xoay ngang bếp|Rotate the kitchen in portrait
Toàn màn hình|Full screen
Thu nhỏ|Exit
Phóng to|Enter
Rung màn hình|Screen shake
Mở khoá mọi map|Unlock all maps
Ngôn ngữ|Language
Màn chơi Đủ Mâm|Đủ Mâm game screen
Vua Đốt Bếp|King of Flames
làm cháy {v} món|burnt {v} dishes
Rái Cá Hẻm|Alley Otter
rơi xuống nước {v} lần|fell in the water {v} times
Nam Châm Hút Xe|Traffic Magnet
bị tông trúng {v} lần|got hit {v} times
Lính Cứu Hoả|Firefighter
dập {v} đám cháy|put out {v} fires
Khắc Tinh Kẻ Trộm|Thief Hunter
đuổi trộm {v} lần|chased thieves {v} times
Găng Tay Vàng|Golden Gloves
chụp {v} món bay|caught {v} throws
Tay Ném Tầm Xa|Long-Range Arm
ném {v} món|threw {v} items
Cái Loa Phường|Loudspeaker
la làng {v} lần|shouted {v} times
Bạn Thân Thùng Rác|Trash Can's Friend
đổ bỏ {v} thứ|threw away {v} items
Người Hùng Rửa Chén|Dish Hero
rửa {v} cái đĩa|washed {v} plates
Đôi Chân Bưng Bê|Star Waiter
bưng {v} món|served {v} dishes
Sổ Ghi Nhớ Sống|Living Notepad
ghi {v} bàn|took {v} orders
Thớt Thần|Chopping Master
cắt {v} lần|chopped {v} times
Bếp Trưởng Đứng Lò|Stove Boss
nấu {v} mẻ|cooked {v} batches
Vòng Quanh Trái Đất|Around the World
chạy {v} ô|ran {v} tiles
Tay Nhanh Hơn Não|Quick Hands
bốc {v} nguyên liệu|grabbed {v} ingredients
Nam Châm Hút Bóng|Ball Magnet
Fan Cứng Múa Lân|Lion Dance Superfan
Ngôi Sao Bị Sao Rơi|Meteor Target
Bạn Thân Của Voi|Elephant's Best Friend
Bạn Thân Đàn Cá|Friend of the Fish
Kỳ Phùng Địch Robot|Robot Rival
Linh Hồn Của Quán|Soul of the Kitchen
có mặt là vui rồi|good vibes only
Lật gương|Mirror
Bếp đảo trái sang phải.|The kitchen is flipped left to right.
Sàn dầu mỡ|Greasy Floor
Cả quán trơn như đổ mỡ.|The whole place is slippery.
Cúp đèn|Blackout
Chỉ thấy quanh mình và quanh bếp đang nấu.|You only see around yourself and lit stoves.
Khách đói meo|Starving Guests
Khách mất kiên nhẫn nhanh hơn hẳn.|Guests lose patience much faster.
Toàn khách VIP|All VIPs
Trả gấp đôi, nhưng chờ kém.|They pay double but hate waiting.
Phiếu chớp nhoáng|Flash Tickets
Phiếu chỉ hiện 7 giây. Nhớ lấy!|Tickets show for 7 seconds only. Remember them!
Chân thần tốc|Turbo Feet
Ai cũng chạy nhanh gấp rưỡi.|Everyone runs much faster.
Lửa lớn|High Heat
Nấu nhanh gấp đôi, cháy cũng nhanh hơn hẳn.|Cooks twice as fast, burns much faster too.
Hẻm Sáng|Morning Alley
Quán đầu hẻm Sài Gòn, 6 giờ sáng.|A Saigon alley stall, 6 in the morning.
Quán Dưa Đầu Hẻm|Watermelon Corner
Ghi món, cắt, lên đĩa, bưng. Vậy là đủ!|Take the order, chop, plate, serve. That's it!
Hai Cái Chảo|Two Pans
Trứng đang xèo xèo... trong lúc chờ thì bạn làm gì?|The egg is sizzling... what will you do while you wait?
Quán Quanh Cột|Round the Kitchen
Cả đội chạy vòng quanh bếp giữa: cùng chiều hay ngược chiều?|Everyone circles the middle kitchen: same way or opposite ways?
Hẻm Một Người|One-Person Alley
Chen qua hẻm hẹp, hay đặt lên ô cửa cho bạn lấy?|Squeeze through, or leave it on the window for a friend?
Hết Đĩa Rồi!|Out of Plates!
Cả quán có 5 cái đĩa, bồn rửa ở tận sân sau. Ai rửa?|Only 5 plates, and the sink is out back. Who washes?
Đám Giỗ|Family Feast
Hai bếp, một mâm cỗ: ra từng món hay canh cho đủ mâm?|Two kitchens, one feast: dish by dish, or all at once?
Chợ Nổi|Floating Market
Cái Răng, ghe xuồng san sát.|Cai Rang, boats side by side.
Sông Chia Đôi|Split by the River
Đứng hai bờ chuyền tay, hay tự chạy vòng cầu?|Pass across the banks, or run around by the bridge?
Chuyến Phà|The Ferry
Phà cập bến trên, rồi bến dưới. Gom hàng đợi, hay ném qua sông?|The ferry docks up top, then below. Stock up, or throw across?
Bến trên|Upper dock
Bến dưới|Lower dock
Thuận Dòng|Go with the Flow
Đường xa xuôi dòng, hay đường gần ngược dòng?|The long way with the current, or the short way against it?
Ghe Hàng|Supply Boats
Ba ghe thay nhau cập bến rồi đi mất. Trữ gì trước?|Three boats take turns, then leave. What to stock first?
Ghe tôm, ghe rau|Shrimp & greens
Ghe rau, ghe trái cây|Greens & fruit
Ghe tôm, ghe trái cây|Shrimp & fruit
Bốn Chiếc Xuồng|Four Boats
Ván cầu chỉ đi một chiều. Mỗi người giữ một xuồng?|The planks are one-way. One boat each?
Nước Lên|Rising Water
Nước đang lên! Bỏ bếp to chạy lên bếp nhỏ lúc nào?|The water is rising! When do you leave the big kitchen?
Nước ròng|Low tide
Nước lên|Tide rising
Nước lớn|High tide
Nước rút|Tide falling
Phố Đêm|Night Street
Đèn vàng, xe chạy, quán vỉa hè mở tới khuya.|Yellow lights, traffic, a sidewalk stall open late.
Qua Đường|Cross the Road
Bếp bên này, khách bên kia. Chờ xe ngớt hay lách qua?|Kitchen here, guests over there. Wait for a gap or dash?
Giữ Cửa Giùm!|Hold the Door!
Cửa chỉ mở khi có người đứng nút. Ai chịu đứng?|The door opens only while someone stands on the button. Who will?
Cúp Cầu Dao|Power Switch
Điện chỉ đủ cho nồi HOẶC chảo. Gạt cầu dao lúc nào?|Power for the pots OR the pans. When do you switch?
Cà Phê Đèn Dầu|Oil Lamp Coffee
Tối thui, vũng nước đầy đường. Đi theo vệt đèn!|Pitch dark and full of puddles. Follow the light!
Quán Hai Mặt Phố|Two-Street Corner
Mưa là vỉ nướng ngoài trời tắt. Nướng trước mấy miếng?|Rain puts out the outdoor grill. How much do you grill ahead?
Ngã Tư Không Ngủ|Sleepless Crossing
Bốn góc, bốn việc, một ngã tư. Đi đúng nhịp đèn!|Four corners, four jobs, one crossing. Move with the lights!
Đỉnh Mây|Cloud Peak
Quán lưng chừng núi: băng trơn, gió lùa, cầu tre lắc.|A mountainside stall: slick ice, sharp wind, shaky bridges.
Hồ Đóng Băng|Frozen Lake
Trượt thẳng qua hồ hay đi vòng cho chắc?|Slide straight across, or walk around to be safe?
Bi-a Băng|Ice Billiards
Cả sảnh là băng. Dội vào bàn nào để dừng cho đúng?|The whole hall is ice. Which table do you bounce off?
Gió Đèo|Mountain Wind
Ba lối đèo, gió đổi liên tục. Lối nào đang xuôi gió?|Three passes, shifting winds. Which one blows your way?
Cầu Tre Mỏng|Thin Bamboo Bridge
Cầu qua 4 lượt là sập. Mỗi chuyến mang gì cho đáng?|It falls after 4 crossings. Make each one count!
Cáp Treo Tới Bến|Cable Car Arrivals
Khách lên theo từng cabin. Làm sẵn gì trước khi cáp tới?|Guests come cabin by cabin. What do you prepare?
CÁP TỚI BẾN!|CABLE CAR!
Cáp tới|Cable car
Ruộng Bậc Thang|Rice Terraces
Nhảy xuống đâu cũng được, leo lên chỉ một lối!|Jump down anywhere, but there is only one way up!
Tàu Bắc Nam|North-South Train
Bếp chật, tàu lắc, hầm tối. Món vẫn phải nóng!|Tight kitchen, shaky ride, dark tunnels. Serve it hot!
Toa Ăn|Dining Car
Hai lối chỉ vừa một người. Ai đi lối trên, ai lối dưới?|Two aisles, one person wide. Who goes top, who goes bottom?
Hầm Đèo|The Tunnel
Sắp vào hầm! Nhớ đường tới đĩa, tới bàn chưa?|Tunnel ahead! Remember the way to the plates and tables?
Đổi Toa|Changing Cars
Toa cơm đi, toa nướng tới. Cắt sẵn, trữ sẵn gì trước lúc đổi?|The rice car leaves, the grill car comes. What to prep before?
Toa cơm|Rice car
Toa nướng|Grill car
Ga Xép|Small Stations
Mỗi ga khách ùa tới một lượt. Lúc tàu chạy thì nấu sẵn!|A crowd at every stop. Cook ahead between stations!
TÀU TỚI GA!|TRAIN'S HERE!
Tàu tới|Train
Xe Đẩy Tới Đây!|Trolley Coming!
Xe đẩy choán hết lối. Chạy trước, theo sau, hay núp vào khoang?|The trolley fills the aisle. Run ahead, follow, or duck into a cabin?
Khúc Cua|The Bend
Tàu nghiêng bên nào thì chạy bên đó. Đừng cưỡng!|Run whichever way the train leans. Do not fight it!
Xưởng Bánh|Bakery Works
Băng chuyền chạy, ống hơi kêu, lò đỏ rực. Coi chừng tay!|Belts, air tubes, glowing ovens. Mind your hands!
Băng Đầu Tiên|First Conveyor
Món nào thả lên băng, món nào tự bưng?|What goes on the belt, and what do you carry?
Vòng Xoay|The Loop
Không có kho! Chụp cái đang trôi hay đợi cái đang cần?|No pantry! Grab what passes, or wait for what you need?
Ống Hơi|Air Tubes
Đi bộ thì xa, ống thì nhanh. Ai đứng đầu nhận?|Far on foot, fast by tube. Who catches at the end?
Bẻ Ghi|Switch the Track
Bột, gạo sang trái. Gà, khoai sang phải. Ai gác cần gạt?|Dough and rice go left. Chicken and potatoes go right. Who works the lever?
Bột, gạo sang phải. Gà, khoai sang trái. Ai gác cần gạt?|Dough and rice go right. Chicken and potatoes go left. Who works the lever?
Lò Quá Nhiệt|Overheated Ovens
Lò nóng gấp đôi, cháy là lan! Dám bật mấy lò một lúc?|Double heat, and fire spreads! How many ovens do you dare?
Vòng Đời Cái Đĩa|Life of a Plate
Chỉ có 6 đĩa! Món ra băng trên, đĩa bẩn về băng dưới.|Only 6 plates! Food out on top, dirty plates back below.
Cung Trăng|Moon Palace
Quán chị Hằng: cổng nhảy lung tung, nắng chạy lòng vòng.|The Moon Lady's kitchen: jumping portals, wandering sunlight.
Giếng Trăng|Moon Wells
Ba đảo, ba cặp cổng: chạy vòng chiều nào thì tiện tay nhất?|Three islands, three portal pairs: which way round is best?
Bốn Phòng Đổi Cổng|Four Shifting Rooms
Bếp chỉ vào bằng cổng, cổng đổi cặp mỗi 12 giây. Giờ ra phòng nào?|Portals only, and the pairs change every 12 seconds. Where to now?
Nắng Quét|Sweeping Sun
Bếp chỉ nóng trong vệt nắng. Chạy theo nắng hay đợi nắng về?|Stoves heat up only in the sunbeam. Follow it, or wait for it?
Quán Soi Gương|Mirror Kitchen
Thứ bên này cần nằm hết ở bên kia. Đưa gì qua gương trước?|All you need is on the other side. What crosses first?
Rễ Cây Đa|Banyan Roots
Rễ đa bịt lối cũ, mở lối mới. Đường nào còn thông?|Roots close old paths and open new ones. Which way is clear?
Rễ mọc bên trên|Roots up top
Rễ mọc bên dưới|Roots below
Rễ bò lệch|Crooked roots
Nguyệt Thực|Lunar Eclipse
Trăng tối xong là cổng bếp đổi góc. Nhảy cổng hay đi bộ vòng?|After each eclipse the portals move. Jump, or walk around?
Đêm Giao Thừa|New Year's Eve
Ca cuối năm. Cả xóm đổ ra ăn, không ai chịu về ngủ.|The last shift of the year. Everyone is out and nobody is going to bed.
Chợ Hoa Một Chiều|One-Way Flower Market
Chợ đông, chỉ đi một chiều. Mỗi vòng chợ tay mang được gì?|Crowded and one-way only. What do you carry each lap?
Cả Họ Kéo Tới|The Whole Family
Khách tới từng đợt, cả bàn gọi cùng một món. Dồn mẻ nào trước?|Waves of guests, one dish per table. Which batch first?
CẢ HỌ TỚI!|FAMILY'S HERE!
Đợt tới|Next wave
Múa Lân Xuyên Bếp|Lion Dance
Lân dài chạy vòng số 8. Vượt trước đầu hay theo sau đuôi?|A long lion runs in a figure 8. Cross ahead or follow the tail?
Ba Nồi Cả Xóm|Three Pots for All
Cả xóm chung ba cái nồi giữa sân. Ai được nấu trước?|The whole street shares three pots. Who cooks first?
Truyền Miệng|Word of Mouth
Phiếu chỉ hiện 4 giây! Ai ghi món thì la to cho hai bếp nghe.|Tickets show for 4 seconds! Shout the orders to both kitchens.
Pháo Hoa Nửa Đêm|Midnight Fireworks
Phố xe, sông, băng, băng chuyền: luật đổi 4 lần. Giữ được nhịp?|Traffic, river, ice, conveyors: 4 sets of rules. Can you keep up?
Phố xe|Traffic
Sông|River
Hồ băng|Ice lake
Băng chuyền|Conveyors
Gánh Xiếc Về Làng|Village Circus
Rạp dựng giữa sân đình: bạt nhún, bóng lăn, đèn tắt là hết hồn.|A tent on the village green: trampolines, rolling balls and scary blackouts.
Nhún Một Cái!|Just One Bounce!
Ba tấm bạt, ba chỗ đáp. Nhún tấm nào trúng bàn đang réo?|Three trampolines, three landings. Which one reaches the shouting table?
Kho Trong Lồng Cọp|Pantry in the Tiger Cage
Vào lồng bên trái, ra bên phải, vòng rất xa. Ai ở trong chuyền ra?|In on the left, out on the right, a very long way. Who stays inside?
Bóng Quanh Sân Khấu|Balls Round the Stage
Bưng món nhún qua đầu bóng được boa thêm. Chờ bóng tới hay đi liền?|Bounce a dish over a ball for a bonus. Wait for one, or go?
Khán Đài Hai Tầng|Two-Level Stands
Trên nấu xôi, dưới nướng thịt, tầng nào cũng gọi cả hai. Đổi sao?|Sticky rice above, grill below, and both levels want both. How to trade?
Tắt Đèn Là Bóng Lăn|Lights Out, Balls Roll
Đèn phụt tắt là bóng lăn xuống. Lo xong việc gì trước khi tối?|When the lights go out, the balls roll. What gets done first?
Đêm Diễn Ba Vòng|Three-Ring Show
Cả đoàn gọi một món! Dồn hết về vòng nào, ai canh hai vòng kia?|The whole troupe wants one dish! Which ring, and who minds the rest?
Mở hết rèm|All curtains open
Kéo rèm hai bên|Side curtains shut
Kéo rèm giữa|Middle curtain shut
Tiệc Dưới Thủy Cung|Undersea Feast
Long Vương mở tiệc: nước đẩy, bong bóng bay, cá bơi ngang bếp.|The Dragon King's party: currents, bubbles, fish in the kitchen.
Hai Làn Nước Xoáy|Two Whirlpools
Làn ngoài xoáy phải, làn trong xoáy trái. Bước vào làn nào?|The outer ring spins right, the inner spins left. Which do you take?
Vào lồng bên phải, ra bên trái, vòng rất xa. Ai ở trong chuyền ra?|In on the right, out on the left, a very long way. Who stays inside?
Tới phòng |Go to room 
Đồng đội đang lo phần còn thiếu, chờ chút...|Your team is on the missing part, one moment...
Chủ phòng đã dừng ván này.|The host ended this round.
BẠN|YOU
Bot Mắm|Bot Sauce
Bot Muối|Bot Salt
Bot Ớt|Bot Chili
Bot Chanh|Bot Lime
Có kẻ trộm đồ! Bấm GỌI hoặc chạy lại gần để đuổi|A thief! Press CALL or run up close to chase it off
Làn ngoài xoáy trái, làn trong xoáy phải. Bước vào làn nào?|The outer ring spins left, the inner spins right. Which do you take?
Đàn Cá Đi Ngang|Fish Crossing
Chờ đàn cá bơi qua, hay vòng ra bong bóng bay qua đầu nó?|Wait for the fish, or take a bubble over them?
Triều Lên Triều Xuống|Tide In, Tide Out
Triều rút đưa món ra bàn, triều dâng đưa đồ về bếp. Thả gì đây?|Low tide carries food out, high tide brings things back. What do you drop in?
Triều rút|Tide out
Triều dâng|Tide in
Bốn Vỏ Ốc|Four Shells
Người bay theo vòng, đồ chui ống tắt. Ở yên hay bay theo món?|You fly in a loop, food takes the tube. Stay, or fly with it?
Vực San Hô|Coral Canyon
Đường sáng ngược dòng, đường tối giấu xoáy. Bưng món đi lối nào?|The bright path runs upstream, the dark one hides whirlpools. Which way?
Yến Tiệc Long Vương|The Dragon King's Banquet
Đoàn rước cắt đôi điện, nước lúc dồn lúc rẽ. Dọn mâm ra trước đi!|A parade splits the hall and the water keeps turning. Get the food out early!
LONG VƯƠNG RƯỚC KHÁCH!|ROYAL PARADE!
Đoàn rước|Parade
Nước dồn vào giữa|Water flows in
Nước rẽ hai bên|Water flows out
Rừng Khỉ Đền Cổ|Monkey Temple Jungle
Quán mở giữa rừng già. Đĩa nào bỏ quên là khỉ xơi.|A kitchen deep in the jungle. Forget a plate and the monkeys eat it.
Khỉ Rình Quán|Sneaky Monkeys
Khỉ rình đĩa bỏ quên trên quầy. Ai bưng, ai canh?|Monkeys want the plates you forget. Who serves, who guards?
Cầu Dây Leo|Vine Bridges
Cầu dây leo chỉ chịu vài lượt chân. Đi cầu nào, hay ném qua vực?|The vines hold only a few crossings. Which bridge, or throw across?
Suối Thần|Sacred Stream
Suối xiết chảy sang trái. Cầm đồ băng qua thì lệch mấy ô?|A strong stream flows left. How far will you drift?
Suối xiết chảy sang phải. Cầm đồ băng qua thì lệch mấy ô?|A strong stream flows right. How far will you drift?
Cửa Đá Đền Cổ|Stone Temple Door
Đĩa khoá sau cửa đá. Ai đứng phiến đá, ai chuyền đĩa qua khe?|The plates are behind a stone door. Who stands on the slab, who passes them out?
Bầy Khỉ Đại Náo|Monkey Mayhem
Ba con khỉ, một cái loa. Bấm GỌI đúng lúc là cả bầy bỏ chạy.|Three monkeys, one loud voice. CALL at the right time and they all run.
Lễ Hội Trăng Rừng|Jungle Moon Festival
Bè đổi bến, khỉ đổi chỗ rình. Nồi lẩu nằm bên nào?|The rafts move and so do the monkeys. Which side has the hotpot?
Bè bến trên|Raft up top
Bè bến dưới|Raft below
Trạm Vũ Trụ Phở|Pho Space Station
Quán xa nhất Việt Nam: đồ ném bay gấp đôi, cửa khoang tự đóng mở.|The farthest Vietnamese kitchen: throws fly twice as far, doors have a mind of their own.
Ném Qua Khoảng Không|Throw Across the Void
Ở đây ném xa gấp đôi. Ai đứng bên kia chụp?|Throws go twice as far here. Who catches on the other side?
Cửa Khoang Thở|Breathing Doors
Cửa mở theo nhịp, hai cửa lệch giờ nhau. Đi cửa nào kịp?|Two doors open on different beats. Which one can you make?
Robot Lau Sàn|Floor Robots
Sàn mới lau trơn như đổ mỡ. Robot có nhường đường không?|Freshly mopped and very slippery. Will the robots give way?
Khoang Đệm|The Airlock
Hai cửa không bao giờ mở cùng lúc. Canh nhịp mà qua khoang giữa.|The two doors are never open together. Time your way through.
Mưa Sao Băng|Meteor Shower
Sao băng rơi thẳng hai cột. Đứng giữa hay nép hai bên?|Meteors fall in two columns. Stand between them or hug the sides?
Tiệc Trạm Cuối|Last Station Party
Hai cầu nối thay nhau đóng. Nước dùng ném không được, ai bưng qua?|Two bridges take turns closing. You cannot throw broth, so who carries it?
Đồi Cát Mũi Né|Mui Ne Dunes
Quán giữa đồi cát bay: chân thì lún, xe jeep thì vòng, gió thì đổi chiều.|A kitchen in the dunes: soft sand, circling jeeps, turning winds.
Cát Lún|Soft Sand
Cát lún thì lội rất chậm, chỉ có mấy lối ván. Nhường nhau đi, hay ném qua?|Sand is slow and planks are few. Take turns, or throw across?
Vòng Đua Jeep|Jeep Circuit
Bếp nằm giữa đường đua. Xe chạy xuôi rồi lại chạy ngược. Nghe còi thì nép vào đâu?|The kitchen is inside the track, and jeeps go both ways. Where do you hide?
Gió Đổi Chiều|Changing Wind
Gió ra thì bưng món, gió vào thì gom đĩa. Đi ngược gió làm chi?|Serve when it blows out, collect plates when it blows in. Why fight it?
Cồn Cát Trôi|Drifting Dunes
Lối qua cồn cứ đổi chỗ. Chạy vòng theo lối, hay chuyền qua quầy?|The way across keeps moving. Follow it, or pass over the counter?
Lối trên|Upper path
Lối giữa|Middle path
Lối dưới|Lower path
Bão Cát|Sandstorm
Bão tới là mù mịt. Nhớ sẵn thớt ở đâu, bàn ở đâu chưa?|You cannot see in the storm. Remember where the boards and tables are?
Hoàng Hôn Trên Đồi|Sunset on the Dunes
Từng đoàn jeep đổ khách. Cát lún, gió lùa: chia lối làm sao?|Jeeps full of guests, soft sand, strong wind. How do you split up?
ĐOÀN JEEP TỚI!|JEEPS ARE HERE!
Đoàn tới|Convoy
Phố Cổ Hội An|Old Town Hoi An
Quán bên sông Hoài: nước lên tới bàn, đèn trôi trước cửa, món nào cũng có giờ vàng.|By the Hoai river: water at the tables, lanterns at the door, a golden hour for every dish.
Nước Lên Phố|Water in the Street
Nước lên thì lội chậm. Đi trên ván, hay bưng xong trước khi nước tới?|Wading is slow. Use the planks, or serve before the water comes?
Giờ Vàng|Golden Hour
Món đang vàng ăn gấp đôi. Làm món vàng, hay làm theo khách?|The golden dish pays double. Cook that, or follow the orders?
Thuyền Chở Mâm|Food by Boat
Cầu thì xa. Bưng mâm vòng qua cầu, hay gửi thuyền? Đĩa đi thuyền được thưởng thêm.|The bridge is far. Walk it over, or send it by boat for a bonus?
Đêm Rằm Tắt Điện|Full Moon, Lights Off
Hoa đăng soi tới bàn nào, bưng ra lúc đó ăn thêm. Bưng ngay, hay chờ đèn?|Serve a table while a lantern lights it for extra. Now, or wait?
Triều Cường|Spring Tide
Nước dâng hai nấc, ngập sâu chỉ còn ba lối ván. Rửa đĩa lúc nào?|The water rises twice and leaves three planks. When do you wash up?
Ngập sâu|Deep water
Hội Hoa Đăng|Lantern Festival
Đoàn thuyền đổ khách, nước lên, món vàng đổi liên tục. Ai coi món nào?|Boats of guests, rising water, changing golden dishes. Who watches what?
ĐOÀN THUYỀN TỚI!|BOATS ARE HERE!
Thuyền tới|Boats
Sài Gòn Không Ngủ|Sleepless Saigon
Quán đèn sáng thâu đêm: khách ngồi, đơn giao nổ liên hồi, xe chạy trước cửa.|Open all night: full tables, nonstop deliveries, traffic at the door.
Đơn Giao Tới Rồi|Delivery Time
Đơn giao trả đậm nhưng phải đủ gói. Gom đơn trước, hay lo khách ngồi?|Deliveries pay well but must be complete. Pack first, or serve the tables?
Giờ Tan Tầm|After Work Rush
Đèn xanh là xe tràn qua cả phố. Luồn lách, ném qua, hay chờ đèn đỏ?|Green light and the street fills up. Weave, throw, or wait for red?
Chung Cư Cũ|Old Apartments
Bếp lầu trên, khách lầu dưới. Thả giỏ xuống, hay tự chạy cầu thang?|Kitchen upstairs, guests downstairs. Drop a basket, or take the stairs?
Mưa Bất Chợt|Sudden Rain
Vỉ nướng nằm ngoài hiên, mưa là tắt. Nướng dồn lúc tạnh hay chờ ngớt mưa?|The grill is outside and rain puts it out. Grill ahead, or wait?
Thang Cuốn|Escalators
Hai băng thang cuốn chạy ngược nhau. Đi xuôi dòng, bàn nào sáng đèn vàng thì bưng trước!|Two escalators run opposite ways. Ride along, and serve the golden tables first!
Đếm Ngược Giao Thừa|New Year Countdown
Cả phố đổ ra xem pháo hoa. Khách ngồi, đơn giao, dòng xe: ai lo cửa nào?|Everyone is out for the fireworks. Tables, deliveries, traffic: who takes what?
ĐOÀN XEM PHÁO HOA!|FIREWORKS CROWD!
Căng Tin Giờ Ra Chơi|School Canteen
Trống vừa điểm, cả lớp ùa xuống. Bưng cùng lúc cho cả bàn, đừng để bạn nào ngồi nhìn.|The drum beats and the whole class rushes in. Serve each table together so nobody just watches.
Bưng Cả Bàn|Serve the Whole Table
Dọn đủ cả bàn trong 12 giây thì ăn thêm. Bưng liền, hay gom rồi bưng một lượt?|Serve a full table within 12 seconds for extra. One by one, or all at once?
Trống Ra Chơi|Recess Drum
Trống điểm là cả lớp ùa xuống. Lúc vắng thì nấu sẵn món gì?|The drum brings the whole class. What do you cook while it is quiet?
TÙNG TÙNG! RA CHƠI!|RECESS TIME!
Ra chơi|Recess
Bóng Lăn Qua Sân|Ball in the Yard
Sân giữa đang đá bóng. Ném qua đầu tụi nhỏ, hay canh lúc bóng lăn xa?|Kids play football in the yard. Throw over them, or wait for the ball to roll away?
Hành Lang Mới Lau|Freshly Mopped Hall
Lối vừa lau thì trơn, lối khô thì xa. Lướt nhanh hay đi chắc?|The wet way is slippery, the dry way is long. Slide or walk?
Lau hành lang giữa|Mopping the middle
Lau hai đầu|Mopping both ends
Cửa Sổ Căng Tin|Canteen Window
Bếp trong, sân ngoài, đưa món qua ô cửa cho khỏi chạy vòng. Ai xếp món, ai đứng ngoài bưng?|Kitchen inside, yard outside: pass dishes through the window to save the walk. Who plates, who serves?
Liên Hoan Bế Giảng|End-of-Year Party
Bữa cuối năm học: bàn lớn, bóng lăn, trống giục. Món nào nấu trước cho kịp cả bàn?|Last day of school: big tables, rolling balls, drums. What do you cook first?
Phà Qua Sông|River Ferry
Bếp nằm trên phà. Bên này sông gọi món, bên kia sông chờ sẵn, lỡ chuyến là lỡ bữa.|The kitchen is on the ferry. Both banks are ordering, and a missed stop is a missed meal.
Phà Rời Bến|Cast Off
Khách trên bờ gọi trước, phà cập bến mới đưa được. Bến tới cần gì?|They order early, but you can only serve when docked. What does the next stop need?
Bếp Giữa Boong|Kitchen Amidships
Bếp nằm giữa, hai bờ hai đầu. Ai giữ mạn trái, ai giữ mạn phải?|Kitchen in the middle, a bank at each end. Who takes which side?
Dừa Lăn Trên Boong|Rolling Coconuts
Phà chở dừa, dừa lăn khắp boong. Băng qua lúc nào để kịp cập bến?|Coconuts roll all over the deck. When do you cross to make the stop?
Băng Tải Hai Mạn|Two-Sided Conveyor
Hai băng tải chở món ra hai mạn phà. Thả món lúc nào là vừa cập bến?|Belts carry food to both sides. When do you load them to arrive on time?
Phà Đêm Sương|Foggy Night Ferry
Đêm trên sông chỉ có mấy ngọn đèn. Nhớ đường ra mạn phà chưa?|Only a few lamps on the river. Remember the way to the side?
Chuyến Phà Về Tết|Ferry Home for Tet
Cả bến về quê ăn Tết: trên phà đông, hai bờ còn gọi với. Chia người sao đây?|Everyone is going home for Tet: a full ferry and two busy banks. Who goes where?
KHÁCH LÊN PHÀ!|BOARDING!
Khách lên|Boarding
Buôn Làng Bên Bếp Lửa|Highland Hearth
Bếp ở đây đốt củi. Lửa tàn là món nằm im, ai rảnh tay thì vác một khúc về.|These stoves burn wood. When the fire dies, cooking stops, so carry a log when your hands are free.
Nhóm Bếp Sáng Sớm|Early Morning Fire
Khúc củi chỉ cháy một lúc. Ai canh lửa, ai canh khách?|A log only burns for a while. Who minds the fire, who minds the guests?
Đống Củi Bên Suối|Woodpile by the Stream
Củi nằm bên kia suối, ngay chỗ khách ngồi. Bưng món qua rồi, về tay không hay vác một khúc?|The wood is across the stream, by the guests. Serve, then come back with a log?
Máng Tre Trôi Củi|Bamboo Log Flume
Củi trôi theo máng tre, trôi tới đâu vớt tới đó. Đón ở đầu máng hay chờ cuối máng?|Logs float down the bamboo flume. Catch them at the start or the end?
Voi Qua Buôn|Elephants in the Village
Voi thong thả đi ngang giữa bếp và đống củi. Chờ voi qua, hay lấy dư củi từ trước?|Elephants stroll between the stoves and the wood. Wait, or stock up first?
Đêm Cồng Chiêng|Night of the Gongs
Đêm trong buôn chỉ có ánh lửa bếp. Để bếp tắt là tối om, giữ lửa ở đâu?|Firelight is all you have tonight. Which stove do you keep alive?
Lễ Hội Nhà Rông|Longhouse Festival
Cồng nổi lên, cả buôn kéo về nhà rông. Tám bếp lửa, một đống củi: chia tay sao cho kịp?|The gongs call the whole village. Eight fires, one woodpile: how do you split up?
CỒNG NỔI LÊN!|THE GONGS!
Buôn kéo tới|Villagers
`;
  for (const l of T.split('\n')) { const i = l.indexOf('|'); if (i > 0) DM.EN.set(l.slice(0, i), l.slice(i + 1)); }
  if (typeof module !== 'undefined') module.exports = DM;
})(typeof window !== 'undefined' ? window : globalThis);
