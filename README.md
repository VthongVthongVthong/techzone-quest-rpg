# 🎮 TechZone Quest — 16-Bit Pixel RPG Ôn Tập Vấn Đáp & Thế Giới Mở SGU TechZone HRM

> **Chơi Online ngay:** https://vthongvthongvthong.github.io/techzone-quest-rpg/  
> **App Windows Portable (8 KB, tự cập nhật):** Tải `TechZoneQuest.exe` ngay trong mục `⚙️ Cài Đặt` của game!  
> **Phiên bản hiện tại:** `v0.19.1`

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

## ✨ Toàn Bộ Tính Năng Nổi Bật (`v0.1.0` → `v0.19.1`)

### 🗺️ 1. Thế Giới Pixel 16-Bit Liên Kết & Bản Đồ Lục Địa
- **Hệ thống bản đồ mở rộng đa vùng:** Phòng KTX (`Zone 0`), 6 Zone học tập (`Zone 1–6`), Phòng Thi Thử (`Zone 99`), **Thành Phố SGU 54×34 (`Zone 89`)**, **Khu Vườn & Trong Nhà Riêng (`Zone 90–91`)**, **Công Viên SGU Land (`Zone 95` + Rạp Phim `92`, Bar Club `93`, Nhà Ma `94`)**, **SGU Cà Phê Phố (`Zone 88`)**, **Phòng Tập Gym SGU (`Zone 87`)**, **Đỉnh Tuyết SGU (`Zone 86`)**, và 3 shop nội thất (**Pet Shop `98`, Tiệm Hào Quang `97`, Tiệm Phương Tiện `96`**).
- **Minimap hoạt động cả trong nhà lẫn ngoài trời** (Nhà Ma, Rạp Phim, Bar Club, Các Shop, Nhà Riêng, Cà Phê, Gym), kèm **Bản Đồ Thế Giới** hiện avatar live của bạn & đồng đội Online + dịch chuyển tức thì.
- **Bộ Biểu Tượng Pixel 16-Bit Toàn Cục (`Pixel Icon Engine`):** Tự vẽ pixel sprite thay cho emoji mặc định của Windows trên toàn bộ giao diện HUD, nút bấm, túi đồ, mobile deck và canvas.
- **Điều khiển PC & Mobile tối ưu:** `WASD` / mũi tên / `Shift` chạy nhanh / Click-to-Walk BFS; trên điện thoại có **Joystick thả nổi linh hoạt** bên trái, **2 nút A & B cố định bên phải**, Live Chat Ticker 1 chạm và **Ping Bản Đồ 5 loại** ngay trong bánh xe `B`.

### 🏙️ 2. Thành Phố SGU (`64×40`), Tiệm Câu Cá, Tiệm Cà Phê & Phòng Tập Gym
- **Thành Phố SGU siêu thoáng (`64×40` ô)** với đại lộ 3–4 làn, khoảng cách rộng giữa từng cửa hàng và **2 hồ nước công viên** để câu cá ngay trong phố (từ lần gặp thứ 2 với NPC cửa hàng sẽ mở thẳng quầy, bỏ qua thoại giới thiệu):
  - **🪑 Siêu Thị Nội & Ngoại Thất** (*Kiến Trúc Sư An*), **🌾 Sạp Thu Mua Lúa** (*Cô Ba Chợ Lúa*), **⚒️ Tiệm Công Cụ Nông Trại** (*Thợ Rèn Minh*).
  - **🏛️ Sàn Bất Động Sản & Xây Dựng SGU** (*Thầu Xây Dựng Phát*), **🗺️ Sở Địa Chính SGU** (*Kỹ Sư Địa Chính Lan*) & **🎣 Tiệm Dụng Cụ Câu & Chợ Cá SGU** (*Lão Ngư Ông Hải*).
- **🎣 Hệ Thống Câu Cá Tại Bất Kỳ Hồ Nước Nào:** Đứng sát mép bất kỳ hồ nước nào trên mọi bản đồ (*TP SGU, Đỉnh Tuyết, SGU Land, Zone 1–6, Hồ Cá Koi Nhà Tôi*) để thả cần chơi **minigame kéo cá 16-bit**, nâng cấp **4 cấp Cần Câu** (*Cần Trúc 30 Xu → Carbon → Titan → Hoàng Kim*), **3 loại Mồi**, câu **12 loài cá** theo vùng, lưu kỷ lục chiều dài `cm` & bán cá lấy Xu!
- **☕ Tiệm SGU Cà Phê Phố (`Zone 88`, mặt tiền Đại Lộ Nam):** Vào hẳn bên trong gọi miễn phí 4 thức uống (*Cà Phê Sữa Đá, Trà Sữa, Matcha Latte, Cold Brew*) với **Barista Linh**, tự động ngồi ghế gỗ chill & bật **🎵 Máy hát Lo-Fi Jukebox**.
- **🏋️ Phòng Tập Gym SGU (`Zone 87`):** Có **HLV Thể Hình Hùng** và **3 dàn máy tập chơi được thật** nhận **XP + Xu**: **🏋️ Đẩy Tạ (Bench Press)**, **🚴 Đạp Chân (Leg Cycle)** và **🏃 Chạy Bộ (Treadmill)**.

### 🏰 3. Nhà Của Tôi (`Zone 90–91`): Nâng Cấp Biệt Thự, Phòng Chức Năng, Nhà Pet & Mở Rộng Vườn 4 Hướng
- **4 Cấp Nâng Cấp Nhà & Biệt Thự** (*Nhà Gỗ `16×12` → Nhà Phố 2 Tầng `20×14` → Biệt Thự Sân Vườn `8×4 / 24×16` → Dinh Thự Hoàng Gia `8×5 / 28×18`*): nâng cấp làm **cả ngoại thất lẫn không gian bên trong to rộng hơn thật sự**.
- **🎨 Đổi Màu Mái (8 màu) & Màu Tường (6 màu)** — mua 1 lần đổi miễn phí mãi mãi.
- **🚪 Mua Thêm 4 Phòng Chức Năng** nối thẳng vào nhà (tổng không gian lên đến **`42×18` ô**): **🛏️ Phòng Ngủ Riêng** (*Giường King Size*), **🛁 Phòng Tắm Spa** (*Bồn Tắm Bong Bóng tương tác*), **🍳 Phòng Bếp** (*Bếp nấu ăn*) & **🎮 Phòng Giải Trí RGB**.
- **🐾 Nhà Cho Pet Ngoài Vườn (2 cấp):** **🐶 Nhà Gỗ Pet** & **🐾 Biệt Thự Pet Mini** có thú cưng ra vui chơi & vuốt ve nhận XP.
- **🌿 Mở Rộng Sân Vườn Chọn Hướng (`⬆️ Bắc / ⬇️ Nam / ⬅️ Tây / ➡️ Đông`):** Mở rộng từ `24×18` lên tối đa **`40×34` ô** mà vẫn bảo toàn 100% ruộng lúa & ngoại thất đã đặt.
- **🛏️📺 Tương Tác Nội & Ngoại Thất Thật:** Ngủ trên giường (`Zzz`), **bật Tivi Retro xem 5 kênh chill & dán link YouTube bất kỳ**, ngồi sofa/ghế gỗ/bàn picnic, chơi Piano, PC Gaming, bếp BBQ, thăm nhà bạn bè (Online & Offline Cloud).

### ❄️ 4. Map Mới: Đỉnh Tuyết SGU (`Zone 86`) — Sườn Núi 3 Tầng, Cáp Treo & 2 Game Full-Screen
- Mở sẵn cho cả chế độ **Không Nhánh**, đi thẳng từ **❄️ Cổng Đỉnh Tuyết** cuối Đại Lộ Nam Thành Phố SGU hoặc bấm thẳng trên Bản Đồ Thế Giới.
- **Địa hình sườn núi có độ dốc theo phương Y (3 tầng cao độ):** Thung Lũng Chân Núi → Bậc đá leo lên Sườn Dốc Trung Tâm → Tầng Đỉnh Tuyết, cùng **sườn dốc tuyết hiểm trở mé phải bị rào chắn không cho đi** và **hệ thống Cáp Treo 16-bit có cabin đung đưa nối dài xuống sườn dốc**.
- **Cả 2 trò chơi đều có Menu Bắt Đầu → Mở rộng Full Screen (`100vw × 100vh`) → Đếm ngược `3 - 2 - 1` bắt đầu:**
  1. **🎿 Trượt Tuyết Đổ Dốc (Góc Nhìn Ngang):** Nhân vật của bạn trượt ngang, di chuyển **Lên / Xuống** (`W/S`, `↑/↓`, kéo tay) & nhảy (`Space`) né Cây Thông, Đá, Gai Băng & Cầu Tuyết qua **4 Mốc Thời Gian + Đồ họa Sương Mù (Fog)** tăng thử thách (*`0s` Dốc Nắng → `15s` Sương Mù Fog Lv.1 → `30s` Bão Tuyết + Đèn Pha → `50s` Bão Cực Quang x3 điểm*).
  2. **🪽 Flappy Hero Tuyết (Trạm Cáp Treo Bay Tuyết):** Kiểu Flappy Bird trên trời tuyết & cực quang nhưng **chính nhân vật bạn đang mặc skin mọc cánh bay** qua cột băng & ăn Sao Băng (+2đ), tăng tốc và có cột di chuyển theo mốc điểm.

### 🎡 5. Công Viên SGU Land, Minigame Thưởng Xu & Chém Trái Cây
- Đầy đủ khu trò chơi 16-bit: Vòng Quay Khổng Lồ, Tàu Lượn Siêu Tốc, Đu Quay, Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt, Xe Điện Đụng (bấm `Q` rời xe ngay cạnh vị trí đỗ), Nhà Ma mê cung ngẫu nhiên, Bar Club nhảy Audition, Rạp Chiếu Phim Watch Party đồng bộ.
- **⚔️🍉 Chém Trái Cây 16-Bit:** Quầy game mới tại SGU Land với nhịp độ mượt mà chuẩn hóa `dt60`, chém Combo né Bom Đen, lưu BXH & thưởng Xu + XP.
- **Tất cả minigame, trò 2P và trò chơi cảm giác mạnh đều thưởng Xu + XP** đồng bộ Cloud DB.

### 📚 6. Ôn Tập Vấn Đáp Thực Chiến, Skin Studio Pixel & Biệt Hiệu
- **4 dạng câu hỏi** (*Trắc nghiệm, Điền khuyết, Gõ code tay Hardcore, 🎯 Tô Đen Code Thật* trên 6 file `.py` thật) + **🏫 Phòng Thi Thử AI Groq** (*Deal 50/70/100%, Challenge, Mic tiếng Việt*).
- **🎨 Phòng Tùy Chỉnh Skin phong cách Pixel 16-Bit** + **🏷️ Hệ thống Biệt Hiệu** (*Nhà Thám Hiểm SGU*, *Vua Nông Dân*...) gắn trực tiếp trong **🎒 Túi Đồ**.
- **🌐 Multiplayer Realtime Supabase:** Kết bạn, thăm nhà, Solo PvP 1v1, ném bánh mì, vòng tròn Emote/Pose/Ping, chống spam tạo clone tài khoản theo thiết bị.

---

## 📜 Nhật Ký Cập Nhật Gần Đây (`v0.17.2` → `v0.19.1`)

| Phiên bản | Nội dung cập nhật chính |
| :--- | :--- |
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
