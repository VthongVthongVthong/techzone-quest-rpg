// ============================================================================
// TECHZONE QUEST — SEMANTIC VERSION CHANGELOG (0.1.0 -> 0.1.8)
// Auto-displays once per new version and marks as seen in Supabase DB!
// ============================================================================
(function () {
  'use strict';

  const APP_VERSION = '0.29.3';

  const APP_CHANGELOG = [
    {
      version: '0.29.3',
      date: '08/12/2026',
      title: '✨ Hiệu Ứng Fade Mượt Khi Ra/Vào Ban Công & Chuyển Tầng (Không Tính Vùng Cầu Thang)!',
      badge: 'MỚI NHẤT',
      items: [
        { tag: 'FADE BAN CÔNG MƯỢT', text: '✨ Chỉ kích hoạt chế độ ngắm Ban Công khi nhân vật thực sự bước qua cửa kính ra sàn Ban Công (`B`/`O`, **loại trừ hoàn toàn khu vực cầu thang / thang cuốn / thang máy**) kèm **hiệu ứng cross-fade mờ dần mượt mà** khi ẩn/hiện Tầng Trệt và Ban Công tầng trên!' }
      ]
    },
    {
      version: '0.29.2',
      date: '08/12/2026',
      title: '🌿 Ẩn Hoàn Toàn Tầng Trệt Khi Bước Ra Ban Công — Mở Rộng Sân Vườn Xanh Mát Phía Dưới!',
      items: [
        { tag: 'BAN CÔNG THOÁNG ĐẸP', text: '🌿 Khi nhân vật bước ra **Ban Công ngoài trời**, toàn bộ **Tầng Trệt (và các tầng dưới)** được ẩn hoàn toàn — thay bằng **thảm cỏ sân vườn xanh mát + lối đi lát đá trải rộng xuống tận mép dưới màn hình**, ngắm bạn bè dưới sân cực tự nhiên!' }
      ]
    },
    {
      version: '0.29.1',
      date: '08/12/2026',
      title: '🔧 Fix Triệt Để Lỗi Bấm Tầng Thang Máy Không Chạy (`closeModal` Null Guard khi chưa mở modal nội thất)!',
      items: [
        { tag: 'FIX THANG MÁY', text: '🛗 Khắc phục triệt để lỗi `TypeError: Cannot read properties of null (reading classList)` tại `closeModal` / `closeHomeFurnitureModal` khi nhấn chọn tầng trên bảng phím thang máy mới — thang máy giờ đóng cửa, chạy xuyên tầng & mở cửa mượt 100% cả chiều lên lẫn chiều xuống!' }
      ]
    },
    {
      version: '0.29.0',
      date: '08/12/2026',
      title: '⚖️ Cân Bằng Toàn Diện Hệ Thống Xu & XP Chống Lạm Phát (Toàn Bộ Trò Chơi, Nông Trại, Câu Cá, Gym, Đỉnh Tuyết & Tương Tác — Giữ Nguyên 100% Thưởng Học Code/Đánh Quái/Boss)!',
      items: [
        { tag: 'CHỐNG SPAM & LẠM PHÁT', text: '⚖️ Bổ sung cơ chế **chống lạm phát mềm theo cửa sổ 10 phút** (`100%` dưới 150 Xu → `50%` từ 150–260 Xu → `25%` trên 260 Xu, không áp dụng cho thu hoạch nông trại/câu cá và không ảnh hưởng thưởng học code) + **cooldown 60 giây** và tối thiểu 15 giây chơi thật cho Đạp Vịt, Xe Đụng, Trượt Băng, Cáp Treo & các trò cảm giác mạnh!' },
        { tag: 'MINIGAME THEO KỸ NĂNG', text: '🎮 Cân chỉnh lại thưởng Xu & XP cho toàn bộ **SGU Land** (*Chém Trái Cây, Đập Bug, Bắn Bóng, Bóng Rổ, Audition, Đấm Đo Lực, Cờ Vua/Caro/Oẳn Tù Tì*), **Đỉnh Tuyết** (*Trượt Tuyết, Flappy Hero*) & **Phòng Gym 5 máy**: điểm thấp chỉ nhận khuyến khích (`1–3 Xu`), chơi giỏi nhận đều đặn **`10–24 Xu` & `10–24 XP`**!' },
        { tag: 'NÔNG TRẠI, CÂY & CÂU CÁ', text: '🌾🐟 Cân bằng giá bán **6 loại Nông Sản (`18–68 Xu`, thu hoạch trả `+1 hạt` chống nhân bản hạt vô hạn)**, **4 Cây Lớn (`16–48 Xu/vụ`)**, **12 loài Cá (`8–115 Xu`)** và cooldown XP cho tương tác nội thất (`45s`, `+3 XP`) & Nhà Pet (`60s`, `+4/+6 XP`)!' }
      ]
    },
    {
      version: '0.28.3',
      date: '08/12/2026',
      title: '🧹 Gỡ Toàn Bộ Nút Tắt "Trệt / T1 / T2 / Cửa Sổ 1P" Trên Thanh UI Trong Nhà — Tương Tác 100% Trực Tiếp Trong Game!',
      items: [
        { tag: 'UI TRONG NHÀ SIÊU GỌN', text: '🧹 Gỡ hoàn toàn các nút nhảy tầng (**Trệt / T1 / T2 / T3**) và nút tắt **🪟 Cửa Sổ 1P / Ngắm Cửa Sổ** khỏi thanh công cụ trong nhà (cả khi ở nhà mình lẫn thăm nhà bạn và trong góc nhìn cửa sổ) — mọi thao tác lên/xuống tầng & ngắm cảnh đều tương tác thật trực tiếp trên cầu thang, thang cuốn, thang máy, cửa sổ và lan can Ban Công!' }
      ]
    },
    {
      version: '0.28.2',
      date: '08/12/2026',
      title: '🏠 Ẩn Ban Công & Sân Vườn Tầng Trên Khi Ở Tầng Trệt • 🛗 Tự Động Thu Hồi Thang Máy/Thang Cuốn Bản Cũ & Đồng Bộ Tầng Chính Xác!',
      items: [
        { tag: 'TẦNG TRỆT GỌN SẠCH', text: '🏠 Khi đứng ở **Tầng Trệt** (hoặc tầng khác), phần **Ban Công & Sân Vườn nhìn xuống của các tầng trên được ẩn hoàn toàn** — chỉ hiện rõ rực rỡ khi bạn bước lên đúng tầng có Ban Công!' },
        { tag: 'THANG MÁY ỔN ĐỊNH', text: '🛗 Tự động thu hồi các mục thang máy/thang cuốn đặt rời bản cũ về kho (tránh xung đột) và luôn xác định tầng hiện tại chuẩn theo vị trí nhân vật khi mở bảng chọn tầng thang máy!' }
      ]
    },
    {
      version: '0.28.1',
      date: '08/12/2026',
      title: '🎯 Chọn Vị Trí Ném Banh Cho Pet Ngay Trên Bản Đồ • 🐾 Pet Chạy Tới Chỗ Banh Nhặt Banh Rồi Mang Về Đúng Chỗ Chủ Dù Bạn Đi Bất Kỳ Đâu!',
      items: [
        { tag: 'NGẮM NÉM BANH', text: '🎯 Khi bấm **Ném Banh** từ menu tương tác Pet, game chuyển sang **chế độ chọn điểm ném ngay trên bản đồ** có **đường cong ngắm parabol + vòng tâm ngắm pixel** — chạm/click vào bất kỳ vị trí nào bạn muốn để ném banh bay tới đúng chỗ đó (bấm `Esc` hoặc `✖ Hủy` để thoát)!' },
        { tag: 'NHẶT & MANG VỀ', text: '🐾 Sau khi banh bay ra, **Pet sẽ không bị dịch chuyển theo chủ mà chạy thẳng tới đúng vị trí quả banh** dù bạn di chuyển đi bất kỳ đâu trên bản đồ — tới nơi **Pet nhặt ngậm banh vào miệng (`🐾 Mang về!`) rồi tự chạy đuổi theo vị trí mới nhất của bạn để trả banh tận tay + cộng XP trưởng thành**!' }
      ]
    },
    {
      version: '0.28.0',
      date: '08/12/2026',
      title: '🏢 Toàn Bộ Các Tầng Trong 1 Zone 91 Thật (Đi Cầu Thang Bộ / Thang Cuốn Liên Tục Không Tele) • 🛗 Thang Máy Đóng/Mở Cửa & Chạy Xuyên Tầng Trực Tiếp Ngoài Game Chính • ✋ Gộp Dời Nhà, Gara, Nhà Pet, Ruộng 7×7 Vào Nút Di Chuyển!',
      items: [
        { tag: 'ĐA TẦNG 1 ZONE THẬT', text: '🏢 Gộp tất cả các tầng (**Tầng Trệt → Tầng 1 → Tầng 2 → Tầng 3**) vào **cùng 1 bản đồ Zone 91 duy nhất**! Nhân vật bước đi thật từng bậc trên **🪜 Cầu Thang Bộ** hoặc lướt nhanh trên **🎢 Thang Cuốn 2 Chiều** (**bỏ hoàn toàn tele / chuyển zone**) — tầng cũ tự làm mờ dần và tầng mới tự sáng lên theo bước chân, hỗ trợ cả click chuột tự leo thang sang tầng khác!' },
        { tag: 'THANG MÁY NGOÀI GAME', text: '🛗 Khi bật **Thang Máy Kính** trong Decor, bước vào thang chỉ mở **bảng phím số tầng gọn ở góc màn hình** — bấm số tầng xong bảng tự đóng để bạn xem trực tiếp ngoài màn hình game chính: **cửa sắt kính đóng sập trước mặt nhân vật → buồng thang máy kính chở nhân vật chạy dọc trục xuyên các tầng kèm đèn LED & chuông → cửa tự mở ra tại tầng đích**!' },
        { tag: 'DI CHUYỂN TOÀN VƯỜN', text: '✋ Gộp chức năng dời ruộng vào ngay nút **`✋ Di Chuyển`** ngoài Khu Vườn (bỏ nút Dời Ruộng rời) — nay cho phép **chạm trực tiếp hoặc chọn nhanh trên thanh công cụ để di chuyển tự do 🏠 Ngôi Nhà, 🚘 Xưởng Gara, 🐾 Nhà Cho Pet, 🌾 Ruộng Lúa 7×7 (giữ 100% cây), 🌳 Cây Lớn và mọi đồ ngoại thất** kèm khung xem trước diện tích thật!' }
      ]
    },
    {
      version: '0.27.1',
      date: '08/12/2026',
      title: '🐾 Tương Tác Pet Trực Tiếp Ngoài Bản Đồ (Như Tương Tác Bạn Bè) • 🥣 Phải Mua Đồ Ăn (Trừ Số Lượng) & Mua Banh Mới Chơi Được • 🏡 Khay Thức Ăn Tự Động Tại Nhà Pet Cho Pet Tự Ăn Theo Thời Gian!',
      items: [
        { tag: 'TƯƠNG TÁC NGOÀI MAP', text: '🐾 Click vào Pet nay mở **bảng chọn gọn kiểu tương tác bạn bè** — bấm phát đóng menu và **tương tác diễn ra trực tiếp ngoài bản đồ chính** (ném banh nảy thật trên đường để Pet chạy đuổi vồ, đặt bát đồ ăn ngay trước mặt Pet, tim bay khi vuốt ve)!' },
        { tag: 'MUA ĐỒ ĂN & BANH', text: '🥣🧶 Thêm **3 loại Đồ Ăn Pet** (*🥣 Hạt Dinh Dưỡng 15 Xu, 🍼 Sữa Tăng Trưởng 20 Xu, 🥫 Pate Cá Hồi 25 Xu*) tại Pet Shop — **bắt buộc phải mua đồ ăn (trừ `-1` mỗi lần cho ăn) và phải mua banh/đồ chơi mới ném banh được** (không tặng sẵn)!' },
        { tag: 'TỰ ĂN TẠI NHÀ PET', text: '🏡 Bổ sung **🥣 Khay Thức Ăn Tự Động ngay tại Nhà Cho Pet** (vẽ bát thức ăn đầy/vơi ngoài vườn kèm số lượng `🥣xN`): bỏ đồ ăn vào khay để **các bé Pet nghỉ ở nhà tự ăn 1 phần mỗi 10 phút (+15 XP Pet/lượt, hoạt động cả khi offline)** và tự lớn lên theo thời gian!' }
      ]
    },
    {
      version: '0.27.0',
      date: '08/12/2026',
      title: '⛽ Hệ Thống Xăng Xe & Trạm Xăng 24/7 • 🔧 Tiệm Độ Tốc Độ, Đổi 8 Màu Sơn & Bảo Dưỡng Rửa Xe (`Zone 79`) • 💩 Hiệu Ứng Xe Bẩn Cũ Dần • 🚘 Gara Gọn Chỉ Gồm Slot/Quản Lý Xe + Mua Mở Rộng Tới 12 Slot!',
      items: [
        { tag: 'XĂNG & TRẠM XĂNG', text: '⛽ Xe máy, mô tô & ô tô nay có **bình xăng thực tế (0–100%)** hiển thị trực tiếp trên thanh HUD góc dưới trái! Khi hết xăng xe chạy rất chậm — ghé **⛽ Trạm Xăng SGU 24/7** (*Nhân Viên Nam*) ở Đại Lộ Nam TP SGU đổ đầy xăng (4–20 Xu) hoặc mua **🛢️ Bình Xăng Dự Phòng (25 Xu)**!' },
        { tag: 'TIỆM ĐỘ & SƠN XE', text: '🔧 Khai trương **Tiệm Độ Xe, Sơn Xe & Bảo Dưỡng SGU (`Zone 79`, đi vào bên trong được!)** tại Đại Lộ Tây-Giữa TP SGU (*Thợ Độ Xe Khôi*): **🎨 Đổi 8 màu sơn xe (`45 Xu`)**, **⚡ Độ Động Cơ 3 Cấp (`90 / 180 / 320 Xu`, +10%→+30% tốc độ + tia lửa ống xả & đèn gầm Neon)** và **🧼 Rửa & Bảo Dưỡng Xe (`25 Xu`, +10 XP)**!' },
        { tag: 'XE BẨN CŨ DẦN', text: '💩 Xe chạy lâu ngày (nhất là trời mưa) sẽ **dính bùn đất, ố màu cũ dần & xì khói** trực tiếp trên sprite xe ngoài đường — mang qua **🔧 Tiệm Bảo Dưỡng SGU** rửa bóng loáng như mới!' },
        { tag: 'MỞ RỘNG SLOT GARA', text: '🚘 Tinh gọn **Gara Xe Nhà Tôi (`Zone 80`)** chỉ gồm **bục đậu xe & Quầy Quản Lý Xe** (bỏ rửa xe/cầu nâng trong gara nhà) + mở bán **➕ Mở Rộng Thêm Slot Gara (`120 Xu/slot`, tối đa 12 slot)** tại Sàn BĐS & Quầy Quản Lý Gara!' }
      ]
    },
    {
      version: '0.26.1',
      date: '08/12/2026',
      title: '🪜 Cầu Thang 2×2 Bước Lên Làm Mờ Chuyển Tầng • 🎢🛗 Bật/Tắt Thang Cuốn & Thang Máy Thay Cầu Thang Trong Decor • 🌿 Fix Ban Công Nhìn Rõ Bạn Bè Dưới Sân • 🏔️ Cáp Treo 1P Thêm Rừng Thông, Làng Tuyết & Thung Lũng Đẹp!',
      items: [
        { tag: 'CẦU THANG & DECOR', text: '🪜 Nâng cấp cầu thang thành **dãy bậc 2×2 có tay vịn** — bước lên/xuống có **hiệu ứng làm mờ tầng hiện tại → chuyển mượt sang tầng kế tiếp**! Khi mua **🎢 Thang Cuốn** hoặc **🛗 Thang Máy**, chúng **thay thế trực tiếp vị trí cầu thang bộ** và bật/tắt ngay trong thanh **🪑 Decor** (không chiếm slot đặt đồ rời)!' },
        { tag: 'BAN CÔNG 2 CHIỀU', text: '🌿 Sửa lỗi đứng trên Ban Công không thấy người chơi phía dưới: mở rộng thêm **4 hàng sân vườn nhìn thẳng xuống dưới lan can** + tối ưu góc camera **Ban Công 1P** giúp thấy rõ bạn bè đang đi dạo, bảng tên & bong bóng chat dưới sân!' },
        { tag: 'CỬA SỔ 1P GỌN ĐẸP', text: '🪟 Ẩn toàn bộ các nút chỉnh Sáng/Chiều/Đêm/Mưa thủ công trên màn hình Cửa Sổ & Ban Công 1P — luôn tự động đồng bộ 100% thời gian & thời tiết thật!' },
        { tag: 'CÁP TREO 1P TUYỆT ĐẸP', text: '🏔️🚡 Nâng cấp cảnh quan **Cáp Treo Đỉnh Tuyết 1P** thêm **3 lớp dãy núi tuyết hùng vĩ, rừng thông, Làng Trượt Tuyết sáng đèn có khói ống khói, mây thung lũng trôi, chim núi, sông băng uốn lượn, 2 trụ tháp thép 3D & Ga Thung Lũng**!' }
      ]
    },
    {
      version: '0.26.0',
      date: '08/12/2026',
      title: '🐱 Pet Trưởng Thành 3 Giai Đoạn (Con → Hơi Lớn → Trưởng Thành) • 🏷️ Đặt Tên Pet Ngay Sau Khi Mua • 🎀 Mua Quần Áo & Banh Đồ Chơi Tương Tác Khi Click Vào Pet • 🪵 Nội Thất Cat Tree, Ổ Nệm & Khay Ăn Cho Pet!',
      items: [
        { tag: '3 GIAI ĐOẠN PET', text: '🐱🐶🐦 Mỗi thú cưng đều lớn dần qua **3 giai đoạn thật** (*Mèo Con → Mèo Nhỡ Hơi Lớn → Mèo Trưởng Thành*; *Cún Con → Cún Nhỡ → Cún Trưởng Thành*; *Chim Non → Chim Chuyền → Chim Trưởng Thành*) với **kích thước lớn dần thật sự trên bản đồ** (`0.74× → 0.92× → 1.12×`) và đồng bộ Realtime!' },
        { tag: 'ĐẶT TÊN PET', text: '🏷️ Ngay sau khi nhận nuôi Pet mới, game tự mở hộp thoại **Đặt Tên Cho Bé Pet** (kèm tên gợi ý đáng yêu *Mochi, Bơ, Nấm, Kem...*), hiện bảng tên ngay trên đầu bé trên bản đồ & Nhà Pet (đổi tên lại bất kỳ lúc nào)!' },
        { tag: 'PHỤ KIỆN & BANH PET', text: '🎀🧶 Mở tab **🎀 Quần Áo & Đồ Chơi Pet** trong Pet Shop: mua **5 phụ kiện đeo trực tiếp lên Pet** (*🧣 Khăn Đỏ, 🎀 Nơ Hồng, 🕶️ Kính Râm, 🧥 Áo Hoodie, 👑 Vương Miện*) & **4 đồ chơi** (*🧶 Banh Len Mèo, 🎾 Banh Tennis, 🪶 Cần Câu Lông Vũ, 🦴 Xương Chút Chít*)! **Click trực tiếp vào Pet trên map** mở **Khu Chơi Pet 16-Bit** để ném banh (bóng nảy ngay trên map!), vuốt ve & cho ăn tăng XP trưởng thành!' },
        { tag: 'CAT TREE & NỘI THẤT PET', text: '🪵🧺🥣 Siêu Thị Nội Thất mở bán thêm **🪵 Cây Leo Mèo Cat Tree 3 Tầng (`115 Xu`)**, **🧺 Ổ Nệm Tròn Cho Pet (`65 Xu`)** và **🥣 Khay Ăn & Sữa Cho Pet (`50 Xu`)** — đặt trong nhà & tương tác trực tiếp giúp Pet tăng XP trưởng thành siêu nhanh!' }
      ]
    },
    {
      version: '0.25.0',
      date: '08/12/2026',
      title: '🎨 Đồng Bộ UI 16-Bit Pixel Cho Showroom Xe, Tiệm Hào Quang & Pet Shop • 🚘 Đi Vào Bên Trong Gara Xe (`Zone 80`) • 🚜 Di Chuyển Ruộng Lúa 7×7 • 🎮 Phòng Game Thuần Giải Trí • 🛝🎡⛱️ Ngoại Thất Cầu Trượt, Đu Quay & Dù Che Nắng!',
      items: [
        { tag: 'UI PIXEL 16-BIT', text: '🎨 Nâng cấp toàn bộ menu **🏎️ Showroom Xe SGU**, **✨ Tiệm Hào Quang** và **🐾 Pet Shop** sang phong cách **16-bit Pixel RPG Cabinet đồng bộ** (nền tối sắc nét, viền pixel vuông, thẻ nổi đổ bóng cứng & nút `arc-px-btn`).' },
        { tag: 'VÀO TRONG GARA', text: '🚘 Mở không gian bên trong **Xưởng Gara Xe (`Zone 80` — `18×12` Gia Đình / `22×14` Siêu Gara VIP)**: đi thẳng cửa gara bước vào bên trong xem xe đậu trên các bục phát sáng, chạm xe nổ máy lái ngay, dùng **🧰 Tủ Đồ Nghề**, **🔧 Cầu Nâng Bảo Dưỡng (+6 XP)** & **🚿 Khu Rửa Xe (+10 XP)**!' },
        { tag: 'DỜI RUỘNG LÚA', text: '🚜 Thêm nút **🚜 Dời Ruộng** ngay trên thanh công cụ Khu Vườn: xem khung xem trước `7×7` và chạm bãi cỏ trống bất kỳ để **di chuyển toàn bộ Ruộng Lúa** — **bảo toàn 100% cây đang trồng & trạng thái tưới nước**!' },
        { tag: 'PHÒNG GAME & NGOẠI THẤT', text: '🎮 Bỏ hoàn toàn mục xem code đồ án / ngồi code trong **Phòng Game & PC Gaming RGB**, thay bằng kho **game giải trí 16-bit** (*Chém Trái Cây, Flappy Hero, Bắn Bóng Bay, Ném Bóng Rổ, Audition*)! Mở bán thêm 3 ngoại thất chơi được thật: **🛝 Cầu Trượt Sân Vườn (`120 Xu`)**, **🎡 Đu Quay Xích Đu (`145 Xu`)** và **⛱️ Dù Che Nắng 4 Màu (`75 Xu`)**!' }
      ]
    },
    {
      version: '0.24.1',
      date: '08/12/2026',
      title: '🐾 Fix Lớp Vẽ Pet Đứng Trên Nhà Pet • ⛸️ Fix Hiện Nhân Vật Đang Trượt Băng + Giày Trượt 16-Bit • 🏔️ Mở Rộng Thung Lũng Tuyết Phải (`58×32`) & Cabin Cáp Treo Kính Lớn Thấy Nhân Vật Bên Trong!',
      items: [
        { tag: 'NHÀ CHO PET', text: '🐾 Sửa thứ tự lớp vẽ **Nhà Cho Pet** (cùng Ban Công & Gara xe) để **Pet luôn hiển thị nổi phía trên/trước Nhà Pet** — không còn bị mái hay tường nhà đè lên Pet!' },
        { tag: 'TRƯỢT BĂNG', text: '⛸️ Sửa lỗi ẩn nhân vật khi **Trượt Băng Tự Do** tại Đỉnh Tuyết SGU: giờ **hiển thị đầy đủ nhân vật (skin, hào quang, tên, biểu cảm) đi giày trượt băng 16-bit** lướt mượt & nhảy xoay 360° ngay trên hồ băng!' },
        { tag: 'THUNG LŨNG & CÁP TREO', text: '🏔️🚡 **Mở rộng khu vực thung lũng sườn núi tuyết mé bên phải lên `58×32` ô** (rộng gấp 2.4 lần, thêm suối băng, rừng thông, 2 trụ tháp thép & **Ga Thung Lũng Tuyết 480m**) + **nâng cấp Cabin Cáp Treo kính lớn `68×50` px chứa và hiển thị rõ avatar của bạn & bạn bè ngồi bên trong cabin**!' }
      ]
    },
    {
      version: '0.24.0',
      date: '08/12/2026',
      title: '🏢 Tầng Trệt → Tầng 1/2/3 & Mua Phòng Ở Mọi Tầng • 🌿 Ban Công Đi Ra Ngoài (Nhìn Thấy Nhau 2 Chiều) • 🛗 Thang Máy Đóng/Mở Cửa & 🎢 Thang Cuốn • 🪟 1P Mode-7 Pixel Thật Đồng Bộ Thời Tiết/Giờ!',
      items: [
        { tag: 'TẦNG & PHÒNG', text: '🏢 Chuẩn hóa tên tầng theo chuẩn Việt Nam (**Tầng Trệt → Tầng 1 → Tầng 2 → Tầng 3**), đi **Cầu Thang Lên/Xuống thật** giữa mọi tầng và mở khóa **mua thêm Phòng Ngủ / Phòng Tắm / Phòng Bếp / Phòng Game riêng lẻ ở TỪNG TẦNG** tại Sàn Bất Động Sản!' },
        { tag: 'BAN CÔNG 2 CHIỀU', text: '🌿 Mua xây thêm **Ban Công Ngoài Trời (`140 Xu/tầng`)** tại tab **Tầng & Ban Công**! Bước thẳng qua cửa kính trượt ra sàn đá Ban Công: **đứng ngoài Ban Công nhìn thấy bạn bè đi dạo dưới sân vườn**, và **người dưới sân vườn cũng nhìn thấy bạn đứng vẫy tay trên Ban Công** theo thời gian thực!' },
        { tag: 'THANG MÁY & CUỐN', text: '🛗🎢 Siêu Thị Nội Thất mở bán **🛗 Thang Máy Kính (`180 Xu`)** và **🎢 Thang Cuốn Tự Động (`150 Xu`)**! Bước vào Thang Máy mở bảng chọn số tầng (`[G] Tầng Trệt → [3] Tầng 3`), xem **hiệu ứng cửa thang máy trượt đóng → buồng thang di chuyển đếm từng tầng kèm chuông → cửa trượt mở ra tầng mới**!' },
        { tag: '1P PIXEL MODE-7', text: '🪟🚡 Nâng cấp **Cửa Sổ / Ban Công Nhà Tôi 1P** và **Cáp Treo Đỉnh Tuyết 1P** lên công nghệ **SNES Mode-7 Pixel Thật** (giống SGU Land): mô phỏng y nguyên từng ô vườn, luống cây, cây lớn, nội thất ngoài trời, Nhà Pet + Pet thật, Gara xe, Hồ băng & bạn bè đang đứng thật trên map — **đồng bộ 100% thời gian (Sáng/Hoàng Hôn/Đêm) & thời tiết (Mưa/Bão/Tuyết)**!' }
      ]
    },
    {
      version: '0.23.0',
      date: '07/12/2026',
      title: '🌱 6 Loại Hạt Giống Nông Sản • 🌳 Trồng Cây Lớn Khắp Vườn • 🚘 Mua Xưởng Gara Xe Cho Nhà • 🏎️ Showroom Xe Hơi, Mô Tô, Xe Máy & Xe Đạp SGU!',
      items: [
        { tag: '6 HẠT GIỐNG MỚI', text: '🌱 Nâng cấp **Sạp Nông Sản Cô Ba** với **6 loại hạt giống ruộng** (*🌾 Lúa Vàng, 🌽 Bắp Ngọt, 🌻 Hoa Hướng Dương, 🍓 Dâu Tây, 🍉 Dưa Hấu Khổng Lồ, 🎃 Bí Ngô Hoàng Kim*) — chọn hạt giống ngay trên thanh dock `[🌱 Gieo Hạt]` & bán toàn bộ nông sản 1 chạm!' },
        { tag: 'TRỒNG CÂY LỚN', text: '🌳 Mở bán **4 loại Hạt Giống Cây Lớn** (*🍎 Cây Táo Đỏ, 🥭 Cây Xoài Cát, 🌸 Cây Anh Đào Cổ Thụ, ✨ Cây Hoàng Kim*) **trồng được ở BẤT KỲ ô cỏ trống nào trong vườn**! Cây lớn thành tán rộng rực trái, bấm vào mở **UI Cây Lớn** để tưới nước x2 tốc độ & thu hoạch trái lặp lại mãi mãi!' },
        { tag: 'XƯỞNG GARA XE', text: '🚘 Thêm tab **🚘 Xưởng Gara** tại **Sàn Bất Động Sản** (*Thầu Xây Dựng Phát*): xây **Xưởng Gara Gia Đình (3 xe — 280 Xu)** hoặc **Siêu Gara Showroom VIP (6 xe — 560 Xu)** ngay cạnh nhà ngoài Khu Vườn — có cửa cuốn đóng/mở, trưng bày xe đậu & UI Rửa Xe (+XP)!' },
        { tag: 'SHOWROOM XE SGU', text: '🏎️ Nâng cấp **Tiệm Phương Tiện (`Zone 96`)** thành **Showroom Xe Kính `22×14` siêu rộng** trưng bày **11 phương tiện** phân theo danh mục: **🚗 Ô Tô Sedan**, **🏎️ Siêu Xe SGU GT (+55% tốc độ)**, **🏍️ Mô Tô PKL & Cyber Neon**, **🛵 Xe Tay Ga Vespa & Xe Gắn Máy**, **🚴 Xe Đạp Thể Thao Carbon**!' }
      ]
    },
    {
      version: '0.22.1',
      date: '07/12/2026',
      title: '🐾 Nhà Cho Pet Thực Tế: Trống Khi Chưa Mua Pet • Cho Pet Nghỉ Ở Nhà (Tự Về Nhà Khi Cất Trong Túi Đồ) Hoặc Đi Theo Chủ!',
      items: [
        { tag: 'NHÀ PET THẬT', text: '🐶 **Nhà Cho Pet ngoài vườn (và khi nhìn từ Cửa Sổ 1P)** nay sẽ **trống hoàn toàn** nếu bạn chưa nhận nuôi Pet ở Pet Shop — không còn hiện thú ảo mặc định!' },
        { tag: 'NGHỈ Ở NHÀ / THEO CHỦ', text: '🏡🚶 Khi đã mua Pet (*Mèo Trắng, Mèo Đen, Cún Sữa, Milo, Chim Vàng Anh*), bạn có thể bấm **🏡 Cất Về Nhà Nghỉ** ngay trong **🎒 Túi Đồ** (hoặc mở **UI Quản Lý Nhà Cho Pet** khi nhấn vào Nhà Pet) để **chính bé Pet thật của bạn tự về chơi & ngủ `Zzz` trước Nhà Pet**, hoặc gọi **🚶 Đi Theo Chủ** bất kỳ lúc nào!' }
      ]
    },
    {
      version: '0.22.0',
      date: '07/12/2026',
      title: '🚡 Đi Cáp Treo 1P (Đợi Bạn Bè) • ⛸️ Khu Trượt Băng Tự Do • 🏔️ Đỉnh Tuyết Lồi Lõm • 🪽 Tách Riêng Tháp Flappy • 🪙 Fix Cộng/Trừ Xu Toàn Game & Tự Tele Cổng Tuyết!',
      items: [
        { tag: 'FIX VÍ XU', text: '🪙 **Sửa triệt để lỗi cộng/trừ Xu**: khắc phục triệt để việc đồng bộ Cloud ghi đè ví Xu cũ — giờ chơi **tất cả các game ở Đỉnh Tuyết, SGU Land, Gym, Câu Cá** đều **cộng Xu ngay & lưu vĩnh viễn**, và **mọi giao dịch mua đồ / nâng cấp nhà / xây tầng / mua cần câu / trò chơi công viên** đều **trừ đúng Xu**!' },
        { tag: 'CÁP TREO 1P', text: '🚡 **Đi Cáp Treo Đỉnh Tuyết thật sự** (tách riêng khỏi Flappy Hero): vào **Phòng Chờ Cáp Treo** đợi bạn bè online lên chung cabin (hoặc bấm **🚀 Khởi Hành Ngay**), chuyển linh hoạt giữa **3P trên bản đồ** và **👁️ Góc Nhìn Thứ Nhất (1P)** trong cabin kính xoay 360° ngắm núi tuyết & cực quang (+25 XP • +20 Xu)!' },
        { tag: 'TRƯỢT BĂNG', text: '⛸️ Khai trương **Khu Vực Trượt Băng Tự Do** (cơ chế lướt mượt như Đạp Vịt!) ngay tại hồ băng lõm phía Tây Đỉnh Tuyết: tự do lướt có quán tính, để lại vệt lưỡi trượt lấp lánh, bấm `Space` **🌀 Xoay Nghệ Thuật 360°** lập combo & bấm `[Q]` tháo giày nhận **+XP & +Xu**!' },
        { tag: 'ĐỊA HÌNH & CỔNG', text: '🏔️ Thiết kế lại **Đỉnh Tuyết SGU (`42×32`) địa hình cao thấp lồi lõm tự nhiên** (3 đỉnh đồi riêng cho *Trượt Tuyết, Tháp Flappy Hero tách riêng, Ga Cáp Treo*, ụ tuyết lồi & thung lũng trũng) + **Fix cổng Nam về TP SGU tự động dịch chuyển ngay** khi đi bộ xuống không cần bấm `Space`!' }
      ]
    },
    {
      version: '0.21.0',
      date: '07/12/2026',
      title: '🪟 Nhấn Cửa Sổ Ngắm Cảnh Góc Nhìn Thứ Nhất (1P) • 🏢 Xây Thêm Tầng Biệt Thự (Lầu 2–4) • 🛏️ Ngủ Giường Phòng Ngủ • ✋ Di Chuyển Nội Thất Mọi Phòng & UI Cho MỌI Vật Dụng!',
      items: [
        { tag: 'CỬA SỔ 1P', text: '🪟 Đứng trong nhà nhấn trực tiếp vào **BẤT KỲ CỬA SỔ NÀO** sẽ chuyển sang **Góc Nhìn Thứ Nhất Full-Screen (1P)** ngắm khu vườn thật (*ruộng lúa, ngoại thất, nhà Pet*), **TP SGU**, **Vòng Quay SGU Land** & **Đỉnh Tuyết SGU** với khung cửa sổ theo cấp nhà & độ cao thay đổi theo từng tầng — kéo/vuốt xoay góc nhìn, đổi *Sáng/Hoàng Hôn/Đêm Sao/Hoa Đào*, khép rèm & zoom ống nhòm!' },
        { tag: 'XÂY THÊM TẦNG', text: '🏢 Mở tab **🏢 Xây Tầng** tại **Sàn Bất Động Sản** (*Thầu Xây Dựng Phát*): mua xây thêm **Tầng 2, Tầng 3 & Tầng 4 (Sky Penthouse)** cho Nhà Phố / Biệt Thự / Dinh Thự — đi **Cầu Thang Lên/Xuống thật** trong nhà, mỗi tầng đặt nội thất riêng & ngoại thất nhà ngoài vườn cũng mọc thêm tầng kính!' },
        { tag: 'DI CHUYỂN & NGỦ THẬT', text: '🛏️✋ Toàn bộ vật dụng đi kèm **Phòng Ngủ (Giường King Size ngủ thật Zzz!), Phòng Tắm Spa, Phòng Bếp, Phòng Game** nay đều là **nội thất thật có thể nhấc lên di chuyển (`✋ Di Chuyển`), xoay 4 hướng hoặc mang lên tầng trên** tự do!' },
        { tag: 'UI MỌI VẬT DỤNG', text: '🎛️ **BẤT KỲ vật dụng nào** trong nhà & sân vườn đều có **Giao Diện UI Tương Tác Riêng**: **🎹 Piano 8 phím đánh nhạc thật**, **🍳 Bếp nấu 4 món/BBQ**, **🛁 Tắm Spa Oải Hương**, **🪞 Gương mở Phòng Skin**, **💻 PC đổi màu LED RGB**, **🧊 Tủ Lạnh chọn đồ uống**, **💡 Đèn đổi 4 màu ánh sáng**, **🐟 Hồ Koi thả cần câu cá** + nút `✋ Di Chuyển Món Này` ngay trong UI!' }
      ]
    },
    {
      version: '0.20.0',
      date: '07/12/2026',
      title: '🏋️ Phòng Gym 5 Máy Tập Thực Tế + Chuẩn Mobile • 🏛️ 7 Kiến Trúc Riêng TP SGU • 🚪 Đi Vào Bên Trong Tất Cả Các Tiệm (Không Gian Riêng Theo Quy Mô)!',
      items: [
        { tag: 'GYM 5 MÁY THỰC TẾ', text: '🏋️ Mở rộng **Phòng Tập Gym SGU (`20×13` ô)** với **5 máy tập đồ họa thực tế chơi được thật**: **🏋️ Olympic Bench Press**, **🦵 45° Leg Press Sled**, **🚴 Spin Bike**, **⛓️ Cable Lat Pulldown** & **🏃 Motorized Treadmill** — mọi game khởi đầu **Dễ & Chậm → tăng dần Khó & Nhanh**, bổ sung **nút cảm ứng Mobile lớn (`≥46px`) + chạm/giữ trực tiếp trên màn hình game**!' },
        { tag: '7 KIẾN TRÚC RIÊNG', text: '🏛️ Vẽ mới hoàn toàn **7 kiến trúc 16-bit riêng biệt** cho TP SGU thay thế khối hộp vuông: **Showroom Kính Siêu Thị Nội Thất**, **Sạp Tre Mái Bạt Chợ Lúa**, **Lò Rèn Ống Khói**, **Nhà Thi Đấu Gym Tạ Khổng Lồ**, **Biệt Điện Cột La Mã BĐS**, **Sở Địa Chính Mái Vòm La Bàn** & **Nhà Gỗ Cảng Cá**!' },
        { tag: '5 KHÔNG GIAN TIỆM', text: '🚪 Ngoại trừ **Sạp Thu Mua Lúa** bán ngoài trời, toàn bộ **5 tiệm TP SGU nay đều đi thẳng vào bên trong được** với **không gian & kích thước riêng tương xứng**: **🪑 Siêu Thị Nội Ngoại Thất (`24×16` siêu rộng)**, **🏛️ Sàn Bất Động Sản (`20×14` có sa bàn Biệt Thự 3D)**, **🗺️ Sở Địa Chính (`18×12` bàn bản đồ 4 hướng)**, **🎣 Tiệm Câu Cá (`18×12` 2 bể cá kính)** & **⚒️ Lò Rèn Công Cụ (`16×12` lò lửa & đe sắt)**!' }
      ]
    },
    {
      version: '0.19.1',
      date: '07/12/2026',
      title: '🎣 Câu Cá Tại Bất Kỳ Hồ Nước Nào • 🐟 Tiệm Cần Câu & Chợ Cá SGU • 🏙️ Mở Rộng Thành Phố SGU Siêu Thoáng (64×40)!',
      items: [
        { tag: 'CÂU CÁ', text: '🎣 Đứng trước **BẤT KỲ HỒ NƯỚC NÀO** trên mọi bản đồ (*2 hồ công viên TP SGU, Hồ Băng Đỉnh Tuyết, Hồ Đạp Vịt SGU Land, Zone 1–6 hay Hồ Cá Koi Nhà Tôi*) sẽ tự hiện nút **🎣 Thả Cần Câu** (hoặc bấm `Space`/`A`) mở minigame **Câu Cá 16-Bit kiểu Stardew** (chờ phao cắn → giữ thanh xanh kéo cá), sưu tầm **12 loài cá** theo vùng & lưu kỷ lục `cm`!' },
        { tag: 'TIỆM CÂU CÁ', text: '🐟 Mở **🎣 Tiệm Dụng Cụ Câu & Chợ Cá SGU** (*Lão Ngư Ông Hải*, góc Đông Bắc TP SGU): bán **4 cấp Cần Câu** (*Cần Trúc 30 Xu → Carbon → Titan → Hoàng Kim*), **3 loại Mồi Câu**, **Bán Cá lấy Xu** và **📘 Sổ Tay Bách Khoa Cá**!' },
        { tag: 'TP SGU 64×40', text: '🏙️ **Mở rộng Thành Phố SGU lên `64×40` ô** siêu rộng rãi với đại lộ 3–4 làn, khoảng thoáng 3 ô giữa mỗi cửa hàng & thêm **2 hồ nước công viên** ngay trong thành phố để câu cá chill!' }
      ]
    },
    {
      version: '0.19.0',
      date: '07/12/2026',
      title: '🏔️ Đỉnh Tuyết SGU Dốc 3 Tầng • 🚡 Trạm Cáp Treo Bay Tuyết • 🎿 Trượt Tuyết Ngang Full-Screen & Đếm Ngược 3-2-1!',
      items: [
        { tag: 'MAP TUYẾT', text: '🏔️ Thiết kế lại **Đỉnh Tuyết SGU (40×30 ô)** có **độ dốc sườn núi 3 tầng rõ rệt theo phương Y** (Thung Lũng → Sườn Dốc Trung Tâm → Tầng Đỉnh Tuyết nối bằng cầu thang đá) và **sườn dốc tuyết hiểm trở mé phải bị rào chắn không cho đi**!' },
        { tag: 'CÁP TREO', text: '🚡 Thay tháp cũ bằng **Trạm Cáp Treo Bay Tuyết (`snow_cable_car`)** với bánh xe cáp xoay & 2 cabin cáp treo đung đưa chạy dọc dây cáp nối xuống sườn núi tuyết bên phải!' },
        { tag: 'FULL SCREEN 3-2-1', text: '🎿🪽 Cả **Trượt Tuyết Đổ Dốc** lẫn **Flappy Hero Tuyết** nay có **Menu Bắt Đầu** → mở **Full Screen toàn màn hình (`100vw × 100vh`)** → **đếm ngược `3 - 2 - 1 - GO!!`**! Riêng Trượt Tuyết đã nâng cấp sang **góc nhìn ngang (di chuyển Lên/Xuống + Nhảy `Space`)** kết hợp Sương Mù (Fog) & Mốc Thời Gian!' }
      ]
    },
    {
      version: '0.18.8',
      date: '07/12/2026',
      title: '🍉 Giảm Nhịp Độ Game Chém Trái Cây • ☕ Dời Tiệm Cà Phê Ra Mặt Tiền Rộng • ❄️ Fix Cổng Đỉnh Tuyết Đi Thẳng Từ Trên Xuống!',
      items: [
        { tag: 'CHÉM TRÁI CÂY', text: '🍉 Làm dịu nhịp độ **Chém Trái Cây 16-Bit** (chuẩn hóa `dt60` chống chạy nhanh trên màn hình 120Hz/144Hz, trái cây bay cao và lơ lửng lâu hơn, giãn nhịp đợt ném để dễ tạo Combo!).' },
        { tag: 'TP SGU', text: '☕ Dời **Tiệm SGU Cà Phê Phố** lên ngay mặt tiền Đại Lộ Nam rộng thoáng (cạnh Tiệm Hào Quang, cửa mở thẳng ra đường lớn) — bước vào & ra siêu dễ!' },
        { tag: 'CỔNG TUYẾT', text: '❄️ Sửa va chạm vòm giữa **❄️ Cổng Đỉnh Tuyết** — giờ đi bộ thẳng từ đại lộ phía trên xuống hay từ dưới lên đều lọt qua cổng lên **Đỉnh Tuyết SGU** mượt mà!' }
      ]
    },
    {
      version: '0.18.7',
      date: '07/12/2026',
      title: '🏰 Nâng Cấp Biệt Thự & Dinh Thự • 🎨 Đổi Màu Mái/Tường • 🚪 Mở Phòng Ngủ/Tắm/Bếp/Game • 🐾 Nhà Pet • 🗺️ Mở Rộng Vườn 4 Hướng + Mở Rộng TP SGU!',
      items: [
        { tag: 'TP SGU LỚN HƠN', text: '🏙️ **Mở rộng Thành Phố SGU (54×34 ô)** thoáng rộng hơn hẳn với 2 khu văn phòng mới: **🏛️ Sàn Bất Động Sản SGU** (*Thầu Xây Dựng Phát* — góc Đông Bắc) & **🗺️ Sở Địa Chính SGU** (*Kỹ Sư Địa Chính Lan* — góc Đông Nam)!' },
        { tag: 'BIỆT THỰ & MÁI', text: '🏰 **Nâng cấp 4 cấp Nhà** (*Nhà Gỗ → Nhà Phố 2 Tầng → Biệt Thự Sân Vườn 8×4 → Dinh Thự Hoàng Gia 8×5*): **cả nhà ngoài vườn lẫn phòng bên trong đều to rộng hơn thật sự** (`16×12` → `28×18` ô), kèm **8 màu mái nhà** & **6 màu tường** đổi tự do!' },
        { tag: 'PHÒNG & NHÀ PET', text: '🚪 **Mở rộng 4 Phòng Chức Năng** nối thẳng vào nhà: **🛏️ Phòng Ngủ (Giường King Size)**, **🛁 Phòng Tắm Spa (Bồn Tắm Bong Bóng tương tác)**, **🍳 Phòng Bếp** & **🎮 Phòng Game RGB**, cùng **🐶 Nhà Gỗ / 🐾 Biệt Thự Pet** ngoài vườn có thú cưng ra chơi & vuốt ve nhận XP!' },
        { tag: 'MỞ VƯỜN 4 HƯỚNG', text: '🌿 **Chọn hướng mở rộng Khu Vườn** (*⬆️ Bắc, ⬇️ Nam, ⬅️ Tây, ➡️ Đông*, tối đa **40×34 ô**) tại Sở Địa Chính SGU — tự động bảo toàn 100% ruộng lúa đang trồng & mọi món ngoại thất đã đặt!' }
      ]
    },
    {
      version: '0.18.6',
      date: '07/12/2026',
      title: '❄️ Ra Mắt Map Mới: ĐỈNH TUYẾT SGU (Không Nhánh Vào Được) • 🎿 Trượt Tuyết Sương Mù (Fog + Mốc) • 🪽 Flappy Hero Tuyết!',
      items: [
        { tag: 'MAP MỚI', text: '❄️ Khai mở **Đỉnh Tuyết SGU (Zone 86)** — bản đồ mùa đông tuyết rơi có thể đi từ **Cổng Đỉnh Tuyết phía Nam Thành Phố SGU** hoặc bấm thẳng nút **❄️ ĐỈNH TUYẾT** trên Bản Đồ Thế Giới (mở sẵn cho cả chế độ **🌿 Không Nhánh / Tự Do** lẫn các tuyến học tập)!' },
        { tag: 'TRƯỢT TUYẾT', text: '🎿 **Trạm Trượt Tuyết Đổ Dốc 16-Bit**: nhân vật của bạn trượt tuyết tránh Cây Thông, Đá & Quả Cầu Tuyết với **đồ họa Sương Mù (Fog) động + Mốc Thời Gian tăng thử thách** (*0s Dốc Nắng → 15s Sương Mù Fog Lv.1 → 30s Bão Tuyết + Đèn Pha → 50s Bão Cực Quang x3 điểm*), thưởng Xu & XP + lưu kỷ lục!' },
        { tag: 'FLAPPY HERO', text: '🪽 **Tháp Bay Tuyết (Flappy Hero 16-Bit)**: kiểu Flappy Bird trên nền trời tuyết & cực quang nhưng **chính nhân vật bạn đang mặc skin sẽ mọc đôi cánh băng tuyết bay lượn** vượt các cột băng & ăn Sao Băng (+2đ), tăng tốc & cột di chuyển theo mốc điểm!' }
      ]
    },
    {
      version: '0.18.5',
      date: '07/12/2026',
      title: '☕ Vào Bên Trong Tiệm SGU Cà Phê Phố • 🏋️ Khai Trương Phòng Tập Gym SGU (Đẩy Tạ, Đạp Chân, Chạy Bộ)!',
      items: [
        { tag: 'SGU CÀ PHÊ', text: '☕ **Tiệm SGU Cà Phê Phố** (phía Nam Thành Phố SGU) nay **vào thẳng bên trong được**: không gian quán gỗ 16-bit ấm cúng với quầy pha chế **Barista Linh** (gọi miễn phí *Cà Phê Sữa Đá, Trà Sữa, Matcha Latte, Cold Brew*), bàn ghế gỗ tự động ngồi chill cùng bạn bè và **🎵 Máy hát Lo-Fi Jukebox**!' },
        { tag: 'PHÒNG GYM SGU', text: '🏋️ Khai trương **Phòng Tập Gym SGU** (góc Đông Bắc Thành Phố SGU, cạnh Tiệm Công Cụ) với **3 dàn máy tập chơi được thật** nhận **+XP & +Xu thưởng** cùng Kỷ Lục cá nhân: **🏋️ Máy Đẩy Tạ (Bench Press)**, **🚴 Máy Đạp Chân (Leg Cycle)** và **🏃 Máy Chạy Bộ (Treadmill)** (hỗ trợ cả phím PC lẫn nút chạm điện thoại)!' }
      ]
    },
    {
      version: '0.18.4',
      date: '07/12/2026',
      title: '⚔️ Minigame Mới Tại SGU Land: CHÉM TRÁI CÂY 16-BIT (Vuốt Kiếm Combo • Thưởng Xu + XP • BXH)!',
      items: [
        { tag: 'GAME MỚI', text: '⚔️🍉 Ra mắt quầy máy **CHÉM TRÁI CÂY 16-BIT** ngay hàng trò chơi tại **Công Viên SGU Land** (bên cạnh máy Arcade 2P): vuốt ngón tay trên điện thoại hoặc giữ chuột kéo trên PC để chém **Dưa Hấu, Cam, Táo, Kiwi, Dứa, Sao Vàng**, tạo **Combo x3/x4**, né **Bom Đen 💣**, lưu Bảng Xếp Hạng và nhận **+15 đến +60 Xu & +15 đến +40 XP**!' }
      ]
    },
    {
      version: '0.18.3',
      date: '07/12/2026',
      title: '🛏️ Ngủ Trên Giường • 📺 Bật Xem Tivi Retro Tại Nhà • 🪑 Ngồi Ghế Sân Vườn, Sofa & Bàn Picnic!',
      items: [
        { tag: 'NHÀ CỦA TÔI', text: '🛏️🪑 **Tương tác thật với Nội Thất & Ngoại Thất** (chạm trực tiếp hoặc đứng cạnh bấm `Space`/`A`, hoạt động cả ở nhà mình lẫn khi thăm nhà bạn bè): **Giường Gỗ Ấm** nhảy lên nằm ngủ `Zzz`, **Sofa Nhung / Ghế Đẩu / Ghế Gỗ Sân Vườn / Bàn Picnic** ngồi thư giãn, **PC Gaming** ngồi code, **Đàn Piano** dạo nhạc, **Tủ Lạnh Mini** lấy trà sữa, **Bếp BBQ / Hồ Cá Koi / Đài Phun Nước** có hiệu ứng riêng!' },
        { tag: 'TIVI 16-BIT', text: '📺 **Tivi Retro 16-Bit** nay mở được màn hình TV thật tại nhà với **5 kênh chill sẵn có** + ô dán link **YouTube bất kỳ** (`youtu.be` / `watch?v=` / `shorts`) và nút chuyển nhanh **🎬 Watch Party** xem cùng bạn bè!' }
      ]
    },
    {
      version: '0.18.2',
      date: '07/12/2026',
      title: '🏙️ Mở Thẳng Quầy Hàng / Tiệm Công Cụ Khi Nói Chuyện Lại Với Các NPC Ở Thành Phố SGU!',
      items: [
        { tag: 'TIỆN ÍCH', text: '⚒️ Với các NPC cửa hàng ở **Thành Phố SGU** (**Thợ Rèn Minh — Tiệm Công Cụ**, **Cô Ba Chợ Lúa — Sạp Bán Lúa**, **Kiến Trúc Sư An — Siêu Thị Nội Thất**): lần đầu nhấn `Enter`/`Space` đọc xong thoại giới thiệu sẽ tự mở ngay quầy hàng, và **từ lần thứ 2 trở đi bỏ qua thoại, mở thẳng cửa hàng lập tức**!' }
      ]
    },
    {
      version: '0.18.1',
      date: '07/12/2026',
      title: '🗺️ Hiện Minimap Trong Nhà Ma, Các Shop, Rạp Phim & Phòng Riêng • 🚗 Fix Bấm [Q] Rời Xe Điện Đụng Ngay Cạnh Xe!',
      items: [
        { tag: 'MINIMAP', text: '🗺️ Bật hiển thị **Minimap** ở tất cả các khu vực trong nhà (**Nhà Ma 16-Bit, Pet Shop, Tiệm Hào Quang, Tiệm Phương Tiện, Rạp Chiếu Phim, Bar Club, Trong Nhà Riêng...**), có vẽ rõ lối ra màu xanh ngọc & bấm trực tiếp để mở Bản Đồ Thế Giới!' },
        { tag: 'XE ĐIỆN ĐỤNG', text: '🚗 Sửa lỗi bấm **`[Q]`** rời **Xe Điện Đụng** bị nhảy về góc dưới cố định `(8, 19)` — nay tự tìm ô đi được gần sát vị trí xe bạn vừa đỗ nhất quanh 4 mép bãi xe để bước ra ngay cạnh xe!' }
      ]
    },
    {
      version: '0.18.0',
      date: '07/12/2026',
      title: '🪙 Toàn Bộ Minigame & Trò Chơi Công Viên SGU Land Đều Thưởng Xu + XP!',
      items: [
        { tag: 'THƯỞNG XU', text: '🪙 Mọi minigame tại **SGU Land** nay đều thưởng **Xu + XP** đồng bộ Cloud DB (`park_win`): **Audition 16-Bit** (+15–60 Xu), **Đập Bug / Bắn Bóng Bay / Ném Bóng Rổ / Đấm Đo Lực** (+15–45 Xu theo điểm), **Gắp Thú Bông** (+15 Xu khi gắp trúng), **Cờ Vua / Cờ Caro / Oẳn Tù Tì 2P** (+45 Xu thắng / +15 Xu tham gia), cùng **Tàu Lượn (+30 Xu)** & các trò cảm giác mạnh / xe (+15 Xu)!' }
      ]
    },
    {
      version: '0.17.9',
      date: '07/12/2026',
      title: '🎨 Phòng Tùy Chỉnh Skin 16-Bit Pixel • 🏷️ Gắn Biệt Hiệu Ngay Trong Túi Đồ • 📍 Tab Ping 5 Loại Trong Vòng Nút B!',
      items: [
        { tag: 'SKIN STUDIO', text: '🎨 Thiết kế lại toàn bộ **Phòng Tùy Chỉnh Skin (`#modal-skin`)** theo chuẩn **16-Bit Pixel RPG**: khung nền tối viền vàng nổi khối, bệ xem trước pixel, ô chọn màu vuông có viền phát sáng vàng & nút chọn kiểu pixel bevel.' },
        { tag: 'TÚI ĐỒ', text: '🏷️ Tích hợp mục **Danh Hiệu & Biệt Hiệu** (`🗺️ Nhà Thám Hiểm SGU`, `🌾 Nông Dân Chăm Chỉ`, `🎡 Ngôi Sao SGU Land`, `🐾 Chủ Trại Pet`...) ngay trong **Túi Đồ (`#modal-bag`)** để gắn/gỡ trực tiếp và hiện trên đầu nhân vật Realtime!' },
        { tag: 'MOBILE PING', text: '📍 Thêm **Tab Ping (5 loại: Tới đây, Tập trung, Xem này, Hỏi bài, Đánh Boss)** ngay trong **Vòng Tròn Nút `B`** — điện thoại xoay ngang hay dọc đều Ping đủ 5 loại dễ dàng chỉ với 1 chạm!' }
      ]
    },
    {
      version: '0.17.8',
      date: '07/12/2026',
      title: '🎨 Toàn Bộ Icon Trong Game Vẽ Pixel 16-Bit (Không Mượn Emoji Windows/Apple) • 📌 Khóa Cứng Nút A/B Khi Kéo Joystick!',
      items: [
        { tag: 'PIXEL ICON', text: '🎨 Tích hợp **16-Bit Pixel Art Icon Engine** (tự vẽ sprite pixel 12×12 cho cả giao diện DOM lẫn Canvas): toàn bộ icon trên menu, cài đặt, túi đồ, nhiệm vụ ngày, điểm danh 7 ngày, chat, bản đồ thế giới, minimap & bong bóng biểu cảm đều hiển thị **Pixel Art sắc nét** đồng bộ, không còn dùng emoji mặc định của Windows hay Apple!' },
        { tag: 'JOYSTICK', text: '📌 Sửa lỗi nút **A** và **B** bị dịch chuyển sang trái khi kích hoạt **Floating Joystick** — bọc Joystick trong khung giữ chỗ cố định (`.mjoy-slot`) và khóa `margin-left: auto` để cụm A/B luôn đứng yên tuyệt đối bên phải!' }
      ]
    },
    {
      version: '0.17.7',
      date: '07/12/2026',
      title: '🎒 Túi Đồ & Bản Đồ 16-Bit Pixel • 🕹️ Floating Joystick Động 1/4 Trái • 🗺️ Fix Che Minimap & Tour SGU Land!',
      items: [
        { tag: 'PIXEL UI', text: '🎒🗺️ Thiết kế lại hoàn toàn giao diện **Túi Đồ (`#modal-bag`)** (Thú Cưng, Hào Quang, Phương Tiện, Vật Phẩm) và **Bản Đồ Thế Giới (`#modal-questmap`)** cùng khung Nhiệm Vụ / Huy Hiệu bên dưới sang phong cách **16-Bit Pixel RPG** viền vàng-đen đồng bộ!' },
        { tag: 'JOYSTICK ĐỘNG', text: '🕹️ Thêm **Floating Dynamic Joystick** trên điện thoại (cả **màn ngang & màn dọc**): chỉ cần chạm & kéo ở bất kỳ điểm nào vùng **1/4 bên trái màn hình**, Joystick 16-bit sẽ tự xuất hiện ngay dưới ngón tay cái để di chuyển cực mượt!' },
        { tag: 'SỬA LỖI', text: '🗺️ Fix lỗi **Minimap góc trên phải trên điện thoại ngang** bị thanh menu nhanh che (tự động hạ xuống ngay dưới thanh menu) và fix `z-index` lớp **Tour Hướng Dẫn (`#px-coach-layer`)** nổi hẳn lên trên Bản Đồ Thế Giới để khoanh tròn `🎡 SGU LAND` rõ nét 100%!' },
        { tag: 'TỐI GIẢN', text: '✨ Gỡ nút **Hướng Dẫn** trùng lặp ngoài UI chính (vẫn luôn có **🎯 Tour Hướng Dẫn** bên trong menu **⚙️ Cài Đặt**).' }
      ]
    },
    {
      version: '0.17.6',
      date: '07/12/2026',
      title: '🛡️ Chống Spam Tài Khoản Clone: Giới Hạn Tối Đa 2 Tài Khoản / Thiết Bị / Ngày!',
      items: [
        { tag: 'BẢO MẬT', text: '🛡️ Giới hạn mỗi thiết bị chỉ được đăng ký tối đa **2 tài khoản / ngày** (tự reset sau 00:00), hiển thị rõ số lượt còn lại ngay trên form Đăng Ký và lưu kiểm tra 2 lớp (LocalStorage + Cookie + Device Fingerprint gửi lên RPC `fn_register_player` phía Supabase DB).' }
      ]
    },
    {
      version: '0.17.5',
      date: '07/12/2026',
      title: '🎯 Nâng Cấp Tour Hướng Dẫn Thực Hành 10 Bước: Cuốc Đất Thử • Trồng Lúa Thử • Khoanh Tròn SGU Land Không Bị Che • Chọn Thử Biểu Cảm!',
      items: [
        { tag: 'HƯỚNG DẪN', text: '⛏️🌱 **Thực hành trồng cây thật ngay trong Tour**: Sau khi chọn **Cuốc** sẽ khoanh tròn thẳng vào ô đất nâu trên ruộng cho bấm cuốc thử; sau khi chọn **Lúa** sẽ khoanh tròn ngay vào ô đất vừa cuốc cho trồng thử cây lúa đầu tiên!' },
        { tag: 'BẢN ĐỒ', text: '🗺️ **Khoanh tròn chuẩn 🎡 SGU LAND không bị che**: Nâng cấp thuật toán định vị chống chồng lấp cho bảng hướng dẫn (`Zero-Overlap Placement`) + tự cuộn bản đồ lên đầu khung, đảm bảo vòng khoanh `SGU LAND` luôn lộ rõ 100% trên PC, điện thoại dọc và điện thoại ngang!' },
        { tag: 'BIỂU CẢM', text: '🎭 **Mở & chọn thử Biểu Cảm / Tư Thế**: Khoanh tròn nút **B (EMOTE)** trên điện thoại (hoặc `[G]` trên PC), sau đó giữ nguyên Vòng Tròn Biểu Cảm mở để bạn chạm chọn thử thật 1 biểu cảm hoặc tư thế trước khi sang bước tiếp theo!' }
      ]
    },
    {
      version: '0.17.4',
      date: '07/12/2026',
      title: '🔕 Tùy Chọn "Không Hiển Thị Thông Tin Update Ở Các Lần Sau" Trong Bảng Nhật Ký Cập Nhật!',
      items: [
        { tag: 'TIỆN ÍCH', text: '☑️ Thêm ô tích **"Không hiển thị thông tin update ở các lần sau"** ngay dưới bảng Nhật Ký Cập Nhật (lưu đồng bộ cả Local lẫn Cloud DB): ai tích rồi sẽ không tự bật bảng thông tin update khi vào game ở các phiên bản sau nữa (vẫn có thể xem lại hoặc bỏ tích bất kỳ lúc nào trong **Cài đặt → Nhật Ký Cập Nhật**).' }
      ]
    },
    {
      version: '0.17.3',
      date: '07/12/2026',
      title: '📱 Full Icon Pixel 16-Bit Trên Điện Thoại • 💬 Chat Trực Tiếp & Chat Nhanh • 🅱️ Nút B Mở Biểu Cảm/Tư Thế • 🎬 Scrollbar Riêng Khung Chat Rạp!',
      items: [
        { tag: 'RẠP PHIM', text: '🎬 Cố định chiều cao & thêm **thanh cuộn pixel riêng (scrollbar)** cho khung **Chat Trong Rạp (`#wp-chat-log`)** kèm `overscroll-behavior: contain` — chat dài bao nhiêu cũng chỉ cuộn trong khung chat, không bao giờ đẩy trôi màn hình video player!' },
        { tag: 'MOBILE CHAT', text: '💬 Thêm **Khung Chat Trực Tiếp nổi (`#m-live-chat`)** trên điện thoại (cả **màn dọc & màn ngang**): thấy ngay tin nhắn mới của đồng đội mà không cần mở bảng chat, kèm nút **Chat nhanh 1 chạm** (5 câu gửi nhanh + ô nhập gọn) và nút thu gọn `−` / mở full `▲`!' },
        { tag: 'NÚT B', text: '🅱️ Nâng cấp **Nút B (`B / EMOTE`)** trên tay cầm điện thoại thành nút mở **Vòng Tròn Biểu Cảm & Tư Thế 16-Bit** (hỗ trợ chạm/vuốt mượt trên iOS & Android và vẽ lại toàn bộ lát bánh bằng Pixel SVG sắc nét)!' },
        { tag: 'PIXEL ICON', text: '🎨 Thiết kế lại toàn bộ **icon trên điện thoại** (thanh menu nhanh, nút Biểu Cảm / Tư Thế / Ping, thanh HUD Xu / Trạng thái Online / Khu vực, tab Chat & Vòng Biểu Cảm) bằng **16-bit Pixel Art SVG (`crispEdges`)** thay cho emoji gốc của Apple/hệ thống!' }
      ]
    },
    {
      version: '0.17.2',
      date: '07/12/2026',
      title: '🤝 Giao Diện Tương Tác Đồng Đội & Lời Mời Thách Đấu 1v1 Phong Cách Pixel 16-Bit!',
      items: [
        { tag: 'PIXEL UI', text: '🤝 Thiết kế lại hoàn toàn khung **Tương Tác Với Đồng Đội (`#modal-peer-action`)** và **Lời Mời Solo 1v1 (`#modal-pvp-invite`)** theo đúng chuẩn Pixel RPG 16-bit: viền vàng-đen nổi khối, thẻ nhân vật kèm danh hiệu & vị trí tiếng Việt chuẩn (`🏙️ TP SGU`, `🎡 SGU Land`, `🏡 Vườn Nhà`...) và hệ thống nút bấm 3D pixel đồng bộ!' }
      ]
    },
    {
      version: '0.17.1',
      date: '07/12/2026',
      title: '🗺️ Fix Vị Trí Shop Trên Bản Đồ & 🏡 Tách Biệt Hoàn Toàn Ánh Sáng / Icon Minimap Giữa Nhà Của Từng Người!',
      items: [
        { tag: 'BẢN ĐỒ', text: '🗺️ Sửa lỗi khi vào **Pet Shop / Tiệm Hào Quang / Tiệm Phương Tiện** từ Thành Phố SGU hoặc SGU Land bị hiển thị sai sang Zone 2/3/4 trên bản đồ — giờ ghim chính xác đúng khu vực bạn vừa bước vào!' },
        { tag: 'NHÀ RIÊNG', text: '🏡 Tách biệt 100% không gian **Nhà Của Tôi (Zone 90/91)** theo từng chủ nhà: không còn thấy ánh sáng đèn đêm, hào quang, vệt sáng di chuyển hay icon minimap/bản đồ của người khác đang ở nhà riêng của họ!' }
      ]
    },
    {
      version: '0.17.0',
      date: '07/12/2026',
      title: '🎁 Điểm Danh 7 Ngày (Tự Pop-Up Sau 00:00) • 📅 Nhiệm Vụ Ngày & Danh Hiệu 16-Bit Pixel • ⚙️ Tối Giản Cài Đặt!',
      items: [
        { tag: 'ĐIỂM DANH 7N', text: '🎁 Bổ sung hệ thống **Điểm Danh 7 Ngày Trong Tuần** (7 khung quà Pixel: Xu, XP, Hạt Giống Lúa & Rương Đại Lễ Ngày 7 +150 Xu, +10 Hạt Lúa, +100 XP) — **tự động pop-up mỗi ngày mới sau 00:00** khi vào game và đồng bộ Cloud DB!' },
        { tag: 'NHIỆM VỤ & TITLE', text: '📅 Làm lại giao diện **Nhiệm Vụ Ngày & Danh Hiệu** theo phong cách **Pixel 16-bit**; chế độ **Không Nhánh** chỉ hiển thị nhiệm vụ giải trí (**Công Viên SGU Land, Nông Trại Nhà Tôi, Câu Cá, Tương tác bạn bè**) không liên quan tới code, và 100% **Danh Hiệu** đều theo chủ đề thế giới RPG (Nông Dân, Cần Thủ, Ngôi Sao SGU Land, Chăm Chỉ Điểm Danh, Chủ Trại Pet...)!' },
        { tag: 'CÀI ĐẶT GỌN', text: '⚙️ Tối giản menu **Cài Đặt 16-Bit**: gỡ bỏ các nút dịch chuyển đã có sẵn trên **🗺️ Bản Đồ Pixel** (Nhà Của Tôi, Thành Phố SGU, SGU Land) cho giao diện cực gọn mắt!' }
      ]
    },
    {
      version: '0.16.9',
      date: '07/12/2026',
      title: '✅ Lưu Trạng Thái Đã Hoàn Thành Hướng Dẫn Vĩnh Viễn Trên Cả Máy & Cloud DB!',
      items: [
        { tag: 'TIỆN ÍCH', text: '✅ Người chơi nào đã hoàn thành (hoặc bấm Bỏ qua) Tour Hướng Dẫn sẽ được đánh dấu hoàn thành vĩnh viễn (`_guideDone` / `guideCompleted`) và đồng bộ ngay lên Supabase Cloud — **không tự bật lại nữa** dù tải lại trang, cập nhật bản mới hay đổi thiết bị (chỉ mở khi chủ động bấm nút **📖 Hướng Dẫn**).' }
      ]
    },
    {
      version: '0.16.8',
      date: '07/12/2026',
      title: '⚙️ Giao Diện Cài Đặt & Tiện Ích Phong Cách Pixel 16-Bit Đồng Bộ Với Game!',
      items: [
        { tag: 'PIXEL UI', text: '🕹️ Thiết kế lại hoàn toàn khung **⚙️ Cài Đặt & Tiện Ích** theo đúng phong cách Pixel RPG 16-bit: khung viền vàng-đen nổi khối, nền lưới scanline retro, biểu tượng bánh răng pixel, từng nhóm nút bấm nổi 3D 16-bit và bảng phím tắt kiểu terminal (tự co giãn 2 cột cực gọn trên điện thoại)!' }
      ]
    },
    {
      version: '0.16.7',
      date: '07/12/2026',
      title: '🏡 Hướng Dẫn Trồng Cây Tại Nhà + Khoanh Tròn Khu Vui Chơi Trên Bản Đồ • ⭐ +XP Mọi Trò Công Viên • 🎬 Fix Link YouTube youtu.be/?si=!',
      items: [
        { tag: 'TOUR 8 BƯỚC', text: '🏡 Nâng cấp Tour Hướng Dẫn Pixel 16-bit: đưa bạn về **Sân Vườn Nhà Của Tôi** khoanh tròn từng nút **⛏️ Cuốc → 🌱 Lúa** để hướng dẫn trồng cây & trang trí nhà, sau đó mở **🗺️ Bản Đồ Pixel** và **khoanh tròn thẳng vào 🎡 SGU LAND** trên bản đồ để bạn bấm bay ngay sang Khu Vui Chơi!' },
        { tag: 'SGU LAND XP', text: '⭐ Bổ sung & hiển thị rõ **+XP + tự cập nhật thanh kinh nghiệm & chúc mừng lên cấp** cho **toàn bộ trò chơi ở Công Viên SGU Land**: 6 trò cảm giác mạnh (+25–30 XP), 7 máy Arcade (Đập Bug, Bắn Bóng, Bóng Rổ, Đấm Đo Lực 999, Audition, Gắp Thú Bông, Vòng Quay), Đạp Vịt & Xe Điện Đụng (+20 XP), và đấu 2P Caro / Cờ Vua / Oẳn Tù Tì (+12–30 XP)!' },
        { tag: 'RẠP PHIM', text: '🎬 Nâng cấp bộ đọc link YouTube của **Rạp Chiếu Phim Watch Party**: hỗ trợ chuẩn mọi link chia sẻ kiểu `https://youtu.be/...?...si=...` (kèm mốc thời gian `t=`, link `m.youtube.com`, `music.youtube.com`, `shorts/`, `live/`), báo lỗi rõ nếu video tắt nhúng và tự có trình phát iframe dự phòng!' }
      ]
    },
    {
      version: '0.16.6',
      date: '07/12/2026',
      title: '📱 Sửa Lỗi Che Joystick & Không Di Chuyển Được Khi Mở Tour Hướng Dẫn Trên Điện Thoại!',
      items: [
        { tag: 'MOBILE FIX', text: '🕹️ Bước 1 (Di Chuyển) nay tắt chặn cảm ứng trên lớp nền tối (`allow-free-touch`), tự thu gọn hộp thoại pixel và tự đặt ở **đỉnh màn hình** (dọc) hoặc **bên phải Joystick** (ngang) — tuyệt đối không che Joystick và kéo di chuyển mượt 100% ngay lập tức!' },
        { tag: '4 HƯỚNG', text: '🎯 Nâng cấp thuật toán định vị hộp thoại hướng dẫn 4 hướng (Trên / Dưới / Phải / Trái) kèm mũi tên pixel 4 chiều để không bao giờ đè lên nút đang khoanh tròn trên mọi cỡ màn hình điện thoại.' }
      ]
    },
    {
      version: '0.16.5',
      date: '07/12/2026',
      title: '🎯 Tour Hướng Dẫn Khoanh Tròn Tương Tác 16-Bit Pixel (Hỗ Trợ Cả Máy Tính & Điện Thoại)!',
      items: [
        { tag: 'PIXEL TOUR', text: '⭕ Thay bảng chữ tĩnh bằng **Tour Hướng Dẫn Khoanh Tròn Tương Tác phong cách Pixel 16-bit** có mũi tên nhún nhảy chỉ thẳng vào từng nút thật: **Di chuyển (WASD / Joystick)** → **Đổi Skin** → **🗺️ Bản Đồ Pixel** → **🏡 Thanh Công Cụ Nhà Của Tôi (Cuốc/Trồng Lúa/Decor)** → **😊 Biểu Cảm & Chơi Trò Chơi** → **🤝 Bạn Bè & Thăm Nhà** → **⚙️ Cài Đặt**!' },
        { tag: 'TƯƠNG TÁC', text: '🕹️ Người chơi tương tác **trực tiếp vào nút đang khoanh tròn** (tự đi 1 bước, bấm mở Map/Skin/Bạn bè, bấm thử công cụ Nhà Của Tôi...) để tự động hoàn thành từng bước; hỗ trợ cả **Joystick & thanh nút điện thoại**!' },
        { tag: 'CẨM NANG', text: '📖 Giữ nguyên **Cẩm Nang 5 Mục** chi tiết ngay trong nút **📖 Cẩm Nang** trên khung tour & trong **⚙️ Cài Đặt** để tra cứu bất cứ lúc nào.' }
      ]
    },
    {
      version: '0.16.4',
      date: '07/12/2026',
      title: '🔐 Khóa Nhánh Học Tập Mặc Định Khi Tạo Acc (Mã "SGU") & 📖 Cẩm Nang Tân Thủ Tương Tác Ngay Lúc Mới Vào Game!',
      items: [
        { tag: 'ĐĂNG KÝ', text: '🌿 Tài khoản đăng ký mới nay mặc định chỉ hiển thị chế độ **Không Nhánh (Tự Do & Giải Trí)**; khi nhập đúng mã mở khóa **`SGU`** (ở form Đăng ký, Bước 2 Chọn Chế Độ, hoặc **Cài Đặt → Đổi Nhánh**) mới mở khóa 4 nhánh ôn tập SGU HRM!' },
        { tag: 'TÂN THỦ', text: '📖 Tự động mở **Cẩm Nang Tân Thủ 5 phần** ngay lần đầu vào thế giới — hướng dẫn chi tiết cách di chuyển/tương tác, **🏡 Nhà Của Tôi** (trồng trọt nông trại, trang trí nội thất, thăm nhà bạn bè), **🎡 Công Viên SGU Land**, **🎬 Rạp Chiếu Phim**, **🎣 Câu Cá**, **🐾 Pet / Hào Quang / Xe**, kèm nút dịch chuyển thử 1-click!' },
        { tag: 'TIỆN ÍCH', text: '✨ Gắn sẵn nút **📖 Hướng Dẫn** trên thanh Dock máy tính, thanh nhanh điện thoại và trong **⚙️ Cài Đặt** để người chơi mở lại bất cứ lúc nào.' }
      ]
    },
    {
      version: '0.16.3',
      date: '06/12/2026',
      title: '🎯 Tinh Chỉnh Câu Hỏi Thực Chiến Nghiệp Vụ & Công Nghệ — Đúng 100% Phần Làm Từng Thành Viên (Bỏ Hỏi Migration & Bỏ AI Ở Tuyến Thông)!',
      items: [
        { tag: 'CÔNG NGHỆ', text: '🛠️ Bổ sung bộ câu hỏi thực chiến đúng trọng tâm vấn đáp cho cả 4 nhánh: **Bcrypt + JWT HS256 + FastAPI RBAC** (phân quyền & mã hóa), **Recharts SVG** (render biểu đồ), **`openpyxl` + `BytesIO` + CSV UTF-8 BOM** (xuất/nhập Excel), **ReportLab PDF vs CSS `@media print` + `window.print()`** (in A4), **Pillow + Cloudinary SHA-1**, và **TrackAsia Map + Haversine + `ipaddress` CIDR**!' },
        { tag: 'CHÍNH XÁC', text: '✅ Rà soát lại 100% quyền sở hữu mã nguồn theo lịch sử git của từng bạn: **gỡ sạch mọi câu hỏi AI khỏi tuyến Huỳnh Viễn Thông** (chỉ Hải phụ trách AI Copilot), chuyển backend `overtime_requests.py` về đúng chủ sở hữu **Đoàn Trung Kiên**, và tặng **Võ Hoàng Bảo** thêm bài tô đen code `reapply_payroll_adjustments` & `flag_payroll_recalc`!' },
        { tag: 'TINH GỌN', text: '🧹 Loại bỏ toàn bộ câu hỏi tên/số file migration (`2026xxxx`) trên cả 4 tuyến, tập trung hoàn toàn vào **nghiệp vụ, công nghệ sử dụng, kiến trúc 3 lớp và hành vi DB thực tế**!' }
      ]
    },
    {
      version: '0.16.2',
      date: '06/12/2026',
      title: '🎓 Bộ Câu Hỏi Vấn Đáp Tuần 15 Chuẩn vandap.html — Phủ Trọn 7 Views, 14 Triggers Supabase & Toàn Bộ Module Lõi 4 Thành Viên!',
      items: [
        { tag: 'SUPABASE', text: '🗄️ Kiểm kê trực tiếp Supabase LIVE (60 bảng, 134 FKs, 32 UNIQUE, 7 Views, 14 Triggers, 26 Functions, 2 SPs) và tích hợp câu hỏi về `v_user_active_permissions`, `v_attendance_photo_proof_monitor`, `v_payroll_period_working_days`, `v_overtime_verified_current`, 2 trigger khóa kỳ lương đã chốt và cảnh báo rà soát bảng `payroll_period_overrides_bak_20261123` (chống "DB lủng" `vandap.html`).' },
        { tag: 'CODE MỚI', text: '🔍 Phủ thêm các module lõi chưa có trong README cũ: `fixed_schedules.py` (ca cố định 90 ngày), `ot_cap.py` (trần OT 40h cộng 3 nguồn), `employee_status.py` (`THAI_SAN` & múi giờ UTC/VN), `salary_band.py` (`Decimal` 422), và `ai_chatbot_cache.py` (Redis + LRU SHA-256 theo role).' },
        { tag: 'TUẦN 15', text: '🏆 Nâng tổng kho game lên **211 câu bản đồ**, **88 bài Điền Code (22/người)**, **120 bài Tô Đen Code trên 35 file Python live**, và thêm bài thi viết code tay Gói 70 (BUS/List) & Gói 100 (SQL ≤ 10 dòng) chuẩn `vandap.html`!' }
      ]
    },
    {
      version: '0.16.1',
      date: '06/12/2026',
      title: '👥 Đồng Bộ Toàn Diện 3 Nhánh Hải • Bảo • Kiên Đến HEAD 39979da & Mở Rộng 80 Bài Cloze + 115 Bài Locate!',
      items: [
        { tag: 'HẢI', text: '📗 Cập nhật `employees.py` (`WITH matching AS MATERIALIZED`, `GET /work-history`, `EmployeeWorkHistory.tsx`), chặn chốt hợp đồng/thôi việc trước ngày hiệu lực (`a0a7986`) và `ai_chatbot_models.py` đa nhà cung cấp (`gemini/cohere/mistral`, 1024 chiều, `json_mode`).' },
        { tag: 'BẢO', text: '📙 Cập nhật `get_annual_salary` chỉ cộng `CONFIRMED/PAID` (bỏ `v_annual_salary_summary`), `PayslipHoverItem.tsx` (`isPinned`/`Escape`/`ManualAdjustmentRow` — `9feaa5d`) và khóa template Excel `_TZ_META` (`944d3c4`).' },
        { tag: 'KIÊN', text: '📕 Bổ sung module mới `core/attendance_calendar.py` (`calendar_day` 9 trạng thái + `issues` — `a0a7986`), lọc roster theo `join_date`/`resignation_date` (`5f3e1bd`), gộp metadata 1 query và mở rộng đầy đủ câu hỏi Zones, **80 bài Cloze (20/người)**, **Thi Thử viết code tay** & **115 bài Locate trên 30 file Python live**!' }
      ]
    },
    {
      version: '0.16.0',
      date: '06/12/2026',
      title: '📚 Đồng Bộ SGU_HRM-Project (HEAD 39979da) & Mở Rộng Kho Câu Hỏi Vấn Đáp Nhánh Thông!',
      items: [
        { tag: 'NỘI DUNG', text: '🔄 Đồng bộ toàn bộ code mẫu & lý thuyết nhánh **Huỳnh Viễn Thông** theo mã nguồn live mới nhất: `reports.py` (`_dashboard_stats`, `/branch-dashboard-stats`, `get_headcount_trend` CTE 1-query), `ReportsPage.tsx` (lazy-load theo Tab qua `scope`), `excel_exporter.py` (`protect_readonly`, `_TZ_META`), `UserAccessPage.tsx` (`overlayMouseDownTargetRef`), `audit_logs.py` (`Optional[date]`) & `config.py` (`validate_ai_model`).' },
        { tag: 'CÂU HỎI', text: '🧠 Bổ sung thêm câu hỏi chi tiết xuyên suốt **Zones 1–6**, **+4 bài Điền Code (Cloze)**, **+4 câu Thi Thử kèm viết code tay**, **+2 bài Tô Đen Code (Locate)** và thư viện code preview tương ứng!' }
      ]
    },
    {
      version: '0.15.5',
      date: '05/12/2026',
      title: '🆕 Đăng Ký Nick Mới Giờ Lưu Lên Cloud: Đăng Nhập Được Trên Mọi Trình Duyệt / Ẩn Danh / Điện Thoại!',
      items: [
        { tag: 'SỬA LỖI', text: '🆕 Khi máy chủ chưa có hàm đăng ký (fn_register_player), nick mới trước đây chỉ lưu trong 1 trình duyệt nên mở tab ẩn danh hoặc điện thoại là không vào được. Giờ nick mới được tạo thẳng trên máy chủ (qua fn_claim_orphan_account) nên đăng nhập được ở mọi nơi.' }
      ]
    },
    {
      version: '0.15.4',
      date: '05/12/2026',
      title: '🍎 Tối Ưu Đăng Nhập Trên Safari / iPhone',
      items: [
        { tag: 'SỬA LỖI', text: '🍎 Ô tên tài khoản tắt tự viết hoa, tự sửa chính tả & gợi ý của Safari/iOS (hay biến "thongclone1" thành "Thongclone1" hoặc thêm dấu cách), và thông báo lỗi hiển thị đúng tên tài khoản game đã nhận để dễ phát hiện gõ nhầm.' }
      ]
    },
    {
      version: '0.15.3',
      date: '05/12/2026',
      title: '🔓 Sửa Lỗi Nick Tự Đăng Ký Không Đăng Nhập Được Trên Thiết Bị Khác!',
      items: [
        { tag: 'SỬA LỖI', text: '🔓 Nick tự đăng ký lúc máy chủ chưa sẵn sàng chỉ nằm trên 1 máy nên điện thoại báo "sai mật khẩu". Giờ đăng nhập lại trên máy gốc một lần, mật khẩu sẽ tự đồng bộ lên máy chủ (cần chạy 08_claim_orphan_accounts.sql) để đăng nhập được ở mọi thiết bị.' }
      ]
    },
    {
      version: '0.15.2',
      date: '05/12/2026',
      title: '📱 Sửa Lỗi Đăng Nhập Trên Điện Thoại: Báo Đúng Nguyên Nhân & Tự Dự Phòng Khi Mạng/Chặn Quảng Cáo!',
      items: [
        { tag: 'SỬA LỖI', text: '📱 Khi điện thoại không kết nối được máy chủ (mạng yếu, trình duyệt chặn thư viện), game giờ báo rõ nguyên nhân thay vì báo nhầm "sai mật khẩu".' },
        { tag: 'SỬA LỖI', text: '⌨️ Tự thử lại với mật khẩu đã cắt khoảng trắng thừa do bàn phím điện thoại tự chèn, và tự nạp thư viện Supabase từ nguồn dự phòng (unpkg) nếu jsDelivr bị chặn.' }
      ]
    },
    {
      version: '0.15.1',
      date: '05/12/2026',
      title: '🔑 Sửa Lỗi Báo "Đã Đăng Nhập Trên Thiết Bị Khác" Nhầm Khi Đăng Nhập!',
      items: [
        { tag: 'SỬA LỖI', text: '🔑 Mọi tín hiệu "đá phiên" (từ tab khác cùng máy, Realtime hay nhịp kiểm tra 8 giây) giờ đều phải được **Database xác nhận 2 lần liên tiếp** mới đăng xuất — loại bỏ hoàn toàn các lần bị đá nhầm do trễ mạng hoặc 2 tab cùng mở.' },
        { tag: 'SỬA LỖI', text: '📴 Phiên chơi offline / dự phòng (không có token máy chủ) không còn gọi đồng bộ Cloud hay kiểm tra phiên, nên không thể bị báo đăng nhập ở thiết bị khác nữa. Thông báo đá phiên có thêm mã (hb / sync / rt / tab) để dễ chẩn đoán.' }
      ]
    },
    {
      version: '0.15.0',
      date: '05/12/2026',
      title: '🏦 Nâng Cấp Hệ Thống Kinh Tế & Nông Trại Server-Authoritative — Chặn Triệt Để Hack Xu / XP / Đồ Bằng F12!',
      items: [
        { tag: 'BẢO MẬT', text: '🏦 Chuyển toàn bộ **Ví Xu, XP, Thú Cưng, Hào Quang, Ván Trượt, Công Cụ, Nội/Ngoại Thất & Nông Trại Lúa** sang quản lý trực tiếp trên máy chủ Database (`07_server_authoritative_economy.sql`) — client sửa `save.coins` hay `ownedPets` bằng F12 sẽ bị máy chủ tự động xóa bỏ và kéo về số dư thật!' },
        { tag: 'BẢO MẬT', text: '🌾 Nông trại lúa kiểm tra **đồng hồ máy chủ (Server Clock)** đủ 2 tiếng (1 tiếng khi tưới nước) mới cho gặt & bán lúa (+25 Xu), miễn nhiễm hoàn toàn với việc chỉnh giờ máy tính!' },
        { tag: 'BẢO MẬT', text: '🛍️ Mọi giao dịch mua sắm tại Thành Phố SGU, Pet Shop, Tiệm Hào Quang, Tiệm Ván Trượt & Quầy Trà Sữa đều do Database trực tiếp kiểm tra giá niêm yết, trừ Xu và cấp vật phẩm!' }
      ]
    },
    {
      version: '0.14.15',
      date: '05/12/2026',
      title: '🛡️ Vá Triệt Để XSS Rạp Phim, Chặn Giả Mạo Đá Phiên & Không Truyền Token Qua Realtime!',
      items: [
        { tag: 'BẢO MẬT', text: '🛡️ Escape toàn bộ biểu cảm `emoji` & bọc `sandbox` + `no-referrer` cho iframe trong **🎬 Rạp Chiếu Phim SGU** — chặn hoàn toàn nguy cơ XSS!' },
        { tag: 'BẢO MẬT', text: '🔐 Ngừng gửi `session_token` qua kênh Realtime và bắt buộc đối chiếu trực tiếp với Database (`fn_check_session`) trước khi đá phiên đăng nhập — chặn triệt để nghe lén token và giả mạo gói đá phiên!' },
        { tag: 'BẢO MẬT', text: '🧹 Gỡ thư mục `sql/` khỏi repo công khai GitHub Pages để bảo vệ thông tin khởi tạo!' }
      ]
    },
    {
      version: '0.14.14',
      date: '05/12/2026',
      title: '🛡️ Tăng Cường Bảo Mật Tài Khoản & Khóa Chặt Toàn Bộ RPC Cloud DB (Session Token Bắt Buộc!)',
      items: [
        { tag: 'BẢO MẬT', text: '🛡️ Bổ sung migration `06_security_hardening.sql` & nâng cấp client: bắt buộc xác thực `session_token` chính chủ cho mọi thao tác lưu tiến độ, đổi Skin, đổi Nhánh và đọc Cloud Save — chặn triệt để việc sửa hoặc đọc lén tài khoản người khác!' },
        { tag: 'BẢO MẬT', text: '🏡 Tách riêng hàm `fn_load_public_home` chỉ trả về bố cục vườn/nhà công khai khi bạn bè ghé thăm, đồng thời tự động đăng xuất các thiết bị cũ ngay khi đổi mật khẩu!' }
      ]
    },
    {
      version: '0.14.13',
      date: '05/12/2026',
      title: '🔒 Ẩn Hẳn Mục Cloud DB Trong Cài Đặt (Tự Động Lưu Ngầm An Toàn)',
      items: [
        { tag: 'CẢI TIẾN', text: '🔒 Ẩn hoàn toàn nút **💾 Cloud DB** trong bảng Cài Đặt để giao diện gọn sạch và tránh thao tác nhầm — tiến độ vẫn tự động lưu ngầm liên tục lên đám mây!' }
      ]
    },
    {
      version: '0.14.12',
      date: '05/12/2026',
      title: '🔒 Ẩn Nút Tải Dữ Liệu Từ DB Thủ Công Trong Cài Đặt Cloud DB',
      items: [
        { tag: 'CẢI TIẾN', text: '🔒 Ẩn nút **⬇️ Tải Dữ Liệu Từ DB** trong cửa sổ **💾 Cloud DB** (Cài Đặt) để tránh bấm nhầm ghi đè tiến độ cục bộ — dữ liệu vẫn tự động đồng bộ an toàn khi đăng nhập và lưu lên DB!' }
      ]
    },
    {
      version: '0.14.11',
      date: '05/12/2026',
      title: '📱 Tối Ưu Giao Diện Nhà Của Tôi Trên Mobile — Thoáng 100% Màn Hình Game, Vuốt Ngang & Thu Gọn 1 Chạm!',
      items: [
        { tag: 'CẢI TIẾN', text: '📱 **Màn hình dọc (Portrait):** Tự động tách thanh công cụ Nông Trại / Decor xuống gọn gàng **bên ngoài màn hình game** (nằm ngay trong khung tay cầm phía dưới), không còn che mất mảnh ruộng hay ngôi nhà của bạn!' },
        { tag: 'CẢI TIẾN', text: '↔️ **Màn hình ngang (Landscape):** Thanh công cụ thu gọn thành 1 hàng ngang duy nhất có thể vuốt ngang, căn lọt thỏm vào khoảng trống giữa Joystick và cụm nút A/B — hoàn toàn không cấn tay khi thao tác!' },
        { tag: 'MỚI', text: '▾ Bổ sung nút **Thu Gọn / Mở Rộng (`▾` / `🧰 Công Cụ ▴`)** 1 chạm ngay trên thanh công cụ Nhà Của Tôi và cân lại hàng nút nhanh Mobile (`mh-quickbar`) tự dàn đều đẹp mắt ở cả chế độ Học Tập lẫn Không Nhánh!' }
      ]
    },
    {
      version: '0.14.10',
      date: '05/12/2026',
      title: '🛣️ Thông Suốt Toàn Bộ Đường Nối Viền Bản Đồ Nhà Tôi ↔ Thành Phố SGU ↔ SGU Land ↔ Zone 1 Chuẩn 100% Minimap!',
      items: [
        { tag: 'CẢI TIẾN', text: '🛣️ Mở thông đường đá & bảng chỉ dẫn phát sáng đúng 4 hướng la bàn trên tất cả các map: **🏡 Nhà Của Tôi** mở lối **phía Đông** (`▶ TP SGU`) sang bờ Tây Thành Phố SGU; **🏙️ Thành Phố SGU** mở lối **phía Tây** (`◀ NHÀ TÔI`), **phía Đông** (`▶ SGU LAND`) & **phía Bắc** (`▲ ZONE 1`); **🎡 SGU Land** thông đại lộ chính ra **bờ Tây** (`◀ TP SGU`) nối thẳng bờ Đông Thành Phố SGU; và **Zone 1** mở thẳng 2 con đường bờ Nam (`▼ TP SGU` & `▼ SGU LAND`)!' }
      ]
    },
    {
      version: '0.14.9',
      date: '05/12/2026',
      title: '🧭 Căn Chuẩn 100% Vị Trí Cổng Nối Zone 1 ↔ Thành Phố SGU ↔ SGU Land Khớp Chính Xác Với Bản Đồ Thế Giới!',
      items: [
        { tag: 'CẢI TIẾN', text: '🧭 Chuyển cổng **🏙️ Thành Phố SGU** (Nam-Giữa) và cổng **🎡 SGU Land** (Đông Nam) xuống đúng bờ Nam của **Zone 1**, đồng thời mở cổng Bắc ở Thành Phố SGU dẫn lên Zone 1 và dời cổng Thành Phố ở SGU Land sang bờ Tây Nam — mọi hướng đi bộ nay khớp chính xác 100% với vị trí các đảo trên Bản Đồ Thế Giới!' }
      ]
    },
    {
      version: '0.14.8',
      date: '05/12/2026',
      title: '🛍️ Mở Chi Nhánh 🐾 Pet Shop, ✨ Tiệm Hào Quang & 🛹 Tiệm Ván Trượt Ngay Tại Thành Phố SGU!',
      items: [
        { tag: 'MỚI', text: '🏙️ Bổ sung trọn bộ 3 cửa hàng **🐾 Pet Shop**, **✨ Tiệm Hào Quang** & **🛹 Tiệm Phương Tiện (Ván Trượt)** ngay dọc Đại Lộ Phía Nam của **Thành Phố SGU (Zone 89)** — bước ra khỏi tiệm tự động quay lại đúng trước cửa tiệm ở Thành Phố SGU!' },
        { tag: 'CẢI TIẾN', text: '🔒 Giữ nguyên cơ chế mở khóa công bằng: người chơi **Không Nhánh (Tự Do)** vào mua sắm thoải mái tại Thành Phố SGU; người chơi **Có Nhánh Học Tập** vẫn cần mở khóa **Zone 2** (Pet Shop), **Zone 3** (Tiệm Hào Quang) và **Zone 4** (Tiệm Ván Trượt) mới được bước vào!' }
      ]
    },
    {
      version: '0.14.7',
      date: '05/12/2026',
      title: '🚧 Chặn Toàn Bộ Cổng & Dịch Chuyển Vào Zone Học Tập Cho Người Chơi Không Nhánh (Tự Do)!',
      items: [
        { tag: 'CẢI TIẾN', text: '🚧 Người chơi chế độ **Không Nhánh (Tự Do)** không còn đi lạc sang các Zone học tập qua cổng, Follow đồng đội hay dịch chuyển bản đồ: cổng Nam Công Viên SGU Land tự dẫn về **🏙️ Thành Phố SGU**, cổng Tây về **🏡 Nhà Của Tôi**, cổng Đông sang **🎡 SGU Land** — gói gọn hoàn hảo trong thế giới giải trí!' }
      ]
    },
    {
      version: '0.14.6',
      date: '05/12/2026',
      title: '🌿 Ẩn Toàn Bộ UI / Option Học Code & Thi Vấn Đáp Khi Chơi Chế Độ Không Nhánh (Tự Do)!',
      items: [
        { tag: 'CẢI TIẾN', text: '🌿 Tự động bật chế độ giao diện thuần giải trí (`free-roam-mode`) khi người chơi không chọn tuyến học tập: ẩn gọn toàn bộ nút **Sổ Tay & DB**, **Kho Code**, **Tô Đen Code**, **Điền Ô Trống**, **Raid Boss 4P**, **Rung Chuông Vàng**, **Hộp Huy Hiệu 6 Vòng**, **Thách Đấu Vấn Đáp 1v1** & **Vật Phẩm Chiến Đấu**, thay bằng phím tắt nhanh tới **🏡 Nhà Của Tôi**, **🏙️ Thành Phố SGU** và **🎡 SGU Land**!' }
      ]
    },
    {
      version: '0.14.5',
      date: '05/12/2026',
      title: '🎬 Phối Cảnh 3D `matrix3d` Gắn Chặt Màn Chiếu Rạp Phim Lên Tường + 🌾 Chỉnh Thời Gian Lúa Chín Thực Tế 2 Tiếng!',
      items: [
        { tag: 'CẢI TIẾN', text: '🎬 Nâng cấp màn hình Video Player trong **👁️ Góc Nhìn 1P Rạp Phim** lên phép chiếu phối cảnh 3D chuẩn (`matrix3d`): 4 góc khung video nay **dính sát tuyệt đối vào đúng mặt tường Bắc của rạp** — ngồi ghế trái, ghế phải, hàng đầu hay hàng cuối sẽ thấy góc nhìn 3D tự nhiên khác nhau đúng như rạp thật, và xoay 360° không bao giờ bị trượt lệch khỏi tường!' },
        { tag: 'CẢI TIẾN', text: '🌾 Điều chỉnh tốc độ chín của **Lúa** ở Khu Vườn Nhà Tôi thành **2 tiếng** (tưới nước bằng 💧 Bình Tưới giảm còn **1 tiếng**), tính theo thời gian thực nên lúa vẫn tự lớn khi offline & hiển thị rõ thời gian còn lại khi bấm kiểm tra!' }
      ]
    },
    {
      version: '0.14.4',
      date: '05/12/2026',
      title: '🤝 Tích Hợp Tab [🤝 Bạn Bè] Ngay Trong Khung Chat (Tab Chính Mặc Định Là [💬 Chat])!',
      items: [
        { tag: 'MỚI', text: '🤝 Thêm tab **[🤝 Bạn Bè]** (kèm chấm đỏ báo lời mời kết bạn mới) ngay trên thanh tiêu đề khung Chat góc dưới trái — tab mặc định vẫn là **[💬 Chat]**, bấm sang **[🤝 Bạn Bè]** để duyệt lời mời kết bạn, xem trạng thái Online/Zone và bấm **🏡 Thăm Nhà** hoặc **⚡ Tương Tác** tức thì chỉ với 1 click!' }
      ]
    },
    {
      version: '0.14.3',
      date: '05/12/2026',
      title: '💬 Sửa Lỗi Hội Thoại NPC Thành Phố SGU Bị Undefined + Thêm Nút Mở Thẳng Cửa Hàng Ngay Khung Thoại!',
      items: [
        { tag: 'SỬA LỖI', text: '💬 Sửa toàn bộ lời thoại & khung hướng dẫn của **Kiến Trúc Sư An**, **Cô Ba Chợ Lúa**, **Thợ Rèn Minh** trong Thành Phố SGU (`intro` / `knowledgeTitle` / `knowledgeHtml`) hết hẳn lỗi `undefined`, kèm nút mở thẳng **🪑 Siêu Thị Nội Thất**, **🌾 Sạp Bán Lúa** & **⚒️ Tiệm Công Cụ** ngay trong khung nói chuyện!' }
      ]
    },
    {
      version: '0.14.2',
      date: '05/12/2026',
      title: '🗺️ Sửa Dịch Chuyển TP SGU & Nhà Tôi Trên Bản Đồ + Ẩn Zone Học Tập & Spawn Ngay Thành Phố Cho Chế Độ Tự Do!',
      items: [
        { tag: 'SỬA LỖI', text: '🗺️ Sửa lỗi `warpToZone()` chặn dịch chuyển sang **🏙️ Thành Phố SGU (Zone 89)** và **🏡 Nhà Của Tôi (Zone 90)**: nay bấm trực tiếp trên Bản Đồ Thế Giới, Danh Sách Nhảy Khu, Cổng Thành Phố hay nút Thăm Nhà đều dịch chuyển tức thì!' },
        { tag: 'CẢI TIẾN', text: '🌿 Tối ưu trải nghiệm cho người chơi **Không Tuyến Học Tập (Tự Do)**: tự động **ẩn toàn bộ các Zone học tập (Zone 1–6, Phòng Thi, KTX)** trên Bản Đồ Thế Giới & danh sách dịch chuyển (chỉ hiện **🏡 Nhà Tôi**, **🏙️ TP SGU**, **🎡 SGU Land**), đồng thời tài khoản mới chọn Tự Do sẽ **spawn ngay giữa quảng trường Thành Phố SGU** (có NPC Cố Vấn Phân Nhánh nếu sau này muốn đổi tuyến)!' }
      ]
    },
    {
      version: '0.14.1',
      date: '05/12/2026',
      title: '🎬 Cố Định Khung Video Player 1P Rạp Phim (Bỏ Xoay Nghiêng Méo Hình + Thêm Nút 📌 Ghim Video)!',
      items: [
        { tag: 'CẢI TIẾN', text: '🎬 Gỡ bỏ hiệu ứng xoay nghiêng `rotateY` làm méo khung video player khi xoay góc nhìn 1P trong rạp chiếu — khung video giờ nằm **cố định phẳng chuẩn 16:9** trên tường Bắc, đồng thời bắp rang & nước ngọt cố định theo mặt trước ghế thay vì bám theo mắt khi ngoái ra sau!' },
        { tag: 'MỚI', text: '📌 Thêm nút **[📌 Ghim Video]** ngay thanh điều khiển 1P: bật lên để giữ cứng khung video player đứng yên giữa màn hình trong lúc bạn vẫn thoải mái xoay 360° ngắm phòng chiếu & bạn bè đi lại xung quanh!' }
      ]
    },
    {
      version: '0.14.0',
      date: '05/12/2026',
      title: '🏙️ ĐẠI CẬP NHẬT: Thành Phố SGU (Zone 89) + 🏡 Nhà & Khu Vườn Của Tôi (Zone 90–91) + 🌾 Trồng Lúa Bán Xu + 🤝 Kết Bạn & Thăm Nhà!',
      items: [
        { tag: 'MỚI', text: '🏙️ Mở khóa vùng đất mới **[🏙️ Thành Phố SGU — Zone 89]** đi trực tiếp từ **Zone 1** hoặc **Công Viên SGU Land (Zone 95)** (và hiển thị trên Bản Đồ Thế Giới): gồm **🪑 Siêu Thị Nội & Ngoại Thất (24 món)**, **🌾 Sạp Thu Mua Lúa & Hạt Giống (25 Xu/bó)**, **⚒️ Tiệm Công Cụ Nông Trại** & **🏡 Cổng Khu Dân Cư**!' },
        { tag: 'MỚI', text: '🏡 Ra mắt **[🏡 Khu Vườn Nhà Tôi — Zone 90]** & **[🛋️ Bên Trong Nhà Tôi — Zone 91]**: có mảnh ruộng riêng để trồng lúa, sân vườn ngoài trời và không gian phòng riêng bên trong — hỗ trợ **đặt, xoay 4 hướng (`🔄 Xoay` / phím `R`) và cất đồ Nội/Ngoại thất** lưu thẳng lên Cloud!' },
        { tag: 'MỚI', text: '🌾 Hệ thống Nông Trại & Công Cụ: tặng miễn phí mặc định **⛏️ Cuốc Gỗ** + **5 🌱 Hạt Giống Lúa**! Cuốc đất → Gieo hạt → Chờ lúa chín vàng → Gặt nhận **+1 🌾 Bó Lúa (bán 25 Xu ở Thành Phố SGU) & rơi ra +2 🌱 Hạt Giống**! Có thể mua thêm **💧 Bình Tưới (chín nhanh 2x)**, **⚒️ Cuốc Sắt (3 ô)** & **✨ Cuốc Hoàng Kim (3×3)**!' },
        { tag: 'MỚI', text: '🤝 Hệ thống **Kết Bạn & Thăm Nhà**: nhấn vào người chơi trên bản đồ, danh sách Online, Bảng Xếp Hạng hoặc mục **[🤝 Bạn Bè]** để gửi/chấp nhận lời mời kết bạn và bấm **[🏡 Thăm Nhà]** ghé thăm khu vườn, ruộng lúa & nội thất nhà bạn bè (kể cả khi họ đang Offline)!' }
      ]
    },
    {
      version: '0.13.5',
      date: '04/12/2026',
      title: '👁️ Nâng Cấp Góc Nhìn 1P Rạp Phim Lên 3D Xoay 360° Toàn Phòng + Thấy Bạn Bè Di Chuyển Real-Time!',
      items: [
        { tag: 'MỚI', text: '🔄 Xoay góc nhìn tự do **360° toàn phòng chiếu phim** bằng cách kéo chuột/vuốt tay trên khung rạp, giữ nút **`◀ Trái` / `Phải ▶`** hoặc phím **`A / D` (`← / →`)**, bấm **`🎯 Màn Hình`** (hoặc phím **`R`**) để nhìn thẳng lại màn chiếu — màn hình video YouTube/MP4 xoay nghiêng theo phối cảnh 3D chuẩn trên tường Bắc!' },
        { tag: 'MỚI', text: '🚶 Hiển thị **tất cả người chơi khác trong Zone 92 di chuyển & ngồi ghế theo thời gian thực (Real-Time 3D)**: thấy bạn bè bước vào cửa EXIT, đi dọc thảm đỏ, quay trái/phải/ngồi ghế, có đủ chuyển động bước chân, hướng mặt chuẩn 4 chiều theo góc nhìn, Hào Quang Aura, tên & bong bóng chat trực tiếp ngay trong không gian 3D rạp chiếu!' }
      ]
    },
    {
      version: '0.13.4',
      date: '04/12/2026',
      title: '💫 Làm Dịu Vệt Splash Bóng Mờ Ban Đêm (Giữ Đúng Màu Hào Quang, Không Còn Cộng Sáng Trắng Chói)!',
      items: [
        { tag: 'CẢI TIẾN', text: '💫 Chuyển lớp phủ vệt Splash bóng mờ ban đêm từ chế độ cộng sáng (`lighter`) sang trộn màu chuẩn (`source-over`), giảm nguồn sáng nền chồng lấn của vệt chạy còn 1 điểm dịu nhẹ & bỏ tia trắng gắt — vệt bóng mờ ban đêm nay mượt, giữ đúng sắc màu của từng Aura và cực kỳ dễ nhìn!' }
      ]
    },
    {
      version: '0.13.3',
      date: '04/12/2026',
      title: '🎬 Nâng Cấp Rạp Chiếu Phim: 👁️ Góc Nhìn 1P Rạp Phim + Tự Tắt Nhạc Nền Game + Tự Ngồi Ghế + Căn Giữa Hàng Ghế Chuẩn 100%!',
      items: [
        { tag: 'MỚI', text: '👁️ Thêm chế độ [👁️ Góc Nhìn 1P] ngay trong Rạp Chiếu Phim SGU Cinema: thưởng thức video trực tiếp trên màn ảnh rộng viền rèm nhung đỏ + đèn tường cổ điển, thấy hàng ghế nhung phía trước, đồng đội thật đang ngồi xem cùng (kèm tên & bong bóng chat trực tiếp), hộp bắp rang bơ 🍿 & ly nước ngọt 🥤 16-bit trên tay ghế cùng hiệu ứng liếc nhìn parallax mượt mà!' },
        { tag: 'SỬA LỖI', text: '🔇 Tự động tắt hoàn toàn nhạc nền 16-bit của game khi mở phòng xem phim (chặn luôn vòng lặp tự bật lại nhạc nền) và tự bật lại êm ái ngay khi đóng rạp!' },
        { tag: 'CẢI TIẾN', text: '💺 Khi mở rạp xem phim trong Zone 92, nhân vật tự động di chuyển ngồi vào ghế nhung đỏ trống gần nhất, quay mặt lên màn chiếu và đồng bộ tư thế ngồi cho tất cả bạn bè trong rạp cùng thấy!' },
        { tag: 'CẢI TIẾN', text: '📐 Căn chỉnh lại 3 hàng ghế ngồi (6 trái • lối đi thảm đỏ 2 ô giữa • 6 phải), quầy bắp nước & máy chiếu đối xứng 100% với chính giữa màn chiếu và cửa ra vào!' }
      ]
    },
    {
      version: '0.13.2',
      date: '04/12/2026',
      title: '🎬 Sửa Khẩn Lỗi Chạm Ghế Rạp Phim Bị Spam Mở Màn Hình Chiếu & Treo Di Chuyển!',
      items: [
        { tag: 'SỬA LỖI', text: '🎬 Gỡ bỏ hoàn toàn lỗi tự kích hoạt mở rạp chiếu phim trong vòng lặp vẽ/di chuyển khi chạm ghế nhung đỏ trong SGU Cinema (Zone 92): giờ bạn có thể đi vào ngồi ghế & đứng dậy di chuyển hoàn toàn mượt mà, chỉ mở màn hình Watch Party khi chủ động bấm Space/A hoặc chạm trực tiếp vào màn chiếu!' }
      ]
    },
    {
      version: '0.13.1',
      date: '04/12/2026',
      title: '🎢 Sắp Xếp Chiều Sâu 3D Chuẩn Cho Đường Ray Tàu Lượn 1P (Cây, Đèn Điện & NPC Không Còn Đè Lên Đường Ray)!',
      items: [
        { tag: 'SỬA LỖI', text: '🎢 Đưa toàn bộ đoạn đường ray tàu lượn trên cao, đường ray đôi cận cảnh & đoàn tàu 4 toa từ xa vào chung hàng đợi sắp xếp chiều sâu 3D (`drawList`) có tính độ cao camera (`_sortD`): cây cối, cột đèn điện, NPC và công trình ở phía sau hoặc dưới gầm đường ray nay luôn nằm gọn PHÍA SAU đường ray, đồng thời các toa tàu vẫn nằm chuẩn phía trên mặt ray!' }
      ]
    },
    {
      version: '0.13.0',
      date: '04/12/2026',
      title: '🎬 Ra Mắt Rạp Chiếu Phim SGU Cinema (Watch Party Đồng Bộ Real-Time) + Cân Bằng Ánh Sáng Aura Ban Đêm Dịu Mắt!',
      items: [
        { tag: 'MỚI', text: '🎬 Thêm công trình [🎬 SGU CINEMA] phong cách Art-Deco cổ điển ngay quảng trường trung tâm SGU Land (bên cạnh Bar Club) dẫn vào Phòng Chiếu Phim riêng (Zone 92) với màn chiếu lớn, máy chiếu luồng sáng, quầy bắp nước & 3 dãy ghế nhung đỏ (đi vào ghế nhân vật tự ngồi xem phim cùng bạn bè)!' },
        { tag: 'MỚI', text: '🍿 Tích hợp trọn bộ Watch Party Đồng Bộ Real-Time: dán link YouTube, video MP4/WebM trực tiếp, stream HLS (.m3u8), Google Drive/Vimeo hoặc chọn phim mẫu — đồng bộ Play/Pause/Tua/Tốc độ tức thì theo thời gian thực giữa mọi thành viên trong phòng (tự bù lệch đồng hồ & tự bắt nhịp khi vào trễ), kèm Hàng Đợi Playlist chung, công tắc Host-Only/Mở quyền chung, thả cảm xúc bay (😂🔥❤️😮👏🍿) và Chat trực tiếp trong rạp!' },
        { tag: 'CẢI TIẾN', text: '✨ Hạ dịu độ sáng Hào Quang Aura & vệt bóng mờ vào buổi tối (gỡ bỏ lõi trắng chói đè lên mặt nhân vật, giảm cường độ đèn nền & hào quang 1P) — nhân vật nay hiển thị sắc nét rõ mặt 100% mà vẫn có ánh sáng màu dịu nhẹ lung linh ban đêm!' }
      ]
    },
    {
      version: '0.12.4',
      date: '04/12/2026',
      title: '✨ Hào Quang Aura & Vệt Splash Bóng Mờ Phát Sáng Rực Rỡ Vào Buổi Tối / Hoàng Hôn!',
      items: [
        { tag: 'MỚI', text: '🌟 Toàn bộ 6 Hào Quang Aura (🍃 Thảo Mộc, 🌸 Anh Đào, 🔥 Hỏa Long, ⚡ Lôi Thần, 🌌 Tinh Vân, 👑 Hoàng Kim) nay tỏa nguồn sáng động đúng màu chiếu sáng mặt đất xung quanh vào buổi tối & hoàng hôn, đồng thời vẽ thêm lớp hào quang phát sáng (Additive Glow) phía trên màn đêm để không bao giờ bị chìm!' },
        { tag: 'CẢI TIẾN', text: '💫 Nâng cấp Vệt Splash Bóng Mờ khi chạy/lướt xe rõ nét và lung linh hơn hẳn: kéo dài thành 7 bóng mờ mượt (460ms), tăng độ đậm, thêm quầng sáng tỏa màu + tia sao pixel rực sáng dọc đường chạy vào ban đêm (áp dụng cho cả bạn và đồng đội, kể cả góc nhìn 1P)!' }
      ]
    },
    {
      version: '0.12.3',
      date: '04/12/2026',
      title: '🎢 Sửa Thứ Tự Lớp Đường Ray & Toa Tàu Lượn 1P (Toa Tàu Luôn Nằm Chuẩn Phía Trên Đường Ray)!',
      items: [
        { tag: 'SỬA LỖI', text: '🎢 Đưa lớp vẽ đường ray đỏ-vàng cận cảnh (cả phía trước lẫn phía sau khi ngoái đầu 360°) xuống vẽ TRƯỚC các toa tàu & nâng nhẹ độ cao toa lên mặt ray — các toa tàu và bạn bè giờ luôn nằm gọn phía trên đường ray, không còn bị thanh ray vẽ đè lên!' }
      ]
    },
    {
      version: '0.12.2',
      date: '04/12/2026',
      title: '♟️ Tân Trang Bàn Cờ Vua 8×8 Vuông Đều Tuyệt Đối + Bộ Quân Cờ Pixel SVG 16-Bit Sắc Nét!',
      items: [
        { tag: 'CẢI TIẾN', text: '♟️ Khóa cứng lưới bàn cờ 8×8 vuông đều 100% (`grid-template-rows: repeat(8, minmax(0,1fr))`) trong khung gỗ óc chó – ngà kem cổ điển kèm tọa độ `a–h` / `1–8` sắc nét, không còn bị lệch chiều cao hàng trống so với hàng có quân!' },
        { tag: 'MỚI', text: '🎨 Vẽ riêng trọn bộ 6 quân cờ Vua – Hậu – Xe – Tượng – Mã – Tốt bằng SVG Pixel 16×16 sắc nét (Trắng ngà & Đen hoàng gia đính vàng), hiển thị chuẩn đồng đều trên mọi máy tính & điện thoại!' }
      ]
    },
    {
      version: '0.12.1',
      date: '04/12/2026',
      title: '🎠 Góc Nhìn 1P Hiển Thị Đủ 3 Lớp Ngựa Gỗ, Toa Tàu, Khoang Đu Quay, Thuyền Vịt & Xe Điện Của Bạn Bè (Ngồi Đúng Chỗ, Không Che Phương Tiện)!',
      items: [
        { tag: 'MỚI', text: '🎠 Trên Ngựa Gỗ Hoàng Gia (1P POV): hiển thị trọn vẹn cả 7 chú ngựa pastel + cột đồng vàng xung quanh đang nhấp nhô 3D; bạn bè ngồi chuẩn 3 lớp trên yên (không che đầu/cổ/bờm ngựa)!' },
        { tag: 'MỚI', text: '🎡🎢🗼🏴‍☠️🦢🚗 Áp dụng đồng bộ hiển thị 3 lớp (Lưng phương tiện → Bạn bè ngồi bên trong → Mũi/Thanh chắn/Kính phía trước) cho toàn bộ 7 trò chơi 1P: thấy 11 khoang Đu Quay, 3 toa Tàu Lượn (kèm thanh chắn vàng), 3 ghế Tháp Rơi (khung vai cam), 3 băng ghế gỗ Tàu Cướp Biển, cổ/mỏ Thiên Nga & đầu Xe Điện Đụng phát tia lửa của bạn bè rõ nét!' }
      ]
    },
    {
      version: '0.12.0',
      date: '04/12/2026',
      title: '📱 Tối Ưu Giao Diện Điện Thoại 1P POV Siêu Gọn + Follow Tự Lên/Xuống Mọi Trò Chơi + ♟️ Cờ Vua 16-Bit Ngay Máy Arcade 2P!',
      items: [
        { tag: 'CẢI TIẾN', text: '📱 Dọn sạch giao diện chướng mắt trên điện thoại khi bật Góc Nhìn 1P: tự động ẩn HUD trên trái, thanh quickbar & khung chat, thu gọn thanh nút điều khiển thành 1 dải nhỏ nằm sát mép dưới (5 trò tự chạy ẩn luôn tay cầm để xoay 360° toàn màn hình, riêng Đạp Vịt & Xe Điện giữ joystick gọn để lái)!' },
        { tag: 'MỚI', text: '👣 Nâng cấp tính năng Đi Theo Đồng Đội (Follow): khi người dẫn đầu lên Tàu Lượn, Đu Quay, Tháp Rơi, Tàu Cướp Biển, Ngựa Gỗ, Đạp Vịt hay Xe Điện Đụng, bạn sẽ TỰ ĐỘNG lên chung trò chơi/phương tiện và khi họ xuống bạn cũng TỰ ĐỘNG xuống đi theo tiếp!' },
        { tag: 'MỚI', text: '♟️ Thêm trò [♟️ CỜ VUA 8×8 16-BIT] ngay trong tủ máy Arcade 2P (cạnh Cờ Caro & Oẳn Tù Tì): đầy đủ luật hợp lệ (nhập thành, phong hậu, báo chiếu tướng, chiếu bí, hòa pat), gợi ý ô đi/ăn quân, đấu 2P Realtime Online (tự xoay bàn cho quân Đen), đấu Bot SGU thông minh & chế độ Khán Giả Xem Trực Tiếp!' }
      ]
    },
    {
      version: '0.11.4',
      date: '04/12/2026',
      title: '🎢 Sửa Dứt Điểm Bóng Ma Đồng Đội Vẫn Ngồi Tàu Lượn Vài Giây Sau Khi Cả 2 Đã Kết Thúc!',
      items: [
        { tag: 'SỬA LỖI', text: '🧹 Tự động xóa trạng thái `parkRide` cũ của toàn bộ thành viên vừa hoàn thành chuyến + thêm thời gian chờ chống hút ngược gói tin trễ & cộng độ tuổi gói tin (`elapsedMs + ageMs`) khi đọc `remotePlayers` — vừa kết thúc chuyến là cả 2 xuống ga cùng lúc ngay lập tức, không còn thấy bạn bè bị lặp lại trên toa!' }
      ]
    },
    {
      version: '0.11.3',
      date: '04/12/2026',
      title: '🎢 Sửa Triệt Để Lỗi Lệch Tiến Trình & Văng Khỏi Ghế Khi Đi Tàu Lượn (Và Mọi Trò Chơi Nhóm) Giữa 2 Máy!',
      items: [
        { tag: 'SỬA LỖI', text: '⏱️ Đồng bộ tiến trình Tàu Lượn, Đu Quay, Tháp Rơi Tự Do theo thời gian tương đối (`elapsedMs`) quy đổi về đồng hồ máy cục bộ thay vì dùng mốc `Date.now()` thô giữa các máy — triệt tiêu hoàn toàn lỗi lệch giờ giữa 2 máy tính làm người ngồi sau bị chạy trước & kết thúc sớm!' },
        { tag: 'SỬA LỖI', text: '🛡️ Không phát gói tin xóa ghế (`state: idle`) khi một người kết thúc vòng tự nhiên và chặn gói tin `idle` lạc văng người đang chạy giữa chừng ra khỏi ghế — cả đoàn cùng khởi hành và về đích trọn vẹn!' }
      ]
    },
    {
      version: '0.11.2',
      date: '04/12/2026',
      title: '🏔️ Toàn Cảnh 360° Các Zone Khác Ở Phía Xa Trong Góc Nhìn 1P + Nâng Cấp Tay Lái Xe Điện & Đạp Vịt Siêu Mượt!',
      items: [
        { tag: 'MỚI', text: '🏔️ Giả lập toàn cảnh 360° các Zone khác ngoài biên Công Viên SGU Land trong góc nhìn 1P (đúng phương hướng Bản Đồ Thế Giới + đồng bộ Sáng/Tối/Bình Minh/Hoàng Hôn/Thời Tiết): Tây thấy Z1 Làng SGU & Phòng Thi, Tây Bắc thấy Z2 Hẻm Núi 3NF, Đông Bắc thấy Z3 Pháo Đài Cyber phát sáng Neon & Z5 Đỉnh Tuyết cực quang, Đông thấy Z4 Mùa Thu & Z6 Thành Trì Chung Kết cột sáng vàng, Nam thấy Biển Xanh & Đảo Nhà Hải Đăng!' },
        { tag: 'CẢI TIẾN', text: '🚗🦢 Lột xác cảm giác lái Xe Điện Đụng & Đạp Vịt Thiên Nga dễ điều khiển hơn hẳn: trong góc nhìn 1P lái chuẩn Arcade thật ([W/S] tiến/lùi theo đúng mũi xe/thuyền, [A/D] bẻ lái xoay mượt 360° không bị đảo ngược hướng); ở góc nhìn 3P tăng tốc độ, độ bám đường & phanh gọn không còn trôi trượt!' }
      ]
    },
    {
      version: '0.11.1',
      date: '04/12/2026',
      title: '🚑 Sửa Nóng Lỗi Đứng Màn Hình Khi Dịch Chuyển Qua Bản Đồ / Vào Zone 1–6!',
      items: [
        { tag: 'SỬA LỖI', text: '🚑 Sửa triệt để lỗi biến `m` bị ra ngoài phạm vi khối `if (isFpvActive)` khi vẽ Mini-Map ở các Zone có Boss (Zone 1–6), vốn làm ngắt vòng lặp `gameLoop` khiến màn hình bị đứng ngay khi dịch chuyển hoặc đăng nhập lại!' },
        { tag: 'SỬA LỖI', text: '🛡️ Bọc an toàn `try/catch` quanh `drawWorld` trong `gameLoop` và kiểm tra ô hợp lệ khi bay tới đồng đội trên World Map để tránh kẹt trong công trình/hồ nước.' }
      ]
    },
    {
      version: '0.11.0',
      date: '04/12/2026',
      title: '✨ Đăng Ký Tài Khoản Mới (Skin → Chọn Nhánh / Không Nhánh) + NPC Cố Vấn Phân Nhánh Tại Zone 1!',
      items: [
        { tag: 'MỚI', text: '✨ Thêm tab & nút [✨ Đăng Ký] ngay trên màn hình Đăng Nhập (nhập Tài khoản, Mật khẩu, Xác nhận mật khẩu), kèm file SQL migration 05_register_and_branch.sql (bcrypt trên Supabase + tự động hỗ trợ fallback cục bộ nếu chưa chạy SQL)!' },
        { tag: 'MỚI', text: '🎨🧭 Luồng khởi tạo 2 bước cho tài khoản mới: Bước 1 tự thiết kế Skin 16-bit & tên hiển thị → Bước 2 chọn 1 trong 4 Nhánh Học Tập (Thông / Hải / Bảo / Kiên) hoặc chọn "🌿 Không Nhánh (Chế Độ Tự Do & Giải Trí)"!' },
        { tag: 'MỚI', text: '🌿 Chế độ "Không Nhánh" (free_roam): đi vào bụi cỏ cao KHÔNG hiện câu hỏi và KHÔNG được đánh Boss — thoải mái dạo chơi Công Viên SGU Land, nuôi Pet, mua Hào Quang/Xe & chơi Mini-Game cùng bạn bè!' },
        { tag: 'MỚI', text: '🧭 Thêm NPC [Cố Vấn Phân Nhánh] ngay mặt tiền đại lộ chính Zone 1 (vị trí x=13, y=6) cho phép chọn hoặc đổi nhánh học tập / chuyển qua lại chế độ Không Nhánh bất cứ lúc nào mà vẫn giữ nguyên Skin, Xu, Pet & Phương tiện!' }
      ]
    },
    {
      version: '0.10.2',
      date: '04/12/2026',
      title: '🎨 1P POV Pixel Y Hệt Game Gốc (SNES Mode-7 + Sprite Thật 27 Công Trình), Đồng Bộ Thời Tiết & Sáng/Tối Bình Minh-Hoàng Hôn + Sửa Triệt Để Lag Ngựa Gỗ!',
      items: [
        { tag: 'MỚI', text: '🎨 Nâng cấp toàn bộ thế giới 1P POV dùng 100% ĐỒ HỌA PIXEL GỐC CỦA GAME: mặt đất SNES Mode-7 dệt trực tiếp từng pixel từ bản đồ Zone 95 (cỏ, lối đi, nước hồ nhấp nhô, hoa sen, sân xe điện 12×7), toàn bộ 27 công trình chụp sống từ pixel-art gốc (Đu Quay, Tháp Rơi, Ngựa Gỗ, Tàu Cướp Biển, Nhà Ma, Bar Club, 7 gian hàng...), cây cối, cột đèn phát sáng ban đêm và nhân vật bạn bè xoay đúng hướng mặt/lưng/nghiêng!' },
        { tag: 'MỚI', text: '🌅🌧️ Đồng bộ hoàn toàn bầu trời, ánh sáng, mây, mặt trời/trăng/sao & đèn lồng trong góc nhìn 1P theo THỜI GIAN THẬT hoặc nút chỉnh giờ (🌅 Bình Minh, ☀️ Sáng, 🌇 Hoàng Hôn, 🌙 Đêm) và THỜI TIẾT THẬT của Zone 95 (☀️ Nắng, 🌧️ Mưa rơi, ❄️ Tuyết rơi, ⛈️ Giông sét chớp pixel)!' },
        { tag: 'SỬA LỖI', text: '⚡ Sửa triệt để lỗi giật lag nặng khi bật góc nhìn thứ nhất trên Ngựa Gỗ Hoàng Gia (tối ưu công thức xoay góc O(1) thay vì vòng lặp bị tràn radian từ timestamp) + tự động bỏ qua lượt vẽ 3P thừa khi đang ở chế độ 1P giúp cả 7 trò chơi chạy siêu mượt 60 FPS!' }
      ]
    },
    {
      version: '0.10.1',
      date: '04/12/2026',
      title: '🔄 Nâng Cấp Góc Nhìn 1P Lên 360° Free-Look + Chiếu 3D Đúng Tọa Độ Toàn Bộ 27 Khu Chơi & Thấy Rõ Đồng Đội Xung Quanh!',
      items: [
        { tag: 'MỚI', text: '🔄 Xoay đầu 360° & ngước lên/cúi xuống tự do trong chế độ 1P POV bằng cách KÉO CHUỘT / VUỐT CẢM ỨNG trực tiếp trên màn hình (hoặc phím A/D/W/S trên 5 trò tự chạy), kèm thanh La Bàn (N/NE/E/SE/S/SW/W/NW) và nút [🎯 Nhìn Thẳng [R]] / double-click để trả về chính diện!' },
        { tag: 'MỚI', text: '🎡 Chiếu phối cảnh 3D ĐÚNG TỌA ĐỘ THẬT của toàn bộ 27 công trình trong Zone 95 (Đu Quay, Tháp Rơi, Ngựa Gỗ, Tàu Cướp Biển, Nhà Ma, Bar Club, Hồ Thiên Nga, Sân Xe Điện 12×7, 7 Gian Hàng Hội Chợ, Đài Nước, Chú Hề, đường ray Tàu Lượn trên cao & Pháo Hoa đang nổ) theo đúng vị trí thật của bạn!' },
        { tag: 'MỚI', text: '👥 Thấy trực tiếp TẤT CẢ BẠN BÈ ONLINE xung quanh (đúng nhân vật pixel thật, thú cưng, bảng tên, bong bóng chat & biểu cảm) dù họ đang đi bộ, chơi gian hàng, lái thuyền vịt/xe điện hay đang ngồi ghế kế bên bạn trên cùng trò chơi!' }
      ]
    },
    {
      version: '0.10.0',
      date: '04/12/2026',
      title: '👁️ CHẾ ĐỘ GÓC NHÌN THỨ NHẤT (1P POV 16-BIT) CHO CẢ 7 TRÒ CHƠI & PHƯƠNG TIỆN SGU LAND!',
      items: [
        { tag: 'MỚI', text: '👁️ Thêm nút [👁️ Góc Nhìn 1P [C]] / [🎥 Góc Nhìn 3P [C]] (hoặc bấm phím C) ngay trên thanh điều khiển khi lên 7 trò chơi — chuyển mượt tức thì giữa góc nhìn thứ 3 & góc nhìn thứ nhất 16-Bit Pseudo-3D mà vẫn giữ nguyên Mini-Map, HUD, Chụp Ảnh [K] & đồng bộ Multiplayer!' },
        { tag: 'MỚI', text: '🎢🗼🏴‍☠️ Cảm giác mạnh 1P POV: Tàu Lượn Siêu Tốc (đường ray đỏ-vàng 3D lao vút, nghiêng cua, thấy toa phía trước & thanh chắn rung), Tháp Rơi Tự Do (công viên thu nhỏ dần ở độ cao 65m dưới chân lủng lẳng + rơi tự do rung lắc cực phê) & Tàu Cướp Biển (chân trời nghiêng/lắc ±65° qua mũi tàu & buồm đầu lâu)!' },
        { tag: 'MỚI', text: '🎡🎠🦢🚗 Thư giãn & Lái xe 1P POV: Đu Quay Khổng Lồ (khung kính toàn cảnh 360°), Ngựa Gỗ Hoàng Gia (đầu ngựa + cột đồng nhấp nhô & rạp xoay 360°), Đạp Vịt Thiên Nga (cổ thiên nga, sóng nước & thấy đồng đội trên hồ) & Xe Điện Đụng (vô-lăng xoay theo A/D, đồng hồ KM/H, thấy 3 chiếc xe thật khác phóng 3D & hiệu ứng 💥 BOING!! tóe lửa trên kính)!' },
        { tag: 'MỚI', text: '🐾 Nhìn sang góc màn hình 1P POV còn thấy Thú Cưng của bạn đang ngồi trong phương tiện mini riêng đồng hành kế bên (hoặc Chim Vàng Anh đậu trên thanh chắn hót ♪)!' }
      ]
    },
    {
      version: '0.9.5',
      date: '04/12/2026',
      title: '🛠️ Sửa Lỗi Bấm [Space] Bị Quay Về Start Game + Giảm Độ Khó Mọi Mini-Game Còn Lại + Đầy Đủ SFX Cho Mọi Mini-Game & Máy Bán Hàng!',
      items: [
        { tag: 'SỬA LỖI', text: '⌨️ Sửa triệt để lỗi bấm phím [Space] khi đang chơi Bóng Rổ, Máy Đấm 999, Gắp Thú, Vòng Quay hay Câu Cá bị kẹt kích hoạt tương tác ngoài map làm quay lại màn hình Start Game (tự động khóa phím thế giới khi đang mở modal & gỡ focus nút bấm)!' },
        { tag: 'CÂN BẰNG', text: '🎮 Giảm độ khó tất cả các game khác (giữ nguyên Bóng Rổ, Nhảy Audition mới giảm & Cờ Caro): Đập Bug (25s, nốt hiện lâu 0.9s, ít bom), Gắp Thú (cần gắp đi chậm, tầm bắt rộng & tỷ lệ giữ 95%), Bắn Bóng Bay (22s, bóng to & bay chậm, ít bom), Máy Đấm 999 KG (5.5s, +48~52 KG/cú rất dễ đạt 999 KG), Oẳn Tù Tì đấu Bot (dễ thắng hơn), Nhà Ma (đèn pin sáng rộng hơn & ma đi chậm hơn) & Câu Cá (vùng xanh rộng & kim chạy chậm)!' },
        { tag: 'ÂM THANH', text: '🔊 Bổ sung hiệu ứng âm thanh (SFX) 16-bit sống động cho mọi thao tác trong tất cả Mini-Game (chỉnh cần gắp, tiếng bắn trượt/trúng bóng, đấm bao cát + chuông 999 KG, đập bug/bom, swish bóng rổ, rớt lon máy bán nước, tiếng nổ bắp xe bắp rang & mọi tiệm/máy bán hàng)!' }
      ]
    },
    {
      version: '0.9.4',
      date: '04/12/2026',
      title: '🎡 Dịch Vị Trí + Lối Đi Sau Rộng Cho Đu Quay, Tháp Rơi & Tàu Cướp Biển, Làm Mờ Riêng Cá Nhân & Phương Tiện Mini Kế Bên Cho Pet!',
      items: [
        { tag: 'CẢI TIẾN', text: '🎡🏴‍☠️🗼 Dịch vị trí & nới rộng lối đi phía sau cho Đu Quay Khổng Lồ (y=3, 6 hàng đi bộ sau), Tàu Cướp Biển (y=5, 6 hàng đi bộ sau) và Tháp Rơi Tự Do (y=3, 6 hàng đi bộ sau) thẳng hàng ngay ngắn dọc đại lộ phía Bắc giống Ngựa Gỗ Hoàng Gia!' },
        { tag: 'MỚI', text: '🐾 Thú cưng mang theo (Mèo/Chó) nay có PHƯƠNG TIỆN MINI RIÊNG kế bên thay vì ngồi chồng lên nhân vật: 🐥 Phao Vịt Con Mini (Đạp Vịt), 🏎️ Xe Điện Mini (Xe Điện Đụng), 🚃 Toa Sidecar Mini (Tàu Lượn), 🧺 Khoang Đu Quay Mini (Đu Quay), 🐴 Ngựa Gỗ Mini (Ngựa Gỗ), ⛵ Xuồng Cướp Biển Mini (Tàu Cướp Biển), 🪑 Ghế Rơi Mini (Tháp Rơi) & ván trượt/mây mini khi chạy phương tiện trên map!' },
        { tag: 'CẢI TIẾN', text: '👁️ Hiệu ứng làm mờ công trình/trò chơi khi bước ra phía sau nay CHỈ hiển thị cục bộ trên màn hình của người đang đi ngang qua — không làm mờ trên màn hình đồng đội khác!' }
      ]
    },
    {
      version: '0.9.3',
      date: '04/12/2026',
      title: '🕹️ Đồng Bộ Toàn Bộ Menu Xe Điện/Đạp Vịt & Giao Diện Bên Trong Mọi Mini-Game Sang Arcade Pixel CRT 16-Bit + Giảm Độ Khó Bóng Rổ & Nhảy Audition!',
      items: [
        { tag: 'CẢI TIẾN', text: '🦢🚗 Nâng cấp menu Đạp Vịt Thiên Nga & chọn Xe Điện Đụng (4 xe thật trong sân 12×7) sang giao diện máy Arcade Pixel CRT 16-Bit đồng bộ (icon SVG pixel riêng, khung viền vuông sắc nét, đèn marquee, nút chọn xe 16-bit)!' },
        { tag: 'CẢI TIẾN', text: '🕹️ Lột xác toàn bộ giao diện BÊN TRONG mọi Mini-Game & 2P Arcade sang chuẩn tủ máy Arcade Pixel CRT 16-Bit: Máy Đấm Đo Lực 999 KG (màn LED đỏ 10 vạch + bấm Space đấm), Bóng Rổ, Nhảy Audition, Cờ Caro 11×11 & Oẳn Tù Tì BO5 (cả chế độ người chơi & khán giả xem trực tiếp), Đập Bug, Gắp Thú, Vòng Quay (viền bóng đèn nhấp nháy) & Bắn Bóng Bay!' },
        { tag: 'CÂN BẰNG', text: '🏀💃 Giảm mạnh độ khó của Bóng Rổ (kim chạy chậm hơn ~55%, mở rộng vùng Xanh +2 lên 50% thanh lực và vùng Vàng SWISH +3 lên 22%) & Nhảy Audition (tốc độ nốt rơi chậm hơn 2x từ 3.2 → 1.55, giãn khoảng cách giữa các nốt, nới vùng bấm PERFECT/GREAT rộng hơn + hiện rõ phím [A/S/W/D]) để ai cũng chơi mượt tay!' }
      ]
    },
    {
      version: '0.9.2',
      date: '04/12/2026',
      title: '🎠 Mở Rộng Lối Đi Sau Ngựa Gỗ + Mờ Khi Đi Phía Sau, Cầu Vượt Tàu Lượn Trên Đầu & Pet Tham Gia Chung Trò Chơi/Mini-Game!',
      items: [
        { tag: 'CẢI TIẾN', text: '🎠 Dịch Ngựa Gỗ Hoàng Gia xuống 1 ô & nới vùng đi bộ phía sau rộng thênh thang (5 hàng trống phía sau mái rạp), đồng thời tự làm mờ Ngựa Gỗ khi đi bộ phía sau nhưng vẫn giữ rõ 100% lúc đang ngồi cưỡi ngựa!' },
        { tag: 'CẢI TIẾN', text: '🎢 Đường ray Tàu Lượn trên không nay nằm chuẩn vật lý PHÍA TRÊN ĐẦU nhân vật (trụ thép nằm dưới chân, cầu ray vượt cổng vào nâng cao rõ rệt và tự mờ nhẹ trong suốt khi bạn bước ngang qua phía dưới)!' },
        { tag: 'MỚI', text: '🐾 Thú cưng đang mang theo (Mèo Trắng, Mèo Đen, Chó Trắng, Chó Đen) nay THAM GIA CHUNG mọi trò chơi: cùng ngồi trên Đu Quay, Ngựa Gỗ, Tàu Lượn, Tàu Cướp Biển, Tháp Rơi, Thuyền Vịt, Xe Điện Đụng và nhảy cổ vũ trực tiếp trong cả màn hình lẫn bên cạnh máy Mini-Game Arcade (riêng Chim Vàng Anh vẫn đậu trên vai nhân vật)!' }
      ]
    },
    {
      version: '0.9.1',
      date: '04/12/2026',
      title: '🛠️ Sửa Đứng Màn Hình Khi Bấm Biểu Cảm [G] Lúc Đang Chơi Trò Chơi, Nâng Cấp Giao Diện Máy Arcade Pixel CRT 16-Bit & Thêm Menu Xe Bắp Rang!',
      items: [
        { tag: 'SỬA LỖI', text: 'Sửa triệt để lỗi đứng màn hình khi bấm phím [G] biểu cảm lúc đang ngồi trên Đu Quay/Tàu Lượn/Ngựa Gỗ/Tháp Rơi/Đạp Vịt/Xe Điện (thiếu tham số canvas ctx trong drawEmoteBubble) & chặn mở vòng tròn G/V khi đang mở modal!' },
        { tag: 'CẢI TIẾN', text: '🕹️ Thiết kế lại toàn bộ màn hình PRESS START, Bảng Xếp Hạng HALL OF FAME, Máy Bán Nước & Xe Bắp theo chuẩn 16-Bit Coin-Op Arcade CRT (viền vuông pixel, sọc scanline, icon SVG pixel riêng cho từng máy, dòng nhấp nháy FREE PLAY / CREDIT 01)!' },
        { tag: 'MỚI', text: '🍿 Xe Bắp Rang & Kẹo Bông SGU Land nay có Menu mua 5 món (Bắp Bơ, Phô Mai, Caramel, Kẹo Bông Cầu Vồng, Combo Bắp+Kẹo) kèm hiệu ứng rung xe nổ bắp bay tung tóe!' }
      ]
    },
    {
      version: '0.9.0',
      date: '04/12/2026',
      title: '🪩 ĐẠI NÂNG CẤP SGU LAND: Bar Club Audition Nhạc Riêng, Arcade Start & BXH + Hoạt Cảnh Chơi Trực Tiếp, Đạp Vịt & Xe Điện Tự Do, Máy Nước Rung Rớt Lon & Nhà Ma Random Map!',
      items: [
        { tag: 'MỚI', text: '🕹️ Màn hình PRESS START phong cách máy Arcade + nút 🏆 Bảng Xếp Hạng đồng bộ nhóm cho Gắp Thú, Vòng Quay, Đập Bug, Bắn Bóng, Bóng Rổ, Đấm 999 & Audition — đồng đội đứng ngoài nhìn vào thấy ngay hoạt cảnh quăng bóng rổ, đập bug, quay vòng quay, đấm bao cát & gắp thú sống động!' },
        { tag: 'MỚI', text: '🦢 Đạp Vịt Tự Do: bấm xác nhận lên thuyền Thiên Nga rồi dùng WASD / Mũi tên tự do bơi khắp Hồ Tây Nam, bấm [Q] sẽ tự đạp vịt bơi về bờ (đồng đội thấy trực tiếp trên hồ)!' },
        { tag: 'MỚI', text: '🚗 Bãi Xe Điện Đụng mở rộng lên 12×7 với 4 chiếc xe thật đỗ sẵn trong bãi: bấm xác nhận để chọn lấy 1 chiếc xe có sẵn chạy tự do & đụng các xe còn lại bắn tia lửa BOING, bấm [Q] để trả xe rời bãi!' },
        { tag: 'MỚI', text: '🪩 Sàn nhảy Audition chuyển thành Nhà Bar Club (Zone 93) có không gian Club đèn LED cầu vồng, đèn laser quét, Quầy Bar Bartender, 🎧 DJ SGU đánh nhạc và bản nhạc EDM Club 16-bit riêng!' },
        { tag: 'MỚI', text: '🥤 Máy Bán Nước có Menu chọn 5 loại đồ uống (Nước Suối miễn phí, Trà Xanh, Trà Sữa, Cà Phê Sữa Đá, Sting Turbo 8s) kèm hiệu ứng máy rung lắc mạnh & rớt lon nước nhảy tưng ra khỏi khe!' },
        { tag: 'MỚI', text: '👻 Nhà Ma 16-Bit (Zone 94) nay tự động sinh Mê Cung Random Map hoàn toàn mới mỗi lần bước vào (đảm bảo 100% có đường thoát & ma đi tuần theo đúng hành lang mới)!' }
      ]
    },
    {
      version: '0.8.1',
      date: '04/12/2026',
      title: '🪑 Chỉnh Tỉ Lệ Nhân Vật Khi Ngồi Trên Trò Chơi: Hiện Rõ Toàn Bộ Thân Áo + Chân Ngồi (Hết Bị Lấp Chỉ Còn Đầu!)',
      items: [
        { tag: 'SỬA LỖI', text: 'Tăng tỉ lệ hiển thị thân áo (từ 62% lên 82%+) và bổ sung chân kẹp yên ngựa (Ngựa Gỗ) cùng chân đung đưa (Tháp Rơi Tự Do), hạ thanh chắn/mạn thuyền xuống đúng ngang hông để thấy rõ cả đầu, áo khoác, tay & dáng ngồi trên cả 6 trò chơi!' }
      ]
    },
    {
      version: '0.8.0',
      date: '04/12/2026',
      title: '🪑 Nâng Cấp Trò Chơi Công Viên Chuẩn Multiplayer: Ngồi Đúng Ghế Có Che Khuất 3D, Trưởng Chuyến Bắt Đầu & Chế Độ Khán Giả Xem Trực Tiếp Arcade 2P!',
      items: [
        { tag: 'CẢI TIẾN', text: '🪑 Sửa triệt để góc ngồi & lớp che khuất 3D cho cả 6 trò chơi: Ngựa Gỗ Hoàng Gia (đi vòng RA SAU trụ gương giữa khi quay phía sau và RA TRƯỚC khi quay phía trước!), Tàu Cướp Biển (ngồi gọn trong lòng thuyền nghiêng ±68°), Tháp Rơi Tự Do (ngồi đúng 4 ghế cài thanh an toàn ngang người), Tàu Lượn Siêu Tốc (ngồi đúng trong từng toa xe), Đu Quay Khổng Lồ (ngồi trong cabin kính) & Thuyền Thiên Nga!' },
        { tag: 'MỚI', text: '👥 Chơi Chung & Nhìn Thấy Nhau Realtime trên mọi trò chơi SGU Land! Ngựa Gỗ & Tàu Cướp Biển cho phép lên chơi chung tự do mọi lúc; còn Tàu Lượn, Tháp Rơi, Đu Quay & Đạp Vịt dùng cơ chế Phiên Chơi: người lên đầu tiên làm Trưởng Chuyến có nút [🚀 BẮT ĐẦU CHẠY!], bạn bè vào sau nhận ghế trống, và nếu chuyến đang chạy sẽ hiện đồng hồ đợi hết lượt!' },
        { tag: 'MỚI', text: '👀 Góc Arcade 2P (Cờ Caro 11×11 & Oẳn Tù Tì BO5 chạm 3 thắng) nay hiện trạng thái 🔴 ĐANG CHƠI ngay trên máy ở bản đồ; người vào sau xem trực tiếp từng nước đi / từng hiệp đấu ở Chế Độ Khán Giả và hiện rõ màn hình 🏁 VÁN CHƠI KẾT THÚC! khi phân thắng bại!' }
      ]
    },
    {
      version: '0.7.0',
      date: '04/12/2026',
      title: '🎪 ĐẠI TIỆC SGU LAND 64×40: Xe Điện Đụng, Nhà Ma Đèn Pin 16-Bit, Sàn Nhảy Disco Audition, Đạp Vịt Thiên Nga, Tàu Cướp Biển, Tháp Rơi Tự Do, Bóng Rổ, Đo Lực & Arcade 2P Online!',
      items: [
        { tag: 'MỚI', text: '🗺️ Mở rộng toàn bộ Công Viên Giải Trí SGU Land lên 64×40 siêu rộng rãi với đường ray Tàu Lượn uốn quanh trọn chu vi 64×40!' },
        { tag: 'MỚI', text: '🏴‍☠️ Tàu Cướp Biển Đung Đưa (±68°) & 🗼 Tháp Rơi Tự Do 65m (kéo chậm → nín thở đỉnh tháp → rơi tự do rung màn hình!) — tư thế ngồi chuẩn hướng, không bị mờ, bấm [Q] xuống sớm & [K] chụp ảnh!' },
        { tag: 'MỚI', text: '🚗 Sân Xe Điện Đụng Neon (đi thẳng vào tự lên xe lái, đụng 2 xe robot & đụng đồng đội online bắn tia lửa BOING cực vui!) & 🦢 Bến Đạp Vịt Thiên Nga lượn quanh hồ Tây Nam!' },
        { tag: 'MỚI', text: '👻 Nhà Ma 16-Bit (Zone 94): mê cung tối om chỉ soi sáng bằng đèn pin, 3 con ma pixel đi tuần hù "BÙ!" vui nhộn & đồng hồ đua kỷ lục thoát hiểm!' },
        { tag: 'MỚI', text: '💃 Sàn Nhảy Disco LED tự động nhảy múa + 🎧 Bàn DJ mở mini-game Audition 16-Bit (mũi tên/WASD + 4 nút mobile), kèm 🏀 Ném Bóng Rổ & 🥊 Máy Đấm Đo Lực 0–999 KG (tất cả đua Kỷ Lục & XP, chống lạm phát Xu!).' },
        { tag: 'MỚI', text: '🎮 Góc Arcade 2 Người Chơi Chung Realtime: ❌⭕ Cờ Caro 11×11 (5 ô thắng) & ✊✋✌️ Oẳn Tù Tì Online — đấu được cả với Bot SGU lẫn rủ đồng đội chơi trực tiếp!' }
      ]
    },
    {
      version: '0.6.3',
      date: '04/12/2026',
      title: '🪑 Chăm Chút Trải Nghiệm Công Viên: Tư Thế Ngồi Chuẩn Hướng Khi Đi Tàu Lượn/Đu Quay/Ngựa Gỗ, Xuống Bằng Phím [Q] & Không Làm Mờ Trò Chơi!',
      items: [
        { tag: 'CẢI TIẾN', text: 'Nhân vật nay tự động chuyển sang tư thế NGỒI (sit) và xoay ĐÚNG HƯỚNG di chuyển khi lên Tàu Lượn Siêu Tốc, Ngựa Gỗ Hoàng Gia & Đu Quay Khổng Lồ!' },
        { tag: 'CẢI TIẾN', text: 'Đổi phím xuống trò chơi sớm sang phím [Q] (nhấn WASD sẽ không bị rớt khỏi trò chơi ngoài ý muốn).' },
        { tag: 'SỬA LỖI', text: 'Giữ nguyên độ sắc nét 100% (không làm mờ/trong suốt) Đu Quay, Ngựa Gỗ và Ga Tàu Lượn khi nhân vật đang chơi phía trên!' }
      ]
    },
    {
      version: '0.6.2',
      date: '04/12/2026',
      title: '🎢 Tàu Lượn Chạy Vòng Quanh Toàn Zone SGU Land, Nâng Cấp Đu Quay Khổng Lồ & Ngựa Gỗ Hoàng Gia + Cân Bằng Kinh Tế Xu!',
      items: [
        { tag: 'MỚI', text: '🎢 Đường ray Tàu Lượn Siêu Tốc nay uốn lượn chạy VÒNG QUANH TOÀN BỘ 48×30 Công Viên SGU Land (lên dốc cao, thả dốc cực nhanh, 4 toa tàu chạy liên tục)! Click vào Ga Tàu Lượn để ngồi toa đầu vi vu trọn 1 vòng quanh công viên kèm đồng hồ tốc độ km/h & vệt gió!' },
        { tag: 'CẢI TIẾN', text: 'Nâng tầm trải nghiệm đồ họa & cảm giác chơi: 🎡 Đu Quay Khổng Lồ phóng to 8×8 (256×256px) với 12 cabin kính & vòng LED đuổi màu + đo độ cao; 🎠 Ngựa Gỗ Hoàng Gia phóng to 7×6 (224×192px) với mái rạp 2 tầng, 8 chú ngựa xếp lớp 3D & nhạc hộp cổ tích + thanh HUD gợi ý bấm [K] chụp ảnh ngay trên trò chơi!' },
        { tag: 'CẢI TIẾN', text: 'Chống lạm phát Xu — giữ trọng tâm kiếm Xu từ HỌC TẬP: gỡ hoàn toàn thưởng Xu từ Đập Bug / Bắn Bóng (chuyển sang đua Kỷ Lục cá nhân), Máy Gắp Thú chuyển sang sưu tầm 6 Thú Bông & Trà Sữa, Vòng Quay thưởng vật phẩm học tập & Pháo Hoa, giảm Xu Rương ẩn xuống 10–20 Xu kèm vật phẩm.' }
      ]
    },
    {
      version: '0.6.1',
      date: '04/12/2026',
      title: '🔧 Sửa Lỗi Dịch Chuyển Vào Công Viên SGU Land Từ Bản Đồ & Nối Liền Đường Tới Cổng Zone 1!',
      items: [
        { tag: 'SỬA LỖI', text: 'Sửa lỗi hàm warpToZone() chặn mã Zone 95 (SGU Land) do so sánh với unlockedZone: nay click đảo hồng 🎡 SGU LAND trên Bản Đồ Thế Giới, bấm nút trong Cài Đặt hay bước vào Cổng Zone 1 đều dịch chuyển mượt 100%!' },
        { tag: 'CẢI TIẾN', text: 'Nối liền đại lộ lát đá phía Bắc Zone 1 dẫn thẳng từ Phòng Thi Thử sang ngay trước Cổng Công Viên 🎡 SGU LAND (x=37, y=6) để dễ thấy và đi qua ngay.' }
      ]
    },
    {
      version: '0.6.0',
      date: '04/12/2026',
      title: '🎡 KHAI TRƯƠNG ZONE MỚI: CÔNG VIÊN GIẢI TRÍ SGU LAND (Đu Quay, Tàu Lượn, Ngựa Gỗ & 4 Mini-Game Hội Chợ Kiếm Xu)!',
      items: [
        { tag: 'MỚI', text: 'Mở cửa tự do Zone 95 [🎡 Công Viên Giải Trí SGU Land (48×30)] cho mọi thành viên ngay từ Zone 1 (qua Cổng 🎡 SGU LAND ở Zone 1, Bản Đồ Thế Giới 🗺️ hoặc nút vào nhanh trong ⚙️ Cài Đặt)!' },
        { tag: 'MỚI', text: 'Các trò chơi công viên 16-bit có thể NGỒI CHƠI TRỰC TIẾP: 🎡 Vòng Đu Quay Khổng Lồ xoay 8 cabin màu sắc, 🎢 Tàu Lượn Siêu Tốc uốn lượn, 🎠 Vòng Xoay Ngựa Gỗ cổ tích, 🍿 Xe Bắp Rang & Kẹo Bông, ⛲ Đài Phun Nước & 🎆 2 Bệ Pháo Hoa Rực Sáng!' },
        { tag: 'MỚI', text: '4 Gian Hàng Mini-Game Hội Chợ chơi trực tiếp kiếm Xu thật: 🔨 Đập Bug 16-Bit (Whack-a-Bug), 🕹️ Máy Gắp Thú Nhồi Bông (rinh 👑 +140 Xu), 🎰 Vòng Quay May Mắn SGU (trúng 💰 +130 Xu / Trà Sữa / Khiên) & 🎯 Bắn Bóng Bay Công Viên!' }
      ]
    },
    {
      version: '0.5.2',
      date: '04/12/2026',
      title: '🎆 Pháo Hoa Ban Đêm Rực Sáng Lung Linh (Bloom Ánh Sáng & Chiếu Sáng Cả Bầu Trời Đêm)!',
      items: [
        { tag: 'CẢI TIẾN', text: 'Đưa lớp pháo hoa lên trên lớp bóng tối ban đêm + thêm hào quang tỏa sáng (sky bloom), tia đuôi lấp lánh 2 vòng và nguồn sáng động chiếu rọi xuống mặt đất khi pháo hoa nổ vào buổi tối!' },
        { tag: 'CẢI TIẾN', text: 'Thêm ánh đèn vàng ấm cho bệ phóng 🎆 Pháo Hoa để dễ nhìn thấy quảng trường pháo hoa vào ban đêm.' }
      ]
    },
    {
      version: '0.5.1',
      date: '04/12/2026',
      title: '🌍 Map Siêu Rộng 64×36 + 7 Tương Tác Mới (Pháo Hoa, Lửa Trại, Máy Bán Nước, Đài Ước Nguyện, Trụ Dịch Chuyển), Sửa Rương Đè Người & Cài Đặt Gọn Đẹp!',
      items: [
        { tag: 'MỚI', text: 'Mở rộng siêu bản đồ toàn bộ 6 Zone lên 64×36 (gần gấp 3 lần bản gốc!) kèm 30 Rương Kho Báu ẩn (5 rương/Zone) và Mini-Map tự căn gọn!' },
        { tag: 'MỚI', text: '7 vật thể tương tác trực tiếp ngay trên bản đồ (Click hoặc Space): ⛲ Đài Phun Nước Ước Nguyện (tung 5 Xu trúng lộc Xu/Trà Sữa), 🪑 Ghế Đá Ngồi Chill, 🔥 Lửa Trại Nướng Kẹo, 🥤 Máy Bán Nước SGU (25% trúng x2 Trà Sữa), 🎆 Bệ Pháo Hoa Quảng Trường (bắn pháo hoa Realtime cả phòng xem!), 🌀 2 Trụ Dịch Chuyển Nhanh nội Zone & ⚡ Tấm Tăng Tốc Turbo trên đại lộ!' },
        { tag: 'SỬA LỖI', text: 'Sửa triệt để lỗi rương kho báu hiển thị đè lên nhân vật: đưa rương vào sắp xếp chiều sâu Y-Sort chuẩn & khóa va chạm.' },
        { tag: 'CẢI TIẾN', text: 'Thiết kế lại bảng ⚙️ Cài Đặt chia 3 nhóm siêu gọn gàng, dễ bấm và gỡ tính năng Câu Cá để đúng chất RPG ôn thi TechZone.' }
      ]
    },
    {
      version: '0.5.0',
      date: '04/12/2026',
      title: '🚀 ĐẠI CẬP NHẬT v0.5.0: Map Rộng 48×28, Rương Kho Báu, Thời Tiết, Tiệm Xe Z4, Câu Cá, Danh Hiệu, Daily Quests, Photo Mode, Raid Boss & Rung Chuông Vàng 4P!',
      items: [
        { tag: 'MỚI', text: 'Mở rộng toàn bộ 6 Zone ngoài trời từ 36×22 lên 48×28 (+70% diện tích!) với khu Công Viên Đông & Nam, đài phun nước động, cầu gỗ bắc qua hồ, ghế đá công viên và 18 Rương Kho Báu ẩn (3 rương/Zone)!' },
        { tag: 'MỚI', text: 'Khai trương [🛹 Tiệm Phương Tiện 16-Bit] tại Zone 4 (có không gian nội thất Gara riêng — Zone 96): 4 phương tiện cưỡi cực ngầu (+25% đến +40% tốc độ chạy, đồng bộ Realtime): Ván Trượt (300 Xu), Xe Đạp SGU (380 Xu), Cân Đẩu Vân (480 Xu), Đĩa Bay Mini (600 Xu)!' },
        { tag: 'MỚI', text: 'Mini-game [🎣 Câu Cá Bên Hồ]: đứng sát mép nước (~) bấm Space/E hoặc mở trong Cài Đặt để thả phao & giật 8 loài cá/kho báu (đến +160 Xu) — đồng đội đi ngang thấy nhân vật cầm cần câu Realtime!' },
        { tag: 'MỚI', text: 'Đấu trường 4 người Realtime: [🐉 Co-op Raid Boss 4 Người] (cùng đánh chung Siêu Boss 1.800 HP, bảng sát thương MVP, +150 Xu) & [🔔 Rung Chuông Vàng — Kahoot 16-Bit] (10 câu đua tốc độ, nhảy hạng trực tiếp)!' },
        { tag: 'MỚI', text: 'Hệ thống [📅 Nhiệm Vụ Hàng Ngày (phím Q)], [🏷️ 10 Danh Hiệu Trên Đầu Nhân Vật] đồng bộ Realtime, [🌦️ Thời Tiết Động] (Mưa có vệt nước, Bão sét, Tuyết rơi) và [📸 Chế Độ Chụp Ảnh Kỷ Niệm Polaroid (phím K)] tải thẳng file .PNG!' }
      ]
    },
    {
      version: '0.4.3',
      date: '04/12/2026',
      title: '⚡ Chuột Phải Vào Đồng Đội Mở Ngay Menu Tương Tác Nhanh 16-Bit!',
      items: [
        { tag: 'MỚI', text: 'Nhấp Chuột Phải trực tiếp lên nhân vật đồng đội bất kỳ trên bản đồ để bật ngay Menu Tương Tác Nhanh 16-Bit ngay cạnh con trỏ: Quăng Bánh Mì 🥖, Quăng Poop 💩, Đi Theo 👣, Thách Đấu 1v1 ⚔️, Tặng Trà Sữa 🧃 / 20 Xu 🪙, Ping vị trí 📍 hoặc mở Bảng Chi Tiết 🪪!' },
        { tag: 'CẢI TIẾN', text: 'Chuột phải vào nền đất trống vẫn kích hoạt Ping gọi bạn bè / giữ kéo 4 hướng mượt mà như trước.' }
      ]
    },
    {
      version: '0.4.2',
      date: '04/12/2026',
      title: '📍 Chuột Phải Ping Gọi Bạn Bè Realtime + Vòng Quay 4 Loại Ping 16-Bit!',
      items: [
        { tag: 'MỚI', text: 'Nhấp Chuột Phải bất kỳ vị trí nào trên bản đồ để bắn tín hiệu [📍 Tới đây!] Realtime (sóng sonar + cột sáng + âm thanh "Ting!" + nhấp nháy trên Mini-Map)!' },
        { tag: 'MỚI', text: 'Nhấn giữ Chuột Phải và kéo 4 hướng để chọn nhanh 4 tín hiệu gọi nhóm: ↑ 🔥 Đánh Boss • → ❓ Hỏi bài • ↓ 🎉 Tập trung • ← 👀 Xem chỗ này!' },
        { tag: 'MỚI', text: 'Hiển thị mũi tên chỉ hướng ở mép màn hình nếu đồng đội Ping ngoài khung nhìn cùng Zone, và hiện thông báo gọi tên Zone nếu đồng đội Ping ở Zone khác! Bổ sung phím [P] & nút [📍] trên tay cầm điện thoại + chuột phải bỏ chọn nhanh trong Tô Đen Code.' }
      ]
    },
    {
      version: '0.4.1',
      date: '03/12/2026',
      title: '🎯 Nâng Cấp Tô Đen Code Thật: Kéo Chuột Mượt Như IDE (PC) + Chạm 2 Điểm & Vuốt Cột Số Dòng (Mobile)!',
      items: [
        { tag: 'SỬA LỖI', text: 'Sửa triệt để lỗi không nắm kéo tô nhiều dòng được bằng chuột: nay giữ chuột trái kéo trực tiếp trên bất kỳ dòng code hay số dòng nào đều tô đen ngay theo thời gian thực + tự động cuộn mượt khi kéo sát mép trên/dưới!' },
        { tag: 'MỚI', text: 'Giải pháp riêng cực mượt cho điện thoại: (1) Mặc định bật sẵn chế độ [📍 Đầu→Cuối] — chạm dòng đầu để ghim xanh, cuộn thoải mái bằng 1 ngón rồi chạm dòng cuối để nối toàn bộ đoạn code; (2) Vuốt dọc trực tiếp trên cột số dòng bên trái để tô liên tục mà không cản thao tác cuộn đọc code!' },
        { tag: 'CẢI TIẾN', text: 'Bổ sung cặp nút [▲ +1 trên] / [▼ +1 dưới] để nới rộng vùng tô từng dòng cực chuẩn trên màn hình nhỏ.' }
      ]
    },
    {
      version: '0.4.0',
      date: '03/12/2026',
      title: '✨ Tiệm Hào Quang Zone 3 (Có Nội Thất Riêng • 250–500 Xu) & Hào Quang Tỏa Bao Bọc Toàn Thân!',
      items: [
        { tag: 'MỚI', text: 'Di chuyển [✨ Tiệm Hào Quang 16-Bit] sang mặt tiền đại lộ Zone 3 và mở thêm không gian nội thất riêng bên trong (Zone 97) với Pháp Sư Hào Quang cùng 6 bệ pha lê trưng bày sống động từng hiệu ứng hào quang!' },
        { tag: 'CẢI TIẾN', text: 'Thiết kế lại hoàn toàn 6 hiệu ứng Hào Quang: thay vòng tròn dưới đất bằng luồng linh khí tỏa sáng bao bọc toàn thân nhân vật (ngọn lửa Hỏa Long, dòng điện Lôi Thần, cánh hoa Anh Đào, thánh quang Thủ Khoa Hoàng Kim, tinh vân Bóng Đêm, linh khí Thảo Mộc) kèm bóng mờ trùng màu khi di chuyển!' },
        { tag: 'CẢI TIẾN', text: 'Điều chỉnh giá bán hợp lý theo cấp độ từ 250 Xu đến 500 Xu (🍃 250 • 🌸 300 • 🔥 350 • ⚡ 400 • 🌌 450 • 👑 500 Xu).' }
      ]
    },
    {
      version: '0.3.9',
      date: '03/12/2026',
      title: '👣 Nâng Cấp Auto-Follow: Tự Động Đi Theo Qua Zone Khác & Chạy Ngầm Cả Khi Đổi Tab!',
      items: [
        { tag: 'MỚI', text: 'Tính năng [👣 Đi Theo Bạn Này] nay tự động dịch chuyển theo đồng đội khi họ chuyển Zone, vào Pet Shop, Phòng Thi Thử hay về Nhà Riêng (nếu bạn đã mở khóa vùng đó)!' },
        { tag: 'SỬA LỖI', text: 'Bổ sung vòng lặp nền chạy độc lập với requestAnimationFrame: ngay cả khi người đang follow chuyển sang tab khác (hoặc thu nhỏ trình duyệt), nhân vật vẫn tự bước theo đồng đội và tự qua Zone theo thời gian thực!' },
        { tag: 'CẢI TIẾN', text: 'Tự động tránh kích hoạt trận bụi cỏ làm kẹt nhân vật khi đang follow ở tab nền.' }
      ]
    },
    {
      version: '0.3.8',
      date: '03/12/2026',
      title: '✨ Tiệm Hào Quang Zone 2 (6 Hào Quang 16-Bit + Bóng Mờ Khi Chạy) & Sửa Lỗi AFK Mất Tích!',
      items: [
        { tag: 'MỚI', text: 'Khai trương [✨ Tiệm Hào Quang 16-Bit] ngay quảng trường trung tâm Zone 2 (đồng giá 500 Xu/cái, xem trước hoạt ảnh trực tiếp, đồng bộ Realtime cả phòng cùng thấy và bật/tắt mọi lúc trong 🎒 Túi Đồ [B])!' },
        { tag: 'MỚI', text: 'Trọn bộ 6 Hào Quang độc quyền kèm bóng mờ sau lưng trùng màu khi di chuyển: 🔥 Hỏa Long (đỏ cam), ⚡ Lôi Thần (xanh điện), 🌸 Hoa Anh Đào (hồng phấn), 👑 Thủ Khoa Hoàng Kim (vàng sao 4 cánh), 🌌 Tinh Vân Bóng Đêm (tím huyền ảo), 🍃 Thảo Mộc Rừng Xanh (xanh ngọc)!' },
        { tag: 'SỬA LỖI', text: 'Sửa triệt để lỗi người chơi đứng yên/treo máy quá 45 giây bị biến mất khỏi bản đồ và danh sách Online: bổ sung nhịp giữ kết nối (heartbeat 15 giây) và bám sát Supabase Presence nên chỉ khi đóng hẳn tab mới rời phòng!' }
      ]
    },
    {
      version: '0.3.7',
      date: '03/12/2026',
      title: '🧩 Khôi Phục & Nâng Cấp Chế Độ Giải Đố Điền Code Vào Ô Trống (64 Bài Thực Chiến)!',
      items: [
        { tag: 'MỚI', text: 'Bổ sung kho 64 câu đố 🧩 Điền Code Vào Ô Trống chuẩn commit mới nhất (16 bài/thành viên: Thông, Hải, Bảo, Kiên) có nút [🏷️ Gợi ý từ] để bấm điền nhanh trên điện thoại hoặc tự gõ tay + phím Enter nộp ngay!' },
        { tag: 'MỚI', text: 'Thêm mục [🧩 Luyện Điền Ô Trống Code] ngay trong ⚙️ Cài Đặt (cạnh Luyện Tô Đen Code Thật) với bộ lọc 4 thành viên, lọc Zone 1–6, nhảy nhanh từng câu và thưởng +20 Xu, +30 XP/câu mới!' },
        { tag: 'CẢI TIẾN', text: 'Tích hợp dày đặc câu đố điền ô trống trở lại trong cả Bụi Cỏ lẫn TOÀN BỘ Boss 6 tầng của cả 4 tuyến (mỗi Boss đảm bảo có 1–2 câu điền ô trống)!' }
      ]
    },
    {
      version: '0.3.6',
      date: '03/12/2026',
      title: '📱 Tinh Chỉnh Joystick Xoay Ngang, Chống Nhầm Click-To-Walk & Thu Gọn Chữ Hội Thoại / Battle Mobile!',
      items: [
        { tag: 'CẢI TIẾN', text: 'Nâng vị trí Joystick Pixel & cụm nút A/B cao hơn 36–40px khỏi mép dưới khi xoay ngang điện thoại (thoát hẳn thanh vuốt Home iOS/Android) và giảm vùng chết (deadzone) để kéo đi xuống cực nhạy!' },
        { tag: 'SỬA LỖI', text: 'Chặn triệt để lỗi nhầm cảm ứng Joystick/Nút A với Click-to-Walk trên bản đồ bằng vùng đệm chống nhầm +28px quanh tay cầm và khóa sự kiện click giả trong 420ms sau khi nhả tay!' },
        { tag: 'CẢI TIẾN', text: 'Thu gọn toàn bộ kích thước chữ, khung thoại NPC, khung đấu Boss/Bụi cỏ (hiển thị lưới đáp án 2×2 gọn đẹp khi xoay ngang, sân đấu thu gọn để khỏi phải cuộn nhiều) chuẩn cỡ màn hình điện thoại!' }
      ]
    },
    {
      version: '0.3.5',
      date: '03/12/2026',
      title: '📱 Bộ Khung Handheld Mobile Riêng + Joystick Pixel + Nút Đỏ A (Space) + Icon iOS/Android!',
      items: [
        { tag: 'MỚI', text: 'Thiết kế riêng bộ khung máy chơi game cầm tay 16-bit (TECHZONE POCKET 16) cho điện thoại: màn hình game nằm gọn rõ nét phía trên, thanh công cụ mini 7 nút không tràn màn hình, HUD & hộp thoại thu gọn siêu thoáng, tự động thu gọn Chat để không che map!' },
        { tag: 'MỚI', text: 'Thêm Joystick Pixel 16-bit cảm ứng đa điểm (hỗ trợ vừa di chuyển vừa bấm nút, đẩy hết biên tự động Chạy nhanh Sprint!) và Nút A màu đỏ Pixel to rõ có chức năng y hệt phím Space (nói chuyện, tương tác, mở shop, qua thoại) kèm nút B đóng/hủy!' },
        { tag: 'MỚI', text: 'Hỗ trợ cả màn hình Dọc (tay cầm nằm riêng dưới màn hình) lẫn Ngang (tay cầm nổi trong suốt 2 góc), có nút chuyển [🕹️ Tay Cầm Mobile: Tự Động / Luôn Bật / Tắt] trong ⚙️ Cài Đặt!' },
        { tag: 'MỚI', text: 'Bổ sung trọn bộ Favicon & Icon Dấu Trang / Màn Hình Chính 16-bit chuẩn cho cả iOS (apple-touch-icon 180/167/152px + Web App Capable) lẫn Android (icon 192/512px + Maskable Adaptive Icon + manifest.json)!' }
      ]
    },
    {
      version: '0.3.4',
      date: '02/12/2026',
      title: 'Sửa Triệt Để Lỗi Treo Màn Hình Khởi Động Khi Chưa Đăng Nhập (TDZ Pet Catalog)!',
      items: [
        { tag: 'SỬA LỖI', text: 'Khắc phục hoàn toàn lỗi ReferenceError (PET_CATALOG chưa khởi tạo khi boot trước pet_engine) khiến người dùng mới vào trang không hiện bảng Đăng Nhập và bị đứng hình ở màn hình mặc định!' },
        { tag: 'CẢI TIẾN', text: 'Thêm cơ chế hẹn giờ timeout 3.5 giây cho khôi phục phiên Supabase khi mở trang, đảm bảo bảng Đăng Nhập luôn hiện tức thì kể cả khi mạng chập chờn.' }
      ]
    },
    {
      version: '0.3.3',
      date: '02/12/2026',
      title: '🎯 109 Bài Tô Đen Code Thật Đúng Phần Từng Người + Boss Tăng Độ Khó Theo Tầng + Phóng To Ô Code!',
      items: [
        { tag: 'SỬA LỖI', text: 'Chuẩn hóa lại 100% quyền sở hữu code cho từng thành viên theo tài liệu đồ án + lịch sử git mới nhất (commit 9feaa5d): Thông (28 bài: database/security/deps/auth/users/audit/reports/excel/vn_num), Hải (26 bài: employees/contracts/promotions/resignations/admin/AI LangGraph RAG), Bảo (29 bài: payrolls/payroll_import/leaves/overtime_requests/storage), Kiên (26 bài: attendances/operations HR chấm công ngược/ot_reconciliation/stores/mobile/schedules)!' },
        { tag: 'MỚI', text: 'Mở rộng kho 🎯 Tô Đen Code Thật từ 16 lên 109 câu chi tiết trên 29 file .py FULL thực tế, tích hợp thẳng vào bụi cỏ cao và trận Boss từng Zone kèm bộ lọc theo file .py và chọn nhanh từng câu!' },
        { tag: 'MỚI', text: 'Boss 6 tầng nay tăng dần độ khó & điều kiện mở khóa: Tầng 1 (3⚡, 3 câu, gõ ≥70%) → Tầng 2 (4⚡, 4 câu + 1 Tô Đen, ≥75%) → Tầng 3 (5⚡, 5 câu, ⏱️75s/câu, ≥80%) → Tầng 4 (6⚡, 6 câu + 2 Tô Đen, ⏱️65s) → Tầng 5 (7⚡, 7 câu, ⏱️55s, ≥85%, Phase 2) → Tầng 6 Hội Đồng Tuần 15 (8⚡ + đủ 5 Huy hiệu Z1–Z5, 8 câu + 3 Tô Đen, ⏱️50s, Phase 2 sai mất 2❤️)!' },
        { tag: 'MỚI', text: 'Thêm bộ nút [↕ Cao hơn], [⛶ Phóng to ô code] toàn màn hình và [A- / A+] chỉnh cỡ chữ cho TẤT CẢ ô đọc code (Tô Đen Code Thật, Preview Code, và Bách Khoa Kho Code)!' }
      ]
    },
    {
      version: '0.3.2',
      date: '02/12/2026',
      title: '💩 Quăng Poop Tương Tác + Hiệu Ứng POV Dính Màn Hình 5 Giây Rồi Mờ Dần!',
      items: [
        { tag: 'MỚI', text: 'Thêm nút [💩 Quăng Poop! (POV)] ngay cạnh Quăng Bánh Mì trong bảng tương tác đồng đội: cục poop 16-bit xoay bay cầu vồng trúng mặt đồng đội (dính mặt + bốc khói xanh + ruồi pixel bay vo ve trong 30 giây, đồng bộ Realtime cho cả phòng thấy)!' },
        { tag: 'MỚI', text: 'Hiệu ứng góc nhìn thứ nhất (POV Screen Splat) dành riêng cho người bị quăng: màn hình rung nhẹ khi trúng đòn, vết bẹp pixel & vệt chảy nhỏ giọt đè kín ống kính cùng khói bốc mùi/ruồi bay trong ~5 giây rồi tự mờ dần siêu mượt (hỗ trợ cả Poop lẫn Bánh Mì)!' },
        { tag: 'CẢI TIẾN', text: 'Bảng Người Chơi Online & cảnh PvP 1v1 ngồi bàn máy tính cũng hiển thị trạng thái [💩 Bốc mùi] theo thời gian thực!' }
      ]
    },
    {
      version: '0.3.1',
      date: '02/12/2026',
      title: 'Avatar Người Chơi Trên Mini-Map & Bản Đồ Rộng + Dịch Chuyển Tới Đồng Đội 1 Click!',
      items: [
        { tag: 'MỚI', text: 'Mini-Map góc trên phải nay hiển thị trực tiếp avatar khuôn mặt pixel mini của BẠN (viền vàng) và từng đồng đội Online cùng Zone (viền xanh ngọc) thay vì chấm vuông đơn điệu!' },
        { tag: 'MỚI', text: 'Bản Đồ Thế Giới Rộng hiển thị avatar pixel nhấp nhô của bạn và tất cả đồng đội đang ở từng khu vực, kèm thanh [🌀 Bay tới đồng đội] bấm 1 phát dịch chuyển thẳng tới chỗ bạn bè!' },
        { tag: 'CẢI TIẾN', text: 'Gỡ bỏ bộ file âm thanh giọng đọc để game & GitHub Pages tải siêu nhẹ, mượt mà hơn.' }
      ]
    },
    {
      version: '0.3.0',
      date: '02/12/2026',
      title: 'Dạng Câu Hỏi Mới: 🎯 Tô Đen Code Thật (File .py Full) + Diệt Tận Gốc Autofill Chat!',
      items: [
        { tag: 'MỚI', text: 'Ra mắt dạng câu hỏi sát buổi chấm thật nhất: 🎯 TÔ ĐEN CODE THẬT — mở nguyên file .py full từ đồ án (reports.py 2.237 dòng, deps.py, auth.py, users.py, employees.py, attendances.py), đề hỏi chức năng nào thì bạn kéo chuột bôi đen (hoặc click chọn dòng) đúng đoạn code đó!' },
        { tag: 'MỚI', text: 'Thêm mục [🎯 Luyện Tô Đen Code Thật] trong ⚙️ Cài Đặt gồm trọn bộ 16 bài full-file cho cả 4 thành viên (Thông, Hải, Bảo, Kiên — thưởng +20 Xu & +30 XP/bài mới) và tích hợp sẵn vào bụi cỏ các Zone 2–6!' },
        { tag: 'SỬA LỖI', text: 'Đổi ô Chat nhóm & ô Tìm người Online sang dạng contenteditable (không dùng thẻ <input>), diệt tận gốc 100% lỗi Chrome hiện gợi ý tài khoản/mật khẩu Facebook khi di chuột vào chat!' }
      ]
    },
    {
      version: '0.2.9',
      date: '02/12/2026',
      title: 'Tắt Gợi Ý Autofill Chrome Trên Chat + Cảnh Ngồi Bàn Máy Tính PvP & Animation IN BATTLE',
      items: [
        { tag: 'SỬA LỖI', text: 'Chặn triệt để bảng gợi ý tự động điền (Chrome Autofill) hiện đè lên khi di chuột vào ô Chat nhóm và ô Tìm người Online!' },
        { tag: 'MỚI', text: 'Khi 2 người chơi đấu PvP 1v1 trên cùng Zone, cả bản đồ sẽ thấy 2 người ngồi đối diện nhau qua bàn máy tính 16-bit có 2 laptop phát sáng, tia điện ⚡ VS và biểu ngữ nhấp nháy [⚔️ PVP 1V1 • IN BATTLE]!' },
        { tag: 'MỚI', text: 'Người chơi đang đánh Boss hoặc săn Quái trong bụi cỏ nay có vòng hào quang chiến đấu nhấp nhô, tia lửa pixel và bảng [⚔️ IN BATTLE] / [🌿 IN BATTLE] nổi trên đầu!' }
      ]
    },
    {
      version: '0.2.8',
      date: '02/12/2026',
      title: 'Giọng Đọc AI Clone Bằng Viterbox Cho Câu Hỏi & Giải Thích Đúng/Sai',
      items: [
        { tag: 'MỚI', text: 'Tích hợp giọng đọc tiếng Việt clone bằng Viterbox cho toàn bộ câu hỏi chiến đấu (Bụi Cỏ, Boss, Phòng Thi Thử) và giải thích chi tiết mỗi khi trả lời Đúng hoặc Sai!' },
        { tag: 'MỚI', text: 'Thêm nút bật/tắt [🎙️ Giọng Đọc: Bật / Tắt] ngay trong ⚙️ Cài Đặt (lưu tự động), kèm nút [🔊 Nghe] / [🔊 Nghe Giải Thích] để bấm nghe lại bất cứ lúc nào!' },
        { tag: 'CẢI TIẾN', text: 'Tự động giảm nhẹ âm lượng nhạc nền (BGM Ducking) khi giọng đọc phát để nghe cực rõ, và tự phục hồi nhạc nền ngay khi đọc xong!' }
      ]
    },
    {
      version: '0.2.7',
      date: '02/12/2026',
      title: 'Khung Chat Tự Làm Mờ Thông Minh & Danh Sách Người Online Gọn Gàng',
      items: [
        { tag: 'MỚI', text: 'Khung Chat nhóm tự động giảm mờ xuống 34% khi không tương tác để góc nhìn bản đồ thoáng rộng — tự sáng rõ 100% ngay lập tức khi di chuột vào, khi đang gõ tin hoặc khi có ai đó vừa nhắn tin (giữ sáng 6.5 giây rồi mờ lại êm ái)!' },
        { tag: 'MỚI', text: 'Thu gọn danh sách người Online trong khung chat thành 1 dòng cố định kèm nút [👥 X Online ▾] (không bao giờ kéo dài che màn hình dù phòng đông người!).' },
        { tag: 'MỚI', text: 'Bấm vào [👥 X Online ▾] (hoặc chip 🟢 Online góc trên trái) để mở Bảng Người Chơi Online dạng cuộn có ô tìm kiếm, lọc Cùng Zone, hiển thị avatar pixel + thú cưng và nút ⚡ Tương Tác tức thì!' }
      ]
    },
    {
      version: '0.2.6',
      date: '02/12/2026',
      title: 'Đom Đóm Ban Đêm Rải Rác Theo Tọa Độ Bản Đồ & Ánh Đèn Pet Shop',
      items: [
        { tag: 'MỚI', text: 'Chuyển toàn bộ đom đóm buổi tối sang tọa độ thế giới (world-space) rải rác tự nhiên khắp bụi cỏ, hoa và ven hồ của từng Zone — không còn bám dính trên màn hình khi di chuyển camera!' },
        { tag: 'CẢI TIẾN', text: 'Thêm ánh đèn vàng-xanh ngọc ấm áp ban đêm cho Cửa Hàng Pet Shop SGU (cả ngoài sân Zone 2 lẫn cửa sổ bên trong).' }
      ]
    },
    {
      version: '0.2.5',
      date: '02/12/2026',
      title: 'Vào Trong Nội Thất Pet Shop, Quầy Trà Sữa Ngoài Trời & 🎒 Túi Đồ Bật/Tắt Pet!',
      items: [
        { tag: 'MỚI', text: 'Bước thẳng qua cửa 🐾 Pet Shop SGU ở Zone 2 để vào hẳn không gian nội thất 16-bit bên trong: có Cô Chủ Pet Shop đứng quầy lễ tân, chuồng Mèo Trắng/Mèo Đen, đệm Chó Trắng/Chó Đen và cành đậu Chim Vàng Anh sống động!' },
        { tag: 'MỚI', text: 'Thiết kế lại Trà Sữa Mart (Zone 1 & Zone 4) thành 🧋 Quầy Trà Sữa ngoài trời siêu xinh có mái bạt sọc hồng-kem, dây đèn nhấp nháy, logo ly trà sữa trân châu, kệ topping và quầy gỗ phục vụ trực tiếp!' },
        { tag: 'MỚI', text: 'Thêm nút 🎒 Túi Đồ (phím tắt B) ngay trên thanh công cụ pixel: cho phép bật/tắt nhanh thú cưng, đổi qua lại giữa các bé Pet đã mua ở bất kỳ đâu và kiểm tra toàn bộ vật phẩm chiến đấu trong túi!' }
      ]
    },
    {
      version: '0.2.4',
      date: '02/12/2026',
      title: 'Cửa Hàng Thú Cưng (Pet Shop) Tại Zone 2 — 5 Bé Pet 16-Bit & Chim Đậu Vai!',
      items: [
        { tag: 'MỚI', text: 'Khai trương 🐾 Cửa Hàng Pet Shop SGU ngay tại Zone 2 (cạnh trục đường vàng phía Đông Bắc) với NPC Cô Chủ Pet Shop và tòa nhà pixel 16-bit có mái dấu chân vàng!' },
        { tag: 'MỚI', text: '5 thú cưng đồng giá 500 Xu/bé: 🐱 Mèo Trắng (Bông), 🐈‍⬛ Mèo Đen (Mực), 🐶 Chó Trắng (Cún Sữa), 🐕 Chó Đen (Milo) và 🐦 Chim Vàng Anh (Chíp).' },
        { tag: 'MỚI', text: 'Mèo & Cún chạy lon ton theo sát chủ, ngồi nghỉ vẫy đuôi thả tim khi bạn dừng và còn biết bơi qua ao hồ cùng bạn! Riêng Chim Vàng Anh bay lượn theo khi di chuyển và tự động bay đến đậu gọn trên vai hót líu lo ♪ khi bạn đứng yên!' },
        { tag: 'MỚI', text: 'Lưu vĩnh viễn danh sách Pet đã mua lên Cloud DB và đồng bộ Realtime để cả nhóm Online cùng nhìn thấy thú cưng của nhau trên bản đồ!' }
      ]
    },
    {
      version: '0.2.3',
      date: '02/12/2026',
      title: 'Bơi Qua Hồ Nước 16-Bit & Tự Động Mờ Nhà Khi Đi Ra Sau Nhà',
      items: [
        { tag: 'MỚI', text: 'Nhân vật nay có thể bơi tự do qua mọi ao hồ, mặt nước và lá sen (~ / O) bằng cả WASD lẫn Click-to-Walk: thân dưới chìm dưới mặt nước, vòng sóng lan tỏa, vệt rẽ nước, động tác quạt tay tung bọt trắng và âm thanh tùm nước SFX!' },
        { tag: 'MỚI', text: 'Hỗ trợ đồng bộ hiệu ứng bơi Realtime cho cả đồng đội Online khi cùng bơi trong hồ!' },
        { tag: 'MỚI', text: 'Khi đi vòng ra phía sau các ngôi nhà (Nhà Thông, FastAPI Lab, Trà Sữa Mart, Phòng Thi Thử), ngôi nhà sẽ tự động giảm opacity mượt mà (còn ~38%) để bạn luôn nhìn rõ nhân vật của mình phía sau!' }
      ]
    },
    {
      version: '0.2.2',
      date: '02/12/2026',
      title: 'Nâng Cấp Pixel Cỏ & Bụi Cỏ Rậm 16-Bit + Khung Chat Pixel Cổ Điển',
      items: [
        { tag: 'MỚI', text: 'Vẽ lại toàn bộ cỏ nền (4 biến thể có cụm lá chữ V đổ bóng, cỏ 3 lá, nụ hoa tí hon & mảng nền hữu cơ) và bụi cỏ cao rậm kiểu Pokémon B2W2 với các bụi lá cong đung đưa 3 khung hình!' },
        { tag: 'MỚI', text: 'Thiết kế lại Khung Chat Nhóm chuẩn 16-bit Pixel RPG cổ điển: viền bậc thang vuông góc (0px border-radius), sọc scanline nhẹ, icon chat pixel, font monospace sắc nét và nút [GỬI ▶] chuẩn retro!' }
      ]
    },
    {
      version: '0.2.1',
      date: '02/12/2026',
      title: 'Tự Động Cập Nhật Không Cần Ctrl+F5 (Web & App .exe)',
      items: [
        { tag: 'MỚI', text: 'Hệ thống kiểm tra phiên bản tự động (version.json + mã build ?v=... cho mọi file JS): từ giờ mở game hoặc TechZoneQuest.exe sẽ tự tải bản mới nhất mà không cần nhấn Ctrl+F5!' },
        { tag: 'MỚI', text: 'Nếu đang chơi mà có bản vá mới, thanh thông báo 🚀 Có bản mới + nút [🔄 Cập Nhật Ngay] tự hiện ở giữa trên cùng (tự lưu tiến độ lên DB rồi tải lại an toàn).' }
      ]
    },
    {
      version: '0.2.0',
      date: '02/12/2026',
      title: 'Bản Đồ Thế Giới Pixel 16-Bit Tương Tác & Dịch Chuyển Trực Tiếp',
      items: [
        { tag: 'MỚI', text: 'Click vào Mini-Map (hoặc icon 🗺️ trên dock) sẽ mở ngay Bản Đồ Lục Địa TechZone vẽ hoàn toàn bằng Pixel 16-bit (Nhà riêng, Phòng Thi Thử và 6 Zone với địa hình riêng từng vùng).' },
        { tag: 'MỚI', text: 'Khu vực chưa mở khóa hiển thị ổ khóa pixel 🔒 cùng gợi ý Boss cần hạ; khu vực đã mở khóa chỉ cần click trực tiếp trên bản đồ để dịch chuyển tức thì!' },
        { tag: 'MỚI', text: 'Hiển thị trực tiếp vị trí nhân vật của bạn đang nhấp nhô trên bản đồ, dấu ✓ xanh ở vùng đã hạ Boss và số lượng đồng đội Online đang ở từng vùng.' }
      ]
    },
    {
      version: '0.1.9',
      date: '02/12/2026',
      title: 'Phát Hành App Windows Portable (TechZoneQuest.exe) & PWA',
      items: [
        { tag: 'MỚI', text: 'Đóng gói bản chạy Windows TechZoneQuest.exe siêu nhẹ (~8 KB) có icon pixel 16-bit riêng, mở cửa sổ game độc lập không thanh trình duyệt và tự động cập nhật theo GitHub Pages!' },
        { tag: 'MỚI', text: 'Thêm nút ⬇️ Tải App Windows (.exe) ngay trong menu ⚙️ Cài Đặt để cả 4 thành viên tải về máy dùng ngay.' },
        { tag: 'MỚI', text: 'Hỗ trợ chuẩn PWA (manifest.json + icon 192/512px) cho phép cài trực tiếp thành ứng dụng từ Chrome / Edge / điện thoại.' }
      ]
    },
    {
      version: '0.1.8',
      date: '02/12/2026',
      title: 'Vòng Tròn Pizza Biểu Cảm & 8 Tư Thế Pixel • TechZone Quest',
      items: [
        { tag: 'MỚI', text: 'Menu Vòng Tròn Pizza Pixel 16-bit chính giữa màn hình: nhấn hoặc giữ phím G (6 Biểu Cảm) / phím V (8 Tư Thế) rồi nhả phím theo hướng con chuột để chọn cực nhanh!' },
        { tag: 'MỚI', text: '8 Tư Thế Nhân Vật đồng bộ Realtime cả phòng: 🪑 Ngồi Nghỉ, 💻 Code Laptop, 🧋 Uống Trà Sữa, 👋 Vẫy Tay, 🙌 Ăn Mừng, 😴 Ngủ Zzz, 🧘 Thiền DB và 💃 Nhảy Điệu.' },
        { tag: 'MỚI', text: 'Đổi tên chính thức thành TechZone Quest kèm Favicon pixel 16-bit và Hệ thống Thông Báo Bản Cập Nhật tự lưu trạng thái "Đã đọc" vào Database.' }
      ]
    },
    {
      version: '0.1.7',
      date: '02/12/2026',
      title: 'Tương Tác Người Chơi Multiplayer & Quăng Bánh Mì 30s',
      items: [
        { tag: 'MỚI', text: '🥖 Quăng Bánh Mì Vào Mặt đồng đội: ổ bánh mì thịt pixel xoay bay vòng cung trúng mặt + âm thanh "BỐP!" + dính bánh mì lên mặt suốt 30 giây (đồng bộ cả phòng cùng thấy!).' },
        { tag: 'MỚI', text: '⚔️ Thách Đấu Vấn Đáp PvP 1v1 (Real-Time 5 câu, 20s/câu): chọn đề Trộn 4 Tuyến (100%), Tuyến mình hoặc Tuyến bạn kia — thắng nhận +60 Xu, +80 XP.' },
        { tag: 'MỚI', text: '💝 Tiếp tế vật phẩm (Trà Sữa, Kính Lúp, Khiên, 20 Xu), 🪪 Soi Thẻ Hiệp Sĩ và 👣 Đi Theo đồng đội tự động khắp bản đồ.' }
      ]
    },
    {
      version: '0.1.6',
      date: '02/12/2026',
      title: 'Lối Về Giữa Các Map, Mini-Map Click & Bảng Vàng 16-Bit',
      items: [
        { tag: 'MỚI', text: 'Thêm cổng quay về map trước (◀ Z1..Z5) ở mép trái tất cả các Zone 2 đến Zone 6 cho cả 4 tuyến thành viên.' },
        { tag: 'MỚI', text: 'Nhấn trực tiếp vào Mini-Map góc trên-phải để mở ngay bảng lối tắt dịch chuyển nhanh giữa các Map.' },
        { tag: 'TỐI ƯU', text: 'Khung Chat 16-bit RPG mặc định bật sẵn, rộng & cao hơn (kèm nút ⤢ Cao / ⤡ Thu); đại tu Bảng Xếp Hạng sang phong cách Bảng Vàng Đại Hội 16-bit.' },
        { tag: 'SỬA LỖI', text: 'Mở rộng vùng click toàn bộ thân Boss (64×64) và hiện đích danh tên NPC Mentor còn thiếu kèm nút tự chạy tới gặp Mentor.' }
      ]
    },
    {
      version: '0.1.5',
      date: '02/12/2026',
      title: 'Giao Diện Toàn Khung GameCanvas & Thanh Icon Pixel',
      items: [
        { tag: 'MỚI', text: 'Gỡ bỏ hoàn toàn header và các thanh rìa ngoài — toàn bộ màn hình tập trung vào #gameCanvas với Player Card trong suốt góc trên-trái.' },
        { tag: 'MỚI', text: 'Thanh Icon Pixel 16-bit góc dưới-phải: Sổ Tay & DB, Kho Code, Nhiệm Vụ & Map, Xếp Hạng, Chat Nhóm và Bánh Răng Cài Đặt.' }
      ]
    },
    {
      version: '0.1.4',
      date: '02/12/2026',
      title: 'Nhạc Nền 16-Bit Chiptune & Tối Ưu Di Chuyển Mượt Ban Đêm',
      items: [
        { tag: 'MỚI', text: '6 bản nhạc nền 16-bit Web Audio tự đổi theo bối cảnh (Nhà riêng, Ban ngày, Ban đêm, Phòng Thi Thử, Đấu Bụi Cỏ, Đấu Boss) + âm thanh thoại typewriter & SFX rõ ấm.' },
        { tag: 'TỐI ƯU', text: 'Chuyển di chuyển sang thời gian thực (dt mili-giây: 140ms đi bộ / 95ms chạy Shift), tối ưu ánh sáng Đêm bằng canvas 1/4 độ phân giải & cache nền Mini-Map (nhanh gấp ~16 lần).' }
      ]
    },
    {
      version: '0.1.3',
      date: '02/12/2026',
      title: 'Preview Code Trực Tiếp Trong Câu Hỏi & Tab Database Phần Của Tôi',
      items: [
        { tag: 'MỚI', text: 'Nút 👁️ Preview Code ngay dưới mỗi câu hỏi (Bụi cỏ, Boss, Phòng Thi Thử) trích đúng code/SQL LIVE từ repo, tự che từ khóa đáp án ở câu điền/gõ code.' },
        { tag: 'MỚI', text: 'Tab 🗄️ Database Phần Của Tôi (LIVE 2026) trong Sổ Kiến Thức tách bạch bảng sở hữu trực tiếp, bảng phối hợp chung, bảng đồng đội chỉ đọc và các điểm old_readme đã lỗi thời.' }
      ]
    },
    {
      version: '0.1.2',
      date: '02/12/2026',
      title: 'Năng Lượng 8 Tiếng, Skin Studio Mở Rộng & Lọc Trùng Xếp Hạng',
      items: [
        { tag: 'MỚI', text: 'Mỗi năng lượng ⚡ Bụi Cỏ có hiệu lực 8 tiếng kèm đồng hồ đếm ngược để giúp ôn lại kiến thức chống quên.' },
        { tag: 'MỚI', text: 'Skin Studio 16-bit mở rộng: 6 tông da, 6 màu mắt, 8 kiểu tóc × 12 màu, 8 mũ/phụ kiện đầu, 5 kính mắt, 6 trang phục, 5 phụ kiện lưng & 6 bộ mẫu 1 chạm.' },
        { tag: 'SỬA LỖI', text: 'Gộp loại bỏ bản ghi trùng tên cũ ít XP hơn trên Bảng Xếp Hạng.' }
      ]
    },
    {
      version: '0.1.1',
      date: '02/12/2026',
      title: 'Phòng Thi Thử AI Groq, Lưu Cloud DB & Khóa 1 Phiên Đăng Nhập',
      items: [
        { tag: 'MỚI', text: '🏫 Phòng Thi Thử Vấn Đáp với Cô Giáo Chấm Đồ Án: Gói Deal 50/70/100% (12 câu thang 12đ), Gói One, Gói Challenge (có quyền từ chối), Viết Code Tay & AI Groq chấm bài + nhập mic.' },
        { tag: 'MỚI', text: 'Tự động lưu/tải toàn bộ tiến độ từng tài khoản lên Supabase Cloud DB và cưỡng chế đăng nhập 1 tab / 1 thiết bị duy nhất.' }
      ]
    },
    {
      version: '0.1.0',
      date: '01/12/2026',
      title: 'Ra Mắt TechZone Quest Online — 4 Tuyến Thành Viên SGU HRM',
      items: [
        { tag: 'MỚI', text: 'Khởi chạy thế giới 16-bit 6 Zone + Nhà riêng cho cả 4 thành viên (Thông, Hải, Bảo, Kiên) bám sát 100% source LIVE.' },
        { tag: 'MỚI', text: 'Chu kỳ Ngày/Đêm thời gian thực, Click-to-Walk tìm đường BFS, Chế độ Toàn Màn Hình (F) và Kho Code Thực Tế mở khóa theo Zone.' }
      ]
    }
  ];

  function compareSemver(a, b) {
    const pa = String(a || '0.0.0').split('.').map(n => parseInt(n, 10) || 0);
    const pb = String(b || '0.0.0').split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < 3; i++) {
      if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
    }
    return 0;
  }

  let selectedVer = APP_VERSION;

  function renderChangelogModal(lastSeenVer) {
    const tocEl = document.getElementById('cl-toc');
    const detailEl = document.getElementById('cl-detail');
    const verPill = document.getElementById('cl-cur-ver');
    if (!tocEl || !detailEl) return;
    if (verPill) verPill.textContent = 'v' + APP_VERSION;

    const entry = APP_CHANGELOG.find(x => x.version === selectedVer) || APP_CHANGELOG[0];
    selectedVer = entry.version;

    tocEl.innerHTML = APP_CHANGELOG.map(ch => {
      const isNew = compareSemver(ch.version, lastSeenVer || '0.0.0') > 0;
      const isActive = ch.version === selectedVer;
      return `
        <button type="button" class="cl-toc-btn${isActive ? ' active' : ''}" onclick="selectChangelogVersion('${ch.version}')">
          <span><strong>v${ch.version}</strong></span>
          ${isNew ? '<span class="cl-new-dot">MỚI</span>' : `<span style="font-size:0.66rem;opacity:0.7;">${ch.date.slice(0, 5)}</span>`}
        </button>`;
    }).join('');

    const tagColors = {
      'MỚI': 'background:#dcfce7;color:#15803d;border-color:#22c55e;',
      'TỐI ƯU': 'background:#dbeafe;color:#1d4ed8;border-color:#3b82f6;',
      'SỬA LỖI': 'background:#fee2e2;color:#b91c1c;border-color:#ef4444;'
    };
    const isUnreadEntry = compareSemver(entry.version, lastSeenVer || '0.0.0') > 0;
    detailEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <div>
          <span class="pill" style="background:#fef08a;color:#17152e;font-size:0.78rem;">📦 Phiên bản v${entry.version}</span>
          ${isUnreadEntry ? '<span class="pill" style="background:#ef4444;color:#fff;font-size:0.72rem;margin-left:4px;">✨ CHƯA ĐỌC</span>' : '<span class="pill" style="background:#dcfce7;color:#15803d;font-size:0.72rem;margin-left:4px;">✅ ĐÃ ĐỌC</span>'}
        </div>
        <span style="font-size:0.75rem;font-weight:800;color:#94a3b8;">📅 ${entry.date}</span>
      </div>
      <h3 style="margin:0 0 10px;font-size:1rem;color:#fef08a;">${entry.title}</h3>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${entry.items.map(it => `
          <div style="background:rgba(15,23,42,0.85);border:2px solid #334155;border-radius:10px;padding:8px 10px;font-size:0.82rem;line-height:1.5;color:#e2e8f0;display:flex;gap:8px;align-items:flex-start;">
            <span style="flex:none;font-size:0.68rem;font-weight:900;padding:2px 6px;border-radius:6px;border:1.5px solid;${tagColors[it.tag] || ''}">${it.tag}</span>
            <span>${it.text}</span>
          </div>`).join('')}
      </div>`;
  }

  window.APP_VERSION = APP_VERSION;
  window.APP_CHANGELOG = APP_CHANGELOG;
  window.compareSemver = compareSemver;
  window.renderChangelogModal = renderChangelogModal;
  window.selectChangelogVersion = function (ver) {
    selectedVer = ver;
    if (typeof SFX !== 'undefined') SFX.click();
    const seen = typeof window.getSeenAppVersion === 'function' ? window.getSeenAppVersion() : '0.0.0';
    renderChangelogModal(seen);
  };
  window.openChangelogModal = function (isAuto = false) {
    selectedVer = APP_VERSION;
    const seen = typeof window.getSeenAppVersion === 'function' ? window.getSeenAppVersion() : '0.0.0';
    renderChangelogModal(seen);
    const hideCb = document.getElementById('cl-hide-future');
    if (hideCb && typeof window.isChangelogAutoHidden === 'function') {
      hideCb.checked = window.isChangelogAutoHidden();
    }
    const ackBtn = document.getElementById('btn-cl-ack');
    if (ackBtn) {
      ackBtn.textContent = isAuto
        ? `✅ Đã Đọc v${APP_VERSION} — Vào Game Ngay!`
        : `✅ Đánh Dấu Đã Đọc v${APP_VERSION} & Đóng`;
    }
    if (typeof openModal === 'function') openModal('modal-changelog');
  };
})();
