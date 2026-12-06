// ============================================================================
// MOCK ORAL DEFENSE EXAM BANK (PHÒNG THI THỬ — SGU TECHZONE HRM)
// Follows vandap.html rules:
//   - Gói Deal (50% -> 6.0đ | 70% -> 8.4đ | 100% -> 12.0đ): 12 oral questions
//   - Gói Challenge: Optional upgrade after Deal (can decline safely!)
//   - Hand-Coding Step: Write code by hand for the exact topic just answered
//   - Graded by Groq AI (llama-3.3-70b-versatile via Edge Function or BYOK)
// ============================================================================

window.EXAM_BANK = {
  // --------------------------------------------------------------------------
  // CURATED ORAL DEFENSE QUESTIONS (ALL 4 MEMBERS, VERIFIED AGAINST LIVE CODE)
  // --------------------------------------------------------------------------
  questions: [
    // ==================== THÔNG (RBAC • DB 3NF • CRUD 5Đ • TCOW REPORTS) ====================
    {
      id: 'ex_t_b1', course: 'thong_hrm', level: 'basic', topic: 'Kiến trúc 3 lớp',
      q: 'Trình bày mô hình kiến trúc 3 lớp (3-Layer) trong đồ án TechZone HRM và chỉ rõ 1 file thật ở mỗi lớp bạn phụ trách?',
      rubric: 'Nêu đủ 3 lớp: (1) Presentation: React + TypeScript (UserAccessPage.tsx, ReportsPage.tsx, AccountPage.tsx); (2) Business / API: FastAPI + RBAC (main.py, deps.py, users.py, reports.py); (3) Data Access: SQLAlchemy Async (database.py) kết nối PostgreSQL 60 bảng / 7 Views / 2 Stored Procedures.',
      keywords: ['presentation', 'business', 'data', 'react', 'fastapi', 'sqlalchemy', 'users.py', 'reports.py', 'database.py'],
      codeTask: {
        title: 'Viết hàm get_db() trong Data Access Layer (database.py)',
        lang: 'Python',
        prompt: 'Viết dependency bất đồng bộ get_db() bằng SQLAlchemy AsyncSession: mở phiên làm việc, yield session, rollback khi có ngoại lệ và luôn close ở finally.',
        starter: 'async def get_db():\n    # Viết tiếp logic yield / rollback / close...\n',
        rubric: 'Có async with AsyncSessionLocal() hoặc tạo session, try -> yield session, except -> await session.rollback() + raise, finally -> await session.close().',
        referenceCode: 'async def get_db():\n    async with AsyncSessionLocal() as session:\n        try:\n            yield session\n        except Exception:\n            await session.rollback()\n            raise\n        finally:\n            await session.close()'
      }
    },
    {
      id: 'ex_t_b2', course: 'thong_hrm', level: 'basic', topic: 'DB Pooler & database.py',
      q: 'Trong database.py hiện tại, nhóm cấu hình pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300 để giải quyết vấn đề gì?',
      rubric: 'Giữ số kết nối nhỏ phù hợp giới hạn Supabase Session Pooler khi nhiều thành viên/request chạy chung; pool_pre_ping=True kiểm tra kết nối sống trước khi dùng; pool_recycle=300 tái tạo kết nối sau 5 phút tránh lỗi đứt kết nối ngầm; kèm release_connection(db) trả kết nối trước khi gọi API ngoài.',
      keywords: ['pool_size', 'max_overflow', 'supabase', 'pooler', 'pool_pre_ping', 'pool_recycle', '300', 'kết nối'],
      codeTask: {
        title: 'Cấu hình create_async_engine chuẩn Supabase Pooler',
        lang: 'Python',
        prompt: 'Viết đoạn khởi tạo engine SQLAlchemy Async (≤8 dòng) với pool_size=3, max_overflow=0, pool_pre_ping=True và pool_recycle=300.',
        starter: 'engine = create_async_engine(\n    settings.DATABASE_URL,\n    # điền các tham số pool...\n)\n',
        rubric: 'Gọi create_async_engine với pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300.',
        referenceCode: 'engine = create_async_engine(\n    settings.DATABASE_URL,\n    pool_size=3,\n    max_overflow=0,\n    pool_pre_ping=True,\n    pool_recycle=300,\n)'
      }
    },
    {
      id: 'ex_t_b3', course: 'thong_hrm', level: 'basic', topic: 'Thiết kế DB chuẩn 3NF',
      q: 'Vì sao thiết kế bảng users, roles, permissions và audit_logs của nhóm đạt chuẩn 3NF và không bị "lủng DB"?',
      rubric: 'users.employee_id có ràng buộc UNIQUE (quan hệ 1-1 với employees); tách bảng trung gian user_roles (1-N, app giới hạn 1 role) và role_permissions (M-N); tách danh mục stores/departments/positions; audit_logs dùng FK user_id ON DELETE SET NULL để không mất lịch sử khi xóa tài khoản; dùng Generated Columns cho full_name, total_revenue.',
      keywords: ['3nf', 'unique', 'employee_id', 'user_roles', 'role_permissions', 'set null', 'audit_logs', 'generated'],
      codeTask: {
        title: 'Truy vấn JOIN lấy tài khoản kèm tên nhân viên và vai trò',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤10 dòng) lấy username, email, full_name của nhân viên và role_code từ các bảng users, employees, user_roles, roles.',
        starter: 'SELECT u.username, u.email, e.full_name, r.role_code\nFROM users u\n-- JOIN các bảng liên quan...\n',
        rubric: 'JOIN employees (LEFT JOIN vì user hệ thống có thể chưa gắn NV), LEFT JOIN user_roles ON u.user_id = ur.user_id, LEFT JOIN roles ON ur.role_id = r.role_id.',
        referenceCode: 'SELECT u.username, u.email, e.full_name, r.role_code\nFROM users u\nLEFT JOIN employees e ON u.employee_id = e.employee_id\nLEFT JOIN user_roles ur ON u.user_id = ur.user_id\nLEFT JOIN roles r ON ur.role_id = r.role_id\nORDER BY u.user_id;'
      }
    },
    {
      id: 'ex_t_b4', course: 'thong_hrm', level: 'basic', topic: 'CRUD 5 điểm (Users)',
      q: 'Trình bày luồng Thêm – Sửa – Xóa – Tìm kiếm (5 điểm cơ bản) ở màn hình Quản lý Tài khoản (UserAccessPage.tsx -> users.py)?',
      rubric: 'Create: POST /users check quyền ADMIN, check trùng username/email, check employee_id chưa gắn user (1-1), hash bcrypt, insert users + user_roles + audit_log. Read/Search: GET /users JOIN 5 bảng + useMemo lọc tức thì, tìm không dấu tiếng Việt (normalize NFD). Update: PUT /users/{id}, chặn tự khóa mình & tự gỡ ADMIN. Delete: Smart Soft/Hard Delete đếm tham chiếu 4 bảng.',
      keywords: ['post', 'put', 'delete', 'admin', 'trùng', 'bcrypt', 'soft', 'hard', 'usememo', 'audit'],
      codeTask: {
        title: 'Viết logic Smart Soft/Hard Delete cho DELETE /users/{id}',
        lang: 'Python',
        prompt: 'Viết đoạn logic (≤10 dòng) trong users.py: chặn tự xóa chính mình, nếu total_refs > 0 thì Soft Delete (is_active = False), ngược lại Hard Delete user_roles rồi users.',
        starter: 'if target_user_id == current_user.user_id:\n    # xử lý...\n',
        rubric: 'Raise HTTPException 400 nếu tự xóa; nếu total_refs > 0 cập nhật is_active = FALSE; else xóa user_roles rồi xóa users và commit.',
        referenceCode: 'if target_user_id == current_user.user_id:\n    raise HTTPException(400, "Không thể tự xóa tài khoản đang đăng nhập")\nif total_refs > 0:\n    await db.execute(text("UPDATE users SET is_active = FALSE WHERE user_id = :id"), {"id": target_user_id})\nelse:\n    await db.execute(text("DELETE FROM user_roles WHERE user_id = :id"), {"id": target_user_id})\n    await db.execute(text("DELETE FROM users WHERE user_id = :id"), {"id": target_user_id})\nawait db.commit()'
      }
    },
    {
      id: 'ex_t_b5', course: 'thong_hrm', level: 'basic', topic: 'Main-Subform & Tìm kiếm nâng cao',
      q: 'Giao diện đồ án thể hiện yêu cầu Main-Subform và Tìm kiếm nâng cao (AND/OR/NOT) của cô ở đâu?',
      rubric: 'Main-Subform: UserAccessPage (bảng chính danh sách tài khoản + modal chi tiết/phân quyền), ReportsPage (Master tổng hợp + Drill-down chi tiết), Projects & Members (Dự án chính + danh sách thành viên phụ cấp). Tìm kiếm nâng cao: AdvancedSearchModal.tsx hỗ trợ kết hợp nhiều điều kiện logic AND, OR, NOT và toán tử so sánh (=, >, >=, <, <=, chứa).',
      keywords: ['main', 'subform', 'advancedsearchmodal', 'and', 'or', 'not', 'toán tử', 'chi tiết'],
      codeTask: {
        title: 'Hàm lọc chuỗi tiếng Việt không dấu (EmployeeSearchSelect)',
        lang: 'TypeScript',
        prompt: 'Viết hàm normalizeVi(str: string) (≤6 dòng) chuyển chuỗi tiếng Việt có dấu thành chữ thường không dấu (xử lý cả đ/Đ) để tìm kiếm nhân viên tức thì.',
        starter: 'function normalizeVi(str: string): string {\n  // dùng normalize("NFD")...\n}\n',
        rubric: 'Dùng str.normalize("NFD"), replace(/[\\u0300-\\u036f]/g, ""), thay đ/Đ thành d, toLowerCase().trim().',
        referenceCode: 'function normalizeVi(str: string): string {\n  return str.normalize("NFD")\n    .replace(/[\\u0300-\\u036f]/g, "")\n    .replace(/đ/g, "d").replace(/Đ/g, "D")\n    .toLowerCase().trim();\n}'
      }
    },
    {
      id: 'ex_t_m1', course: 'thong_hrm', level: 'mid', topic: 'RBAC staff_scope (Không ADMIN bypass)',
      q: 'Giải thích cơ chế phân quyền staff_scope trong deps.py: vì sao phiên bản hiện tại đã bỏ ADMIN bypass và điều đó có ý nghĩa gì?',
      rubric: 'Trong deps.py LIVE, require_permissions kiểm tra quyền thực tế trong bảng role_permissions, không còn cho ADMIN tự động bypass mọi kiểm tra; staff_scope giới hạn nhân viên thường chỉ xem/sửa dữ liệu của chính employee_id mình (hoặc Store Manager chỉ thấy cửa hàng mình), ngăn lỗ hổng IDOR leo thang đặc quyền.',
      keywords: ['staff_scope', 'bypass', 'role_permissions', 'idor', 'employee_id', 'store', 'deps.py'],
      codeTask: {
        title: 'Viết kiểm tra phạm vi dữ liệu (chống IDOR) trong FastAPI',
        lang: 'Python',
        prompt: 'Viết hàm kiểm tra (≤8 dòng): nếu user không có quyền xem toàn công ty (không phải HR/DIRECTOR) và target_emp_id != current_user.employee_id thì trả HTTP 403.',
        starter: 'def assert_employee_scope(current_user, target_emp_id: int):\n    # kiểm tra quyền...\n',
        rubric: 'Kiểm tra role/permission (HR/DIRECTOR/ADMIN được phép xem hoặc staff_scope), nếu không có quyền và target_emp_id != current_user.employee_id thì raise HTTPException(status_code=403).',
        referenceCode: 'def assert_employee_scope(current_user, target_emp_id: int):\n    if not current_user.has_any_role(["HR", "DIRECTOR"]):\n        if current_user.employee_id != target_emp_id:\n            raise HTTPException(status_code=403, detail="Không có quyền xem dữ liệu nhân viên khác")'
      }
    },
    {
      id: 'ex_t_m2', course: 'thong_hrm', level: 'mid', topic: 'Bảo mật Auth & Rate-Limit 429',
      q: 'Hệ thống bảo vệ API đăng nhập (/auth/login) và mật khẩu như thế nào chống Brute-Force và lộ thông tin?',
      rubric: 'Hash mật khẩu bằng bcrypt (passlib/bcrypt) với salt ngẫu nhiên; JWT Bearer token (không truyền ?token= qua URL query); Rate-limit đăng nhập sai liên tiếp trả HTTP 429 Too Many Requests; kiểm tra is_active=TRUE (tài khoản bị khóa/nghỉ việc không đăng nhập được); lưu Client IP qua ClientIPMiddleware vào Audit Log.',
      keywords: ['bcrypt', 'jwt', '429', 'brute', 'rate', 'is_active', 'audit', 'bearer'],
      codeTask: {
        title: 'Truy vấn đếm số lần đăng nhập sai trong 15 phút để chặn 429',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤8 dòng) đếm số lần thất bại (action = \'LOGIN_FAILED\') của 1 địa chỉ ip_address trong 15 phút gần nhất trên bảng audit_logs.',
        starter: 'SELECT COUNT(*) AS fail_count\nFROM audit_logs\nWHERE ...\n',
        rubric: 'Filter action = \'LOGIN_FAILED\', ip_address = :ip, created_at >= NOW() - INTERVAL \'15 minutes\'.',
        referenceCode: "SELECT COUNT(*) AS fail_count\nFROM audit_logs\nWHERE action = 'LOGIN_FAILED'\n  AND ip_address = :ip\n  AND created_at >= NOW() - INTERVAL '15 minutes';"
      }
    },
    {
      id: 'ex_t_h1', course: 'thong_hrm', level: 'hard', topic: 'TCOW 23.5% & LEFT JOIN LATERAL',
      q: 'Giải thích công thức TCOW (Total Cost of Workforce) và lý do reports.py dùng LEFT JOIN LATERAL thay vì JOIN thường với bảng contracts?',
      rubric: 'TCOW = Gross Income + 23.5% phần doanh nghiệp đóng (BHXH 17.5% + BHYT 3% + BHTN 1% + Công đoàn 2%). Dùng LEFT JOIN LATERAL (... ORDER BY start_date DESC LIMIT 1) vì 1 nhân viên có nhiều lịch sử hợp đồng (1-N); nếu JOIN thường sẽ làm NHÂN ĐÔI dòng lương (fan-out) gây sai lệch tổng chi phí!',
      keywords: ['tcow', '23.5', 'gross', 'lateral', 'limit 1', 'nhân đôi', 'fan-out', 'contracts', 'bhxh'],
      codeTask: {
        title: 'Viết SQL thống kê TCOW theo phòng ban (≤10 dòng)',
        lang: 'SQL',
        prompt: 'Viết câu SQL thống kê tổng Gross và tổng TCOW (Gross + 23.5% lương đóng BH từ hợp đồng mới nhất dùng LEFT JOIN LATERAL) theo từng phòng ban trong 1 tháng.',
        starter: 'SELECT d.department_name,\n       SUM(p.gross_income) AS total_gross,\n       ...\nFROM payrolls p\nJOIN employees e ON e.employee_id = p.employee_id\n',
        rubric: 'JOIN departments, dùng LEFT JOIN LATERAL (SELECT insurance_salary FROM contracts WHERE employee_id = e.employee_id ORDER BY start_date DESC LIMIT 1), tính SUM(p.gross_income + COALESCE(c.insurance_salary,0)*0.235), GROUP BY d.department_name.',
        referenceCode: 'SELECT d.department_name,\n       SUM(p.gross_income) AS total_gross,\n       SUM(p.gross_income + COALESCE(c.insurance_salary, 0) * 0.235) AS total_tcow\nFROM payrolls p\nJOIN employees e ON e.employee_id = p.employee_id\nJOIN departments d ON d.department_id = e.department_id\nLEFT JOIN LATERAL (\n  SELECT insurance_salary FROM contracts\n  WHERE employee_id = e.employee_id ORDER BY start_date DESC LIMIT 1\n) c ON TRUE\nWHERE p.salary_period = :period\nGROUP BY d.department_name;'
      }
    },
    {
      id: 'ex_t_h2', course: 'thong_hrm', level: 'hard', topic: 'Ma trận thống kê 4 Quý (Q1–Q4)',
      q: 'Theo yêu cầu của cô cần tối thiểu 3 loại thống kê theo Quý/Tháng/Năm. Trong reports.py, nhóm hiện thực 3 ma trận 4 Quý (Q1–Q4) như thế nào ở mức SQL?',
      rubric: 'Dùng conditional aggregation: SUM(CASE WHEN EXTRACT(QUARTER FROM ...) = 1 THEN ... ELSE 0 END) AS q1 ... đến q4 cho 3 ma trận: (1) Ma trận chi phí lương/TCOW theo Quý, (2) Ma trận doanh số & hoa hồng theo Quý, (3) Ma trận chuyên cần / nghỉ phép theo Quý, kèm xuất Excel định dạng số tiếng Việt.',
      keywords: ['quarter', 'case when', 'q1', 'q4', 'extract', 'sum', 'lương', 'doanh số', 'chuyên cần'],
      codeTask: {
        title: 'Viết SQL Pivot Ma trận Doanh Số 4 Quý (Q1–Q4) theo cửa hàng',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤10 dòng) thống kê tổng doanh số (total_revenue) theo 4 Quý (q1, q2, q3, q4) của từng cửa hàng trong năm :year.',
        starter: 'SELECT s.store_name,\n  SUM(CASE WHEN ... END) AS q1\nFROM employee_sales es\n',
        rubric: 'JOIN employees + stores, dùng EXTRACT(QUARTER FROM ...) hoặc phân tháng 1..3/4..6/7..9/10..12 trong CASE WHEN cho q1..q4, lọc năm, GROUP BY s.store_name.',
        referenceCode: 'SELECT s.store_name,\n  SUM(CASE WHEN es.sale_month BETWEEN 1 AND 3 THEN es.total_revenue ELSE 0 END) AS q1,\n  SUM(CASE WHEN es.sale_month BETWEEN 4 AND 6 THEN es.total_revenue ELSE 0 END) AS q2,\n  SUM(CASE WHEN es.sale_month BETWEEN 7 AND 9 THEN es.total_revenue ELSE 0 END) AS q3,\n  SUM(CASE WHEN es.sale_month BETWEEN 10 AND 12 THEN es.total_revenue ELSE 0 END) AS q4\nFROM employee_sales es\nJOIN employees e ON e.employee_id = es.employee_id\nJOIN stores s ON s.store_id = e.store_id\nWHERE es.sale_year = :year\nGROUP BY s.store_name;'
      }
    },
    {
      id: 'ex_t_m3', course: 'thong_hrm', level: 'mid', topic: 'Lazy-load theo Tab & Chart Stability (ReportsPage.tsx)',
      q: 'Vì sao phiên bản mới (fc218b4) bỏ prefetchReportsOverview cũ ở Sidebar và chuyển ReportsPage.tsx sang lazy-load theo Tab với scope? Ngoài ra giữ gì để mở Subform 0ms và không giật nhãn chart?',
      rubric: 'Bỏ prefetch ồ ạt ở Sidebar để không dồn request làm nghẽn pool 3 kết nối DB. ReportsPage dùng scope = useMemo(() => ({ values: {} }), [period, selectedStoreId, user?.user_id]) và load(key, ...) chỉ fetch đúng tab đang mở (demographics, payroll, attendance) hoặc isPrintModalOpen. Giữ payrollsCacheRef (cache RAM 0ms cho Subform) và isChartAnimated (khóa animation sau 900ms chống giật nhãn <tspan>).',
      keywords: ['scope', 'lazy', 'tab', 'pool', 'payrollsCacheRef', 'isChartAnimated', '900', 'prefetch'],
      codeTask: {
        title: 'Viết mẫu hàm load() có cache theo scope trong ReportsPage.tsx',
        lang: 'TypeScript',
        prompt: 'Viết hàm bất đồng bộ load(key, fetcher) (≤8 dòng): nếu key đã có trong scope.values thì return sớm; ngược lại await fetcher(), gán vào scope.values[key] và cập nhật state loaded.',
        starter: 'const load = async (key: string, fetcher: () => Promise<any>) => {\n  // Kiểm tra key in scope.values...\n}\n',
        rubric: 'Kiểm tra if (key in scope.values) return; const value = await fetcher(); scope.values[key] = value; setLoaded({ scope, values: { ...scope.values } }).',
        referenceCode: 'const load = async (key: string, fetcher: () => Promise<any>) => {\n  if (key in scope.values) return;\n  const value = await fetcher();\n  scope.values[key] = value;\n  setLoaded({ scope, values: { ...scope.values } });\n};'
      }
    },
    {
      id: 'ex_t_m4', course: 'thong_hrm', level: 'mid', topic: 'UX Modal Users, Tìm Tiếng Việt & Validate Ngày',
      q: 'Nêu các nâng cấp mới trong quản trị User & Tìm kiếm: confirmPassword + overlayMouseDownTargetRef (UserAccessPage.tsx), tìm không dấu tiếng Việt (EmployeeSearchSelect.tsx) và đồng bộ ngày lọc audit_logs?',
      rubric: 'UserAccessPage thêm confirmPassword + nút mắt ẩn/hiện, đóng bằng Escape và overlayMouseDownTargetRef (chỉ đóng khi cả mousedown & click đều trên nền overlay). EmployeeSearchSelect dùng normalize("NFD").replace(/\\p{M}/gu, "").replace(/đ/gi, "d") + compact. audit_logs.py đổi start_date/end_date sang Optional[date] khớp <DatePicker editable /> trong AdvancedSearchModal.tsx.',
      keywords: ['overlayMouseDownTargetRef', 'escape', 'confirmPassword', 'normalize', 'nfd', 'Optional[date]', 'DatePicker'],
      codeTask: {
        title: 'Viết hàm handleOverlayClick chống đóng nhầm modal',
        lang: 'TypeScript',
        prompt: 'Viết 2 hàm handleOverlayMouseDown và handleOverlayClick (≤8 dòng) dùng overlayMouseDownTargetRef để chỉ gọi setActiveModal(null) khi cả mousedown và click đều đúng trên e.currentTarget.',
        starter: 'const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {\n  ...\n};\n',
        rubric: 'handleOverlayMouseDown lưu overlayMouseDownTargetRef.current = e.target; handleOverlayClick kiểm tra e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget rồi setActiveModal(null) và reset ref = null.',
        referenceCode: 'const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {\n  overlayMouseDownTargetRef.current = e.target;\n};\nconst handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {\n  if (e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget) setActiveModal(null);\n  overlayMouseDownTargetRef.current = null;\n};'
      }
    },
    {
      id: 'ex_t_h3', course: 'thong_hrm', level: 'hard', topic: 'CTE Single-Query headcount-trend & /branch-dashboard-stats',
      q: 'Phân tích 2 cải tiến Backend trong reports.py (fc218b4): (1) Viết lại get_headcount_trend bằng 1 câu SQL CTE; (2) Tách endpoint GET /reports/branch-dashboard-stats cho STORE_MANAGER.',
      rubric: '(1) Thay vòng lặp N tháng × nhiều query bằng 1 CTE duy nhất: generate_series sinh dãy tháng + LEFT JOIN employees ON true + count(*) FILTER (WHERE ...) tính luôn hired, resigned, active_total trong 1 round-trip. (2) _dashboard_stats(..., branch_only=True) dùng cho /branch-dashboard-stats (require_strict_roles(["STORE_MANAGER"])) ép store_id = current_user["store_id"] và đếm stores đúng chi nhánh đó.',
      keywords: ['generate_series', 'filter', 'cte', 'n+1', 'branch-dashboard-stats', 'branch_only', 'store_manager'],
      codeTask: {
        title: 'Viết SQL CTE sinh dãy tháng & đếm tuyển mới bằng FILTER',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤9 dòng) dùng generate_series sinh 6 tháng gần nhất và count(*) FILTER đếm số nhân viên gia nhập (join_date) theo từng tháng.',
        starter: 'WITH months AS (\n  SELECT generate_series(...)::date AS month_start\n)\nSELECT ...\n',
        rubric: 'generate_series(date_trunc(\'month\', CURRENT_DATE) - interval \'5 months\', date_trunc(\'month\', CURRENT_DATE), interval \'1 month\'), LEFT JOIN employees e ON true, count(*) FILTER (WHERE e.join_date >= m.month_start AND e.join_date < m.month_start + interval \'1 month\'), GROUP BY m.month_start.',
        referenceCode: "WITH months AS (\n  SELECT generate_series(date_trunc('month', CURRENT_DATE) - interval '5 months', date_trunc('month', CURRENT_DATE), interval '1 month')::date AS m_start\n)\nSELECT to_char(m.m_start, 'YYYY-MM') AS period,\n       count(*) FILTER (WHERE e.join_date >= m.m_start AND e.join_date < m.m_start + interval '1 month') AS hired\nFROM months m LEFT JOIN employees e ON true\nGROUP BY m.m_start ORDER BY m.m_start;"
      }
    },
    {
      id: 'ex_t_h4', course: 'thong_hrm', level: 'hard', topic: 'Excel Protection & Hidden _TZ_META Sheet',
      q: 'Trong excel_exporter.py (commit 944d3c4), cơ chế xuất template Excel cho phép sửa lại và Import an toàn hoạt động như thế nào?',
      rubric: 'create_styled_excel bổ sung editable_keys, protect_readonly và sheet ẩn _TZ_META. Các cột trong editable_keys được tô header riêng (EDITABLE_HEADER_FILL) và mở khóa (Protection(locked=False)); khi protect_readonly=True sẽ khóa các cột còn lại và bật ws.protection.sheet = True; metadata kiểm tra toàn vẹn được lưu trong sheet "_TZ_META" với sheet_state = "veryHidden".',
      keywords: ['editable_keys', 'protect_readonly', '_tz_meta', 'veryhidden', 'protection', 'locked', 'excel_exporter'],
      codeTask: {
        title: 'Bật sheet protection & tạo sheet metadata _TZ_META veryHidden (OpenPyXL)',
        lang: 'Python',
        prompt: 'Viết đoạn code Python OpenPyXL (≤8 dòng): bật bảo vệ trang tính ws, khóa ô readonly (hoặc mở khóa cột được sửa) và tạo sheet "_TZ_META" ở trạng thái "veryHidden".',
        starter: 'if protect_readonly:\n    ws.protection.sheet = ...\n',
        rubric: 'Đặt ws.protection.sheet = True; dùng Protection(locked=key not in editable_keys); wb.create_sheet(title="_TZ_META"); meta_ws.sheet_state = "veryHidden".',
        referenceCode: 'if protect_readonly:\n    ws.protection.sheet = True\nmeta_ws = wb.create_sheet(title="_TZ_META")\nmeta_ws.sheet_state = "veryHidden"\n# Trên từng ô dữ liệu: cell.protection = Protection(locked=(col_key not in editable_keys))'
      }
    },
    {
      id: 'ex_t_b6', course: 'thong_hrm', level: 'basic', topic: 'Công nghệ Mã hóa, Phân quyền, Chart & Xuất Excel/CSV/PDF',
      q: 'Trong các phân hệ bạn phụ trách (Auth/RBAC & Reports), nhóm dùng những công nghệ/thư viện nào để: (1) mã hóa mật khẩu & phân quyền, (2) render biểu đồ thống kê, (3) xuất Excel/CSV và in báo cáo PDF A4?',
      rubric: '(1) Mã hóa mật khẩu bằng Bcrypt (bcrypt.gensalt + bcrypt.hashpw), xác thực JWT HS256 (PyJWT / python-jose Bearer Header), phân quyền RBAC trên PostgreSQL qua FastAPI Depends (require_roles, require_strict_roles, require_permissions, staff_scope). (2) Render biểu đồ bằng Recharts (BarChart, PieChart, AreaChart, ComposedChart SVG) kèm ResponsiveContainer và khóa isChartAnimated sau 900ms. (3) Xuất Excel bằng openpyxl ghi vào io.BytesIO và tải về qua api.getBlob() (Authorization Bearer), xuất CSV kèm UTF-8 BOM (\\uFEFF), in PDF A4 bằng ReportsPrintModal + CSS @media print + window.print().',
      keywords: ['bcrypt', 'jwt', 'hs256', 'depends', 'rbac', 'recharts', 'openpyxl', 'bytesio', 'utf-8 bom', '@media print', 'window.print'],
      codeTask: {
        title: 'Viết hàm tạo JWT HS256 và băm mật khẩu Bcrypt (security.py)',
        lang: 'Python',
        prompt: 'Viết 2 hàm ngắn (≤9 dòng): get_password_hash(password) dùng bcrypt.gensalt()/bcrypt.hashpw và create_access_token(subject, roles) dùng jwt.encode thuật toán HS256.',
        starter: 'def get_password_hash(password: str) -> str:\n    ...\n',
        rubric: 'bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8"); jwt.encode({"sub": str(subject), "roles": roles, "exp": ...}, settings.JWT_SECRET_KEY, algorithm="HS256").',
        referenceCode: 'def get_password_hash(password: str) -> str:\n    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")\n\ndef create_access_token(subject: str, roles: list[str], exp: int) -> str:\n    payload = {"sub": str(subject), "roles": roles, "exp": exp}\n    return jwt.encode(payload, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM)'
      }
    },
    {
      id: 'ex_t_h5', course: 'thong_hrm', level: 'hard', topic: 'Kiểm kê Supabase LIVE & Chống "DB Lủng" (vandap.html #2)',
      q: 'Trình bày quy mô Database LIVE trên Supabase (Bảng, Views, Triggers, FKs, Generated Columns) và chứng minh dự án không bị "lủng DB" theo tiêu chí chấm tuần 15 (vandap.html)?',
      rubric: '59 bảng nghiệp vụ đủ PK, 134 Foreign Keys, 32 UNIQUE constraints, 3 Generated Columns (employees.full_name, employee_sales.total_revenue, kpi_achievement_rate), 7 Views (v_user_active_permissions, v_attendance_photo_proof_monitor, v_payroll_period_working_days, v_overtime_verified_current...), 14 Triggers bảo vệ toàn vẹn và 2 Stored Procedures.',
      keywords: ['59', '134', '32', '7', '14', 'unique', 'generated', 'v_user_active_permissions', 'trigger'],
      codeTask: {
        title: 'Viết SQL thống kê số nhân viên & lương Gross TB theo cửa hàng (HAVING >= 3)',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤8 dòng) lấy tên cửa hàng, số nhân viên ACTIVE/PROBATION và trung bình gross_income kỳ :period, chỉ giữ cửa hàng có >= 3 nhân viên.',
        starter: 'SELECT s.store_name, COUNT(DISTINCT e.employee_id) AS staff_cnt\nFROM stores s\n',
        rubric: 'JOIN employees (ACTIVE/PROBATION), LEFT JOIN payrolls (:period), GROUP BY s.store_id, s.store_name, HAVING COUNT(DISTINCT e.employee_id) >= 3.',
        referenceCode: "SELECT s.store_name, COUNT(DISTINCT e.employee_id) AS staff_cnt,\n       ROUND(COALESCE(AVG(p.gross_income), 0), 0) AS avg_gross\nFROM stores s\nJOIN employees e ON e.store_id = s.store_id AND e.employment_status IN ('ACTIVE', 'PROBATION')\nLEFT JOIN payrolls p ON p.employee_id = e.employee_id AND p.salary_period = :period\nGROUP BY s.store_id, s.store_name\nHAVING COUNT(DISTINCT e.employee_id) >= 3 ORDER BY avg_gross DESC;"
      }
    },

    // ==================== HẢI (NHÂN SỰ • HỢP ĐỒNG • PHỤ LỤC • BACKUP • SELF-RAG) ====================
    {
      id: 'ex_h_b1', course: 'hai_hrm', level: 'basic', topic: 'Danh mục Tổ chức & department_positions',
      q: 'Bảng trung gian department_positions và cột positions.default_role_id được thiết kế để giải quyết nghiệp vụ gì?',
      rubric: 'department_positions ánh xạ hợp lệ Chức vụ nào thuộc Phòng ban nào (tránh gán sai chức vụ chéo phòng ban); positions.default_role_id giúp tự động đề xuất/gán vai trò RBAC mặc định tương ứng khi tạo nhân viên và tài khoản.',
      keywords: ['department_positions', 'default_role_id', 'phòng ban', 'chức vụ', 'role', 'rbac'],
      codeTask: {
        title: 'Truy vấn đếm số nhân viên đang làm việc theo từng phòng ban',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤8 dòng) liệt kê tên phòng ban và số nhân viên đang hoạt động (status = \'ACTIVE\'), kể cả phòng ban chưa có nhân viên nào (hiển thị 0).',
        starter: 'SELECT d.department_name, COUNT(e.employee_id) AS emp_count\nFROM departments d\n',
        rubric: 'Dùng LEFT JOIN employees e ON e.department_id = d.department_id AND e.status = \'ACTIVE\' (điều kiện ACTIVE đặt trong ON để giữ phòng ban 0 NV!), GROUP BY d.department_name.',
        referenceCode: "SELECT d.department_name, COUNT(e.employee_id) AS emp_count\nFROM departments d\nLEFT JOIN employees e\n  ON e.department_id = d.department_id AND e.status = 'ACTIVE'\nGROUP BY d.department_name\nORDER BY emp_count DESC;"
      }
    },
    {
      id: 'ex_h_b2', course: 'hai_hrm', level: 'basic', topic: 'Chuẩn hóa Họ Tên Tiếng Việt',
      q: 'Hệ thống chuẩn hóa cột last_name và first_name tiếng Việt trên bảng employees như thế nào mà không làm thay đổi cột full_name?',
      rubric: 'Dùng split_part(btrim(last_name), \' \', 1) để chỉ giữ đúng 1 từ Họ trong last_name, đẩy phần tên đệm sang đầu first_name; vì full_name là Generated Column ghép last_name || \' \' || first_name nên họ tên đầy đủ giữ nguyên vẹn 100%, giúp sắp xếp và tìm tên chính xác.',
      keywords: ['split_part', 'last_name', 'first_name', 'full_name', 'generated', 'tên đệm'],
      codeTask: {
        title: 'Viết SQL tách 1 từ Họ giữ nguyên tên đệm',
        lang: 'SQL',
        prompt: 'Viết biểu thức SQL (≤6 dòng) tách từ đầu tiên làm last_name và đẩy phần còn lại của last_name sang đầu first_name cho các dòng last_name có khoảng trắng.',
        starter: "UPDATE employees\nSET first_name = ...,\n    last_name = ...\nWHERE btrim(last_name) LIKE '% %';\n",
        rubric: "Dùng split_part(btrim(last_name), ' ', 1) cho last_name và substring/regexp_replace để lấy phần tên đệm nối với first_name.",
        referenceCode: "UPDATE employees\nSET first_name = btrim(substr(btrim(last_name), position(' ' IN btrim(last_name)) + 1)) || ' ' || btrim(first_name),\n    last_name = split_part(btrim(last_name), ' ', 1)\nWHERE btrim(last_name) LIKE '% %';"
      }
    },
    {
      id: 'ex_h_b3', course: 'hai_hrm', level: 'basic', topic: 'Công nghệ Xuất PDF Hợp Đồng, Lưu Ảnh & Trợ lý AI (Hải)',
      q: 'Trong các phân hệ của Hải, nhóm dùng công nghệ nào để: (1) xuất file PDF hợp đồng lao động, (2) sao lưu DB & kiểm soát trạng thái nhân viên, (3) vận hành AI Policy Copilot?',
      rubric: '(1) Xuất PDF hợp đồng lao động trực tiếp từ Backend bằng thư viện Python ReportLab (contract_pdf.py) nạp font Unicode tiếng Việt (Arial/DejaVu) trả StreamingResponse PDF. (2) Sao lưu DB bằng pg_dump (admin.py) và đồng bộ trạng thái bằng employee_status.py (múi giờ VN). (3) AI Policy Copilot dùng LangGraph (Self-RAG) + PostgreSQL pgvector (1024 chiều) + PolicyResponseCache (Redis + LRU) trong ai_chatbot*.py.',
      keywords: ['reportlab', 'pdf', 'unicode', 'pg_dump', 'langgraph', 'pgvector', '1024', 'redis', 'lru'],
      codeTask: {
        title: 'Viết trả về PDF dạng StreamingResponse trong FastAPI (contracts.py)',
        lang: 'Python',
        prompt: 'Viết đoạn FastAPI (≤7 dòng) trả pdf_bytes từ ReportLab với media_type="application/pdf" và header Content-Disposition dạng attachment theo contract_number.',
        starter: 'return StreamingResponse(\n    ...\n)\n',
        rubric: 'Dùng io.BytesIO(pdf_bytes), media_type="application/pdf", headers={"Content-Disposition": f\'attachment; filename="{contract_number}.pdf"\'}.',
        referenceCode: 'return StreamingResponse(\n    io.BytesIO(pdf_bytes),\n    media_type="application/pdf",\n    headers={"Content-Disposition": f\'attachment; filename="{contract_number}.pdf"\'}\n)'
      }
    },
    {
      id: 'ex_h_m1', course: 'hai_hrm', level: 'mid', topic: 'Phụ lục Hợp đồng bất biến & Trigger',
      q: 'Tại sao không cho UPDATE trực tiếp mức lương trên bảng contracts đã ký mà phải sinh Phụ lục contract_amendments (PL-YYYY-NNNN) kèm trigger trg_contracts_protect_terms?',
      rubric: 'Đảm bảo tính bất biến pháp lý & vết kiểm toán (audit trail): hợp đồng gốc giữ nguyên điều khoản đã ký; mọi thay đổi lương/chức vụ tạo phụ lục contract_amendments mã PL-YYYY-NNNN; trigger trg_contracts_protect_terms chặn sửa trực tiếp ở tầng DB; hàm fn_contract_effective_terms tính điều khoản hiệu lực theo ngày.',
      keywords: ['contract_amendments', 'trigger', 'trg_contracts_protect_terms', 'bất biến', 'phụ lục', 'fn_contract_effective_terms'],
      codeTask: {
        title: 'Viết SQL lấy mức lương cơ bản hiệu lực từ hợp đồng & phụ lục mới nhất',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤9 dòng) lấy basic_salary hiệu lực của 1 hợp đồng (ưu tiên phụ lục APPROVED có effective_date <= CURRENT_DATE mới nhất, nếu chưa có thì lấy từ contracts).',
        starter: 'SELECT c.contract_id,\n  COALESCE((SELECT ...), c.basic_salary) AS effective_salary\nFROM contracts c\n',
        rubric: 'Subquery hoặc LATERAL trên contract_amendments lọc contract_id, status = \'APPROVED\', effective_date <= CURRENT_DATE, ORDER BY effective_date DESC LIMIT 1, fallback COALESCE về c.basic_salary.',
        referenceCode: "SELECT c.contract_id,\n  COALESCE((\n    SELECT a.new_basic_salary FROM contract_amendments a\n    WHERE a.contract_id = c.contract_id AND a.status = 'APPROVED'\n      AND a.effective_date <= CURRENT_DATE\n    ORDER BY a.effective_date DESC LIMIT 1\n  ), c.basic_salary) AS effective_salary\nFROM contracts c WHERE c.contract_id = :cid;"
      }
    },
    {
      id: 'ex_h_m2', course: 'hai_hrm', level: 'mid', topic: 'Nghỉ việc & Chống Tự Duyệt (No Self-Approval)',
      q: 'Luồng duyệt đơn nghỉ việc (resignations.py) ngăn chặn tự duyệt (No Self-Approval) và xử lý tài khoản hệ thống ra sao khi đơn được duyệt?',
      rubric: 'Kiểm tra nghiêm ngặt người duyệt không được trùng nhân viên nộp đơn (ngay cả DIRECTOR cũng không tự duyệt đơn mình); khi duyệt thành công tự động cập nhật trạng thái nhân viên nghỉ việc và khóa tài khoản users.is_active = FALSE ngay lập tức.',
      keywords: ['self-approval', 'tự duyệt', 'director', 'is_active', 'false', 'khóa', 'resignations'],
      codeTask: {
        title: 'Kiểm tra No Self-Approval & khóa user khi duyệt nghỉ việc',
        lang: 'Python',
        prompt: 'Viết đoạn FastAPI (≤9 dòng) chặn người duyệt tự duyệt đơn của chính mình (HTTP 403), và khi duyệt thì khóa users.is_active = FALSE.',
        starter: 'if req.employee_id == current_user.employee_id:\n    # chặn tự duyệt...\n',
        rubric: 'Raise HTTPException 403 nếu trùng employee_id; cập nhật resignation_requests status = APPROVED và UPDATE users SET is_active = FALSE WHERE employee_id = :eid.',
        referenceCode: 'if req.employee_id == current_user.employee_id:\n    raise HTTPException(403, "Không được phép tự duyệt đơn nghỉ việc của chính mình")\nawait db.execute(text("UPDATE resignation_requests SET status = \'APPROVED\', approved_by = :u WHERE request_id = :id"), {"u": current_user.user_id, "id": req.request_id})\nawait db.execute(text("UPDATE users SET is_active = FALSE WHERE employee_id = :e"), {"e": req.employee_id})\nawait db.commit()'
      }
    },
    {
      id: 'ex_h_h1', course: 'hai_hrm', level: 'hard', topic: 'LangGraph Self-RAG & release_connection',
      q: 'Trong chatbot AI LangGraph Self-RAG của hệ thống, grader_node, rewrite_node (tối đa 2 lần) và release_connection(db) phối hợp ra sao để chống ảo giác và chống nghẽn DB?',
      rubric: 'grader_node chấm tài liệu truy xuất có liên quan câu hỏi không; nếu không đạt sẽ chuyển sang rewrite_node viết lại truy vấn (tối đa 2 vòng tránh lặp vô hạn); gọi release_connection(db) trước khi gọi LLM (Gemini/Cohere/Mistral) để không giữ chết 1 trong 3 kết nối pool; sanitize_trace_* ẩn thông tin nhạy cảm.',
      keywords: ['grader_node', 'rewrite_node', '2', 'release_connection', 'pool', 'langgraph', 'self-rag', 'sanitize'],
      codeTask: {
        title: 'Viết hàm điều kiện rẽ nhánh LangGraph Self-RAG (max 2 retries)',
        lang: 'Python',
        prompt: 'Viết hàm route_after_grade(state) (≤7 dòng): nếu tài liệu liên quan hoặc retry_count >= 2 thì đi tiếp "generate", ngược lại đi "rewrite".',
        starter: 'def route_after_grade(state: dict) -> str:\n    # quyết định generate hay rewrite...\n',
        rubric: 'Kiểm tra state.get("is_relevant") hoặc state.get("retry_count", 0) >= 2 -> return "generate", else return "rewrite".',
        referenceCode: 'def route_after_grade(state: dict) -> str:\n    if state.get("is_relevant") or state.get("retry_count", 0) >= 2:\n        return "generate"\n    return "rewrite"'
      }
    },
    {
      id: 'ex_h_m3', course: 'hai_hrm', level: 'mid', topic: 'Lịch sử công tác (/work-history) & CTE Phân trang (a0a7986)',
      q: 'Trong commit a0a7986 (employees.py), endpoint GET /employees/{id}/work-history bảo mật thông tin nhạy cảm thế nào và list_employee_page / get_lookups được tối ưu SQL ra sao?',
      rubric: 'get_employee_work_history đọc position_histories JOIN promotion_requests, dùng CASE WHEN :show_decision (theo SENSITIVE_SEARCH_ROLES) để ẩn decision_number, reason và promotion_request_id. list_employee_page gộp COUNT(*) và lấy trang thành 1 CTE duy nhất (WITH matching AS MATERIALIZED); get_lookups gộp 5 bảng danh mục bằng ARRAY(SELECT row_to_json(...)).',
      keywords: ['work-history', 'position_histories', 'sensitive_search_roles', 'materialized', 'row_to_json', 'cte'],
      codeTask: {
        title: 'Viết SQL ẩn cột quyết định theo quyền trong /work-history',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤8 dòng) đọc position_histories của nhân viên :eid: trả effective_date, old/new position_id và chỉ hiện decision_number, reason khi :show_decision = TRUE.',
        starter: 'SELECT h.history_id, h.effective_date,\n       CASE WHEN :show_decision THEN ... END AS decision_number\nFROM position_histories h\n',
        rubric: 'Dùng CASE WHEN :show_decision THEN h.decision_number END và CASE WHEN :show_decision THEN h.reason END, WHERE h.employee_id = :eid ORDER BY h.effective_date DESC.',
        referenceCode: 'SELECT h.history_id, h.effective_date, h.old_position_id, h.new_position_id,\n       CASE WHEN :show_decision THEN h.decision_number END AS decision_number,\n       CASE WHEN :show_decision THEN h.reason END AS reason\nFROM position_histories h\nWHERE h.employee_id = :eid\nORDER BY h.effective_date DESC, h.history_id DESC;'
      }
    },
    {
      id: 'ex_h_m4', course: 'hai_hrm', level: 'mid', topic: 'Chặn Chấm Dứt HĐ & Thôi Việc Trước Ngày Hiệu Lực (a0a7986)',
      q: 'Vì sao commit a0a7986 bổ sung chốt chặn HTTP 400 trong terminate_contract (contracts.py) và finalize_resignation (resignations.py) khi ngày hiệu lực lớn hơn hôm nay?',
      rubric: 'Chấm dứt hợp đồng hoặc hoàn tất thôi việc sẽ lập tức chuyển employees sang RESIGNED và khóa users.is_active = FALSE. Nếu bấm sớm trước ngày nghỉ đã duyệt (approved_last_working_date > today hoặc term_date > today), nhân viên sẽ mất quyền chấm công trong những ngày bàn giao cuối cùng. Cả 2 endpoint đối chiếu local_now().date() và raise HTTP 400.',
      keywords: ['local_now', 'today', '400', 'term_date', 'approved_last_working_date', 'resigned', 'is_active'],
      codeTask: {
        title: 'Chặn hoàn tất thôi việc sớm trước ngày hiệu lực',
        lang: 'Python',
        prompt: 'Viết đoạn kiểm tra (≤6 dòng) trong finalize_resignation: lấy today = local_now().date(), lấy last_date từ approved_last_working_date (mặc định today), nếu last_date > today thì raise HTTPException 400.',
        starter: 'today = local_now().date()\n# kiểm tra last_date...\n',
        rubric: 'last_date = resignation.get("approved_last_working_date") or today; if last_date > today: raise HTTPException(status_code=400, detail=...).',
        referenceCode: 'today = local_now().date()\nlast_date = resignation.get("approved_last_working_date") or today\nif last_date > today:\n    raise HTTPException(status_code=400, detail="Chỉ có thể hoàn tất thôi việc khi đã đến ngày nghỉ đã duyệt")'
      }
    },
    {
      id: 'ex_h_h2', course: 'hai_hrm', level: 'hard', topic: 'AI Multi-Provider Factory & RAGAS Eval (6f1e241)',
      q: 'Module core/ai_chatbot_models.py (commit 6f1e241) tổ chức get_llm() và get_embeddings() đa nhà cung cấp (Gemini, Cohere, Mistral) và json_mode như thế nào?',
      rubric: 'Đọc chuỗi provider/model từ settings.LLM_MODEL và settings.EMBEDDING_MODEL (đã validate bởi normalize_ai_model trong config.py); rẽ nhánh tạo ChatGoogleGenerativeAI / ChatCohere / ChatMistralAI với temperature từ settings.LLM_TEMPERATURE và tùy chọn json_mode cho grader_node & evaluate_ragas.py; giữ chuẩn POLICY_VECTOR_DIMENSIONS = 1024.',
      keywords: ['gemini', 'cohere', 'mistral', '1024', 'json_mode', 'get_llm', 'get_embeddings', 'ragas'],
      codeTask: {
        title: 'Viết hàm parse provider/model & chuẩn hóa tên embedding model',
        lang: 'Python',
        prompt: 'Viết hàm split_provider_model(raw: str) (≤6 dòng) tách "gemini/gemini-2.5-flash" thành (provider, model) và trả lỗi ValueError nếu thiếu dấu "/".',
        starter: 'def split_provider_model(raw: str) -> tuple[str, str]:\n    ...\n',
        rubric: 'Kiểm tra "/" in raw, gọi provider, model = raw.split("/", 1) và validate cả 2 không rỗng.',
        referenceCode: 'def split_provider_model(raw: str) -> tuple[str, str]:\n    if "/" not in raw:\n        raise ValueError("Model phải có định dạng provider/model")\n    provider, model = raw.split("/", 1)\n    return provider.strip().lower(), model.strip()'
      }
    },
    {
      id: 'ex_h_h3', course: 'hai_hrm', level: 'hard', topic: 'Đồng Bộ Trạng Thái Nhân Viên (employee_status.py) & AI Cache',
      q: 'Giải thích 2 cơ chế sâu ở tầng core: (1) Trong employee_status.py, vì sao chỉ THAI_SAN mới đổi sang ON_LEAVE và phải truyền today theo giờ VN? (2) PolicyResponseCache (ai_chatbot_cache.py) tạo khóa SHA-256 như thế nào?',
      rubric: '(1) Phép ngắn ngày đổi ON_LEAVE sẽ chặn phân ca, loại khỏi import lương và làm mất người duyệt; CURRENT_DATE trên Supabase là UTC nên phải truyền today giờ VN; job tự động đặt revive_left=False không mở lại người RESIGNED. (2) PolicyResponseCache dùng 2 tầng Redis + In-Memory LRU (1000 mục, TTL 3600s), băm SHA-256 từ LLM_MODEL:EMBEDDING_MODEL:user_role:query chống trả nhầm quyền.',
      keywords: ['thai_san', 'on_leave', 'utc', 'revive_left', 'redis', 'lru', 'sha256', 'user_role'],
      codeTask: {
        title: 'Viết hàm tạo cache key SHA-256 phân biệt model & user_role',
        lang: 'Python',
        prompt: 'Viết hàm make_cache_key(model: str, role: str, query: str) (≤6 dòng) chuẩn hóa chữ thường/khoảng trắng, ghép model:role:query và trả 16 ký tự đầu SHA-256.',
        starter: 'import hashlib\ndef make_cache_key(model: str, role: str, query: str) -> str:\n    ...\n',
        rubric: 'Chuẩn hóa query bằng " ".join(query.lower().strip().split()).rstrip("?!.,;:"), ghép f"{model}:{role.upper()}:{q}", hash hashlib.sha256(...).hexdigest()[:16].',
        referenceCode: 'import hashlib\ndef make_cache_key(model: str, role: str, query: str) -> str:\n    q = " ".join(query.lower().strip().split()).rstrip("?!.,;:")\n    raw = f"{model}:{role.upper()}:{q}"\n    return "ai_policy_cache:" + hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]'
      }
    },

    // ==================== BẢO (LƯƠNG • ADVISORY LOCK • EXCEL • NGHỈ PHÉP) ====================
    {
      id: 'ex_b_b1', course: 'bao_hrm', level: 'basic', topic: 'Tính lương tháng & sp_generate_monthly_payroll',
      q: 'Trình bày luồng tính lương hàng tháng bằng Stored Procedure sp_generate_monthly_payroll và bảng payrolls / payroll_details?',
      rubric: 'payrolls có ràng buộc UNIQUE(employee_id, salary_period) chống tạo trùng phiếu lương; sp_generate_monthly_payroll (3 tham số, fault-tolerant) tổng hợp lương cơ bản, giờ công từ fn_attendance_payable_hours, ngày lễ holiday_paid_days, phụ cấp, hoa hồng và lưu 12 cấu phần chi tiết vào payroll_details.',
      keywords: ['sp_generate_monthly_payroll', 'unique', 'payroll_details', '12', 'fn_attendance_payable_hours', 'holiday'],
      codeTask: {
        title: 'Truy vấn Top 5 nhân viên có lương thực nhận (net_salary) cao nhất tháng',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤8 dòng) lấy Top 5 nhân viên có net_salary cao nhất trong kỳ lương :period kèm tên phòng ban (chỉ lấy phiếu lương CONFIRMED hoặc PAID).',
        starter: 'SELECT e.full_name, d.department_name, p.net_salary\nFROM payrolls p\n',
        rubric: 'JOIN employees + departments, WHERE p.salary_period = :period AND p.status IN (\'CONFIRMED\', \'PAID\'), ORDER BY p.net_salary DESC LIMIT 5.',
        referenceCode: "SELECT e.full_name, d.department_name, p.net_salary\nFROM payrolls p\nJOIN employees e ON e.employee_id = p.employee_id\nJOIN departments d ON d.department_id = e.department_id\nWHERE p.salary_period = :period AND p.status IN ('CONFIRMED', 'PAID')\nORDER BY p.net_salary DESC\nLIMIT 5;"
      }
    },
    {
      id: 'ex_b_m1', course: 'bao_hrm', level: 'mid', topic: 'pg_advisory_xact_lock & Chống Race Condition',
      q: 'Khi 2 kế toán bấm "Chạy tính lương tháng 11" cùng lúc, cơ chế pg_advisory_xact_lock bảo vệ dữ liệu như thế nào?',
      rubric: 'pg_advisory_xact_lock(hashtext(period)) khóa mức transaction theo đúng kỳ lương đang tính; request thứ 2 phải đợi transaction 1 commit/rollback xong mới chạy, chống trùng lặp/deadlock mà tự động nhả khóa ngay khi kết thúc transaction.',
      keywords: ['pg_advisory_xact_lock', 'race', 'transaction', 'lock', 'commit', 'rollback', 'trùng'],
      codeTask: {
        title: 'Dùng pg_advisory_xact_lock trước khi gọi SP tính lương',
        lang: 'Python',
        prompt: 'Viết đoạn Python FastAPI (≤7 dòng) lấy khóa pg_advisory_xact_lock theo chuỗi kỳ lương trước khi gọi sp_generate_monthly_payroll và commit.',
        starter: 'async def run_payroll_locked(db, period: str, actor_id: int):\n    # khóa advisory rồi gọi SP...\n',
        rubric: 'Gọi SELECT pg_advisory_xact_lock(hashtext(:k)), sau đó CALL sp_generate_monthly_payroll(...), rồi await db.commit().',
        referenceCode: 'async def run_payroll_locked(db, period: str, actor_id: int):\n    await db.execute(text("SELECT pg_advisory_xact_lock(hashtext(:k))"), {"k": f"payroll:{period}"})\n    await db.execute(text("CALL sp_generate_monthly_payroll(:p, :a, NULL)"), {"p": period, "a": actor_id})\n    await db.commit()'
      }
    },
    {
      id: 'ex_b_m2', course: 'bao_hrm', level: 'mid', topic: 'Excel Round-Trip & /import/preview Rollback',
      q: 'Cơ chế Import Excel có sheet ẩn _TZ_META và endpoint /import/preview luôn gọi await db.rollback() trong khối finally để làm gì?',
      rubric: 'Sheet ẩn _TZ_META lưu chữ ký phiên bản/cấu trúc file xuất để chống nạp nhầm file lạ; /import/preview chạy thử toàn bộ validate & logic DB trên transaction thật để báo lỗi chính xác từng dòng, sau đó BẮT BUỘC gọi await db.rollback() trong finally: đảm bảo xem trước KHÔNG làm thay đổi dữ liệu thật.',
      keywords: ['_tz_meta', 'preview', 'rollback', 'finally', 'dry-run', 'excel'],
      codeTask: {
        title: 'Viết cấu trúc Dry-Run Preview luôn Rollback trong finally',
        lang: 'Python',
        prompt: 'Viết khung try / finally (≤8 dòng) cho endpoint preview import: chạy kiểm tra ghi thử vào DB và luôn đảm bảo rollback trong khối finally.',
        starter: 'async def preview_import(db, rows):\n    results = []\n    try:\n        # ...\n',
        rubric: 'Trong try thực hiện validate/ghi thử, trả kết quả preview; trong finally luôn gọi await db.rollback().',
        referenceCode: 'async def preview_import(db, rows):\n    results = []\n    try:\n        for r in rows:\n            results.append(await validate_and_stage(db, r))\n        return {"preview": results}\n    finally:\n        await db.rollback()'
      }
    },
    {
      id: 'ex_b_h1', course: 'bao_hrm', level: 'hard', topic: 'Tiered PROJECT_ALLOWANCE & Thu nhập năm',
      q: 'Giải thích quy tắc phụ cấp dự án bậc thang (PROJECT_ALLOWANCE 0%/50%/100%) và vì sao báo cáo annual_salary chỉ cộng phiếu lương CONFIRMED/PAID?',
      rubric: 'Phụ cấp dự án chia theo tỷ lệ ngày công thực tế (0% / 50% / 100%) tránh trả đủ phụ cấp khi nghỉ gần hết tháng; báo cáo annual_salary chỉ tổng hợp trạng thái CONFIRMED và PAID (bỏ qua DRAFT/CANCELLED) để tránh số liệu ảo khi kế toán mới chạy thử nháp.',
      keywords: ['0%', '50%', '100%', 'project_allowance', 'confirmed', 'paid', 'draft', 'annual_salary'],
      codeTask: {
        title: 'Viết hàm tính bậc phụ cấp dự án 0% / 50% / 100%',
        lang: 'Python',
        prompt: 'Viết hàm calc_project_allowance(base_amt: float, work_ratio: float) (≤6 dòng): nếu work_ratio < 0.5 -> 0, từ 0.5 đến < 0.8 -> 50%, >= 0.8 -> 100%.',
        starter: 'def calc_project_allowance(base_amt: float, work_ratio: float) -> float:\n    # tính theo 3 bậc...\n',
        rubric: 'Đủ 3 nhánh điều kiện rõ ràng cho 0%, 50%, 100%.',
        referenceCode: 'def calc_project_allowance(base_amt: float, work_ratio: float) -> float:\n    if work_ratio < 0.5:\n        return 0.0\n    if work_ratio < 0.8:\n        return round(base_amt * 0.5, 2)\n    return round(base_amt, 2)'
      }
    },
    {
      id: 'ex_b_b2', course: 'bao_hrm', level: 'basic', topic: 'PayslipHoverItem & ManualAdjustmentRow (9feaa5d)',
      q: 'Trên cổng phiếu lương ESS và PayrollPage (commit 9feaa5d), PayslipHoverItem.tsx và ManualAdjustmentRow hỗ trợ nhân viên & HR minh bạch hóa các khoản lương thế nào?',
      rubric: 'PayslipHoverItem cho phép hover hoặc click ghim mở (isPinned) hộp giải trình chi tiết từng khoản (đi muộn > 15p LATE_GRACE_MINUTES, công thức tính lương, thưởng, bảo hiểm), tự đóng khi click ra ngoài (mousedown) hoặc nhấn Escape. ManualAdjustmentRow hiển thị rõ các khoản điều chỉnh thủ công có lý do trong SubForm và đồng bộ với PayslipPrint.css in A4.',
      keywords: ['paysliphoveritem', 'ispinned', 'escape', 'manualadjustmentrow', '15', 'subform', 'a4'],
      codeTask: {
        title: 'Viết useEffect đóng tooltip đã ghim khi nhấn Escape (React TS)',
        lang: 'TypeScript',
        prompt: 'Viết useEffect (≤8 dòng) khi isPinned === true: lắng nghe keydown phím Escape để gọi setIsPinned(false) và dọn dẹp listener ở cleanup.',
        starter: 'useEffect(() => {\n  if (!isPinned) return;\n  ...\n}, [isPinned]);\n',
        rubric: 'Đăng ký document.addEventListener("keydown", handler) kiểm tra e.key === "Escape" -> setIsPinned(false), return () => document.removeEventListener("keydown", handler).',
        referenceCode: 'useEffect(() => {\n  if (!isPinned) return;\n  const onKeyDown = (e: KeyboardEvent) => {\n    if (e.key === "Escape") setIsPinned(false);\n  };\n  document.addEventListener("keydown", onKeyDown);\n  return () => document.removeEventListener("keydown", onKeyDown);\n}, [isPinned]);'
      }
    },
    {
      id: 'ex_b_m3', course: 'bao_hrm', level: 'mid', topic: 'Tổng hợp Thu nhập Năm CONFIRMED/PAID (9feaa5d)',
      q: 'Vì sao commit 9feaa5d bỏ đọc view v_annual_salary_summary trong get_annual_salary() (payrolls.py) và thống nhất quy tắc tổng hợp năm cho cả HR_MANAGER, DIRECTOR lẫn nhân viên?',
      rubric: 'View cũ v_annual_salary_summary cộng gộp cả các phiếu lương nháp DRAFT khiến tổng thu nhập năm HR/Director xem bị lệch so với số liệu thực tế nhân viên thấy trên ESS. Commit 9feaa5d bỏ view này, luôn cộng trực tiếp từ monthly_list đã lọc payment_status IN (\'CONFIRMED\', \'PAID\') cho mọi vai trò và kèm net_salary_in_words.',
      keywords: ['v_annual_salary_summary', 'draft', 'confirmed', 'paid', 'monthly_list', 'net_salary_in_words', '9feaa5d'],
      codeTask: {
        title: 'Viết SQL tổng hợp thu nhập năm chỉ từ phiếu CONFIRMED/PAID',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤7 dòng) tính số tháng đã chốt (paid_months), tổng Gross và tổng Net trong năm :year của nhân viên :eid chỉ lấy trạng thái CONFIRMED hoặc PAID.',
        starter: 'SELECT COUNT(*) AS paid_months, COALESCE(SUM(gross_income), 0) AS total_gross\nFROM payrolls\n',
        rubric: 'Lọc employee_id = :eid, salary_period LIKE :year || \'-%\', payment_status IN (\'CONFIRMED\', \'PAID\'), tính COUNT, SUM(gross_income), SUM(net_salary).',
        referenceCode: "SELECT COUNT(*) AS paid_months,\n       COALESCE(SUM(gross_income), 0) AS total_gross,\n       COALESCE(SUM(net_salary), 0) AS total_net\nFROM payrolls\nWHERE employee_id = :eid\n  AND salary_period LIKE :year || '-%'\n  AND payment_status IN ('CONFIRMED', 'PAID');"
      }
    },
    {
      id: 'ex_b_b3', course: 'bao_hrm', level: 'basic', topic: 'Công nghệ In A4, Excel Round-Trip & Nén Ảnh Minh Chứng (Bảo)',
      q: 'Trong phân hệ Lương & Nghỉ phép của Bảo, nhóm dùng công nghệ nào để: (1) in Phiếu lương & Đơn nghỉ phép A4, (2) xuất/nhập bảng lương Excel round-trip, (3) xử lý ảnh minh chứng nghỉ ốm?',
      rubric: '(1) In A4 trực tiếp từ trình duyệt bằng CSS @media print (PayslipPrint.css, LeavePrint.css) + window.print() kèm hàm đọc tiền bằng chữ tiếng Việt. (2) Xuất/nhập Excel bằng Python openpyxl kết hợp khóa ô chỉ đọc và sheet ẩn _TZ_META (veryHidden) chống sửa cột hệ thống & nạp nhầm file cũ. (3) Nén ảnh minh chứng nghỉ ốm ≤ 1MB bằng Pillow rồi tải lên Cloudinary REST API (ký SHA-1, có fallback lưu cục bộ backend/uploads/).',
      keywords: ['@media print', 'payslipprint', 'leaveprint', 'window.print', 'openpyxl', '_tz_meta', 'pillow', 'cloudinary', 'sha-1'],
      codeTask: {
        title: 'Viết quy tắc CSS @media print ẩn thanh điều hướng khi in Phiếu lương A4',
        lang: 'CSS',
        prompt: 'Viết đoạn CSS @media print (≤8 dòng) đặt khổ giấy @page A4 portrait, ẩn .no-print và đảm bảo màu nền/viền giữ nguyên bằng print-color-adjust: exact.',
        starter: '@media print {\n  @page { ... }\n}\n',
        rubric: 'Có @page { size: A4 portrait; margin: ... }, .no-print { display: none !important; }, print-color-adjust: exact.',
        referenceCode: '@media print {\n  @page { size: A4 portrait; margin: 10mm; }\n  .no-print { display: none !important; }\n  .payslip-sheet { print-color-adjust: exact; -webkit-print-color-adjust: exact; }\n}'
      }
    },
    {
      id: 'ex_b_h2', course: 'bao_hrm', level: 'hard', topic: 'Giờ Ca Cố Định (Giao Thoa) & Ngày Lễ Có Lương',
      q: 'Trình bày cơ chế tính giờ công theo giao thoa ca cố định (fn_attendance_payable_hours) và chuẩn hóa ngày lễ có lương (holiday_paid_days)?',
      rubric: 'Giờ công chính chỉ tính phần giao thoa [check_in, check_out] ∩ [shift_start, shift_end] (ở lại ngoài ca không bù đi trễ) và chỉ trừ break_minutes khi phiên phủ qua midpoint. Ngày lễ có lương: mẫu số auto_standard_days chỉ trừ Chủ Nhật (không trừ lễ); ngày lễ hưởng lương cộng vào payrolls.holiday_paid_days qua fn_employee_holiday_paid_days (loại trừ THAI_SAN và ngày đã chấm công thường chống đếm trùng).',
      keywords: ['giao thoa', 'midpoint', 'break', 'holiday_paid_days', 'chủ nhật', 'thai_san', 'fn_attendance_payable_hours'],
      codeTask: {
        title: 'Viết hàm tính giờ giao thoa trong ca & trừ nghỉ giữa ca theo midpoint',
        lang: 'Python',
        prompt: 'Viết hàm payable_shift_hours(ci, co, s_start, s_end, break_h) (≤8 dòng) với các mốc tính bằng giờ (float): tính giao thoa [ci, co] ∩ [s_start, s_end], chỉ trừ break_h nếu ci <= midpoint <= co.',
        starter: 'def payable_shift_hours(ci: float, co: float, s_start: float, s_end: float, break_h: float) -> float:\n    ...\n',
        rubric: 'Tính overlap = max(0.0, min(co, s_end) - max(ci, s_start)), midpoint = (s_start + s_end) / 2, nếu ci <= midpoint <= co thì trừ break_h, trả round(max(0.0, ...), 2).',
        referenceCode: 'def payable_shift_hours(ci: float, co: float, s_start: float, s_end: float, break_h: float) -> float:\n    overlap = max(0.0, min(co, s_end) - max(ci, s_start))\n    midpoint = (s_start + s_end) / 2.0\n    deduct = break_h if (break_h > 0 and ci <= midpoint <= co) else 0.0\n    return round(max(0.0, overlap - deduct), 2)'
      }
    },
    {
      id: 'ex_b_h3', course: 'bao_hrm', level: 'hard', topic: 'DB Triggers Khóa Kỳ Lương & View v_payroll_period_working_days',
      q: 'Ngoài kiểm tra ở FastAPI, tầng PostgreSQL trên Supabase LIVE có những Trigger và View nào bảo vệ ngày công chuẩn và ngày lễ của kỳ lương đã chốt?',
      rubric: 'View v_payroll_period_working_days dùng generate_series(2020..2040) tính công chuẩn động (chỉ trừ Chủ Nhật) và ưu tiên locked_standard_days > manual_standard_days > auto_standard_days. 2 Trigger trg_public_holidays_protect_closed_period & trg_overrides_protect_closed_period chặn trực tiếp mọi INSERT/UPDATE/DELETE ngày lễ hoặc ghi đè công chuẩn trên kỳ đã CONFIRMED/PAID ngay tầng DB.',
      keywords: ['v_payroll_period_working_days', 'generate_series', 'trg_public_holidays_protect_closed_period', 'trg_overrides_protect_closed_period', 'locked_standard_days'],
      codeTask: {
        title: 'Viết hàm BUS Python tính bậc phụ cấp dự án 0/50/100% (Gói 70/100)',
        lang: 'Python',
        prompt: 'Viết hàm calc_project_tier(monthly_allowance: float, active_days: int, month_days: int) (≤7 dòng): đủ tháng = 100%, active_days * 2 >= month_days = 50%, ngược lại = 0.',
        starter: 'def calc_project_tier(monthly_allowance: float, active_days: int, month_days: int) -> float:\n    ...\n',
        rubric: 'Kiểm tra month_days <= 0 hoặc active_days <= 0 trả 0.0; active_days >= month_days trả monthly_allowance; active_days * 2 >= month_days trả round(monthly_allowance * 0.5, 0); else 0.0.',
        referenceCode: 'def calc_project_tier(monthly_allowance: float, active_days: int, month_days: int) -> float:\n    if month_days <= 0 or active_days <= 0:\n        return 0.0\n    if active_days >= month_days:\n        return round(monthly_allowance, 0)\n    return round(monthly_allowance * 0.5, 0) if active_days * 2 >= month_days else 0.0'
      }
    },

    // ==================== KIÊN (CHẤM CÔNG • GEOFENCE • CIDR • OT INTERVAL ALGEBRA) ====================
    {
      id: 'ex_k_b1', course: 'kien_hrm', level: 'basic', topic: 'Chấm công GPS Haversine & CIDR Wi-Fi',
      q: 'Phân biệt cơ chế xác thực vị trí chấm công Mobile (Geofence Haversine) và Web (CIDR Network) trong dự án TechZone HRM?',
      rubric: 'Mobile: tính khoảng cách Haversine giữa tọa độ GPS nhân viên và cửa hàng trong mobile_store_geofences (bán kính mặc định 150m), kiểm tra timestamp GPS (-15s..120s) + ảnh JPEG kèm JWT photo_nonce. Web: đối chiếu socket IP thật của máy khách (không tin raw X-Forwarded-For giả mạo) với dải CIDR trong store_web_attendance_networks; snapshot lưu vào attendances.attendance_context JSONB.',
      keywords: ['haversine', '150', 'geofence', 'cidr', 'socket', 'x-forwarded-for', 'attendance_context', 'jsonb', 'nonce'],
      codeTask: {
        title: 'Kiểm tra IP chấm công Web thuộc danh sách CIDR cửa hàng',
        lang: 'Python',
        prompt: 'Viết hàm is_ip_in_cidrs(client_ip: str, cidrs: list[str]) -> bool (≤7 dòng) bằng thư viện chuẩn ipaddress của Python.',
        starter: 'import ipaddress\ndef is_ip_in_cidrs(client_ip: str, cidrs: list[str]) -> bool:\n    # kiểm tra...\n',
        rubric: 'Dùng ipaddress.ip_address(client_ip) và ipaddress.ip_network(c, strict=False), kiểm tra ip in net.',
        referenceCode: 'import ipaddress\ndef is_ip_in_cidrs(client_ip: str, cidrs: list[str]) -> bool:\n    ip = ipaddress.ip_address(client_ip)\n    return any(ip in ipaddress.ip_network(c, strict=False) for c in cidrs)'
      }
    },
    {
      id: 'ex_k_b3', course: 'kien_hrm', level: 'basic', topic: 'Công nghệ Bản đồ, GPS Geofence & Kiểm tra IP Wi-Fi (Kiên)',
      q: 'Trong phân hệ Cửa hàng & Chấm công của Kiên, nhóm dùng công nghệ/thư viện nào để: (1) tìm địa chỉ & gắn tọa độ cửa hàng, (2) xác thực chấm công Mobile GPS, (3) xác thực chấm công Web qua Wi-Fi chi nhánh?',
      rubric: '(1) Gọi proxy TrackAsia Map API (/stores/poi-search từ Backend bằng httpx/requests kèm giấu API key) để gợi ý địa chỉ & tọa độ Việt Nam cho cửa hàng. (2) Chấm công Mobile dùng công thức Haversine tính khoảng cách GPS so với tâm cửa hàng (mobile_store_geofences, bán kính mặc định 150m) + kiểm tra timestamp (-15s..120s) + ảnh JPEG kèm JWT photo_nonce. (3) Chấm công Web dùng thư viện chuẩn Python ipaddress (ip_address/ip_network) đối chiếu socket IP thật với dải CIDR cửa hàng.',
      keywords: ['trackasia', 'poi-search', 'haversine', '150', 'photo_nonce', 'ipaddress', 'cidr', 'socket'],
      codeTask: {
        title: 'Tính khoảng cách GPS bằng công thức Haversine (Python)',
        lang: 'Python',
        prompt: 'Viết công thức Haversine (≤8 dòng) trả khoảng cách (mét) giữa 2 điểm (lat1, lon1) và (lat2, lon2) với bán kính Trái Đất R = 6371000.',
        starter: 'import math\ndef haversine_m(lat1, lon1, lat2, lon2) -> float:\n    R = 6371000.0\n    ...\n',
        rubric: 'Chuyển sang radians bằng math.radians, tính dlat, dlon, a = sin(dlat/2)**2 + cos(p1)*cos(p2)*sin(dlon/2)**2, trả 2 * R * math.atan2(math.sqrt(a), math.sqrt(1 - a)).',
        referenceCode: 'import math\ndef haversine_m(lat1, lon1, lat2, lon2) -> float:\n    R = 6371000.0\n    p1, p2 = math.radians(lat1), math.radians(lat2)\n    dlat, dlon = math.radians(lat2 - lat1), math.radians(lon2 - lon1)\n    a = math.sin(dlat / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dlon / 2) ** 2\n    return 2 * R * math.atan2(math.sqrt(a), math.sqrt(1 - a))'
      }
    },
    {
      id: 'ex_k_m1', course: 'kien_hrm', level: 'mid', topic: 'Làm tròn đi trễ ceil() & 409 SCHEDULE_REFERENCED',
      q: 'Tại sao hệ thống trả mã lỗi 409 SCHEDULE_REFERENCED khi xóa ca làm việc và áp dụng làm tròn ceil() (15 phút 01 giây -> 16 phút) khi tính đi trễ?',
      rubric: '409 SCHEDULE_REFERENCED bảo vệ toàn vẹn dữ liệu lịch sử, không cho xóa ca làm việc đang được gắn trong bảng chấm công/phân ca; làm tròn ceil() đảm bảo quy định kỷ luật nhất quán (trễ 15p01s tính sang phút thứ 16), tránh gian lận giây lẻ.',
      keywords: ['409', 'schedule_referenced', 'toàn vẹn', 'ceil', '16', '15', 'đi trễ'],
      codeTask: {
        title: 'Viết hàm tính số phút đi trễ chuẩn ceil()',
        lang: 'Python',
        prompt: 'Viết hàm calc_late_minutes(check_in_sec: int, shift_start_sec: int) -> int (≤6 dòng): nếu đến đúng giờ/sớm trả 0, nếu trễ làm tròn lên bằng math.ceil.',
        starter: 'import math\ndef calc_late_minutes(check_in_sec: int, shift_start_sec: int) -> int:\n    # tính phút trễ...\n',
        rubric: 'Tính diff = check_in_sec - shift_start_sec; nếu <= 0 trả 0; ngược lại trả math.ceil(diff / 60).',
        referenceCode: 'import math\ndef calc_late_minutes(check_in_sec: int, shift_start_sec: int) -> int:\n    diff = check_in_sec - shift_start_sec\n    return 0 if diff <= 0 else math.ceil(diff / 60)'
      }
    },
    {
      id: 'ex_k_h1', course: 'kien_hrm', level: 'hard', topic: 'Đối soát OT (Interval Algebra) & Hệ số 1.5x/2.0x/3.0x',
      q: 'Trình bày thuật toán đại số khoảng thời gian (union_intervals, subtract_intervals) trong ot_reconciliation.py và chữ ký MD5 ot_reconciliation_source_signature dùng để làm gì?',
      rubric: 'union_intervals gộp các khoảng OT trùng/giao nhau tránh tính kép giờ tăng ca; subtract_intervals trừ bỏ phần trùng với giờ ca chính thức/giờ nghỉ; nhân hệ số theo luật lao động (ngày thường 1.5x, cuối tuần 2.0x, lễ 3.0x); MD5 ot_reconciliation_source_signature phát hiện dữ liệu nguồn chấm công/đơn OT thay đổi để tự động đối soát lại.',
      keywords: ['union_intervals', 'subtract_intervals', 'trùng', '1.5', '2.0', '3.0', 'md5', 'signature'],
      codeTask: {
        title: 'Viết hàm union_intervals gộp các khoảng thời gian OT chồng lấn',
        lang: 'Python',
        prompt: 'Viết hàm union_intervals(intervals: list[tuple[int, int]]) (≤9 dòng) sắp xếp và gộp các khoảng [start, end] giao nhau để không tính trùng giờ OT.',
        starter: 'def union_intervals(intervals):\n    if not intervals: return []\n    # sort và merge...\n',
        rubric: 'Sort theo start, duyệt từng cặp (s, e): nếu s <= merged[-1][1] thì mở rộng end = max(merged[-1][1], e), ngược lại append mới.',
        referenceCode: 'def union_intervals(intervals):\n    if not intervals:\n        return []\n    merged = []\n    for s, e in sorted(intervals):\n        if merged and s <= merged[-1][1]:\n            merged[-1] = (merged[-1][0], max(merged[-1][1], e))\n        else:\n            merged.append((s, e))\n    return merged'
      }
    },
    {
      id: 'ex_k_b2', course: 'kien_hrm', level: 'basic', topic: 'Lọc Roster Bảng Công Tháng Theo Ngày Vào/Nghỉ (5f3e1bd)',
      q: 'Vì sao commit 5f3e1bd bổ sung điều kiện lọc join_date và resignation_date trong GET /operations/monthly-attendance?',
      rubric: 'Đảm bảo danh sách nhân sự (roster) của mỗi kỳ công phản ánh đúng những người thực sự thuộc công ty trong khoảng [:start, :end]: lọc e.join_date <= :end AND (e.resignation_date >= :start OR (e.resignation_date IS NULL AND ...)), tránh hiện thừa nhân viên mới ở các tháng quá khứ và giữ đủ nhân viên đã nghỉ ở các tháng họ từng làm.',
      keywords: ['join_date', 'resignation_date', 'roster', 'monthly-attendance', 'start', 'end', '5f3e1bd'],
      codeTask: {
        title: 'Viết SQL lọc danh sách nhân sự thuộc kỳ công [:start, :end]',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤7 dòng) lấy employee_id, employee_code, full_name của các nhân viên có join_date <= :end và (resignation_date >= :start HOẶC resignation_date IS NULL và status IN (\'ACTIVE\', \'PROBATION\', \'ON_LEAVE\')).',
        starter: 'SELECT employee_id, employee_code, full_name\nFROM employees\nWHERE ...\n',
        rubric: 'Đúng điều kiện join_date <= :end AND (resignation_date >= :start OR (resignation_date IS NULL AND employment_status IN (\'ACTIVE\', \'PROBATION\', \'ON_LEAVE\'))).',
        referenceCode: "SELECT employee_id, employee_code, full_name\nFROM employees\nWHERE join_date <= :end\n  AND (resignation_date >= :start\n       OR (resignation_date IS NULL AND employment_status IN ('ACTIVE', 'PROBATION', 'ON_LEAVE')))\nORDER BY full_name;"
      }
    },
    {
      id: 'ex_k_m2', course: 'kien_hrm', level: 'mid', topic: 'Lịch Chấm Công Tháng & Phát Hiện Xung Đột (attendance_calendar.py)',
      q: 'Trong core/attendance_calendar.py (commit a0a7986), hàm calendar_day() phân loại trạng thái từng ngày như thế nào để vẽ MonthlyAttendanceCalendar.tsx?',
      rubric: 'Đối chiếu 3 nguồn: work_schedules, attendances và leave_requests (HR_APPROVED, riêng THAI_SAN trải đủ ngày lịch). Gom danh sách issues (thiếu giờ vào/ra, ca đã kết thúc chưa quẹt, vừa có phép vừa đi làm, vừa vắng vừa đi làm, needs_hr_review hoặc is_excluded) -> có issue trả ngay REVIEW; ngược lại phân LEAVE, ABSENT, PENDING, LATE_EARLY, LATE, EARLY, GRACE (≤15p), NORMAL.',
      keywords: ['calendar_day', 'review', 'issues', 'grace', 'leave', 'absent', 'pending', 'thai_san', 'attendance_calendar'],
      codeTask: {
        title: 'Viết hàm rút gọn phân loại trạng thái ngày công (calendar_day)',
        lang: 'Python',
        prompt: 'Viết hàm classify_day(issues, has_leave, is_absent, is_late, is_early, is_grace) (≤9 dòng) trả đúng ưu tiên: REVIEW > LEAVE > ABSENT > LATE_EARLY/LATE/EARLY > GRACE > NORMAL.',
        starter: 'def classify_day(issues, has_leave, is_absent, is_late, is_early, is_grace) -> str:\n    ...\n',
        rubric: 'Kiểm tra theo đúng thứ tự ưu tiên if issues -> REVIEW, elif has_leave -> LEAVE, elif is_absent -> ABSENT, elif is_late or is_early -> LATE_EARLY/LATE/EARLY, elif is_grace -> GRACE, else NORMAL.',
        referenceCode: 'def classify_day(issues, has_leave, is_absent, is_late, is_early, is_grace) -> str:\n    if issues: return "REVIEW"\n    if has_leave: return "LEAVE"\n    if is_absent: return "ABSENT"\n    if is_late and is_early: return "LATE_EARLY"\n    if is_late: return "LATE"\n    if is_early: return "EARLY"\n    return "GRACE" if is_grace else "NORMAL"'
      }
    },
    {
      id: 'ex_k_h2', course: 'kien_hrm', level: 'hard', topic: 'HR Chấm Công Ngược (MANUAL_SUPPLEMENT) & Kiểm Soát Toàn Vẹn',
      q: 'Khi HR dùng POST /operations/attendance-sessions/manual để chấm công bổ sung ngược, operations.py áp dụng 5 chốt kiểm soát an toàn nào?',
      rubric: 'Kiểm tra ngữ cảnh qua /employee-day-context và chặn: (1) ngày tương lai, (2) ngoài khoảng ngày làm việc join_date/resignation_date, (3) trùng đơn nghỉ phép đã duyệt, (4) trùng khung giờ phiên chấm công khác (_check_no_session_overlap), (5) kỳ lương đã CONFIRMED/PAID (_ensure_period_editable_and_flag_draft_payroll — nếu kỳ đang DRAFT sẽ bật NEEDS_RECALCULATION).',
      keywords: ['manual_supplement', 'tương lai', 'overlap', 'confirmed', 'paid', 'needs_recalculation', 'employee-day-context'],
      codeTask: {
        title: 'Viết hàm kiểm tra 2 khoảng chấm công có chồng lấn thời gian không',
        lang: 'Python',
        prompt: 'Viết hàm has_overlap(new_in, new_out, existing_sessions) (≤7 dòng) trả True nếu khoảng [new_in, new_out] giao với bất kỳ cặp (s_in, s_out) nào trong existing_sessions.',
        starter: 'def has_overlap(new_in, new_out, existing_sessions) -> bool:\n    ...\n',
        rubric: 'Hai khoảng [a, b] và [c, d] giao nhau khi a < d và b > c (hoặc <=/>= tùy quy ước).',
        referenceCode: 'def has_overlap(new_in, new_out, existing_sessions) -> bool:\n    for s_in, s_out in existing_sessions:\n        if new_in < s_out and new_out > s_in:\n            return True\n    return False'
      }
    },
    {
      id: 'ex_k_h3', course: 'kien_hrm', level: 'hard', topic: 'Phân Ca Cố Định 90 Ngày (fixed_schedules.py) & Trần OT 40h (ot_cap.py)',
      q: 'Giải thích cơ chế tự sinh lịch ca cố định (fixed_schedules.py) và cách committed_ot_hours() (ot_cap.py) cộng 3 nguồn để chặn cứng trần 40 giờ OT/tháng?',
      rubric: 'fixed_schedules.py giới hạn 1 rule mở/nhân viên (stopped_at IS NULL), mặc định weekdays="1,2,3,4,5,6", materialize() sinh lịch trong HORIZON_DAYS=90 ngày và rollback 409 nếu xung đột lịch sẵn có, ghi fixed_schedule_audits. ot_cap.py tính committed_ot_hours = ledger (approvals APPROVED) + planned (planned_overtime_hours) + pending (đơn OT APPROVED chưa đối soát), vượt 40h trả 409 OT_MONTHLY_CAP_EXCEEDED.',
      keywords: ['horizon_days', '90', 'materialize', '409', 'ledger', 'planned', 'pending', 'ot_monthly_cap_exceeded', '40'],
      codeTask: {
        title: 'Viết hàm kiểm tra vượt trần OT 40 giờ/tháng (ot_cap.py)',
        lang: 'Python',
        prompt: 'Viết hàm check_monthly_ot_cap(ledger: float, planned: float, pending: float, additional: float, cap: float = 40.0) (≤6 dòng): tính tổng 4 khoản, nếu vượt cap raise ValueError, ngược lại trả tổng làm tròn 2 chữ số.',
        starter: 'def check_monthly_ot_cap(ledger, planned, pending, additional, cap=40.0):\n    ...\n',
        rubric: 'total = round(ledger + planned + pending + additional, 2); if total > cap: raise ValueError(...); return total.',
        referenceCode: 'def check_monthly_ot_cap(ledger: float, planned: float, pending: float, additional: float, cap: float = 40.0) -> float:\n    total = round(ledger + planned + pending + additional, 2)\n    if total > cap:\n        raise ValueError(f"Vượt trần OT tháng ({total}h > {cap}h)")\n    return total'
      }
    }
  ],

  // --------------------------------------------------------------------------
  // DEDICATED CHALLENGE QUESTIONS (vandap.html: nâng 50->60/70, 70->85/90, 100+)
  // Every Challenge question is paired with its exact Hand-Coding task!
  // --------------------------------------------------------------------------
  challenges: [
    {
      id: 'ch_stat_1', topic: 'Thống kê Nhân sự theo Cửa hàng & Phòng ban',
      q: '[CHALLENGE THỐNG KÊ] Cô yêu cầu thống kê số lượng nhân viên đang làm việc và tổng quỹ lương Gross trung bình của từng cửa hàng, chỉ lấy những cửa hàng có từ 3 nhân viên trở lên. Hãy giải thích cách viết câu truy vấn SQL (JOIN, WHERE, GROUP BY, HAVING) và tại sao không đặt điều kiện >= 3 trong WHERE?',
      rubric: 'Dùng JOIN stores + employees (+ payrolls), WHERE e.status = \'ACTIVE\' lọc trước khi gom nhóm; GROUP BY s.store_id, s.store_name; dùng HAVING COUNT(DISTINCT e.employee_id) >= 3 (không đặt trong WHERE vì WHERE chạy trước GROUP BY nên không dùng được hàm tổng hợp COUNT!).',
      keywords: ['group by', 'having', 'count', 'where', 'trước', 'tổng hợp', 'store'],
      codeTask: {
        title: 'Viết SQL thống kê số NV & lương Gross TB theo cửa hàng (HAVING >= 3)',
        lang: 'SQL',
        prompt: 'Viết lại bằng tay câu SQL (≤9 dòng) cho đúng phần bạn vừa giải thích: đếm số nhân viên ACTIVE và tính AVG(p.gross_income) theo từng cửa hàng, chỉ giữ cửa hàng có >= 3 nhân viên.',
        starter: 'SELECT s.store_name, COUNT(DISTINCT e.employee_id) AS emp_cnt, AVG(p.gross_income) AS avg_gross\nFROM stores s\n',
        rubric: 'JOIN employees + payrolls, WHERE e.status = \'ACTIVE\', GROUP BY s.store_id, s.store_name, HAVING COUNT(DISTINCT e.employee_id) >= 3.',
        referenceCode: "SELECT s.store_name, COUNT(DISTINCT e.employee_id) AS emp_cnt, ROUND(AVG(p.gross_income), 0) AS avg_gross\nFROM stores s\nJOIN employees e ON e.store_id = s.store_id\nLEFT JOIN payrolls p ON p.employee_id = e.employee_id\nWHERE e.status = 'ACTIVE'\nGROUP BY s.store_id, s.store_name\nHAVING COUNT(DISTINCT e.employee_id) >= 3\nORDER BY emp_cnt DESC;"
      }
    },
    {
      id: 'ch_stat_2', topic: 'Thống kê Top 5 Doanh số Quý hiện hành',
      q: '[CHALLENGE THỐNG KÊ] Làm thế nào để thống kê Top 5 nhân viên có tổng doanh số (total_revenue) cao nhất trong 1 Quý của năm hiện hành mà không bị cộng nhầm nếu 1 nhân viên bán ở nhiều tháng trong Quý đó?',
      rubric: 'Lọc năm bằng sale_year và 3 tháng thuộc Quý (VD Quý 1: 1..3 hoặc EXTRACT(QUARTER)); gom nhóm GROUP BY e.employee_id, e.full_name và tính SUM(es.total_revenue); sắp xếp ORDER BY total_rev DESC và giới hạn LIMIT 5.',
      keywords: ['group by', 'sum', 'total_revenue', 'order by', 'desc', 'limit 5', 'quý'],
      codeTask: {
        title: 'Viết SQL Top 5 Doanh số trong Quý (≤8 dòng)',
        lang: 'SQL',
        prompt: 'Viết câu SQL thống kê Top 5 nhân viên có tổng doanh số cao nhất trong Quý 4 (tháng 10–12) của năm :year từ bảng employee_sales và employees.',
        starter: 'SELECT e.employee_id, e.full_name, SUM(es.total_revenue) AS q4_rev\nFROM employee_sales es\n',
        rubric: 'JOIN employees, WHERE es.sale_year = :year AND es.sale_month BETWEEN 10 AND 12, GROUP BY e.employee_id, e.full_name, ORDER BY q4_rev DESC LIMIT 5.',
        referenceCode: 'SELECT e.employee_id, e.full_name, SUM(es.total_revenue) AS q4_rev\nFROM employee_sales es\nJOIN employees e ON e.employee_id = es.employee_id\nWHERE es.sale_year = :year AND es.sale_month BETWEEN 10 AND 12\nGROUP BY e.employee_id, e.full_name\nORDER BY q4_rev DESC\nLIMIT 5;'
      }
    },
    {
      id: 'ch_stat_3', topic: 'Thống kê Đi trễ & Vi phạm Chấm công',
      q: '[CHALLENGE THỐNG KÊ] Nếu cô yêu cầu đếm tổng số buổi đi trễ và tổng số phút đi trễ của từng nhân viên trong tháng, những nhân viên không đi trễ lần nào vẫn phải hiện số 0 thì bạn xử lý SQL (hoặc BUS) ra sao?',
      rubric: 'Bắt đầu từ bảng employees làm gốc, LEFT JOIN attendances lọc theo tháng; dùng SUM(CASE WHEN a.late_minutes > 0 THEN 1 ELSE 0 END) để đếm buổi trễ và COALESCE(SUM(a.late_minutes), 0) để tính tổng phút trễ, tránh trả về NULL.',
      keywords: ['left join', 'case when', 'coalesce', 'sum', 'late_minutes', '0', 'null'],
      codeTask: {
        title: 'Viết SQL thống kê số buổi & tổng phút đi trễ (hiện 0 nếu không trễ)',
        lang: 'SQL',
        prompt: 'Viết câu SQL (≤9 dòng) liệt kê tất cả nhân viên ACTIVE kèm số buổi đi trễ và tổng phút đi trễ trong tháng :month/:year (không trễ hiển thị 0).',
        starter: 'SELECT e.full_name,\n  SUM(CASE WHEN ... END) AS late_days,\n  COALESCE(SUM(...), 0) AS total_late_mins\nFROM employees e\n',
        rubric: 'LEFT JOIN attendances đặt điều kiện tháng/năm trong ON (để giữ NV không có dòng công!), dùng SUM(CASE WHEN a.late_minutes > 0 THEN 1 ELSE 0 END) và COALESCE(SUM(a.late_minutes), 0), GROUP BY e.employee_id, e.full_name.',
        referenceCode: "SELECT e.full_name,\n  SUM(CASE WHEN a.late_minutes > 0 THEN 1 ELSE 0 END) AS late_days,\n  COALESCE(SUM(a.late_minutes), 0) AS total_late_mins\nFROM employees e\nLEFT JOIN attendances a\n  ON a.employee_id = e.employee_id\n  AND EXTRACT(YEAR FROM a.work_date) = :year\n  AND EXTRACT(MONTH FROM a.work_date) = :month\nWHERE e.status = 'ACTIVE'\nGROUP BY e.employee_id, e.full_name;"
      }
    },
    {
      id: 'ch_stat_4', topic: 'Chống SQL Injection & Tìm kiếm Nâng cao động',
      q: '[CHALLENGE BẢO MẬT] Khi xây chức năng Tìm kiếm nâng cao kết hợp động nhiều điều kiện AND/OR/NOT trên Backend FastAPI, làm sao xây câu SQL động mà tuyệt đối không dính lỗi SQL Injection?',
      rubric: 'Không bao giờ nối trực tiếp giá trị người dùng bằng f-string vào SQL; dùng danh sách clauses + dict params với bind parameters (:param_0, :param_1...), và whitelist tên cột được phép lọc (ALLOWED_COLUMNS) trước khi ghép vào mệnh đề WHERE.',
      keywords: ['bind', 'parameter', 'whitelist', 'f-string', 'sql injection', 'params', 'where'],
      codeTask: {
        title: 'Viết hàm ghép mệnh đề WHERE động an toàn chống SQLi',
        lang: 'Python',
        prompt: 'Viết hàm build_safe_where(filters: list[dict]) (≤10 dòng) chỉ cho phép các cột trong ALLOWED = {"status", "department_id", "store_id"} và dùng bind params (:p0, :p1...).',
        starter: 'ALLOWED = {"status", "department_id", "store_id"}\ndef build_safe_where(filters):\n    clauses, params = [], {}\n',
        rubric: 'Kiểm tra col in ALLOWED (bỏ qua hoặc raise lỗi nếu cột lạ), ghép f"{col} = :p{i}" và lưu giá trị vào params[f"p{i}"], trả (" AND ".join(clauses), params).',
        referenceCode: 'ALLOWED = {"status", "department_id", "store_id"}\ndef build_safe_where(filters):\n    clauses, params = [], {}\n    for i, f in enumerate(filters):\n        if f["col"] not in ALLOWED:\n            raise ValueError("Cột không hợp lệ")\n        clauses.append(f\'{f["col"]} = :p{i}\')\n        params[f"p{i}"] = f["val"]\n    return (" AND ".join(clauses) or "1=1"), params'
      }
    },
    {
      id: 'ch_stat_5', topic: 'Gói 70 / Challenge — Hàm Thống Kê Lớp BUS (List / ArrayList)',
      q: '[CHALLENGE GÓI 70 — LỚP BUS] Đúng theo gợi ý của cô trong vandap.html: không viết SQL mà viết ở tầng BUS (nhận vào danh sách nhân viên đã nạp sẵn từ DB), làm sao đếm số lượng nhân viên đang làm việc (ACTIVE, PROBATION) theo từng phòng ban?',
      rubric: 'Duyệt vòng lặp qua danh sách employees (List/ArrayList), lọc bản ghi có employment_status thuộc ("ACTIVE", "PROBATION"), lấy tên phòng ban (fallback "Chưa phân bổ" nếu null) rồi tăng biến đếm trong dictionary/Map (O(n) thời gian, 0 truy vấn DB bổ sung).',
      keywords: ['bus', 'list', 'dict', 'active', 'probation', 'phòng ban', 'đếm'],
      codeTask: {
        title: 'Viết hàm BUS đếm nhân sự theo phòng ban (≤7 dòng)',
        lang: 'Python',
        prompt: 'Viết hàm count_by_department(employees: list[dict]) -> dict[str, int] (≤7 dòng) chỉ đếm nhân viên có employment_status thuộc ("ACTIVE", "PROBATION").',
        starter: 'def count_by_department(employees: list[dict]) -> dict[str, int]:\n    counts = {}\n',
        rubric: 'Duyệt for emp in employees, check employment_status in ("ACTIVE", "PROBATION"), tăng counts[dept] = counts.get(dept, 0) + 1 và return counts.',
        referenceCode: 'def count_by_department(employees: list[dict]) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    for emp in employees:\n        if emp.get("employment_status") in ("ACTIVE", "PROBATION"):\n            dept = emp.get("department_name") or "Chưa phân bổ"\n            counts[dept] = counts.get(dept, 0) + 1\n    return counts'
      }
    },
    {
      id: 'ch_stat_6', topic: 'Gói 100 — Thống Kê Quỹ Lương 12 Cấu Phần Toàn Chuỗi',
      q: '[CHALLENGE GÓI 100 — PAYROLL DETAILS] Cô yêu cầu viết 1 truy vấn SQL ≤ 8 dòng thống kê tổng tiền của từng cấu phần lương (item_code, item_type) trên toàn công ty trong kỳ :period (chỉ tính các phiếu CONFIRMED/PAID). Giải thích tại sao phải JOIN payrolls thay vì chỉ đọc payroll_details?',
      rubric: 'Bảng payroll_details chỉ lưu payroll_id, item_code, item_type, amount (chuẩn 3NF không lặp lại salary_period hay payment_status). Do đó bắt buộc JOIN payrolls ON pd.payroll_id = p.payroll_id để lọc WHERE p.salary_period = :period AND p.payment_status IN (\'CONFIRMED\', \'PAID\'), rồi GROUP BY pd.item_code, pd.item_type.',
      keywords: ['3nf', 'join', 'payrolls', 'payroll_details', 'confirmed', 'paid', 'group by', 'sum'],
      codeTask: {
        title: 'Viết SQL tổng hợp từng cấu phần lương toàn chuỗi kỳ :period (≤8 dòng)',
        lang: 'SQL',
        prompt: 'Viết câu SQL thống kê item_code, item_type, số dòng (COUNT) và tổng tiền (SUM) từ payroll_details JOIN payrolls cho kỳ :period (chỉ CONFIRMED/PAID), sắp xếp giảm dần theo tổng tiền.',
        starter: 'SELECT pd.item_code, pd.item_type,\n       COUNT(pd.detail_id) AS line_count\nFROM payroll_details pd\n',
        rubric: 'JOIN payrolls p ON pd.payroll_id = p.payroll_id, WHERE p.salary_period = :period AND p.payment_status IN (\'CONFIRMED\', \'PAID\'), GROUP BY pd.item_code, pd.item_type, ORDER BY total_amount DESC.',
        referenceCode: "SELECT pd.item_code, pd.item_type, COUNT(pd.detail_id) AS line_count,\n       COALESCE(SUM(pd.amount), 0) AS total_amount\nFROM payroll_details pd\nJOIN payrolls p ON pd.payroll_id = p.payroll_id\nWHERE p.salary_period = :period AND p.payment_status IN ('CONFIRMED', 'PAID')\nGROUP BY pd.item_code, pd.item_type\nORDER BY total_amount DESC;"
      }
    }
  ]
};

// ============================================================================
// SMART 12-QUESTION DECK BUILDER (ADAPTED TO MEMBER COURSE + DEAL 50/70/100%)
// ============================================================================
window.buildExamDeck = function(courseSlug, dealPct) {
  const bank = window.EXAM_BANK.questions;
  const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

  const ownAll = bank.filter(q => q.course === courseSlug);
  const otherAll = bank.filter(q => q.course !== courseSlug);

  // Also mine verified open-ended oral questions from window.RPG_COURSES (or ZONES) as backup so deck ALWAYS has 12 rich unique questions!
  const minedOwn = [];
  const minedOther = [];
  const allCourses = window.RPG_COURSES || (typeof ZONES !== 'undefined' ? [{ slug: courseSlug, zones: ZONES }] : []);
  allCourses.forEach(c => {
    (c.zones || []).filter(z => !z.isIndoor).forEach(z => {
      const target = c.slug === courseSlug ? minedOwn : minedOther;
      (z.wild?.pool || []).concat(z.boss?.encounters || []).forEach((q, idx) => {
        if (!q || !q.q) return;
        const ansText = q.type === 'quiz' && q.opts ? q.opts[q.ans] : (q.code || q.exp || '');
        target.push({
          id: `mined_${c.slug}_z${z.id}_${idx}`,
          course: c.slug,
          level: z.id <= 2 ? 'basic' : (z.id <= 4 ? 'mid' : 'hard'),
          topic: `${z.code} • ${z.name}`,
          q: q.q,
          rubric: `Đáp án cốt lõi: ${ansText}. Giải thích: ${q.exp || ''}`,
          keywords: (ansText + ' ' + (q.exp || '')).toLowerCase().match(/[a-z0-9_àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]{4,}/g)?.slice(0, 12) || [],
          codeTask: q.code ? {
            title: `Viết tay đoạn mã liên quan: ${z.name}`,
            lang: q.lang || 'SQL/Python',
            prompt: `Viết lại bằng tay đoạn code / truy vấn cốt lõi cho câu vừa trả lời: "${q.q}"`,
            starter: '',
            rubric: q.exp || ansText,
            referenceCode: q.code
          } : null
        });
      });
    });
  });

  const deck = [];
  const used = new Set();
  const pushUnique = (list, limit) => {
    for (const item of shuffle(list)) {
      if (deck.length >= limit) break;
      if (used.has(item.id) || used.has(item.q)) continue;
      used.add(item.id);
      used.add(item.q);
      deck.push(item);
    }
  };

  if (dealPct <= 50) {
    // Deal 50%: Focus 100% on member's own part (basic -> mid)
    pushUnique(ownAll.filter(q => q.level === 'basic'), 6);
    pushUnique(ownAll, 9);
    pushUnique(minedOwn.filter(q => q.level !== 'hard'), 12);
    pushUnique(minedOwn, 12);
  } else if (dealPct <= 70) {
    // Deal 70%: ~8 own questions (basic/mid/hard) + ~4 cross-member questions
    pushUnique(ownAll, 6);
    pushUnique(minedOwn.filter(q => q.level !== 'basic'), 8);
    pushUnique(otherAll.filter(q => q.level !== 'hard'), 11);
    pushUnique(otherAll.concat(minedOther), 12);
  } else {
    // Deal 100%: Full project coverage across all 4 members (prioritizing mid/hard!)
    pushUnique(ownAll.filter(q => q.level !== 'basic'), 4);
    pushUnique(otherAll.filter(q => q.level !== 'basic'), 9);
    pushUnique(bank, 11);
    pushUnique(minedOwn.filter(q => q.level === 'hard').concat(minedOther.filter(q => q.level === 'hard')), 12);
    pushUnique(minedOwn.concat(minedOther), 12);
  }

  return deck.slice(0, 12);
};

window.pickChallengeQuestion = function(courseSlug, usedIds = new Set()) {
  const pool = window.EXAM_BANK.challenges.filter(c => !usedIds.has(c.id));
  const src = pool.length ? pool : window.EXAM_BANK.challenges;
  return src[Math.floor(Math.random() * src.length)];
};
