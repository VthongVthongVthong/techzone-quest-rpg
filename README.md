# 🎮 TechZone Quest — 16-Bit Pixel RPG Ôn Tập Vấn Đáp & Thế Giới Mở SGU TechZone HRM

> **Chơi Online ngay:** https://vthongvthongvthong.github.io/techzone-quest-rpg/  
> **App Windows Portable (8 KB, tự cập nhật):** Tải `TechZoneQuest.exe` ngay trong mục `⚙️ Cài Đặt` của game!  
> **Phiên bản hiện tại:** `v0.29.0`

**TechZone Quest** là tựa game **16-bit Pixel RPG & Social Life-Sim** (lấy cảm hứng từ Pokémon Black 2 / White 2 & Stardew Valley) được xây dựng cho nhóm **4 thành viên đồ án SGU TechZone HRM** vừa ôn luyện thực chiến trước buổi **Bảo vệ Tuần 15** (ngồi hàng ngang 1 laptop/người, DB Local, chuẩn 3NF, Main–Subform, tìm kiếm AND/OR, thống kê Quý/Tháng/Năm & gõ code tay), vừa mở rộng thành một thế giới giải trí trực tuyến nhiều người chơi với **Thành Phố SGU, Công Viên SGU Land, Nhà Của Tôi (Biệt Thự & Nông Trại) và Đỉnh Tuyết SGU**.

---

## 👥 4 Tuyến Học HRM + Chế Độ 🌿 Không Nhánh (Tự Do)

Mọi thành viên có thể tự do đổi chế độ bất kỳ lúc nào qua **Cố Vấn Phân Nhánh** hoặc mục `📘 Khóa Học & Phòng`:

1. **Huỳnh Viễn Thông (`thong_hrm`)** — Kiến trúc 3 lớp, DB 60 bảng chuẩn 3NF, Auth/JWT/RBAC, CRUD Users & Access, TCOW & Ma trận phân quyền.
2. **Lê Phan Nguyên Hải (`hai_hrm`)** — Quản lý Hồ sơ Nhân sự, Tìm kiếm nâng cao AND/OR, Phòng ban, Chi nhánh & Chức vụ.
3. **Võ Hoàng Bảo (`bao_hrm`)** — Chấm công, Nghỉ phép, Ca làm việc, Bảng lương & Payslip Hover Item.
4. **Đoàn Trung Kiên (`kien_hrm`)** — Thống kê báo cáo (Quý/Tháng/Năm), KPI doanh số, Tuyển dụng & Đánh giá.
5. **🌿 Không Nhánh (Tự Do & Giải Trí):** Khám phá tự do **Thành Phố SGU, Nhà Của Tôi, Công Viên SGU Land, SGU Cà Phê, Phòng Gym SGU & Đỉnh Tuyết SGU** mà không hiện câu hỏi bụi cỏ hay khóa Boss.

---

## ✨ Toàn Bộ Tính Năng Nổi Bật (`v0.1.0` → `v0.29.0`)

### 🗺️ 1. Thế Giới Pixel 16-Bit Liên Kết & Bản Đồ Lục Địa
- **Hệ thống bản đồ mở rộng đa vùng:** Phòng KTX (`Zone 0`), 6 Zone học tập (`Zone 1–6`), Phòng Thi Thử (`Zone 99`), **Thành Phố SGU 64×40 (`Zone 89`)**, **5 Không Gian Nội Thất Cửa Hàng TP SGU (`Zone 81–85`)**, **Khu Vườn & Trong Nhà Riêng (`Zone 90–91`)**, **Công Viên SGU Land (`Zone 95` + Rạp Phim `92`, Bar Club `93`, Nhà Ma `94`)**, **SGU Cà Phê Phố (`Zone 88`)**, **Phòng Tập Gym SGU (`Zone 87`)**, **Đỉnh Tuyết SGU (`Zone 86`)**, và 3 shop nội thất (**Pet Shop `98`, Tiệm Hào Quang `97`, Tiệm Phương Tiện `96`**).
- **Minimap hoạt động cả trong nhà lẫn ngoài trời** (Nhà Ma, Rạp Phim, Bar Club, Các Shop, Nhà Riêng, Cà Phê, Gym), kèm **Bản Đồ Thế Giới** hiện avatar live của bạn & đồng đội Online + dịch chuyển tức thì.
- **Bộ Biểu Tượng Pixel 16-Bit Toàn Cục (`Pixel Icon Engine`):** Tự vẽ pixel sprite thay cho emoji mặc định của Windows trên toàn bộ giao diện HUD, nút bấm, túi đồ, mobile deck và canvas.
- **Điều khiển PC & Mobile tối ưu:** `WASD` / mũi tên / `Shift` chạy nhanh / Click-to-Walk BFS; trên điện thoại có **Joystick thả nổi linh hoạt** bên trái, **2 nút A & B cố định bên phải**, Live Chat Ticker 1 chạm và **Ping Bản Đồ 5 loại** ngay trong bánh xe `B`.

### 🏙️ 2. Thành Phố SGU (`64×40`), 7 Kiến Trúc Riêng, Cửa Hàng Đi Vào Bên Trong & Phòng Tập Gym 5 Máy Thực Tế
- **Thành Phố SGU siêu thoáng (`64×40` ô)** với đại lộ 3–4 làn, khoảng thoáng giữa từng công trình, **2 hồ nước công viên** để câu cá ngay trong phố và **kiến trúc ngoại thất riêng biệt cho từng cửa hàng** (không dùng chung 1 khối hộp vuông):
  - **🪑 Siêu Thị Nội & Ngoại Thất (`Zone 85`, `24×16` ô siêu rộng):** Kiến trúc showroom kính tầng hiện đại; đi thẳng vào trong có khu trưng bày Nội Thất (Tây) & Ngoại Thất (Đông) rộng gấp rưỡi phòng thường cùng *Kiến Trúc Sư An*.
  - **🌾 Sạp Thu Mua Lúa (`Zone 89` ngoài trời):** Quầy tre mái bạt sọc đỏ-trắng ngoài trời đặc trưng chợ quê cùng *Cô Ba Chợ Lúa* & thúng lúa vàng.
  - **⚒️ Lò Rèn & Tiệm Công Cụ Nông Trại (`Zone 84`, `16×12` ô):** Nhà đá ống khói rèn bốc khói; bên trong có 2 lò nung lửa hồng, đe sắt, thùng tôi thép, 4 giá trưng bày Cuốc/Bình/Liềm/Rìu & *Thợ Rèn Minh*.
  - **🏛️ Sàn Bất Động Sản & Xây Dựng SGU (`Zone 83`, `20×14` ô):** Biệt điện đá cẩm thạch 4 cột La Mã; bên trong có sa bàn mô hình Biệt Thự 3D ở giữa phòng, bảng mẫu màu mái & *Thầu Xây Dựng Phát*.
  - **🗺️ Sở Địa Chính SGU (`Zone 82`, `18×12` ô):** Tòa nhà mái vòm xanh kèm kim la bàn vàng; bên trong có bàn bản đồ địa chính 4 hướng (`Bắc/Nam/Tây/Đông`), kệ hồ sơ đất đai & *Kỹ Sư Địa Chính Lan*.
  - **🎣 Tiệm Dụng Cụ Câu & Chợ Cá SGU (`Zone 81`, `18×12` ô):** Nhà gỗ cảng biển có biển cá khổng lồ trên mái; bên trong có 2 bể cá kính động, giá 4 cấp cần câu, thùng mồi, cân cá & *Lão Ngư Ông Hải*.
- **🎣 Hệ Thống Câu Cá Tại Bất Kỳ Hồ Nước Nào:** Đứng sát mép bất kỳ hồ nước nào trên mọi bản đồ (*TP SGU, Đỉnh Tuyết, SGU Land, Zone 1–6, Hồ Cá Koi Nhà Tôi*) để thả cần chơi **minigame kéo cá 16-bit**, nâng cấp **4 cấp Cần Câu** (*Cần Trúc 30 Xu → Carbon → Titan → Hoàng Kim*), **3 loại Mồi**, câu **12 loài cá** theo vùng, lưu kỷ lục chiều dài `cm` & bán cá lấy Xu!
- **☕ Tiệm SGU Cà Phê Phố (`Zone 88`, `16×12` ô, mặt tiền Đại Lộ Nam):** Vào hẳn bên trong gọi miễn phí 4 thức uống (*Cà Phê Sữa Đá, Trà Sữa, Matcha Latte, Cold Brew*) với **Barista Linh**, tự động ngồi ghế gỗ chill & bật **🎵 Máy hát Lo-Fi Jukebox**.
- **🏋️ Phòng Tập Gym SGU (`Zone 87`, `20×13` ô — Mái Vòm Tạ Đòn Khổng Lồ):** Có **HLV Thể Hình Hùng** và **5 dàn máy tập thực tế chơi được thật** (hỗ trợ đầy đủ PC & cảm ứng Mobile), thưởng **XP + Xu**:
  1. **🏋️ Olympic Bench Press (Đẩy Tạ Đòn)** — Canh nhịp tạ từ dễ → nhanh.
  2. **🦵 45° Leg Press Sled (Đạp Đùi Sled 45°)** — Nhấn/chạm đúng vùng đẩy bàn đạp chân.
  3. **🚴 Spin Bike (Đạp Xe Kháng Lực)** — Luân phiên chân Trái/Phải (`A`/`D` hoặc 2 nút cảm ứng lớn).
  4. **⛓️ Cable Lat Pulldown (Kéo Xô Cáp Đứng)** — Giữ kéo thanh xô đúng vùng đích, thả đúng nhịp.
  5. **🏃 Motorized Treadmill (Máy Chạy Bộ Điện)** — Băng tải chạy bộ nhảy tránh chướng ngại tăng tốc dần.

### 🏰 3. Nhà Của Tôi (`Zone 90–91`): Biệt Thự Nhiều Tầng, Cửa Sổ 1P, Di Chuyển Nội Thất Mọi Phòng & UI Cho Mọi Vật Dụng
- **4 Cấp Nâng Cấp Nhà & Biệt Thự** (*Nhà Gỗ `16×12` → Nhà Phố 2 Tầng `20×14` → Biệt Thự Sân Vườn `8×4 / 24×16` → Dinh Thự Hoàng Gia `8×5 / 28×18`*): nâng cấp làm **cả ngoại thất lẫn không gian bên trong to rộng hơn thật sự**.
- **🏢 Tất Cả Các Tầng Gộp Chung Trong 1 Zone 91 Thật — Đi Cầu Thang Bộ & Thang Cuốn Liên Tục Không Tele + 🛗 Thang Máy Kính Đóng/Mở Cửa & Lướt Tầng Ngoài Map Chính:**
  - Toàn bộ **Tầng Trệt → Tầng 1 → Tầng 2 → Tầng 3** được xếp liền mạch trong **duy nhất 1 bản đồ Zone 91**! Nhân vật bước đi thật từng bậc từ dưới lên trên / trên xuống dưới trên **🪜 Cầu Thang Bộ** hoặc lướt êm trên **🎢 Thang Cuốn 2 Chiều** (**không hề có hiệu ứng dịch chuyển hay chuyển màn hình**), tầng bạn vừa rời sẽ **tự làm mờ dịu** trong khi tầng bạn bước tới sáng rõ tức thì — hỗ trợ cả **Click-to-Walk tự tìm đường leo thẳng nhiều tầng**!
  - Khi đổi sang **🛗 Thang Máy Kính** trong mục **🪑 Decor**, bước vào cửa thang mở **bảng bấm chọn số tầng gọn ngay góc màn hình** — nhấn số tầng xong bảng tự đóng và **hiệu ứng cửa thang máy đóng lại trước mặt nhân vật → buồng thang máy kính chở nhân vật chạy thật dọc trục xuyên các tầng kèm đèn LED số tầng & tiếng chuông → cửa mở ra ở tầng đích** diễn ra **trực tiếp ngay trên màn hình game chính**!
- **✋ Gộp Nút Di Chuyển Toàn Diện Ngoài Khu Vườn (`Zone 90`):** Bỏ nút `🚜 Dời Ruộng` rời; chỉ cần bấm **`✋ Di Chuyển`** để **chạm trực tiếp hoặc chọn nhanh trên thanh dock để dời bất kỳ công trình nào trong sân**: **🏠 Ngôi Nhà**, **🌾 Ruộng Lúa `7×7`** (*giữ nguyên 100% cây đang trồng*), **🚘 Xưởng Gara Xe**, **🐾 Nhà Cho Pet** (*dời kèm Pet & khay ăn*), **🌳 Cây Lớn** và toàn bộ đồ ngoại thất (có khung xanh/vàng xem trước diện tích thật)!
- **🪟 Cửa Sổ & Ban Công 1P Pixel Mode-7 Thật (Đồng Bộ Thời Gian & Thời Tiết):** Nhấn vào bất kỳ cửa sổ hoặc lan can Ban Công nào để ngắm **mô phỏng 1P Pixel SNES Mode-7 y chang 100% khu vườn thật của bạn** (từng luống cây, cây lớn, nội ngoại thất đã đặt, Nhà Pet + Pet đang nghỉ, Gara xe & bạn bè đang đứng ngoài sân), **tự động đồng bộ Thời Gian (*Bình Minh / Sáng / Hoàng Hôn / Đêm Sao*) & Thời Tiết (*Nắng / Mưa / Bão Sét / Tuyết Rơi*)**!
- **🎨 Đổi Màu Mái (8 màu) & Màu Tường (6 màu)** — mua 1 lần đổi miễn phí mãi mãi.
- **🚪 Mua Thêm 4 Phòng Chức Năng + Tự Do Di Chuyển Nội Thất (`✋ Di Chuyển`):** **🛏️ Phòng Ngủ Riêng** (*Giường King Size ngủ thật `Zzz`*), **🛁 Phòng Tắm Spa** (*Bồn Tắm Bong Bóng & Gương Soi*), **🍳 Phòng Bếp** (*Bếp Gas & Tủ Lạnh*) & **🎮 Phòng Giải Trí RGB** (*Góc Gaming 2 Màn Hình & Sofa*) — toàn bộ đồ đi kèm trong các phòng đều là **vật dụng thật có thể nhấc lên di chuyển, xoay 4 hướng, đổi phòng hoặc mang lên tầng trên tự do**!
- **🎛️ Giao Diện UI Tương Tác Riêng Cho MỌI Vật Dụng:** Bấm vào bất kỳ món nội/ngoại thất nào đều mở UI riêng tương tác thật (*Ngủ trên Giường `Zzz`, Tắm Spa Oải Hương, Soi Gương → Đổi Skin, Bếp Nấu 4 Món / BBQ, Đàn Piano 8 Phím chơi WebAudio thật, Tivi Retro 5 kênh + YouTube, PC Gaming đổi màu LED RGB, Tủ Lạnh lấy đồ uống, Kệ Sách lật trang, Đèn đổi 4 màu ánh sáng, Hồ Cá Koi câu cá, Chăm sóc Cây Cảnh...*), kèm nút `✋ Di Chuyển Món Này` ngay trong UI!
- **🐾 Hệ Thống Pet Trưởng Thành 3 Giai Đoạn, Đặt Tên, Quần Áo, Đồ Chơi Banh & Nội Thất Cat Tree:**
  - **3 giai đoạn phát triển cho mọi loài Pet** (*Mèo Con → Mèo Nhỡ Hơi Lớn → Mèo Trưởng Thành*, *Cún Con → Cún Nhỡ → Cún Trưởng Thành*, *Chim Non → Chim Chuyền → Chim Trưởng Thành*) với kích thước tăng dần thật sự (`0.74× → 0.92× → 1.12×`) và đồng bộ Realtime.
  - **Đặt tên Pet ngay sau khi mua** (hiển thị tên trên đầu Pet trên bản đồ & Nhà Pet, đổi tên bất kỳ lúc nào).
  - **Cửa Hàng Phụ Kiện, Đồ Ăn & Ném Banh Nhặt Về Tận Tay Ngoài Bản Đồ:** Trong Pet Shop có **5 phụ kiện đeo trực tiếp** (*🧣 Khăn Đỏ, 🎀 Nơ Hồng, 🕶️ Kính Râm, 🧥 Hoodie Xanh, 👑 Vương Miện*), **3 loại đồ ăn Pet** & **4 đồ chơi** (*🧶 Banh Len Mèo, 🎾 Banh Tennis, 🪶 Cần Câu Lông Vũ, 🦴 Xương Chút Chít*). **Click trực tiếp vào Pet trên bản đồ** để chọn vị trí ném banh có **đường ngắm parabol & tâm ngắm 16-bit** — **Pet chạy thẳng tới chỗ banh (kể cả khi bạn đi bất kỳ đâu trên bản đồ), ngậm banh vào miệng rồi chạy ngược về đúng chỗ bạn đang đứng để trả banh & nhận XP trưởng thành**!
  - **Nội thất cho Pet trong nhà** tại Siêu Thị Nội Thất: **🪵 Cây Leo Mèo Cat Tree 3 Tầng (`115 Xu`)**, **🧺 Ổ Nệm Tròn (`65 Xu`)** & **🥣 Khay Ăn Sữa (`50 Xu`)** — cùng **Nhà Cho Pet ngoài vườn** (trống khi chưa mua Pet, cho Pet nghỉ ở nhà hoặc đi theo chủ).
- **🌱 6 Loại Nông Sản & 🌳 4 Loại Cây Lớn Trồng Ở BẤT KỲ Ô CỎ NÀO Trong Vườn:** Mua đa dạng hạt giống tại **Sạp Nông Sản Cô Ba** (*🌾 Lúa Vàng, 🌽 Bắp Ngọt, 🌻 Hướng Dương, 🍓 Dâu Tây, 🍉 Dưa Hấu, 🎃 Bí Ngô*) và **4 hạt giống Cây Lớn** (*🍎 Táo Đỏ, 🥭 Xoài Cát, 🌸 Anh Đào Cổ Thụ, ✨ Cây Hoàng Kim*) trồng tự do ở bất kỳ đâu trong khu vườn — lớn thành cây tán rộng, có **UI Cây Lớn** để tưới nước x2 tốc độ & thu hoạch trái lặp lại mãi mãi!
- **🎨 Đồng Bộ UI 16-Bit Pixel Toàn Bộ Cửa Hàng:** Toàn bộ menu **🏎️ Showroom Xe SGU**, **✨ Tiệm Hào Quang**, **🐾 Pet Shop**, **🪑 Siêu Thị Nội Thất** và **🏛️ Sàn Bất Động Sản** đều dùng chung phong cách 16-bit Pixel RPG sắc nét.
- **⛽ Hệ Thống Xăng, Hiệu Ứng Xe Bẩn Cũ Dần, Trạm Xăng 24/7 & 🔧 Tiệm Độ Xe / Sơn Xe / Bảo Dưỡng (`Zone 79`):**
  - Xe gắn máy, mô tô & ô tô tiêu hao **⛽ xăng (0–100%)** và **bẩn/cũ dần** (hiện vết bùn, màu ố & khói xe thật trên bản đồ), hiển thị thanh đồng hồ xe trực tiếp góc dưới màn hình.
  - **⛽ Trạm Xăng SGU 24/7** (*Đại Lộ Nam TP SGU*): đổ đầy xăng (4–20 Xu) & mua **🛢️ Bình Xăng Dự Phòng (25 Xu)** dùng mọi nơi.
  - **🔧 Tiệm Độ Xe, Sơn Xe & Bảo Dưỡng SGU (`Zone 79`, `18×12` đi vào bên trong được):** đổi **8 màu sơn xe (`45 Xu`)**, **độ động cơ 3 cấp (`+10% / +20% / +30%` tốc độ + lửa ống xả & gầm đèn Neon)**, và **rửa sạch bảo dưỡng xe (`25 Xu`, `+10 XP`)**.
- **🚘 Xưởng Gara Xe Riêng (`Zone 80` — Slot & Quản Lý Xe + Mở Rộng Tới 12 Slot):** Tinh gọn chỉ gồm **các bục đậu xe phát sáng & Quầy Quản Lý Xe**, đồng thời cho **mua mở rộng thêm slot đậu xe (`120 Xu/slot`, tối đa 12 slot)** ngay trong Gara hoặc tại Sàn Bất Động Sản!
- **🚜 Di Chuyển Toàn Bộ Ruộng Lúa `7×7` & 🌿 Mở Rộng Sân Vườn 4 Hướng (`⬆️ Bắc / ⬇️ Nam / ⬅️ Tây / ➡️ Đông`):** Dùng nút **`🚜 Dời Ruộng`** ngay trên thanh dock Khu Vườn để di chuyển cả khu ruộng lúa sang bãi cỏ trống bất kỳ (giữ nguyên 100% cây đang trồng & nước tưới); mở rộng sân vườn từ `24×18` lên tối đa **`40×34` ô**.
- **🎮 Phòng Game Thuần Giải Trí & 🛝🎡⛱️ Ngoại Thất Sân Vườn Chơi Được Thật:** Góc Gaming RGB & Phòng Game chỉ chuyên **chơi game giải trí 16-bit** (*Chém Trái Cây, Flappy Hero, Bắn Bóng Bay, Ném Bóng Rổ, Audition* + đổi màu LED RGB, không có mục code đồ án). Siêu Thị Ngoại Thất mở bán thêm **🛝 Cầu Trượt Sân Vườn (`120 Xu`)** (có hoạt ảnh nhân vật trượt cầu trượt!), **🎡 Đu Quay / Xích Đu (`145 Xu`)** (đu nhẹ / đu mạnh / xoay vòng) và **⛱️ Dù Che Nắng Sân Vườn (`75 Xu`)** (gấp/mở dù, đổi 4 màu tán dù & nằm nghỉ mát)!

### ❄️ 4. Map Đỉnh Tuyết SGU (`Zone 86`, `58×32`) — Đồi Tuyết Lồi Lõm, Thung Lũng Tuyết Rộng Lớn, Cáp Treo Cabin Kính Lớn 1P/3P & Sân Trượt Băng
- Mở sẵn cho cả chế độ **Không Nhánh**, đi thẳng từ **❄️ Cổng Đỉnh Tuyết** cuối Đại Lộ Nam TP SGU hoặc bấm thẳng trên Bản Đồ Thế Giới — và đi xuống vòm **Cổng Về TP SGU** sẽ **tự động dịch chuyển ngay** không cần bấm `Space`.
- **Địa hình tuyết lồi lõm & Thung lũng sườn núi tuyết mé phải rộng lớn (`58×32` ô):** 3 đỉnh đồi tuyết cao nối bằng bậc đá riêng (*Đồi Trượt Tuyết Tây Bắc, Đỉnh Flappy Hero Giữa, Đỉnh Ga Cáp Treo Đông Bắc*), các ụ đồi tuyết lồi rải rác, thung lũng trũng lửa trại, **hồ băng lõm trượt băng tự do**, hồ câu băng & **thung lũng sườn núi tuyết phía Đông rộng `27` ô** (có rào chắn an toàn, suối băng, rừng thông, 2 trụ tháp thép & **Ga Thung Lũng Tuyết 480m**).
- **🚡 Trải Nghiệm Đi Cáp Treo Đỉnh Tuyết Cabin Kính Lớn (`68×50` px — Thấy Nhân Vật Bên Trong + 1P Pixel Mode-7):** Tách riêng khỏi Flappy Hero! Vào **Phòng Chờ Cáp Treo** đợi bạn bè online lên chung cabin (hoặc bấm `🚀 Khởi Hành Ngay`), ngắm **cabin kính cỡ lớn chứa & hiển thị rõ nhân vật của bạn cùng bạn bè ngồi bên trong** lướt ngang thung lũng tuyết ở chế độ 3P, hoặc bấm `[C]` / nút `👁️ Góc Nhìn 1P` để **ngồi trong cabin kính đung đưa ngắm mô phỏng 1P Pixel Mode-7 y chang bản đồ Đỉnh Tuyết thật** **đồng bộ trực tiếp Thời Gian & Thời Tiết**, thưởng **+25 XP & +20 Xu**!
- **⛸️ Khu Vực Trượt Băng Tự Do (Cơ chế như Đạp Vịt):** Chạm sân băng hoặc ghé **Quầy Thuê Giày Trượt Băng** (*HLV Trượt Băng Nhi*) để xỏ giày lướt tự do có quán tính mượt mà, để lại vệt lưỡi trượt lấp lánh, bấm `Space` / nút cảm ứng **🌀 Xoay Nghệ Thuật 360°** lập combo & bấm `[Q]` tháo giày lên bờ nhận **+XP & +Xu**!
- **2 Trò Chơi Độc Lập Full-Screen (`Menu Bắt Đầu → Full Screen → Đếm ngược 3-2-1`):**
  1. **🎿 Trượt Tuyết Đổ Dốc (Đồi Tây Bắc — Góc Nhìn Ngang):** Di chuyển **Lên / Xuống** (`W/S`, `↑/↓`, kéo tay) & nhảy (`Space`) né vật cản qua **4 Mốc Thời Gian + Sương Mù (Fog)** (*`0s` → `15s` → `30s` → `50s`*).
  2. **🪽 Flappy Hero Tuyết (Tháp Bay Cánh Tuyết — Đỉnh Giữa tách riêng):** Chính nhân vật bạn mặc skin mọc cánh băng bay vượt cột băng & ăn Sao Băng (+2đ).

### 🎡 5. Công Viên SGU Land, Minigame Thưởng Xu & Chém Trái Cây
- Đầy đủ khu trò chơi 16-bit: Vòng Quay Khổng Lồ, Tàu Lượn Siêu Tốc, Đu Quay, Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt, Xe Điện Đụng (bấm `Q` rời xe ngay cạnh vị trí đỗ), Nhà Ma mê cung ngẫu nhiên, Bar Club nhảy Audition, Rạp Chiếu Phim Watch Party đồng bộ.
- **⚔️🍉 Chém Trái Cây 16-Bit:** Quầy game mới tại SGU Land với nhịp độ mượt mà chuẩn hóa `dt60`, chém Combo né Bom Đen, lưu BXH & thưởng Xu + XP.
- **⚖️ Kinh Tế Xu & XP Chống Lạm Phát Cho Toàn Bộ Trò Chơi & Tương Tác (Giữ Nguyên Phần Thưởng Học Code / Boss):** Cân bằng lại thưởng Xu & XP theo kỹ năng cho toàn bộ trò chơi SGU Land, Đỉnh Tuyết, Gym, Nông Trại, Cây Lớn, Câu Cá & tương tác nhà (thêm cooldown 60s cho trò cưỡi/trượt miễn phí, chống spam 4 giây, và cơ chế giảm dần tự động `100% → 50% → 25%` theo cửa sổ 10 phút khi cày liên tục).

### 📚 6. Ôn Tập Vấn Đáp Thực Chiến, Skin Studio Pixel & Biệt Hiệu
- **4 dạng câu hỏi** (*Trắc nghiệm, Điền khuyết, Gõ code tay Hardcore, 🎯 Tô Đen Code Thật* trên 6 file `.py` thật) + **🏫 Phòng Thi Thử AI Groq** (*Deal 50/70/100%, Challenge, Mic tiếng Việt*).
- **🎨 Phòng Tùy Chỉnh Skin phong cách Pixel 16-Bit** + **🏷️ Hệ thống Biệt Hiệu** (*Nhà Thám Hiểm SGU*, *Vua Nông Dân*...) gắn trực tiếp trong **🎒 Túi Đồ**.
- **🌐 Multiplayer Realtime Supabase:** Kết bạn, thăm nhà, Solo PvP 1v1, ném bánh mì, vòng tròn Emote/Pose/Ping, chống spam tạo clone tài khoản theo thiết bị.

---

## 📐 Quy Tắc Thiết Kế Game (Design Rules)

Các nguyên tắc cốt lõi áp dụng bắt buộc cho mọi bản cập nhật kiến trúc, bản đồ và minigame của **TechZone Quest**:

1. **Kiến Trúc Ngoại Thất Riêng Biệt (Không Dùng Chung Khối Hộp Vuông):**
   - Mỗi cửa hàng, trung tâm và công trình trên bản đồ Thành Phố SGU (và các bản đồ mới) bắt buộc có **thiết kế kiến trúc 16-bit đặc trưng theo đúng công năng** (ví dụ: Siêu Thị Nội Thất là showroom kính hiện đại trưng bày sofa & cây cảnh; Lò Rèn có tường đá, ống khói & lò lửa đỏ; Phòng Gym có mái vòm & tượng tạ đòn trên mái; Sàn Bất Động Sản là biệt điện cột La Mã; Sở Địa Chính có mái vòm la bàn; Tiệm Câu Cá là nhà gỗ cảng biển có bể cá & biển hiệu cá; Sạp Thu Mua Lúa là sạp tre mái bạt ngoài trời).
2. **Mọi Tiệm Kín Đều Đi Vào Bên Trong Được & Kích Thước Phòng Tương Xứng Quy Mô:**
   - Ngoại trừ các **sạp hàng ngoài trời** (*Sạp Thu Mua Lúa*), toàn bộ các tiệm/văn phòng kín đều phải có **không gian nội thất riêng có thể bước cửa đi vào trực tiếp** (cùng NPC đứng quầy, đồ trưng bày đặc trưng và cửa thảm đỏ đi ra).
   - **Tỉ lệ không gian phản ánh đúng loại công trình:** công trình lớn có diện tích phòng rộng hơn công trình nhỏ (ví dụ: *Siêu Thị Nội & Ngoại Thất `24×16`* > *Sàn Bất Động Sản `20×14`* / *Phòng Gym `20×13`* > *Sở Địa Chính `18×12`* / *Tiệm Câu Cá `18×12`* > *Lò Rèn Công Cụ `16×12`* / *Quán Cà Phê `16×12`*).
3. **Đường Cong Độ Khó (Dễ → Khó) & Nhịp Độ (Chậm → Nhanh) Chuẩn Hóa `dt60`:**
   - Toàn bộ minigame (Gym, Trượt Tuyết, Flappy Hero, Chém Trái Cây, Câu Cá, Arcade...) bắt buộc **khởi đầu chậm rãi, dễ nắm luật để người chơi mới làm quen ngay**, sau đó **tăng dần tốc độ, mật độ vật cản và độ khó theo từng mốc thời gian / điểm số / hiệp tập**.
   - Vật lý và tốc độ khung hình luôn chuẩn hóa theo `dt60` để nhịp độ nhất quán trên cả màn hình `60Hz`, `120Hz` lẫn `144Hz`.
4. **Tương Tác Chuẩn Mobile Song Hành PC:**
   - Mọi trò chơi và tính năng tương tác mới đều hỗ trợ **100% cảm ứng trên điện thoại** ngay khi ra mắt: nút điều khiển cảm ứng lớn (`min-height ≥ 46px`, `touch-action: none`), phản hồi tức thì qua `pointerdown`/`touchstart` (không trễ click `300ms`), và hỗ trợ chạm/giữ/kéo trực tiếp ngay trên canvas game.
5. **Mọi Vật Dụng Đều Có Giao Diện UI Riêng, Tương Tác Thật & Tự Do Di Chuyển:**
   - Bất kỳ vật dụng, nội thất, ngoại thất, cửa sổ, cầu thang hay trang bị đi kèm trong các phòng chức năng (sau khi mua) đều **bắt buộc có giao diện UI tương tác riêng** (không để đồ trang trí chết) và hoạt động thật theo đúng công năng (ngủ thật trên giường `Zzz`, nhấn cửa sổ ngắm cảnh góc nhìn thứ nhất 1P theo cấp nhà & độ cao tầng, chơi piano 8 phím, nấu ăn, tắm spa, mở tủ lạnh, bật/tắt đổi màu đèn, câu cá hồ Koi...).
   - Người chơi luôn có quyền **tự do di chuyển (`✋ Di Chuyển`), xoay 4 hướng hoặc cất vào kho** mọi món nội thất giữa các phòng (*Phòng Khách, Phòng Ngủ, Phòng Tắm, Phòng Bếp, Phòng Game*) và giữa các tầng trong nhà.

---

## 📜 Nhật Ký Cập Nhật Gần Đây (`v0.17.2` → `v0.27.1`)

| Phiên bản | Nội dung cập nhật chính |
| :--- | :--- |
| **`v0.27.1`** | **🐾 Tương tác với Pet trực tiếp ngoài bản đồ chính** (menu chọn gọn như tương tác bạn bè — bấm xong đóng menu & Pet chạy đuổi banh nảy thật / ăn bát thức ăn / nhảy tim ngay trên map!); **🥣🧶 Phải mua Đồ Ăn Pet (`15–25 Xu`, trừ `-1` mỗi lần cho ăn) và mua Banh/Đồ Chơi mới tương tác được**; **🏡 Khay Thức Ăn Tự Động tại Nhà Pet** (bỏ đồ ăn vào khay ngoài vườn để Pet nghỉ ở nhà tự ăn 1 phần mỗi 10 phút & tự tăng XP lớn lên cả khi offline)! |
| **`v0.27.0`** | **⛽ Hệ thống Xăng xe (0–100%), HUD đồng hồ xăng/độ sạch & Trạm Xăng SGU 24/7** (đổ xăng + mua Bình Xăng Dự Phòng); **💩 Hiệu ứng xe bẩn & cũ dần trực tiếp trên bản đồ** theo quãng đường & thời tiết; **🔧 Khai trương Tiệm Độ Xe, Sơn Xe & Bảo Dưỡng SGU (`Zone 79`, đi vào bên trong được)** đổi **8 màu sơn (`45 Xu`)**, **độ tốc độ 3 cấp (+10%→+30% + tia lửa & đèn gầm Neon)** và **rửa/bảo dưỡng (`25 Xu`)**; **🚘 Tinh gọn Gara Xe Nhà Tôi (`Zone 80`) chỉ gồm Slot xe & Quản Lý Xe + mở bán Mở Rộng Thêm Slot Gara (`120 Xu/slot`, tối đa 12 slot)**! |
| **`v0.26.1`** | **🪜 Cầu thang bộ 2×2 có tay vịn bước lên/xuống kèm hiệu ứng làm mờ chuyển tầng mượt**; **🎢🛗 Mua Thang Cuốn / Thang Máy sẽ thay thế trực tiếp cầu thang bộ & bật/tắt ngay trong thanh `🪑 Decor`** (không chiếm slot đặt đồ rời); **🪟 Ẩn các nút chỉnh Sáng/Chiều/Đêm/Mưa thủ công** khi ngắm Cửa Sổ 1P (luôn đồng bộ giờ & thời tiết thật); **🌿 Fix đứng trên Ban Công (cả 2D lẫn 1P) nhìn thấy rõ bạn bè đang đi dạo bên dưới sân vườn**; **🏔️🚡 Làm đẹp cảnh quan Cáp Treo 1P** với 3 lớp núi tuyết, Làng Trượt Tuyết sáng đèn, rừng thông, mây thung lũng, sông băng, trụ tháp 3D & Ga Thung Lũng! |
| **`v0.26.0`** | **🐱 Pet Trưởng Thành 3 Giai Đoạn** (*Bé Con → Hơi Lớn → Trưởng Thành* cho Mèo, Cún & Chim — kích thước lớn dần thật sự + đồng bộ Realtime); **🏷️ Hỏi Đặt Tên Pet ngay sau khi mua** (hiển thị tên trên đầu Pet & đổi tên tự do); **🎀🧶 Mua Quần Áo (5 món đeo trực tiếp lên sprite Pet) & Đồ Chơi / Banh Mèo (4 món)** + **Click trực tiếp vào Pet mở Khu Chơi 16-Bit ném banh, vuốt ve & cho ăn tăng XP**; **🪵🧺🥣 Thêm nội thất Cat Tree 3 tầng (`115 Xu`), Ổ Nệm Tròn (`65 Xu`) & Khay Ăn Cho Pet (`50 Xu`)**! |
| **`v0.25.0`** | **🎨 Đồng bộ giao diện 16-bit Pixel RPG** cho toàn bộ menu **Showroom Xe**, **Tiệm Hào Quang** và **Pet Shop**; **🚘 Cho phép đi vào bên trong Xưởng Gara Xe (`Zone 80` — `18×12` / `22×14` VIP)** trưng bày xe trên bục sáng, nổ máy lái ngay, cầu nâng bảo dưỡng & khu rửa xe; **🚜 Di chuyển cả Ruộng Lúa `7×7`** sang bãi cỏ trống bất kỳ (giữ nguyên 100% cây trồng); **🎮 Bỏ mục xem/ngồi code trong Phòng Game** thay bằng chơi game giải trí 16-bit; **🛝🎡⛱️ Thêm ngoại thất chơi được thật: Cầu Trượt Sân Vườn (`120 Xu`), Đu Quay Xích Đu (`145 Xu`) và Dù Che Nắng 4 màu (`75 Xu`)**! |
| **`v0.24.1`** | **🐾 Sửa thứ tự lớp vẽ Nhà Cho Pet** (cùng Ban Công & Gara) để **Pet luôn hiển thị nổi trên Nhà Pet** không bị đè; **⛸️ Sửa lỗi ẩn nhân vật khi Trượt Băng Tự Do** (hiển thị đầy đủ nhân vật đi giày trượt băng 16-bit + nhảy xoay 360°); **🏔️🚡 Mở rộng thung lũng sườn núi tuyết mé bên phải (`58×32` ô, thêm suối băng, rừng thông, 2 trụ tháp & Ga Thung Lũng 480m) + nâng cấp Cabin Cáp Treo kính lớn `68×50` px chứa và hiển thị rõ nhân vật của bạn & bạn bè ngồi bên trong**! |
| **`v0.24.0`** | **🏢 Chuẩn hóa `Tầng Trệt → Tầng 1 → Tầng 2 → Tầng 3`** + cầu thang đi lên/xuống & **mua thêm Phòng Ngủ/Tắm/Bếp/Game ở từng tầng**; **🌿 Mua xây thêm Ban Công ngoài trời (`140 Xu/tầng`)**, đi thẳng ra ngoài Ban Công & **nhìn thấy nhau 2 chiều Realtime giữa Ban Công và Sân Vườn**; **🛗 Thang Máy Kính (`180 Xu`)** chọn số tầng kèm hiệu ứng đóng cửa → chạy tầng → mở cửa & **🎢 Thang Cuốn (`150 Xu`)** tại Siêu Thị Nội Thất; **🪟🚡 Nâng cấp Cửa Sổ/Ban Công Nhà Tôi 1P & Cáp Treo Đỉnh Tuyết 1P lên SNES Mode-7 Pixel thật** (mô phỏng y chang sân vườn/đỉnh tuyết, cây cối, công trình, nội thất & bạn bè) **đồng bộ 100% Thời Gian & Thời Tiết**! |
| **`v0.23.0`** | **🌱 6 Loại Hạt Giống Nông Sản** (*Lúa, Bắp, Hướng Dương, Dâu Tây, Dưa Hấu, Bí Ngô*) & **🌳 4 Loại Hạt Giống Cây Lớn trồng ở BẤT KỲ ô cỏ nào trong vườn** (*Táo Đỏ, Xoài Cát, Anh Đào Cổ Thụ, Cây Hoàng Kim* — có UI tưới nước & hái trái lặp lại); **🚘 Xưởng Gara Xe 2 cấp** mua tại Sàn Bất Động Sản (*đậu trưng bày 3–6 xe, mở cửa cuốn & rửa xe +XP*); **🏎️ Nâng cấp Tiệm Phương Tiện (`Zone 96`) thành Showroom `22×14` bán 11 loại xe** (*🚗 Ô Tô Sedan, 🏎️ Siêu Xe GT, 🏍️ Mô Tô PKL & Cyber, 🛵 Xe Gắn Máy & Vespa, 🚴 Xe Đạp Thể Thao Carbon...*). |
| **`v0.22.1`** | **🐾 Nhà Cho Pet Thật & Chế Độ Nghỉ Ở Nhà / Đi Theo Chủ:** Khi chưa mua Pet ở Pet Shop, Nhà Cho Pet ngoài vườn (và góc nhìn Cửa Sổ 1P) sẽ **trống hoàn toàn** (không hiện thú giả); khi đã sở hữu Pet, bấm **🏡 Cất Về Nhà Nghỉ** trong **🎒 Túi Đồ** hoặc quản lý trực tiếp qua **UI Nhà Cho Pet** sẽ cho chính bé Pet thật của bạn về vui chơi/ngủ `Zzz` quanh Nhà Pet hoặc gọi **🚶 Đi Theo Chủ** bất cứ lúc nào! |
| **`v0.22.0`** | **🪙 Sửa triệt để lỗi đồng bộ Xu** (khắc phục race condition giữa `fn_sync_cloud_save` và ví Xu giúp mọi game Đỉnh Tuyết, SGU Land, Gym, Câu Cá đều cộng đúng `+Xu` & mọi lần mua nâng cấp nhà/tầng/đồ câu/đồ công viên đều trừ đúng `-Xu` bền vững); **🚡 Ra mắt Đi Cáp Treo Đỉnh Tuyết thật** (Phòng chờ đợi bạn bè lên chung cabin + **Góc Nhìn Thứ Nhất 1P** trong cabin kính); **🪽 Tách riêng Tháp Flappy Hero** lên đỉnh giữa; **🏔️ Tái thiết kế Đỉnh Tuyết `42×32` địa hình lồi lõm tự nhiên** (đồi tuyết, thung lũng trũng, bậc đá riêng); **⛸️ Mở Khu Vực Trượt Băng Tự Do** (lướt quán tính như Đạp Vịt + Xoay 360°); **🚪 Fix cổng về TP SGU ở Đỉnh Tuyết tự động dịch chuyển** khi đi bộ xuống. |
| **`v0.21.0`** | **🪟 Cửa Sổ Góc Nhìn Thứ Nhất (1P Panorama Full-Screen)** ngắm khu vườn thật, TP SGU, Vòng Quay SGU Land & Đỉnh Tuyết theo cấp nhà & độ cao tầng (xoay tự do, đổi Sáng/Chiều/Đêm/Hoa Đào, rèm cửa, zoom); **🏢 Mua Xây Thêm Tầng (Lầu 2, Tầng 3, Tầng 4 Sky Penthouse)** cho Nhà Phố/Biệt Thự/Dinh Thự kèm **Cầu Thang Lên/Xuống thật**; **🛏️ Phòng Ngủ ngủ thật trên Giường King Size (`Zzz`)** + **✋ Chế Độ Di Chuyển Nội Thất Mọi Phòng & Các Tầng**; **🎛️ Giao Diện UI Tương Tác Riêng cho TẤT CẢ vật dụng** (Piano 8 phím, Bếp nấu 4 món, Tắm Spa, Gương → Skin, PC RGB, Tủ Lạnh, Kệ Sách, Đèn đổi màu, Hồ Koi câu cá...); bổ sung **Quy tắc #5** vào `README.md`. |
| **`v0.20.0`** | **🏋️ Phòng Gym SGU (`20×13`) nâng cấp 5 máy tập thực tế** (*Olympic Bench Press, 45° Leg Press Sled, Spin Bike, Cable Lat Pulldown, Motorized Treadmill*) theo lộ trình **Dễ → Khó / Chậm → Nhanh** + **nút cảm ứng Mobile lớn & chạm trực tiếp canvas**; **7 kiến trúc ngoại thất 16-bit riêng biệt** cho các tiệm tại TP SGU (không còn khối vuông giống nhau); **mở đi vào bên trong 5 tiệm mới (`Zone 81–85`) với không gian riêng theo đúng quy mô** (*Siêu Thị Nội Thất `24×16`, Sàn BĐS `20×14`, Sở Địa Chính `18×12`, Tiệm Câu Cá `18×12`, Lò Rèn `16×12`*, giữ *Sạp Lúa* ngoài trời); bổ sung mục **📐 Quy Tắc Thiết Kế Game** vào `README.md`. |
| **`v0.19.1`** | **🎣 Câu cá tại bất kỳ hồ nước nào** (tự hiện nút thả cần + minigame kéo cá Stardew 16-bit + 12 loài cá theo vùng + Sổ Cá `cm`), mở **🐟 Tiệm Dụng Cụ Câu & Chợ Cá SGU** (*Lão Ngư Ông Hải* — 4 cấp Cần Câu, 3 loại Mồi, bán cá lấy Xu) & **mở rộng Thành Phố SGU siêu thoáng `64×40`** có thêm 2 hồ câu công viên. |
| **`v0.19.0`** | **Đỉnh Tuyết SGU địa hình dốc 3 tầng theo phương Y**, rào chắn sườn dốc phải, **🚡 Trạm Cáp Treo Bay Tuyết** nối xuống sườn núi; nâng cấp cả **🎿 Trượt Tuyết (góc nhìn ngang Lên/Xuống + Fog + Mốc thời gian)** và **🪽 Flappy Hero** lên **Menu Bắt Đầu → Full Screen → Đếm ngược `3-2-1`**; cập nhật `README.md`. |
| **`v0.18.8`** | Giảm nhịp độ **Chém Trái Cây** (chuẩn hóa `dt60` chống chạy nhanh trên 120Hz/144Hz), dời **☕ SGU Cà Phê** ra mặt tiền Đại Lộ Nam rộng thoáng, mở thông vòm **❄️ Cổng Đỉnh Tuyết** đi thẳng từ trên xuống. |
| **`v0.18.7`** | **Mở rộng Thành Phố SGU (`54×34`)** với 2 văn phòng & 2 NPC mới (**Thầu Xây Dựng Phát** & **Kỹ Sư Địa Chính Lan**); **4 cấp Nhà & Biệt Thự/Dinh Thự** (ngoại thất & nội thất cùng to hơn), **8 màu mái & 6 màu tường**, **4 Phòng Chức Năng** (*Phòng Ngủ, Phòng Tắm Spa, Phòng Bếp, Phòng Game*), **Nhà Cho Pet 2 cấp** và **Mở rộng Sân Vườn chọn 4 hướng** lên tới `40×34` ô. |
| **`v0.18.6`** | Ra mắt **❄️ Map Đỉnh Tuyết SGU (Zone 86)** mở sẵn cho chế độ Không Nhánh với 2 minigame mùa đông đầu tiên (**Trượt Tuyết Fog + Mốc** & **Flappy Hero Tuyết**). |
| **`v0.18.5`** | Cho phép đi vào bên trong **☕ Tiệm SGU Cà Phê Phố (Zone 88)** (Barista Linh, ghế tự ngồi, Lo-Fi Jukebox) & khai trương **🏋️ Phòng Tập Gym SGU (Zone 87)** với 3 máy tập chơi được (*Đẩy Tạ, Đạp Chân, Chạy Bộ*). |
| **`v0.18.4`** | Ra mắt quầy minigame **⚔️🍉 Chém Trái Cây 16-Bit** tại Công Viên SGU Land (Combo, Bom, BXH, thưởng Xu + XP). |
| **`v0.18.3`** | Tương tác thật với **Nội Thất & Ngoại Thất Nhà Của Tôi**: ngủ trên giường (`Zzz`), xem **📺 Tivi Retro 16-Bit** (5 kênh + link YouTube), ngồi sofa/ghế vườn/bàn picnic, Piano, PC Gaming, BBQ. |
| **`v0.18.2`** | Tự động mở thẳng quầy hàng/tiệm công cụ khi nói chuyện lại với các NPC cửa hàng ở Thành Phố SGU (lần đầu xong thoại tự mở, từ lần sau bỏ qua thoại). |
| **`v0.18.1`** | Bật hiển thị **Minimap trong tất cả phòng kín** (Nhà Ma, Rạp Phim, Các Shop, Bar Club, Nhà Riêng) & sửa phím `[Q]` rời Xe Điện Đụng xuống ngay cạnh xe. |
| **`v0.18.0`** | Bổ sung **thưởng Xu + XP** đồng bộ Cloud cho toàn bộ minigame, trò 2P và trò chơi cảm giác mạnh tại SGU Land. |
| **`v0.17.9`** | Nâng cấp **Phòng Tùy Chỉnh Skin phong cách Pixel 16-Bit**, gắn **🏷️ Biệt Hiệu** trong Túi Đồ & thêm **Ping Bản Đồ 5 loại** trên điện thoại (trong nút `B`). |
| **`v0.17.8`** | Thay toàn bộ icon Windows sang **Pixel Icon Engine 16-Bit** tự vẽ (134 sprite / 308 icon) & cố định 2 nút `A`/`B` bên phải khi kéo Joystick thả nổi trên điện thoại. |
| **`v0.17.2–v0.17.7`** | UI Pixel 16-Bit cho tương tác đồng đội, PvP, Túi Đồ & Bản Đồ; Mobile Live Chat Ticker & nút `B` Emote; hộp kiểm ẩn Changelog; Hướng dẫn tương tác Pixel Coach 10 bước; chống spam tạo tài khoản theo thiết bị. |

---

## ⌨️ Phím Tắt Nhanh

| Phím | Chức năng |
| :--- | :--- |
| `W A S D` / `↑ ↓ ← →` | Di chuyển / Bơi qua hồ nước / Điều khiển trong minigame |
| Giữ `Shift` / Click Map | Chạy nhanh / Tự tìm đường BFS |
| `Space` / `Enter` / `E` | Nói chuyện NPC / Tương tác máy tập, nội thất, cửa hàng / Nhảy & Vỗ cánh |
| `G` | Vòng tròn **Biểu Cảm** (Nhấn hoặc Giữ → kéo chuột → Thả) |
| `V` | Vòng tròn **8 Tư Thế Nhân Vật** (Nhấn hoặc Giữ → Thả) |
| `B` | Mở / Đóng **🎒 Túi Đồ** (Pet, Hào Quang, Xe, Biệt Hiệu & Vật phẩm) |
| `R` | Xoay 4 hướng nội/ngoại thất khi đang ở chế độ Trang Trí nhà |
| `Q` | Rời Xe Điện Đụng / Đạp Vịt ngay cạnh vị trí hiện tại |
| `F` / `ESC` | Toàn màn hình / Thoát minigame Full Screen |

---

## 📂 Cấu Trúc Thư Mục (`local/` — tách biệt hoàn toàn với dự án chính `SGU_HRM-Project`)

- `local/rpg_online/index.html` — Bản Online Multiplayer hoàn chỉnh (build tự động từ các engine module).
- `local/rpg_online/courses_data.js` — Dữ liệu Zone, câu hỏi, NPC, Boss & tài liệu 4 thành viên.
- `local/rpg_online/locate_files.js` — 6 file `.py` FULL thật từ đồ án & 16 bài Tô Đen Code.
- `local/rpg_online/exam_bank.js` — Ngân hàng đề Phòng Thi Thử.
- `local/rpg_online/code_previews.js` — Trích đoạn code/SQL thật cho nút `👁️ Preview Code`.
- `local/rpg_online/world_map_ui.js` — Bản Đồ Lục Địa Pixel tương tác (gồm cả TP SGU, Nhà Tôi, SGU Land & Đỉnh Tuyết SGU).
- `local/rpg_online/changelog_data.js` & `version.json` — Quản lý phiên bản & tự động cập nhật.
- `local/rpg_online/sql/` — Các file SQL Migration cho Supabase (Cloud Save, Server Economy, Anti-Clone Rate Limit, Estate Upgrades).
- `local/TechZoneQuest.exe` — App Windows Portable 8 KB.
- `local/game_van_dap_hrm.html` — Bản Offline 1 file HTML duy nhất.
