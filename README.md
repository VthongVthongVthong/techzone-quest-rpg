# 🎮 TechZone Quest — 16-Bit Pixel RPG Ôn Tập Vấn Đáp SGU TechZone HRM

> **Chơi Online ngay:** https://vthongvthongvthong.github.io/techzone-quest-rpg/  
> **App Windows Portable (8 KB, tự cập nhật):** Tải `TechZoneQuest.exe` ngay trong mục `⚙️ Cài Đặt` của game!  
> **Phiên bản hiện tại:** `v0.3.1`

**TechZone Quest** là tựa game **16-bit Pixel RPG** (lấy cảm hứng từ Pokémon Black 2 / White 2 & Stardew Valley) được xây dựng riêng cho nhóm **4 thành viên đồ án SGU TechZone HRM** ôn luyện thực chiến trước buổi **Bảo vệ Tuần 15** (ngồi hàng ngang 1 laptop/người, DB Local, chuẩn 3NF, Main–Subform, tìm kiếm AND/OR, thống kê Quý/Tháng/Năm & gõ code tay).

---

## 👥 4 Tuyến Học Tương Ứng 4 Thành Viên

Mọi thành viên có thể tự do đổi tuyến trong mục `📘 Khóa Học & Phòng` để ôn cover **Gói 100%**:

1. **Huỳnh Viễn Thông (`thong_hrm`)** — Kiến trúc 3 lớp, DB 60 bảng chuẩn 3NF, Auth/JWT/RBAC, CRUD Users & Access, TCOW & Ma trận phân quyền.
2. **Lê Phan Nguyên Hải (`hai_hrm`)** — Quản lý Hồ sơ Nhân sự, Tìm kiếm nâng cao AND/OR, Phòng ban, Chi nhánh & Chức vụ.
3. **Võ Hoàng Bảo (`bao_hrm`)** — Chấm công, Nghỉ phép, Ca làm việc, Bảng lương & Payslip Hover Item.
4. **Đoàn Trung Kiên (`kien_hrm`)** — Thống kê báo cáo (Quý/Tháng/Năm), KPI doanh số, Tuyển dụng & Đánh giá.

---

## ✨ Toàn Bộ Tính Năng (`v0.1.0` → `v0.3.1`)

### 🗺️ 1. Thế Giới Pixel 16-Bit & Bản Đồ Tương Tác
- **9 Bản đồ liên kết:** Nhà Riêng (`Zone 0`), Phòng Thi Thử (`Zone 99`), Nội thất Pet Shop (`Zone 98`) và **6 Zone ngoài trời** (`36×22` ô) với địa hình và hiệu ứng thời tiết riêng.
- **Avatar pixel nhỏ trên cả Mini-Map & Bản Đồ Thế Giới Rộng:** Nhìn thấy ngay vị trí của bạn (viền vàng) và từng đồng đội Online (viền xanh ngọc) trên bản đồ + nút **`🌀 Bay tới đồng đội`** bấm 1 phát dịch chuyển thẳng tới chỗ bạn bè!
- **Bản Đồ Lục Địa Pixel (`🗺️` / click Mini-Map):** Khu vực chưa mở có ổ khóa 🔒 kèm gợi ý Boss; khu vực đã mở click để dịch chuyển tức thì!
- **Bơi qua mặt nước (`~` & lá sen `O`):** Thân dưới chìm dưới mặt nước, vòng sóng đồng tâm, bọt trắng ngang ngực, vệt rẽ nước, quạt tay & `SFX.splash()` (đồng bộ Realtime!).
- **Tự động làm mờ nhà khi đi ra sau nhà:** Đi vòng sau mái nhà (`Nhà Thông`, `FastAPI Lab`, `Pet Shop`, `Phòng Thi Thử`), ngôi nhà tự giảm opacity mượt về ~38% để luôn thấy rõ nhân vật.
- **Chu kỳ Ngày / Đêm thời gian thực** với đèn đường, cửa sổ phát sáng và **đom đóm rải rác theo tọa độ bản đồ (world-space)** không dính camera.
- **Di chuyển mượt (`dt` ms):** `WASD` / mũi tên, giữ `Shift` chạy nhanh và **Click-to-Walk tự tìm đường BFS**.

### 📚 2. Hệ Thống Ôn Tập Thực Chiến (4 Dạng Câu Hỏi + Phòng Thi Thử AI)
- **3 ❤️ HP mỗi trận**, đáp án A/B/C/D xáo trộn ngẫu nhiên, trả lời sai có **Gia Sư 1 Kèm 1** chỉnh lỗi tận gốc rồi làm lại.
- **4 dạng thử thách:**
  1. **Trắc nghiệm (`quiz`)**
  2. **Điền khuyết code (`cloze`)**
  3. **Gõ code/SQL tay ≥ 80% (`typing`)** — có chế độ **Hardcore** gõ trắng `+40 Xu`.
  4. **🎯 Tô Đen Code Thật (`locate`)** — mở nguyên **6 file `.py` FULL thật** từ đồ án (`reports.py` 2.237 dòng, `deps.py`, `auth.py`, `users.py`, `employees.py`, `attendances.py`), kéo chuột bôi đen hoặc click chọn dòng đúng đoạn hàm đề hỏi! Có thêm phòng **`🎯 Luyện Tô Đen Code Thật`** (16 bài) ngay trong `⚙️ Cài Đặt`.
- **👁️ Preview Code trực tiếp trong câu hỏi:** Xem trích đoạn code/SQL thật, tự che từ khóa (`████`) khi chưa trả lời câu `cloze`/`typing`.
- **🏫 Phòng Thi Thử Vấn Đáp (`Zone 99`):** Mô phỏng quy trình chấm `vandap.html` với **Gói Deal (50/70/100%)**, **Gói Challenge**, **Viết Code Tay**, hỗ trợ **🎙️ Nói Mic tiếng Việt** và chấm điểm bằng **AI Groq**.

### 🌐 3. Multiplayer Realtime, Tương Tác & Xã Hội (Supabase Free)
- **Cloud Save & Đăng nhập 4 tài khoản** + cơ chế 1 phiên đăng nhập + **Bảng Xếp Hạng Hall of Fame**.
- **Tương tác đồng đội (Click đồng đội hoặc qua Bảng Người Chơi Online):**
  - **🥖 Quăng Bánh Mì Dính Mặt 30s** với bánh mì bay parabol + đếm ngược 30 giây!
  - **⚔️ Solo PvP 1v1 (5 câu):** Hai người đấu nhau trên cùng Zone sẽ hiện **ngồi đối diện nhau qua bàn máy tính 16-bit**, 2 laptop phát sáng, tia điện `⚡ VS` và bảng **`⚔️ PVP 1V1 • IN BATTLE`**!
  - **🔥 Animation `IN BATTLE`:** Người chơi đang đấu Boss / Bụi cỏ có vòng hào quang năng lượng, tia lửa pixel và bảng **`⚔️ IN BATTLE`** / **`🌿 IN BATTLE`** trên đầu.
  - **💝 Tặng Xu / Vật phẩm**, **🪪 Soi hồ sơ**, **👣 Tự động đi theo**.
- **Menu Vòng Tròn Pizza Pixel:** Nhấn/giữ **`G`** (6 Biểu cảm) và **`V`** (**8 Tư thế nhân vật** đồng bộ Realtime).
- **Khung Chat 16-Bit Tự Làm Mờ (`34%`):** Tự sáng rõ khi hover / gõ / có tin mới; dùng `contenteditable` chặn hoàn toàn Chrome/Facebook autofill; **Bảng Người Chơi Online** dạng cuộn có tìm kiếm & lọc *Cùng Zone*.

### 🐾 4. Nội Thất Pet Shop (Zone 2 → 98), Quầy Trà Sữa & 🎒 Túi Đồ
- **🐾 Pet Shop SGU (đi qua cửa vào nội thất `Zone 98`):** 5 bé Pet 16-bit đồng giá **500 Xu/bé** (`Mèo Trắng`, `Mèo Đen`, `Chó Trắng`, `Chó Đen` chạy theo + biết bơi qua hồ; **`Chim Vàng Anh`** bay theo & **tự đậu lên vai hót `♪` khi bạn đứng yên!**).
- **🧋 Quầy Trà Sữa Ngoài Trời** (`Zone 1` & `Zone 4`): Mua `🧃 Trà Sữa`, `🔎 Kính Lúp`, `🛡️ Khiên`.
- **🎒 Túi Đồ (`Phím B`):** Bật/tắt & đổi thú cưng mọi lúc mọi nơi + xem vật phẩm đang giữ.

### 🎵 5. Âm Thanh 16-Bit & Tự Động Cập Nhật
- **6 bản nhạc nền Chiptune 16-bit** thích ứng ngữ cảnh (`home`, `town`, `night`, `classroom`, `wild`, `boss`) + SFX Web Audio.
- **Tự động cập nhật 3 lớp** (`version.json` + `?v=<BUILD_ID>`) giúp Web & `TechZoneQuest.exe` luôn mới nhất không cần `Ctrl+F5`, kèm **Changelog** lưu đã đọc vào DB.

---

## ⌨️ Phím Tắt Nhanh

| Phím | Chức năng |
| :--- | :--- |
| `W A S D` / `↑ ↓ ← →` | Di chuyển / Bơi qua hồ nước |
| Giữ `Shift` / Click Map | Chạy nhanh / Tự tìm đường BFS |
| `Space` / `Enter` / `E` | Nói chuyện NPC / Tương tác |
| `G` | Vòng tròn **Biểu Cảm** (Nhấn hoặc Giữ → kéo chuột → Thả) |
| `V` | Vòng tròn **8 Tư Thế Nhân Vật** (Nhấn hoặc Giữ → Thả) |
| `B` | Mở / Đóng **🎒 Túi Đồ** (Bật/Tắt & đổi Pet + xem vật phẩm) |
| `F` | Toàn màn hình |
| `1` – `6` | Bắn nhanh biểu cảm 1–6 |

---

## 📂 Cấu Trúc Thư Mục (`local/` — không chạm code dự án chính `SGU_HRM-Project`)

- `local/rpg_online/index.html` — Bản Online Multiplayer hoàn chỉnh.
- `local/rpg_online/courses_data.js` — Dữ liệu 9 Zone, câu hỏi, NPC, Boss & tài liệu 4 thành viên.
- `local/rpg_online/locate_files.js` — 6 file `.py` FULL thật từ đồ án & 16 bài Tô Đen Code.
- `local/rpg_online/exam_bank.js` — Ngân hàng đề Phòng Thi Thử.
- `local/rpg_online/code_previews.js` — Trích đoạn code/SQL thật cho nút `👁️ Preview Code`.
- `local/rpg_online/world_map_ui.js` — Bản Đồ Lục Địa Pixel tương tác, hiện avatar & dịch chuyển tới đồng đội.
- `local/rpg_online/changelog_data.js` & `version.json` — Quản lý phiên bản & tự cập nhật.
- `local/TechZoneQuest.exe` — App Windows Portable 8 KB.
- `local/game_van_dap_hrm.html` — Bản Offline 1 file HTML duy nhất.
