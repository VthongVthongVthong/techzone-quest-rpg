# 🚀 Hướng Dẫn Đưa TechZone Quest Lên Online Multiplayer (Chi Phí 0 Đồng!)

Thư mục `local/rpg_online/` đã đóng gói đầy đủ **4 Tuyến Nhân Vật (Thông – Hải – Bảo – Kiên)** bám sát 100% code LIVE & Git commits tới `01/12/2026`, gồm:
- `index.html`: Game 16-bit Pixel RPG + Lobby chọn nhân vật/khóa học + Multiplayer Realtime + Chat bong bóng + Bảng Xếp Hạng Live + Chế độ Offline dự phòng.
- `courses_data.js`: 4 Khóa học hoàn chỉnh (24 Vùng, 72 Quái bụi cỏ, **182 thử thách** Quiz/Cloze/Gõ code, 46 tài liệu Code LIVE & Sơ đồ DB ERD).
- `config.js`: Nơi dán khóa kết nối Supabase Free (0đ).
- `sql/01_schema_rpg_platform.sql`: Schema PostgreSQL chuẩn 3NF mở rộng vô hạn môn học/nhân vật + RLS bảo mật đáp án + RPC Cloud Save & Bảng Xếp Hạng.
- `sql/02_seed_4_members.sql`: Script nạp sẵn toàn bộ dữ liệu 4 thành viên lên Supabase trong 1 click.

---

## Bước 1 — Tạo Database Supabase Miễn Phí (0đ — Mất 2 phút)

> ⚠️ **QUAN TRỌNG:** Tạo **1 project Supabase Free RIÊNG** cho game (tuyệt đối KHÔNG chạy SQL vào database đồ án HRM thật!).

1. Vào [https://supabase.com](https://supabase.com) → Đăng nhập GitHub → Bấm **New Project** (đặt tên ví dụ: `techzone-quest-rpg`, chọn Free Plan).
2. Khi project khởi tạo xong, vào mục **SQL Editor** (cột trái):
   - Copy toàn bộ nội dung file `sql/01_schema_rpg_platform.sql` → Dán vào → Bấm **Run**.
   - Tạo tab SQL mới → Copy toàn bộ nội dung file `sql/02_seed_4_members.sql` → Dán vào → Bấm **Run** (nạp đủ 4 khóa học, 24 vùng, 182 câu hỏi & 46 tệp code!).
3. Vào **Project Settings → API** (hoặc **Data API / API Keys**):
   - Copy **Project URL** (`https://xxxx.supabase.co`).
   - Copy **anon / public key** (`eyJ...` — key này an toàn cho phía trình duyệt vì RLS đã bảo vệ đáp án).
4. Mở file `config.js` trong `local/rpg_online/` và dán vào:
   ```js
   window.RPG_ONLINE_CONFIG = {
     SUPABASE_URL: 'https://xxxx.supabase.co',
     SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
     DEFAULT_ROOM: 'SGU-TEAM15'
   };
   ```

---

## Bước 2 — Đưa Lên Web Online 0 Đồng Bằng GitHub Pages (Mất 2 phút)

1. Tạo **1 repo GitHub mới (Public)** tên ví dụ `techzone-quest-rpg`.
2. Đẩy toàn bộ các file bên trong `local/rpg_online/` (`index.html`, `courses_data.js`, `config.js`, thư mục `sql/`) lên nhánh `main` của repo mới đó.
3. Vào **Settings → Pages** trên repo GitHub:
   - Ở mục **Source**, chọn **Deploy from a branch** → nhánh `main` → thư mục `/ (root)` → Bấm **Save**.
4. Chờ ~30–60 giây, GitHub sẽ cấp cho bạn link HTTPS miễn phí:
   `https://<tên-github-của-bạn>.github.io/techzone-quest-rpg/`

*(Mẹo nhanh không cần Git: Kéo thả thẳng thư mục `local/rpg_online/` lên **Cloudflare Pages** hoặc **Netlify Drop** cũng nhận link HTTPS 0đ trong 10 giây!)*

---

## Bước 3 — Gửi Link Cho 3 Bạn Vào Chơi Chung!

1. Gửi link vừa tạo vào group nhóm (**Thông, Hải, Bảo, Kiên**).
2. Mỗi bạn mở link → Màn hình **👥 Chọn Nhân Vật & Khóa Học** hiện ra:
   - Chọn nhân vật của mình (áo/mũ pixel riêng) + giữ nguyên **Mã Phòng `SGU-TEAM15`**.
   - Bấm **🌐 Vào Phòng Online Multiplayer!**
3. **Tính năng chơi chung hoạt động ngay lập tức:**
   - Thấy nhân vật bạn bè chạy mượt thời gian thực trên cùng bản đồ + trên Mini-Map!
   - Nhắn tin ở thanh **💬 Chat Nhóm** sẽ hiện bong bóng thoại trắng bay trên đầu nhân vật!
   - Thấy trạng thái bạn bè (`🌿 Đang bụi cỏ`, `⚔️ Đang đấu Boss`, `📚 Đang soi code`) và thông báo toàn phòng mỗi khi có người hạ Boss!
   - Bấm **🏆 Xếp Hạng** để đua Huy Hiệu, XP & % Chính xác!
   - Muốn ôn cover phần của đồng đội cho **Gói 70%–100%**, chỉ cần bấm **👥 Đội Nhóm & Khóa Học** rồi chọn sang tuyến của bạn kia (tiến độ mỗi khóa lưu riêng biệt không đè nhau!).

---

## Mở Rộng Thêm Môn Học / Khóa Học Mới Trong Tương Lai

Sau môn Đồ án HRM, bạn có thể tạo thêm vô hạn môn mới (Mạng Máy Tính, Hệ Điều Hành, An Toàn Thông Tin…) bằng cách thêm dòng vào bảng `courses`, `zones`, `questions`, `question_options` trên Supabase (tái sử dụng ngay 6 `map_templates` có sẵn mà không cần vẽ lại bản đồ!).
