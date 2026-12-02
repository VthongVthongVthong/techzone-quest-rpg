# 🎮 TechZone Quest — 16-Bit Pixel RPG Ôn Tập Vấn Đáp SGU TechZone HRM

> **Chơi Online ngay:** https://vthongvthongvthong.github.io/techzone-quest-rpg/  
> **App Windows Portable (8 KB, tự cập nhật):** Tải `TechZoneQuest.exe` ngay trong mục `⚙️ Cài Đặt` của game!  
> **Phiên bản hiện tại:** `v0.2.9`

**TechZone Quest** là tựa game **16-bit Pixel RPG** (lấy cảm hứng từ Pokémon Black 2 / White 2 & Stardew Valley) được xây dựng riêng cho nhóm **4 thành viên đồ án SGU TechZone HRM** ôn luyện thực chiến trước buổi **Bảo vệ Tuần 15** (ngồi hàng ngang 1 laptop/người, DB Local, chuẩn 3NF, Main–Subform, tìm kiếm AND/OR, thống kê Quý/Tháng/Năm & gõ code tay).

---

## 👥 4 Tuyến Học Tương Ứng 4 Thành Viên

Game hỗ trợ 4 khóa học chuyên biệt — mọi thành viên có thể tự do đổi tuyến trong mục `📘 Khóa Học & Phòng` để ôn cover **Gói 100%**:

1. **Huỳnh Viễn Thông (`thong_hrm`)** — Kiến trúc 3 lớp, DB 60 bảng chuẩn 3NF, Auth/JWT/RBAC, CRUD Users & Access, TCOW & Ma trận phân quyền.
2. **Lê Phan Nguyên Hải (`hai_hrm`)** — Quản lý Hồ sơ Nhân sự, Phòng ban, Chi nhánh, Chức vụ & luồng Onboarding/Offboarding.
3. **Võ Hoàng Bảo (`bao_hrm`)** — Chấm công, Nghỉ phép, Ca làm việc, Bảng lương & Payslip Hover Item.
4. **Đoàn Trung Kiên (`kien_hrm`)** — Thống kê báo cáo (Quý/Tháng/Năm), KPI doanh số, Tuyển dụng & Đánh giá.

---

## ✨ Toàn Bộ Tính Năng Đã Xây Dựng (`v0.1.0` → `v0.2.9`)

### 🗺️ 1. Thế Giới Pixel 16-Bit Sống Động
- **9 Bản đồ liên kết:** Nhà Riêng (`Zone 0`), Phòng Thi Thử (`Zone 99`), Cửa Hàng Pet Shop (`Zone 98`) và **6 Zone ngoài trời** (`36×22` ô) với địa hình, màu sắc, hiệu ứng thời tiết riêng (cánh hoa, tinh thể hang động, tuyết, lá thu, tia cyber...).
- **Cỏ 16-bit 4 biến thể & Bụi cỏ cao rậm** đung đưa 3 khung hình, cỏ che nửa chân khi bước vào.
- **Bơi qua mặt nước (`~` & lá sen `O`):** Nhân vật chìm nửa thân dưới, vòng sóng đồng tâm, bọt trắng ngang ngực, vệt rẽ nước, động tác quạt tay & âm thanh `SFX.splash()` (đồng bộ Realtime cho cả đồng đội!).
- **Tự động làm mờ nhà khi đi ra sau nhà:** Đi vòng sau mái nhà (`Nhà Thông`, `FastAPI Lab`, `Pet Shop`, `Phòng Thi Thử`), ngôi nhà tự giảm opacity mượt về ~38% (dùng offscreen buffer không chồng mảng tối) để luôn nhìn rõ nhân vật.
- **Chu kỳ Ngày / Đêm thời gian thực** (Bình Minh → Sáng → Hoàng Hôn → Đêm) với đèn đường, cửa sổ phát sáng, **đom đóm rải rác theo tọa độ bản đồ (world-space)** không dính camera, và nút đổi thử khung giờ.
- **Bản Đồ Thế Giới Pixel tương tác (`🗺️` / click Mini-Map):** Khu vực chưa mở có ổ khóa 🔒 kèm gợi ý Boss cần hạ; khu vực đã mở click là dịch chuyển tức thì!
- **Di chuyển mượt theo thời gian thực (`dt` ms):** Hỗ trợ `WASD` / phím mũi tên, giữ `Shift` chạy nhanh và **Click-to-Walk tự tìm đường BFS** kèm dấu chân sáng.

### 📚 2. Hệ Thống Ôn Tập & Chiến Đấu Nghiêm Khắc (Gia Sư 1 Kèm 1)
- **3 ❤️ HP mỗi trận**, đáp án A/B/C/D xáo trộn ngẫu nhiên, trả lời sai có **Gia Sư chỉnh lỗi tận gốc** rồi làm lại.
- **3 dạng thử thách:** Trắc nghiệm (`quiz`), Điền khuyết code (`cloze`), và **Gõ code/SQL tay ≥ 80%** (`typing` — có chế độ **Hardcore** gõ trắng `+40 Xu`).
- **👁️ Preview Code trực tiếp trong câu hỏi:** Xem trích đoạn code/SQL thật từ repo đồ án, tự che từ khóa (`████`) khi chưa trả lời câu `cloze`/`typing`.
- **Năng lượng Bụi Cỏ (`5/5 ⚡`, hiệu lực 8 tiếng)** + **NPC Mentor** mở khóa Boss từng Zone.
- **🏫 Phòng Thi Thử Vấn Đáp (`Zone 99`):** Mô phỏng quy trình chấm `vandap.html` với **Gói Deal (50% / 70% / 100%)**, **Gói Challenge** (có quyền từ chối không mất điểm), **Viết Code Tay**, hỗ trợ **🎙️ Nói Mic tiếng Việt** và chấm điểm bằng **AI Groq** (qua Supabase Edge Function hoặc BYOK + dự phòng chấm rubric cục bộ).

### 🎙️ 3. Giọng Đọc AI Clone Bằng Viterbox + Âm Thanh 16-Bit
- **Clone giọng tiếng Việt bằng Viterbox (`dolly-vn/viterbox`, GPU RTX 3060):** Tự đọc toàn bộ câu hỏi (Bụi cỏ, Boss, Phòng Thi Thử) và giải thích khi trả lời **Đúng / Sai** (nén MP3 48kbps mono 24kHz siêu nhẹ).
- **Nút bật/tắt `🎙️ Giọng Đọc: Bật / Tắt`** trong `⚙️ Cài Đặt`, kèm nút **`🔊 Nghe`** để nghe lại bất cứ lúc nào.
- **BGM Ducking:** Tự giảm nhẹ nhạc nền khi giọng đọc phát và tự tăng lại khi đọc xong.
- **6 bản nhạc nền Chiptune 16-bit** thích ứng theo ngữ cảnh (`home`, `town`, `night`, `classroom`, `wild`, `boss`) + bộ SFX Web Audio.

### 🌐 4. Multiplayer Realtime, Tương Tác & Xã Hội (Supabase Free)
- **Cloud Save & Đăng nhập 4 tài khoản** + cơ chế 1 phiên đăng nhập duy nhất + **Bảng Xếp Hạng Hall of Fame** có avatar pixel & 6 viên ngọc Huy Hiệu.
- **Tương tác người chơi (Click vào đồng đội hoặc qua Bảng Online):**
  - **🥖 Quăng Bánh Mì Dính Mặt 30s:** Bánh mì bay parabol xoay tít → `SFX.splat()` → dính bánh mì lên mặt kèm đồng hồ đếm ngược 30 giây!
  - **⚔️ Solo PvP 1v1 (5 câu, 20s/câu):** Hai người đấu nhau trên cùng Zone sẽ hiện **ngồi đối diện nhau qua bàn máy tính 16-bit**, 2 laptop phát sáng, tia điện `⚡ VS` và biểu ngữ **`⚔️ PVP 1V1 • IN BATTLE`**!
  - **🔥 Animation `IN BATTLE`:** Người chơi đang đấu Boss hoặc Quái bụi cỏ có vòng hào quang năng lượng, tia lửa pixel và bảng **`⚔️ IN BATTLE`** / **`🌿 IN BATTLE`** nổi trên đầu.
  - **💝 Tặng Xu / Vật phẩm**, **🪪 Soi hồ sơ**, **👣 Tự động đi theo**.
- **Menu Vòng Tròn Pizza Pixel (Radial Wheel):**
  - Nhấn / giữ **`G`**: 6 Biểu cảm nhanh (hỗ trợ cả click chọn lẫn **nhấn giữ → kéo chuột → thả phím**!).
  - Nhấn / giữ **`V`**: **8 Tư thế nhân vật** (`Ngồi`, `Code Laptop`, `Uống Trà Sữa`, `Vẫy Tay`, `Ăn Mừng`, `Ngủ Khò`, `Thiền Bay`, `Nhảy Múa`) đồng bộ Realtime!
- **Khung Chat 16-Bit Tự Làm Mờ Thông Minh:** Tự hạ mờ `34%` khi rảnh, sáng rõ `100%` khi hover / gõ / có tin mới trong 6.5 giây; chặn hoàn toàn Chrome Autofill; danh sách người Online gọn 1 dòng mở ra **Bảng Người Chơi Online** có tìm kiếm & lọc *Cùng Zone*.

### 🐾 5. Cửa Hàng Pet Shop (Zone 2), Quầy Trà Sữa & 🎒 Túi Đồ
- **🐾 Pet Shop SGU (`Zone 2` → đi qua cửa vào hẳn nội thất `Zone 98`):** 5 thú cưng pixel đồng giá **500 Xu/bé**:
  - `🐱 Mèo Trắng (Bông)`, `🐈‍⬛ Mèo Đen (Mực)`, `🐶 Chó Trắng (Cún Sữa)`, `🐕 Chó Đen (Milo)` — chạy theo chủ, ngồi thả tim, biết bơi theo qua hồ nước!
  - `🐦 Chim Vàng Anh (Chíp)` — vỗ cánh bay theo khi di chuyển, **tự động bay đến đậu lên vai hót líu lo `♪` khi bạn đứng yên!**
- **🧋 Quầy Trà Sữa Ngoài Trời** (`Zone 1` & `Zone 4`): Mua `🧃 Trà Sữa` (40 Xu), `🔎 Kính Lúp` (50 Xu), `🛡️ Khiên` (60 Xu).
- **🎒 Túi Đồ (`Phím B` hoặc Icon Balo):** Bật/tắt & đổi thú cưng mọi lúc mọi nơi + xem toàn bộ vật phẩm đang giữ.

### 🚀 6. Tự Động Cập Nhật & Changelog Theo Phiên Bản
- **Cơ chế tự cập nhật 3 lớp** (`version.json` + `?v=<BUILD_ID>` + kiểm tra định kỳ mỗi 60s): Mở web hoặc `TechZoneQuest.exe` luôn tự nhận bản mới **không cần `Ctrl+F5`**!
- **Nhật ký phiên bản (`0.1.0` → `0.2.9`):** Tự hiện 1 lần khi có bản mới và đánh dấu đã đọc vào DB (`last_seen_version`) để không làm phiền lại.

---

## ⌨️ Phím Tắt Nhanh

| Phím | Chức năng |
| :--- | :--- |
| `W A S D` / `↑ ↓ ← →` | Di chuyển / Bơi qua hồ nước |
| Giữ `Shift` | Chạy nhanh (hoặc Click trực tiếp trên bản đồ để tự đi) |
| `Space` / `Enter` / `E` | Nói chuyện NPC / Tương tác bàn, biển báo, cổng |
| `G` | Vòng tròn **Biểu Cảm** (Nhấn để click, hoặc Giữ → hướng chuột → Thả) |
| `V` | Vòng tròn **8 Tư Thế Nhân Vật** (Nhấn hoặc Giữ → Thả) |
| `B` | Mở / Đóng **🎒 Túi Đồ** (Bật/Tắt & đổi Pet + xem vật phẩm) |
| `F` | Toàn màn hình |
| `1` – `6` | Bắn nhanh biểu cảm 1–6 |

---

## 🎙️ Quy Trình Tự Động Render Giọng Khi Thêm Câu Hỏi Mới

Hệ thống giọng đọc dùng **Content-Hash 64-bit (`voiceTextKey`)** khớp 100% giữa trình duyệt và Python — nghĩa là **mỗi câu hỏi/giải thích tự động ánh xạ tới file `voice/clips/<hash>.mp3` theo nội dung chữ**, không bao giờ bị lệch ID!

### Cách cập nhật chỉ bằng **1 lệnh duy nhất** khi có câu hỏi mới:

1. Thêm hoặc sửa câu hỏi (`q`), giải thích đúng (`exp`), chỉnh lỗi gia sư (`coach`) trong:
   - `local/rpg_online/courses_data.js` (cho 4 tuyến RPG)
   - `local/rpg_online/exam_bank.js` (cho Phòng Thi Thử)
2. Mở PowerShell tại thư mục `local/rpg_online` và chạy:

```powershell
.\update_voices_and_deploy.ps1
```

Script sẽ tự động làm trọn gói 4 bước:
1. **Quét toàn bộ câu hỏi & giải thích** (`extract_voice_jobs.mjs`) → sinh `voice_jobs.json`.
2. **Chỉ render bằng Viterbox (RTX 3060) đúng những câu mới / vừa sửa** (`render_viterbox_voices.py`) — tất cả các clip cũ đã có sẵn trong `voice/clips/` sẽ được **bỏ qua trong 0.1 giây**!
3. **Tự cập nhật `voice_manifest.js` + Build lại** cả bản Online (`index.html` + `version.json`) lẫn bản Offline (`game_van_dap_hrm.html`) kèm kiểm tra 0 lỗi cú pháp & bản đồ.
4. **Tự đẩy toàn bộ lên GitHub Pages** — người chơi đang mở web hoặc `TechZoneQuest.exe` sẽ tự nhận bản cập nhật mới sau ~30 giây!

> *(Muốn test local trước khi đẩy GitHub? Chạy `.\update_voices_and_deploy.ps1 -SkipPush`. Muốn build & push code mà không đụng tới giọng đọc? Chạy `.\update_voices_and_deploy.ps1 -SkipVoice`.)*

---

## 📂 Cấu Trúc Thư Mục Game (`local/`)

> ⚠️ Toàn bộ game nằm trong thư mục `local/` (untracked) nên **không ảnh hưởng bất kỳ file nào của dự án chính `SGU_HRM-Project`**.

- `local/rpg_online/index.html` — Bản Online Multiplayer hoàn chỉnh (build tự động).
- `local/rpg_online/courses_data.js` — Dữ liệu 9 Zone, câu hỏi, NPC, Boss & tài liệu cho 4 thành viên.
- `local/rpg_online/exam_bank.js` — Ngân hàng đề Phòng Thi Thử (Deal 50/70/100 + Challenge + Code tay).
- `local/rpg_online/code_previews.js` — Trích đoạn code/SQL thật cho nút `👁️ Preview Code`.
- `local/rpg_online/changelog_data.js` — Phiên bản `APP_VERSION` & nhật ký thay đổi từ `0.1.0` đến mới nhất.
- `local/rpg_online/world_map_ui.js` — Bản đồ lục địa Pixel 16-bit tương tác & dịch chuyển.
- `local/rpg_online/voice_manifest.js` + `voice/clips/*.mp3` — Danh mục & toàn bộ file giọng đọc Viterbox.
- `local/rpg_online/version.json` — Mã build tự động giúp Web & `.exe` cập nhật không cần `Ctrl+F5`.
- `local/rpg_online/config.js` — URL & Publishable Key công khai của Supabase game *(không bao giờ chứa secret key)*.
- `local/rpg_online/update_voices_and_deploy.ps1` — Script 1-click render giọng câu mới + build + deploy.
- `local/TechZoneQuest.exe` — App Windows Portable 8 KB mở cửa sổ game độc lập.
- `local/game_van_dap_hrm.html` — Bản Offline 1 file HTML duy nhất cho tuyến Thông.

---

## 📜 Tóm Tắt Lịch Sử Phiên Bản

- **`0.1.0` – `0.1.7`:** Nền tảng 16-bit Pixel RPG, 6 Zone + Nhà riêng + Phòng Thi Thử AI Groq, Preview Code thật, 6 bản BGM chiptune, giao diện Canvas-First + thanh Icon Pixel, Hall of Fame, Tương tác người chơi (Quăng bánh mì 30s, PvP 1v1, Tặng quà, Đi theo) và Menu Vòng Tròn Pizza (`G`/`V`) + 8 Tư thế.
- **`0.1.8` – `0.2.1`:** Đổi tên **TechZone Quest**, favicon pixel, Changelog lưu DB, đóng gói **`TechZoneQuest.exe`** + PWA, **Bản Đồ Thế Giới Pixel tương tác**, và **Tự động cập nhật 3 lớp** không cần `Ctrl+F5`.
- **`0.2.2` – `0.2.3`:** Nâng cấp cỏ nền & bụi cỏ rậm 16-bit, khung Chat Pixel cổ điển, **bơi qua mặt nước** có bọt sóng/SFX, và **tự giảm opacity nhà khi đi ra sau nhà**.
- **`0.2.4` – `0.2.6`:** Khai trương **Cửa Hàng Pet Shop Zone 2** (5 bé Pet 500 Xu + **Chim đậu lên vai**), đi vào hẳn **nội thất Pet Shop (`Zone 98`)**, đổi thành **Quầy Trà Sữa ngoài trời**, thêm **🎒 Túi Đồ (`B`)** bật/tắt Pet, và **đom đóm ban đêm theo tọa độ bản đồ**.
- **`0.2.7` – `0.2.9`:** Khung Chat tự làm mờ `34%` & **Bảng Người Chơi Online** gọn gàng, tích hợp **giọng đọc AI clone bằng Viterbox** + nút bật/tắt trong Cài Đặt + BGM Ducking, chặn Chrome Autofill trên Chat, **cảnh 2 người ngồi bàn máy tính đối diện khi PvP 1v1** và **animation `IN BATTLE`** khi đấu Boss/Bụi cỏ!
