-- ============================================================================
-- TECHZONE QUEST ONLINE — SEED DATA FOR ALL 4 SGU TECHZONE HRM MEMBERS
-- Verified 100% against LIVE codebase & Git commits up to 2026-12-01!
-- Run AFTER 01_schema_rpg_platform.sql in Supabase SQL Editor.
-- ============================================================================
BEGIN;

INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_1', 'village', 36, 22, '{"map":["####################################","#....F.........F..........F........#","#..................................#","#..................................#","#..................................#","#..................................#","#..L...=..T......==........=....L..#","#......=====================.......#","#..F...=........===........=..\"\"\"\"\"#","#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=..\"\"\"\"\"#","#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......#","#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......#","#..----=--------===--------=.......#","#..F...=====================.......G","#......=........===........=.......#","#..~~~~=..F.....===..\"\"\"\"..=..L..F.#","#..~O~~=........===..\"\"\"\"..=.......#","#..~~~O=..L.....===..\"\"\"\"..=..\"\"\"\"\"#","#..~~~~=..\"\"\"\"..===........=..\"\"\"\"\"#","#..F...=..\"\"\"\"..=========..=..\"\"\"\"\"#","#......=....F..............=....F..#","####################################"],"structures":[{"kind":"house_home","x":5,"y":2,"w":5,"h":4,"doorX":7,"doorY":5},{"kind":"lab_sgu","x":14,"y":2,"w":6,"h":4},{"kind":"shop_boba","x":24,"y":2,"w":4,"h":4},{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":7,"y":7},"portal":{"x":35,"y":13}}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;
INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_2', 'cave', 36, 22, '{"map":["####################################","#~~~....F....\"\"\"\"\"\"....L....F....~~#","#~~O.........\"\"\"\"\"\"..............~~#","#~~~...L..=============..F.......~~#","#.........=...........=.....\"\"\"\"...#","#...T.....=....F......=.....\"\"\"\"...#","#..=======.....===....=.....\"\"\"\"...#","#..=...........===....======.......#","#..=..\"\"\"\".....===.........=.......#","#..=..\"\"\"\"..=========..L...=.......#","#..=..\"\"\"\"..=.......=......=.......#","#===========........========.......#","#...........=..FF...=..............#","#..L..~~~~..=.......===============G","#.....~O~~..=========..............#","#.....~~~~.....===.....\"\"\"\"\"\"......#","#..\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L...#","#..\"\"\"\"\"\"..F...===.....\"\"\"\"\"\"......#","#..\"\"\"\"\"\"......===.................#","#......L..=============....F.......#","#~~~...........................~~~~#","####################################"],"structures":[{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":2,"y":11},"portal":{"x":35,"y":13}}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;
INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_3', 'cyber', 36, 22, '{"map":["####################################","#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"....#","#.........\"\"\"\"\"\".........\"\"\"\"\"\"....#","#...===================....F.......#","#...=.................=............#","#...=..T...~~~~~......=..L.........#","#...=......~O~~~......=======......#","#...=......~~~~~............=......#","#...=............\"\"\"\".......=......#","#...=========....\"\"\"\".......=......#","#...........=....\"\"\"\".......=......#","#===========.........========......#","#...........=..L.....=.............#","#..~~~~.....=........==============G","#..~O~~.....==========.............#","#..~~~~.....=........=....\"\"\"\"\"\"...#","#...........=..\"\"\"\"..=....\"\"\"\"\"\"...#","#...\"\"\"\"\"\"..=..\"\"\"\"..=....\"\"\"\"\"\"...#","#...\"\"\"\"\"\"..=........=......L......#","#...\"\"\"\"\"\"..==========.............#","#......L...............F...........#","####################################"],"structures":[{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":2,"y":11},"portal":{"x":35,"y":13}}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;
INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_4', 'autumn', 36, 22, '{"map":["####################################","#....F........\"\"\"\"\"\"......F........#","#.............\"\"\"\"\"\"...............#","#..L..........\"\"\"\"\"\"...............#","#....================..............#","#....=..T...........=..............#","#....=..............========....L..#","#....=..\"\"\"\"\"\"......=......=.......#","#....=..\"\"\"\"\"\"..L...=......=.......#","#....=..\"\"\"\"\"\"......=......=.......#","#....================......=.......#","#===========.........=======.......#","#..........=..F....................#","#..~~~~....=..=====================G","#..~O~~....=....===................#","#..~~~~....=....===....\"\"\"\"\"\"..L...#","#..F.......=....===....\"\"\"\"\"\"......#","#...\"\"\"\"\"\".=....===....\"\"\"\"\"\"......#","#...\"\"\"\"\"\".=..L.===................#","#...\"\"\"\"\"\".=....===========..F.....#","#..........=.......................#","####################################"],"structures":[{"kind":"shop_boba","x":24,"y":2,"w":4,"h":4},{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":2,"y":11},"portal":{"x":35,"y":13}}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;
INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_5', 'snow', 36, 22, '{"map":["####################################","#~~~~...L....\"\"\"\"\"\"....L....F..~~~~#","#~~~O........\"\"\"\"\"\"............~~~~#","#~~~~...================...........#","#.......=..............=....\"\"\"\"...#","#...T...=......F.......=....\"\"\"\"...#","#..======.....===......=....\"\"\"\"...#","#..=..........===......=====.......#","#..=..\"\"\"\"....===..........=.......#","#..=..\"\"\"\".=========...L...=.......#","#..=..\"\"\"\".=.......=.......=.......#","#===========.......=========.......#","#..........=..FF...=...............#","#..L..~~~~.=.......================G","#.....~O~~.=========...............#","#.....~~~~....===.....\"\"\"\"\"\"..L....#","#..\"\"\"\"\"\".....===.....\"\"\"\"\"\".......#","#..\"\"\"\"\"\"..F..===.....\"\"\"\"\"\".......#","#..\"\"\"\"\"\".....===..................#","#......L..=============.....F......#","#~~~~..........................~~~~#","####################################"],"structures":[{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":2,"y":11},"portal":{"x":35,"y":13}}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;
INSERT INTO map_templates (slug, biome, cols, rows, layout) VALUES ('tpl_zone_6', 'final', 36, 22, '{"map":["####################################","#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"....#","#..F......\"\"\"\"\"\".........\"\"\"\"\"\"..F.#","#....=================.............#","#....=...............=.....\"\"\"\"....#","#....=..T....F.......=.....\"\"\"\"....#","#....=...............=======.......#","#....=..\"\"\"\".........=.............#","#....=..\"\"\"\"..====...=.............#","#....=..\"\"\"\"..=..=..L=.............#","#=============...===========.......#","#=============...===========.......#","#............=..FF...=.............#","#..L..F......=.......==============#","#............=========.............#","#...\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L..#","#...\"\"\"\"\"\"......===.....\"\"\"\"\"\".....#","#...\"\"\"\"\"\"..F...===.....\"\"\"\"\"\".....#","#...............===................#","#.....L...===============.....F....#","#..................................#","####################################"],"structures":[{"kind":"gym_arch","x":28,"y":10,"w":5,"h":2,"walkable":true}],"spawn":{"x":2,"y":11},"portal":null}'::jsonb) ON CONFLICT (slug) DO UPDATE SET layout = EXCLUDED.layout;

-- ==================== COURSE: Huỳnh Viễn Thông (thong_hrm) ====================
INSERT INTO courses (slug, title, member_name, mssv, subject_tag, description, visibility, invite_code) VALUES ('thong_hrm', 'Tuyến Thông — Kiến Trúc 3 Lớp, DB 3NF, RBAC, CRUD 5đ & Báo Cáo TCOW', 'Huỳnh Viễn Thông', '3123411287', 'SGU-HRM', '6 Vòng thực chiến bám sát 17 commits của Thông: Pool 3 kết nối & 3 lớp, DB 60 bảng 3NF, staff_scope & Bcrypt/429, CRUD 5 điểm & Smart Delete, LEFT JOIN LATERAL & TCOW 23.5% + Ma trận 4 Quý, Chung kết Tuần 15.', 'PUBLIC', 'THONG_HRM') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_1';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 1, 'ZONE 1', 'Làng Khởi Đầu SGU', '🏅 Kiến Trúc', 'village', v_tid, 5, 'CHƯƠNG 1 • BÓNG MA TÀI LIỆU LỆCH CODE', 'Báo cáo README viết từ đầu kỳ đang lệch 8 điểm quan trọng so với code LIVE (ví dụ pool_size=5 hay ADMIN bypass). Nếu lên bàn chấm mà nói theo README cũ, cô kiểm tra code thật sẽ nghi ngờ bạn không tự code!', 'Rà soát đủ 5/5 dấu vết bug trong bụi cỏ Làng SGU để phản xạ đúng kiến trúc 3 lớp, cấu hình .env, pool kết nối và cơ chế gọi API.', 'Tiêu diệt Bóng Ma README Cũ để xóa bỏ hoàn toàn ký ức sai lệch trước khi bước vào vòng kiểm tra CSDL 3NF!', 'Bóng Ma README Cũ', 'ghost', 'Hù! Ngươi cứ học thuộc pool_size=5 với ADMIN bypass đi, lên bàn cô hỏi là dính bẫy ngay!', 80, 100)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_1_1', 'Giáo Sư FastAPI', false, 10, 7, '{"hair":"#e2e8f0","hairHi":"#ffffff","coat":"#ffffff","coatSh":"#cbd5e1","coatHi":"#ffffff","pants":"#334155","accent":"#2563eb","glasses":true,"mustache":true}'::jsonb, 'Chào Hiệp Sĩ Thông! Nhớ kỹ Kiến trúc 3 lớp và 8 điểm README cũ đã lỗi thời nhé! Phải đi bụi cỏ xử lý đủ 5 trận thực chiến mới đủ bản lĩnh đấu Bóng Ma README Cũ!', 'Kiến trúc 3 lớp & Cảnh báo lệch README cũ', '
          <strong>1. Kiến trúc 3 lớp (Yêu cầu #3 của cô):</strong><br>
          • <strong>Presentation:</strong> React + TypeScript (<code>ReportsPage</code>, <code>UserAccessPage</code>, <code>AccountPage</code>).<br>
          • <strong>Business / API:</strong> FastAPI + RBAC (<code>deps.py</code>, <code>users.py</code>, <code>reports.py</code>).<br>
          • <strong>Data Access:</strong> SQLAlchemy Async (<code>database.py</code>) → Supabase PostgreSQL (<strong>60 bảng</strong>, 7 Views, 2 Stored Procedures).<br>
          <strong>2. Tránh bẫy README cũ:</strong> ADMIN không còn bypass; DB pool là <code>pool_size=3, max_overflow=0</code>; Reports dùng SQL <code>LEFT JOIN LATERAL</code>!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_1_2', 'Kỹ Sư Pooler', false, 14, 16, '{"hair":"#451a03","hairHi":"#92400e","cap":"#facc15","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#38bdf8","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Ta trông coi cầu nối Supabase trong database.py! Nắm chắc vòng đời get_db() và release_connection(db) trước khi vào đấu trường nhé!', 'Connection Pool & get_db() trong database.py', '
          • <code>pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300</code>: giữ pool nhỏ phù hợp giới hạn Supabase Session Pooler.<br>
          • <code>release_connection(db)</code>: trả kết nối về pool trước khi gọi API ngoài.<br>
          • <strong>get_db():</strong> <code>yield session</code> → lỗi gọi <code>await session.rollback()</code> → <code>finally: await session.close()</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_1_shop', 'Chị Chủ Trà Sữa', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#ffffff","apron":true}'::jsonb, 'Ghé Tiệm Trà Sữa Mart mua 🧃 hồi máu, 🔎 Kính Lúp hay 🛡️ Khiên Chống Trừ Điểm trước khi vào bụi cỏ và đánh Boss nha!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Slime Lỗi 500', 'bug_slime', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Dơi Timeout Pool', 'pool_bat', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cóc CORS 404', 'cors_toad', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'main.py', 'main.py', 'backend/app/main.py (L21–L202)', 'APP ENTRY', '<strong>Điểm khởi động Backend FastAPI:</strong> (1) <code>lifespan</code> kiểm tra kết nối Supabase khi bật server &amp; đóng pool an toàn khi tắt; (2) <code>CORSMiddleware</code> cho phép Frontend truy cập; (3) <code>ClientIPMiddleware</code> gán IP thật (hỗ trợ Cloudflare <code>True-Client-IP</code>) vào <code>client_ip_var</code> cho Audit Log; (4) Global <code>SQLAlchemyError</code> handler đổi lỗi trùng khóa thành <code>409</code>, lỗi FK thành <code>422</code> và che dấu câu SQL thô chống lộ schema.', '# backend/app/main.py (L86–L179)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_origin_regex=settings.CORS_ORIGIN_REGEX,
    allow_credentials=True, allow_methods=["*"], allow_headers=["*"],
)

class ClientIPMiddleware:
    """Gán IP thật của client vào ContextVar client_ip_var cho Audit Log."""
    async def __call__(self, scope, receive, send):
        if scope["type"] == "http":
            if settings.TRUST_TRUE_CLIENT_IP:
                raw = dict(scope["headers"]).get(b"true-client-ip", b"").decode("latin-1").strip()
                scope["client"] = (str(ipaddress.ip_address(raw)), 0)
            client_ip_var.set(scope["client"][0] if scope.get("client") else None)
        await self.app(scope, receive, send)

@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    error_str = str(getattr(exc, ''orig'', exc)).lower()
    if "duplicate key" in error_str or "unique constraint" in error_str:
        return JSONResponse(status_code=409, content={"detail": "Dữ liệu bị trùng lặp."})
    if "foreign key" in error_str:
        return JSONResponse(status_code=422, content={"detail": "Dữ liệu liên kết không hợp lệ."})
    return JSONResponse(status_code=500, content={"detail": "Sự cố xử lý dữ liệu máy chủ."})', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'config.py', 'config.py', 'backend/app/core/config.py (L28–L157)', 'CONFIG .ENV', '<strong>Quản lý biến môi trường an toàn bằng Pydantic Settings:</strong> Đọc từ file ẩn <code>backend/.env</code> (không hardcode mật khẩu DB hay JWT key vào Git!). Bắt buộc phải có <code>DATABASE_URL</code>, <code>SYNC_DATABASE_URL</code>, <code>JWT_SECRET_KEY</code> — nếu thiếu sẽ fail-fast báo lỗi rõ ngay lúc khởi động. <code>ENABLE_DEMO_ACCOUNTS = False</code> mặc định để tắt API lộ tài khoản demo.', '# backend/app/core/config.py (L91–L143)
class Settings(BaseSettings):
    PROJECT_NAME: str = "TechZone HRM API"
    API_V1_STR: str = "/api/v1"

    DATABASE_URL: str              # Bắt buộc trong .env (postgresql+asyncpg://...)
    SYNC_DATABASE_URL: str         # Bắt buộc trong .env
    JWT_SECRET_KEY: str            # Khóa bí mật ký JWT HS256
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 480  # 8 giờ làm việc
    ENABLE_DEMO_ACCOUNTS: bool = False      # Tắt /auth/test-accounts trên production
    TRUST_TRUE_CLIENT_IP: bool = False      # Bật khi chạy sau Cloudflare/Render

    @field_validator("DATABASE_URL", "SYNC_DATABASE_URL", "JWT_SECRET_KEY", mode="before")
    @classmethod
    def require_security_configuration(cls, value):
        if not isinstance(value, str) or not value.strip():
            raise ValueError("Required backend setting must not be empty")
        return value.strip()', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'database.py', 'database.py', 'backend/app/core/database.py (L12–L65)', 'BACKEND CORE', '<strong>Ý nghĩa khi vấn đáp:</strong> Quản lý Async Connection Pool kết nối Supabase Session Pooler (cổng 5432). Giữ <code>pool_size=3, max_overflow=0</code> tránh tràn giới hạn client của Supabase, <code>pool_pre_ping=True</code> chống kết nối chết, <code>release_connection(db)</code> trả kết nối trước khi gọi API ngoài, và <code>get_db()</code> tự động <code>rollback()</code> khi lỗi + <code>close()</code> trong <code>finally</code>.', '# backend/app/core/database.py (L12–L65)
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=False, future=True,
    pool_size=3,          # Supabase Session Pooler giới hạn client dùng chung
    max_overflow=0,       # Không cho mở tràn kết nối khi tải tăng đột biến
    pool_timeout=15,
    pool_recycle=300,     # Tái tạo kết nối sau 5 phút
    pool_pre_ping=True    # Kiểm tra kết nối còn sống trước khi cấp phát
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine, class_=AsyncSession,
    expire_on_commit=False, autocommit=False, autoflush=False
)

async def release_connection(db: AsyncSession) -> None:
    """Trả kết nối về pool sớm trước khi chờ API ngoài (AI/Cloudinary)."""
    try:
        await db.commit()
    except SQLAlchemyError:
        await db.rollback()

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'api.ts', 'services/api.ts', 'frontend-web/src/services/api.ts (L225–L240, L1054–L1090)', 'API CLIENT', '<strong>Cầu nối HTTP Client giữa React và FastAPI:</strong> Tự động gắn Header <code>Authorization: Bearer &lt;JWT&gt;</code> cho mọi request JSON và cả <code>getBlob()</code> khi xuất Excel (đã xóa bỏ truyền <code>?token=</code> trên URL từ commit <code>1ce044a</code>). Chứa đầy đủ <code>authApi</code>, <code>userApi</code> (CRUD 5 điểm), và <code>reportApi</code> (16 endpoints + 3 Ma trận Quý/Năm).', '// frontend-web/src/services/api.ts (L225–L240 & reportApi)
async getBlob(endpoint: string, params?: Record<string, any>): Promise<Blob> {
  const headers: Record<string, string> = {};
  const token = tokenService.get();
  if (token && token !== ''null'' && token !== ''undefined'') {
    headers[''Authorization''] = `Bearer ${token}`; // Gửi qua Header, KHÔNG dùng ?token=
  }
  const response = await fetch(this.buildUrl(endpoint, params), { method: ''GET'', headers });
  if (!response.ok) throw new Error(''Xuất file thất bại'');
  return response.blob();
}

export const reportApi = {
  exportOverviewExcel: (period?: string, storeId?: number) =>
    api.getBlob(''/reports/export/overview/excel'', { period, store_id: storeId }),
  getQuarterlyPayrollMatrix: (year: number, storeId?: number) =>
    api.get(''/reports/matrix/quarterly-payroll'', { year, store_id: storeId }),
  getPayrollMatrixByStore: (year: number) => api.get(''/reports/matrix/by-store'', { year }),
  getPayrollMatrixByEmployee: (year: number) => api.get(''/reports/matrix/by-employee'', { year }),
};', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'Sidebar_Topbar', 'Sidebar & Topbar.tsx', 'frontend-web/src/components/layout/Sidebar.tsx & Topbar.tsx (Commit 1ce044a)', 'LAYOUT & PREFETCH', '<strong>Tối ưu hiệu năng &amp; UX giao diện điều hướng:</strong> (1) Hiển thị Avatar đồng bộ tức thì từ <code>AuthContext</code>; (2) Kỹ thuật <strong>Hover / Focus Prefetch</strong> trong <code>Sidebar.tsx</code>: ngay khi người dùng rê chuột vào mục <code>/reports</code>, hệ thống gọi trước <code>prefetchReportsOverview()</code> tải sẵn dữ liệu giúp trang Báo cáo hiện gần như tức thì!', '// frontend-web/src/components/layout/Sidebar.tsx (Commit 1ce044a)
<div
  className={`nav-item ${isActive ? ''active'' : ''''}`}
  onClick={() => handleNavigate(item.path)}
  onMouseEnter={() => {
    if (item.path === ''/reports'') prefetchReportsOverview() // Tải trước dữ liệu khi di chuột!
  }}
  onFocus={() => {
    if (item.path === ''/reports'') prefetchReportsOverview()
  }}
>
  {item.label}
</div>', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'types_index.ts', 'types/index.ts', 'frontend-web/src/types/index.ts (L890–L1020 • Commits 8eab8a7 & 1ce044a)', 'TYPESCRIPT TYPES', '<strong>Định nghĩa hợp đồng kiểu dữ liệu (Type Safety) giữa Backend &amp; Frontend:</strong> Định nghĩa chặt chẽ các Interface cho <code>User</code>, <code>UserCreate</code>, <code>DemographicsReportData</code> (gồm cả <code>summary</code>), <code>HRStatusReportData</code> (<code>working_staff</code>, <code>on_leave_staff</code>, <code>new_hire_staff</code>) và <code>by_store</code> giúp TypeScript bắt lỗi sai tên trường ngay lúc build.', '// frontend-web/src/types/index.ts (L893–L1012)
export interface DemographicsReportData {
  total_employees?: number;
  summary?: {
    total_employees: number; avg_basic_salary: number;
    min_basic_salary: number; max_basic_salary: number;
    avg_seniority_years: number; top_education: string;
  };
  education: Array<{ education_level: string; total: number; percent?: number }>;
  salary_range: Array<{ salary_range: string; total: number; percent?: number }>;
  seniority: Array<{ seniority_group: string; total: number; percent?: number }>;
  details?: any[];
}', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_1', 'WILD', 'quiz', 1, 'Trong buổi chấm đồ án thực tế của cô, thể thức vấn đáp diễn ra thế nào?', NULL, NULL, 'Chính xác! Mỗi người 1 laptop ngồi hàng ngang, cài sẵn DB Local và mở sẵn các file code phần mình phụ trách!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mỗi thành viên mang 1 laptop ngồi thành 1 hàng ngang để cô hỏi và kiểm tra trực tiếp từng máy', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhóm cử duy nhất 1 đại diện mang máy lên trình chiếu slide và trả lời thay cho toàn bộ thành viên', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả nhóm nộp mã nguồn lên hệ thống trước rồi làm bài kiểm tra trắc nghiệm tập trung trên giấy', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhóm quay sẵn video demo chạy từ đầu đến cuối gửi trước, đến buổi chấm chỉ nghe nhận xét', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_2', 'WILD', 'quiz', 2, 'Trong database.py hiện tại (LIVE), vì sao cấu hình pool_size=3 và max_overflow=0?', NULL, NULL, 'Chuẩn kiến trúc Supabase Session Pooler! Kết hợp pool_pre_ping=True và pool_recycle=300 chống đứt kết nối ngầm.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Do SQLAlchemy Async chỉ cho phép tối đa 3 kết nối đồng thời trên phiên bản Python 3.11', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Do FastAPI tự động đóng toàn bộ pool sau mỗi request nên không cần mở rộng kết nối', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để giữ số kết nối gọn nhẹ, phù hợp giới hạn client của Supabase Session Pooler khi dùng chung', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để ép tất cả truy vấn SQL chạy tuần tự từng câu một nhằm giảm dung lượng bộ nhớ RAM của Web', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_3', 'WILD', 'quiz', 3, 'Trong kiến trúc 3 lớp của TechZone HRM, vai trò chính của hai tệp main.py và config.py nằm ở tầng nào?', NULL, NULL, 'Đúng rồi! main.py khởi tạo FastAPI app, CORS, router; config.py nạp biến môi trường từ .env qua pydantic-settings.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tầng Presentation — biên dịch giao diện React và quản lý trạng thái hiển thị trên trình duyệt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tầng Data Access — định nghĩa khóa ngoại, View và thực thi Stored Procedure trong PostgreSQL', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tầng Network Proxy — nén tập tin tĩnh và phân giải tên miền trước khi gói tin vào máy chủ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tầng Business / API Application — khởi tạo ứng dụng FastAPI, cấu hình CORS và nạp biến .env', true);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Điền 2 từ khóa cấu hình pool kết nối trong database.py!', 'engine = create_async_engine(
  settings.DATABASE_URL,
  pool_size=3,
  max_overflow=0,
  pool_pre_ping=True
)', NULL, 'Tuyệt vời! Bạn đã nắm chắc tham số pool LIVE trong <code>database.py</code>!', 'Khi điền sai cấu hình pool, nhớ ngay bộ tứ LIVE trong <code>database.py</code>: <code>pool_size=3</code>, <code>max_overflow=0</code>, <code>pool_pre_ping=True</code>, <code>pool_recycle=300</code>. Lên bàn cô hỏi phải đọc vanh vách con số 3 thay vì 5 ở README cũ!', '{"blanks":["pool_size","pool_pre_ping"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_5', 'WILD', 'quiz', 5, 'Hàm release_connection(db) trong database.py được thiết kế để giải quyết vấn đề hiệu năng nào?', NULL, NULL, 'Chuẩn kỹ thuật cao! Giữ kết nối rỗi trong lúc chờ I/O ngoài là nguyên nhân hàng đầu làm cạn pool 3 slot!', 'Bạn đang nhầm vai trò của <code>release_connection(db)</code>! Vì <code>pool_size=3, max_overflow=0</code> rất hẹp, nếu 1 request giữ kết nối DB trong khi chờ API ngoài (ví dụ Gemini AI) thì 3 request song song là nghẽn toàn hệ thống. Hãy mở <code>database.py</code> đọc lại hàm này!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đóng vĩnh viễn toàn bộ AsyncEngine của FastAPI mỗi khi một người dùng bấm nút đăng xuất', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trả sớm kết nối DB về pool trước khi endpoint chờ tác vụ chậm bên ngoài như gọi AI API hoặc xuất tệp', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chạy lệnh COMMIT mọi thay đổi chưa lưu để tránh mất dữ liệu khi mất kết nối mạng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tăng tạm thời giá trị max_overflow lên gấp đôi khi có nhiều người cùng xem báo cáo quỹ lương', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w1_6', 'WILD', 'quiz', 6, 'Trong frontend-web/src/services/api.ts, vì sao mọi request API đều gom qua một ApiClient tập trung thay vì gọi fetch rải rác?', NULL, NULL, 'Xuất sắc! Đây là bằng chứng sống động cho kiến trúc phân tầng sạch ở phía Presentation!', 'Khi cô hỏi về luồng gọi API ở Frontend, tuyệt đối không nói chung chung! Phải chỉ thẳng vào <code>api.ts</code>: tập trung <code>VITE_API_URL</code>, tự gắn header <code>Authorization: Bearer</code>, xử lý lỗi thống nhất và có <code>getBlob()</code> để tải Excel an toàn không lộ token trên URL!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động đính kèm Authorization: Bearer token, chuẩn hóa xử lý lỗi 401/403 và hỗ trợ tải file qua getBlob()', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trình duyệt Chrome cấm sử dụng hàm fetch() trực tiếp bên trong các component React viết bằng TypeScript', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để mã hóa toàn bộ nội dung JSON gửi lên Backend bằng thuật toán Bcrypt trước khi truyền qua mạng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để lưu tạm toàn bộ bảng employees và payrolls vào localStorage giúp web chạy không cần Backend', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_1', 'BOSS', 'quiz', 1, 'So với README cũ, cấu hình kết nối Supabase trong code LIVE của database.py hiện tại là gì?', NULL, NULL, 'Chính xác! Supabase Session Pooler giới hạn client dùng chung nên giữ pool_size=3, max_overflow=0!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'pool_size=5, max_overflow=5, tắt pool_pre_ping và giữ kết nối mở suốt vòng đời ứng dụng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300 kèm hàm release_connection(db)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'pool_size=10, max_overflow=20, dùng kết nối đồng bộ psycopg2 cho toàn bộ các endpoint báo cáo', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không dùng connection pool mà mở mới một phiên AsyncSession riêng rồi hủy sau mỗi câu SELECT', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_2', 'BOSS', 'quiz', 2, 'Trong mô hình 3 lớp của TechZone HRM, tệp deps.py và reports.py nằm ở tầng nào và tương tác với tầng nào?', NULL, NULL, 'Chuẩn 3-Layer: Presentation (React) → Business/API (FastAPI, deps.py, endpoints) → Data Access (database.py + PostgreSQL).', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nằm ở tầng Presentation, gọi trực tiếp câu lệnh SQL xuống Supabase mà không cần lớp API', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nằm ở tầng Data Access, chịu trách nhiệm tạo bảng và quản lý chỉ mục vật lý trên đĩa cứng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nằm ở tầng Business / API, kiểm tra JWT/RBAC và điều phối truy vấn qua lớp Data Access', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nằm ở tầng Storage, chỉ dùng để lưu trữ tập tin Excel xuất ra rồi gửi đường dẫn về Frontend', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_3', 'BOSS', 'cloze', 3, '⌨️ NIỆM CHÚ KẾT LIỄU: Điền từ khóa còn thiếu cho hàm get_db() trong database.py!', 'async def get_db():
  async with AsyncSessionLocal() as session:
    try:
      yield session
    except Exception:
      await session.rollback()
      raise
    finally:
      await session.close()', NULL, 'Hoàn hảo! Bóng Ma README Cũ đã tan biến, cổng sang Hang Động Database 3NF đã mở!', NULL, '{"blanks":["yield","rollback","finally","close"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_2';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 2, 'ZONE 2', 'Hang Động Database 3NF', '💎 Chuẩn 3NF', 'cave', v_tid, 5, 'CHƯƠNG 2 • ÁN TỬ "DB LỦNG = KHÔNG CHẤM"', 'Quy định sắt đá nhất của cô là: kiểm tra thiết kế CSDL đầu tiên, nếu "DB lủng" (thiếu khóa ngoại, vi phạm 3NF, dư thừa sai lệch) thì dừng chấm ngay lập tức!', 'Rà soát đủ 5/5 tinh thể dữ liệu trong Hang 3NF để nắm lòng cấu trúc 60 bảng, quan hệ 1-1, tách M-N, Generated Columns và 2 Stored Procedures.', 'Hạ gục Quái Vật DB Lủng bằng lý luận chuẩn hóa và câu SQL đếm nhân sự chi nhánh để bảo vệ vững chắc cánh cửa chấm đồ án!', 'Quái Vật DB Lủng', 'dbmonster', 'Grr! Ta muốn nhét role_name vào users và xóa sạch audit_logs khi xóa user! Ngươi dám cản ta không?', 95, 115)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_2_1', 'Thợ Mỏ 3NF', false, 12, 5, '{"hair":"#1e1b4b","hairHi":"#6366f1","cap":"#f59e0b","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","accent":"#fde047"}'::jsonb, 'Chào Hiệp Sĩ! Nắm chắc 3 bằng chứng DB 60 bảng của TechZone KHÔNG LỦNG nhé!', 'Chứng minh DB TechZone KHÔNG LỦNG (3NF)', '
          • <strong>1-1 Users–Employees:</strong> Đặt <code>employee_id UNIQUE</code> trên <code>users</code> (không đặt <code>user_id</code> trên <code>employees</code> tránh rác NULL).<br>
          • <strong>Tách M-N chuẩn 3NF:</strong> Không lưu <code>role_name</code> vào <code>users</code>; tách <code>roles</code>, <code>permissions</code>, <code>user_roles</code>, <code>role_permissions</code>.<br>
          • <strong>Audit bảo toàn vết:</strong> <code>audit_logs.user_id</code> dùng <code>ON DELETE SET NULL</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_2_2', 'Nhà Giả Kim Postgres', false, 16, 17, '{"hair":"#f8fafc","hairHi":"#ffffff","coat":"#db2777","coatSh":"#9d174d","coatHi":"#f472b6","pants":"#312e81","accent":"#38bdf8","glasses":true}'::jsonb, 'Muốn hạ Quái Vật DB Lủng, nhớ Generated Columns và mẫu SQL đếm nhân sự theo chi nhánh này!', 'Generated Columns & Mẫu SQL đếm nhân sự', '
          • <code>employees.full_name</code> &amp; <code>employee_sales.total_revenue</code> là <strong>Generated Columns</strong> → DB tự tính, không bao giờ dư thừa sai lệch!<br>
          • <strong>Mẫu SQL đánh Boss (≤ 7 dòng):</strong>
          <pre>SELECT s.store_name, COUNT(e.employee_id) AS total_staff
FROM stores s
LEFT JOIN employees e ON s.store_id = e.store_id
  AND e.employment_status IN (''ACTIVE'', ''PROBATION'')
GROUP BY s.store_id, s.store_name ORDER BY total_staff DESC;</pre>') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Tiểu Quỷ NULL-FK', 'null_imp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bọ Trùng Dòng', 'dup_beetle', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Golem Dư Thừa', 'shard_golem', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'db_erd', '🗄️ Sơ Đồ ERD & DB 60 Bảng', 'Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)', 'DATABASE', '<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.', '', 'erDiagram
    employees ||--o| users : "1-1 (UNIQUE employee_id, CASCADE)"
    users ||--o{ user_roles : "1-N (App giới hạn 1 role)"
    roles ||--o{ user_roles : "1-N"
    roles ||--o{ role_permissions : "M-N"
    permissions ||--o{ role_permissions : "M-N"
    users ||--o{ audit_logs : "1-N (ON DELETE SET NULL)"

    departments ||--o{ employees : "1-N"
    stores ||--o{ employees : "1-N (SET NULL)"
    positions ||--o{ employees : "1-N"
    education_levels ||--o{ employees : "1-N"
    employees ||--o{ contracts : "1-N (CASCADE)"
    employees ||--o{ resignation_requests : "1-N"

    employees ||--o{ payrolls : "1-N (UNIQUE emp+period)"
    payrolls ||--o{ payroll_details : "1-N (12 cấu phần)"
    payrolls ||--o| payroll_manual_adjustments : "1-1"
    employees ||--o{ employee_sales : "1-N (Generated total_revenue)"
    employee_sales ||--o| commissions : "1-1"
    employees ||--o{ attendances : "1-N"
    employees ||--o{ leave_requests : "1-N"
    leave_types ||--o{ leave_requests : "1-N"', true, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_1', 'WILD', 'quiz', 1, 'Kiểm kê trực tiếp trên PostgreSQL live của TechZone HRM hiện có quy mô cấu trúc thế nào?', NULL, NULL, 'Chuẩn số liệu kiểm kê trực tiếp trên PostgreSQL: 60 bảng, 7 Views, 2 Stored Procedures (sp_generate_monthly_payroll & sp_calculate_monthly_commission)!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm 42 bảng dữ liệu, 12 Views thống kê và 5 Stored Procedures tự động chạy cuối tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm 60 bảng chuẩn hóa, 7 Views phân tích và 2 Stored Procedures tính lương và hoa hồng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm 35 bảng nghiệp vụ chính, 4 Views báo cáo và hoàn toàn không sử dụng Stored Procedure', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm 75 bảng tổng hợp, 10 Views tạm và 3 Stored Procedures riêng cho từng cấp quản trị', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_2', 'WILD', 'quiz', 2, 'Vì sao quan hệ 1-1 giữa users và employees đặt khóa ngoại employee_id (UNIQUE) trên bảng users thay vì đặt user_id trên employees?', NULL, NULL, 'Rất chắc tay về thiết kế CSDL! Ngoài ra ràng buộc UNIQUE đảm bảo 1 nhân viên chỉ liên kết tối đa 1 tài khoản.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì nhiều nhân viên chưa cần tài khoản web hoặc có tài khoản quản trị riêng, tránh cột NULL rác trên employees', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì bảng employees không có khóa chính dạng số nguyên nên PostgreSQL không cho gắn khóa ngoại sang users', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì đặt khóa ngoại trên users cho phép một nhân viên sở hữu đồng thời nhiều tài khoản với nhiều mật khẩu khác nhau', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì khi xóa một tài khoản đăng nhập trên users thì hệ thống sẽ tự động xóa luôn toàn bộ hồ sơ trong employees', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_3', 'WILD', 'quiz', 3, 'Hai Stored Procedures chính trong PostgreSQL của dự án TechZone HRM đảm nhiệm nghiệp vụ gì?', NULL, NULL, 'Đúng! Hai SP này đảm bảo tính nhất quán dữ liệu tài chính và chống race condition bằng pg_advisory_xact_lock!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động sao lưu bảng audit_logs mỗi đêm và dọn dẹp các phiên đăng nhập JWT đã hết hạn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra trùng lặp email khi tạo user mới và tự động khóa tài khoản khi nhân viên nghỉ việc', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chốt bảng lương 12 cấu phần (sp_generate_monthly_payroll) và tính hoa hồng (sp_calculate_monthly_commission)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tổng hợp ma trận quỹ lương 4 quý theo chi nhánh và xuất tập tin báo cáo Excel nhiều sheet', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Điền từ khóa khóa ngoại bảo toàn lịch sử kiểm toán trên bảng audit_logs!', 'ALTER TABLE audit_logs
ADD CONSTRAINT fk_audit_user
FOREIGN KEY (user_id) REFERENCES users(user_id)
ON DELETE SET NULL;', NULL, 'Tuyệt vời! Bạn đã nắm vững thiết kế toàn vẹn lịch sử trên <code>db_erd</code>!', 'Lưu ý: <code>audit_logs</code> tuyệt đối KHÔNG được dùng <code>ON DELETE CASCADE</code> vì sẽ xóa mất dấu vết kiểm toán! Phải dùng <code>FOREIGN KEY ... ON DELETE SET NULL</code>.', '{"blanks":["FOREIGN KEY","SET NULL"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_5', 'WILD', 'quiz', 5, 'Vì sao TechZone HRM tách quan hệ phân quyền thành 4 bảng roles, permissions, user_roles, role_permissions thay vì lưu cột role_name ngay trong users?', NULL, NULL, 'Chuẩn 3NF sách giáo khoa! Và ở tầng ứng dụng (users.py) mình chủ động giới hạn 1 user = 1 role rõ ràng.', 'Khi cô hỏi "tại sao phải tách bảng trung gian user_roles?", phải trả lời đúng 2 ý: (1) Đạt chuẩn 3NF không lặp chuỗi & tránh dị thường cập nhật tên role; (2) Cho phép mở rộng mô hình RBAC linh hoạt dù nghiệp vụ hiện tại ứng dụng giới hạn 1 user = 1 role. Xem lại <code>db_erd</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để đảm bảo chuẩn hóa 3NF, tránh phụ thuộc bắc cầu, không lặp chuỗi role_name và dễ mở rộng quyền sau này', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL giới hạn độ dài tối đa của mỗi bảng không được vượt quá 10 cột thuộc tính văn bản', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì SQLAlchemy không cho phép thực hiện truy vấn WHERE trên cột có kiểu dữ liệu VARCHAR trong bảng users', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để bắt buộc mỗi nhân viên phải sở hữu đồng thời tất cả 5 vai trò khác nhau trong hệ thống quản trị', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w2_6', 'WILD', 'quiz', 6, 'Trong bảng payrolls, ràng buộc UNIQUE (employee_id, salary_period) có tác dụng thực tế gì ở tầng CSDL?', NULL, NULL, 'Rất chuẩn toàn vẹn dữ liệu! Kết hợp với pg_advisory_xact_lock tạo thành 2 lớp phòng thủ chống trùng lương.', 'Lỗi trùng bảng lương là lỗi tài chính cực nặng! Nhớ: ràng buộc <code>UNIQUE (employee_id, salary_period)</code> trên bảng <code>payrolls</code> đảm bảo tầng DB không bao giờ cho phép 1 nhân viên có 2 phiếu lương cùng kỳ <code>YYYY-MM</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Giới hạn mỗi nhân viên chỉ được nhận lương duy nhất một lần trong suốt thời gian làm việc tại công ty', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ngăn chặn tạo trùng hai bảng lương cho cùng một nhân viên trong cùng một kỳ lương ngay cả khi gọi API song song', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động sắp xếp danh sách bảng lương theo thứ tự giảm dần của lương thực lĩnh khi xuất báo cáo Excel', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép xóa tự động toàn bộ chi tiết lương cũ trong payroll_details mỗi khi nhân viên chuyển chi nhánh', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_1', 'BOSS', 'quiz', 1, 'Vì sao bảng employee_sales có cột total_revenue mà KHÔNG bị đánh giá là lỗi dư thừa dữ liệu vi phạm 3NF?', NULL, NULL, 'Generated Column đảm bảo tổng 3 ngành hàng luôn khớp 100% ở tầng DB!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì Frontend tự tính tổng doanh số 3 ngành hàng rồi gửi kèm lên API mỗi lần nhân viên lưu biểu mẫu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì đây là PostgreSQL Generated Column, DB tự động tính toán đồng bộ nên không bao giờ lệch dữ liệu', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì có một tác vụ cron chạy lúc nửa đêm để quét lại toàn bộ bảng và cộng dồn lại cột total_revenue', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì cột này chỉ dùng cho mục đích hiển thị trên biểu đồ và cho phép nhập tay độc lập với 3 ngành hàng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_2', 'BOSS', 'quiz', 2, 'Khóa ngoại audit_logs.user_id được thiết kế theo quy tắc xóa nào để bảo toàn lịch sử kiểm toán?', NULL, NULL, 'ON DELETE SET NULL giữ nguyên dòng log dù user thử nghiệm có bị xóa!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'ON DELETE CASCADE — tự động xóa toàn bộ dòng lịch sử liên quan để không còn mã user cũ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'ON DELETE RESTRICT — chặn hoàn toàn việc xóa mọi user ngay cả tài khoản thử nghiệm chưa có giao dịch', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'ON DELETE SET NULL — giữ nguyên toàn bộ bản ghi kiểm toán và chỉ đặt user_id về NULL khi user bị xóa', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'NO FOREIGN KEY — bỏ hẳn ràng buộc khóa ngoại để bảng audit_logs ghi tự do mà không kiểm tra users', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_3', 'BOSS', 'typing', 3, '⚔️ ĐÒN KẾT LIỄU BOSS: Gõ câu SQL đếm số nhân sự đang làm (ACTIVE, PROBATION) theo từng chi nhánh!', 'SELECT s.store_name, COUNT(e.employee_id) AS total_staff
FROM stores s
LEFT JOIN employees e
  ON s.store_id = e.store_id
  AND e.employment_status IN (''ACTIVE'', ''PROBATION'')
GROUP BY s.store_id, s.store_name
ORDER BY total_staff DESC;', 'SQL', 'BÙM! Quái Vật DB Lủng đã gục ngã! Bạn nhận được Huy Hiệu 3NF 💎!', NULL, '{"mustHave":["COUNT","LEFT JOIN","GROUP BY","ORDER BY"],"hint":"SELECT s.store_name, COUNT(e.employee_id) FROM stores s LEFT JOIN employees e ON ... AND employment_status IN (...) GROUP BY ... ORDER BY ... DESC;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_3';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 3, 'ZONE 3', 'Pháo Đài Cổng RBAC', '🛡️ Bảo Mật', 'cyber', v_tid, 5, 'CHƯƠNG 3 • TƯỜNG LỬA PHÂN QUYỀN & CHỐNG XÂM NHẬP', 'Dữ liệu nhân sự & bảng lương cực kỳ nhạy cảm. Nếu ADMIN vẫn bypass được vào báo cáo, hay lộ JWT trên URL ?token=, hệ thống sẽ bị cô đánh giá yếu bảo mật nghiêm trọng!', 'Dọn đủ 5/5 lỗ hổng trong bụi dữ liệu xanh để nắm chắc staff_scope, Bcrypt salt, JWT HS256, api.getBlob() và REVOKE ALL trên Supabase.', 'Truy bắt Hacker Brute-Force để chứng minh bạn làm chủ toàn bộ tầng bảo vệ deps.py, security.py và auth.py!', 'Hacker Brute-Force', 'hacker', 'Hehe! Ta sẽ spam 100 mật khẩu và dùng nick ADMIN chui vào xem báo cáo lương!', 105, 125)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_3_1', 'Đội Trưởng deps.py', false, 9, 4, '{"hair":"#0f172a","hairHi":"#475569","cap":"#1d4ed8","coat":"#1e40af","coatSh":"#1e3a8a","coatHi":"#3b82f6","pants":"#0f172a","accent":"#facc15"}'::jsonb, 'Chào mừng tới Pháo Đài RBAC! Nghe kỹ bí kíp staff_scope và cấm truyền ?token= trên URL!', 'staff_scope, 5 Roles & Khóa Supabase Public API', '
          • <strong>5 Roles:</strong> <code>ADMIN</code>, <code>DIRECTOR</code>, <code>HR_MANAGER</code>, <code>STORE_MANAGER</code>, <code>EMPLOYEE</code>.<br>
          • <strong>staff_scope (router.py &amp; deps.py):</strong> Mọi router nghiệp vụ gắn <code>Depends(staff_scope)</code> → đổi <code>ADMIN</code> thành <code>EMPLOYEE</code>! ADMIN chỉ dùng cổng <code>/admin</code>.<br>
          • <strong>Cấm ?token= trên URL:</strong> Tải Excel bằng <code>api.getBlob()</code> gửi <code>Authorization: Bearer</code>.<br>
          • <strong>Migration 20261106:</strong> <code>REVOKE ALL</code> khóa public PostgREST API của Supabase.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_3_2', 'Pháp Sư Mật Mã', false, 16, 18, '{"hair":"#6d28d9","hairHi":"#c084fc","coat":"#581c87","coatSh":"#3b0764","coatHi":"#9333ea","pants":"#0f172a","accent":"#4ade80","glasses":true}'::jsonb, 'Hacker Brute-Force đang rình ở cổng! Nắm chắc Bcrypt, JWT HS256 & Rate Limit 429 nhé!', 'Bcrypt, JWT HS256 & Chống Brute-Force (auth.py)', '
          • <strong>Bcrypt:</strong> <code>bcrypt.gensalt()</code> sinh muối ngẫu nhiên → 2 mật khẩu giống nhau cho 2 hash khác nhau; <code>verify_password()</code> fail-closed.<br>
          • <strong>JWT HS256:</strong> Hạn <code>480 phút</code>, chứa <code>sub, roles, iat, exp</code>.<br>
          • <strong>Rate Limit:</strong> <code>UserRateLimiter(5 lần / 5 phút)</code> theo <code>IP + username</code> → chặn <code>HTTP 429</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Ma Trơi ?token=', 'token_wisp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Nhện Brute-Force', 'brute_spider', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Drone ADMIN Bypass', 'bypass_drone', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'security.py', 'security.py', 'backend/app/core/security.py (L7–L60)', 'AUTH', '<strong>Ý nghĩa khi vấn đáp:</strong> Băm mật khẩu 1 chiều bằng Bcrypt kèm muối ngẫu nhiên (<code>bcrypt.gensalt()</code>) chống Rainbow Table; xác minh fail-closed (lỗi luôn trả <code>False</code>); ký JWT bằng <code>HS256</code> với <code>JWT_SECRET_KEY</code> trong <code>.env</code>, thời hạn 480 phút (8 tiếng).', '# backend/app/core/security.py (L7–L60)
def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        if not hashed_password or not plain_password:
            return False
        if hashed_password.startswith("$2a$") or hashed_password.startswith("$2b$"):
            normalized = "$2b$" + hashed_password[4:] if hashed_password.startswith("$2a$") else hashed_password
            return bcrypt.checkpw(plain_password.encode("utf-8"), normalized.encode("utf-8"))
        return plain_password == hashed_password
    except Exception:
        return False  # Fail-closed

def get_password_hash(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

def create_access_token(subject, roles=None, expires_delta=None) -> str:
    now = datetime.now(timezone.utc)
    expire = now + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode = {"sub": str(subject), "roles": roles or [], "iat": int(now.timestamp()), "exp": int(expire.timestamp())}
    return jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM)', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'deps.py', 'deps.py', 'backend/app/api/deps.py (L21–L234)', 'RBAC & AUDIT', '<strong>Cửa khẩu an ninh của toàn bộ Backend:</strong> (1) Cấm đọc <code>?token=</code> trên URL; (2) Giải mã JWT, truy vấn live <code>users</code> + kiểm tra <code>is_active</code>; (3) Cơ chế <code>staff_scope</code> đổi role <code>ADMIN → EMPLOYEE</code> ở mọi router nghiệp vụ (không còn bypass!); (4) <code>require_strict_roles</code> cho Reports; (5) <code>record_audit_log</code> lưu <code>old_values/new_values</code> dạng <code>JSONB</code> + IP từ <code>client_ip_var</code>.', '# backend/app/api/deps.py (L21–L234)
client_ip_var: ContextVar[Optional[str]] = ContextVar("client_ip", default=None)

async def get_current_user(request: Request, token=Depends(oauth2_scheme), db=Depends(get_db)) -> dict:
    # Không đọc token từ query string (?token=) tránh lộ JWT trong log!
    if not token:
        raise HTTPException(401, "Chưa cung cấp Access Token.")
    payload = decode_token(token)
    if not payload or not payload.get("sub"):
        raise HTTPException(401, "Token không hợp lệ hoặc đã hết hạn.")

    # Truy vấn live từ Supabase (users + employees + roles + permissions)
    if not user_row["is_active"]:
        raise HTTPException(403, "Tài khoản đang bị khóa.")

    # Nếu router nghiệp vụ gắn staff_scope -> hạ ADMIN xuống EMPLOYEE!
    if getattr(request.state, "staff_scope", False):
        roles = staff_roles(roles)

    await release_connection(db)
    return {**dict(user_row), "roles": roles, "permissions": permissions}

def staff_roles(roles: List[str]) -> List[str]:
    if "ADMIN" not in roles:
        return roles
    mapped = [r for r in roles if r != "ADMIN"]
    return mapped if "EMPLOYEE" in mapped else mapped + ["EMPLOYEE"]

def require_strict_roles(allowed_roles: List[str]):
    def role_checker(current_user: dict = Depends(get_current_user)):
        if not any(role in allowed_roles for role in current_user.get("roles", [])):
            raise HTTPException(403, f"Yêu cầu vai trò: {'', ''.join(allowed_roles)}")
        return current_user
    return role_checker

async def record_audit_log(db, user_id, action, entity_name, entity_id=None, old_values=None, new_values=None, ip_address=None):
    insert_query = text("""
        INSERT INTO audit_logs (user_id, action, entity_name, entity_id, old_values, new_values, ip_address)
        VALUES (:uid, :action, :entity, :eid, CAST(:old AS jsonb), CAST(:new AS jsonb), :ip);
    """)
    await db.execute(insert_query, {...})
    await db.commit()', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'router.py', 'router.py', 'backend/app/api/v1/router.py (L14–L63)', 'ROUTING', '<strong>Điểm ăn điểm phân quyền:</strong> Mọi router nghiệp vụ (<code>employees</code>, <code>contracts</code>, <code>leaves</code>, <code>payrolls</code>, <code>reports</code>, <code>ai-chatbot</code>...) đều gắn <code>dependencies=[Depends(staff_scope)]</code>. Riêng các router quản trị (<code>/users</code>, <code>/roles</code>, <code>/audit-logs</code>, <code>/admin</code>) KHÔNG gắn <code>staff_scope</code> để ADMIN toàn quyền quản trị hệ thống.', '# backend/app/api/v1/router.py (L24–L43)
# Router QUẢN TRỊ (giữ nguyên quyền ADMIN):
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin"])
api_router.include_router(roles.router, prefix="/roles", tags=["Roles & RBAC"])
api_router.include_router(audit_logs.router, prefix="/audit-logs", tags=["Audit Logs"])

# Router NGHIỆP VỤ (gắn staff_scope -> ADMIN trở thành EMPLOYEE):
api_router.include_router(employees.router, prefix="/employees", dependencies=[Depends(staff_scope)])
api_router.include_router(contracts.router, prefix="/contracts", dependencies=[Depends(staff_scope)])
api_router.include_router(resignations.router, prefix="/resignations", dependencies=[Depends(staff_scope)])
api_router.include_router(leaves.router, prefix="/leaves", dependencies=[Depends(staff_scope)])
api_router.include_router(payrolls.router, prefix="/payrolls", dependencies=[Depends(staff_scope)])
api_router.include_router(reports.router, prefix="/reports", dependencies=[Depends(staff_scope)])', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'auth.py', 'auth.py', 'backend/app/api/v1/endpoints/auth.py (L23–L460)', 'AUTH API', '<strong>Gồm các bảo mật hiện đại:</strong> (1) <code>UserRateLimiter(5 lần / 5 phút → HTTP 429)</code> chống dò mật khẩu; (2) <code>/change-password</code> dùng <code>SELECT ... FOR UPDATE</code> + <code>SecretStr</code>; (3) <code>/avatar</code> giải mã Base64 Data URL ≤ 5MB, upload storage và cập nhật đồng thời <code>users.avatar_url</code> + <code>employees.avatar</code> trong cùng 1 transaction.', '# backend/app/api/v1/endpoints/auth.py
# Chống brute-force: sai 5 lần trong 5 phút -> HTTP 429
login_failures = UserRateLimiter(max_requests=5, window_seconds=300)

@router.post("/login", response_model=TokenResponse)
async def login(request: Request, db: AsyncSession = Depends(get_db)):
    throttle_key = f"login:{client_ip}:{username.lower()}"
    if login_failures.is_blocked(throttle_key):
        raise HTTPException(429, "Đăng nhập sai quá nhiều lần. Thử lại sau 5 phút.")
    # ... Kiểm tra user tồn tại, is_active=True, verify_password(Bcrypt) ...
    login_failures.reset(throttle_key)
    access_token = create_access_token(subject=user["username"], roles=roles)
    await record_audit_log(db, user["user_id"], "LOGIN", "users", str(user["user_id"]))
    return TokenResponse(access_token=access_token, ...)

@router.post("/avatar")
async def upload_avatar_base64(body: AvatarUploadRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    # Regex bóc tách Data URL -> base64.b64decode -> kiểm tra <= 5MB
    avatar_url = await upload_file_to_storage(content=image_bytes, filename=filename, folder="avatars")
    await db.execute(text("UPDATE users SET avatar_url = :url WHERE user_id = :id;"), {"url": avatar_url, "id": user_id})
    if current_user.get("employee_id"):
        await db.execute(text("UPDATE employees SET avatar = :url WHERE employee_id = :eid;"), {"url": avatar_url, "eid": current_user["employee_id"]})
    await db.commit()', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'AuthContext.tsx', 'AuthContext.tsx', 'frontend-web/src/contexts/AuthContext.tsx (L34–L157)', 'GLOBAL STATE', '<strong>Quản lý trạng thái đăng nhập toàn ứng dụng:</strong> (1) Kiểm tra 2 cổng tách biệt: <code>ADMIN</code> chỉ được đăng nhập tại <code>/admin/login</code>, nhân sự nghiệp vụ đăng nhập tại <code>/login</code>; (2) Tự xác thực lại token qua <code>authApi.getMe()</code> khi tải trang; (3) Cung cấp <code>refreshUser()</code> để đồng bộ Avatar &amp; hồ sơ lên Topbar/Sidebar ngay lập tức.', '// frontend-web/src/contexts/AuthContext.tsx (L85–L156)
const login = useCallback(async (username: string, password: string, portal: ''staff'' | ''admin'' = ''staff'') => {
  const response = await authApi.login(username, password);
  // Tách 2 cổng đăng nhập riêng biệt:
  const isAdminAccount = response.roles.includes(''ADMIN'');
  if (portal === ''admin'' && !isAdminAccount) throw new Error(''Không có quyền quản trị hệ thống.'');
  if (portal === ''staff'' && isAdminAccount) throw new Error(''ADMIN vui lòng đăng nhập tại /admin/login.'');
  setUser({ ...response });
}, []);

const refreshUser = useCallback(async () => {
  const profile = await authApi.getMe(); // Lấy dữ liệu mới nhất từ Backend
  setUser(profile);                      // Cập nhật React Context -> Topbar & Sidebar đổi ngay
  userService.set(profile);              // Lưu LocalStorage
}, []);', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_1', 'WILD', 'quiz', 1, 'Vì sao TechZone HRM loại bỏ cách truyền JWT qua query string ?token=... khi tải báo cáo Excel?', NULL, NULL, 'Rất chuẩn an toàn thông tin! api.getBlob() trong api.ts gửi Bearer token trong header an toàn.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì độ dài chuẩn của URL trình duyệt không đủ chứa chuỗi JWT mã hóa HS256 có payload phân quyền', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì tham số ?token= dễ bị lộ qua lịch sử trình duyệt, proxy log và Referer; nên tải bằng api.getBlob() kèm header Bearer', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì FastAPI StreamingResponse chỉ hỗ trợ xác thực qua Cookie HttpOnly chứ không đọc được tham số query string', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trình duyệt sẽ tự động mã hóa lại định dạng tệp .xlsx sang văn bản thuần nếu URL có chứa tham số token', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_2', 'WILD', 'quiz', 2, 'Tệp migration 20261106_revoke_public_api_access.sql trên Supabase thực hiện cơ chế bảo vệ nào?', NULL, NULL, 'Chặn đứng việc ai đó lấy anon key gọi thẳng PostgREST đọc dữ liệu nhân sự/lương!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa bỏ toàn bộ khóa ngoại công khai và chuyển các bảng nhân sự sang một schema ẩn mới', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cấp quyền chỉ đọc (SELECT) cho vai trò anon để Frontend truy vấn nhanh mà không cần qua FastAPI', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chạy REVOKE ALL trên mọi bảng, View và hàm đối với vai trò anon và authenticated để khóa PostgREST công khai', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mã hóa toàn bộ cột lương trong bảng payrolls bằng thuật toán Bcrypt trước khi đẩy lên Supabase', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_3', 'WILD', 'quiz', 3, 'Khi hai người dùng đặt cùng một mật khẩu giống nhau, vì sao hai chuỗi hash Bcrypt lưu trong DB lại khác nhau?', NULL, NULL, 'Chuẩn lý thuyết mật mã học! Và verify_password() thiết kế fail-closed trả False nếu có lỗi.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì bcrypt.gensalt() tạo ra chuỗi muối (salt) ngẫu nhiên khác nhau cho từng lần băm để chống Rainbow Table', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì hệ thống ghép thêm mã user_id và tên đăng nhập vào đầu mật khẩu rồi mới chạy hàm băm SHA-256 cố định', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì thuật toán Bcrypt sử dụng khóa bí mật JWT_SECRET_KEY thay đổi ngẫu nhiên sau mỗi lần khởi động lại server', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì mật khẩu đầu tiên được băm ở Frontend bằng TypeScript còn mật khẩu thứ hai được băm ở Backend Python', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Điền tên dependency chặn ADMIN bypass trong router.py & deps.py!', 'api_router.include_router(
  reports.router,
  prefix="/reports",
  dependencies=[Depends(staff_scope)]
)', NULL, 'Xuất sắc! Bạn đã nắm chắc cơ chế tách cổng trong <code>router.py</code> và <code>deps.py</code>!', 'Nhớ kỹ kiến trúc tách quyền hiện tại: mọi router nghiệp vụ đều gắn <code>dependencies=[Depends(staff_scope)]</code> trong <code>router.py</code> để hạ quyền ADMIN xuống EMPLOYEE trên nghiệp vụ, chỉ cho ADMIN quản trị ở cổng <code>/admin</code>!', '{"blanks":["Depends","staff_scope"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_5', 'WILD', 'quiz', 5, 'Trong deps.py, hàm require_strict_roles(["DIRECTOR", "HR_MANAGER"]) khác gì so với kiểm tra phân quyền lỏng ở Frontend?', NULL, NULL, 'Chuẩn nguyên lý Zero-Trust phía Server! Ẩn nút trên UI chỉ là UX, chặn ở Backend mới là bảo mật thật.', 'Nếu lên bàn cô mà trả lời "em ẩn nút trên Sidebar rồi" là mất điểm ngay! Phải giải thích rõ: ẩn trên <code>Sidebar.tsx</code> chỉ là UX; còn bảo mật thực sự nằm ở <code>deps.py</code> (<code>get_current_user</code> + <code>require_strict_roles</code>) xác thực từ JWT & DB và trả 403!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Frontend chỉ ẩn nút giao diện cho gọn, còn Backend đọc vai trò thật từ DB/JWT mỗi request và chặn 403 nếu không đúng quyền', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Frontend thực hiện chặn bảo mật mạnh hơn vì trình duyệt ngăn hoàn toàn người dùng mở công cụ Postman gọi API', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Backend chỉ kiểm tra tên vai trò do người dùng gửi kèm trong body JSON của request POST để tiết kiệm truy vấn DB', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả hai đều có mức độ an toàn như nhau miễn là mã nguồn React đã được đóng gói minify khi triển khai production', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w3_6', 'WILD', 'quiz', 6, 'Trong AuthContext.tsx (Frontend), hàm refreshUser() giữ vai trò gì khi người dùng cập nhật thông tin cá nhân hoặc ảnh đại diện?', NULL, NULL, 'Chuẩn React Context flow! Kết nối mượt giữa AccountPage.tsx → AuthContext.tsx → Topbar/Sidebar!', 'Hãy nhớ luồng cập nhật real-time bạn đã code trong <code>AuthContext.tsx</code> và <code>AccountPage.tsx</code>: sau khi upload avatar lên <code>auth.py</code> thành công, Frontend gọi <code>refreshUser()</code> để lấy lại profile từ <code>/auth/me</code>, nhờ đó <code>Topbar.tsx</code> & <code>Sidebar.tsx</code> đổi ảnh ngay lập tức không cần reload!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động đăng xuất người dùng về màn hình Login để buộc nhập lại mật khẩu và cấp JWT mới', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gọi lại GET /auth/me để đồng bộ state user mới nhất trong Context giúp Topbar và Sidebar cập nhật tức thì không cần F5', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa sạch toàn bộ cache localStorage rồi tải lại toàn bộ trang web bằng lệnh window.location.reload()', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động cấp thêm quyền ADMIN tạm thời trong 5 phút để người dùng được phép đổi ảnh đại diện của mình', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_1', 'BOSS', 'quiz', 1, 'Khi tài khoản ADMIN gọi vào /api/v1/reports/dashboard-stats (router nghiệp vụ có gắn staff_scope), điều gì xảy ra?', NULL, NULL, 'Tường lửa RBAC bất khả xâm phạm! ADMIN chỉ quản trị trên cổng /admin.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'ADMIN có quyền cao nhất nên tự động bypass qua require_strict_roles và xem trọn toàn bộ dữ liệu lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động chuyển hướng request của ADMIN sang cổng /admin để trả về danh sách người dùng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống trả về mã 200 OK kèm dữ liệu rỗng để ẩn thông tin mà không báo lỗi phân quyền', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'staff_scope hạ ngữ cảnh ADMIN xuống EMPLOYEE rồi require_strict_roles từ chối bằng lỗi 403 Forbidden', true);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_2', 'BOSS', 'quiz', 2, 'Khi kẻ tấn công nhập sai mật khẩu quá 5 lần trong vòng 5 phút ở /auth/login, API trả về mã trạng thái HTTP nào?', NULL, NULL, 'UserRateLimiter(max_requests=5, window_seconds=300) trả ngay HTTP 429!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '401 Unauthorized kèm thông báo khóa vĩnh viễn tài khoản trong bảng users', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '403 Forbidden và tự động xóa token cũ trong cơ sở dữ liệu kiểm toán', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '429 Too Many Requests từ UserRateLimiter theo cặp địa chỉ IP và username', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '503 Service Unavailable để tạm ngưng toàn bộ endpoint đăng nhập trong 5 phút', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_3', 'BOSS', 'cloze', 3, '⌨️ NIỆM CHÚ MÃ HÓA: Hoàn thiện Bcrypt & JWT trong security.py!', 'def get_password_hash(password: str) -> str:
  salt = bcrypt.gensalt()
  return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

def create_access_token(subject, roles):
  return jwt.encode({"sub": str(subject), "roles": roles}, settings.JWT_SECRET_KEY, algorithm="HS256")', NULL, 'Hacker Brute-Force đã bị tống giam! Huy Hiệu Bảo Mật 🛡️ thuộc về bạn!', NULL, '{"blanks":["gensalt","hashpw","JWT_SECRET_KEY","HS256"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_4';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 4, 'ZONE 4', 'Thành Phố Tài Khoản', '🔑 Tài Khoản', 'autumn', v_tid, 5, 'CHƯƠNG 4 • TRẬN CHIẾN 5 ĐIỂM NỀN TẢNG CRUD', 'Chức năng Thêm – Sửa – Xóa – Tìm kiếm chiếm tới 5 ĐIỂM cơ bản trong bảng điểm chấm đồ án! Búa Hard-Delete đang đe dọa làm gãy khóa ngoại lịch sử của 18 bảng liên quan đến users.', 'Xử lý đủ 5/5 sự cố trong công viên mùa thu để thuộc nằm lòng từng bước luồng CRUD 3 lớp, Smart Soft/Hard Delete, tự khóa khi nghỉ việc và Audit Log.', 'Đập tan Búa Hard-Delete Mù Quáng bằng câu SQL đếm tham chiếu 4 bảng để bảo vệ trọn vẹn 5 điểm nền tảng!', 'Búa Hard-Delete Mù Quáng', 'hammer', 'Xóa user là cứ DELETE FROM users thẳng tay! Hợp đồng với bảng lương kệ nó lỗi!', 115, 140)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_4_1', 'Quản Đốc users.py', false, 10, 5, '{"hair":"#451a03","hairHi":"#b45309","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Đừng quên phần CRUD Thêm – Sửa – Xóa – Tìm kiếm chiếm tận 5 ĐIỂM cơ bản! Nắm trọn luồng 3 lớp trước khi gặp Búa Hard-Delete!', 'CRUD Thêm–Sửa–Xóa–Tìm Kiếm (5 Điểm Cơ Bản!) & Smart Delete', '
          • <strong>Luồng <code>CRUD 5 điểm</code> (<code>UserAccessPage</code> → <code>api.ts</code> → <code>users.py</code> → Supabase):</strong><br>
          • <strong>Xem &amp; Tìm kiếm:</strong> <code>GET /users</code> + lọc client-side bằng <code>useMemo</code> + tìm không dấu trong <code>EmployeeSearchSelect</code> + phân trang <code>audit_logs.py</code>.<br>
          • <strong>Thêm (POST) &amp; Sửa (PUT):</strong> Check trùng username/email, ràng buộc 1-1 <code>employee_id</code>, băm Bcrypt, 1 user = 1 role, chống tự khóa/tự gỡ ADMIN.<br>
          • <strong>Xóa (Smart Delete):</strong> Đếm tham chiếu 4 bảng → <code>&gt; 0</code> thì Soft Delete (<code>is_active=FALSE</code>), <code>= 0</code> mới Hard Delete. Reset pass về <code>TechZone@2026</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_4_2', 'Chuyên Viên Hồ Sơ', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#475569","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#334155","accent":"#ffffff","glasses":true}'::jsonb, 'Nhớ 3 chi tiết ăn điểm về Nghỉ việc, Avatar và UX Modal ở commit mới nhất 2e02759 nhé!', 'Tự khóa khi nghỉ việc, Avatar Real-time & UX Modal', '
          • <strong>Tự khóa khi thôi việc (resignations.py):</strong> Duyệt đơn thôi việc → tự động <code>UPDATE users SET is_active = FALSE</code> + ghi <code>audit_logs</code>.<br>
          • <strong>Avatar Real-time (AccountPage):</strong> Upload Base64 ≤ 5MB → đồng bộ <code>users.avatar_url</code> + <code>employees.avatar</code> → gọi <code>refreshUser()</code> cập nhật Topbar/Sidebar không cần F5.<br>
          • <strong>UX Modal (UserAccessPage):</strong> Có xác nhận mật khẩu + <code>Eye/EyeOff</code> + phím <code>Escape</code> + <code>overlayMouseDownTargetRef</code> chống đóng nhầm khi bôi đen chữ.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_4_shop', 'Trà Sữa Chi Nhánh 4', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#ffffff","apron":true}'::jsonb, 'Bổ sung Trà Sữa & Khiên ở chi nhánh Thành Phố Mùa Thu nhé!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bot Xóa Nhầm', 'orphan_bot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cáo Trùng Email', 'mail_fox', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Hồn Ma Mật Khẩu', 'pass_phantom', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'crud_5pts', '⭐ CRUD 5 Điểm (Thêm•Sửa•Xóa)', 'Luồng 3 lớp hoàn chỉnh: UserAccessPage.tsx → api.ts → users.py / payrolls.py / audit_logs.py → Supabase', 'TRỌNG TÂM 5Đ', '<strong>Cốt lõi 5 điểm đầu tiên của đồ án (Thêm – Sửa – Xóa – Tìm kiếm):</strong><br>• <strong>1. Quản lý Tài khoản (<code>users.py</code> + <code>UserAccessPage.tsx</code> + <code>EmployeeSearchSelect.tsx</code>):</strong> Thêm user 1-1 nhân viên (<code>POST /users</code>), Sửa thông tin/role/khóa-mở/reset pass (<code>PUT /users/{id}</code>), Xóa thông minh Soft/Hard Delete (<code>DELETE /users/{id}</code>), Tìm kiếm tức thì bằng <code>useMemo</code> &amp; lọc không dấu tiếng Việt.<br>• <strong>2. Quản lý Dự án &amp; Thành viên (<code>payrolls.py</code> — MOD-07):</strong> Thêm/Sửa/Xóa dự án (<code>/payrolls/projects</code>) và gán/sửa/xóa thành viên kèm phụ cấp dự án.<br>• <strong>3. Hồ sơ cá nhân &amp; Nhật ký (<code>auth.py</code> + <code>audit_logs.py</code>):</strong> Tự cập nhật SĐT/địa chỉ, đổi mật khẩu, upload avatar; tra cứu &amp; lọc phân trang Audit Logs.', '# BẢN ĐỒ CRUD 5 ĐIỂM TRONG PHẦN CODE CỦA HUỲNH VIỄN THÔNG

# [C - CREATE] POST /api/v1/users (users.py L124–L235)
# 1. Check quyền ADMIN (require_roles(["ADMIN"]))
# 2. Check trùng username / email -> HTTP 400
# 3. Check employee_id tồn tại & chưa gắn user nào (1-1) -> HTTP 400
# 4. get_password_hash(password) -> INSERT INTO users ... RETURNING
# 5. INSERT INTO user_roles (1 tài khoản = 1 vai trò) -> db.commit()
# 6. record_audit_log("CREATE_USER") -> Trả UserResponse (201 Created)

# [R - READ & SEARCH] GET /api/v1/users & GET /api/v1/audit-logs
# - Backend: JOIN users + employees + departments + stores + roles
# - Frontend (UserAccessPage.tsx): useMemo lọc tức thì theo từ khóa, trạng thái, vai trò, liên kết NV
# - Frontend (EmployeeSearchSelect.tsx): normalize(''NFD'') tìm tiếng Việt có dấu / không dấu
# - Audit Logs (audit_logs.py): lọc động WHERE action/entity_name/start_date/end_date + LIMIT/OFFSET

# [U - UPDATE] PUT /api/v1/users/{id}, PUT /{id}/status, PUT /{id}/roles, POST /{id}/reset-password
# - Check trùng email, check 1-1 employee_id, CHẶN tự khóa mình, CHẶN tự gỡ role ADMIN
# - UPDATE users SET ... + cập nhật user_roles + record_audit_log(old_values, new_values)

# [D - DELETE] DELETE /api/v1/users/{id} (Smart Soft/Hard Delete — users.py L440–L515)
# - Chặn tự xóa chính mình -> Đếm tham chiếu 4 bảng nghiệp vụ:
#   + total_refs > 0 -> SOFT DELETE (UPDATE users SET is_active = FALSE)
#   + total_refs == 0 -> HARD DELETE (DELETE user_roles -> DELETE users)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'users.py', 'users.py (Full CRUD)', 'backend/app/api/v1/endpoints/users.py (L14–L622 • Create, Read, Update, Smart Delete)', 'CRUD 5Đ', '<strong>File CRUD 5 điểm quan trọng nhất của Thông:</strong> Chỉ <code>ADMIN</code> truy cập; <strong>Read</strong> (<code>GET /users</code>, <code>/linkable-employees</code> không lộ lương/CCCD); <strong>Create</strong> (<code>POST /users</code> check trùng &amp; 1-1 nhân viên, băm Bcrypt, gán 1 role); <strong>Update</strong> (<code>PUT /users/{id}</code>, khóa/mở, đổi role, reset về <code>TechZone@2026</code>); <strong>Delete</strong> (Smart Soft/Hard Delete).', '# backend/app/api/v1/endpoints/users.py — FULL CRUD (Create / Read / Update / Smart Delete)
DEFAULT_RESET_PASSWORD = "TechZone@2026"

# 1. [CREATE] Tạo tài khoản mới & ràng buộc 1-1 với nhân viên (L124–L235)
@router.post("", status_code=201)
async def create_user(user_in: UserCreate, db=Depends(get_db), current_user=Depends(require_roles(["ADMIN"]))):
    # Check trùng username / email
    existing = (await db.execute(text("SELECT user_id FROM users WHERE username=:u OR email=:e"),
                                 {"u": user_in.username, "e": user_in.email})).first()
    if existing: raise HTTPException(400, "Tên đăng nhập hoặc Email đã tồn tại.")
    # Check 1-1: nhân viên chưa liên kết user khác
    if user_in.employee_id and (await db.execute(text("SELECT 1 FROM users WHERE employee_id=:eid"), {"eid": user_in.employee_id})).first():
        raise HTTPException(400, "Nhân viên này đã liên kết tài khoản khác.")
    hashed = get_password_hash(user_in.password)
    new_u = (await db.execute(text("""
        INSERT INTO users (username, password_hash, email, phone, employee_id, is_active)
        VALUES (:u, :p, :e, :ph, :eid, TRUE) RETURNING user_id, username;
    """), {...})).mappings().first()
    await db.execute(text("INSERT INTO user_roles (user_id, role_id, assigned_by) VALUES (:uid, :rid, :by)"), ...)
    await db.commit()

# 2. [UPDATE] Sửa email, SĐT, liên kết nhân viên, trạng thái & 1 vai trò (L238–L399)
@router.put("/{user_id}")
async def update_user(user_id: int, user_in: UserUpdate, db=Depends(get_db), current_user=Depends(require_roles(["ADMIN"]))):
    if user_id == current_user["user_id"] and user_in.is_active is False:
        raise HTTPException(400, "Bạn không thể tự khóa tài khoản của chính mình.")
    # UPDATE users SET email=..., phone=..., employee_id=..., is_active=... WHERE user_id=:id
    # Đổi 1 role duy nhất: DELETE FROM user_roles -> INSERT INTO user_roles (chặn tự gỡ ADMIN)

# 3. [DELETE] Smart Soft / Hard Delete bảo toàn lịch sử kiểm toán (L440–L515)
@router.delete("/{user_id}")
async def delete_user(user_id: int, db=Depends(get_db), current_user=Depends(require_roles(["ADMIN"]))):
    if user_id == current_user["user_id"]:
        raise HTTPException(400, "Bạn không thể tự xóa tài khoản của chính mình.")
    total_refs = sum((await db.execute(text("""
        SELECT (SELECT COUNT(*) FROM contracts WHERE created_by=:uid OR activated_by=:uid OR terminated_by=:uid) AS c1,
               (SELECT COUNT(*) FROM resignation_requests WHERE created_by=:uid OR approved_by=:uid) AS c2,
               (SELECT COUNT(*) FROM overtime_requests WHERE created_by=:uid OR reviewed_by=:uid OR cancelled_by=:uid OR revoked_by=:uid) AS c3,
               (SELECT COUNT(*) FROM payroll_manual_adjustments WHERE edited_by=:uid) AS c4;
    """), {"uid": user_id})).mappings().first().values())
    if total_refs > 0:
        await db.execute(text("UPDATE users SET is_active = FALSE WHERE user_id = :id;"), {"id": user_id})
    else:
        await db.execute(text("DELETE FROM user_roles WHERE user_id = :id;"), {"id": user_id})
        await db.execute(text("DELETE FROM users WHERE user_id = :id;"), {"id": user_id})
    await db.commit()', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'audit_logs.py', 'audit_logs.py', 'backend/app/api/v1/endpoints/audit_logs.py (L34–L140)', 'AUDIT & SEARCH', '<strong>Tra cứu &amp; lọc phân trang Nhật ký thanh tra (Chỉ ADMIN):</strong> Xây dựng mệnh đề <code>WHERE</code> động an toàn bằng Bind Parameters (lọc theo <code>action</code>, <code>entity_name</code>, khoảng ngày <code>start_date</code>..<code>end_date</code>), đếm tổng bản ghi + phân trang <code>LIMIT :limit OFFSET :offset</code>.', '# backend/app/api/v1/endpoints/audit_logs.py (L40–L108)
@router.get("", response_model=AuditLogResponse)
async def get_audit_logs(page: int = 1, page_size: Optional[int] = None,
                         action: Optional[str] = None, entity_name: Optional[str] = None,
                         start_date: Optional[date] = None, end_date: Optional[date] = None,
                         db=Depends(get_db), current_user=Depends(require_roles(["ADMIN"]))):
    where_clauses, params = [], {}
    if action:      where_clauses.append("a.action = :action");           params["action"] = action
    if entity_name: where_clauses.append("a.entity_name = :entity_name"); params["entity_name"] = entity_name
    if start_date:  where_clauses.append("DATE(a.created_at) >= :sd");    params["sd"] = start_date
    if end_date:    where_clauses.append("DATE(a.created_at) <= :ed");    params["ed"] = end_date
    where_sql = " AND ".join(where_clauses) if where_clauses else "1=1"
    # SELECT a.*, u.username FROM audit_logs a LEFT JOIN users u ... ORDER BY a.log_id DESC LIMIT :limit OFFSET :offset', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'resignations.py', 'resignations.py', 'backend/app/api/v1/endpoints/resignations.py (L511–L529 & L610–L643)', 'AUTO LOCK', '<strong>Nghiệp vụ tự động khóa tài khoản khi nghỉ việc:</strong> Ngay khi đơn thôi việc được duyệt có hiệu lực hoặc bấm Hoàn tất thủ tục bàn giao, backend tự động vô hiệu hóa tài khoản <code>users.is_active = FALSE</code> và ghi <code>audit_logs</code>.', '# backend/app/api/v1/endpoints/resignations.py (L511–L529)
# Tự động vô hiệu hóa tài khoản đăng nhập khi nhân viên nghỉ việc
user_res = await db.execute(text("""
    UPDATE users
    SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP
    WHERE employee_id = :eid
    RETURNING user_id, username;
"""), {"eid": resignation["employee_id"]})

locked_u = user_res.mappings().first()
if locked_u:
    await record_audit_log(
        db=db, user_id=user_id,
        action="DEACTIVATE_USER_ON_RESIGNATION",
        entity_name="users", entity_id=str(locked_u["user_id"]),
        old_values={"is_active": True},
        new_values={"is_active": False, "reason": f"Thôi việc hiệu lực ngay theo đơn #{resignation_id}"}
    )', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'UserAccessPage.tsx', 'UserAccessPage.tsx', 'frontend-web/src/pages/UserAccessPage.tsx (L39–L70, L312–L430 • Commit 2e02759)', 'ADMIN UI', '<strong>Màn hình quản trị tài khoản (Chỉ ADMIN):</strong> Gọi song song <code>userApi.getAll()</code>, <code>roleApi.getAll()</code>, <code>userApi.getLinkableEmployees()</code>; xác nhận mật khẩu real-time + Eye/EyeOff; phím <code>Escape</code> đóng modal; và <code>overlayMouseDownTargetRef</code> chống đóng nhầm khi bôi đen chữ kéo ra ngoài.', '// frontend-web/src/pages/UserAccessPage.tsx (L44–L70 — Commit 2e02759)
const overlayMouseDownTargetRef = useRef<EventTarget | null>(null)

const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
  overlayMouseDownTargetRef.current = e.target
}

const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
  // Chỉ đóng modal khi CẢ mousedown VÀ click đều diễn ra trên chính backdrop!
  // Tránh đóng nhầm khi bôi đen chữ trong modal rồi thả chuột ra ngoài.
  if (e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget) {
    setActiveModal(null)
  }
  overlayMouseDownTargetRef.current = null
}

// Đóng modal khi nhấn Escape
useEffect(() => {
  if (!activeModal) return
  const onKey = (e: KeyboardEvent) => { if (e.key === ''Escape'') setActiveModal(null) }
  document.addEventListener(''keydown'', onKey)
  return () => document.removeEventListener(''keydown'', onKey)
}, [activeModal])', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'AccountPage.tsx', 'AccountPage.tsx', 'frontend-web/src/pages/AccountPage.tsx (L38–L165)', 'PROFILE UI', '<strong>Trang hồ sơ cá nhân 4 Tabs:</strong> Tổng quan, Ảnh đại diện (kéo thả + preview bằng <code>FileReader.readAsDataURL()</code>), Bảo mật (đổi mật khẩu), Ca làm việc. Upload avatar xong gọi <code>await refreshUser()</code> từ <code>AuthContext.tsx</code> giúp Topbar &amp; Sidebar đổi ảnh ngay trong 0.1s không cần F5.', '// frontend-web/src/pages/AccountPage.tsx (L113–L165)
const { refreshUser } = useAuth()

const handleFileChange = (file: File) => {
  if (!file.type.startsWith(''image/'') || file.size > 5 * 1024 * 1024) return
  const reader = new FileReader()
  reader.onload = (e) => setAvatarPreview(String(e.target?.result || ''''))
  reader.readAsDataURL(file) // Đọc ảnh thành Base64 Data URL để preview & gửi API
}

const handleSaveAvatar = async () => {
  await authApi.uploadAvatarBase64(avatarPreview) // Đồng bộ users + employees
  await refreshUser() // Gọi lại GET /auth/me -> Topbar & Sidebar cập nhật tức thì!
}', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'EmployeeSearchSelect.tsx', 'EmployeeSearchSelect.tsx', 'frontend-web/src/components/common/EmployeeSearchSelect.tsx (L59–L109)', 'CRUD UI COMPONENT', '<strong>Dropdown chọn nhân viên thông minh (hỗ trợ CRUD User 1-1):</strong> (1) Tìm kiếm thời gian thực <strong>cả có dấu và không dấu tiếng Việt</strong> nhờ <code>normalize("NFD").replace(/\p{M}/gu, "")</code>; (2) Render popover bằng <code>createPortal</code> nổi ra ngoài modal không bị cắt <code>overflow: hidden</code>; (3) Disable các nhân viên đã gắn tài khoản để giữ ràng buộc 1-1 ngay từ giao diện.', '// frontend-web/src/components/common/EmployeeSearchSelect.tsx (L70–L89)
const filteredEmployees = useMemo(() => {
  if (!searchTerm.trim()) return employees
  const normalize = (val: unknown) =>
    String(val ?? '''').normalize(''NFD'').replace(/\p{M}/gu, '''').replace(/đ/gi, ''d'').toLowerCase().trim()
  const term = normalize(searchTerm)
  return employees.filter(emp =>
    normalize(emp.full_name).includes(term) ||
    normalize(emp.employee_code).includes(term) ||
    normalize(emp.store_name).includes(term) ||
    String(emp.phone || '''').includes(term)
  )
}, [employees, searchTerm])', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_1', 'WILD', 'quiz', 1, 'Trong users.py, khi Quản trị viên thực hiện đặt lại mật khẩu (Reset Password), hệ thống áp dụng chính sách nào?', NULL, NULL, 'Đúng! DEFAULT_RESET_PASSWORD = "TechZone@2026" (được băm Bcrypt trước khi lưu và ghi Audit Log)!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đặt lại về hằng số DEFAULT_RESET_PASSWORD = "TechZone@2026", băm Bcrypt rồi ghi nhận vào audit_logs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Sinh chuỗi ngẫu nhiên 6 chữ số rồi lưu dạng văn bản thuần vào cột temp_password của bảng users', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đặt mật khẩu mới trùng với mã nhân viên (employee_code) và tự động đăng xuất toàn bộ hệ thống', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa bỏ bản ghi tài khoản cũ rồi tạo một user_id mới với vai trò mặc định là EMPLOYEE', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_2', 'WILD', 'quiz', 2, 'Endpoint GET /api/v1/users/linkable-employees được xây dựng để giải quyết yêu cầu CRUD nào?', NULL, NULL, 'Chuẩn ràng buộc 1-1! Kết hợp với component EmployeeSearchSelect hỗ trợ tìm kiếm không dấu tiếng Việt.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy toàn bộ danh sách nhân viên đã nghỉ việc để Quản trị viên xóa hẳn tài khoản lịch sử', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy danh sách các tài khoản ADMIN và DIRECTOR đang hoạt động để phân công duyệt phép 2 cấp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trả về các nhân viên đang làm việc và chưa gắn với tài khoản nào nhằm đảm bảo liên kết 1-1', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đồng bộ lại họ tên và ảnh đại diện từ bảng users sang toàn bộ hồ sơ nhân sự trong bảng employees', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_3', 'WILD', 'quiz', 3, 'Trong auth.py, API đổi mật khẩu (/change-password) dùng cơ chế khóa SQL nào để tránh xung đột cập nhật đồng thời?', NULL, NULL, 'Chính xác! SELECT ... FOR UPDATE khóa dòng user trong transaction khi xác thực mật khẩu cũ và cập nhật hash mới!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Sử dụng LOCK TABLE users IN ACCESS EXCLUSIVE MODE khóa toàn bộ bảng tài khoản', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Sử dụng SELECT ... FOR UPDATE để khóa đúng dòng user đang đổi mật khẩu trong transaction', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Sử dụng pg_advisory_xact_lock trên toàn bộ chi nhánh của nhân viên đang gửi yêu cầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không cần khóa ở tầng DB mà chỉ vô hiệu hóa nút bấm ở Frontend bằng biến trạng thái loading', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Hoàn thiện quy tắc Soft Delete khi user đã có dữ liệu tham chiếu lịch sử!', 'if total_refs > 0:
  # Soft Delete bảo toàn khóa ngoại
  UPDATE users SET is_active = FALSE WHERE user_id = :uid', NULL, 'Xuất sắc! Bạn đã nắm chắc nhánh Soft Delete trong <code>users.py</code>!', 'Nhớ logic Smart Delete 2 nhánh trong <code>users.py</code>: đếm <code>total_refs</code> trên 4 bảng lịch sử; nếu <code>&gt; 0</code> thì Soft Delete (<code>is_active = FALSE</code>), chỉ khi <code>= 0</code> mới cho Hard Delete!', '{"blanks":["total_refs","is_active"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_5', 'WILD', 'quiz', 5, 'Khi Quản trị viên thực hiện Sửa tài khoản (PUT /api/v1/users/{id}) trong users.py, hệ thống có hai chốt chặn tự bảo vệ nào?', NULL, NULL, 'Quá chắc nghiệp vụ! Chống tự khóa và tự gỡ quyền ADMIN tránh tình huống hệ thống mất sạch quản trị viên!', 'Đây là điểm cộng cực lớn khi cô hỏi về chức năng Sửa (Update) trong phần <code>CRUD 5 điểm</code>! Mở <code>users.py</code> xem ngay 2 chốt an toàn: kiểm tra <code>target_user_id == current_user["user_id"]</code> để chặn tự khóa (<code>is_active=False</code>) và chặn tự gỡ role <code>ADMIN</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không cho phép ADMIN tự khóa chính tài khoản mình đang đăng nhập và không cho tự gỡ quyền ADMIN của chính mình', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không cho phép đổi địa chỉ email nếu tài khoản đó đã từng tạo ít nhất một bản ghi trong bảng audit_logs', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không cho phép chỉnh sửa bất kỳ tài khoản nào thuộc vai trò HR_MANAGER hoặc DIRECTOR trong giờ hành chính', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bắt buộc phải nhập lại mật khẩu hiện tại của nhân viên bị sửa mới cho phép cập nhật vai trò mới trong user_roles', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w4_6', 'WILD', 'quiz', 6, 'Trong audit_logs.py và UserAccessPage.tsx, dữ liệu Nhật ký kiểm toán được truy xuất theo cơ chế nào để tránh quá tải khi log lớn?', NULL, NULL, 'Chuẩn hiệu năng thực tế! Kết hợp phân trang ở audit_logs.py giúp trang quản trị luôn mượt mà.', 'Nhớ phân biệt rõ: bảng <code>users</code> ít dòng nên lọc nhanh client-side bằng <code>useMemo</code> ở <code>UserAccessPage.tsx</code>, còn <code>audit_logs.py</code> tăng trưởng liên tục theo thời gian nên bắt buộc dùng phân trang & lọc phía Server!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tải toàn bộ hàng chục nghìn dòng audit_logs trong một lần gọi GET duy nhất rồi lưu vào biến state của trình duyệt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Áp dụng phân trang phía máy chủ (LIMIT/OFFSET hoặc page/page_size) kèm bộ lọc theo hành động, đối tượng và thời gian', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ lưu lại tối đa 50 dòng log mới nhất trong bảng audit_logs và tự động xóa vĩnh viễn các dòng log cũ hơn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tách mỗi loại hành động CREATE, UPDATE, DELETE thành 3 cơ sở dữ liệu PostgreSQL riêng biệt khác nhau', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_1', 'BOSS', 'quiz', 1, 'Trong luồng Thêm tài khoản (POST /api/v1/users — CRUD 5 điểm), Backend thực hiện kiểm tra gì trước khi INSERT?', NULL, NULL, 'Chuẩn luồng CRUD 3 lớp! Đảm bảo toàn vẹn dữ liệu 1-1 và ghi đầy đủ Audit Log.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ kiểm tra username không rỗng ở Pydantic schema rồi INSERT thẳng vào bảng users để DB tự báo lỗi', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra quyền HR_MANAGER, tạo mật khẩu ngẫu nhiên và tự động gắn đồng thời cả 3 vai trò mặc định', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xác thực quyền ADMIN, kiểm trùng username/email, check employee_id 1-1, băm Bcrypt, gán 1 role và ghi audit_logs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra danh sách tài khoản trên Frontend bằng useMemo, nếu không trùng thì Backend bỏ qua bước kiểm tra DB', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_2', 'BOSS', 'quiz', 2, 'Khi duyệt đơn thôi việc nhân viên trong resignations.py, hệ thống xử lý tài khoản đăng nhập liên kết ra sao?', NULL, NULL, 'Tự động vô hiệu hóa tài khoản ngay lập tức — đúng nghiệp vụ doanh nghiệp!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển vai trò của tài khoản từ vai trò cũ xuống EMPLOYEE để vẫn vào xem được phiếu lương cũ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Thực hiện Hard Delete xóa hẳn dòng tài khoản trong bảng users và xóa luôn toàn bộ user_roles', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Giữ nguyên tài khoản hoạt động cho đến hết tháng hiện tại rồi mới để Quản trị viên tự khóa tay', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chạy UPDATE users SET is_active = FALSE để khóa đăng nhập ngay lập tức và ghi audit_logs', true);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_3', 'BOSS', 'quiz', 3, 'Trong UserAccessPage.tsx (commit 2e02759), biến overlayMouseDownTargetRef được thêm vào để khắc phục lỗi UX nào?', NULL, NULL, 'Cực tinh tế! Chỉ đóng modal khi cả mousedown và click đều diễn ra trên chính backdrop.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ngăn đóng nhầm modal khi người dùng bôi đen chữ bên trong rồi kéo thả chuột ra ngoài nền backdrop', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động lưu nháp dữ liệu biểu mẫu vào localStorage khi người dùng vô tình bấm phím Escape', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ngăn gửi trùng hai request POST /users khi người dùng nhấn đúp nhanh vào nút xác nhận tạo tài khoản', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Theo dõi vị trí con trỏ chuột để tự động cuộn danh sách nhân viên trong dropdown EmployeeSearchSelect', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_4', 'BOSS', 'typing', 4, '⚔️ ĐÒN KẾT LIỄU BOSS: Gõ câu SQL đếm tổng tham chiếu lịch sử của :uid trên 4 bảng cho Smart Delete!', 'SELECT
  (SELECT COUNT(*) FROM contracts WHERE created_by = :uid OR activated_by = :uid OR terminated_by = :uid)
  + (SELECT COUNT(*) FROM resignation_requests WHERE created_by = :uid OR approved_by = :uid)
  + (SELECT COUNT(*) FROM overtime_requests WHERE created_by = :uid OR reviewed_by = :uid)
  + (SELECT COUNT(*) FROM payroll_manual_adjustments WHERE edited_by = :uid)
  AS total_refs;', 'SQL', 'Búa Hard-Delete vỡ tan! Bạn đã mở khóa Huy Hiệu Tài Khoản 🔑!', NULL, '{"mustHave":["COUNT","contracts","resignation_requests","overtime_requests","total_refs"],"hint":"Cộng 4 subquery COUNT(*) từ contracts, resignation_requests, overtime_requests, payroll_manual_adjustments AS total_refs;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_5';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 5, 'ZONE 5', 'Tháp Tuyết TCOW & Ma Trận', '📊 Thống Kê', 'snow', v_tid, 5, 'CHƯƠNG 5 • CỬA ẢI GÓI 70%–100%: THỐNG KÊ & MA TRẬN', 'Đây là phân hệ giá trị cao nhất do chính bạn xây dựng: Main-Subform (thiếu trừ 1đ), Lọc nâng cao AND/OR/NOT, 3 Ma trận Quý/Năm, LEFT JOIN LATERAL và TCOW 23.5%.', 'Vượt qua đủ 5/5 thử thách trên đỉnh tuyết để nắm chắc từng công thức bảo hiểm, câu SQL Pivot và kiến trúc xuất Excel đa sheet.', 'Hạ gục Rồng Ma Trận 4 Quý bằng câu SQL Pivot ≤ 10 dòng để chứng minh bạn sẵn sàng đăng ký Gói 100%!', 'Rồng Ma Trận 4 Quý', 'dragon', 'GẦM!! Viết nổi câu SQL Ma trận Chi nhánh × 4 Quý trong 10 dòng thì ta mới chịu thua!', 145, 175)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_5_1', 'Kiến Trúc Sư reports.py', false, 11, 5, '{"hair":"#0f172a","hairHi":"#38bdf8","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#7dd3fc","pants":"#1e293b","accent":"#ffffff","glasses":true}'::jsonb, 'Đây là phân hệ "nặng ký" nhất của cậu! Nhớ LATERAL, TCOW 23.5% và Excel đa sheet trước khi đấu Rồng 4 Quý!', 'LEFT JOIN LATERAL, TCOW 23.5% & Xuất Excel/A4', '
          • <strong>Point-in-time SQL:</strong> <code>/monthly-status</code> &amp; <code>/demographics</code> dùng <code>LEFT JOIN LATERAL (... ORDER BY ACTIVE→TERMINATED LIMIT 1)</code> lấy đúng 1 HĐ cho mỗi NV.<br>
          • <strong>TCOW (/payroll-fund):</strong> <code>TCOW = Gross + 23.5% DN đóng</code> (17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ), cảnh báo khi ≥ 95% <code>budget_cap</code>.<br>
          • <strong>Excel &amp; In A4:</strong> <code>create_multisheet_excel</code> (4 sheet Overview, 2 sheet TCOW), <code>vietnamese_number.py</code> đọc tiền chữ.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_5_2', 'Nghệ Nhân Main-Subform', false, 16, 17, '{"hair":"#065f46","hairHi":"#34d399","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Nhớ 3 Ma trận Quý/Năm, Main-Subform (thiếu -1đ!) và câu SQL Pivot 4 Quý bằng FILTER nhé!', 'Main-Subform, Lọc AND/OR/NOT & SQL Ma Trận 4 Quý', '
          • <strong>Main-Subform (ReportsPage.tsx):</strong> Trái = Biểu đồ/Ma trận Quý-Năm; bấm vào trượt ngang panel Subform bên phải hiển thị N bản ghi con + bộ lọc <code>AND/OR/NOT/&gt;/&gt;=</code>.<br>
          • <strong>3 Ma trận Quý/Năm:</strong> <code>/matrix/quarterly-payroll</code>, <code>/matrix/by-store</code>, <code>/matrix/by-employee</code>.<br>
          • <strong>Bí kíp SQL Pivot 4 Quý:</strong> <code>SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''01'',''02'',''03''))</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Băng Tinh Pivot', 'frost_pivot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sói Lệch 23.5%', 'burden_wolf', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Chim Cánh Cụt View Cũ', 'view_penguin', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'reports.py', 'reports.py', 'backend/app/api/v1/endpoints/reports.py (2.236 dòng • 16 Endpoints)', 'REPORTS & TCOW', '<strong>Trái tim phân hệ Báo cáo của Thông:</strong> (1) Dùng <code>LEFT JOIN LATERAL</code> trên <code>contracts</code> cho thống kê point-in-time chính xác 100%; (2) Tính <strong>TCOW = Gross + 23.5% DN đóng</strong> &amp; cảnh báo ≥ 95% <code>budget_cap</code>; (3) Ghi đè <code>store_id</code> ở Backend chống Store Manager xem trộm chi nhánh khác; (4) 3 API Ma trận Quý/Năm; (5) Dùng Bind Parameters chống SQL Injection.', '# backend/app/api/v1/endpoints/reports.py
# 1. LEFT JOIN LATERAL lấy đúng 1 hợp đồng ưu tiên (ACTIVE -> TERMINATED -> mới nhất)
LEFT JOIN LATERAL (
    SELECT basic_salary, status AS contract_status, termination_reason
    FROM contracts c_sub
    WHERE c_sub.employee_id = e.employee_id
    ORDER BY CASE WHEN c_sub.status = ''ACTIVE'' THEN 0
                  WHEN c_sub.status = ''TERMINATED'' THEN 1 ELSE 2 END,
             c_sub.start_date DESC
    LIMIT 1
) c ON TRUE

# 2. Server-side Data Scoping cho Cửa hàng trưởng (L732)
if "STORE_MANAGER" in user_roles and not any(r in ("DIRECTOR", "HR_MANAGER") for r in user_roles):
    store_id = current_user.get("store_id")  # Luôn ghi đè, không tin URL client!

# 3. Tính Tổng Chi Phí Nhân Sự Toàn Phần TCOW + Cảnh báo Ngân sách (L815–L919)
emp_burden = round(ins_base * 0.235, 2)       # 17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ
tcow = round(gross + emp_burden, 2)
budget_used_percent = round((total_tcow / budget_cap_val) * 100.0, 2)
is_budget_warning = budget_used_percent >= 95.0

# 4. 3 API Ma trận 2 chiều Quý/Năm (L1814–L2234):
# - GET /api/v1/reports/matrix/quarterly-payroll?year=2026
# - GET /api/v1/reports/matrix/by-store?year=2026
# - GET /api/v1/reports/matrix/by-employee?year=2026', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'excel_exporter.py', 'excel_exporter.py', 'backend/app/core/excel_exporter.py (L6–L422)', 'EXCEL EXPORT', '<strong>Xuất Excel chuyên nghiệp bằng OpenPyXL:</strong> Hỗ trợ xuất 1 sheet (<code>create_styled_excel</code>) và đa sheet (<code>create_multisheet_excel</code>: 4 sheet cho Overview, 2 sheet cho TCOW), tự căn độ rộng cột chống <code>###</code>, freeze panes, zebra striping, format tiền <code>#,##0 "đ"</code>, dòng Tổng cộng viền kép, và sheet ẩn <code>_TZ_META</code>.', '# backend/app/core/excel_exporter.py (L239–L422)
def create_multisheet_excel(sheets: List[Dict[str, Any]], company_name: Optional[str] = None) -> io.BytesIO:
    wb = Workbook()
    for s in sheets:
        ws = wb.create_sheet(title=s["sheet_name"][:30])
        # Header công ty, tiêu đề in hoa, bảng dữ liệu Zebra striping
        # Định dạng tiền tệ: cell.number_format = ''#,##0 "đ"''
        # Dòng TỔNG CỘNG với DOUBLE_BOTTOM_BORDER
        # Freeze Panes (ws.freeze_panes = "C6") & Auto-fit column widths (13..48)
    output = io.BytesIO()
    wb.save(output)
    output.seek(0)
    return output', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'ReportsPage.tsx', 'ReportsPage.tsx', 'frontend-web/src/pages/ReportsPage.tsx (3.364 dòng • 4 Tabs + Main-Subform)', 'FRONTEND UI', '<strong>Màn hình điều hành trọng điểm (Yêu cầu #4 Main-Subform &amp; #6 Thống kê Quý/Tháng/Năm):</strong> Gồm 4 Tab (<code>demographics</code>, <code>payroll</code>, <code>attendance</code>, <code>matrix</code>), biểu đồ Recharts, panel <strong>Subform trượt ngang</strong> giữ nguyên ngữ cảnh Master bên trái, cache RAM <code>payrollsCacheRef</code> mở Subform 0ms, tích hợp lọc nâng cao &amp; xuất CSV/Excel/In A4.', '// frontend-web/src/pages/ReportsPage.tsx (L66, L358–L425)
type ReportTab = ''demographics'' | ''payroll'' | ''attendance'' | ''matrix''

export function ReportsPage({ user }: ReportsPageProps) {
  const [activeTab, setActiveTab] = useState<ReportTab>(''demographics'')

  // State kiến trúc Main - Subform (Master - Detail side-by-side)
  const [isSubformOpen, setIsSubformOpen] = useState<boolean>(false)
  const [subformConfig, setSubformConfig] = useState<SubformConfig>({ ... })
  const [subformConditions, setSubformConditions] = useState<SearchCondition[]>([])
  const [subformMatchMode, setSubformMatchMode] = useState<''AND'' | ''OR''>(''AND'')

  // State Tab 4: 3 Ma trận thống kê 2 chiều Quý/Năm
  const [matrixYear, setMatrixYear] = useState<number>(() => new Date().getFullYear())
  const [matrixViewMode, setMatrixViewMode] = useState<''payroll'' | ''store'' | ''employee''>(''payroll'')

  // Mở Subform trượt ngang khi click vào Biểu đồ / Chi nhánh / Ô Ma trận Quý-Năm
  const openSubform = (config) => {
    setSubformConfig(config)
    setSubformConditions([])
    setIsSubformOpen(true)
  }
}', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'AdvancedSearchModal.tsx', 'AdvancedSearchModal.tsx', 'frontend-web/src/components/common/AdvancedSearchModal.tsx (L93–L182)', 'QUERY BUILDER', '<strong>Động cơ Tìm kiếm nâng cao (Yêu cầu #5 của cô):</strong> Hỗ trợ 4 kiểu dữ liệu (<code>number</code>, <code>date</code>, <code>string</code>, <code>select</code>), 10 toán tử quan hệ (<code>=, !=, &gt;, &lt;, &gt;=, &lt;=, CONTAINS...</code>), cờ phủ định <code>isNot</code> (NOT) và nối logic <code>AND / OR</code> từ trái sang phải.', '// frontend-web/src/components/common/AdvancedSearchModal.tsx (L93–L182)
export function evaluateAdvancedSearch<T>(item: T, conditions: SearchCondition[], fieldsConfig: SearchFieldConfig[]): boolean {
  const valid = conditions.filter(c => String(c.value ?? '''').trim() !== '''');
  if (!valid.length) return true;
  const fieldMap = new Map(fieldsConfig.map(f => [f.key, f]));

  const evaluateSingle = (cond: SearchCondition): boolean => {
    const type = fieldMap.get(cond.fieldKey)?.type || ''string'';
    const rawVal = (item as any)[cond.fieldKey];
    let res = false;
    if (type === ''number'') {
      const a = Number(rawVal), b = Number(cond.value);
      res = cond.operator === ''>'' ? a > b : cond.operator === ''>='' ? a >= b
          : cond.operator === ''<'' ? a < b : cond.operator === ''<='' ? a <= b
          : cond.operator === ''!='' ? a !== b : a === b;
    } else { /* date / string CONTAINS, STARTS_WITH... */ }
    return cond.isNot ? !res : res; // Phép toán NOT phủ định
  };

  let finalResult = evaluateSingle(valid[0]);
  for (let i = 1; i < valid.length; i++) {
    const cur = evaluateSingle(valid[i]);
    finalResult = valid[i].logic === ''OR'' ? (finalResult || cur) : (finalResult && cur);
  }
  return finalResult;
}', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_1', 'WILD', 'quiz', 1, 'Tỷ lệ 23.5% chi phí doanh nghiệp đóng thêm trong công thức TCOW (/reports/payroll-fund) gồm 4 cấu phần nào?', NULL, NULL, 'Chính xác tuyệt đối! 17.5 + 3 + 1 + 2 = 23.5% trên nền lương đóng BH (insurance_base)!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '10.5% BHXH + 8% BHYT + 3% BHTN + 2% thuế TNCN khấu trừ tại nguồn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '17.5% BHXH + 3% BHYT + 1% BHTN + 2% Kinh phí Công đoàn (KPCĐ)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '15% BHXH + 4.5% BHYT + 2% BHTN + 2% quỹ thưởng doanh số quý', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '8% BHXH + 1.5% BHYT + 1% BHTN + 13% phụ cấp trách nhiệm chi nhánh', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_2', 'WILD', 'quiz', 2, 'Vì sao /reports/monthly-status và /demographics dùng LEFT JOIN LATERAL (... LIMIT 1) thay vì LEFT JOIN thường hoặc View cũ?', NULL, NULL, 'Chuẩn point-in-time analytics! Không bao giờ bị đếm trùng 1 người có 2 hợp đồng!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL không cho phép sử dụng hàm tổng hợp COUNT cùng với View trên Supabase', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì LEFT JOIN LATERAL giúp tự động sắp xếp bảng chữ cái theo tên chi nhánh nhanh hơn ORDER BY', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để chọn đúng duy nhất 1 hợp đồng ưu tiên (ACTIVE → TERMINATED) tại thời điểm báo cáo, tránh nhân đôi nhân viên', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì LEFT JOIN thường chỉ ghép được tối đa 2 bảng còn LATERAL cho phép ghép đồng thời nhiều bảng hơn', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_3', 'WILD', 'quiz', 3, 'Trong bộ tiêu chí chấm của cô, màn hình Main-Subform (Master-Detail) trên ReportsPage.tsx hoạt động thế nào và quan trọng ra sao?', NULL, NULL, 'Đúng! ReportsPage.tsx đã có giao diện Main-Subform rõ ràng: bấm thanh biểu đồ/dòng ma trận bên trái → trượt panel chi tiết N nhân sự bên phải!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ là yêu cầu cộng điểm khuyến khích; bấm nút xuất Excel sẽ tự mở một tab trình duyệt mới', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Là yêu cầu bắt buộc (thiếu trừ 1 điểm); chọn thanh biểu đồ/ma trận bên trái để trượt panel danh sách con bên phải', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Là tính năng chỉ áp dụng cho màn hình đăng nhập để tách biểu mẫu nhập mật khẩu và đặt lại mật khẩu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Là cách gọi khác của thanh điều hướng Sidebar nằm bên trái khi chuyển qua lại giữa các trang quản lý', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Điền mệnh đề PostgreSQL dùng để Pivot tổng lương Quý 1 trong 1 dòng SQL!', 'SUM(p.net_salary) FILTER (
  WHERE RIGHT(p.salary_period, 2) IN (''01'',''02'',''03'')
) AS q1_net', NULL, 'Phá vỡ thành công! Bạn đã thuộc cú pháp Pivot gọn nhất trong <code>reports.py</code>!', 'Khi cô yêu cầu gõ SQL thống kê theo Quý trong ≤ 10 dòng, dùng <code>SUM(...) FILTER (WHERE RIGHT(salary_period, 2) IN (...))</code> ngắn gọn và sạch hơn rất nhiều so với viết 4 nhánh <code>CASE WHEN</code>!', '{"blanks":["FILTER","RIGHT"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_5', 'WILD', 'quiz', 5, 'Trong excel_exporter.py, hàm create_multisheet_excel() xử lý xuất báo cáo Báo Cáo Tổng Quan và Quỹ Lương TCOW như thế nào?', NULL, NULL, 'Chuẩn xuất báo cáo chuyên nghiệp! Streaming từ BytesIO không để lại file rác trên ổ đĩa server.', 'Mở ngay <code>excel_exporter.py</code> để nhớ kỹ 3 từ khóa ghi điểm: <code>openpyxl</code> + <code>BytesIO</code> (tạo trong RAM không lưu rác ổ cứng) + <code>StreamingResponse</code> trả về qua <code>api.getBlob()</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ghi toàn bộ dữ liệu ra định dạng CSV thô không có định dạng rồi đổi đuôi tệp thành .xlsx trước khi trả về', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Dùng openpyxl tạo workbook nhiều sheet có định dạng tiêu đề, độ rộng cột, định dạng tiền tệ rồi stream qua BytesIO', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chụp ảnh màn hình các biểu đồ trên trình duyệt React rồi chèn hình ảnh tĩnh vào từng trang tính của file Excel', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu tạm file Excel ra ổ đĩa C:\ của máy chủ Backend rồi trả về đường dẫn tệp cục bộ cho trình duyệt tự mở', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w5_6', 'WILD', 'quiz', 6, 'Bộ lọc tìm kiếm nâng cao trong AdvancedSearchModal.tsx đáp ứng yêu cầu #5 của cô bằng tổ hợp toán tử nào?', NULL, NULL, 'Chuẩn yêu cầu #5 của cô! Có cả AND, OR, NOT và phép so sánh > / >= đánh giá tuần tự bằng reduce().', 'Nhớ kiểm tra lại <code>AdvancedSearchModal.tsx</code>! Khi cô kiểm tra Yêu cầu #5, bạn phải demo tạo ít nhất 2 dòng điều kiện nối bằng <code>AND/OR</code>, bật công tắc <code>NOT</code> và chọn phép so sánh <code>&gt;</code> hoặc <code>&gt;=</code> ngay trên Subform của <code>ReportsPage.tsx</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ hỗ trợ tìm kiếm gần đúng theo một từ khóa họ tên duy nhất bằng hàm includes() không phân biệt hoa thường', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép ghép nhiều điều kiện động với tổ hợp logic AND / OR, phủ định NOT và so sánh số học > / >=', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép lọc theo đúng hai tiêu chí cố định là phòng ban và trạng thái hợp đồng trên thanh công cụ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bắt buộc người dùng tự gõ trực tiếp mệnh đề SQL WHERE vào ô văn bản rồi gửi nguyên chuỗi xuống PostgreSQL', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_1', 'BOSS', 'quiz', 1, 'Công thức tính Tổng Chi Phí Nhân Sự — TCOW (Total Cost of Workforce) trong /reports/payroll-fund được xác định thế nào?', NULL, NULL, 'Chính xác! TCOW = Gross + 23.5% DN đóng (17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ)!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy tổng lương thực lĩnh (Net) cộng với toàn bộ thưởng hoa hồng và trừ đi các khoản phạt đi muộn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy tổng thu nhập gộp (Gross) trừ đi 10.5% phần bảo hiểm người lao động tự đóng hàng tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy tổng thu nhập gộp (Gross) cộng thêm 23.5% chi phí bảo hiểm và KPCĐ phần doanh nghiệp đóng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy lương cơ bản theo hợp đồng nhân với số ngày công chuẩn rồi cộng phụ cấp ăn trưa cố định', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_2', 'BOSS', 'cloze', 2, '🧩 NIỆM CHÚ LỌC NÂNG CAO: Hoàn thiện hàm evalConditions (AND/OR/NOT/>/>=)!', 'function evalConditions(item, conds) {
  const check = (c) => {
    const a = Number(item[c.fieldKey]), b = Number(c.value);
    const ok = c.op === ''>='' ? a >= b : a > b;
    return c.isNot ? !ok : ok;
  };
  return conds.slice(1).reduce((res, c) =>
    c.logic === ''OR'' ? (res || check(c)) : (res && check(c)), check(conds[0])
  );
}', NULL, 'Chuẩn Yêu cầu #5 của cô về tìm kiếm nâng cao đa điều kiện!', NULL, '{"blanks":["Number",">=","isNot","reduce","OR"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_3', 'BOSS', 'typing', 3, '🐉 ĐÒN KẾT LIỄU RỒNG (GÓI 100%): Gõ câu SQL Ma trận Quỹ lương Net theo Chi nhánh × 4 Quý & Cả Năm :year (≤ 10 dòng)!', 'SELECT COALESCE(s.store_name, ''Văn phòng chính'') AS store_name,
       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''01'',''02'',''03'')), 0) AS q1_net,
       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''04'',''05'',''06'')), 0) AS q2_net,
       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''07'',''08'',''09'')), 0) AS q3_net,
       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''10'',''11'',''12'')), 0) AS q4_net,
       COALESCE(SUM(p.net_salary), 0) AS total_year_net
FROM payrolls p
JOIN employees e ON p.employee_id = e.employee_id
LEFT JOIN stores s ON e.store_id = s.store_id
WHERE p.salary_period LIKE :year || ''-%''
GROUP BY s.store_id, s.store_name ORDER BY total_year_net DESC;', 'SQL', 'HẠ GỤC RỒNG 4 QUÝ! Bạn nhận được Huy Hiệu Thống Kê 📊 — Tiến tới Hội Trường Chung Kết Tuần 15!', NULL, '{"mustHave":["SUM","FILTER","RIGHT","LIKE","GROUP BY"],"hint":"Pivot 4 quý bằng SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN (''01'',''02'',''03'')) ... WHERE p.salary_period LIKE :year || ''-%'' GROUP BY ...","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'thong_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_6';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 6, 'FINAL', 'Hội Trường Chung Kết Tuần 15', '👑 Gói 100%', 'final', v_tid, 5, 'CHƯƠNG CUỐI • PHÒNG CHẤM ĐỒ ÁN TUẦN 15', 'Ngày bảo vệ chính thức đã đến! Mỗi thành viên đặt laptop thành 1 hàng ngang. Cô sẽ kiểm tra trực tiếp DB Local, gài bẫy SQL Injection, hỏi chéo phần đồng đội và yêu cầu gõ tay hàm thống kê Gói 100%.', 'Vượt qua đủ 5/5 câu hỏi xoáy trong vườn vàng để vững tâm lý, nhớ quy chế Gói 0/50/70/100 và cover trọn phần Hải – Bảo – Kiên.', 'Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để hoàn tất hành trình và bước vào phòng thi với sự tự tin tuyệt đối!', 'CÔ GIÁO CHẤM ĐỒ ÁN', 'lecturer', 'Mở laptop lên! DB local có chưa? Trả lời câu gài bẫy rồi gõ Top 5 nhân viên lương Net cao nhất năm cho cô xem!', 300, 350)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_6_1', 'Mentor Vấn Đáp', false, 10, 4, '{"hair":"#78350f","hairHi":"#facc15","coat":"#ca8a04","coatSh":"#854d0e","coatHi":"#fde047","pants":"#1e293b","accent":"#ffffff","glasses":true}'::jsonb, 'Tới phòng chấm rồi! Cô sẽ đi tới từng laptop ngồi hàng ngang. Hãy thuộc 2 câu gài bẫy kinh điển trước khi gặp Cô!', 'Bí kíp vượt ải Cô Giáo (Ngồi hàng ngang 1 laptop)', '
          • <strong>Báo cáo mở đầu:</strong> Kể rõ <strong>4 phần việc thực tế</strong> (Backend/RBAC, User/Smart Delete, Reports/TCOW/Ma trận, Main-Subform/Advanced Search) — không chỉ nói %!<br>
          • <strong>Gài bẫy SQL Injection f-string:</strong> Giá trị user (<code>:period, :store_id, :year</code>) đều qua <strong>Bind Parameters</strong>; f-string chỉ ghép hằng chuỗi cố định của server.<br>
          • <strong>Chống Store Manager xem trộm chi nhánh khác:</strong> Backend tự ghi đè <code>store_id = current_user["store_id"]</code>!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'npc_6_2', 'Đồng Đội (Hải•Bảo•Kiên)', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#60a5fa","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#1e293b","accent":"#38bdf8"}'::jsonb, 'Để cậu cover tốt cho Gói 70%–100%, bọn tớ tóm tắt nhanh các phần còn lại của nhóm nè!', 'Tổng quan toàn dự án (Cover cho Gói 70%–100%)', '
          • <strong>Hải:</strong> Hồ sơ Nhân sự, Hợp đồng &amp; Thăng chức (tự đổi role), AI HR Assistant (LangGraph + RAG <code>pgvector</code>), tách cổng <code>/admin</code>.<br>
          • <strong>Bảo:</strong> Nghỉ phép duyệt 2 cấp + No Self-Approval (<code>DIRECTOR</code>), Giao diện Bảng lương &amp; Động cơ 12 cấu phần (<code>sp_generate_monthly_payroll</code> + <code>pg_advisory_xact_lock</code>).<br>
          • <strong>Kiên:</strong> Phân ca &amp; Chấm công Mobile/Web (Geofence, Wi-Fi), Doanh số 3 ngành hàng &amp; Hoa hồng (<code>sp_calculate_monthly_commission</code>).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cú Mèo Hỏi Xoáy', 'exam_owl', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Rắn SQL Injection', 'sqli_cobra', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sư Tử Gói Zero', 'zero_lion', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'payrolls.py', 'payrolls.py', 'backend/app/api/v1/endpoints/payrolls.py (L54, L609, L1138–L1450, L3153)', 'PAYROLL & MOD-07', '<strong>Phần nền tảng Thông đóng góp trong Payroll:</strong> (1) Khóa phân tán <code>pg_advisory_xact_lock</code> chống 2 HR bấm chốt lương cùng lúc; (2) Gọi Stored Procedure <code>sp_generate_monthly_payroll</code> bẻ 12 cấu phần lương; (3) CRUD Dự án &amp; Thành viên hưởng phụ cấp dự án (MOD-07); (4) Đọc lương thực nhận thành chữ tiếng Việt (<code>currency_to_vietnamese_words</code>) cho phiếu lương A4.', '# backend/app/api/v1/endpoints/payrolls.py (Các phần cốt lõi Thông xây nền)
# 1. Khóa phân tán chống chạy chốt lương đồng thời cho cùng 1 kỳ (L54)
await db.execute(text("SELECT pg_advisory_xact_lock(hashtext(:key))"), {"key": f"payroll:{period}"})

# 2. Kích hoạt Stored Procedure tính 12 cấu phần lương toàn chuỗi (L609)
await db.execute(text("CALL sp_generate_monthly_payroll(:period, :hr_id, :eid)"),
                 {"period": period, "hr_id": hr_id, "eid": employee_id})

# 3. Đọc số tiền thực nhận thành chữ tiếng Việt trên Phiếu lương A4 (L3153)
net_in_words = currency_to_vietnamese_words(float(row["net_salary"] or 0))

# 4. CRUD Dự án mở rộng điểm bán & Phụ cấp dự án (MOD-07, L1138–L1450):
# - GET/POST/PUT/DELETE /api/v1/payrolls/projects
# - POST/PUT/DELETE     /api/v1/payrolls/projects/{id}/members', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'vietnamese_number.py', 'vietnamese_number.py', 'backend/app/core/vietnamese_number.py (L3–L69)', 'PAYSLIP A4', '<strong>Thuật toán đọc tiền thành chữ tiếng Việt chuẩn kế toán:</strong> Tách số thành từng cụm 3 chữ số (nghìn, triệu, tỷ), xử lý chính xác các quy tắc ngữ âm khó như "mốt" (21), "lăm" (15, 25), "lẻ" (105) để in dòng <em>"Bằng chữ: ..."</em> trên phiếu lương A4.', '# backend/app/core/vietnamese_number.py (L6–L37)
def _read_three_digits(n: int, show_zero_hundred: bool = False) -> str:
    hundred, ten, unit = n // 100, (n % 100) // 10, n % 10
    res = []
    if hundred > 0 or show_zero_hundred:
        res.append(f"{DIGIT_NAMES[hundred]} trăm")
    if ten > 1:
        res.append(f"{DIGIT_NAMES[ten]} mươi")
        if unit == 1: res.append("mốt")
        elif unit == 5: res.append("lăm")
        elif unit > 0: res.append(DIGIT_NAMES[unit])
    elif ten == 1:
        res.append("mười")
        if unit == 5: res.append("lăm")
        elif unit > 0: res.append(DIGIT_NAMES[unit])
    elif ten == 0 and (hundred > 0 or show_zero_hundred) and unit > 0:
        res.append(f"lẻ {DIGIT_NAMES[unit]}")
    return " ".join(res)', '', false, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_1', 'WILD', 'quiz', 1, 'Theo quy chế chấm Gói điểm của cô, chuyện gì xảy ra nếu đăng ký Gói 70% hoặc 100% nhưng không gõ được đoạn code yêu cầu?', NULL, NULL, 'Rất tỉnh táo! Vì vậy phải luyện tay gõ nhuần nhuyễn các câu ≤10 dòng trước khi đăng ký Gói 100%!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Được tự động hạ xuống Gói 50% miễn là vẫn giải thích miệng được chức năng thêm sửa xóa', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bị rớt trực tiếp xuống Gói Zero (0 điểm quá trình) nên phải luyện gõ chắc tay trước khi đăng ký', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ bị trừ 1 điểm vào tổng điểm thi cuối kỳ và vẫn giữ nguyên phần điểm thực hành của nhóm', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Được phép đổi sang một câu hỏi lý thuyết khác nhẹ hơn trong bộ 12 câu hỏi chung của lớp', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_2', 'WILD', 'quiz', 2, 'Cơ chế nào trong sp_generate_monthly_payroll ngăn 2 HR bấm "Chốt lương" cùng lúc gây trùng bảng lương?', NULL, NULL, 'Quá xuất sắc! Trả lời được câu cover phần Bảo là ghi điểm cực mạnh cho Gói 100%!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tạm thời khóa đăng nhập toàn bộ tài khoản HR_MANAGER khác trong lúc quá trình tính lương đang chạy', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Dùng khóa giao dịch pg_advisory_xact_lock kết hợp ràng buộc UNIQUE (employee_id, salary_period)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ dựa vào trạng thái nút bấm disabled trên React Frontend và lưu cờ kiểm tra trong sessionStorage', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chạy lệnh DELETE xóa sạch toàn bộ bảng payrolls trước rồi mới tính lại từ đầu mỗi lần bấm', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_3', 'WILD', 'quiz', 3, 'Tệp vietnamese_number.py trong backend/app/core/ đảm nhiệm chức năng nghiệp vụ nào trong hệ thống?', NULL, NULL, 'Chuẩn xác! In phiếu lương A4 chính quy trong payrolls.py cần đọc số tiền bằng chữ tiếng Việt chính xác.', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển đổi chuỗi tiếng Việt có dấu thành không dấu để phục vụ bộ lọc tìm kiếm nhân viên', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Định dạng ngày tháng theo chuẩn dd/MM/yyyy và chuyển đổi múi giờ sang Asia/Ho_Chi_Minh', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển đổi số tiền lương thành chuỗi chữ tiếng Việt chuẩn để in Phiếu Lương khổ A4 chính quy', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra định dạng số điện thoại 10 chữ số và mã căn cước công dân trong hồ sơ nhân viên', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_4', 'WILD', 'cloze', 4, '🌿 QUÁI BỤI CỎ: Điền cơ chế chống Store Manager sửa store_id xem trộm chi nhánh khác!', 'if "STORE_MANAGER" in roles:
  store_id = current_user["store_id"]', NULL, 'Xuất sắc! Bạn đã nắm chắc Server-side Data Scoping trong <code>reports.py</code>!', 'Nhớ câu thần chú khi cô hỏi bảo mật theo chi nhánh: không bao giờ tin <code>store_id</code> từ client gửi lên đối với <code>STORE_MANAGER</code> — Backend luôn tự ghi đè <code>store_id = current_user["store_id"]</code>!', '{"blanks":["STORE_MANAGER","current_user"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_5', 'WILD', 'quiz', 5, 'Nếu cô hỏi mở đầu "Em hãy trình bày phần việc em phụ trách trong nhóm", cách trả lời nào ghi điểm cao nhất?', NULL, NULL, 'Tuyệt vời! Nêu rõ 4 phân hệ cụ thể của mình ngay từ đầu giúp dẫn dắt cuộc vấn đáp vào đúng sân nhà!', 'Sai chiến thuật vấn đáp rồi! Cô rất ghét câu trả lời chung chung "em làm 25%". Hãy trình bày mạch lạc đúng 4 mảng bạn trực tiếp code (có thể đối chiếu trong <code>CRUD 5 điểm</code>, <code>deps.py</code>, <code>users.py</code>, <code>reports.py</code>, <code>ReportsPage.tsx</code>)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ báo ngắn gọn em đóng góp khoảng 25% đến 30% khối lượng code chung của cả nhóm rồi chờ cô hỏi tiếp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nêu rõ 4 trụ cột cụ thể: Kiến trúc Backend/RBAC, CRUD User & Smart Delete, Báo cáo TCOW/3 Ma trận, Main-Subform & Lọc nâng cao', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đọc thuộc lòng toàn bộ danh sách 60 tên bảng cơ sở dữ liệu theo thứ tự bảng chữ cái từ đầu đến cuối', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ mở giao diện đăng nhập và bảng lương của đồng đội để minh họa tổng quan trước khi nói tới phần của mình', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'w6_6', 'WILD', 'quiz', 6, 'Trước khi vào phòng chấm đồ án tuần 15, bước chuẩn bị bắt buộc nào trên laptop cá nhân giúp tránh rớt điểm ngay từ phút đầu?', NULL, NULL, 'Quá chuẩn kỷ luật phòng thi! DB Local + môi trường chạy mượt + mở sẵn file code là chìa khóa bình tĩnh!', 'Cô đã dặn rất gắt trong nội quy: bắt buộc tải & chạy sẵn <strong>DB Local</strong> trước ở nhà! Mất mạng hay lỗi Supabase giữa phòng chấm mà không có DB Local là mất luôn cơ hội demo!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cần mở sẵn bản web deploy trên internet bằng 4G điện thoại mà không cần cài PostgreSQL dưới máy cá nhân', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cài sẵn và kiểm tra DB Local (PostgreSQL + dữ liệu mẫu), mở sẵn Backend/Frontend chạy mượt và đánh dấu sẵn các file code chính', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa sạch toàn bộ dữ liệu thử nghiệm trong bảng payrolls và employees để DB thật trống trải cho dễ nhìn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nén toàn bộ mã nguồn vào một tệp ZIP trên Desktop và tắt hết các công cụ soạn thảo code để tiết kiệm pin', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_1', 'BOSS', 'quiz', 1, 'Cô gài bẫy: "Trong reports.py có dùng f-string nối {emp_store_filter} vào câu SQL, vậy API này có dính lỗi SQL Injection không?"', NULL, NULL, 'Trả lời cực kỳ bản lĩnh và chuẩn xác kỹ thuật!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Có nguy cơ cao vì bất kỳ câu SQL nào sử dụng f-string trong Python đều cho phép chèn mã độc thẳng vào truy vấn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không bị, vì SQLAlchemy Async tự động kiểm tra và xóa hết ký tự nháy đơn khỏi mọi chuỗi f-string trước khi chạy', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không bị, vì dữ liệu người dùng đều đi qua Bind Parameters (:period, :store_id); f-string chỉ nối hằng chuỗi cố định', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không bị, vì giao diện React Frontend đã lọc sẵn chỉ cho chọn chi nhánh từ danh sách dropdown cố định trên màn hình', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_2', 'BOSS', 'quiz', 2, 'Làm sao ngăn một STORE_MANAGER chi nhánh Q1 dùng Postman sửa tham số store_id=2 để xem trộm quỹ lương chi nhánh Q3?', NULL, NULL, 'Server-side Data Scoping — chuẩn mực bảo mật API!', NULL, '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ẩn ô chọn chi nhánh trên giao diện ReportsPage.tsx để người dùng không thể tự thay đổi store_id', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Backend kiểm tra vai trò từ JWT/DB rồi chủ động ghi đè store_id = current_user["store_id"] ở tầng server', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mã hóa tham số store_id bằng Base64 trước khi gửi qua query string để người dùng khó đoán mã số', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép gọi API báo cáo từ trình duyệt web bằng cách kiểm tra tiêu đề User-Agent và CORS', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_3', 'BOSS', 'cloze', 3, '🧩 CÔ KIỂM TRA NHANH: Hoàn thiện hàm tính TCOW 23.5% & cảnh báo 95% (Python)!', 'def calc_tcow(rows, budget_cap=1_250_000_000.0):
  gross = sum(float(r["gross_income"] or 0) for r in rows)
  burden = sum(round(float(r["insurance_base"] or 0) * 0.235, 2) for r in rows)
  tcow = round(gross + burden, 2)
  pct = round((tcow / budget_cap) * 100, 2) if budget_cap > 0 else 0
  return {"tcow": tcow, "pct": pct, "is_warning": pct >= 95.0}', NULL, 'Rất tốt! Cô đã gật đầu hài lòng — còn đòn cuối Gói 100%!', NULL, '{"blanks":["sum","0.235","budget_cap","95.0"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_4', 'BOSS', 'typing', 4, '🎓 THỬ THÁCH CHỐT HẠ GÓI 100%: Gõ SQL lấy Top 5 Nhân viên có tổng lương thực lĩnh (Net) cao nhất năm :year (≤ 9 dòng)!', 'SELECT e.employee_code, e.full_name,
       COALESCE(s.store_name, ''Văn phòng chính'') AS store_name,
       COUNT(p.payroll_id) AS paid_months,
       COALESCE(SUM(p.net_salary), 0) AS total_net
FROM payrolls p
JOIN employees e ON p.employee_id = e.employee_id
LEFT JOIN stores s ON e.store_id = s.store_id
WHERE p.salary_period LIKE :year || ''-%''
GROUP BY e.employee_id, e.employee_code, e.full_name, s.store_name
ORDER BY total_net DESC LIMIT 5;', 'SQL', '🏆 CHÚC MỪNG VÔ ĐỊCH! Bạn đã hạ gục Final Boss Tuần 15 và giành trọn 6/6 Huy Hiệu Gói 100%!', NULL, '{"mustHave":["COUNT","SUM","LIKE","GROUP BY","LIMIT"],"hint":"SELECT e.employee_code, e.full_name, store_name, COUNT(p.payroll_id), SUM(p.net_salary) FROM payrolls JOIN employees LEFT JOIN stores WHERE salary_period LIKE :year || ''-%'' GROUP BY ... ORDER BY total_net DESC LIMIT 5;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;
-- ==================== COURSE: Lê Phan Nguyên Hải (hai_hrm) ====================
INSERT INTO courses (slug, title, member_name, mssv, subject_tag, description, visibility, invite_code) VALUES ('hai_hrm', 'Tuyến Hải — Nhân Sự, Hợp Đồng, Thăng Chức, /admin & AI Copilot', 'Lê Phan Nguyên Hải', '3121411081', 'SGU-HRM', '6 Vòng thực chiến bám sát 127+ commits của Hải: Catalog/Họ tên VN, Hợp đồng & PDF ReportLab, Thăng chức & Phụ lục bất biến, Thôi việc & DIRECTOR, Tách cổng /admin & Backup, AI LangGraph Self-RAG.', 'PUBLIC', 'HAI_HRM') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_1';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 1, 'ZONE 1', 'Làng Tổ Chức & Catalog', '🏛️ Tổ Chức', 'village', v_tid, 5, 'CHƯƠNG 1 (HẢI) • RÀNG BUỘC PHÒNG BAN – CHỨC VỤ & HỌ TÊN VN', 'Dữ liệu nhân sự cũ từng bị nhập nhầm chức vụ sai phòng ban và lưu ghép 2–3 chữ vào cột last_name. Nếu không chuẩn hóa bằng department_positions và catalog.py, phân quyền mặc định theo chức vụ sẽ sai lệch!', 'Hoàn thành 5/5 thử thách bụi cỏ về department_positions, default_role_id, tách họ tên 20261201 và kiểm tra lương ngoài khung.', 'Hạ Bóng Ma Hồ Sơ Lộn Xộn để bảo vệ nền tảng quản trị tổ chức sạch chuẩn 3NF!', 'Bóng Ma Hồ Sơ Lộn Xộn', 'ghost', 'Hù! Ta sẽ gán chức vụ Giám Đốc vào cửa hàng bán lẻ và để lương vượt khung mà không ai hay biết!', 90, 110)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_1_1', 'Kiến Trúc Sư Catalog', false, 10, 7, '{"hair":"#e2e8f0","hairHi":"#fff","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","accent":"#fde047","glasses":true}'::jsonb, 'Chào Hải! Nắm chắc bảng department_positions, positions.default_role_id và migration tách họ/tên tiếng Việt 20261201 nhé!', 'Catalog Phòng Ban–Chức Vụ & Tách Họ Tên Tiếng Việt', '• Bảng <code>hai_catalog</code> (<code>department_positions</code>) chặn gán chức vụ không thuộc phòng ban.<br>• <code>positions.default_role_id</code> quy định vai trò mặc định: <code>STORE_MGR→STORE_MANAGER</code>, <code>HR_DIR→HR_MANAGER</code>, <code>DIRECTOR→DIRECTOR</code>, <code>ADMIN_SYS→ADMIN</code>.<br>• <code>20261201_split_vietnamese_names.sql</code> tách <code>last_name</code> chỉ còn đúng 1 từ Họ.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_1_2', 'Quản Đốc Lương Khung', false, 14, 16, '{"hair":"#451a03","hairHi":"#b45309","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#38bdf8","pants":"#1e293b","accent":"#fff"}'::jsonb, 'Trong catalog.py, chú ý cách tính out_of_band_count và các chức vụ được bảo vệ PROTECTED_POSITION_CODES!', 'Bảo vệ Chức vụ Cốt lõi & Kiểm tra Lương Ngoài Khung', '• <code>PROTECTED_POSITION_CODES = ("DIRECTOR", "ADMIN_SYS", "STORE_MGR")</code> cấm sửa <code>default_role_code</code> hoặc vô hiệu hóa.<br>• <code>out_of_band_count</code> dùng <code>CROSS JOIN LATERAL fn_contract_effective_terms</code> để đếm nhân viên có lương thực tế nằm ngoài <code>[base_salary_min, base_salary_max]</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_1_shop', 'Chị Chủ Trà Sữa', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Ghé mua Trà Sữa & Khiên trước khi vào bụi cỏ nhé Hải!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Slime Sai Chức Vụ', 'bug_slime', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Dơi Tràn Khung Lương', 'pool_bat', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cóc Lệch Họ Tên', 'cors_toad', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_catalog', 'catalog.py & Department Positions', 'backend/app/api/v1/endpoints/catalog.py + migrations/20261130..20261202', 'Zone 1', '<strong>Ràng buộc Phòng ban–Chức vụ &amp; Tách Họ/Tên VN (Live 12/2026):</strong><br>
        • Bảng <code>department_positions(department_id, position_id)</code> khóa cặp hợp lệ khi tạo/chuyển nhân sự.<br>
        • <code>positions.default_role_id</code> gắn role mặc định (<code>STORE_MGR→STORE_MANAGER</code>, <code>HR_DIR→HR_MANAGER</code>, <code>DIRECTOR→DIRECTOR</code>, <code>ADMIN_SYS→ADMIN</code>).<br>
        • Migration <code>20261201_split_vietnamese_names.sql</code> chuẩn hóa <code>last_name</code> chỉ chứa đúng 1 từ Họ, còn Tên đệm + Tên nằm trong <code>first_name</code>.', 'async def _position_rows(db: AsyncSession, today: date, position_id: Optional[int] = None):
    rows = (await db.execute(text("""
        SELECT p.position_id, p.position_code, p.position_name, p.base_salary_min, p.base_salary_max,
               p.position_allowance, p.is_store_role, p.is_active, dr.role_code AS default_role_code,
               (SELECT count(*) FROM employees e
                  JOIN contracts c ON c.employee_id = e.employee_id AND c.status = ''ACTIVE''
                  CROSS JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, :today) t
                 WHERE e.position_id = p.position_id AND e.employment_status = ANY(:working)
                   AND ((p.base_salary_min IS NOT NULL AND t.basic_salary < p.base_salary_min)
                        OR (p.base_salary_max IS NOT NULL AND t.basic_salary > p.base_salary_max))) AS out_of_band_count
        FROM positions p JOIN roles dr ON dr.role_id = p.default_role_id
        ORDER BY p.is_active DESC, p.position_name
    """), {"working": list(WORKING_STATUSES), "today": today})).mappings().all()', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw1_1', 'WILD', 'quiz', 1, 'Bảng public.department_positions trong migration 20261130 có khóa chính và mục đích nghiệp vụ gì?', NULL, NULL, 'Chính xác! Ràng buộc M-N chuẩn 3NF ngăn gán nhầm chức vụ trái phòng ban.', 'Mở <code>hai_catalog</code>: bảng <code>department_positions</code> dùng khóa chính kép <code>(department_id, position_id)</code> với <code>ON DELETE CASCADE</code> để kiểm soát cặp Phòng ban – Chức vụ hợp lệ.', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khóa chính ghép (department_id, position_id) nhằm ràng buộc mỗi phòng ban chỉ gán được các chức vụ hợp lệ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khóa chính tự tăng serial cho phép một nhân viên giữ đồng thời nhiều phòng ban khác nhau trong cùng một tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu trữ lịch sử mức lương cơ bản của từng chức vụ theo từng năm để thay thế bảng contracts', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động đồng bộ danh sách phòng ban lên bộ nhớ trình duyệt mà không cần kiểm tra khóa ngoại ở DB', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw1_2', 'WILD', 'quiz', 2, 'Migration 20261201_split_vietnamese_names.sql xử lý dữ liệu họ tên trên bảng employees như thế nào?', NULL, NULL, 'Chuẩn dữ liệu tên tiếng Việt! Có cả khối DO $$ kiểm chứng không còn dòng last_name nhiều từ.', 'Lưu ý: <code>20261201_split_vietnamese_names.sql</code> dùng <code>split_part(btrim(last_name), '' '', 1)</code> giữ 1 từ Họ trong <code>last_name</code>, đẩy tên đệm sang <code>first_name</code> nên cột generated <code>full_name</code> vẫn giữ nguyên!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gộp toàn bộ last_name và first_name vào một cột văn bản duy nhất rồi xóa bỏ cột generated full_name', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tách sao cho last_name chỉ giữ đúng 1 từ Họ và chuyển phần Tên đệm + Tên sang first_name mà không làm đổi full_name', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển đổi toàn bộ họ tên nhân viên sang chữ không dấu tiếng Anh để phục vụ xuất hóa đơn điện tử', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động viết hoa toàn bộ chữ cái trong tên nhân viên và xóa bỏ mọi khoảng trắng thừa ở giữa tên', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw1_3', 'WILD', 'quiz', 3, 'Trong catalog.py, nhóm PROTECTED_POSITION_CODES gồm những mã chức vụ nào bị cấm đổi default_role_code hoặc khóa is_active?', NULL, NULL, 'Đúng! Bảo vệ 3 chức vụ xương sống DIRECTOR, ADMIN_SYS và STORE_MGR tránh phá vỡ luồng RBAC.', 'Kiểm tra lại <code>hai_catalog</code>: 3 mã bảo vệ cứng là <code>("DIRECTOR", "ADMIN_SYS", "STORE_MGR")</code> — kể cả DIRECTOR cũng không được tắt <code>is_active</code> hay đổi role mặc định của chúng!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm SALES_STAFF, TECH_STAFF và CASHIER vì đây là lực lượng bán hàng chiếm tỷ trọng lớn nhất chuỗi', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm DIRECTOR, ADMIN_SYS và STORE_MGR vì gắn trực tiếp với quyền quản trị lõi và vai trò cửa hàng trưởng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm HR_STAFF và SALES_LEAD để tránh làm gián đoạn quy trình nhập liệu doanh số bán lẻ cuối tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gồm toàn bộ tất cả các chức vụ đang có từ 1 nhân viên trở lên trong bảng employees', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw1_4', 'WILD', 'quiz', 4, 'Trong PUT /api/v1/catalog/positions/{id}/salary-band, vì sao cần khóa dòng bằng SELECT ... FOR UPDATE trước khi cập nhật?', NULL, NULL, 'Chuẩn transaction concurrency! Và chỉ DIRECTOR mới được sửa khung lương của chức vụ DIRECTOR.', 'Nhớ 2 điểm ăn tiền ở <code>catalog.py</code>: khóa dòng <code>FOR UPDATE</code> chống race condition + kiểm tra <code>min &lt;= max</code> + giới hạn quyền <code>DIRECTOR</code> khi sửa chức vụ Ban Giám Đốc.', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động tăng lương cho toàn bộ nhân viên đang giữ chức vụ đó ngay khi khung lương thay đổi', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tuần tự hóa cập nhật đồng thời, đảm bảo kiểm tra min <= max và ghi audit_logs nhất quán trong transaction', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tạm thời khóa đăng nhập toàn bộ tài khoản thuộc phòng nhân sự trong khi sửa khung lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL bắt buộc phải có FOR UPDATE trên mọi câu lệnh đọc bảng có khóa ngoại', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw1_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên bảng nối Phòng ban – Chức vụ và cột role mặc định trong positions!', 'SELECT p.position_code, dr.role_code
FROM positions p
JOIN roles dr ON dr.role_id = p.default_role_id
JOIN department_positions dp ON dp.position_id = p.position_id;', NULL, 'Tuyệt vời! Bạn đã nắm chắc cấu trúc Catalog mới nhất!', 'Xem lại <code>hai_catalog</code>: cột mới trên <code>positions</code> là <code>default_role_id</code> và bảng ánh xạ là <code>department_positions</code>.', '{"blanks":["default_role_id","department_positions"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_1', 'BOSS', 'quiz', 1, 'Trong catalog.py, cột out_of_band_count được tính dựa trên mức lương nào của nhân viên?', NULL, NULL, 'Chuẩn xác! Luôn dùng fn_contract_effective_terms để phản ánh đúng lương sau thăng chức/điều chỉnh!', 'Xem ngay snippet <code>hai_catalog</code>: dùng <code>CROSS JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, :today) t</code> để kiểm tra lương thực tế so với khung!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy mức lương cơ bản ban đầu ghi cố định trong hợp đồng gốc mà bỏ qua mọi phụ lục điều chỉnh sau đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gọi CROSS JOIN LATERAL fn_contract_effective_terms(contract_id, today) để lấy mức lương hiệu lực đã phủ phụ lục ACTIVE', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy lương thực lĩnh (net_salary) của bảng lương tháng gần nhất đã thanh toán trong bảng payrolls', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy trung bình cộng của base_salary_min và base_salary_max rồi so sánh với phụ cấp chức vụ', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL liệt kê mã chức vụ, role mặc định và số nhân viên đang làm việc theo từng chức vụ!', 'SELECT p.position_code, r.role_code, COUNT(e.employee_id) AS emp_count
FROM positions p
JOIN roles r ON p.default_role_id = r.role_id
LEFT JOIN employees e ON e.position_id = p.position_id AND e.employment_status IN (''ACTIVE'', ''PROBATION'')
GROUP BY p.position_id, p.position_code, r.role_code ORDER BY emp_count DESC;', 'SQL', 'Hạ gục Bóng Ma Hồ Sơ Lộn Xộn! Mở khóa Zone 2 — Hợp Đồng Lao Động!', NULL, '{"mustHave":["default_role_id","LEFT JOIN","COUNT","GROUP BY"],"hint":"JOIN roles qua default_role_id, LEFT JOIN employees lọc ACTIVE/PROBATION rồi GROUP BY...","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_2';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 2, 'ZONE 2', 'Hang Động Hợp Đồng & PDF', '📄 Hợp Đồng', 'cave', v_tid, 5, 'CHƯƠNG 2 (HẢI) • VÒNG ĐỜI HỢP ĐỒNG & PDF PHÁP LÝ', 'Hợp đồng lao động là văn bản pháp lý cốt lõi: nếu kích hoạt chồng chéo 2 hợp đồng ACTIVE hoặc in bằng trình duyệt để người dùng sửa F12, doanh nghiệp sẽ gặp rủi ro pháp lý nặng!', 'Vượt qua 5/5 thử thách về validate_overlap, fn_contract_effective_terms khi gia hạn, mở khóa user khi kích hoạt và ReportLab PDF.', 'Đánh bại Quái Vật Hợp Đồng Chồng Chéo để bảo vệ tính pháp lý cho toàn bộ vòng đời hợp đồng!', 'Quái Vật Hợp Đồng Chồng Chéo', 'dbmonster', 'Grr! Ta sẽ tạo 2 hợp đồng ACTIVE cùng lúc và in hợp đồng bằng F12 sửa lương lên 100 triệu!', 100, 120)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_2_1', 'Luật Sư Hợp Đồng', false, 12, 5, '{"hair":"#1e1b4b","hairHi":"#6366f1","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","accent":"#fde047"}'::jsonb, 'Nhớ kỹ cơ chế kích hoạt hợp đồng và gia hạn kế thừa phụ lục ACTIVE nhé!', 'Kích hoạt, Gia hạn & Chống Chồng Chéo Hợp Đồng', '• <code>POST /contracts/{id}/activate</code> kiểm tra khung lương + <code>validate_overlap</code>, tự mở khóa <code>users.is_active = TRUE</code> nếu tái tuyển dụng.<br>• <code>POST /contracts/{id}/renew</code> gọi <code>fn_contract_effective_terms</code> trong <code>hai_contracts</code> để kế thừa lương &amp; chức vụ mới nhất.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_2_2', 'Nghệ Nhân ReportLab', false, 16, 17, '{"hair":"#f8fafc","hairHi":"#fff","coat":"#db2777","coatSh":"#9d174d","coatHi":"#f472b6","pants":"#312e81","accent":"#38bdf8","glasses":true}'::jsonb, 'Vì sao phải sinh PDF bằng ReportLab ở Backend thay vì window.print() ở trình duyệt? Ghi nhớ thật chắc nhé!', 'Engine contract_pdf.py & Cronjob Cảnh báo 30 ngày', '• <code>contract_pdf.py</code> sinh PDF A4 chuẩn Nghị định 30/2020/NĐ-CP ở server (fallback font Unicode Times/Arial/DejaVu), chống sửa bằng F12.<br>• <code>contract_cron.py</code> quét hằng ngày các HĐ sắp hết hạn ≤ 30 ngày.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Tiểu Quỷ Trùng Ngày HĐ', 'null_imp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bọ Lệch Lương Gia Hạn', 'dup_beetle', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Golem Font Lỗi PDF', 'shard_golem', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_contracts', 'contracts.py & contract_pdf.py', 'backend/app/api/v1/endpoints/contracts.py + core/contract_pdf.py', 'Zone 2', '<strong>Vòng đời Hợp đồng, Gia hạn kế thừa Phụ lục &amp; PDF ReportLab:</strong><br>
        • Khi gia hạn (<code>POST /contracts/{id}/renew</code>), gọi <code>fn_contract_effective_terms(contract_id, new_start)</code> để kế thừa đúng chức vụ &amp; mức lương đã cập nhật qua các phụ lục <code>ACTIVE</code>.<br>
        • <code>POST /contracts/{id}/activate</code> tự mở khóa <code>users.is_active = TRUE</code> và chuyển nhân viên về <code>ACTIVE</code> nếu tái tuyển dụng.<br>
        • <code>contract_pdf.py</code> dùng ReportLab xuất PDF A4 chuẩn Nghị định 30/2020/NĐ-CP ở server, chống chỉnh sửa F12.', 'terms = (await db.execute(text("""
    SELECT position_id, department_id, basic_salary, insurance_salary
    FROM public.fn_contract_effective_terms(:cid, :on)
"""), {"cid": contract_id, "on": new_start})).mappings().first()
carried_position_id = terms["position_id"] if terms else current_contract.get("position_id")
carried_salary = terms["basic_salary"] if terms else current_contract["basic_salary"]
new_salary = renew_data.new_basic_salary if renew_data.new_basic_salary is not None else carried_salary
await ensure_contract_salary_in_band(
    db, current_contract["employee_id"], renew_data.new_position_id or carried_position_id,
    new_salary, "Lương cơ bản của hợp đồng gia hạn"
)
await ContractService.validate_overlap(db, current_contract["employee_id"], new_start, new_end)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'db_erd', '🗄️ Sơ Đồ ERD & DB 60 Bảng', 'Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)', 'DATABASE', '<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.', '', 'erDiagram
    employees ||--o| users : "1-1 (UNIQUE employee_id, CASCADE)"
    users ||--o{ user_roles : "1-N (App giới hạn 1 role)"
    roles ||--o{ user_roles : "1-N"
    roles ||--o{ role_permissions : "M-N"
    permissions ||--o{ role_permissions : "M-N"
    users ||--o{ audit_logs : "1-N (ON DELETE SET NULL)"

    departments ||--o{ employees : "1-N"
    stores ||--o{ employees : "1-N (SET NULL)"
    positions ||--o{ employees : "1-N"
    education_levels ||--o{ employees : "1-N"
    employees ||--o{ contracts : "1-N (CASCADE)"
    employees ||--o{ resignation_requests : "1-N"

    employees ||--o{ payrolls : "1-N (UNIQUE emp+period)"
    payrolls ||--o{ payroll_details : "1-N (12 cấu phần)"
    payrolls ||--o| payroll_manual_adjustments : "1-1"
    employees ||--o{ employee_sales : "1-N (Generated total_revenue)"
    employee_sales ||--o| commissions : "1-1"
    employees ||--o{ attendances : "1-N"
    employees ||--o{ leave_requests : "1-N"
    leave_types ||--o{ leave_requests : "1-N"', true, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw2_1', 'WILD', 'quiz', 1, 'Khi gọi POST /api/v1/contracts/{id}/renew để gia hạn hợp đồng, nếu HR để trống lương mới thì hệ thống lấy mức lương nào?', NULL, NULL, 'Cực kỳ chặt chẽ! Kế thừa đúng điều khoản hiệu lực đã qua phụ lục ACTIVE.', 'Mở <code>hai_contracts</code>: hàm <code>fn_contract_effective_terms(:cid, :on)</code> đảm bảo hợp đồng gia hạn không bao giờ làm tụt lương nhân viên vừa được thăng chức!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy mức lương trong hợp đồng gốc ban đầu dù trước đó nhân viên đã có phụ lục thăng chức tăng lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gọi fn_contract_effective_terms(contract_id, new_start) để kế thừa chức vụ và mức lương đã phủ các phụ lục ACTIVE', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động đặt mức lương mới bằng mức sàn base_salary_min của bảng positions', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Báo lỗi 400 Bad Request bắt buộc HR phải nhập tay lại toàn bộ mọi thông số lương và phòng ban', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw2_2', 'WILD', 'quiz', 2, 'Khi kích hoạt hợp đồng mới (POST /contracts/{id}/activate) cho nhân viên cũ từng thôi việc (RESIGNED), hệ thống tự động đồng bộ gì?', NULL, NULL, 'Rất thực tế cho bài toán tái tuyển dụng (rehire)! Mọi thay đổi đều lưu audit_logs.', 'Nhớ 3 đồng bộ liên hoàn của <code>POST /contracts/{id}/activate</code>: (1) Contract → <code>ACTIVE</code>, (2) Employee → <code>ACTIVE</code> & xóa <code>resignation_date</code>, (3) User → <code>is_active = TRUE</code> + ghi 3 audit log!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Giữ nguyên trạng thái RESIGNED và yêu cầu ADMIN phải tự vào tạo một tài khoản đăng nhập hoàn toàn mới', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển nhân viên về ACTIVE, xóa resignation_date, tự động mở khóa users.is_active = TRUE và ghi đầy đủ audit_logs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ đổi trạng thái hợp đồng sang ACTIVE còn trạng thái nhân viên và tài khoản phải chờ qua đầu tháng sau', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa toàn bộ lịch sử đơn thôi việc cũ trong bảng resignation_requests để hồ sơ trông như nhân viên mới', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw2_3', 'WILD', 'quiz', 3, 'Vì sao TechZone HRM kết xuất Hợp đồng lao động PDF bằng ReportLab ở Backend thay vì dùng window.print() trên trình duyệt?', NULL, NULL, 'Câu trả lời ghi điểm tuyệt đối trước hội đồng về tính pháp lý và bảo mật tài liệu!', 'Hợp đồng là chứng từ pháp lý! Dùng <code>contract_pdf.py</code> (ReportLab server-side) cố định chuẩn A4 + fallback font Unicode + chống sửa nội dung bằng F12.', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trình duyệt Chrome và Edge không hỗ trợ in văn bản có chứa dấu tiếng Việt theo chuẩn Unicode', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để cố định tuyệt đối định dạng pháp lý A4 chuẩn Nghị định 30/2020/NĐ-CP và ngăn người dùng dùng F12 sửa điều khoản lương trước khi in', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì React không thể hiển thị văn bản dài hơn 2 trang A4 trên cùng một giao diện modal', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để lưu thẳng file nhị phân PDF vào cột TEXT của bảng employees cho dễ truy vấn SQL', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw2_4', 'WILD', 'quiz', 4, 'Trong _contract_read_scope của contracts.py, Cửa hàng trưởng (STORE_MANAGER) được phép xem hợp đồng ở phạm vi nào?', NULL, NULL, 'Chuẩn phân quyền theo phạm vi chi nhánh kết hợp che dữ liệu lương nhạy cảm!', 'Nhớ 3 tầng đọc của <code>contracts.py</code>: <code>HR_MANAGER/DIRECTOR</code> xem toàn bộ; <code>STORE_MANAGER</code> chỉ xem đúng <code>store_id</code> và che lương; <code>EMPLOYEE</code> chỉ xem của chính mình.', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xem toàn bộ hợp đồng của mọi chi nhánh trong chuỗi kể cả lương Ban Giám Đốc', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ xem hợp đồng của nhân viên thuộc đúng store_id của mình và thông tin nhạy cảm về lương được che (mask)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không được xem bất kỳ hợp đồng nào, kể cả hợp đồng cá nhân của chính mình', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Được phép xem, sửa trực tiếp mức lương cơ bản và kích hoạt hợp đồng cho nhân viên chi nhánh', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw2_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên hàm SQL lấy điều khoản hợp đồng hiệu lực và hàm kiểm tra chồng chéo ngày!', 'SELECT position_id, basic_salary FROM public.fn_contract_effective_terms(:cid, :on);
# Python validation:
await ContractService.validate_overlap(db, emp_id, new_start, new_end)', NULL, 'Chuẩn bài! Bạn đã sẵn sàng đối đầu Boss Hợp Đồng!', 'Ghi nhớ 2 tên hàm lõi của <code>hai_contracts</code>: <code>fn_contract_effective_terms</code> và <code>validate_overlap</code>.', '{"blanks":["fn_contract_effective_terms","validate_overlap"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_1', 'BOSS', 'quiz', 1, 'Điều kiện nào cho phép một hợp đồng được gia hạn bằng POST /api/v1/contracts/{id}/renew?', NULL, NULL, 'Chuẩn nghiệp vụ! Kiểm tra previous_contract_id ngăn gia hạn trùng 2 lần từ cùng 1 hợp đồng cũ.', 'Trong <code>hai_contracts</code>, điều kiện gia hạn là trạng thái <code>ACTIVE/EXPIRED</code> và chưa có hợp đồng kế nhiệm (<code>previous_contract_id</code>), kèm kiểm tra khung lương + chống overlap.', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mọi hợp đồng kể cả DRAFT hoặc CANCELLED đều được gia hạn nhiều lần liên tiếp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ hợp đồng ở trạng thái ACTIVE hoặc EXPIRED và chưa từng được hợp đồng khác trỏ previous_contract_id tới', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép gia hạn sau khi hợp đồng cũ đã bị chấm dứt sớm bằng trạng thái TERMINATED', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép gia hạn khi nhân viên đã làm việc liên tục đủ 3 năm tại công ty', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL tìm các hợp đồng ACTIVE sắp hết hạn trong vòng 30 ngày tới!', 'SELECT c.contract_number, e.full_name, c.end_date
FROM contracts c
JOIN employees e ON c.employee_id = e.employee_id
WHERE c.status = ''ACTIVE'' AND c.end_date IS NOT NULL
  AND c.end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL ''30 days''
ORDER BY c.end_date ASC;', 'SQL', 'Hạ gục Quái Vật Hợp Đồng Chồng Chéo! Mở khóa Zone 3 — Thăng Chức & Phụ Lục Bất Biến!', NULL, '{"mustHave":["ACTIVE","BETWEEN","INTERVAL","ORDER BY"],"hint":"JOIN employees, lọc status = ACTIVE và end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL ''30 days''","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_3';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 3, 'ZONE 3', 'Pháo Đài Thăng Chức & Phụ Lục', '🚀 Thăng Chức', 'cyber', v_tid, 5, 'CHƯƠNG 3 (HẢI) • PHỤ LỤC HỢP ĐỒNG BẤT BIẾN (PL-YYYY-NNNN)', 'Một hợp đồng đã ký (ACTIVE) KHÔNG được phép sửa trực tiếp 10 cột điều khoản cốt lõi! Mọi quyết định thăng chức, điều chuyển, tăng lương phải đi qua quy trình phê duyệt và sinh Phụ lục bất biến.', 'Xử lý 5/5 thử thách về trg_contracts_protect_terms, promotion_requests, contract_amendments và phân quyền AUTO_ROLE_CODES.', 'Đánh bại Hacker Sửa Trộm Hợp Đồng để khẳng định kiến trúc bất biến cấp Database Trigger!', 'Hacker Sửa Trộm Hợp Đồng', 'hacker', 'Hehe! Ta sẽ chạy UPDATE thẳng basic_salary trên hợp đồng ACTIVE và tự duyệt phụ lục của chính mình!', 110, 130)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_3_1', 'Đội Trưởng Trigger', false, 9, 4, '{"hair":"#0f172a","hairHi":"#475569","cap":"#1d4ed8","coat":"#1e40af","coatSh":"#1e3a8a","coatHi":"#3b82f6","pants":"#0f172a","accent":"#facc15"}'::jsonb, 'Trigger trg_contracts_protect_terms chặn sửa 10 cột cốt lõi khi hợp đồng đã ra khỏi DRAFT!', 'Bất biến Hợp đồng & Phụ lục PL-YYYY-NNNN', '• Xem <code>hai_promotions</code>: mọi thay đổi chức vụ/lương sau khi ký đều tạo <code>contract_amendments</code> mã <code>PL-YYYY-NNNN</code> (dùng <code>pg_advisory_xact_lock</code>).<br>• Chỉ <code>DIRECTOR</code> được <code>/approve</code> hay <code>/reject</code> đề xuất thăng/giáng chức.<br>• <code>DEMOTION</code> (giáng chức/giảm lương) bắt buộc phải có <code>attachment_url</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_3_2', 'Thẩm Định Viên Quyền', false, 16, 18, '{"hair":"#6d28d9","hairHi":"#c084fc","coat":"#581c87","coatSh":"#3b0764","coatHi":"#9333ea","pants":"#0f172a","accent":"#4ade80","glasses":true}'::jsonb, 'Chú ý quy tắc AUTO_ROLE_CODES và hiệu lực ngày 1 đầu tháng của lương vs ngày bổ nhiệm nhé!', 'Đồng bộ Role An Toàn & Hiệu Lực Lương/Điều Chuyển', '• <code>AUTO_ROLE_CODES = ("EMPLOYEE", "STORE_MANAGER", "HR_MANAGER")</code> — tuyệt đối không tự leo thang lên <code>ADMIN</code> hay <code>DIRECTOR</code>.<br>• <code>PROMOTION/DEMOTION</code> đổi lương có hiệu lực từ ngày mùng 1 đầu tháng (<code>EXTRACT(DAY)=1</code>); riêng <code>TRANSFER</code> đổi chi nhánh được phép chọn ngày bất kỳ (<code>20261204</code>).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Ma Trơi Sửa HĐ Gốc', 'token_wisp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Nhện Leo Thang Quyền', 'brute_spider', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Drone Thiếu File Ký', 'bypass_drone', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_promotions', 'promotions.py & Phụ lục Bất biến', 'backend/app/api/v1/endpoints/promotions.py + migrations/20261129..20261204', 'Zone 3', '<strong>Thăng chức / Điều chuyển / Giáng chức &amp; Phụ lục PL-YYYY-NNNN:</strong><br>
        • Bảng <code>promotion_requests</code> (<code>TRANSFER | PROMOTION | DEMOTION</code>), trạng thái <code>PENDING → APPROVED → SIGNED → APPLIED</code>.<br>
        • Trigger <code>trg_contracts_protect_terms</code> khóa 10 cột điều khoản cốt lõi của <code>contracts</code> khi không còn <code>DRAFT</code> — mọi thay đổi đều phải qua <code>contract_amendments</code> mã <code>PL-YYYY-NNNN</code>.<br>
        • <code>AUTO_ROLE_CODES = ("EMPLOYEE", "STORE_MANAGER", "HR_MANAGER")</code> — không bao giờ tự gán <code>ADMIN</code> hay <code>DIRECTOR</code>!', '@amendments_router.post("/amendments/{amendment_id}/file", summary="Tải bản phụ lục đã ký")
async def upload_amendment_file(
    amendment_id: int, file: UploadFile = File(...),
    current_user: dict = Depends(require_roles(HR_OR_DIRECTOR)),
    db: AsyncSession = Depends(get_db),
):
    content = await _read_upload(file, {"application/pdf"})
    url = await upload_file_to_storage(content=content, filename=file.filename, folder="contract_amendments", content_type="application/pdf")
    await svc.set_amendment_file(db, current_user, amendment_id, url)
    return {"message": "Tải phụ lục đã ký thành công", "file_url": url}

@amendments_router.post("/amendments/{amendment_id}/activate", summary="Kích hoạt phụ lục (cần bản đã ký)")
async def activate_amendment(amendment_id: int, body: Optional[AmendmentActivate] = None,
                             current_user: dict = Depends(require_roles(HR_OR_DIRECTOR)), db: AsyncSession = Depends(get_db)):
    return await svc.activate_amendment(db, current_user, amendment_id, body.signed_date if body else None)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw3_1', 'WILD', 'quiz', 1, 'Trigger trg_contracts_protect_terms trên bảng contracts thực hiện cơ chế bảo vệ dữ liệu nào?', NULL, NULL, 'Đỉnh cao thiết kế toàn vẹn cấp DB! Ép mọi thay đổi phải có dấu vết Phụ lục hợp đồng!', 'Mở <code>hai_promotions</code>: trigger <code>trg_contracts_protect_terms</code> khóa cứng 10 cột điều khoản sau khi hợp đồng không còn <code>DRAFT</code>; muốn thay đổi phải qua <code>contract_amendments</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động xóa hợp đồng nếu nhân viên không chấm công đủ 10 ngày trong tháng đầu tiên', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn mọi lệnh UPDATE vào 10 cột điều khoản cốt lõi khi hợp đồng không còn ở trạng thái DRAFT', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động tăng lương cơ bản thêm 5% mỗi năm khi hợp đồng chuyển sang trạng thái RENEWED', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép tài khoản EMPLOYEE tự sửa mức lương bảo hiểm của bản thân trên cổng ESS', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw3_2', 'WILD', 'quiz', 2, 'Điều kiện bắt buộc ở tầng DB để kích hoạt một phụ lục hợp đồng (contract_amendments) sang trạng thái ACTIVE là gì?', NULL, NULL, 'Chuẩn ràng buộc DB CHECK + Trigger! Không có bản PDF đã ký là DB từ chối kích hoạt ngay.', 'Nhớ ràng buộc <code>chk_amendment_active_needs_signed_file</code>: <code>status &lt;&gt; ''ACTIVE'' OR file_url IS NOT NULL</code>, kèm kiểm tra chống tự kích hoạt trong <code>hai_promotions</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Phải có file_url bản phụ lục đã ký (chk_amendment_active_needs_signed_file) và hợp đồng gốc đang ACTIVE', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cần trạng thái của phụ lục đang là CANCELLED và ngày hiệu lực nhỏ hơn ngày hôm nay', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cần HR nhập lý do ngắn hơn 50 ký tự mà không cần tải bản PDF phụ lục đã ký', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Phải tạm thời chuyển hợp đồng gốc về trạng thái DRAFT rồi mới kích hoạt phụ lục', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw3_3', 'WILD', 'quiz', 3, 'Khi apply_request áp dụng quyết định thăng chức, danh sách AUTO_ROLE_CODES loại trừ những vai trò nhạy cảm nào khỏi việc tự động gán?', NULL, NULL, 'Nguyên tắc tối thiểu đặc quyền cực kỳ sắc bén! Ngăn leo thang đặc quyền trái phép.', 'Khi cô hỏi về bảo mật đồng bộ role khi thăng chức, đọc ngay <code>AUTO_ROLE_CODES = ("EMPLOYEE", "STORE_MANAGER", "HR_MANAGER")</code> — tuyệt đối không tự gán <code>ADMIN</code> hay <code>DIRECTOR</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Loại trừ EMPLOYEE và STORE_MANAGER để giữ toàn bộ tài khoản ở quyền mặc định ban đầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Loại trừ ADMIN và DIRECTOR — chỉ tự động đồng bộ trong nhóm (EMPLOYEE, STORE_MANAGER, HR_MANAGER)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Loại trừ HR_MANAGER và chỉ cho phép tự động cấp quyền ADMIN khi nhân viên lên cấp trưởng nhóm', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không loại trừ vai trò nào, hệ thống tự động cấp cả 5 vai trò cho mọi vị trí quản lý', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw3_4', 'WILD', 'quiz', 4, 'Theo migration 20261203 & 20261204, quy định ngày hiệu lực (effective_date) giữa TRANSFER và PROMOTION khác nhau thế nào?', NULL, NULL, 'Rất sát nghiệp vụ kế toán lương! Không làm vỡ cách tính lương trong tháng khi đổi bậc lương.', 'Ghi nhớ: <code>PROMOTION</code> có <code>effective_date</code> vào ngày mùng 1 tháng sau (tránh gãy công thức lương giữa tháng), còn <code>TRANSFER</code> thuần đổi chi nhánh không đổi lương được chọn ngày bất kỳ!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả TRANSFER và PROMOTION đều bắt buộc chọn ngày 15 giữa tháng để khớp kỳ tạm ứng lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'PROMOTION giữ ngày hiệu lực lương vào mùng 1 tháng kế tiếp (appointment_date bổ nhiệm tổ chức), còn TRANSFER được đổi ngày bất kỳ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'TRANSFER bắt buộc chờ sang đầu năm dương lịch mới còn PROMOTION có hiệu lực ngay lập tức trong giờ hành chính', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không có ràng buộc CHECK ngày hiệu lực ở DB, chỉ kiểm tra bằng cảnh báo vàng trên giao diện Web', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw3_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền định dạng mã phụ lục hợp đồng và 3 loại đề xuất trong promotion_requests!', '-- Mã phụ lục chuẩn: PL-YYYY-NNNN
CHECK (request_type IN (''TRANSFER'', ''PROMOTION'', ''DEMOTION''))
CHECK (request_type <> ''DEMOTION'' OR attachment_url IS NOT NULL)', NULL, 'Chuẩn xác! Giáng chức (DEMOTION) luôn bắt buộc đính kèm biên bản chứng cứ!', 'Xem lại <code>hai_promotions</code>: 3 loại là <code>TRANSFER</code>, <code>PROMOTION</code>, <code>DEMOTION</code>; riêng <code>DEMOTION</code> có ràng buộc <code>chk_promotion_demotion_needs_attachment</code>!', '{"blanks":["PROMOTION","DEMOTION"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_1', 'BOSS', 'quiz', 1, 'Khi hợp đồng gốc bị chấm dứt (TERMINATED) hoặc hủy (CANCELLED), trigger trg_contracts_close_amendments tự động làm gì?', NULL, NULL, 'Tuyệt vời! Tránh hoàn toàn tình trạng đề xuất thăng chức "mồ côi" treo trên hợp đồng đã chấm dứt!', 'Trigger <code>trg_contracts_close_amendments</code> đảm bảo tính nhất quán vòng đời: đóng hợp đồng gốc là tự đóng sạch các phụ lục DRAFT và đề xuất mở!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Giữ nguyên các phụ lục DRAFT và đề xuất thăng chức PENDING để dùng lại cho hợp đồng kế tiếp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động hủy toàn bộ phụ lục DRAFT và các đề xuất promotion_requests đang mở (PENDING/APPROVED/SIGNED)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa vĩnh viễn toàn bộ các phụ lục ACTIVE lịch sử khỏi bảng contract_amendments', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động kích hoạt toàn bộ phụ lục DRAFT lên ACTIVE trước khi đóng hợp đồng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy danh sách đề xuất thăng chức đang chờ duyệt (PENDING) kèm tên nhân viên và chức vụ mới!', 'SELECT pr.decision_number, e.full_name, p.position_name, pr.new_basic_salary, pr.effective_date
FROM promotion_requests pr
JOIN employees e ON pr.employee_id = e.employee_id
JOIN positions p ON pr.new_position_id = p.position_id
WHERE pr.status = ''PENDING''
ORDER BY pr.requested_at DESC;', 'SQL', 'Hạ gục Hacker Sửa Trộm Hợp Đồng! Mở khóa Zone 4 — Thôi Việc & Quản Trị DIRECTOR!', NULL, '{"mustHave":["promotion_requests","JOIN","PENDING","ORDER BY"],"hint":"JOIN employees và positions từ promotion_requests WHERE status = PENDING ORDER BY requested_at DESC;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_4';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 4, 'ZONE 4', 'Thành Phố Thôi Việc & Governance', '⚖️ Quản Trị', 'autumn', v_tid, 5, 'CHƯƠNG 4 (HẢI) • THÔI VIỆC AN TOÀN & CHỐNG TỰ DUYỆT', 'Nếu Trưởng phòng HR tự duyệt đơn thôi việc của chính mình hoặc nhân viên nghỉ việc xong mà tài khoản vẫn mở vào xem lương được, công ty sẽ gặp thảm họa quản trị & rò rỉ dữ liệu!', 'Xử lý 5/5 thử thách về quy tắc No Self-Approval (DIRECTOR), kiểm tra báo trước 1 tháng và chuỗi vô hiệu hóa liên hoàn khi /finalize.', 'Hạ Búa Tự Duyệt Đặc Quyền để khóa chặt tính minh bạch quản trị nội bộ!', 'Búa Tự Duyệt Đặc Quyền', 'hammer', 'Ta là HR Manager, ta nộp đơn rồi ta tự bấm Approve cho nhanh! Ai cản nổi ta?', 115, 140)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_4_1', 'Giám Đốc Governance', false, 10, 5, '{"hair":"#451a03","hairHi":"#b45309","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Nhớ quy tắc thép No Self-Approval: HR/Admin nộp đơn chỉ DIRECTOR được duyệt, còn DIRECTOR không duyệt đơn của nhân viên thường!', 'Phân tầng Thẩm quyền DIRECTOR & No Self-Approval', '• Xem <code>hai_resignations</code>: chặn tự duyệt / tự từ chối (<code>403</code>).<br>• Đơn của <code>HR_MANAGER/ADMIN</code> → chỉ <code>DIRECTOR</code> duyệt.<br>• Đơn của <code>EMPLOYEE/STORE_MANAGER</code> → <code>HR_MANAGER</code> duyệt (<code>DIRECTOR</code> bị chặn <code>403</code> đúng phân cấp!).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_4_2', 'Chuyên Viên Bàn Giao', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#475569","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#334155","accent":"#fff","glasses":true}'::jsonb, 'Kiểm tra kỹ điều kiện báo trước 1 tháng lịch (relativedelta) và chuỗi 3 bảng cập nhật khi /finalize nhé!', 'Báo trước 1 tháng & Vô hiệu hóa 3 bảng liên hoàn', '• <code>POST /resignations/me</code> kiểm tra thời hạn báo trước bằng <code>relativedelta(months=1)</code> + kiểm tra <code>ALLOWED_ATTACHMENT_PREFIXES</code>.<br>• Khi <code>/finalize</code> (hoặc <code>approved_last_working_date &lt;= today</code>): <code>employees→RESIGNED</code>, <code>users.is_active=FALSE</code>, <code>contracts→TERMINATED</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_4_shop', 'Trà Sữa Chi Nhánh 4', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Bổ sung vật phẩm cho chặng nước rút nhé Hải!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bot Tự Duyệt Đơn', 'orphan_bot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cáo Lệch Ngày Nghỉ', 'mail_fox', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Hồn Ma User Quên Khóa', 'pass_phantom', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_resignations', 'resignations.py & No Self-Approval', 'backend/app/api/v1/endpoints/resignations.py + 20261020_director_role.sql', 'Zone 4', '<strong>Quy trình Thôi việc &amp; Nguyên tắc Chống Tự Duyệt (DIRECTOR):</strong><br>
        • Đơn tự nộp (<code>POST /resignations/me</code>) kiểm tra báo trước tối thiểu 1 tháng lịch bằng <code>relativedelta(months=1)</code>.<br>
        • <strong>No Self-Approval:</strong> Đơn của <code>HR_MANAGER</code>/<code>ADMIN</code> bắt buộc do <code>DIRECTOR</code> duyệt; ngược lại <code>DIRECTOR</code> chỉ duyệt đơn của <code>HR_MANAGER</code>/<code>ADMIN</code>.<br>
        • Khi hoàn tất (<code>/finalize</code> hoặc ngày nghỉ cuối ≤ hôm nay): chuyển nhân viên sang <code>RESIGNED</code>, khóa <code>users.is_active = FALSE</code> và chấm dứt hợp đồng.', 'applicant_roles = [r["role_code"] for r in applicant_roles_res.mappings().all()]
is_hr_or_admin_resigner = any(r in applicant_roles for r in ("HR_MANAGER", "ADMIN"))
is_director = "DIRECTOR" in user_roles

if is_hr_or_admin_resigner and not is_director:
    raise HTTPException(
        status_code=403,
        detail="Đơn thôi việc của Trưởng phòng Nhân sự / Quản trị viên chỉ được Giám đốc phê duyệt (No Self-Approval)."
    )
if is_director and not is_hr_or_admin_resigner:
    raise HTTPException(
        status_code=403,
        detail="Giám đốc chỉ duyệt đơn thôi việc của Trưởng phòng Nhân sự / Quản trị viên."
    )', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw4_1', 'WILD', 'quiz', 1, 'Trong resignations.py, điều gì xảy ra nếu Giám đốc (DIRECTOR) cố gắng duyệt đơn thôi việc của một nhân viên bán hàng (EMPLOYEE)?', NULL, NULL, 'Phân cấp quản trị cực chuẩn! Không giẫm chân quyền của HR và giữ đúng No Self-Approval.', 'Xem trực tiếp <code>hai_resignations</code>: có 2 nhánh <code>403</code> đối xứng: đơn HR/Admin buộc <code>DIRECTOR</code> duyệt, và <code>DIRECTOR</code> chỉ duyệt đơn HR/Admin!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống cho phép duyệt ngay vì DIRECTOR có quyền lực cao nhất trên mọi đơn từ của công ty', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống trả về 403 Forbidden vì DIRECTOR chỉ duyệt đơn của HR_MANAGER hoặc ADMIN theo đúng phân cấp', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động chuyển đơn sang trạng thái DRAFT để Cửa hàng trưởng duyệt lại từ đầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống duyệt sơ bộ Cấp 1 rồi đẩy ngược xuống cho HR_MANAGER duyệt Cấp 2', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw4_2', 'WILD', 'quiz', 2, 'Khi hoàn tất thôi việc (POST /resignations/{id}/finalize), 3 bảng CSDL nào được cập nhật đồng bộ trong cùng giao dịch?', NULL, NULL, 'Đóng vòng đời nhân sự trọn vẹn, không bao giờ lọt tài khoản nhân viên đã nghỉ!', 'Nhớ bộ 3 đồng bộ bắt buộc ở <code>resignations.py</code>: <code>employees → RESIGNED</code> + <code>users → is_active = FALSE</code> + <code>contracts → TERMINATED</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cập nhật bảng resignation_requests sang FINALIZED, còn tài khoản và hợp đồng để ADMIN tự xử lý tay', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cập nhật employees (RESIGNED), users (is_active = FALSE) và contracts (TERMINATED) kèm ghi audit_logs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa sạch bản ghi trong employees, payrolls và audit_logs để giải phóng dung lượng database', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ khóa users.is_active = FALSE còn giữ hợp đồng ở trạng thái ACTIVE để tiếp tục chạy lương tháng sau', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw4_3', 'WILD', 'quiz', 3, 'Trong POST /api/v1/resignations/me, hệ thống dùng cơ chế gì để thẩm định ngày làm việc cuối đề xuất và tệp đính kèm?', NULL, NULL, 'Chặn cả lỗi nghiệp vụ lẫn lỗ hổng nhúng link độc hại (SSRF/XSS URL)!', 'Commit <code>c7646de</code> mới nhất đã siết chặt kiểm tra khoảng ngày và tiền tố URL an toàn <code>ALLOWED_ATTACHMENT_PREFIXES</code> trong <code>resignations.py</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tính chính xác tối thiểu 1 tháng lịch bằng relativedelta(months=1) và kiểm tra URL tệp thuộc ALLOWED_ATTACHMENT_PREFIXES', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép nhân viên chọn ngày nghỉ bất kỳ trong quá khứ hoặc hiện tại miễn có nhập lý do trên 10 ký tự', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bắt buộc trừ cố định 45 ngày tính từ ngày ký hợp đồng đầu tiên bất kể loại hợp đồng nào', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chấp nhận mọi đường dẫn HTTP bất kỳ trên internet vào trường attachment_url mà không cần kiểm tra tiền tố', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw4_4', 'WILD', 'quiz', 4, 'Khi nhân viên muốn tự hủy đơn thôi việc qua POST /api/v1/resignations/me/{id}/cancel, hai điều kiện bắt buộc nào phải thỏa?', NULL, NULL, 'Rõ ràng, chống hủy đơn của người khác và chống hủy đơn đã duyệt!', 'Luôn kiểm tra quyền sở hữu (<code>created_by = user_id</code>) và trạng thái (<code>PENDING</code>) trên mọi endpoint tự phục vụ!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đơn có thể ở bất kỳ trạng thái nào kể cả FINALIZED miễn là chưa quá 7 ngày', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Người gọi phải chính là người tạo đơn (created_by = user_id) và đơn vẫn đang ở trạng thái PENDING', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Phải có chữ ký đồng ý của Giám đốc trước khi nhân viên được phép hủy đơn nháp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cần trạng thái đơn chưa chuyển sang REJECTED là bất kỳ ai cùng cửa hàng cũng hủy hộ được', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw4_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền điều kiện phân quyền bắt buộc DIRECTOR duyệt đơn của HR/Admin!', 'is_hr_or_admin = any(r in applicant_roles for r in ("HR_MANAGER", "ADMIN"))
if is_hr_or_admin and not is_director:
    raise HTTPException(status_code=403, detail="No Self-Approval")', NULL, 'Chính xác! Cốt lõi quản trị nội bộ không ai tự duyệt mình!', 'Xem lại <code>hai_resignations</code>: kiểm tra <code>("HR_MANAGER", "ADMIN")</code> và yêu cầu <code>is_director</code>!', '{"blanks":["HR_MANAGER","is_director"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_1', 'BOSS', 'quiz', 1, 'Nếu đơn thôi việc được duyệt có approved_last_working_date <= ngày hiện tại (today), hệ thống xử lý thế nào?', NULL, NULL, 'Xử lý rất thông minh, tránh độ trễ khóa tài khoản khi ngày nghỉ cuối đã đến!', 'Trong <code>resignations.py</code>, nếu ngày làm việc cuối đã duyệt ≤ hôm nay thì kích hoạt ngay luồng đóng hồ sơ + khóa user + đóng hợp đồng!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vẫn giữ trạng thái APPROVED và chờ HR phải bấm thêm nút /finalize vào ngày hôm sau', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động kích hoạt hoàn tất ngay lập tức: chuyển nhân viên sang RESIGNED, khóa user và chấm dứt hợp đồng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Từ chối lưu và bắt buộc chọn ngày làm việc cuối lùi về sau ít nhất 30 ngày', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ khóa tài khoản user còn giữ hợp đồng ACTIVE cho đến cuối tháng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ đoạn kiểm tra No Self-Approval trong resignations.py!', 'is_hr_or_admin = any(r in applicant_roles for r in ("HR_MANAGER", "ADMIN"))
is_director = "DIRECTOR" in user_roles
if is_hr_or_admin and not is_director:
    raise HTTPException(status_code=403, detail="Only DIRECTOR can approve")
if is_director and not is_hr_or_admin:
    raise HTTPException(status_code=403, detail="DIRECTOR approves HR/ADMIN only")', 'Python', 'Đập tan Búa Tự Duyệt Đặc Quyền! Mở khóa Zone 5 — Cổng /admin & Backup DB!', NULL, '{"mustHave":["HR_MANAGER","DIRECTOR","403","HTTPException"],"hint":"Kiểm tra is_hr_or_admin & is_director với 2 nhánh raise HTTPException(status_code=403, ...)","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_5';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 5, 'ZONE 5', 'Tháp Tuyết /admin & Vận Hành', '⚙️ Cổng Admin', 'snow', v_tid, 5, 'CHƯƠNG 5 (HẢI) • TÁCH CỔNG /ADMIN, BACKUP DB & CLOUDFLARE IP', 'Tách ADMIN khỏi nghiệp vụ nhân sự là bước ngoặt kiến trúc lớn (commit 72d55ee, da2ba4d, c8a8f2a). Nếu backup DB làm lộ mật khẩu ở stderr hay ghi sai IP proxy Render/Cloudflare, hệ thống sẽ hở sườn!', 'Xử lý 5/5 thử thách về admin.py, pg_dump thread/Docker fallback, Cloudflare True-Client-IP và tách cổng /admin.', 'Hạ Rồng Hạ Tầng Bảo Trì để làm chủ hoàn toàn kiến trúc triển khai thực tế!', 'Rồng Hạ Tầng Bảo Trì', 'dragon', 'GẦM! Nếu máy chủ không cài sẵn pg_dump và ADMIN cần tải backup an toàn thì ngươi xoay xở sao?', 140, 170)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_5_1', 'Kỹ Sư Bảo Trì /admin', false, 11, 5, '{"hair":"#0f172a","hairHi":"#38bdf8","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#7dd3fc","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Chú ý cách GET /admin/backup chạy pg_dump an toàn không block event loop và không rò stderr nhé!', 'Tách /admin & GET /admin/backup An Toàn', '• Xem <code>hai_admin</code>: <code>GET /admin/backup</code> chỉ cho <code>ADMIN</code>, chạy <code>pg_dump</code> qua <code>asyncio.to_thread(..., timeout=300)</code> (fallback Docker <code>postgres:17</code>).<br>• Không trả <code>stderr</code> về client để tránh lộ chuỗi kết nối DB!<br>• Commit <code>da2ba4d</code>: ADMIN dùng các trang cá nhân tự phục vụ dưới tư cách <code>EMPLOYEE</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_5_2', 'Kỹ Sư Render & Docker', false, 16, 17, '{"hair":"#065f46","hairHi":"#34d399","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Khi deploy lên Render qua Cloudflare, nhớ cơ chế lấy True-Client-IP và Dockerfile của Backend nhé!', 'Triển khai Docker, Cloudflare True-Client-IP & Mobile ESS', '• Commit <code>25215a7</code>: lấy IP thật của người dùng từ header Cloudflare <code>True-Client-IP</code> khi chạy sau proxy Render để ghi đúng <code>audit_logs</code>.<br>• Commit <code>aaa082b</code>: đóng gói Backend bằng <code>Dockerfile</code> chuẩn triển khai.<br>• Commit <code>11ee4db</code>: giải thích chi tiết trừ giờ theo từng ca trên phiếu lương.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Băng Tinh Lộ Stderr', 'frost_pivot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sói Block Event Loop', 'burden_wolf', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Chim Cánh Cụt Proxy IP', 'view_penguin', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_admin', 'admin.py — Tách /admin & Backup DB', 'backend/app/api/v1/endpoints/admin.py', 'Zone 5', '<strong>Tách cổng Quản trị /admin &amp; Sao lưu CSDL an toàn:</strong><br>
        • Vì router nghiệp vụ gắn <code>staff_scope</code> (hạ <code>ADMIN → EMPLOYEE</code>), các thao tác bảo trì hệ thống tách riêng vào <code>/api/v1/admin</code>.<br>
        • <code>GET /admin/backup</code> chạy <code>pg_dump --schema=public --no-owner --no-privileges</code> trong <code>asyncio.to_thread</code> (timeout 300s, có fallback Docker <code>postgres:17</code>).<br>
        • Lỗi <code>stderr</code> chỉ ghi log server (không trả ra client để tránh lộ host/mật khẩu DB) và ghi <code>DATABASE_BACKUP</code> vào <code>audit_logs</code>.', '@router.get("/backup", summary="Tải bản sao lưu database (Chỉ ADMIN)")
async def admin_backup_database(request: Request, current_user: dict = Depends(require_roles(["ADMIN"])), db: AsyncSession = Depends(get_db)):
    cmd = pg_dump_command(settings.SYNC_DATABASE_URL)
    try:
        result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)
    except subprocess.TimeoutExpired:
        raise HTTPException(504, "Sao lưu quá thời gian cho phép (5 phút).")
    if result.returncode != 0:
        print(f"[BACKUP_ERROR] {result.stderr.decode(errors=''replace'')[-2000:]}")
        raise HTTPException(500, "Sao lưu thất bại.")
    filename = f"techzone_hrm_backup_{datetime.now():%Y%m%d_%H%M%S}.sql"
    await record_audit_log(db=db, user_id=current_user["user_id"], action="DATABASE_BACKUP", entity_name="database")', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw5_1', 'WILD', 'quiz', 1, 'Trong GET /api/v1/admin/backup (admin.py), vì sao lệnh pg_dump được chạy bằng asyncio.to_thread(subprocess.run, ..., timeout=300)?', NULL, NULL, 'Rất chắc tay về Python Async! Lại còn có timeout 300s chống treo tiến trình.', 'Xem <code>hai_admin</code>: chạy <code>subprocess.run</code> trong <code>asyncio.to_thread</code> tránh block event loop (và tránh lỗi asyncio subprocess trên Windows) + đặt <code>timeout=300</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tránh chặn (block) event loop bất đồng bộ của FastAPI và đảm bảo tương thích trên cả Windows lẫn Linux', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì Python 3.11 không cho phép gọi thư viện subprocess bên trong các hàm bình thường của FastAPI', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để nén tự động file backup SQL thành định dạng ZIP trước khi lưu lên ổ cứng cục bộ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động chia nhỏ database thành 60 file SQL riêng lẻ rồi gửi lần lượt qua WebSocket', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw5_2', 'WILD', 'quiz', 2, 'Khi pg_dump thất bại (returncode != 0) trong admin.py, vì sao không trả nội dung result.stderr về cho trình duyệt client?', NULL, NULL, 'Nguyên tắc bảo mật phòng thủ chiều sâu — tuyệt đối không rò credential ra response lỗi!', 'Mở <code>hai_admin</code>: chỉ <code>print("[BACKUP_ERROR] ...")</code> ở server log, trả thông báo chung 500 về client!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trình duyệt không thể hiển thị chuỗi ký tự ASCII dài hơn 2000 ký tự trong mã lỗi 500', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì stderr của pg_dump có thể chứa host, username hoặc thông tin nhạy cảm của DB nên chỉ ghi log server', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì FastAPI tự động xóa sạch mọi thông điệp lỗi khi mã trạng thái HTTP lớn hơn 499', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì tệp backup thực chất vẫn thành công dù mã trả về khác 0 nên không cần báo chi tiết', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw5_3', 'WILD', 'quiz', 3, 'Vì sao phải tạo endpoint POST /api/v1/admin/sync-employee-statuses riêng trong admin.py thay vì để ADMIN gọi thẳng /api/v1/contracts/sync-employee-statuses?', NULL, NULL, 'Mạch lạc kiến trúc từ đầu đến cuối! Giải thích cực thuyết phục cơ chế tách cổng /admin.', 'Nhớ mối liên kết giữa <code>router.py</code> (gắn <code>staff_scope</code> lên router nghiệp vụ) và <code>admin.py</code> (cổng riêng cho <code>ADMIN</code> quản trị hệ thống)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì đường dẫn /contracts đã bị xóa khỏi hệ thống sau khi tách module quản trị', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì router /contracts gắn Depends(staff_scope) hạ quyền ADMIN xuống EMPLOYEE nên ADMIN bị chặn 403 trên router nghiệp vụ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì endpoint trên /contracts chỉ chạy được cho duy nhất một nhân viên chứ không chạy toàn chuỗi', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì FastAPI không cho phép một role gọi nhiều hơn 2 router có tiền tố khác nhau', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw5_4', 'WILD', 'quiz', 4, 'Commit 25215a7 xử lý vấn đề ghi Audit Log nào khi triển khai Backend trên Render đứng sau Cloudflare?', NULL, NULL, 'Kinh nghiệm triển khai thực tế cực giá trị khi giải trình trước hội đồng!', 'Khi chạy sau proxy (Cloudflare/Render), <code>request.client.host</code> chỉ là IP proxy nên phải đọc <code>True-Client-IP</code> có kiểm soát để audit log chính xác!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ưu tiên đọc IP thật của người dùng từ header Cloudflare True-Client-IP thay vì chỉ ghi IP nội bộ của reverse proxy', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động ẩn toàn bộ địa chỉ IP thành 0.0.0.0 để tuân thủ quy định bảo mật dữ liệu châu Âu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ghi nhật ký kiểm toán sang một tệp văn bản .txt trên máy chủ Render thay vì lưu vào PostgreSQL', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn toàn bộ người dùng truy cập từ mạng 4G di động không đi qua Cloudflare', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw5_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 từ khóa thực thi pg_dump không chặn event loop và ghi log kiểm toán trong admin.py!', 'result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)
await record_audit_log(db=db, user_id=current_user["user_id"], action="DATABASE_BACKUP", entity_name="database")', NULL, 'Chuẩn xác! Bạn đã làm chủ cổng bảo trì /admin!', 'Xem lại <code>hai_admin</code>: <code>asyncio.to_thread</code> và action <code>DATABASE_BACKUP</code>.', '{"blanks":["to_thread","DATABASE_BACKUP"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_1', 'BOSS', 'quiz', 1, 'Trong admin.py, khi máy chủ không có sẵn binary pg_dump cục bộ, hệ thống xử lý dự phòng bằng cách nào?', NULL, NULL, 'Rất thực tế trên môi trường Windows/Docker! Không cần cài đặt thủ công PostgreSQL client.', 'Xem <code>hai_admin</code>: có sẵn fallback <code>docker run --rm postgres:17 pg_dump --schema=public --no-owner --no-privileges</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động xuất toàn bộ 60 bảng sang định dạng CSV rồi gộp chung vào một file Excel', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Fallback sang chạy container tạm docker run --rm postgres:17 pg_dump với --schema=public --no-owner --no-privileges', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tắt hoàn toàn tính năng sao lưu và yêu cầu ADMIN đăng nhập vào giao diện web của Supabase', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ sao lưu riêng 3 bảng users, employees và payrolls bằng câu lệnh SELECT Python', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ đoạn chạy pg_dump trong thread & kiểm tra lỗi an toàn của admin.py!', 'cmd = pg_dump_command(settings.SYNC_DATABASE_URL)
result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)
if result.returncode != 0:
    print(f"[BACKUP_ERROR] {result.stderr.decode(errors=''replace'')[-2000:]}")
    raise HTTPException(500, "Sao lưu thất bại.")', 'Python', 'HẠ GỤC RỒNG HẠ TẦNG! Tiến vào Hội Trường Chung Kết AI HR Copilot!', NULL, '{"mustHave":["to_thread","timeout","returncode","HTTPException"],"hint":"Gọi asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300) rồi kiểm tra returncode != 0","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'hai_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_6';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 6, 'FINAL', 'Hội Trường AI Copilot & Tuần 15', '🤖 Gói 100% AI', 'final', v_tid, 5, 'CHƯƠNG CUỐI (HẢI) • AI LANGGRAPH SELF-RAG & BẢO VỆ TUẦN 15', 'AI HR Copilot là điểm nhấn công nghệ nổi bật nhất của đồ án — nhưng cô sẽ hỏi rất sâu: làm sao chống ảo giác (Hallucination), chống Prompt Injection, tránh nghẽn DB pool khi gọi LLM và bảo vệ dữ liệu lương khi trace?', 'Hoàn thành 5/5 thử thách cuối về Self-RAG retry loop, Multi-provider LLM, auth_scope_node, release_connection(db) và sanitize trace.', 'Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!', 'CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN HẢI)', 'lecturer', 'Hải mở laptop lên! Giải thích cơ chế AI chống ảo giác, bảo mật công cụ và gõ câu SQL đếm hợp đồng hiệu lực theo phòng ban cho cô xem!', 300, 350)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_6_1', 'Kiến Trúc Sư LangGraph', false, 10, 4, '{"hair":"#78350f","hairHi":"#facc15","coat":"#ca8a04","coatSh":"#854d0e","coatHi":"#fde047","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Nhớ rõ từng node trong ai_chatbot_graph.py: router → retriever → grader → rewrite (max 2) → auth_scope → tools → validator → generator!', 'Kiến trúc LangGraph Self-RAG & Multi-Provider', '• Xem <code>hai_ai_graph</code>: hỗ trợ đổi model <code>gemini/*</code>, <code>cohere/*</code>, <code>mistral/*</code> + vector 1024 chiều trên <code>pgvector</code>.<br>• <strong>Self-RAG:</strong> <code>grader_node</code> chấm độ liên quan; nếu trượt thì <code>rewrite_node</code> viết lại câu hỏi và tìm lại tối đa 2 lần.<br>• Luôn gọi <code>await release_connection(db)</code> ngay sau truy vấn để không khóa pool khi chờ LLM!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'h_npc_6_2', 'Vệ Binh Guardrails', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#60a5fa","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#1e293b","accent":"#38bdf8"}'::jsonb, 'Đừng quên 3 chốt an toàn AI: Regex Guardrails, HITL validator_node (PENDING) và sanitize LangSmith trace che số tài khoản/lương!', 'Guardrails, HITL Proposal & Bảo Mật Trace', '• <code>router_node</code> chạy regex nhanh chặn jailbreak/code-gen ngoài HR trước khi tốn token LLM.<br>• <code>validator_node</code> lưu đề xuất hành động (HITL) ở trạng thái <code>PENDING</code> chờ người dùng xác nhận.<br>• <code>sanitize_trace_inputs/outputs</code> che <code>bank_account_number</code>, <code>tax_code</code>, <code>salary</code> khi đẩy trace lên LangSmith.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cú Mèo Ảo Giác RAG', 'exam_owl', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Rắn Prompt Injection', 'sqli_cobra', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sư Tử Nghẽn Pool AI', 'zero_lion', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'hai_ai_graph', 'ai_chatbot_graph.py — LangGraph Self-RAG', 'backend/app/core/ai_chatbot_graph.py + ai_chatbot_models.py', 'Zone 6', '<strong>AI HR Copilot — Multi-Provider LLM + Self-RAG + RBAC Tools:</strong><br>
        • Hỗ trợ đổi provider linh hoạt: <code>gemini/*</code>, <code>cohere/*</code>, <code>mistral/*</code>; vector <code>1024</code> chiều trên <code>pgvector</code>.<br>
        • Đồ thị <strong>Self-RAG</strong>: <code>router_node</code> (guardrails chặn jailbreak) → <code>retriever_node</code> → <code>grader_node</code> → nếu context không liên quan thì <code>rewrite_node</code> thử lại tối đa 2 lần.<br>
        • Luôn gọi <code>await release_connection(db)</code> sau bước DB để không giữ nghẽn pool 3 kết nối trong lúc chờ LLM; <code>validator_node</code> lưu đề xuất hành động (HITL) trạng thái <code>PENDING</code>.', 'grd_res = await grader_node(state)
state.update(grd_res)

# Self-RAG Retry Loop (tối đa 2 lần)
while not state["is_context_relevant"] and state["retry_count"] < 2:
    rew_res = await rewrite_node(state)
    state.update(rew_res)
    ret_res = await retriever_node(state, db)
    await release_connection(db)
    state.update(ret_res)
    grd_res = await grader_node(state)
    state.update(grd_res)

if state["intent"] in ["PERSONAL_DATA", "HR_OPERATION", "HYBRID"]:
    auth_res = await auth_scope_node(state)
    if state["tool_auth_status"] == "ALLOWED":
        tls_res = await tools_node(state, db)
        await release_connection(db)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw6_1', 'WILD', 'quiz', 1, 'Vòng lặp Self-RAG trong ai_chatbot_graph.py giải quyết bài toán gì khi tra cứu quy chế trên pgvector?', NULL, NULL, 'Rất ấn tượng! Self-RAG nâng độ chính xác truy hồi tài liệu lên cao hơn hẳn RAG một bước đơn thuần.', 'Xem <code>hai_ai_graph</code>: <code>while not state["is_context_relevant"] and state["retry_count"] &lt; 2</code> gọi <code>rewrite_node → retriever_node → grader_node</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động dịch toàn bộ câu trả lời của AI sang song ngữ Anh – Việt trước khi hiển thị', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nếu grader_node đánh giá ngữ cảnh tìm được không liên quan thì rewrite_node viết lại câu truy vấn và tìm lại tối đa 2 lần', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gửi cùng một câu hỏi đồng thời lên cả 3 hãng Gemini, Cohere và Mistral rồi chọn câu trả lời dài nhất', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu toàn bộ lịch sử trò chuyện của tất cả nhân viên thành một đoạn văn bản chung để nạp vào prompt', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw6_2', 'WILD', 'quiz', 2, 'Vì sao sau mỗi bước retriever_node và tools_node trong ai_chatbot_graph.py đều gọi await release_connection(db)?', NULL, NULL, 'Gắn kết siêu chặt với kiến trúc pool_size=3 của dự án! Cô nghe câu này chắc chắn gật gù!', 'Nhớ sự kết hợp giữa Hải & Thông: DB pool chỉ có <code>pool_size=3</code> nên <code>ai_chatbot_graph.py</code> gọi <code>await release_connection(db)</code> ngay sau bước DB trước khi chờ API LLM!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để xóa sạch bộ nhớ cache của bảng ai_policy_cache sau mỗi lượt hỏi đáp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để trả kết nối về pool (chỉ có 3 kết nối) trước khi bước LLM chạy mất vài giây, tránh làm treo toàn bộ hệ thống', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để buộc PostgreSQL chạy lệnh ROLLBACK hủy bỏ toàn bộ dữ liệu đọc được từ các tool', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì thư viện LangGraph yêu cầu đóng vĩnh viễn AsyncEngine sau mỗi node đồ thị', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw6_3', 'WILD', 'quiz', 3, 'Cơ chế Human-in-the-Loop (HITL) ở validator_node trong AI HR Copilot hoạt động thế nào khi người dùng yêu cầu thực hiện thao tác nghiệp vụ?', NULL, NULL, 'Chuẩn an toàn AI doanh nghiệp! Tránh AI thực thi nhầm thao tác làm thay đổi dữ liệu nhân sự.', 'Nhớ vai trò của <code>validator_node</code> & bảng <code>ai_chat_action_proposals</code>: mọi thao tác đề xuất đều ở <code>PENDING</code> chờ người dùng bấm xác nhận!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'AI tự động ghi thẳng vào bảng leave_requests và tự phê duyệt luôn không cần người dùng kiểm tra lại', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'validator_node tạo bản ghi ai_chat_action_proposals trạng thái PENDING để người dùng xác nhận rõ ràng trước khi thực thi thật', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'AI từ chối toàn bộ mọi yêu cầu liên quan đến dữ liệu cá nhân và chỉ trả lời câu hỏi quy chế tĩnh', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'AI tự động gửi email xin mật khẩu quản trị viên để chạy câu lệnh SQL trực tiếp trên Supabase', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw6_4', 'WILD', 'quiz', 4, 'Các hàm sanitize_trace_inputs / sanitize_trace_outputs trong ai_chatbot_graph.py bảo vệ thông tin nào khi bật LangSmith tracing?', NULL, NULL, 'Cực kỳ chuyên nghiệp về bảo mật dữ liệu PII khi dùng observability cloud!', 'Ghi nhớ: <code>sanitize_trace_inputs/outputs</code> loại bỏ object <code>AsyncSession</code> và che toàn bộ dữ liệu nhạy cảm (<code>salary</code>, <code>bank_account_number</code>, <code>tax_code</code>, <code>insurance_code</code>)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa toàn bộ câu hỏi của người dùng và chỉ gửi mã user_id lên LangSmith', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Che mờ AsyncSession, dữ liệu lương (payroll/salary), bank_account_number, tax_code và insurance_code khỏi log trace', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mã hóa toàn bộ cơ sở dữ liệu PostgreSQL bằng khóa bí mật của LangSmith trước khi truy vấn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn hoàn toàn không cho nhân viên hỏi bất kỳ câu nào có chứa từ khóa lương hoặc hợp đồng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'hw6_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên node kiểm tra quyền RBAC cho tool và lệnh trả kết nối DB trong ai_chatbot_graph.py!', 'auth_res = await auth_scope_node(state)
if state["tool_auth_status"] == "ALLOWED":
    tls_res = await tools_node(state, db)
    await release_connection(db)', NULL, 'Xuất sắc! Đủ bản lĩnh bước vào trận chung kết với Cô Giáo!', 'Xem lại <code>hai_ai_graph</code>: <code>auth_scope_node</code> kiểm tra quyền RBAC trước khi chạy <code>tools_node</code>, sau đó gọi <code>release_connection(db)</code>!', '{"blanks":["auth_scope_node","release_connection"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_1', 'BOSS', 'quiz', 1, 'Cô hỏi: "Trong AI HR Copilot, nếu một EMPLOYEE gõ prompt yêu cầu AI xem bảng lương của toàn công ty thì hệ thống chặn ở lớp nào?"', NULL, NULL, 'Trả lời chuẩn mực kỹ thuật AI Security! Bảo mật nằm ở tầng code/DB (auth_scope_node), không bao giờ chỉ tin vào prompt!', 'Đừng bao giờ dựa vào mỗi lời dặn trong prompt! Phải nhấn mạnh <code>auth_scope_node</code> + ràng buộc <code>current_user</code> ngay trong SQL của <code>ai_chatbot_tools.py</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ dặn trong System Prompt của LLM là không được tiết lộ dữ liệu của người khác', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn bằng code cứng tại auth_scope_node (RBAC) và tool luôn lọc theo current_user trong DB nên LLM không bao giờ nhận được dữ liệu người khác', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ ẩn ô nhập liệu AI trên giao diện đối với tài khoản có vai trò EMPLOYEE', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho AI truy vấn toàn bộ bảng payrolls rồi dùng biểu thức chính quy xóa tên nhân viên khác trước khi in ra', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_2', 'BOSS', 'typing', 2, '🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL thống kê số hợp đồng ACTIVE và tổng quỹ lương cơ bản hiệu lực (fn_contract_effective_terms) theo từng phòng ban!', 'SELECT d.department_name, COUNT(c.contract_id) AS active_contracts,
       COALESCE(SUM(t.basic_salary), 0) AS total_effective_salary
FROM departments d
LEFT JOIN employees e ON e.department_id = d.department_id
LEFT JOIN contracts c ON c.employee_id = e.employee_id AND c.status = ''ACTIVE''
LEFT JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, CURRENT_DATE) t ON TRUE
GROUP BY d.department_id, d.department_name ORDER BY total_effective_salary DESC;', 'SQL', '🏆 CHÚC MỪNG LÊ PHAN NGUYÊN HẢI VÔ ĐỊCH GÓI 100%!', NULL, '{"mustHave":["COUNT","SUM","fn_contract_effective_terms","GROUP BY"],"hint":"LEFT JOIN employees, contracts (ACTIVE) và LATERAL fn_contract_effective_terms(c.contract_id, CURRENT_DATE) rồi GROUP BY phòng ban!","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;
-- ==================== COURSE: Võ Hoàng Bảo (bao_hrm) ====================
INSERT INTO courses (slug, title, member_name, mssv, subject_tag, description, visibility, invite_code) VALUES ('bao_hrm', 'Tuyến Bảo — Động Cơ Lương, Import Excel, Dự Án, Nghỉ Phép 2 Cấp & Mobile', 'Võ Hoàng Bảo', '3123411030', 'SGU-HRM', '6 Vòng thực chiến bám sát 53 commits của Bảo: Khóa pg_advisory_xact_lock & 12 cấu phần lương, Giờ ca cố định & holiday_paid_days, Phụ cấp dự án 0/50/100% & Excel Round-trip, Duyệt lương & ESS A4, Nghỉ phép 2 cấp & Cross-month, Đơn OT & Cloudinary.', 'PUBLIC', 'BAO_HRM') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_1';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 1, 'ZONE 1', 'Làng Động Cơ Lương 12 Cấu Phần', '💰 Động Cơ Lương', 'village', v_tid, 5, 'CHƯƠNG 1 (BẢO) • KHÓA GIAO DỊCH & ĐỘNG CƠ LƯƠNG 12 CẤU PHẦN', 'Khi 2 chuyên viên HR cùng bấm "Tính Lương" một kỳ hoặc 1 nhân viên thiếu hợp đồng làm sập cả đợt chạy lương toàn chuỗi, bảng lương công ty sẽ tê liệt!', 'Hoàn thành 5/5 thử thách bụi cỏ về pg_advisory_xact_lock, tính lại đơn lẻ fault-tolerant, 12 cấu phần lương và kiểm định OT approval gate.', 'Tiêu diệt Bóng Ma Trùng Bảng Lương để bảo vệ tính nguyên tử của hệ thống tính lương!', 'Bóng Ma Trùng Bảng Lương', 'ghost', 'Hù! Ta sẽ bấm Tính Lương 2 máy cùng lúc và ghi đè luôn các phiếu đã PAID!', 90, 110)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_1_1', 'Kiến Trúc Sư Payroll SP', false, 10, 7, '{"hair":"#e2e8f0","hairHi":"#fff","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","accent":"#fef08a","glasses":true}'::jsonb, 'Chào Bảo! Nhớ hàm sp_generate_monthly_payroll nay có 3 tham số hỗ trợ tính lại 1 người (p_employee_id) và không bao giờ đụng phiếu CONFIRMED/PAID nhé!', 'Lock Kỳ Lương & Tính Lại Chống Lỗi (20261120)', '• Xem <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock(hashtext(''payroll:'' || period))</code> khóa toàn kỳ kể cả khi chưa có dòng nào.<br>• Nhân viên thiếu hợp đồng được bỏ qua an toàn vào <code>skipped_employees</code> thay vì crash cả kỳ.<br>• <code>ensure_payroll_ot_procedure_is_approval_gated</code> kiểm tra mã nguồn SP trước khi chạy!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_1_2', 'Chuyên Gia 12 Cấu Phần', false, 14, 16, '{"hair":"#451a03","hairHi":"#b45309","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#38bdf8","pants":"#1e293b","accent":"#fff"}'::jsonb, 'Nắm chắc công thức Bottom-Up: BASE_SALARY_DEDUCTION trừ ngay trong total_earnings còn BH 10.5% + phạt 50k nằm trong total_deductions!', 'Công Thức Gross / Net & Bảo Hiểm 10.5%', '• <code>total_earnings = GREATEST(0, CONTRACT_SALARY - BASE_SALARY_DEDUCTION + OVERTIME)</code>.<br>• <code>gross_income = total_earnings + total_allowances + total_bonuses</code>.<br>• <code>total_deductions</code> gồm BH bắt buộc <strong>10.5%</strong> (8% BHXH + 1.5% BHYT + 1% BHTN) + phạt đi trễ &gt; 15p (<strong>50.000đ/lần</strong>).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_1_shop', 'Chị Chủ Trà Sữa', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Ghé mua Trà Sữa hồi máu trước khi tính lương nhé Bảo!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Slime Chạy Trùng Kỳ', 'bug_slime', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Dơi Thiếu Hợp Đồng', 'pool_bat', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cóc Trừ Nhầm Khấu Trừ', 'cors_toad', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_payroll_lock', 'payrolls.py — Lock & Fault-Tolerant Calc', 'backend/app/api/v1/endpoints/payrolls.py + 20261120_payroll_fault_tolerant_single_recalc.sql', 'Zone 1', '<strong>Chốt lương Chống Tranh chấp &amp; Tính lại Từng Nhân Viên (Live):</strong><br>
        • <code>lock_payroll_period(db, period)</code> dùng <code>pg_advisory_xact_lock(hashtext(''payroll:'' || period))</code> khóa giao dịch cả khi kỳ chưa có dòng nào.<br>
        • <code>sp_generate_monthly_payroll(p_period, p_hr_user_id, p_employee_id DEFAULT NULL)</code> hỗ trợ tính lại 1 người mà không đụng phiếu <code>CONFIRMED/PAID</code>; nhân viên chưa có HĐ hợp lệ được bỏ qua an toàn vào <code>skipped_employees</code>.<br>
        • <code>ensure_payroll_ot_procedure_is_approval_gated</code> soi <code>pg_get_functiondef</code> đảm bảo SP chỉ tính OT đã duyệt trong <code>attendance_overtime_approvals</code>.', 'async def lock_payroll_period(db, period):
    await db.execute(text("SELECT pg_advisory_xact_lock(hashtext(:key))"), {"key": f"payroll:{period}"})

async def execute_payroll_calculation(db, period: str, hr_id: int, employee_id: int | None = None) -> dict:
    await lock_payroll_period(db, period)
    await ensure_period_not_finalized(db, period)
    await ensure_payroll_ot_procedure_is_approval_gated(db)
    await ensure_ot_period_policy(db, period)
    if employee_id is None:
        await db.execute(text("CALL sp_calculate_monthly_commission(:period)"), {"period": period})
    await db.execute(
        text("CALL sp_generate_monthly_payroll(:period, :hr_id, :emp_id)"),
        {"period": period, "hr_id": hr_id, "emp_id": employee_id}
    )', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw1_1', 'WILD', 'quiz', 1, 'Hàm lock_payroll_period(db, period) trong payrolls.py dùng cơ chế nào để ngăn hai tiến trình cùng tính hoặc chốt một kỳ lương?', NULL, NULL, 'Tuyệt vời! Advisory transaction lock tự giải phóng khi COMMIT/ROLLBACK và khóa được cả kỳ lương rỗng.', 'Mở <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock(hashtext(''payroll:'' || period))</code> là chìa khóa chống race condition chuẩn PostgreSQL!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khóa toàn bộ bảng payrolls bằng LOCK TABLE ACCESS EXCLUSIVE khiến nhân viên không xem được phiếu lương cũ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gọi SELECT pg_advisory_xact_lock(hashtext(''payroll:'' || period)) để khóa giao dịch đúng theo kỳ lương kể cả khi chưa có dòng nào', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu biến boolean đang chạy vào một dictionary trong bộ nhớ RAM của tiến trình FastAPI', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tạo một dòng dữ liệu giả có employee_id = 0 trong bảng payrolls làm cờ khóa rồi xóa đi sau khi chạy xong', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw1_2', 'WILD', 'quiz', 2, 'Theo migration 20261120_payroll_fault_tolerant_single_recalc.sql, khi chạy tính lương toàn chuỗi mà có 1 nhân viên chưa có hợp đồng hợp lệ thì hệ thống xử lý ra sao?', NULL, NULL, 'Rất thực tế! Một hồ sơ thiếu hợp đồng không làm kẹt lương của cả chuỗi cửa hàng.', 'Nhớ nâng cấp <code>20261120</code>: <code>sp_generate_monthly_payroll(p_period, p_hr_user_id, p_employee_id DEFAULT NULL)</code> chịu lỗi (fault-tolerant) và trả <code>skipped_employees</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hủy bỏ (ROLLBACK) toàn bộ đợt tính lương của cả 60 nhân viên và trả về mã lỗi 500 Internal Server Error', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bỏ qua an toàn nhân viên thiếu hợp đồng, vẫn tính bình thường cho các nhân viên còn lại và báo cáo trong skipped_employees', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động tạo tạm một hợp đồng nháp mức lương 5.000.000đ để ép tính ra phiếu lương cho đủ danh sách', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lấy mức lương trung bình của phòng ban nhân viên đó để điền tạm vào cột contract_salary', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw1_3', 'WILD', 'quiz', 3, 'Trong sp_generate_monthly_payroll, khoản BASE_SALARY_DEDUCTION được cộng/trừ vào chỉ tiêu nào để tránh tính trùng hai lần?', NULL, NULL, 'Chuẩn kế toán Bottom-Up! Nhờ vậy Gross đã phản ánh đúng lương theo công thực tế trước khi trừ BH & phạt.', 'Cực kỳ hay bị hỏi xoáy! <code>BASE_SALARY_DEDUCTION</code> trừ ở <code>total_earnings</code> và có điều kiện <code>item_code != ''BASE_SALARY_DEDUCTION''</code> khi cộng <code>total_deductions</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trừ trực tiếp bên trong total_earnings (CONTRACT_SALARY - BASE_SALARY_DEDUCTION + OVERTIME) và loại trừ khỏi total_deductions', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cộng vào tổng thu nhập gross_income rồi trừ đồng thời cả trong total_earnings lẫn total_deductions', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ đưa vào total_deductions cùng với bảo hiểm 10.5% để giữ nguyên total_earnings bằng lương hợp đồng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không lưu vào payroll_details mà chỉ ghi chú dạng chuỗi văn bản ở cột adjustment_reason', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw1_4', 'WILD', 'quiz', 4, 'Hàm ensure_payroll_ot_procedure_is_approval_gated trong payrolls.py kiểm tra điều gì trước khi cho chạy Stored Procedure tính lương?', NULL, NULL, 'Chốt bảo vệ fail-closed (409) cực kỳ thông minh, chống triển khai nhầm bản SP cũ!', 'Nhớ kiến trúc tách biệt: <code>overtime_requests</code> là đề xuất, còn tiền lương chỉ được đọc <code>attendance_overtime_approvals</code> đã đối soát & duyệt!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra xem tất cả nhân viên đã bấm nút xác nhận nhận lương của tháng trước hay chưa', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đọc pg_get_functiondef của SP để bảo đảm OT chỉ lấy từ attendance_overtime_approvals (decision=APPROVED) và không đọc thẳng overtime_requests', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra kết nối internet tới Cloudinary để bảo đảm xuất được file ảnh phiếu lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra xem số giờ OT của mỗi chi nhánh có lớn hơn 100 giờ hay không', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw1_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 từ khóa bảo vệ khóa kỳ lương và 3 tham số của SP tính lương!', 'SELECT pg_advisory_xact_lock(hashtext(''payroll:'' || :period));
CALL sp_generate_monthly_payroll(:period, :hr_id, :emp_id);', NULL, 'Chuẩn xác! Bạn đã làm chủ tầng khóa và khởi chạy tính lương!', 'Xem lại <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock</code> và 3 tham số của <code>sp_generate_monthly_payroll</code>!', '{"blanks":["pg_advisory_xact_lock","sp_generate_monthly_payroll"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_1', 'BOSS', 'quiz', 1, 'Khi chạy tính lại (recalculate) cho kỳ lương đã có một số phiếu CONFIRMED/PAID, sp_generate_monthly_payroll xử lý phạm vi xóa như thế nào?', NULL, NULL, 'An toàn tài chính tuyệt đối — không bao giờ làm xê dịch phiếu lương đã chốt/chi trả!', 'Xem <code>bao_payroll_lock</code>: bước dọn dẹp của SP chỉ xóa <code>payment_status IN (''DRAFT'', ''NEEDS_RECALCULATION'')</code> theo phạm vi <code>p_employee_id</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa toàn bộ mọi phiếu lương trong kỳ bất kể trạng thái rồi sinh lại từ đầu cho đồng nhất', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ xóa và tính lại các dòng đang ở trạng thái DRAFT hoặc NEEDS_RECALCULATION, giữ nguyên tuyệt đối phiếu CONFIRMED/PAID', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chuyển các phiếu PAID ngược về DRAFT rồi mới tiến hành tính lại toàn bộ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép chạy tính lại khi bảng payrolls của kỳ đó chưa có bất kỳ dòng nào', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng thu nhập Gross, tổng bảo hiểm và tổng Net của kỳ :period theo từng trạng thái thanh toán!', 'SELECT payment_status, COUNT(payroll_id) AS total_slips,
       COALESCE(SUM(gross_income), 0) AS sum_gross,
       COALESCE(SUM(total_insurance), 0) AS sum_ins,
       COALESCE(SUM(net_salary), 0) AS sum_net
FROM payrolls WHERE salary_period = :period
GROUP BY payment_status ORDER BY payment_status;', 'SQL', 'Hạ gục Bóng Ma Trùng Bảng Lương! Mở khóa Zone 2 — Giờ Ca Cố Định & Ngày Lễ!', NULL, '{"mustHave":["payment_status","SUM","gross_income","GROUP BY"],"hint":"SELECT payment_status, COUNT, SUM(gross_income), SUM(total_insurance), SUM(net_salary) FROM payrolls WHERE salary_period = :period GROUP BY payment_status;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_2';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 2, 'ZONE 2', 'Hang Động Giờ Ca & Ngày Lễ', '⏰ Công & Lễ', 'cave', v_tid, 5, 'CHƯƠNG 2 (BẢO) • GIAO THOA CA CỐ ĐỊNH & NGÀY LỄ CÓ LƯƠNG', 'Tháng có ngày lễ 2/9 hay 30/4 từng dễ bị tính trùng công hoặc trừ sai mẫu số ngày công chuẩn! Còn nhân viên đi trễ 1 tiếng rồi nán lại sau ca 1 tiếng có được bù giờ vào lương chính không?', 'Hoàn thành 5/5 thử thách về fn_attendance_payable_hours (20261122), midpoint break, holiday_paid_days (20261123) và chống đếm trùng ngày lễ.', 'Hạ Quái Vật Lệch Công Ngày Lễ để chứng minh công thức tính công tuyệt đối chính xác!', 'Quái Vật Lệch Công Ngày Lễ', 'dbmonster', 'Grr! Ta sẽ đếm trùng ngày lễ vào cả chấm công thường lẫn holiday_paid_days để phình quỹ lương!', 100, 120)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_2_1', 'Thợ Mỏ Giờ Ca 20261122', false, 12, 5, '{"hair":"#1e1b4b","hairHi":"#6366f1","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","accent":"#fde047"}'::jsonb, 'Chú ý quy tắc mới ở migration 20261122: giờ công chính chỉ tính phần giao thoa với khung ca — không lấy giờ ở lại ngoài ca để bù đi trễ!', 'Giao Thoa Ca Cố Định & Midpoint Break (20261122)', '• Xem <code>bao_fixed_shift</code>: <code>v_overlap_hours = LEAST(actual, (LEAST(check_out, shift_end) - GREATEST(check_in, shift_start))/3600)</code>.<br>• Chỉ trừ giờ nghỉ giữa ca (<code>break_minutes</code>) khi phiên làm việc phủ qua điểm giữa ca (<code>check_in &lt;= midpoint AND check_out &gt;= midpoint</code>).<br>• Grace 15p chỉ miễn phạt 50k, không cộng thêm giờ công chính!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_2_2', 'Nhà Giả Kim Ngày Lễ', false, 16, 17, '{"hair":"#f8fafc","hairHi":"#fff","coat":"#db2777","coatSh":"#9d174d","coatHi":"#f472b6","pants":"#312e81","accent":"#38bdf8","glasses":true}'::jsonb, 'Migration 20261123 đã chuẩn hóa cực đẹp: công chuẩn chỉ trừ Chủ Nhật, còn ngày lễ được hưởng lương riêng qua holiday_paid_days!', 'Chuẩn Hóa Ngày Lễ Có Lương (20261123)', '• <code>v_payroll_period_working_days</code> tính <code>auto_standard_days</code> chỉ loại <strong>Chủ Nhật</strong> (không trừ ngày lễ khỏi mẫu số).<br>• <code>fn_employee_holiday_paid_days</code> cộng ngày lễ có lương cho nhân viên đủ điều kiện (không nghỉ thai sản, có hợp đồng hợp lệ).<br>• Chống đếm trùng: CTE chấm công thường loại trừ ngày lễ (<code>AND NOT d.is_holiday</code>)!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Tiểu Quỷ Bù Giờ Chui', 'null_imp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bọ Đếm Trùng Lễ', 'dup_beetle', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Golem Nghỉ Giữa Ca', 'shard_golem', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_fixed_shift', '20261122 & 20261123 — Giờ Ca & Ngày Lễ', 'backend/migrations/20261122_payroll_fixed_shift_hours.sql + 20261123_holiday_paid_leave_standardization.sql', 'Zone 2', '<strong>Chuẩn hóa Giờ Ca Cố Định &amp; Ngày Lễ Có Lương (Live):</strong><br>
        • <code>fn_attendance_payable_hours</code> chỉ tính phần <strong>giao thoa</strong> <code>[check_in, check_out] ∩ [shift_start, shift_end]</code> — ở lại ngoài ca không bù được đi trễ; trừ giờ nghỉ giữa ca nếu bao trùm <code>midpoint</code>.<br>
        • <code>20261123</code> thêm cột <code>payrolls.holiday_paid_days</code>: công chuẩn <code>auto_standard_days</code> chỉ trừ <strong>Chủ Nhật</strong> (không trừ ngày lễ khỏi mẫu số nữa), còn ngày lễ được cộng qua <code>fn_employee_holiday_paid_days</code>!', 'v_overlap_hours := LEAST(
    GREATEST(0, COALESCE(p_actual_hours, 0)),
    GREATEST(0, EXTRACT(EPOCH FROM (
        LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)
    )) / 3600.0)
);
v_midpoint := v_window_start + ((v_window_end - v_window_start) * 0.5);
IF v_break_minutes > 0 AND p_check_in <= v_midpoint AND p_check_out >= v_midpoint THEN
    v_break_hours := LEAST(v_credited_before_break, v_break_minutes / 60.0);
END IF;
RETURN ROUND(GREATEST(0, LEAST(v_cap_hours, v_credited_before_break - v_break_hours)), 2);', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'db_erd', '🗄️ Sơ Đồ ERD & DB 60 Bảng', 'Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)', 'DATABASE', '<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.', '', 'erDiagram
    employees ||--o| users : "1-1 (UNIQUE employee_id, CASCADE)"
    users ||--o{ user_roles : "1-N (App giới hạn 1 role)"
    roles ||--o{ user_roles : "1-N"
    roles ||--o{ role_permissions : "M-N"
    permissions ||--o{ role_permissions : "M-N"
    users ||--o{ audit_logs : "1-N (ON DELETE SET NULL)"

    departments ||--o{ employees : "1-N"
    stores ||--o{ employees : "1-N (SET NULL)"
    positions ||--o{ employees : "1-N"
    education_levels ||--o{ employees : "1-N"
    employees ||--o{ contracts : "1-N (CASCADE)"
    employees ||--o{ resignation_requests : "1-N"

    employees ||--o{ payrolls : "1-N (UNIQUE emp+period)"
    payrolls ||--o{ payroll_details : "1-N (12 cấu phần)"
    payrolls ||--o| payroll_manual_adjustments : "1-1"
    employees ||--o{ employee_sales : "1-N (Generated total_revenue)"
    employee_sales ||--o| commissions : "1-1"
    employees ||--o{ attendances : "1-N"
    employees ||--o{ leave_requests : "1-N"
    leave_types ||--o{ leave_requests : "1-N"', true, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw2_1', 'WILD', 'quiz', 1, 'Theo hàm fn_attendance_payable_hours (migration 20261122), nếu nhân viên đi trễ 1 giờ trong ca 08:00–17:00 rồi tự ý ở lại tới 18:00 thì giờ công chính được tính thế nào?', NULL, NULL, 'Rất chuẩn xác! Quy tắc strict fixed-shift intersection triệt tiêu kẽ hở tự ý đổi giờ làm.', 'Mở <code>bao_fixed_shift</code>: <code>LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)</code> — phần ngoài ca không bao giờ bù cho phần thiếu trong ca!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vẫn tính đủ 8 giờ công chính vì tổng thời gian ở tại cửa hàng đủ 8 tiếng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ tính phần giao thoa với khung ca [08:00, 17:00] nên bị thiếu 1 giờ; ở lại ngoài ca không được bù cho đi trễ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chuyển 1 giờ ở lại sau 17:00 thành 1.5 giờ OT mà không cần đơn duyệt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hủy bỏ hoàn toàn ngày công hôm đó về 0 giờ vì check-out vượt quá giờ kết thúc ca', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw2_2', 'WILD', 'quiz', 2, 'Điều kiện nào trong fn_attendance_payable_hours kích hoạt việc trừ giờ nghỉ giữa ca (v_break_minutes)?', NULL, NULL, 'Tinh tế! Nhân viên chỉ làm nửa ca sáng hoặc nửa ca chiều sẽ không bị trừ oan giờ nghỉ trưa!', 'Xem <code>bao_fixed_shift</code>: điều kiện <code>p_check_in &lt;= v_midpoint AND p_check_out &gt;= v_midpoint</code> giúp không trừ oan nhân viên làm nửa ca!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trừ cố định 1 giờ nghỉ trưa cho mọi lượt chấm công kể cả khi nhân viên chỉ làm nửa buổi sáng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ trừ khi v_break_minutes > 0 và khoảng làm việc bao phủ điểm giữa ca (check_in <= midpoint AND check_out >= midpoint)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không bao giờ trừ giờ nghỉ giữa ca vì công thức ca chuẩn đã trừ sẵn 15 phút grace period', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ trừ giờ nghỉ giữa ca đối với các ca làm việc vào ngày Chủ Nhật hoặc ngày lễ', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw2_3', 'WILD', 'quiz', 3, 'Trong migration 20261123, ngày lễ công cộng (public_holidays) được hạch toán thế nào vào công chuẩn tháng và bảng lương?', NULL, NULL, 'Chuẩn quy chế kế toán hiện đại! Giữ đơn giá công ổn định và minh bạch số ngày nghỉ lễ hưởng lương.', 'Nhớ 2 thay đổi lớn của <code>20261123</code>: mẫu số chỉ loại Chủ Nhật (<code>DOW &lt;&gt; 0</code>) và cộng ngày lễ qua <code>fn_employee_holiday_paid_days</code> vào cột <code>holiday_paid_days</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trừ ngày lễ ra khỏi mẫu số công chuẩn tháng nên tháng có nhiều lễ thì đơn giá một ngày công tăng vọt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Mẫu số auto_standard_days chỉ trừ Chủ Nhật; ngày lễ đủ điều kiện được ghi nhận hưởng lương qua cột payrolls.holiday_paid_days', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân viên phải tự nộp đơn xin nghỉ phép năm cho các ngày lễ mới được tính lương ngày đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ tính hưởng lương ngày lễ cho cấp quản lý còn nhân viên bán hàng phải đi làm mới có lương', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw2_4', 'WILD', 'quiz', 4, 'Nhóm đối tượng nào KHÔNG được cộng ngày lễ hưởng lương trong fn_employee_holiday_paid_days?', NULL, NULL, 'Chuẩn luật BHXH & lao động! Nghỉ thai sản hưởng chế độ BHXH nên không hưởng trùng lương lễ công ty.', 'Nhớ 3 điều kiện của <code>fn_employee_holiday_paid_days</code>: đang trong thời gian làm việc + có hợp đồng hợp lệ ngày lễ + không trong thời gian <code>THAI_SAN</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân viên có hợp đồng thử việc hoặc nhân viên bán hàng làm việc xoay ca tại chi nhánh cửa hàng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân viên chưa gia nhập, đã nghỉ việc, không có hợp đồng hợp lệ ngày lễ hoặc đang nghỉ thai sản (THAI_SAN)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân viên đã sử dụng hết toàn bộ 12 ngày phép năm tiêu chuẩn trước thời điểm diễn ra ngày lễ đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân viên có từ một lần đi muộn quá 15 phút bị phạt tiền trong cùng kỳ lương của tháng đó', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw2_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 hàm tính giao thoa đầu/cuối ca trong fn_attendance_payable_hours!', 'LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)', NULL, 'Chuẩn công thức giao thoa 2 đoạn thời gian!', 'Giao thoa của <code>[A, B]</code> và <code>[C, D]</code> luôn là <code>LEAST(B, D) - GREATEST(A, C)</code>!', '{"blanks":["LEAST","GREATEST"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_1', 'BOSS', 'quiz', 1, 'Vì sao khi một kỳ lương đã có phiếu CONFIRMED/PAID, việc thêm ngày lễ mới vào public_holidays sẽ KHÔNG làm đổi công chuẩn của kỳ đã chốt đó?', NULL, NULL, 'Chuẩn nguyên tắc bất biến dữ liệu kế toán lịch sử!', 'Nhớ thứ tự ưu tiên của <code>fn_payroll_standard_days</code>: <code>COALESCE(locked_standard_days, override_working_days, auto_standard_days)</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì hệ thống tự động xóa ngày lễ mới nếu nó rơi vào năm hiện tại', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì fn_payroll_standard_days ưu tiên locked_standard_days cho kỳ đã chốt và endpoint holidays cũng chặn sửa ngày lễ thuộc kỳ đã chốt', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì cột standard_working_days luôn cố định bằng 26 cho mọi tháng trong năm', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì bảng public_holidays không có khóa liên kết gì với quy trình tính lương', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng ngày công thực tế, ngày lễ hưởng lương (holiday_paid_days) và lương Net theo từng nhân viên kỳ :period!', 'SELECT e.employee_code, e.full_name, p.actual_working_days, p.holiday_paid_days, p.net_salary
FROM payrolls p
JOIN employees e ON p.employee_id = e.employee_id
WHERE p.salary_period = :period
ORDER BY p.net_salary DESC;', 'SQL', 'Hạ gục Quái Vật Lệch Công Ngày Lễ! Mở khóa Zone 3 — Excel Round-Trip & Dự Án 0/50/100%!', NULL, '{"mustHave":["holiday_paid_days","actual_working_days","JOIN","ORDER BY"],"hint":"SELECT e.employee_code, e.full_name, p.actual_working_days, p.holiday_paid_days, p.net_salary FROM payrolls p JOIN employees e...","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_3';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 3, 'ZONE 3', 'Pháo Đài Excel & Dự Án Bậc Thang', '📊 Excel & Dự Án', 'cyber', v_tid, 5, 'CHƯƠNG 3 (BẢO) • EXCEL EXPORT–IMPORT ROUND-TRIP & PHỤ CẤP DỰ ÁN', 'Kế toán thường muốn xuất Excel ra chỉnh phụ cấp/thưởng rồi nhập ngược lại — nếu không có cơ chế Preview Rollback và _TZ_META baseline, file cũ sẽ ghi đè hỏng sạch dữ liệu chấm công thật!', 'Vượt qua 5/5 thử thách về _TZ_META template_stamp, Preview rollback trong finally:, revert batch và Phụ cấp Dự án 0%/50%/100% (20261205).', 'Đánh bại Hacker File Excel Cũ để làm chủ quy trình Import/Export an toàn chuẩn doanh nghiệp!', 'Hacker File Excel Cũ', 'hacker', 'Hehe! Ta sẽ tải lên file Excel xuất từ 3 ngày trước để ghi đè mất toàn bộ ngày công mới sửa!', 110, 130)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_3_1', 'Kỹ Sư Round-Trip Excel', false, 9, 4, '{"hair":"#0f172a","hairHi":"#475569","cap":"#1d4ed8","coat":"#1e40af","coatSh":"#1e3a8a","coatHi":"#3b82f6","pants":"#0f172a","accent":"#facc15"}'::jsonb, 'Điểm ăn tiền nhất ở commit 944d3c4 là luồng Export → Sửa 7 cột → Import Preview chạy thử SP rồi ROLLBACK trong finally:!', 'Excel Round-Trip, _TZ_META & Revert Batch', '• Xem <code>bao_import_tier</code>: file Export 29 cột nhúng sheet ẩn <code>_TZ_META</code> (chứa <code>template_stamp</code> &amp; baseline ngày công từng NV).<br>• <code>POST /import/preview</code> mô phỏng tính lương thật ra <code>net_before/net_after</code> rồi <strong>luôn <code>await db.rollback()</code></strong>.<br>• <code>POST /import/revert</code> hoàn tác cả lô <code>payroll_import_batches</code> về công máy chấm công.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_3_2', 'Quản Lý Dự Án Bậc Thang', false, 16, 18, '{"hair":"#6d28d9","hairHi":"#c084fc","coat":"#581c87","coatSh":"#3b0764","coatHi":"#9333ea","pants":"#0f172a","accent":"#4ade80","glasses":true}'::jsonb, 'Nhớ công thức phụ cấp dự án 3 mức (0% / 50% / 100%) ở migration mới nhất 20261205 nhé!', 'Phụ Cấp Dự Án Theo Bậc (20261205)', '• Chỉ tính cho dự án ở trạng thái <code>IN_PROGRESS</code>, <code>ACTIVE</code>, <code>COMPLETED</code> (loại <code>PLANNING/CANCELLED</code>).<br>• So số ngày tham gia <code>active_days</code> với số ngày trong tháng <code>month_days</code>:<br>  - Đủ tháng (<code>=</code>): <strong>100%</strong> • Từ nửa tháng (<code>*2 &gt;=</code>): <strong>50%</strong> • Dưới nửa tháng: <strong>0%</strong>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Ma Trơi Ghi Đè Công', 'token_wisp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Nhện File Cũ Hết Hạn', 'brute_spider', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Drone Dự Án Cancelled', 'bypass_drone', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_import_tier', '20261205 — Excel Round-Trip & Dự Án 0/50/100%', 'backend/migrations/20261205_payroll_import_and_project_tier.sql + core/payroll_import.py', 'Zone 3', '<strong>Excel Export–Import Round-trip &amp; Phụ cấp Dự án Theo Bậc (Live 01/12):</strong><br>
        • File Export nhúng sheet ẩn <code>_TZ_META</code> (chứa <code>template_stamp</code> chống ghi đè cũ &amp; baseline từng NV để chỉ ghi đè khi số ngày thực sự bị sửa).<br>
        • <code>POST /payrolls/import/preview</code> chạy thử toàn bộ <code>execute_payroll_calculation</code> trong transaction để hiện chính xác <code>net_before / net_after</code> rồi <strong>luôn gọi <code>await db.rollback()</code> trong <code>finally:</code></strong>!<br>
        • <strong>PROJECT_ALLOWANCE (Option 2a):</strong> đủ cả tháng = <code>100%</code>, <code>active_days * 2 &gt;= month_days</code> = <code>50%</code>, dưới nửa tháng = <code>0%</code>!', 'CASE
    WHEN base.active_days = base.month_days THEN 100
    WHEN base.active_days * 2 >= base.month_days THEN 50
    ELSE 0
END AS tier_pct,
CASE
    WHEN base.active_days = base.month_days THEN base.monthly_allowance
    WHEN base.active_days * 2 >= base.month_days THEN ROUND(base.monthly_allowance * 0.5, 0)
    ELSE 0
END AS earned_amount
-- Từ project_members JOIN projects WHERE prj.status IN (''IN_PROGRESS'', ''ACTIVE'', ''COMPLETED'')', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw3_1', 'WILD', 'quiz', 1, 'Trong POST /api/v1/payrolls/import/preview, làm sao hệ thống tính được chính xác net_before và net_after bằng Stored Procedure thật mà KHÔNG làm thay đổi dữ liệu trong DB?', NULL, NULL, 'Kỹ thuật transactional dry-run cực đỉnh! Chính xác 100% như chạy thật và sạch bóng DB!', 'Khi cô hỏi về <code>/import/preview</code>, nhấn mạnh ngay: chạy thử <code>execute_payroll_calculation</code> trong transaction để lấy đúng <code>net_before/net_after</code> rồi <strong>bắt buộc <code>await db.rollback()</code> trong <code>finally:</code></strong>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhân bản toàn bộ 60 bảng sang một database tạm mới rồi xóa database đó sau khi xem trước', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chạy thử upsert override và execute_payroll_calculation bên trong transaction rồi luôn gọi await db.rollback() trong khối finally:', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ ước lượng gần đúng bằng công thức cộng trừ đơn giản ở JavaScript trên trình duyệt Web', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu tạm kết quả vào DB thật trước, nếu người dùng không bấm Xác nhận sau 5 phút mới xóa', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw3_2', 'WILD', 'quiz', 2, 'Sheet ẩn _TZ_META trong file Excel xuất ra từ GET /payrolls/export/excel lưu baseline ngày công từng nhân viên để giải quyết vấn đề gì?', NULL, NULL, 'Rất tinh tế! Tách bạch hoàn toàn Attendance Override với Extra-Only Override!', 'Xem <code>bao_import_tier</code>: <code>_TZ_META</code> lưu <code>template_stamp</code> (khóa lạc quan) + baseline từng nhân viên để những dòng không sửa ngày công vẫn giữ nguyên dữ liệu máy chấm công!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để ẩn mật khẩu đăng nhập của kế toán trưởng tránh người khác mở được file Excel', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để khi import ngược lại chỉ kích hoạt ghi đè công cho những dòng thực sự bị sửa ngày, không vô tình ghi đè công máy của các dòng chỉ thêm thưởng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động dịch toàn bộ tên nhân viên sang chữ in hoa khi mở bằng Microsoft Excel', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để nén dung lượng file .xlsx xuống dưới 100KB trước khi gửi qua email', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw3_3', 'WILD', 'quiz', 3, 'Theo migration 20261205, một nhân viên tham gia dự án ACTIVE đúng 15 ngày trong tháng có 30 ngày sẽ nhận bao nhiêu % phụ cấp dự án (PROJECT_ALLOWANCE)?', NULL, NULL, 'Chuẩn Option 2a (0% / 50% / 100%) bằng phép nhân nguyên tránh sai số dấu phẩy động!', 'Mở <code>bao_import_tier</code>: kiểm tra <code>active_days = month_days → 100%</code>, <code>active_days * 2 &gt;= month_days → 50%</code>, ngược lại <code>0%</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhận 100% vì đã vượt mốc 14 ngày làm việc tối thiểu trong tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhận 50% vì active_days * 2 >= month_days (15 * 2 >= 30) nhưng chưa đủ trọn tháng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhận 0% vì chỉ các nhân viên tham gia trọn 100% số ngày lịch trong tháng mới được hưởng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Nhận tỷ lệ lẻ chính xác 15/30 nhân thêm hệ số thưởng KPI cá nhân', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw3_4', 'WILD', 'quiz', 4, 'Khi HR phát hiện lô import Excel bị nhầm số liệu, endpoint POST /api/v1/payrolls/import/revert thực hiện những bước nào?', NULL, NULL, 'Quy trình hoàn tác 1 nút bấm an toàn, minh bạch và có dấu vết kiểm toán đầy đủ!', 'Nhớ 4 bước của <code>/import/revert</code>: đánh dấu <code>REVERTED</code> → xóa <code>payroll_import_overrides</code> → chạy lại <code>execute_payroll_calculation</code> từ dữ liệu máy → ghi <code>REVERT_PAYROLL_IMPORT</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa toàn bộ bảng payrolls của kỳ lương đó và buộc HR phải tự nhập lại từng nhân viên bằng tay', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đánh dấu batch là REVERTED, xóa các dòng payroll_import_overrides của kỳ, chạy lại tính lương từ công máy chấm công và ghi audit_logs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ ẩn tên file Excel khỏi lịch sử import còn giữ nguyên số tiền thưởng đã cộng vào phiếu lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khóa luôn chức năng import Excel của kỳ đó vĩnh viễn không cho nhập lại nữa', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw3_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 ngưỡng bậc phụ cấp dự án (100% và 50%) trong migration 20261205!', 'CASE
  WHEN active_days = month_days THEN monthly_allowance
  WHEN active_days * 2 >= month_days THEN ROUND(monthly_allowance * 0.5, 0)
  ELSE 0
END', NULL, 'Chuẩn bài! Sẵn sàng đập tan Boss Excel!', 'Xem lại <code>bao_import_tier</code>: đủ <code>month_days</code> hưởng 100%, nửa tháng trở lên nhân <code>0.5</code>!', '{"blanks":["month_days","0.5"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_1', 'BOSS', 'quiz', 1, 'Cơ chế nào ngăn người dùng nạp nhầm một file Excel cũ đã xuất ra trước khi dữ liệu lương kỳ đó bị thay đổi?', NULL, NULL, 'Optimistic Concurrency Control trên file Excel — thiết kế cực kỳ sắc sảo!', 'Trong <code>payroll_import.py</code>, <code>template_stamp</code> trong <code>_TZ_META</code> đảm bảo phát hiện ngay file đã lỗi thời trước khi cho xác nhận import!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra kích thước tệp tin phải bằng đúng kích thước tệp mẫu ban đầu tới từng byte', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra template_stamp (khóa lạc quan) lưu trong sheet ẩn _TZ_META đối chiếu với trạng thái mới nhất của kỳ lương', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép import file trong vòng đúng 60 giây tính từ lúc bấm tải xuống', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Yêu cầu người dùng phải đổi tên file theo đúng mã nhân viên của mình trước khi tải lên', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy lịch sử các lô import Excel đang ACTIVE của kỳ :period kèm tổng Net!', 'SELECT batch_id, file_name, created_count, updated_count, total_net, status
FROM payroll_import_batches
WHERE salary_period = :period AND status = ''ACTIVE''
ORDER BY imported_at DESC;', 'SQL', 'Hạ gục Hacker File Excel Cũ! Mở khóa Zone 4 — Duyệt Lương & ESS!', NULL, '{"mustHave":["payroll_import_batches","ACTIVE","total_net","ORDER BY"],"hint":"SELECT batch_id, file_name, ..., total_net, status FROM payroll_import_batches WHERE salary_period = :period AND status = ACTIVE ORDER BY imported_at DESC;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_4';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 4, 'ZONE 4', 'Thành Phố Duyệt Lương & ESS A4', '💳 Duyệt Lương', 'autumn', v_tid, 5, 'CHƯƠNG 4 (BẢO) • QUY TRÌNH DUYỆT LƯƠNG, ĐIỀU CHỈNH & TỔNG HỢP NĂM', 'Một phiếu lương đang có cờ NEEDS_RECALCULATION hoặc điều chỉnh tay không có lý do rõ ràng mà vẫn bấm duyệt PAID sẽ gây khiếu nại lương toàn chuỗi!', 'Hoàn thành 5/5 thử thách về ensure_fresh_payroll, ManualAdjustmentRow, /unconfirm & /reopen-period, và quy tắc tổng hợp annual_salary mới nhất (9feaa5d).', 'Hạ Búa Duyệt Ẩu Bảng Lương để bảo vệ tính minh bạch từ bản nháp tới phiếu in A4!', 'Búa Duyệt Ẩu Bảng Lương', 'hammer', 'Cứ bấm PAID thẳng từ DRAFT cho nhanh! Ai thèm quan tâm NEEDS_RECALCULATION với lý do điều chỉnh!', 115, 140)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_4_1', 'Kế Toán Trưởng C&B', false, 10, 5, '{"hair":"#451a03","hairHi":"#b45309","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Nhớ rõ 4 điều kiện của ensure_fresh_payroll trước khi cho confirm-all và quy tắc giữ điều chỉnh tay sau khi tính lại nhé!', 'ensure_fresh_payroll & Bảo toàn Điều chỉnh Tay', '• Xem <code>bao_payroll_flow</code>: <code>ensure_fresh_payroll</code> chặn duyệt nếu thiếu calculation run, có OT cập nhật mới hơn, có phiếu <code>NEEDS_RECALCULATION</code> hoặc lệch công chuẩn.<br>• <code>PUT /payrolls/{id}/adjustments</code> bắt buộc lý do ≥ 5 ký tự và được áp lại tự động qua <code>reapply_payroll_adjustments</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_4_2', 'Chuyên Viên ESS & A4', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#475569","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#334155","accent":"#fff","glasses":true}'::jsonb, 'Nhớ cập nhật mới nhất ngày 01/12 (commit 9feaa5d): tổng hợp thu nhập năm chỉ cộng các tháng CONFIRMED/PAID cho tất cả mọi role!', 'Annual Summary (9feaa5d), Deep-Links & In A4', '• <code>GET /payrolls/employee/{id}/annual</code> chỉ cộng các kỳ <code>CONFIRMED/PAID</code> (kể cả khi HR_MANAGER/DIRECTOR xem) và trả <code>net_salary_in_words</code>.<br>• SubForm nay hiển thị thêm <code>ManualAdjustmentRow</code> + <strong>deep-links</strong> nhảy thẳng từ Phiếu lương sang Chấm công / Nghỉ phép!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_4_shop', 'Trà Sữa Chi Nhánh 4', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Tiếp năng lượng cho vòng 4 nhé Bảo!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bot Duyệt Phiếu Cũ', 'orphan_bot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cáo Xóa Điều Chỉnh', 'mail_fox', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Hồn Ma Lệch Tổng Năm', 'pass_phantom', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_payroll_flow', 'PayrollPage, Adjustments & Annual Salary', 'backend/app/api/v1/endpoints/payrolls.py + frontend-web/src/pages/PayrollPage.tsx', 'Zone 4', '<strong>Quy trình DRAFT → CONFIRMED → PAID, Điều chỉnh &amp; Tổng hợp Năm:</strong><br>
        • <code>PUT /payrolls/{id}/adjustments</code> (0–100M VNĐ, lý do ≥ 5 ký tự, khóa <code>FOR UPDATE</code>) được giữ nguyên sau mỗi lần tính lại nhờ <code>reapply_payroll_adjustments</code>.<br>
        • <code>ensure_fresh_payroll</code> chặn duyệt <code>CONFIRMED</code> nếu có phiếu <code>NEEDS_RECALCULATION</code> hoặc quyết định OT mới hơn <code>calculated_at</code>.<br>
        • Commit <code>9feaa5d</code>: <code>/employee/{id}/annual</code> tổng hợp <strong>chỉ các tháng CONFIRMED/PAID</strong> cho mọi vai trò (kể cả HR_MANAGER/DIRECTOR) và kèm <code>net_salary_in_words</code>.', '# Quy trình kiểm soát độ tươi dữ liệu trước khi confirm-all:
# 1. Phải có bản ghi payroll_calculation_runs cho kỳ lương
# 2. Không có quyết định OT nào cập nhật sau calculated_at
# 3. Không có phiếu lương nào đang gắn cờ NEEDS_RECALCULATION
# 4. standard_working_days khớp v_payroll_period_working_days.applied_standard_days
# Sau sp_generate_monthly_payroll:
# gross_income = total_earnings + total_allowances + total_bonuses
# net_salary = gross_income - total_deductions (BH 10.5% + phạt trễ >15p = 50k)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw4_1', 'WILD', 'quiz', 1, 'Hàm ensure_fresh_payroll sẽ CHẶN thao tác chốt duyệt (confirm-all) trong trường hợp nào sau đây?', NULL, NULL, 'Chặn đứng rủi ro chốt nhầm số liệu lương cũ đã lạc hậu so với chấm công/OT!', 'Nhớ 4 chốt chặn của <code>ensure_fresh_payroll</code> trong <code>bao_payroll_flow</code>: phải có run, không có OT mới hơn, không còn <code>NEEDS_RECALCULATION</code>, khớp công chuẩn!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi tất cả nhân viên đều đã có phiếu lương ở trạng thái DRAFT khớp với ngày công chuẩn mới nhất', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi có quyết định duyệt OT mới hơn thời điểm tính lương (calculated_at) hoặc còn phiếu gắn cờ NEEDS_RECALCULATION', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi có ít nhất một nhân viên có khoản thưởng KPI bằng 0 đồng trong kỳ lương đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi kế toán chưa bấm nút xuất file báo cáo Excel ra máy tính cá nhân', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw4_2', 'WILD', 'quiz', 2, 'Khi HR nhập điều chỉnh tay (PUT /payrolls/{id}/adjustments) rồi sau đó chạy tính lại lương cho kỳ đó, khoản điều chỉnh tay này xử lý thế nào?', NULL, NULL, 'Trải nghiệm thực tế cực tốt cho HR — không bị mất công nhập lại điều chỉnh!', 'Nhớ tách bạch <code>payroll_manual_adjustments</code> + hàm <code>reapply_payroll_adjustments</code> chạy ngay sau SP!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bị xóa mất hoàn toàn vì Stored Procedure tính lại toàn bộ bảng từ đầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Được lưu bền vững ở bảng payroll_manual_adjustments và tự động áp lại qua reapply_payroll_adjustments sau khi SP chạy xong', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động cộng gấp đôi số tiền mỗi lần HR bấm nút tính lại bảng lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ được áp dụng cho các phiếu đã chuyển sang trạng thái PAID', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw4_3', 'WILD', 'quiz', 3, 'Theo commit 9feaa5d (01/12/2026), API tổng hợp thu nhập năm (/payrolls/employee/{id}/annual) cộng gộp các tháng ở trạng thái nào?', NULL, NULL, 'Chính xác tuyệt đối theo commit mới nhất 9feaa5d!', 'Commit <code>9feaa5d</code> đã thống nhất <code>annual_salary</code> chỉ tính các kỳ <code>CONFIRMED/PAID</code> cho cả HR/DIRECTOR để số liệu năm luôn chuẩn!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cộng tất cả các tháng kể cả bản nháp DRAFT khi người xem là HR_MANAGER hoặc DIRECTOR', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ tổng hợp các tháng đã ở trạng thái CONFIRMED hoặc PAID thống nhất cho mọi vai trò để tránh lệch số liệu nháp', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cộng duy nhất các tháng đã PAID còn bỏ qua toàn bộ các tháng đang CONFIRMED', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tính bằng cách lấy lương hợp đồng tháng hiện tại nhân cố định với 12 tháng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw4_4', 'WILD', 'quiz', 4, 'Sự khác nhau giữa POST /payrolls/{id}/unconfirm và POST /payrolls/reopen-period là gì?', NULL, NULL, 'Phân biệt rạch ròi 2 tình huống sửa sai đơn lẻ và sửa sai toàn kỳ!', 'Cả <code>/unconfirm</code> (<code>UNCONFIRM_PAYROLL</code>) và <code>/reopen-period</code> (<code>REOPEN_PAYROLL_PERIOD</code>) đều bắt buộc nhập lý do và ghi đầy đủ vào <code>audit_logs</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'unconfirm hạ 1 phiếu CONFIRMED chưa trả về DRAFT; reopen-period mở lại cả kỳ (kể cả CONFIRMED/PAID) về NEEDS_RECALCULATION và xóa payment_date', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả hai đều xóa vĩnh viễn toàn bộ phiếu lương của kỳ đó khỏi bảng payrolls', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'unconfirm chỉ dành cho nhân viên tự bấm trên cổng ESS còn reopen-period dành cho Cửa hàng trưởng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'reopen-period chỉ đổi nhãn hiển thị ở giao diện Web mà không ghi nhật ký audit_logs', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw4_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 trạng thái phiếu lương được phép cộng vào báo cáo thu nhập năm (9feaa5d)!', 'WHERE employee_id = :eid
  AND salary_period LIKE :year || ''-%''
  AND payment_status IN (''CONFIRMED'', ''PAID'')', NULL, 'Chuẩn xác 100% theo code LIVE!', 'Chỉ cộng <code>CONFIRMED</code> và <code>PAID</code> để số liệu thu nhập năm luôn đáng tin cậy!', '{"blanks":["CONFIRMED","PAID"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_1', 'BOSS', 'quiz', 1, 'Trên màn hình GET /api/v1/payrolls, nhân viên thường (EMPLOYEE) và Cửa hàng trưởng (STORE_MANAGER) chỉ được nhìn thấy phiếu lương ở những trạng thái nào?', NULL, NULL, 'Bảo mật số liệu nháp tuyệt đối — nhân viên chỉ thấy khi HR đã thẩm định xong!', 'Trong <code>payrolls.py</code>, mọi truy vấn của <code>EMPLOYEE</code> và <code>STORE_MANAGER</code> đều lọc chặt <code>payment_status IN (''CONFIRMED'', ''PAID'')</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Thấy cả phiếu DRAFT để tự góp ý chỉnh sửa trực tiếp với phòng Nhân sự', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ thấy các phiếu đã ở trạng thái CONFIRMED hoặc PAID, tuyệt đối ẩn phiếu DRAFT/NEEDS_RECALCULATION', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ thấy phiếu lương khi đã qua tháng kế tiếp ít nhất 15 ngày', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không xem được phiếu lương trên Web, chỉ xem được trên ứng dụng di động', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng thu nhập Net năm :year của nhân viên :eid chỉ tính các kỳ CONFIRMED/PAID!', 'SELECT employee_id, COUNT(payroll_id) AS paid_months,
       COALESCE(SUM(gross_income), 0) AS annual_gross,
       COALESCE(SUM(net_salary), 0) AS annual_net
FROM payrolls
WHERE employee_id = :eid AND salary_period LIKE :year || ''-%''
  AND payment_status IN (''CONFIRMED'', ''PAID'') GROUP BY employee_id;', 'SQL', 'Đập tan Búa Duyệt Ẩu! Mở khóa Zone 5 — Nghỉ Phép 2 Cấp & Cross-Month!', NULL, '{"mustHave":["CONFIRMED","PAID","SUM","GROUP BY"],"hint":"SELECT employee_id, COUNT, SUM(gross_income), SUM(net_salary) FROM payrolls WHERE ... AND payment_status IN (''CONFIRMED'', ''PAID'') GROUP BY employee_id;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_5';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 5, 'ZONE 5', 'Tháp Tuyết Nghỉ Phép 2 Cấp', '🗓️ Nghỉ Phép', 'snow', v_tid, 5, 'CHƯƠNG 5 (BẢO) • NGHỈ PHÉP 2 CẤP, VẮT THÁNG & LIÊN KẾT LƯƠNG', 'Một đơn nghỉ kéo dài từ 29/10 sang 03/11 vắt qua 2 kỳ lương, hay đơn của HR bị tự duyệt sẽ làm sai toàn bộ phép năm và khấu trừ lương của cả 2 tháng!', 'Hoàn thành 5/5 thử thách về trạng thái STORE_APPROVED → HR_APPROVED, tạo đơn hộ chung POST /leaves, tách ngày vắt tháng (generate_series) và khóa kỳ lương khi hủy đơn.', 'Hạ Rồng Phép Vắt Tháng để chứng minh sự ăn khớp tuyệt đối giữa Nghỉ phép và Tiền lương!', 'Rồng Phép Vắt Tháng', 'dragon', 'GẦM!! Ngươi tách nổi ngày nghỉ vắt qua 2 tháng và chặn duyệt nhầm vai trò DIRECTOR không?', 140, 170)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_5_1', 'Kiến Trúc Sư leaves.py', false, 11, 5, '{"hair":"#0f172a","hairHi":"#38bdf8","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#7dd3fc","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Tránh bẫy README cũ nhé: code LIVE tạo đơn hộ ngay trong POST /leaves qua req.employee_id và dùng trạng thái STORE_APPROVED → HR_APPROVED!', 'Trạng Thái LIVE & No Self-Approval (leaves.py)', '• Xem <code>bao_leaves</code>: luồng thật là <code>PENDING → STORE_APPROVED → HR_APPROVED</code>.<br>• Tạo đơn hộ dùng chung <code>POST /leaves</code> kèm <code>req.employee_id</code> (STORE_MANAGER bị khóa đúng <code>store_id</code>).<br>• <code>count_leave_days</code> trừ Chủ Nhật &amp; ngày lễ (riêng <code>THAI_SAN</code> tính ngày lịch).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_5_2', 'Nghệ Nhân Cross-Month', false, 16, 17, '{"hair":"#065f46","hairHi":"#34d399","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Chú ý cách đơn nghỉ vắt qua 2 tháng tự tách ngày theo từng kỳ và gắn cờ NEEDS_RECALCULATION cho cả 2 kỳ lương nhé!', 'Đơn Vắt Tháng & Đồng Bộ Bảng Công/Lương', '• Khi duyệt <code>HR_APPROVED</code>: tự ghi từng ngày làm việc vào <code>attendances</code> và gắn cờ <code>NEEDS_RECALCULATION</code> cho mọi kỳ lương nằm trong <code>BETWEEN start AND end</code>.<br>• Khi hủy/thu hồi đơn đã duyệt: gọi <code>ensure_leave_payroll_open</code> chặn nếu 1 trong 2 kỳ lương đã <code>CONFIRMED/PAID</code>!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Băng Tinh Vắt 2 Tháng', 'frost_pivot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sói Trùng Ngày Lễ', 'burden_wolf', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Chim Cánh Cụt Hủy Đơn', 'view_penguin', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_leaves', 'leaves.py — Nghỉ Phép 2 Cấp & Cross-Month', 'backend/app/api/v1/endpoints/leaves.py + core/leave_days.py', 'Zone 5', '<strong>Nghỉ Phép 2 Cấp, Tạo Đơn Hộ &amp; Phân Tách Vắt Tháng (Live):</strong><br>
        • Tạo đơn hộ xử lý chung ngay trong <code>POST /leaves</code> qua trường tùy chọn <code>req.employee_id</code> (không tách endpoint riêng).<br>
        • Trạng thái thật: <code>PENDING → STORE_APPROVED → HR_APPROVED</code>. Đơn của <code>HR_MANAGER/ADMIN</code> chỉ <code>DIRECTOR</code> được duyệt; đơn NV/CHT chỉ <code>HR_MANAGER</code> được duyệt.<br>
        • Đơn vắt qua 2 tháng được kiểm tra mở kỳ lương trên cả 2 tháng và tách từng ngày qua <code>generate_series(GREATEST(start, p_start), LEAST(end, p_end), ''1 day'')</code>.', 'is_hr_or_admin = any(r in applicant_roles for r in ("HR_MANAGER", "ADMIN"))
is_director = "DIRECTOR" in user_roles

if is_hr_or_admin and not is_director:
    raise HTTPException(
        status_code=403,
        detail="Đơn nghỉ phép của HR_MANAGER / ADMIN chỉ được Giám đốc phê duyệt (No Self-Approval)."
    )
if is_director and not is_hr_or_admin:
    raise HTTPException(
        status_code=403,
        detail="Giám đốc chỉ duyệt đơn nghỉ phép của Trưởng phòng Nhân sự / Quản trị viên."
    )', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw5_1', 'WILD', 'quiz', 1, 'Trong code LIVE của leaves.py, tính năng quản lý tạo đơn nghỉ hộ cho nhân viên được triển khai qua endpoint nào?', NULL, NULL, 'Đúng code LIVE! Tránh bẫy README cũ ghi /for-employee.', 'Ghi nhớ thật kỹ sự thật code LIVE trong <code>bao_leaves</code>: tạo đơn hộ đi chung <code>POST /leaves</code> qua <code>req.employee_id</code> để tái sử dụng toàn bộ validate trùng ngày & quỹ phép!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tách riêng endpoint POST /api/v1/leaves/for-employee không chia sẻ logic validate với POST /leaves', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Dùng chung POST /api/v1/leaves với trường tùy chọn req.employee_id (kiểm tra STORE_MANAGER chỉ tạo cho nhân viên đúng store_id)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ hỗ trợ nhập đơn nghỉ hộ bằng cách import file Excel từ màn hình bảng lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để quản lý đăng nhập tạm bằng mật khẩu của nhân viên rồi nộp đơn như bình thường', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw5_2', 'WILD', 'quiz', 2, 'Khi nhân viên nộp đơn nghỉ phép từ 29/10 đến 03/11 (vắt qua 2 tháng), hệ thống tính số ngày trừ lương cho riêng tháng 10 như thế nào?', NULL, NULL, 'Giải pháp SQL cực kỳ chuẩn xác — khớp hoàn hảo với hiển thị cross-month breakdown ở Frontend (commit 4174c97)!', 'Mở <code>bao_leaves</code>: cả <code>sp_generate_monthly_payroll</code> lẫn Frontend <code>4174c97</code> đều tách rạch ròi từng ngày rơi vào từng tháng bằng <code>GREATEST / LEAST</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tính dồn toàn bộ số ngày nghỉ của cả đơn vào kỳ lương tháng 10 nơi đơn bắt đầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Dùng generate_series(GREATEST(start_date, p_start), LEAST(end_date, p_end), ''1 day'') cắt đúng các ngày làm việc rơi trong tháng 10', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Từ chối nhận đơn và yêu cầu nhân viên bắt buộc phải tách thủ công thành 2 đơn riêng cho 2 tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tính dồn toàn bộ sang tháng 11 khi ngày kết thúc đơn nằm ở tháng 11', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw5_3', 'WILD', 'quiz', 3, 'Khi HR hủy hoặc thu hồi một đơn nghỉ phép đã duyệt (HR_APPROVED), hàm ensure_leave_payroll_open kiểm tra điều kiện an toàn nào?', NULL, NULL, 'Bảo toàn tính toàn vẹn giữa phân hệ Nghỉ phép và Kế toán Tiền lương!', 'Nhớ nguyên tắc liên kết hai chiều: duyệt/hủy đơn luôn kiểm tra <code>salary_period BETWEEN to_char(start) AND to_char(end)</code> và đánh dấu <code>NEEDS_RECALCULATION</code> cho kỳ còn mở!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kiểm tra xem tất cả các kỳ lương mà đơn vắt qua đã bị chốt CONFIRMED/PAID chưa — nếu đã chốt thì chặn hủy để bảo vệ sổ sách', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép hủy tự do mọi lúc và tự động gửi email yêu cầu nhân viên chuyển khoản hoàn trả lại tiền lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ kiểm tra tháng bắt đầu của đơn mà bỏ qua tháng kết thúc nếu đơn vắt qua hai tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa luôn toàn bộ các dòng trong bảng attendances của cả tháng đó để nhân viên chấm công lại', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw5_4', 'WILD', 'quiz', 4, 'Hàm count_leave_days tính tổng số ngày nghỉ như thế nào giữa Nghỉ Thai Sản (THAI_SAN) và Phép Năm (PHEP_NAM)?', NULL, NULL, 'Đúng chuẩn Bộ Luật Lao động Việt Nam!', 'Nhớ sự khác biệt trong <code>app/core/leave_days.py</code>: <code>THAI_SAN</code> tính theo ngày lịch; các phép còn lại trừ Chủ Nhật và <code>public_holidays</code> (tránh trừ oan phép năm vào ngày lễ)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả hai loại đều chỉ đếm các ngày từ Thứ 2 đến Thứ 6 và loại trừ cả Thứ 7 lẫn Chủ Nhật', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'THAI_SAN tính theo ngày lịch liên tiếp (gồm cả Chủ Nhật và lễ); các loại phép khác chỉ đếm ngày làm việc loại trừ Chủ Nhật và public_holidays', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cả hai loại đều tính bằng công thức end_date - start_date + 1 không trừ bất kỳ ngày nào', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'PHEP_NAM trừ cả ngày lễ còn THAI_SAN chỉ đếm các ngày chẵn trong tháng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw5_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 trạng thái duyệt Cấp 1 và Cấp 2 thật trong leaves.py!', '-- Luồng phê duyệt 2 cấp LIVE:
''PENDING'' -> ''STORE_APPROVED'' -> ''HR_APPROVED''', NULL, 'Chuẩn code LIVE 100%!', 'Tránh nhầm README cũ (<code>LEVEL1_APPROVED</code>) — code LIVE dùng <code>STORE_APPROVED</code> và <code>HR_APPROVED</code>!', '{"blanks":["STORE_APPROVED","HR_APPROVED"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_1', 'BOSS', 'quiz', 1, 'Khi HR thêm một ngày lễ mới vào public_holidays trùng với đơn nghỉ phép năm đã duyệt của nhân viên, hệ thống tự xử lý ra sao?', NULL, NULL, 'Tinh tế đến từng góc cạnh nghiệp vụ thực tế!', 'Hàm <code>reconcile_leaves_for_added_holiday</code> trong <code>payrolls.py</code> tự động hoàn lại ngày phép bị trùng lễ và đánh dấu tính lại lương DRAFT!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để nguyên số ngày phép đã trừ và yêu cầu nhân viên tự gửi đơn khiếu nại lên phòng nhân sự', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gọi reconcile_leaves_for_added_holiday để tự tính lại/hủy phần ngày trùng lễ và gắn cờ NEEDS_RECALCULATION cho bảng lương DRAFT', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động từ chối thêm ngày lễ mới nếu có bất kỳ nhân viên nào từng nộp đơn vào ngày đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển toàn bộ đơn phép năm đó thành đơn nghỉ không lương UNPAID', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ SQL thống kê tổng số đơn và tổng ngày nghỉ đã duyệt (HR_APPROVED) theo từng loại phép trong năm :year!', 'SELECT lt.leave_type_name, COUNT(lr.request_id) AS total_reqs,
       COALESCE(SUM(lr.total_days), 0) AS sum_days
FROM leave_requests lr
JOIN leave_types lt ON lr.leave_type_id = lt.leave_type_id
WHERE lr.status = ''HR_APPROVED'' AND EXTRACT(YEAR FROM lr.start_date) = :year
GROUP BY lt.leave_type_id, lt.leave_type_name ORDER BY sum_days DESC;', 'SQL', 'HẠ GỤC RỒNG PHÉP VẮT THÁNG! Tiến vào Hội Trường Chung Kết Tuần 15!', NULL, '{"mustHave":["HR_APPROVED","COUNT","SUM","GROUP BY"],"hint":"JOIN leave_types từ leave_requests WHERE status = HR_APPROVED AND EXTRACT(YEAR FROM start_date) = :year GROUP BY...","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'bao_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_6';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 6, 'FINAL', 'Hội Trường Chung Kết Tuần 15', '👑 Gói 100% C&B', 'final', v_tid, 5, 'CHƯƠNG CUỐI (BẢO) • CLOUDINARY, ĐƠN OT & BẢO VỆ TUẦN 15', 'Chặng cuối cùng trước mặt Cô Giáo! Bạn cần vững toàn diện từ lưu trữ minh chứng Cloudinary (có fallback cục bộ), quy trình tách đơn OT 40h/tháng, cho tới gõ tay SQL thống kê lương ≤ 10 dòng!', 'Hoàn thành 5/5 thử thách cuối về storage.py SHA-1 fallback, overtime_requests.py (40h/tháng, khóa FOR UPDATE), Pillow nén ảnh ≤ 1MB và quy chế chấm đồ án.', 'Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!', 'CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN BẢO)', 'lecturer', 'Bảo mở laptop lên! Chứng minh công thức 12 cấu phần không trừ trùng và gõ SQL tổng hợp quỹ lương chi nhánh theo từng cấu phần cho cô xem!', 300, 350)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_6_1', 'Chuyên Gia Storage & OT', false, 10, 4, '{"hair":"#78350f","hairHi":"#facc15","coat":"#ca8a04","coatSh":"#854d0e","coatHi":"#fde047","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Chú ý chi tiết đắt giá: storage.py tự ký SHA-1 gọi thẳng REST Cloudinary không cần SDK, và tự fallback lưu cục bộ nếu mất mạng!', 'Cloudinary SHA-1 Fallback & Đơn OT 40h/tháng', '• Xem <code>bao_storage_ot</code>: ảnh minh chứng nghỉ ốm được Pillow tự nén ≤ 1MB rồi upload Cloudinary (fallback <code>backend/uploads/{folder}/</code>).<br>• <code>overtime_requests.py</code> kiểm tra trùng lịch ca + đơn nghỉ, giới hạn trần <strong>40 giờ/tháng</strong> và giữ đúng thứ tự khóa <code>employees → overtime_requests</code> tránh deadlock!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'b_npc_6_2', 'Mentor Phản Biện Tuần 15', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#60a5fa","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#1e293b","accent":"#38bdf8"}'::jsonb, 'Nhớ 4 mảng của Bảo để giới thiệu mở đầu tự tin: Động cơ lương 12 cấu phần, Excel Export–Import Round-trip, Nghỉ phép 2 cấp & Mobile ESS!', 'Chiến Thuật Vấn Đáp Gói 100% (Tuyến Bảo)', '• Nhấn mạnh DB Local chạy sẵn trên laptop cá nhân, mở sẵn <code>payrolls.py</code>, <code>leaves.py</code> và <code>20261205_payroll_import_and_project_tier.sql</code>.<br>• Nắm nhanh phần đồng đội: Thông (RBAC/TCOW/Ma trận), Hải (HĐ/Thăng chức/AI), Kiên (Geofence/Snapshot/OT 3 chiều).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cú Mèo Deadlock OT', 'exam_owl', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Rắn Quá Trần 40 Giờ', 'sqli_cobra', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sư Tử Mất Mạng CDN', 'zero_lion', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'bao_storage_ot', 'storage.py & overtime_requests.py', 'backend/app/core/storage.py + endpoints/overtime_requests.py', 'Zone 6', '<strong>Cloudinary CDN Fallback &amp; Tách Đề Xuất Đơn OT (Live):</strong><br>
        • <code>storage.py</code> ký upload REST Cloudinary bằng <code>SHA-1</code> (timeout 45s, không cần SDK nặng); nếu lỗi mạng tự fallback lưu cục bộ <code>backend/uploads/{folder}/</code>.<br>
        • <code>overtime_requests.py</code> tách rời hoàn toàn khỏi SP tính lương (tiền lương chỉ lấy từ <code>attendance_overtime_approvals</code> đã đối soát), kiểm tra trần <strong>40 giờ OT/tháng</strong> và giữ thứ tự khóa nhất quán <code>employees FOR UPDATE → overtime_requests FOR UPDATE</code>.', 'raw_to_sign = f"public_id={public_id}&timestamp={timestamp}{api_secret}"
signature = hashlib.sha1(raw_to_sign.encode()).hexdigest()
upload_url = f"https://api.cloudinary.com/v1_1/{cloud_name}/{resource_type}/upload"

async with httpx.AsyncClient(timeout=45.0) as client:
    res = await client.post(upload_url, data={"api_key": api_key, "timestamp": timestamp, "public_id": public_id, "signature": signature}, files={"file": (filename, content, content_type)})
    if res.status_code == 200 and res.json().get("secure_url"):
        return res.json()["secure_url"]
# Nếu lỗi hoặc chưa cấu hình Cloudinary -> tự động lưu cục bộ backend/uploads/{folder}/', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw6_1', 'WILD', 'quiz', 1, 'Trong core/storage.py, điều gì xảy ra nếu dịch vụ Cloudinary tạm thời lỗi mạng hoặc máy chấm đồ án chạy offline DB Local?', NULL, NULL, 'Cực kỳ lợi hại khi chấm đồ án offline bằng DB Local tại phòng thi!', 'Mở <code>bao_storage_ot</code>: <code>storage.py</code> ký SHA-1 gọi REST Cloudinary, và có sẵn phương án dự phòng ghi đĩa cục bộ <code>backend/uploads/{folder}/</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Toàn bộ chức năng nộp đơn nghỉ ốm bị treo và trả về lỗi 500 không thể lưu đơn', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động fallback lưu tệp an toàn vào thư mục cục bộ backend/uploads/{folder}/ và trả về đường dẫn /uploads/...', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động chuyển ảnh thành chuỗi Base64 20MB rồi lưu thẳng vào cột TEXT trên PostgreSQL', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống bỏ qua việc lưu tệp minh chứng và tự động chuyển đơn sang loại nghỉ không lương', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw6_2', 'WILD', 'quiz', 2, 'Vì sao overtime_requests.py luôn khóa bảng theo thứ tự cố định employees FOR UPDATE rồi mới tới overtime_requests FOR UPDATE?', NULL, NULL, 'Kiến thức hệ quản trị CSDL quá chắc chắn! Tránh deadlock bằng thứ tự khóa nhất quán (lock ordering).', 'Nhớ <code>_lock_request_employee</code> trong <code>overtime_requests.py</code>: khóa nhất quán <code>employees → overtime_requests</code> vừa chống deadlock vừa chống lách trần 40 giờ OT/tháng!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tăng tốc độ đọc chỉ mục lên gấp 10 lần khi truy vấn lịch sử đơn tăng ca', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tránh tình trạng Deadlock khi hai giao dịch cùng lúc duyệt/tạo đơn OT cho cùng một nhân viên và kiểm tra đúng trần 40h/tháng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL không cho phép truy vấn bảng overtime_requests nếu chưa khóa bảng employees trước', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để ngăn nhân viên khác cùng cửa hàng nhìn thấy đơn tăng ca đang chờ duyệt', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw6_3', 'WILD', 'quiz', 3, 'Trước khi gửi ảnh minh chứng nghỉ ốm lên Cloudinary qua POST /leaves/upload-proof, Backend thực hiện bước tối ưu nào?', NULL, NULL, 'Tối ưu thực tế cho người dùng 4G trên Mobile App!', 'Trong <code>leaves.py</code>, <code>/upload-proof</code> dùng Pillow tự nén ảnh ≤ 1MB trước khi gọi <code>upload_file_to_storage</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động nén và chuẩn hóa ảnh bằng thư viện Pillow xuống ≤ 1MB để tiết kiệm băng thông và tải nhanh trên Mobile', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chuyển đổi mọi ảnh sang định dạng BMP không nén để giữ nguyên dung lượng gốc trên 15MB', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cắt bỏ toàn bộ nửa dưới của hình ảnh để che chữ ký bác sĩ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chạy nhận diện giọng nói trên tệp hình ảnh rồi mới cho phép tải lên', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw6_4', 'WILD', 'quiz', 4, 'Trong quy trình tính lương, hàm attach_payroll_details_batch trên GET /api/v1/payrolls giúp khắc phục lỗi hiệu năng kinh điển nào?', NULL, NULL, 'Chuẩn tối ưu ORM/SQL! Không bao giờ chạy 60 câu SELECT riêng lẻ cho 60 phiếu lương!', 'Nhớ nêu <code>attach_payroll_details_batch</code> khi cô hỏi về tối ưu hiệu suất danh sách bảng lương (commit <code>cb8ba58</code>)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khắc phục lỗi tràn bộ nhớ RAM khi xuất file PDF hợp đồng lao động', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khắc phục lỗi N+1 Query bằng cách tải hàng loạt toàn bộ payroll_details của danh sách phiếu lương trong 1 câu truy vấn', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khắc phục lỗi SQL Injection khi người dùng lọc bảng lương theo tên phòng ban', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khắc phục lỗi mất kết nối khi nhân viên đổi ảnh đại diện liên tục', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'bw6_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền thuật toán băm chữ ký Cloudinary và câu khóa chống Deadlock trong overtime_requests.py!', 'signature = hashlib.sha1(raw_to_sign.encode()).hexdigest()
SELECT e.employee_id FROM employees e WHERE e.employee_id = :id FOR UPDATE OF e;', NULL, 'Chuẩn xác! Bước vào trận chung kết với Cô Giáo thôi!', 'Xem lại <code>bao_storage_ot</code>: ký <code>hashlib.sha1</code> và khóa <code>FOR UPDATE OF e</code>!', '{"blanks":["sha1","FOR UPDATE"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_1', 'BOSS', 'quiz', 1, 'Cô hỏi: "Tại sao em tách bảng overtime_requests riêng và cấm sp_generate_monthly_payroll đọc trực tiếp từ overtime_requests?"', NULL, NULL, 'Câu trả lời sắc bén thể hiện sự phối hợp hoàn hảo giữa phân hệ Bảo và Kiên!', 'Nhấn mạnh ranh giới nghiệp vụ: <code>overtime_requests</code> = đề xuất kế hoạch; <code>attendance_overtime_approvals</code> = sự thật đã đối soát với máy chấm công!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì hai bảng nằm ở hai database khác nhau nên SQL không thể JOIN trực tiếp được', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì đơn xin OT chỉ là kế hoạch đề xuất; tiền lương chỉ được trả dựa trên giờ OT thực tế đã qua đối soát 3 chiều và duyệt trong attendance_overtime_approvals', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì bảng overtime_requests chỉ lưu trữ các đơn tăng ca của cấp quản lý chứ không lưu của nhân viên bán hàng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì Stored Procedure chỉ đọc được tối đa 5 bảng trong một lần thực thi', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_2', 'BOSS', 'typing', 2, '🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL tổng hợp số tiền từng cấu phần lương (item_code, item_type) trên toàn chuỗi cho kỳ :period!', 'SELECT pd.item_code, pd.item_type,
       COUNT(pd.detail_id) AS line_count,
       COALESCE(SUM(pd.amount), 0) AS total_amount
FROM payroll_details pd
JOIN payrolls p ON pd.payroll_id = p.payroll_id
WHERE p.salary_period = :period
GROUP BY pd.item_code, pd.item_type ORDER BY total_amount DESC;', 'SQL', '🏆 CHÚC MỪNG VÕ HOÀNG BẢO VÔ ĐỊCH GÓI 100%!', NULL, '{"mustHave":["payroll_details","JOIN","SUM","GROUP BY"],"hint":"JOIN payrolls từ payroll_details WHERE p.salary_period = :period GROUP BY pd.item_code, pd.item_type ORDER BY total_amount DESC;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;
-- ==================== COURSE: Đoàn Trung Kiên (kien_hrm) ====================
INSERT INTO courses (slug, title, member_name, mssv, subject_tag, description, visibility, invite_code) VALUES ('kien_hrm', 'Tuyến Kiên — Geofence GPS, Phân Ca Snapshot, Chấm Công, HR Review & Đối Soát OT', 'Đoàn Trung Kiên', '3123411166', 'SGU-HRM', '6 Vòng thực chiến bám sát 65 commits của Kiên: Geofence Haversine & CIDR Wi-Fi, Phân ca & JSONB Snapshot bất biến, Chấm công 15p/50k & Giờ ca cố định, HR Chấm công ngược & In PDF đồng bộ, Đối soát OT 3 chiều (Microsecond Algebra) & Hoa hồng.', 'PUBLIC', 'KIEN_HRM') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_1';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 1, 'ZONE 1', 'Làng Geofence GPS & Wi-Fi CIDR', '📍 Geofence', 'village', v_tid, 5, 'CHƯƠNG 1 (KIÊN) • CHỐNG ĐIỂM DANH HỘ BẰNG GPS, NONCE & CIDR', 'Nhân viên ngồi quán cà phê gửi tọa độ GPS giả, dùng lại ảnh selfie cũ hoặc giả mạo header X-Forwarded-For để check-in hộ đồng nghiệp là lỗ hổng chí mạng của chuỗi bán lẻ!', 'Hoàn thành 5/5 thử thách về Haversine, độ tươi GPS -15..120s, ảnh JWT photo_nonce dùng 1 lần, AtomicSession và kiểm tra socket IP theo CIDR.', 'Hạ Bóng Ma Fake GPS để chứng minh hàng rào xác thực điểm danh đa tầng bất khả xâm phạm!', 'Bóng Ma Fake GPS', 'ghost', 'Hù! Ta sẽ bấm check-in 3 lần lúc mạng lag và gửi ảnh cũ kèm tọa độ cách cửa hàng 2 cây số!', 90, 110)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_1_1', 'Kỹ Sư Mobile GPS', false, 10, 7, '{"hair":"#e2e8f0","hairHi":"#fff","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","accent":"#fef08a","glasses":true}'::jsonb, 'Chào Kiên! Chú ý bán kính mặc định trong mobile_store_geofences là 150m (10..5000m), độ tươi GPS -15..120s và ảnh JPEG ký JWT photo_nonce nhé!', 'Haversine Geofence, Photo Nonce & AtomicSession', '• Xem <code>kien_geofence</code>: Haversine (<code>R=6,371,000m</code>) đòi hỏi <code>distance &lt;= radius</code> VÀ <code>accuracy &lt;= min(100, radius)</code>.<br>• Ảnh kiểm tra magic bytes JPEG (<code>\xff\xd8\xff</code> ≤ 5MB), gắn <code>photo_nonce</code> dùng 1 lần chống gửi lại ảnh cũ.<br>• <code>AtomicSession</code> bảo đảm ghi bảng <code>attendances</code> và <code>mobile_attendance_proofs</code> cùng commit nguyên tử!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_1_2', 'Đội Trưởng Mạng CIDR', false, 14, 16, '{"hair":"#451a03","hairHi":"#b45309","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#38bdf8","pants":"#1e293b","accent":"#fff"}'::jsonb, 'Chấm công Web kiểm tra dải CIDR trong store_web_attendance_networks từ IP socket thật — tuyệt đối không tin raw X-Forwarded-For!', 'store_web_attendance_networks (CIDR Allowlist)', '• Tối đa 10 dải CIDR/cửa hàng; nếu cửa hàng chưa cấu hình thì cho phép mở mặc định.<br>• Unwrap địa chỉ IPv4-mapped IPv6 từ <code>request.client.host</code> để so khớp bằng <code>ipaddress.ip_network</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_1_shop', 'Chị Chủ Trà Sữa', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Ghé mua Trà Sữa trước khi săn bug GPS nhé Kiên!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Slime Fake GPS', 'bug_slime', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Dơi Dùng Lại Ảnh Cũ', 'pool_bat', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cóc Giả Mạo XFF', 'cors_toad', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_geofence', 'mobile_attendance.py & CIDR Allowlist', 'backend/app/api/v1/endpoints/mobile_attendance.py + attendances.py + 20261012', 'Zone 1', '<strong>Xác thực Vị trí Đa tầng (GPS Haversine + Ảnh Nonce + Web CIDR):</strong><br>
        • <code>mobile_store_geofences</code>: bán kính mặc định <strong>150m</strong> (CHECK 10..5000m); Haversine (<code>R = 6,371,000m</code>) yêu cầu <code>distance &lt;= radius</code>, <code>accuracy &lt;= min(100, radius)</code> và GPS tươi trong <code>-15..120 giây</code>.<br>
        • Ảnh JPEG (<code>\xff\xd8\xff</code> ≤ 5MB) ký HS256 JWT kèm <code>photo_nonce</code> dùng 1 lần + <code>UNIQUE(employee_id, request_id)</code> chống gửi trùng + <code>AtomicSession</code>.<br>
        • Chấm công Web kiểm tra <code>store_web_attendance_networks</code> (tối đa 10 CIDR/cửa hàng) dựa trên socket IP thật, không tin raw <code>X-Forwarded-For</code>!', 'def distance_meters(lat1, lon1, lat2, lon2):
    p1, p2 = math.radians(lat1), math.radians(lat2)
    a = math.sin((p2-p1)/2)**2 + math.cos(p1)*math.cos(p2)*math.sin(math.radians(lon2-lon1)/2)**2
    return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))

# Kiểm tra GPS tươi (-15..120s) & bán kính Geofence:
distance = distance_meters(req.latitude, req.longitude, fence[''latitude''], fence[''longitude''])
valid = distance <= fence[''radius_meters''] and req.accuracy_meters <= min(100, fence[''radius_meters''])
if valid:
    result = await attendances.check_in(CheckInRequest(shift_id=req.shift_id), user, AtomicSession(db))
# Lưu mobile_attendance_proofs (photo_nonce UNIQUE, request_id idempotency) rồi commit nguyên tử!', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw1_1', 'WILD', 'quiz', 1, 'Trong mobile_attendance.py, ngoài việc khoảng cách Haversine <= radius_meters, hai điều kiện GPS nào nữa bắt buộc phải đạt?', NULL, NULL, 'Chặn đứng GPS trôi sai số lớn và chặn gửi lại tọa độ đã lưu cache từ 1 tiếng trước!', 'Mở <code>kien_geofence</code>: 3 điều kiện GPS song song: (1) <code>distance &lt;= radius</code>, (2) <code>accuracy &lt;= min(100, radius)</code>, (3) <code>-15 &lt;= now - captured_at &lt;= 120s</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Thiết bị phải bật Bluetooth đồng thời và đang cắm sạc pin trên 50%', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Độ chính xác accuracy_meters <= min(100, radius_meters) và thời điểm lấy GPS tươi trong khoảng -15 đến 120 giây', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tọa độ phải khớp chính xác tới 6 chữ số thập phân với tâm cửa hàng và tốc độ di chuyển bằng 0', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Điện thoại bắt buộc phải kết nối mạng 5G của nhà mạng nội địa và tắt chế độ tiết kiệm pin', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw1_2', 'WILD', 'quiz', 2, 'Cơ chế nào trong mobile_attendance.py ngăn nhân viên lưu 1 tấm ảnh selfie hôm nay rồi dùng lại để check-in cho nhiều ngày sau?', NULL, NULL, 'Thiết kế chống Replay Attack siêu chắc tay bằng JWT + Nonce UNIQUE ở DB!', 'Nhớ chuỗi chống replay ảnh trong <code>mobile_attendance.py</code>: kiểm JPEG magic bytes → upload Cloudinary <code>authenticated</code> → ký JWT 600s có <code>nonce</code> → lưu cột <code>photo_nonce UNIQUE</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ảnh chụp phải qua bước kiểm tra JPEG magic bytes (\xff\xd8\xff), ký HS256 JWT hạn 600s kèm photo_nonce UNIQUE dùng duy nhất 1 lần', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động xóa toàn bộ thư viện ảnh trong điện thoại của nhân viên sau khi check-in xong', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép tải lên ảnh đen trắng có dung lượng nhỏ hơn 50KB', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'So sánh kích thước pixel của ảnh mới phải khác hoàn toàn so với 10 ảnh trước đó', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw1_3', 'WILD', 'quiz', 3, 'Khi kiểm tra mạng Wi-Fi cửa hàng qua store_web_attendance_networks cho chấm công Web, vì sao attendances.py không tin trực tiếp header X-Forwarded-For từ client?', NULL, NULL, 'Chuẩn bảo mật mạng Web! Chỉ dùng observed socket IP đã unwrap IPv4-mapped IPv6.', 'Trong <code>attendances.py</code>, <code>require_store_web_network()</code> đọc socket IP (<code>request.client.host</code>) để so với <code>store_web_attendance_networks</code>, tuyệt đối không tin raw header do client tự gửi!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trình duyệt không bao giờ gửi header X-Forwarded-For trên kết nối HTTPS', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì kẻ gian có thể dễ dàng tự chèn giả header X-Forwarded-For bằng Postman/extension để vượt qua dải CIDR cửa hàng', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì thư viện ipaddress của Python chỉ đọc được địa chỉ MAC vật lý chứ không đọc được IPv4', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì header này chỉ hỗ trợ định dạng IPv6 còn cửa hàng dùng IPv4', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw1_4', 'WILD', 'quiz', 4, 'Lớp AtomicSession trong mobile_attendance.py và ràng buộc UNIQUE(employee_id, request_id) giải quyết đồng thời hai vấn đề nào?', NULL, NULL, 'Chuẩn kỹ thuật Mobile Backend! Chống mất bằng chứng và chống tạo 2 lượt check-in khi người dùng bấm đúp lúc mạng yếu.', 'Ghi nhớ cặp bài trùng trong <code>kien_geofence</code>: <code>AtomicSession</code> (tính nguyên tử) + <code>UNIQUE(employee_id, request_id)</code> (idempotency chống double-submit)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ghi dữ liệu chấm công + bằng chứng ảnh/GPS nguyên tử (cùng thành công hoặc cùng hủy) và đảm bảo idempotency khi mạng lag gửi lặp request', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động tăng bán kính Geofence lên 500m mỗi khi nhân viên mất sóng GPS trong tầng hầm', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động chuyển ngôn ngữ ứng dụng di động sang tiếng Anh khi người dùng ở nước ngoài', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép một nhân viên check-in đồng thời cho hai cửa hàng khác nhau trong cùng một phút', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw1_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền bán kính Trái Đất (mét) trong Haversine và cột chống dùng lại ảnh trong mobile_attendance_proofs!', 'return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))
-- Bảng mobile_attendance_proofs: photo_nonce UUID NOT NULL UNIQUE', NULL, 'Chuẩn xác từng con số! Sẵn sàng hạ Boss Geofence!', 'Xem lại <code>kien_geofence</code>: bán kính Trái Đất <code>6371000</code> mét và cột <code>photo_nonce</code>!', '{"blanks":["6371000","photo_nonce"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_1', 'BOSS', 'quiz', 1, 'Nếu nhân viên bấm Check-in Mobile ở vị trí ngoài bán kính Geofence (valid = False), hệ thống ghi gì vào database trước khi trả mã lỗi 422?', NULL, NULL, 'Tuyệt vời! Lưu cả bằng chứng từ chối giúp HR đối chất minh bạch khi nhân viên khiếu nại!', 'Xem trực tiếp snippet <code>kien_geofence</code>: kể cả khi <code>valid = False</code>, hệ thống vẫn lưu bản ghi <code>REJECTED_GPS_OUT_OF_RANGE</code> rồi mới raise <code>422</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không ghi bất kỳ dấu vết nào xuống database để tránh làm đầy dung lượng ổ cứng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vẫn lưu bằng chứng vào mobile_attendance_proofs với verification_status = REJECTED_GPS_OUT_OF_RANGE và attendance_id = NULL để phục vụ kiểm tra', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vẫn tạo lượt check-in bình thường trong attendances nhưng đánh dấu trừ 50.000đ tiền phạt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khóa ngay lập tức tài khoản đăng nhập của nhân viên trong bảng users', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_1_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 5 dòng): Gõ hàm distance_meters (Haversine) tính khoảng cách giữa 2 tọa độ GPS!', 'def distance_meters(lat1, lon1, lat2, lon2):
    p1, p2 = math.radians(lat1), math.radians(lat2)
    a = math.sin((p2 - p1) / 2)**2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(lon2 - lon1) / 2)**2
    return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))', 'Python', 'Hạ gục Bóng Ma Fake GPS! Mở khóa Zone 2 — Phân Ca & Snapshot Bất Biến!', NULL, '{"mustHave":["radians","sin","cos","6371000","asin"],"hint":"Chuyển radians, tính a = sin((p2-p1)/2)**2 + cos(p1)*cos(p2)*sin(radians(lon2-lon1)/2)**2 rồi trả 6371000 * 2 * asin(sqrt(...))","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_2';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 2, 'ZONE 2', 'Hang Động Phân Ca & Snapshot', '📅 Phân Ca', 'cave', v_tid, 5, 'CHƯƠNG 2 (KIÊN) • PHÂN CA CHUẨN BLLĐ 2019 & JSONB SNAPSHOT', 'Cửa hàng trưởng thường hay điều chỉnh lịch ca đột xuất. Nếu không đóng băng Snapshot ca trực lúc Check-in và chặn sửa lịch đã chấm công, mọi dữ liệu đi muộn/tiền phạt trong quá khứ sẽ sai dây chuyền!', 'Hoàn thành 5/5 thử thách về attendances.attendance_context JSONB, lỗi 409 SCHEDULE_REFERENCED, luật tuần 6 ngày / 48 giờ và partial unique index.', 'Hạ Quái Vật Sửa Lịch Quá Khứ để bảo vệ tính bất biến của dữ liệu chấm công!', 'Quái Vật Sửa Lịch Quá Khứ', 'dbmonster', 'Grr! Ta sẽ sửa ca sáng 08:00 thành 09:00 sau khi nhân viên đã check-in để xóa sạch lỗi đi muộn!', 100, 120)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_2_1', 'Thợ Mỏ Snapshot JSONB', false, 12, 5, '{"hair":"#1e1b4b","hairHi":"#6366f1","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","accent":"#fde047"}'::jsonb, 'Cảnh báo lệch README cũ nhé: code LIVE lưu Snapshot ngay trong cột attendances.attendance_context JSONB (không tách bảng attendance_schedule_snapshots)!', 'attendance_context JSONB & Khóa 409 SCHEDULE_REFERENCED', '• Xem <code>kien_schedule</code>: cột <code>attendances.attendance_context</code> lưu <code>planned</code>, <code>actual</code>, <code>schedule_status</code>, <code>hr_review</code>, <code>audit_history</code>.<br>• <code>PUT /work-schedules/{id}</code> trả <code>409 SCHEDULE_REFERENCED</code> nếu đã có lượt chấm công trỏ snapshot tới lịch đó!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_2_2', 'Giám Sát BLLĐ 2019', false, 16, 17, '{"hair":"#f8fafc","hairHi":"#fff","coat":"#db2777","coatSh":"#9d174d","coatHi":"#f472b6","pants":"#312e81","accent":"#38bdf8","glasses":true}'::jsonb, 'Nhớ 2 chốt luật Điều 105 BLLĐ 2019 khi xếp ca tuần và partial unique index cho phép hủy ca cũ nhé!', 'Luật Tuần 6 Ngày / 48 Giờ & Partial Unique Index', '• Chặn xếp &gt; <strong>6 ngày/tuần</strong> (<code>WEEKLY_DAY_OFF_REQUIRED</code>) và &gt; <strong>48 giờ thường/tuần</strong> (<code>WEEKLY_HOURS_OVER_48</code>).<br>• <code>work_schedules_active_assignment</code> là partial unique index <code>WHERE cancelled_at IS NULL</code> + lưu lịch sử vào <code>work_schedule_audits</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Tiểu Quỷ Sửa Ca Cũ', 'null_imp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bọ Quá 48 Giờ Tuần', 'dup_beetle', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Golem Trùng Ca Hủy', 'shard_golem', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_schedule', 'work_schedules & JSONB Snapshot Bất Biến', 'backend/migrations/20261001_attendance_schedule_snapshot.sql + 20261010_work_schedules.sql', 'Zone 2', '<strong>Lịch Phân Ca BLLĐ 2019 &amp; Snapshot trong attendance_context JSONB (Live):</strong><br>
        • <strong>Tránh bẫy README cũ:</strong> Không tạo bảng riêng mà lưu snapshot ngay trong cột <code>attendances.attendance_context JSONB</code> (gồm <code>schedule_status</code>, <code>planned</code>, <code>actual</code>, <code>hr_review</code>, <code>audit_history</code>)!<br>
        • <code>PUT /work-schedules/{id}</code> trả <code>409 SCHEDULE_REFERENCED</code> nếu đã có lượt chấm công trỏ snapshot tới lịch đó.<br>
        • Luật tuần (Điều 105 BLLĐ 2019): chặn &gt; <strong>6 ngày/tuần</strong> và &gt; <strong>48 giờ thường/tuần</strong>; partial unique index <code>WHERE cancelled_at IS NULL</code>.', 'ALTER TABLE attendances ADD COLUMN IF NOT EXISTS attendance_context JSONB;
-- Partial unique index cho phép hủy ca cũ & xếp ca mới không xung đột:
CREATE UNIQUE INDEX IF NOT EXISTS work_schedules_active_assignment
 ON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL;

-- Cấu trúc attendance_context JSONB khi check-in:
-- { "version": 1, "schedule_status": "MATCHED",
--   "planned": {"schedule_id": ..., "shift_id": ..., "starts_at": ...},
--   "actual":  {"shift_id": ..., "start_time": "08:00", "end_time": "17:00", "work_hours": 8, "break_minutes": 60} }', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'db_erd', '🗄️ Sơ Đồ ERD & DB 60 Bảng', 'Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)', 'DATABASE', '<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.', '', 'erDiagram
    employees ||--o| users : "1-1 (UNIQUE employee_id, CASCADE)"
    users ||--o{ user_roles : "1-N (App giới hạn 1 role)"
    roles ||--o{ user_roles : "1-N"
    roles ||--o{ role_permissions : "M-N"
    permissions ||--o{ role_permissions : "M-N"
    users ||--o{ audit_logs : "1-N (ON DELETE SET NULL)"

    departments ||--o{ employees : "1-N"
    stores ||--o{ employees : "1-N (SET NULL)"
    positions ||--o{ employees : "1-N"
    education_levels ||--o{ employees : "1-N"
    employees ||--o{ contracts : "1-N (CASCADE)"
    employees ||--o{ resignation_requests : "1-N"

    employees ||--o{ payrolls : "1-N (UNIQUE emp+period)"
    payrolls ||--o{ payroll_details : "1-N (12 cấu phần)"
    payrolls ||--o| payroll_manual_adjustments : "1-1"
    employees ||--o{ employee_sales : "1-N (Generated total_revenue)"
    employee_sales ||--o| commissions : "1-1"
    employees ||--o{ attendances : "1-N"
    employees ||--o{ leave_requests : "1-N"
    leave_types ||--o{ leave_requests : "1-N"', true, false) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw2_1', 'WILD', 'quiz', 1, 'Trong database LIVE của TechZone HRM, bản chụp bất biến ca trực lúc nhân viên Check-in được lưu ở đâu?', NULL, NULL, 'Chính xác 100% theo code LIVE! Không bị sập bẫy README cũ.', 'Cực kỳ quan trọng: README cũ từng ghi bảng <code>attendance_schedule_snapshots</code> nhưng code LIVE thực tế dùng cột <code>attendances.attendance_context JSONB</code>! Xem <code>kien_schedule</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu trong một bảng riêng có tên attendance_schedule_snapshots tách biệt hoàn toàn với bảng attendances', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu trực tiếp trong cột JSONB attendances.attendance_context (chứa planned, actual, schedule_status, hr_review)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Lưu tạm vào bộ nhớ localStorage của trình duyệt web rồi gửi lên khi tính lương cuối tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không lưu snapshot mà mỗi lần tính lương sẽ truy vấn ngược lại bảng work_schedules', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw2_2', 'WILD', 'quiz', 2, 'Điều gì xảy ra nếu Cửa hàng trưởng gọi PUT /api/v1/work-schedules/{id} để sửa một lịch ca đã có nhân viên Check-in tham chiếu tới?', NULL, NULL, 'Bảo vệ lịch sử phân ca và chấm công cực chặt!', 'Nhớ mã lỗi <code>409 SCHEDULE_REFERENCED</code> trong <code>work_schedules.py</code> — bảo vệ bất biến mọi ca đã có phát sinh chấm công!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống cho sửa bình thường và tự động tính lại toàn bộ tiền phạt đi muộn của nhân viên đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'API từ chối bằng mã lỗi 409 SCHEDULE_REFERENCED vì snapshot trong attendance_context đã tham chiếu tới schedule_id này', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống tự động xóa lượt chấm công của nhân viên để giữ lịch ca mới', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Hệ thống chỉ hiện cảnh báo vàng nhưng vẫn ghi đè khung giờ mới lên bản ghi cũ', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw2_3', 'WILD', 'quiz', 3, 'Theo Điều 105 BLLĐ 2019 cài đặt trong schedule_rules.py, hai ngưỡng giới hạn xếp ca hàng tuần (Thứ 2 – Chủ Nhật) là gì?', NULL, NULL, 'Đúng chuẩn pháp luật lao động Việt Nam!', 'Ghi nhớ 2 mã lỗi luật lao động: <code>WEEKLY_DAY_OFF_REQUIRED</code> (≤ 6 ngày/tuần) và <code>WEEKLY_HOURS_OVER_48</code> (≤ 48 giờ thường/tuần)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tối đa 5 ngày làm việc và không quá 35 giờ thường mỗi tuần', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tối đa 6 ngày làm việc (WEEKLY_DAY_OFF_REQUIRED) và không quá 48.0 giờ thường mỗi tuần (WEEKLY_HOURS_OVER_48)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép xếp đủ 7 ngày/tuần miễn là tổng số giờ không vượt quá 60 giờ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không giới hạn số ngày hay số giờ xếp ca, chỉ giới hạn tối đa 2 ca trong cùng 1 ngày', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw2_4', 'WILD', 'quiz', 4, 'Vì sao migration 20261010_work_schedules.sql bỏ ràng buộc UNIQUE cũ và thay bằng partial unique index WHERE cancelled_at IS NULL?', NULL, NULL, 'Thiết kế partial unique index cực kỳ chuẩn mực của PostgreSQL!', 'Xem <code>kien_schedule</code>: <code>CREATE UNIQUE INDEX work_schedules_active_assignment ON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để cho phép một nhân viên cùng lúc làm hai ca trùng giờ nhau trong cùng một ngày', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để khi hủy mềm một ca cũ (đặt cancelled_at), vẫn lưu lại lịch sử ca đã hủy mà không chặn việc xếp lại ca mới hợp lệ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL không hỗ trợ đánh index trên cột kiểu DATE', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động xóa vĩnh viễn các ca làm việc của tuần trước ra khỏi bảng work_schedules', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw2_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên cột JSONB lưu snapshot chấm công và điều kiện partial index của work_schedules!', 'ALTER TABLE attendances ADD COLUMN IF NOT EXISTS attendance_context JSONB;
CREATE UNIQUE INDEX work_schedules_active_assignment
ON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL;', NULL, 'Chuẩn xác tuyệt đối!', 'Xem lại <code>kien_schedule</code>: cột <code>attendance_context</code> và điều kiện <code>cancelled_at IS NULL</code>!', '{"blanks":["attendance_context","cancelled_at"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_1', 'BOSS', 'quiz', 1, 'Khi chạy migration 20261010_work_schedules.sql cho ca làm việc qua đêm (ví dụ 22:00 – 06:00, tức end_time <= start_time), cột ends_at được tính thế nào?', NULL, NULL, 'Xử lý timezone & ca qua đêm cực chuẩn!', 'Xem snippet <code>kien_schedule</code>: <code>CASE WHEN s.end_time &lt;= s.start_time THEN interval ''1 day'' ELSE interval ''0'' END</code> theo <code>Asia/Ho_Chi_Minh</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Giữ nguyên cùng ngày work_date nên ends_at nhỏ hơn starts_at', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động cộng thêm INTERVAL ''1 day'' theo múi giờ Asia/Ho_Chi_Minh để ends_at rơi sang sáng ngày hôm sau', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tách tự động thành 2 dòng lịch riêng biệt ở hai ngày liên tiếp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Không hỗ trợ ca qua đêm và báo lỗi ngay khi lưu ca', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_2_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy lịch phân ca còn hiệu lực (cancelled_at IS NULL) của chi nhánh :sid trong khoảng ngày :d1 đến :d2!', 'SELECT w.work_date, e.full_name, s.shift_name, s.start_time, s.end_time
FROM work_schedules w
JOIN employees e ON w.employee_id = e.employee_id
JOIN work_shifts s ON w.shift_id = s.shift_id
WHERE w.store_id = :sid AND w.cancelled_at IS NULL
  AND w.work_date BETWEEN :d1 AND :d2 ORDER BY w.work_date, s.start_time;', 'SQL', 'Hạ gục Quái Vật Sửa Lịch Quá Khứ! Mở khóa Zone 3 — Logic Chấm Công & Phạt Đi Muộn!', NULL, '{"mustHave":["work_schedules","cancelled_at","BETWEEN","ORDER BY"],"hint":"JOIN employees và work_shifts, lọc store_id = :sid AND cancelled_at IS NULL AND work_date BETWEEN :d1 AND :d2","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_3';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 3, 'ZONE 3', 'Pháo Đài Chấm Công & Giờ Ca', '⏱️ Chấm Công', 'cyber', v_tid, 5, 'CHƯƠNG 3 (KIÊN) • ĐI MUỘN 15P01S, COOLDOWN 60S & TIẾN HÓA GIỜ CA', 'Một nhân viên đi trễ 15 phút 01 giây có bị phạt 50.000đ không? Quên check-out mở phiên quá 24 giờ thì sao? Và cơ chế làm bù (make-up time) đã thay đổi thế nào ở phiên bản LIVE?', 'Hoàn thành 5/5 thử thách về ceil() 15m01s, COOLDOWN_SECONDS=60, MAX_SESSION_HOURS=24 và sự thay thế make-up time bằng fixed-shift intersection (20261122).', 'Đánh bại Hacker Quên Check-Out để nắm chắc mọi ca biên trong attendance.py!', 'Hacker Quên Check-Out', 'hacker', 'Hehe! Ta sẽ vào trễ 15 phút 05 giây, quên check-out 28 tiếng rồi đòi tính 20 giờ tăng ca!', 110, 130)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_3_1', 'Đội Trưởng attendance.py', false, 9, 4, '{"hair":"#0f172a","hairHi":"#475569","cap":"#1d4ed8","coat":"#1e40af","coatSh":"#1e3a8a","coatHi":"#3b82f6","pants":"#0f172a","accent":"#facc15"}'::jsonb, 'Chú ý chi tiết tinh tế trong late_minutes(): dùng hàm ceil() để 15 phút 01 giây thành 16 phút và tính phạt 50.000đ!', '15m01s, Cooldown 60s & Giới Hạn Phiên 24 Giờ', '• Xem <code>kien_attendance</code>: <code>late_minutes = max(0, ceil((now - shift_start) / 60))</code> → 15m01s = 16p (&gt; 15p → <code>LATE</code>, phạt 50.000đ).<br>• <code>COOLDOWN_SECONDS = 60</code> chống bấm nhầm liên tục; <code>MAX_SESSION_HOURS = 24.0</code> (vượt 24h đặt <code>overtime_hours = 0</code>).') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_3_2', 'Kỹ Sư Fixed-Shift', false, 16, 18, '{"hair":"#6d28d9","hairHi":"#c084fc","coat":"#581c87","coatSh":"#3b0764","coatHi":"#9333ea","pants":"#0f172a","accent":"#4ade80","glasses":true}'::jsonb, 'Nhớ lịch sử nâng cấp code: commit fe3cf1e (17/11) từng thử make-up time, nhưng commit 96ff739 & migration 20261122 đã thay bằng giao thoa ca cố định chặt chẽ hơn!', 'Lịch Sử Tiến Hóa: 20261117 → 20261122 (LIVE)', '• Ban đầu <code>20261117</code> cho phép ở lại sau ca bù giờ trễ.<br>• Ở bản <strong>LIVE hiện tại</strong> (<code>20261122</code> + commit <code>96ff739</code>), chỉ tính giao thoa trong khung ca <code>[shift_start, shift_end]</code>; 15p grace chỉ miễn phạt 50k chứ không cộng khống giờ công!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Ma Trơi 15 Phút 01 Giây', 'token_wisp', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Nhện Phiên Mở 30 Giờ', 'brute_spider', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Drone Bấm Đúp 10 Giây', 'bypass_drone', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_attendance', 'attendance.py — Đi Muộn, Phạt 50k & 24h Cap', 'backend/app/core/attendance.py + 20261122_payroll_fixed_shift_hours.sql', 'Zone 3', '<strong>Logic Tính Phút Đi Muộn, Cooldown 60s &amp; Tiến hóa Make-up → Fixed Shift:</strong><br>
        • <code>late_minutes = max(0, ceil((now - shift_start) / 60))</code> nên <code>15 phút 01 giây → 16 phút</code> (&gt; 15p grace → phạt <strong>50.000đ</strong>).<br>
        • <code>COOLDOWN_SECONDS = 60</code> giữa check-in/out; <code>MAX_SESSION_HOURS = 24.0</code> (vượt 24h đặt <code>overtime_hours = 0</code>).<br>
        • <strong>Cập nhật LIVE mới nhất:</strong> Cơ chế làm bù <code>20261117</code> đã được thay bằng <strong>giao thoa ca cố định</strong> ở <code>20261122</code> (commit <code>96ff739</code>)!', 'def late_minutes(now, shift_start):
    # Làm tròn lên để 15m01s -> 16 phút (ngoài ngưỡng 15p ân hạn)
    return max(0, ceil((now - shift_start).total_seconds() / 60))

def session_metrics(att, now):
    context = att.get(''attendance_context'')
    if context:
        snapshot = context[''actual'']
        att = dict(att, start_time=time.fromisoformat(snapshot[''start_time'']),
                   end_time=time.fromisoformat(snapshot[''end_time'']), work_hours=snapshot[''work_hours''])
    elapsed = max(0, (now - local_time(att[''check_in_time''])).total_seconds()) / 3600
    capped = elapsed > MAX_SESSION_HOURS
    hours = round(min(elapsed, MAX_SESSION_HOURS), 2)
    late = (att[''late_minutes''] or 0) > 15', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw3_1', 'WILD', 'quiz', 1, 'Trong core/attendance.py, nhân viên vào ca lúc 08:15:01 (trễ 15 phút 01 giây so với 08:00:00) thì late_minutes trả về bao nhiêu và có bị tính LATE không?', NULL, NULL, 'Cực kỳ chặt chẽ! Comment trong code giải thích rõ: "Count started minutes so 15m01s is outside the 15-minute grace period".', 'Mở <code>kien_attendance</code>: <code>late_minutes</code> dùng <code>ceil()</code> để 15m01s → 16 phút, không có vùng xám giữa giây thứ 15:01 và 15:59!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Làm tròn xuống bằng int() nên trả về 15 phút, vẫn nằm trong ngưỡng ân hạn và không bị phạt', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Làm tròn lên bằng ceil() nên trả về 16 phút (> 15 phút grace period), gắn trạng thái LATE và phạt 50.000đ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Trả về 0 phút vì hệ thống chỉ bắt đầu tính đi muộn sau mốc 08:30:00', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Báo lỗi 409 không cho phép nhân viên check-in sau 08:15:00', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw3_2', 'WILD', 'quiz', 2, 'Nếu nhân viên quên check-out suốt 30 giờ rồi mới bấm check-out, hàm session_metrics trong attendance.py xử lý thế nào?', NULL, NULL, 'Chống hoàn toàn tình trạng quên check-out biến thành 20+ tiếng OT khống!', 'Xem <code>kien_attendance</code>: khi <code>elapsed &gt; MAX_SESSION_HOURS (24.0)</code> thì <code>overtime = 0</code> và gắn cảnh báo cho HR thẩm định!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tính trọn 30 giờ làm việc và cộng thêm 22 giờ OT x1.5 vào bảng lương tháng đó', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn trần tại MAX_SESSION_HOURS = 24.0, đặt overtime_hours = 0 và ghi chú cảnh báo lượt mở quá 24h cho HR xử lý', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa bỏ luôn lượt check-in hôm đó khỏi database để nhân viên chấm công lại', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động tính bằng đúng 8.0 giờ chuẩn mà không cần báo HR kiểm duyệt', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw3_3', 'WILD', 'quiz', 3, 'Hằng số COOLDOWN_SECONDS = 60 trong quy trình check-in/check-out có tác dụng thực tế gì?', NULL, NULL, 'Chống sinh hàng loạt phiên 0.00 giờ do người dùng bấm nhầm 2 lần liên tiếp!', 'Nhớ <code>COOLDOWN_SECONDS = 60</code> bảo vệ dữ liệu chấm công sạch khỏi các cú click đúp!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Bắt buộc nhân viên phải chờ đủ 60 giây sau khi mở trang web mới hiện nút check-in', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn check-out ngay trong vòng 60 giây sau check-in và chặn check-in lại trong 60 giây sau check-out để tránh bấm nhầm sinh phiên rác', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động đăng xuất phiên làm việc của nhân viên sau 60 giây không thao tác', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đóng băng tọa độ GPS trên bản đồ trong 60 giây đầu tiên', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw3_4', 'WILD', 'quiz', 4, 'Nếu cô hỏi về tính năng "giờ làm bù (make-up time)" từng xuất hiện ở commit ngày 17/11, thực tế ở code LIVE mới nhất hiện nay thế nào?', NULL, NULL, 'Trả lời cực kỳ trung thực và nắm sát từng thay đổi commit mới nhất!', 'Đây là điểm cộng cực lớn khi giải trình lịch sử phát triển: <code>20261117</code> từng thử make-up time, nhưng bản LIVE <code>20261122</code> đã siết thành giao thoa ca cố định!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vẫn đang cho phép nhân viên đi trễ 2 tiếng rồi tự ở lại làm bù 2 tiếng sau giờ tan ca', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đã được thay thế ở migration 20261122 & commit 96ff739 bằng quy tắc giao thoa ca cố định chặt chẽ hơn — không cho ở lại ngoài ca bù đi trễ', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đã bị gỡ bỏ hoàn toàn chức năng tính giờ công và chuyển sang nhập tay 100%', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ áp dụng cho nhân viên thử việc còn nhân viên chính thức không dùng', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw3_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền hàm làm tròn phút đi muộn và ngưỡng giới hạn phiên trong attendance.py!', 'late_mins = max(0, ceil((now - shift_start).total_seconds() / 60))
capped = elapsed > MAX_SESSION_HOURS', NULL, 'Chuẩn bài! Tiến tới đấu Boss Pháo Đài Chấm Công!', 'Xem lại <code>kien_attendance</code>: <code>ceil</code> và <code>MAX_SESSION_HOURS</code> (24.0)!', '{"blanks":["ceil","MAX_SESSION_HOURS"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_1', 'BOSS', 'quiz', 1, 'Khi nhân viên vừa đi muộn quá 15 phút vừa về sớm trước giờ kết thúc ca, hàm session_metrics gán trạng thái chấm công nào?', NULL, NULL, 'Ghi nhận chính xác tổ hợp trạng thái LATE_AND_EARLY!', 'Xem cuối hàm <code>session_metrics</code> trong <code>kien_attendance</code>: phân đủ <code>LATE_AND_EARLY</code>, <code>LATE</code>, <code>EARLY</code>, <code>OVERTIME</code>, <code>NORMAL</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ gán trạng thái LATE và bỏ qua việc ghi nhận phút về sớm', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gán trạng thái tổ hợp LATE_AND_EARLY kèm đầy đủ cả late_minutes và early_minutes', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gán trạng thái ABSENT và hủy toàn bộ số giờ đã làm trong ngày', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gán trạng thái NORMAL vì đã hoàn thành đủ cả hai thao tác check-in và check-out', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_3_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ đoạn tính late_minutes bằng ceil() và kiểm tra ngưỡng phạt 15 phút!', 'def late_minutes(now, shift_start):
    return max(0, ceil((now - shift_start).total_seconds() / 60))

late = (att[''late_minutes''] or 0) > 15
overtime = 0 if capped else round(max(0, hours - float(att[''work_hours''])), 2)', 'Python', 'Hạ gục Hacker Quên Check-Out! Mở khóa Zone 4 — HR Chấm Công Ngược & In PDF!', NULL, '{"mustHave":["ceil","total_seconds","> 15","capped"],"hint":"Dùng max(0, ceil((now - shift_start).total_seconds() / 60)), kiểm tra > 15 và overtime = 0 if capped else ...","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_4';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 4, 'ZONE 4', 'Thành Phố HR Review & PDF Công', '📋 HR Review', 'autumn', v_tid, 5, 'CHƯƠNG 4 (KIÊN) • HR CHẤM CÔNG NGƯỢC & ĐỒNG BỘ BẢN IN PDF', 'Khi nhân viên quên chấm công hoặc có phiên lỗi, HR cần công cụ chấm công bổ sung an toàn (MANUAL_SUPPLEMENT) và bản in PDF bảng công phải khớp 100% số giờ công với bảng lương!', 'Hoàn thành 5/5 thử thách về operations.py (commits 822990a, be921e8), 7 quyết định hr_review, chặn chấm công ngược sai quy chế và đồng bộ PDF.', 'Hạ Búa Sửa Công Lệch Số để bảo đảm một nguồn sự thật duy nhất giữa Bảng Công – PDF – Bảng Lương!', 'Búa Sửa Công Lệch Số', 'hammer', 'Sửa giờ công là cứ ghi đè thẳng tay, kệ bản in PDF với bảng lương lệch nhau!', 115, 140)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_4_1', 'Quản Đốc operations.py', false, 10, 5, '{"hair":"#451a03","hairHi":"#b45309","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Commit mới nhất 30/11 (822990a) bổ sung HR chấm công ngược (MANUAL_SUPPLEMENT) ngay trong operations.py với đầy đủ ràng buộc an toàn!', 'HR Chấm Công Ngược & 7 Quyết Định Review', '• Xem <code>kien_operations</code>: <code>POST /operations/attendance-sessions/manual</code> chặn ngày tương lai, trước ngày vào/sau ngày nghỉ, trùng đơn phép đã duyệt, trùng phiên khác và kỳ lương đã <code>CONFIRMED/PAID</code>.<br>• Nếu kỳ đang <code>DRAFT</code> thì tự bật <code>NEEDS_RECALCULATION</code>!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_4_2', 'Nghệ Nhân Bản In PDF', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#475569","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#334155","accent":"#fff","glasses":true}'::jsonb, 'Nhớ commit be921e8 (30/11): đồng bộ 100% giờ công trên EmployeeAttendancePrintModal.tsx với bảng công chi tiết và bảng lương!', 'Đồng Bộ Single Source of Truth (Bảng Công ↔ PDF ↔ Lương)', '• <code>EmployeeAttendancePrintModal.tsx</code> dùng trực tiếp <code>payable_hours</code>, <code>review_decision</code> và tổng kết từ <code>/operations/monthly-attendance</code>.<br>• Quyết định <code>EXCLUDED_INVALID</code> và <code>NEEDS_MORE_INFO</code> đều trả <code>0.0</code> giờ công tính lương!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_4_shop', 'Trà Sữa Chi Nhánh 4', true, 26, 6, '{"hair":"#be123c","hairHi":"#fb7185","longHair":true,"coat":"#fb7185","coatSh":"#e11d48","coatHi":"#fda4af","pants":"#475569","accent":"#fff","apron":true}'::jsonb, 'Bổ sung vật phẩm ở Thành Phố Mùa Thu nhé Kiên!', '', '') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Bot Chấm Công Tương Lai', 'orphan_bot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cáo Lệch Số Bản In', 'mail_fox', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Hồn Ma Ca Quá Hạn', 'pass_phantom', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_operations', 'operations.py — HR Chấm Công Ngược & PDF Sync', 'backend/app/api/v1/endpoints/operations.py (commits 822990a, be921e8)', 'Zone 4', '<strong>HR Chấm Công Bổ Sung (MANUAL_SUPPLEMENT), Xử lý Phiên &amp; Đồng Bộ PDF:</strong><br>
        • <code>POST /operations/attendance-sessions/manual</code> cho phép HR/Director chấm công ngược (<code>MANUAL_SUPPLEMENT</code>): chặn ngày tương lai, trước ngày vào/sau ngày nghỉ, trùng đơn phép đã duyệt, trùng phiên khác và kỳ lương đã chốt (<code>CONFIRMED/PAID</code>).<br>
        • <code>POST /operations/attendance-sessions/{id}/resolve</code> hỗ trợ 7 quyết định (<code>CONFIRMED_RAW_WORK</code>, <code>CLOSED_AT_SHIFT_END</code>, <code>TIME_ADJUSTED</code>, <code>SHIFT_REASSIGNED</code>, <code>EXCLUDED_INVALID</code>, <code>NEEDS_MORE_INFO</code>…).<br>
        • Commit <code>be921e8</code>: <code>EmployeeAttendancePrintModal.tsx</code> lấy trực tiếp <code>payable_hours</code> từ <code>/operations/monthly-attendance</code> giúp bản in PDF khớp 100% với bảng công &amp; bảng lương!', '# operations.py — Tính giờ công chuẩn theo giao thoa ca cố định + nghỉ giữa ca
overlap_seconds = max(0.0, (min(local_out, shift_end) - max(local_in, shift_start)).total_seconds())
in_shift = overlap_seconds / 3600.0
credited_before_break = min(in_shift, candidate_hours)

midpoint = shift_start + (shift_end - shift_start) / 2
break_hours = min(credited_before_break, break_minutes / 60.0) if (
    break_minutes > 0 and local_in <= midpoint <= local_out
) else 0.0

payable = min(max(0.0, credited_before_break - break_hours), cap)', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw4_1', 'WILD', 'quiz', 1, 'Trong commit 822990a (POST /operations/attendance-sessions/manual), HR chấm công ngược (MANUAL_SUPPLEMENT) bị CHẶN trong những tình huống nào?', NULL, NULL, 'Ràng buộc toàn vẹn nghiệp vụ quá kín kẽ! Không bao giờ làm hỏng kỳ lương đã chốt hay đè lên ngày nghỉ phép.', 'Nhớ 5 chốt chặn của <code>/operations/attendance-sessions/manual</code>: tương lai, ngoài thời gian làm việc, trùng phép đã duyệt, trùng phiên, kỳ lương đã khóa!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ chặn khi nhân viên chưa tải ảnh đại diện lên trang tài khoản cá nhân', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn ngày tương lai, trước ngày gia nhập/sau ngày nghỉ, trùng đơn nghỉ phép đã duyệt, trùng phiên khác và kỳ lương đã CONFIRMED/PAID', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép HR chấm công ngược cho mọi ngày kể cả ngày trong tháng đã thanh toán lương PAID', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép chấm công ngược cho các ngày Chủ Nhật còn ngày thường phải nhân viên tự bấm', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw4_2', 'WILD', 'quiz', 2, 'Hai quyết định xử lý nào trong attendance_context.hr_review làm cho số giờ công tính lương (payable_hours) của phiên đó bằng 0.0?', NULL, NULL, 'Chính xác! Cả SQL (fn_attendance_payable_hours) lẫn Python (operations.py) đều khớp quy tắc 0.0 giờ này!', 'Mở <code>kien_operations</code>: <code>EXCLUDED_INVALID</code> và <code>NEEDS_MORE_INFO</code> đều chặn trả lương (<code>0.0h</code>) cho tới khi có kết luận hợp lệ!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'CONFIRMED_RAW_WORK (xác nhận giờ công thực tế) và SHIFT_REASSIGNED (điều chỉnh phân lại ca làm việc)', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'EXCLUDED_INVALID (loại bỏ phiên không hợp lệ) và NEEDS_MORE_INFO (tạm giữ payroll_hold chờ bổ sung)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'TIME_ADJUSTED (chỉnh sửa giờ vào/ra có nguồn xác minh) và CONFIRMED_LATE (xác nhận đi muộn)', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'MANUAL_SUPPLEMENT (HR chấm công bổ sung ngược) và CLOSED_AT_SHIFT_END (đóng phiên theo giờ tan ca)', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw4_3', 'WILD', 'quiz', 3, 'Khi HR chỉnh sửa giờ vào/ra bằng quyết định TIME_ADJUSTED trong operations.py, hệ thống bảo toàn dấu vết kiểm toán bằng cách nào?', NULL, NULL, 'Chuẩn Audit Trail doanh nghiệp — luôn truy vết được giờ quẹt gốc và nguồn xác minh!', 'Ghi nhớ: <code>TIME_ADJUSTED</code> bắt buộc có <code>verification_source</code> + <code>reason &gt;= 5</code> và lưu nguyên <code>original_check_in/out_time</code> trong JSONB!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ghi đè trực tiếp giờ mới vào check_in_time và xóa bỏ hoàn toàn giờ quẹt thẻ gốc ban đầu', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Yêu cầu verification_source và lý do >= 5 ký tự, lưu giữ original_check_in/out_time trong attendance_context và đồng bộ ctx["actual"]', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tạo một bản ghi nhân viên mới tạm thời để lưu giờ đã chỉnh sửa', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ lưu ghi chú trên giao diện trình duyệt mà không ghi vào database', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw4_4', 'WILD', 'quiz', 4, 'Commit be921e8 giải quyết vấn đề sai lệch số liệu giữa Bảng Công Chi Tiết và Bản In PDF (EmployeeAttendancePrintModal.tsx) bằng cách nào?', NULL, NULL, 'Single Source of Truth — không bao giờ có cảnh bảng công ghi 1 kiểu, bản in ghi 1 kiểu, phiếu lương ghi 1 kiểu!', 'Nhấn mạnh commit <code>be921e8</code>: bảng công chi tiết, bản in PDF và tính lương đều dùng chung logic <code>fixed_shift_work_components</code> (<code>payable_hours</code>)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để trình duyệt tự tính lại giờ công bằng công thức lấy giờ ra trừ giờ vào đơn giản lúc bấm in', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đọc trực tiếp payable_hours, review_decision và tổng hợp chuẩn từ /operations/monthly-attendance (chung công thức với payroll)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xuất ảnh chụp màn hình bảng công bằng html2canvas rồi dán vào file PDF', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Làm tròn toàn bộ giờ công từng phiên lên số nguyên gần nhất trước khi in', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw4_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên quyết định HR chấm công ngược và trạng thái kỳ lương bị đánh dấu lại nếu đang DRAFT!', '-- review_decision khi HR chấm công bổ sung:
''MANUAL_SUPPLEMENT''
-- Cập nhật bảng payrolls kỳ đang mở:
SET payment_status = ''NEEDS_RECALCULATION''', NULL, 'Chuẩn xác 100% theo commit mới nhất 30/11!', 'Xem lại <code>kien_operations</code>: <code>MANUAL_SUPPLEMENT</code> và cờ <code>NEEDS_RECALCULATION</code>!', '{"blanks":["MANUAL_SUPPLEMENT","NEEDS_RECALCULATION"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_1', 'BOSS', 'quiz', 1, 'Trong commit 822990a, khi một ca đã quá hạn chấm công được HR xử lý checkout (CLOSED_AT_SHIFT_END), điều gì giúp ngăn tính nhầm giờ công cho các ca không hợp lệ?', NULL, NULL, 'Rất chắc tay về logic biên của HR review!', 'Nhớ kiểm soát chặt trong <code>operations.py</code>: <code>CLOSED_AT_SHIFT_END</code> chỉ áp dụng cho phiên <code>OPEN_SESSION</code> đã qua giờ ca và tính đúng giao thoa khung ca!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động cộng thêm 2 giờ thưởng cho mọi ca quá hạn để bù lỗi quên check-out', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cho phép CLOSED_AT_SHIFT_END trên phiên OPEN_SESSION đã qua giờ kết thúc ca và đối chiếu đúng khung ca hiệu lực trong attendance_context', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chặn HR không bao giờ được phép đóng phiên OPEN_SESSION sau khi đã qua 24 giờ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động xóa phiên OPEN_SESSION sau 12 giờ mà không cần HR xem xét', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_4_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL tìm các phiên chấm công trong tháng :period đang bị HR gắn cờ NEEDS_MORE_INFO hoặc EXCLUDED_INVALID!', 'SELECT a.attendance_id, e.full_name, a.work_date,
       a.attendance_context->''hr_review''->>''review_decision'' AS decision
FROM attendances a
JOIN employees e ON a.employee_id = e.employee_id
WHERE to_char(a.work_date, ''YYYY-MM'') = :period
  AND a.attendance_context->''hr_review''->>''review_decision'' IN (''NEEDS_MORE_INFO'', ''EXCLUDED_INVALID'');', 'SQL', 'Đập tan Búa Sửa Công Lệch Số! Mở khóa Zone 5 — Đối Soát OT 3 Chiều!', NULL, '{"mustHave":["attendance_context","hr_review","NEEDS_MORE_INFO","EXCLUDED_INVALID"],"hint":"Trích JSONB bằng a.attendance_context->''hr_review''->>''review_decision'' IN (''NEEDS_MORE_INFO'', ''EXCLUDED_INVALID'')","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_5';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 5, 'ZONE 5', 'Tháp Tuyết Đối Soát OT 3 Chiều', '⚡ Đối Soát OT', 'snow', v_tid, 5, 'CHƯƠNG 5 (KIÊN) • ĐẠI SỐ KHOẢNG OT & CHỮ KÝ MD5 CHỐNG VÒNG LẶP', 'Đối soát tăng ca là phần kỹ thuật khó nhất của Kiên: tính chính xác từng microsecond, loại trừ phần trùng ca thường, ngăn sửa lịch sử event và chống trigger ghi ngược làm mất hiệu lực chữ ký đối soát!', 'Hoàn thành 5/5 thử thách về union_intervals / subtract_intervals, trigger bất biến overtime_reconciliation_events, MD5 source_signature (20261107) và đồng bộ sang approvals.', 'Hạ Rồng Đối Soát 3 Chiều để chứng minh trình độ thuật toán & DB trigger đẳng cấp!', 'Rồng Đối Soát 3 Chiều', 'dragon', 'GẦM!! Nêu rõ luồng từ lúc VERIFIED đến lúc vào phiếu lương và viết truy vấn thống kê giờ OT đã xác nhận xem nào!', 140, 170)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_5_1', 'Kiến Trúc Sư ot_reconciliation', false, 11, 5, '{"hair":"#0f172a","hairHi":"#38bdf8","coat":"#0284c7","coatSh":"#0369a1","coatHi":"#7dd3fc","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Đừng chỉ nói chung chung MIN — hãy khoe thuật toán union_intervals & subtract_intervals trừ khoảng ca thường chính xác tới microsecond nhé!', 'Đại Số Khoảng Thời Gian & Bất Biến Events', '• Xem <code>kien_ot_recon</code>: giao <code>[check_in, check_out] ∩ [approved_start, approved_end]</code> → gộp <code>union_intervals</code> → trừ ca thường đã snapshot bằng <code>subtract_intervals</code>.<br>• <code>overtime_reconciliation_events</code> chỉ cho INSERT (trigger <code>ERRCODE 55000</code> chặn UPDATE/DELETE) + khóa lạc quan <code>version</code>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_5_2', 'Pháp Sư Chữ Ký MD5', false, 16, 17, '{"hair":"#065f46","hairHi":"#34d399","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","accent":"#fef08a"}'::jsonb, 'Nhớ bí kíp sửa lỗi cực hay ở migration 20261107: vì sao MD5 source_signature phải loại trừ overtime_hours, status, notes, updated_at!', 'MD5 Source Signature & Trigger Đồng Bộ (20261107)', '• Khi đối soát sang <code>VERIFIED</code>, trigger <code>fn_sync_ot_reconciliation_to_approvals()</code> ghi giờ OT sang <code>attendance_overtime_approvals</code> và cập nhật <code>attendances.overtime_hours</code>.<br>• Vì thế <code>ot_reconciliation_source_signature</code> băm MD5 các trường lõi nhưng <strong>loại trừ</strong> <code>overtime_hours, status, notes, updated_at</code> để tránh tự làm lệch chữ ký!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Băng Tinh Trùng Ca Thường', 'frost_pivot', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sói Vòng Lặp Chữ Ký', 'burden_wolf', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Chim Cánh Cụt Sửa Event', 'view_penguin', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_ot_recon', 'ot_reconciliation.py — Đại Số Khoảng & MD5 Signature', 'backend/app/core/ot_reconciliation.py + 20261107_fix_ot_reconciliation_signature.sql', 'Zone 5', '<strong>Đối Soát Tăng Ca 3 Chiều Chính Xác Tới Microsecond (Live):</strong><br>
        • Không chỉ lấy <code>MIN</code> đơn giản mà dùng <strong>đại số khoảng thời gian</strong>: giao <code>[check_in, check_out] ∩ [approved_start, approved_end]</code> → gộp <code>union_intervals</code> → trừ khoảng ca thường đã snapshot bằng <code>subtract_intervals</code> → tính chính xác từng <strong>microsecond</strong>!<br>
        • <code>overtime_reconciliation_events</code> bất biến (trigger chặn UPDATE/DELETE với <code>ERRCODE 55000</code>).<br>
        • <code>ot_reconciliation_source_signature</code> băm MD5 các trường lõi (loại trừ <code>overtime_hours/status/notes/updated_at</code> để tránh vòng lặp tự vô hiệu hóa khi trigger ghi ngược!).', 'worked = _overlap((check_in, check_out), approved)
snapshot_shift, snapshot_issue = _snapshot_shift(row, store_id)
actual.append(worked)
regular.append(snapshot_shift)
...
merged_actual = union_intervals(actual)
eligible = subtract_intervals(merged_actual, regular)
microseconds = sum(
    (end - start).days * 86_400_000_000 + (end - start).seconds * 1_000_000 + (end - start).microseconds
    for start, end in eligible
)
# Trigger fn_sync_ot_reconciliation_to_approvals() đồng bộ giờ đã VERIFIED sang attendance_overtime_approvals!', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw5_1', 'WILD', 'quiz', 1, 'Trong core/ot_reconciliation.py, vì sao sau khi giao giờ quẹt thẻ với khung đơn OT đã duyệt, thuật toán vẫn phải chạy thêm subtract_intervals(merged_actual, regular)?', NULL, NULL, 'Chuẩn toán học khoảng thời gian! Tuyệt đối không trả trùng giờ ca thường thành giờ OT.', 'Mở <code>kien_ot_recon</code>: <code>eligible = subtract_intervals(merged_actual, regular)</code> đảm bảo chỉ phần thời gian thực sự nằm ngoài ca thường mới được tính OT!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để cộng thêm 30 phút nghỉ giải lao vào tổng số giờ tăng ca được hưởng lương', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để loại bỏ hoàn toàn phần thời gian chồng lấn với ca làm việc thường (đã snapshot), tránh trả trùng vừa lương chính vừa lương OT x1.5', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để xóa bỏ các khoảng thời gian dưới 15 phút khỏi bảng attendances', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để tự động nhân đôi số giờ tăng ca nếu phiên làm việc bắt đầu sau 18:00', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw5_2', 'WILD', 'quiz', 2, 'Trong migration 20261107, vì sao hàm ot_reconciliation_source_signature(request_id) phải loại trừ các cột overtime_hours, status, notes và updated_at khi băm MD5?', NULL, NULL, 'Một phát hiện kỹ thuật cực kỳ sâu sắc! Giải thích câu này trước cô là ăn điểm tuyệt đối.', 'Ghi nhớ lỗi kinh điển đã được sửa ở <code>20261107</code>: trigger đồng bộ ghi vào <code>overtime_hours/status/notes</code> nên hàm băm <code>source_signature</code> phải loại trừ chúng để <code>v_overtime_verified_current</code> không bị tự rớt!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì PostgreSQL không cho phép băm MD5 trên các cột có kiểu dữ liệu số thực và thời gian', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì trigger đồng bộ sau khi VERIFIED sẽ cập nhật lại chính các cột đó trên attendances — nếu đưa vào MD5 sẽ gây tự vô hiệu hóa chữ ký (self-invalidation)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Để giảm độ dài chuỗi băm MD5 từ 32 ký tự xuống còn 16 ký tự cho nhẹ bảng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì các cột đó luôn mang giá trị NULL trong suốt vòng đời của đơn tăng ca', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw5_3', 'WILD', 'quiz', 3, 'Bảng overtime_reconciliation_events được bảo vệ tính bất biến bằng cơ chế nào ở tầng PostgreSQL?', NULL, NULL, 'Audit log bất biến thực sự ở cấp Database — không ai sửa xóa được lịch sử duyệt OT!', 'Nhớ tính chất append-only của <code>overtime_reconciliation_events</code> và <code>overtime_reconciliation_case_events</code> với trigger <code>ERRCODE 55000</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ ẩn nút chỉnh sửa và nút xóa bản ghi trên giao diện OvertimeApprovalsPanel.tsx đối với tài khoản thường', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Gắn trigger trg_ot_reconciliation_events_immutable chặn UPDATE/DELETE bằng ERRCODE 55000 (chỉ cho append-only INSERT)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Định kỳ mỗi giờ tự động sao lưu toàn bộ dữ liệu bảng sự kiện ra tệp PDF lưu trên máy chủ Backend', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Thu hồi toàn bộ quyền INSERT, UPDATE và DELETE trên bảng để không tiến trình nào ghi thêm dòng mới', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw5_4', 'WILD', 'quiz', 4, 'Điều kiện CHECK trên bảng overtime_reconciliations yêu cầu gì mới cho phép chuyển sang trạng thái VERIFIED?', NULL, NULL, 'Ràng buộc CHECK cực chặt: còn bất kỳ issue nào là DB chặn VERIFIED ngay lập tức!', 'Nhớ ràng buộc CHECK ở DB: <code>verified_microseconds &lt;= proposed_microseconds</code> và khi <code>VERIFIED</code> thì <code>review_issues = ''[]''::jsonb</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'verified_microseconds > 0, có reviewed_by, reviewed_at và mảng review_issues phải rỗng ([])', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ cần nhân viên đã bấm xác nhận đồng ý trên ứng dụng di động', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Cho phép VERIFIED ngay cả khi còn cờ cảnh báo STORE_OR_SHIFT_MISMATCH miễn có ghi chú', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'verified_microseconds có thể lớn hơn proposed_microseconds tối đa 2 giờ', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw5_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền 2 hàm đại số khoảng thời gian gộp phiên và trừ ca thường trong ot_reconciliation.py!', 'merged_actual = union_intervals(actual)
eligible = subtract_intervals(merged_actual, regular)', NULL, 'Tuyệt vời! Sẵn sàng hạ Rồng Đối Soát 3 Chiều!', 'Xem lại <code>kien_ot_recon</code>: <code>union_intervals</code> rồi <code>subtract_intervals</code>!', '{"blanks":["union_intervals","subtract_intervals"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_1', 'BOSS', 'quiz', 1, 'Khi một đối soát OT đã VERIFIED nhưng HR muốn mở lại qua POST /overtime-reconciliations/{id}/reopen, hệ thống sẽ CHẶN trong trường hợp nào?', NULL, NULL, 'Khóa chặt đồng bộ với vòng đời kỳ lương — không sửa OT của kỳ đã chốt sổ!', 'Trong <code>overtime_reconciliations.py</code>, <code>/reopen</code> luôn kiểm tra kỳ lương tương ứng; đã <code>CONFIRMED/PAID</code> là chặn tuyệt đối!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi số giờ OT nhỏ hơn 1.0 giờ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi kỳ lương tương ứng của nhân viên đó đã bị chốt (CONFIRMED, PAID, LOCKED hoặc APPROVED)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi đơn tăng ca được tạo trước ngày 15 của tháng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Khi nhân viên đó không sử dụng ứng dụng di động để check-in', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_5_2', 'BOSS', 'typing', 2, '⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ SQL lấy tổng số giờ OT đã VERIFIED (quy từ verified_microseconds sang giờ) theo từng nhân viên!', 'SELECT e.employee_code, e.full_name,
       ROUND(COALESCE(SUM(r.verified_microseconds), 0) / 3600000000.0, 2) AS verified_ot_hours
FROM overtime_reconciliations r
JOIN overtime_requests req ON r.request_id = req.request_id
JOIN employees e ON req.employee_id = e.employee_id
WHERE r.status = ''VERIFIED'' GROUP BY e.employee_id, e.employee_code, e.full_name ORDER BY verified_ot_hours DESC;', 'SQL', 'HẠ GỤC RỒNG ĐỐI SOÁT 3 CHIỀU! Tiến vào Hội Trường Chung Kết Tuần 15!', NULL, '{"mustHave":["verified_microseconds","3600000000","VERIFIED","GROUP BY"],"hint":"Chia SUM(verified_microseconds) cho 3600000000.0 (1 giờ = 3.6e9 microsecond), JOIN overtime_requests & employees WHERE status = VERIFIED!","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

DO $seed_zone$
DECLARE v_cid INT; v_zid INT; v_qid INT; v_tid INT;
BEGIN
  SELECT course_id INTO v_cid FROM courses WHERE slug = 'kien_hrm';
  SELECT template_id INTO v_tid FROM map_templates WHERE slug = 'tpl_zone_6';
  INSERT INTO zones (course_id, zone_order, code, name, badge_name, biome, map_template_id, required_wild_wins, story_chapter, story_crisis, story_why_wild, story_why_boss, boss_name, boss_sprite, boss_taunt, boss_reward_coins, boss_reward_xp)
  VALUES (v_cid, 6, 'FINAL', 'Hội Trường Chung Kết Tuần 15', '🏆 Gói 100% Ops', 'final', v_tid, 5, 'CHƯƠNG CUỐI (KIÊN) • DOANH SỐ, HOA HỒNG, HỆ SỐ OT & BẢO VỆ TUẦN 15', 'Đích đến cuối cùng! Cô sẽ kiểm tra hệ số OT 1.5x/2.0x/3.0x, công thức hoa hồng 3 ngành hàng (Generated Columns), bộ kiểm thử tự động 1.170+ dòng và yêu cầu gõ SQL chốt hạ Gói 100%!', 'Hoàn thành 5/5 thử thách cuối về hệ số OT 1.5x/2.0x/3.0x, hoa hồng 1%/1%/3% + KPI 1M/2M, Generated Columns và test_overtime_reconciliation.py.', 'Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!', 'CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN KIÊN)', 'lecturer', 'Kiên mở laptop lên! Chứng minh chống gian lận GPS/OT và gõ SQL Top 5 nhân viên doanh số bán lẻ cao nhất kỳ :period cho cô xem!', 300, 350)
  ON CONFLICT (course_id, zone_order) DO UPDATE SET name = EXCLUDED.name, story_crisis = EXCLUDED.story_crisis, boss_name = EXCLUDED.boss_name
  RETURNING zone_id INTO v_zid;

  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_6_1', 'Chuyên Gia Doanh Số & OT', false, 10, 4, '{"hair":"#78350f","hairHi":"#facc15","coat":"#ca8a04","coatSh":"#854d0e","coatHi":"#fde047","pants":"#1e293b","accent":"#fff","glasses":true}'::jsonb, 'Nhớ rõ 3 hệ số OT (1.5x ngày thường, 2.0x Chủ Nhật, 3.0x ngày lễ) và tỷ lệ hoa hồng 3 ngành hàng nhé!', 'Doanh Số 3 Ngành Hàng & Hệ Số OT (1.5x / 2.0x / 3.0x)', '• Xem <code>kien_commission</code>: Điện thoại <strong>1%</strong>, Laptop <strong>1%</strong>, Phụ kiện <strong>3%</strong> + Thưởng KPI (≥100%: 1M, ≥120%: 2M).<br>• <code>employee_sales.total_revenue</code> &amp; <code>kpi_achievement_rate</code> là <strong>Generated Columns</strong> chống dư thừa sai lệch.<br>• Hệ số OT nạp động từ <code>payroll_policy_settings</code>: <strong>1.5x / 2.0x / 3.0x</strong>.') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  INSERT INTO npcs (zone_id, npc_key, name, is_shop, pos_x, pos_y, sprite_cfg, intro_text, knowledge_title, knowledge_html) VALUES (v_zid, 'k_npc_6_2', 'Mentor Phản Biện Tuần 15', false, 16, 18, '{"hair":"#1e1b4b","hairHi":"#60a5fa","coat":"#16a34a","coatSh":"#15803d","coatHi":"#4ade80","pants":"#1e293b","accent":"#38bdf8"}'::jsonb, 'Khoe bộ test tự động 1.170+ dòng (test_overtime_reconciliation.py) và nhớ cover thêm phần Thông, Hải, Bảo cho Gói 100% nhé!', 'Chiến Thuật Vấn Đáp Gói 100% (Tuyến Kiên)', '• Giới thiệu 4 trụ cột của Kiên: Geofence/CIDR, Phân ca + JSONB Snapshot, Chấm công + HR Review + PDF Sync, Đối soát OT 3 chiều + Doanh số/Hoa hồng.<br>• Cài sẵn DB Local và chạy thử <code>test_overtime_reconciliation.py</code> trước khi vào phòng chấm!') ON CONFLICT (zone_id, npc_key) DO UPDATE SET intro_text = EXCLUDED.intro_text, knowledge_html = EXCLUDED.knowledge_html;
  DELETE FROM wild_species WHERE zone_id = v_zid;
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Cú Mèo Hệ Số OT', 'exam_owl', 'Phổ biến');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Rắn Lệch Hoa Hồng', 'sqli_cobra', 'Hiếm vừa');
  INSERT INTO wild_species (zone_id, name, sprite_key, rarity_tag) VALUES (v_zid, 'Sư Tử Bỏ Quên Test', 'zero_lion', 'Hiếm');
  INSERT INTO knowledge_docs (zone_id, slug, title, file_path, tag, explain_html, code_snippet, mermaid_code, is_db, is_default_for_zone) VALUES (v_zid, 'kien_commission', 'Doanh Số, Hoa Hồng & Hệ Số OT 1.5x/2.0x/3.0x', 'frontend-web/src/pages/SalesCommissionPage.tsx + sp_calculate_monthly_commission', 'Zone 6', '<strong>Doanh Số Bán Lẻ 3 Ngành Hàng, Hoa Hồng &amp; Kiểm Thử Tự Động:</strong><br>
        • Bảng <code>employee_sales</code> dùng <strong>Generated Column</strong> <code>total_revenue</code> &amp; <code>kpi_achievement_rate</code> tự động cộng 3 ngành hàng (Điện thoại <strong>1%</strong>, Laptop <strong>1%</strong>, Phụ kiện <strong>3%</strong>) + thưởng KPI (≥100%: 1M, ≥120%: 2M).<br>
        • Hệ số OT trong tính lương: Ngày thường <strong>1.5x</strong>, Chủ Nhật <strong>2.0x</strong>, Ngày lễ <strong>3.0x</strong>.<br>
        • Bộ test <code>test_overtime_reconciliation.py</code> (1.170+ dòng) kiểm thử toàn bộ ca biên: quẹt dư/thiếu giờ, ca đêm, ngoại lệ &amp; giải trình.', '-- Hệ số OT nạp động từ payroll_policy_settings:
-- OVERTIME_RATE_NORMAL  = 1.50 (Ngày thường)
-- OVERTIME_RATE_WEEKEND = 2.00 (Chủ Nhật: EXTRACT(DOW) = 0)
-- OVERTIME_RATE_HOLIDAY = 3.00 (Ngày lễ trong public_holidays)
-- Hoa hồng bán lẻ qua SP:
CALL sp_calculate_monthly_commission(:period);
-- employee_sales.total_revenue = phone_revenue + laptop_revenue + accessory_revenue [GENERATED]', '', false, true) ON CONFLICT (zone_id, slug) DO UPDATE SET explain_html = EXCLUDED.explain_html, code_snippet = EXCLUDED.code_snippet;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw6_1', 'WILD', 'quiz', 1, 'Ba hệ số nhân tiền tăng ca (OT) được cấu hình trong payroll_policy_settings cho ngày thường, Chủ Nhật và ngày lễ lần lượt là bao nhiêu?', NULL, NULL, 'Đúng chuẩn Bộ Luật Lao động Việt Nam!', 'Xem <code>kien_commission</code>: <code>1.50</code> (ngày thường), <code>2.00</code> (Chủ Nhật — <code>DOW=0</code>), <code>3.00</code> (ngày lễ trong <code>public_holidays</code>)!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '1.2x ngày thường, 1.5x Chủ Nhật và 2.0x ngày lễ', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '1.5x ngày thường (OVERTIME_RATE_NORMAL), 2.0x Chủ Nhật (WEEKEND) và 3.0x ngày lễ (HOLIDAY)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '1.5x cho tất cả mọi ngày trong tuần và 2.5x cho riêng dịp Tết Nguyên Đán', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '2.0x ngày thường, 2.5x Chủ Nhật và 4.0x ngày lễ', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw6_2', 'WILD', 'quiz', 2, 'Công thức hoa hồng bán lẻ 3 ngành hàng trong sp_calculate_monthly_commission áp dụng tỷ lệ nào?', NULL, NULL, 'Chuẩn nghiệp vụ bán lẻ công nghệ (phụ kiện biên lợi nhuận cao nên hoa hồng 3%)!', 'Ghi nhớ: <code>1%</code> Điện thoại, <code>1%</code> Laptop, <code>3%</code> Phụ kiện + thưởng KPI <code>1M / 2M</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Đồng mức 2% trên tổng doanh thu của cả 3 ngành hàng Điện thoại, Laptop và Phụ kiện', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '1% Điện thoại + 1% Laptop + 3% Phụ kiện, kết hợp thưởng KPI 1.000.000đ (≥100%) hoặc 2.000.000đ (≥120%)', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '3% Điện thoại + 3% Laptop + 1% Phụ kiện, không có thưởng vượt mốc KPI', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, '5% cho mọi sản phẩm bán được trong ngày cuối tuần', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw6_3', 'WILD', 'quiz', 3, 'Vì sao bảng employee_sales có cột total_revenue và kpi_achievement_rate nhưng vẫn đạt chuẩn 3NF không bị coi là DB lủng?', NULL, NULL, 'Câu trả lời chặn đứng câu hỏi xoáy về 3NF của cô!', 'Nhớ 3 cột Generated trong toàn DB: <code>employees.full_name</code>, <code>employee_sales.total_revenue</code> và <code>employee_sales.kpi_achievement_rate</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì có một nhân viên kế toán kiểm tra và cập nhật lại bằng tay mỗi cuối tuần', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì cả hai cột đều là PostgreSQL Generated Columns được CSDL tự động tính toán đồng bộ khi dữ liệu gốc thay đổi', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì hệ thống chỉ lưu vào 2 cột đó chứ không lưu doanh thu riêng của 3 ngành hàng', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Vì hai cột đó được tính hoàn toàn ở giao diện React và không tồn tại trong bảng PostgreSQL', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw6_4', 'WILD', 'quiz', 4, 'Trigger fn_sync_ot_reconciliation_to_approvals() làm thêm bước tinh tế nào trên bảng attendances khi đồng bộ một phiên OT đã VERIFIED?', NULL, NULL, 'Rất chu đáo! Phiên làm OT độc lập ngoài ca thường sẽ không bị phạt đi muộn oan!', 'Nhớ cơ chế của migration <code>20261107</code>: trigger đồng bộ vừa nạp giờ vào <code>attendance_overtime_approvals</code> vừa xóa false late/early trên phiên OT!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Xóa bỏ giờ check-in/check-out gốc để nhân viên không nhìn thấy', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Ghi giờ đã duyệt sang attendance_overtime_approvals, xóa cảnh báo đi muộn/về sớm giả (trong biên 30p/15p của khung OT) và đổi trạng thái sang OVERTIME', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động tạo thêm một đơn nghỉ phép bù 1 ngày cho nhân viên trong tháng kế tiếp', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Tự động cộng gấp đôi số ngày công thực tế của nhân viên trong ngày hôm đó', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'kw6_5', 'WILD', 'cloze', 5, '🌿 QUÁI BỤI CỎ: Điền tên Stored Procedure tính hoa hồng bán lẻ và tên bảng lưu giờ OT đã duyệt cho bảng lương!', 'CALL sp_calculate_monthly_commission(:period);
SELECT approved_ot_hours FROM attendance_overtime_approvals WHERE decision = ''APPROVED'';', NULL, 'Chuẩn xác! Bước vào trận chung kết với Cô Giáo thôi!', 'Xem lại <code>kien_commission</code>: <code>sp_calculate_monthly_commission</code> và <code>attendance_overtime_approvals</code>!', '{"blanks":["sp_calculate_monthly_commission","attendance_overtime_approvals"]}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_1', 'BOSS', 'quiz', 1, 'Cô hỏi: "Nếu nhân viên chụp ảnh màn hình cửa hàng sẵn ở nhà rồi giả GPS để điểm danh di động, hệ thống của em chặn bằng những lớp nào?"', NULL, NULL, 'Bản lĩnh trả lời chuẩn hệ thống thực tế! Bao quát đủ 5 chốt bảo vệ.', 'Kể rõ đủ 5 chốt của <code>kien_geofence</code>: khoảng cách Haversine, độ chính xác accuracy, độ tươi GPS, JWT ảnh + <code>photo_nonce</code>, và lưu bằng chứng <code>mobile_attendance_proofs</code>!', '{}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
  DELETE FROM question_options WHERE question_id = v_qid;
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ kiểm tra xem điện thoại có bật dịch vụ định vị GPS và gửi tọa độ nằm trong phạm vi thành phố hay không', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Kết hợp Haversine <= radius, accuracy <= min(100, radius), GPS tươi -15..120s, ảnh JPEG ký JWT + photo_nonce dùng 1 lần và lưu proofs', true);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ yêu cầu nhân viên nhập tay mã xác thực cửa hàng gồm 4 ký tự vào ô ghi chú khi bấm nút điểm danh trên di động', false);
  INSERT INTO question_options (question_id, option_text, is_correct) VALUES (v_qid, 'Chỉ kiểm tra địa chỉ IP mạng 4G của nhà mạng di động mà bỏ qua hoàn toàn việc đối chiếu tọa độ GPS và hình ảnh', false);
  INSERT INTO questions (zone_id, question_key, source_type, q_type, order_no, prompt, code_template, lang, explanation, coach_feedback, eval_config) VALUES (v_zid, 'b_6_2', 'BOSS', 'typing', 2, '🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL lấy Top 5 nhân viên có tổng doanh số (total_revenue) và hoa hồng cao nhất kỳ :period!', 'SELECT e.employee_code, e.full_name, es.total_revenue,
       COALESCE(cm.commission_amount, 0) AS commission_amount,
       COALESCE(cm.kpi_bonus_amount, 0) AS kpi_bonus
FROM employee_sales es
JOIN employees e ON es.employee_id = e.employee_id
LEFT JOIN commissions cm ON cm.sale_id = es.sale_id
WHERE es.sales_period = :period
ORDER BY es.total_revenue DESC LIMIT 5;', 'SQL', '🏆 CHÚC MỪNG ĐOÀN TRUNG KIÊN VÔ ĐỊCH GÓI 100%!', NULL, '{"mustHave":["employee_sales","total_revenue","commissions","LIMIT"],"hint":"JOIN employees và LEFT JOIN commissions từ employee_sales WHERE sales_period = :period ORDER BY total_revenue DESC LIMIT 5;","minRatio":0.8}'::jsonb) ON CONFLICT (zone_id, question_key) DO UPDATE SET prompt = EXCLUDED.prompt, explanation = EXCLUDED.explanation, coach_feedback = EXCLUDED.coach_feedback RETURNING question_id INTO v_qid;
END $seed_zone$;

COMMIT;