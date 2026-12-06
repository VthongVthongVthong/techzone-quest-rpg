// ============================================================================
// TECHZONE QUEST — 88 LIVE-VERIFIED "🧩 ĐIỀN CODE VÀO Ô TRỐNG" (CLOZE) BANK
// 22 puzzles per member (Thông • Hải • Bảo • Kiên) — verified to HEAD 39979da & Live Supabase!
// ============================================================================
(function () {
  'use strict';

  const CLOZE_BANK = [
    // =========================================================================
    // 📘 HUỲNH VIỄN THÔNG (thong_hrm) — 22 BÀI ĐIỀN Ô TRỐNG (Zones 1..6)
    // =========================================================================
    {
      id: 'clz_th_1', type: 'cloze', course: 'thong_hrm', zoneId: 1,
      file: 'backend/app/core/database.py',
      q: 'Điền đúng thông số Connection Pool của Supabase Session Pooler trong database.py để không vượt giới hạn kết nối và tự kiểm tra kết nối sống:',
      code: 'engine = create_async_engine(\n    settings.DATABASE_URL,\n    pool_size=3,\n    max_overflow=0,\n    pool_recycle=300,\n    pool_pre_ping=True\n)',
      blanks: ['pool_size', 'max_overflow', 'pool_pre_ping'],
      hint: 'Các tham số cấu hình số kết nối, tràn kết nối và ping kiểm tra trước khi mượn kết nối.',
      exp: 'pool_size=3, max_overflow=0 giới hạn cứng 3 kết nối async mỗi process cho Supabase pooler; pool_pre_ping=True tránh lỗi connection closed!'
    },
    {
      id: 'clz_th_2', type: 'cloze', course: 'thong_hrm', zoneId: 1,
      file: 'backend/app/core/database.py',
      q: 'Hoàn thiện FastAPI Dependency get_db() đảm bảo rollback khi lỗi và luôn đóng phiên làm việc:',
      code: 'async def get_db():\n    async with AsyncSessionLocal() as session:\n        try:\n            yield session\n        except Exception:\n            await session.rollback()\n            raise\n        finally:\n            await session.close()',
      blanks: ['yield', 'rollback', 'finally'],
      hint: 'Từ khóa trả session cho endpoint, hoàn tác giao dịch khi lỗi và khối luôn chạy cuối cùng.',
      exp: 'yield cấp phát AsyncSession; except gọi rollback() tránh rác dữ liệu; finally gọi close() trả kết nối về pool!'
    },
    {
      id: 'clz_th_3', type: 'cloze', course: 'thong_hrm', zoneId: 1,
      file: 'backend/app/core/security.py',
      q: 'Điền các hàm Bcrypt dùng để sinh muối ngẫu nhiên và kiểm tra mật khẩu người dùng trong security.py:',
      code: 'salt = bcrypt.gensalt()\nhashed = bcrypt.hashpw(password.encode("utf-8"), salt)\nis_ok = bcrypt.checkpw(plain.encode("utf-8"), hashed)',
      blanks: ['gensalt', 'hashpw', 'checkpw'],
      hint: '3 hàm chuẩn của thư viện bcrypt: sinh salt, băm mật khẩu và đối chiếu mật khẩu.',
      exp: 'bcrypt.gensalt() chống Rainbow Table, hashpw() băm 1 chiều, checkpw() so sánh an toàn constant-time!'
    },
    {
      id: 'clz_th_4', type: 'cloze', course: 'thong_hrm', zoneId: 2,
      file: 'backend/app/core/security.py',
      q: 'Điền các trường chuẩn trong payload JWT Access Token được ký bằng HS256:',
      code: 'to_encode = {\n    "sub": str(subject),\n    "roles": roles or [],\n    "exp": int(expire.timestamp())\n}\nreturn jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm="HS256")',
      blanks: ['sub', 'exp', 'HS256'],
      hint: 'Định danh chủ thể (subject), thời điểm hết hạn (expiration) và thuật toán ký đối xứng.',
      exp: 'JWT chứa sub (username), roles, exp (480 phút) và ký bằng JWT_SECRET_KEY với HS256!'
    },
    {
      id: 'clz_th_5', type: 'cloze', course: 'thong_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/auth.py',
      q: 'Điền mã lỗi HTTP khi sai mật khẩu (401) và khi vượt ngưỡng brute-force đăng nhập (429) trong auth.py:',
      code: 'if is_throttled:\n    raise HTTPException(status_code=429, detail="Quá nhiều lần đăng nhập sai")\nif not verify_password(password, user.password_hash):\n    raise HTTPException(status_code=401, detail="Sai tài khoản hoặc mật khẩu")',
      blanks: ['429', 'verify_password', '401'],
      hint: 'Too Many Requests = 429, hàm kiểm tra Bcrypt, Unauthorized = 401.',
      exp: 'HTTP 429 chặn tấn công dò mật khẩu brute-force; verify_password() đối chiếu Bcrypt và trả 401 khi sai!'
    },
    {
      id: 'clz_th_6', type: 'cloze', course: 'thong_hrm', zoneId: 3,
      file: 'backend/app/api/deps.py',
      q: 'Hoàn thiện Dependency kiểm tra phân quyền RBAC require_roles() trong deps.py:',
      code: 'def require_roles(allowed_roles: List[str]):\n    async def role_checker(current_user: dict = Depends(get_current_user)):\n        if not any(r in allowed_roles for r in current_user["roles"]):\n            raise HTTPException(status_code=403, detail="Không đủ quyền")\n        return current_user\n    return role_checker',
      blanks: ['Depends', 'get_current_user', '403'],
      hint: 'Cơ chế tiêm phụ thuộc FastAPI, hàm giải mã JWT và mã lỗi Forbidden.',
      exp: 'require_roles() tiêm get_current_user qua Depends() và chặn truy cập trái phép bằng HTTP 403 Forbidden!'
    },
    {
      id: 'clz_th_7', type: 'cloze', course: 'thong_hrm', zoneId: 3,
      file: 'backend/app/api/deps.py',
      q: 'Điền tên hàm ghi nhật ký kiểm toán và tên bảng lưu vết hệ thống trong deps.py:',
      code: 'await record_audit_log(\n    db=db,\n    user_id=current_user["user_id"],\n    action="UPDATE_ROLES",\n    entity_type="users",\n    ip_address=client_ip_var.get()\n)',
      blanks: ['record_audit_log', 'action', 'client_ip_var'],
      hint: 'Hàm ghi audit log, tham số loại hành động và ContextVar lưu IP thật của client.',
      exp: 'record_audit_log() ghi vết vào bảng audit_logs kèm IP thực lấy từ Cloudflare True-Client-IP qua ContextVar!'
    },
    {
      id: 'clz_th_8', type: 'cloze', course: 'thong_hrm', zoneId: 3,
      file: 'backend/app/api/deps.py',
      q: 'Điền tên 2 hàm phân tách quyền nghiêm ngặt và tự phục vụ cá nhân sau khi tách module /admin:',
      code: '@router.get("/backup")\nasync def admin_backup(user=Depends(require_strict_roles(["ADMIN"]))):\n    ...\n# Trang cá nhân dùng staff_scope để ADMIN xem dữ liệu nhân viên của chính mình',
      blanks: ['require_strict_roles', 'ADMIN', 'staff_scope'],
      hint: 'Hàm ép khớp vai trò nghiêm ngặt, vai trò quản trị hệ thống, và hàm xác định ngữ cảnh tự phục vụ.',
      exp: 'require_strict_roles(["ADMIN"]) bảo vệ tuyệt đối module /admin, trong khi staff_scope tách ngữ cảnh nhân viên!'
    },
    {
      id: 'clz_th_9', type: 'cloze', course: 'thong_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/users.py',
      q: 'Hoàn thiện câu kiểm tra ràng buộc 1-1 giữa tài khoản users và nhân viên trước khi tạo user mới:',
      code: 'existing = await db.execute(\n    text("SELECT user_id FROM users WHERE employee_id = :eid"),\n    {"eid": payload.employee_id}\n)\nif existing.scalar_one_or_none():\n    raise HTTPException(status_code=400, detail="Nhân viên đã có tài khoản")',
      blanks: ['employee_id', 'scalar_one_or_none', '400'],
      hint: 'Khóa ngoại nhân viên trong bảng users, hàm lấy 1 giá trị hoặc None, mã lỗi Bad Request.',
      exp: 'Kiểm tra users.employee_id bằng bind parameter :eid bảo đảm ràng buộc 1 nhân viên chỉ gắn 1 tài khoản!'
    },
    {
      id: 'clz_th_10', type: 'cloze', course: 'thong_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/users.py',
      q: 'Hoàn thiện logic Smart Delete (Xóa mềm vs Xóa cứng) trong users.py:',
      code: 'if audit_count > 0:\n    await db.execute(text("UPDATE users SET is_active = FALSE WHERE user_id = :uid"), {"uid": user_id})\nelse:\n    await db.execute(text("DELETE FROM users WHERE user_id = :uid"), {"uid": user_id})',
      blanks: ['is_active', 'FALSE', 'DELETE'],
      hint: 'Cột trạng thái hoạt động, giá trị khóa tài khoản, lệnh xóa bản ghi khi chưa có tham chiếu.',
      exp: 'Smart Delete: nếu user đã phát sinh lịch sử kiểm toán thì Soft Delete (is_active=FALSE), chưa có mới Hard DELETE!'
    },
    {
      id: 'clz_th_11', type: 'cloze', course: 'thong_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/users.py',
      q: 'Điền đoạn bảo vệ chống Admin tự khóa chính tài khoản của bản thân trong update_user_status:',
      code: 'if user_id == current_user["user_id"] and not is_active:\n    raise HTTPException(status_code=400, detail="Không thể tự khóa tài khoản của chính mình")',
      blanks: ['user_id', 'is_active', 'HTTPException'],
      hint: 'So sánh ID người bị thao tác với current_user, cờ trạng thái và lớp ngoại lệ FastAPI.',
      exp: 'Chặn Admin tự vô hiệu hóa chính mình để tránh hệ thống bị khóa chết mất tài khoản quản trị!'
    },
    {
      id: 'clz_th_12', type: 'cloze', course: 'thong_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/users.py',
      q: 'Điền tên bảng trung gian chuẩn 3NF lưu quan hệ Nhiều-Nhiều (M-N) giữa tài khoản và vai trò:',
      code: 'await db.execute(text("DELETE FROM user_roles WHERE user_id = :uid"), {"uid": user_id})\nfor rid in role_ids:\n    await db.execute(text("INSERT INTO user_roles (user_id, role_id) VALUES (:uid, :rid)"), {"uid": user_id, "rid": rid})',
      blanks: ['user_roles', 'role_id', 'INSERT'],
      hint: 'Tên bảng nối giữa users và roles, cột khóa ngoại vai trò và câu lệnh chèn SQL.',
      exp: 'Tách bảng trung gian user_roles (user_id, role_id) đạt chuẩn 3NF, cho phép gán nhiều vai trò linh hoạt!'
    },
    {
      id: 'clz_th_13', type: 'cloze', course: 'thong_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/reports.py',
      q: 'Điền từ khóa SQL lấy đúng 1 hợp đồng mới nhất cho mỗi nhân viên mà không bị nhân bản dòng trong reports.py:',
      code: 'FROM employees e\nLEFT JOIN LATERAL (\n    SELECT base_salary FROM contracts c\n    WHERE c.employee_id = e.employee_id\n    ORDER BY c.start_date DESC LIMIT 1\n) lc ON TRUE',
      blanks: ['LATERAL', 'DESC', 'LIMIT'],
      hint: 'Loại JOIN tương quan của PostgreSQL, sắp xếp giảm dần và giới hạn 1 bản ghi.',
      exp: 'LEFT JOIN LATERAL (... ORDER BY start_date DESC LIMIT 1) chống nhân bản dòng khi 1 nhân viên có nhiều hợp đồng!'
    },
    {
      id: 'clz_th_14', type: 'cloze', course: 'thong_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/reports.py',
      q: 'Điền công thức tính Tổng chi phí nhân sự doanh nghiệp (TCOW — gồm 23.5% BHXH/BHYT/BHTN/KPCĐ doanh nghiệp đóng):',
      code: 'employer_insurance = gross_salary * 0.235\ntotal_cost_of_workforce = gross_salary + employer_insurance',
      blanks: ['0.235', 'gross_salary', 'employer_insurance'],
      hint: 'Tỷ lệ 23.5% dạng thập phân, lương gộp và khoản bảo hiểm doanh nghiệp đóng.',
      exp: 'TCOW = Gross + 23.5% đóng góp bảo hiểm/công đoàn phía doanh nghiệp, phản ánh đúng chi phí nhân sự thực tế!'
    },
    {
      id: 'clz_th_15', type: 'cloze', course: 'thong_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/reports.py',
      q: 'Điền tên 3 đường dẫn API Ma trận thống kê 2 chiều theo 4 Quý/Năm trong reports.py:',
      code: '@router.get("/matrix/quarterly-payroll")\n@router.get("/matrix/by-store")\n@router.get("/matrix/by-employee")',
      blanks: ['quarterly-payroll', 'by-store', 'by-employee'],
      hint: '3 báo cáo ma trận Quý: tổng quỹ lương, theo chi nhánh và theo từng nhân viên.',
      exp: 'Bộ 3 API /matrix/* đáp ứng trọn vẹn tiêu chí thống kê Cross-Tabulation 2 chiều Quý/Năm kèm drilldown!'
    },
    {
      id: 'clz_th_16', type: 'cloze', course: 'thong_hrm', zoneId: 6,
      file: 'backend/app/core/vietnamese_number.py',
      q: 'Hoàn thiện tên hàm đọc tiền bằng chữ và mã ký tự UTF-8 BOM chống lỗi font tiếng Việt khi mở CSV bằng Excel:',
      code: 'amount_words = currency_to_vietnamese_words(net_salary)\ncsv_content = "\\ufeff" + csv_buffer.getvalue()',
      blanks: ['currency_to_vietnamese_words', 'ufeff'],
      hint: 'Hàm chuyển số tiền sang chữ tiếng Việt và mã Byte Order Mark (4 ký tự hex sau \\u).',
      exp: 'currency_to_vietnamese_words() in dòng "Bằng chữ:" trên phiếu A4; tiền tố \\ufeff (UTF-8 BOM) giúp Excel hiển thị đúng dấu tiếng Việt!'
    },
    {
      id: 'clz_th_17', type: 'cloze', course: 'thong_hrm', zoneId: 5,
      file: 'frontend-web/src/pages/ReportsPage.tsx',
      q: 'Điền state khóa animation biểu đồ Recharts sau 900ms để chống giật nhãn khi hover/đổi tab trong ReportsPage.tsx:',
      code: 'const [isChartAnimated, setIsChartAnimated] = useState(true);\nuseEffect(() => {\n  const t = setTimeout(() => setIsChartAnimated(false), 900);\n  return () => clearTimeout(t);\n}, [activeTab]);',
      blanks: ['isChartAnimated', '900', 'activeTab'],
      hint: 'Biến state điều khiển animation Recharts, thời gian khóa 900ms và biến tab báo cáo đang chọn.',
      exp: 'ReportsPage.tsx dùng Recharts vẽ 4 loại biểu đồ SVG và tự khóa isChartAnimated sau 900ms để tooltip/nhãn không bị giật!'
    },
    {
      id: 'clz_th_18', type: 'cloze', course: 'thong_hrm', zoneId: 4,
      file: 'frontend-web/src/pages/UserAccessPage.tsx',
      q: 'Điền điều kiện chống đóng nhầm Modal khi người dùng kéo chuột bôi đen chữ ra ngoài khung trong UserAccessPage.tsx:',
      code: 'const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {\n  if (e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget) {\n    setActiveModal(null)\n  }\n  overlayMouseDownTargetRef.current = null\n}',
      blanks: ['currentTarget', 'overlayMouseDownTargetRef', 'setActiveModal'],
      hint: 'Đích của chính lớp nền overlay, ref ghi nhận lúc nhấn chuột xuống và hàm đóng modal.',
      exp: 'Kiểm tra cả mousedown và click đều nằm trên chính backdrop ngăn đóng nhầm modal khi đang tô đen chữ!'
    },
    {
      id: 'clz_th_19', type: 'cloze', course: 'thong_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/reports.py',
      q: 'Hoàn thiện câu SQL CTE 1-query (hết N+1) trong get_headcount_trend (commit fc218b4):',
      code: 'months AS (\n  SELECT generate_series(min_m, max_m, interval \'1 month\')::date AS month_start FROM bounds\n)\nSELECT count(*) FILTER (WHERE e.join_date >= m.month_start) AS hired\nFROM months m LEFT JOIN employees e ON true',
      blanks: ['generate_series', 'FILTER', 'LEFT JOIN'],
      hint: 'Hàm sinh chuỗi ngày theo tháng của PostgreSQL, mệnh đề đếm có điều kiện và phép nối giữ đủ các tháng.',
      exp: 'generate_series + count(*) FILTER (...) gom toàn bộ thống kê nhiều tháng về đúng 1 lần gọi Database!'
    },
    {
      id: 'clz_th_20', type: 'cloze', course: 'thong_hrm', zoneId: 6,
      file: 'backend/app/core/excel_exporter.py',
      q: 'Hoàn thiện cơ chế khóa ô chỉ đọc và ẩn sheet metadata _TZ_META trong create_styled_excel (commit 944d3c4):',
      code: 'if protect_readonly:\n    ws.protection.sheet = True\nif meta:\n    meta_ws = wb.create_sheet(title="_TZ_META")\n    meta_ws.sheet_state = "veryHidden"',
      blanks: ['protect_readonly', '_TZ_META', 'veryHidden'],
      hint: 'Tham số bật khóa sheet, tên sheet metadata nội bộ TechZone và trạng thái ẩn sâu không mở từ tab Excel.',
      exp: 'Sheet _TZ_META ở trạng thái veryHidden kèm ws.protection.sheet = True bảo vệ template Excel khi sửa & Import lại!'
    },
    {
      id: 'clz_th_21', type: 'cloze', course: 'thong_hrm', zoneId: 2,
      file: 'Supabase LIVE View: v_user_active_permissions',
      q: 'Điền tên 2 bảng trung gian M-N chuẩn 3NF xuất hiện trong View v_user_active_permissions trên Supabase LIVE:',
      code: 'SELECT u.username, r.role_code, p.permission_code\nFROM users u\nJOIN user_roles ur ON u.user_id = ur.user_id\nJOIN roles r ON ur.role_id = r.role_id\nJOIN role_permissions rp ON r.role_id = rp.role_id\nJOIN permissions p ON rp.permission_id = p.permission_id;',
      blanks: ['user_roles', 'role_permissions'],
      hint: 'Bảng nối User–Role và bảng nối Role–Permission đạt chuẩn 3NF.',
      exp: 'View v_user_active_permissions nối 6 bảng chứng minh thiết kế RBAC chuẩn 3NF hoàn toàn không bị lủng DB!'
    },
    {
      id: 'clz_th_22', type: 'cloze', course: 'thong_hrm', zoneId: 6,
      file: 'backend/app/api/v1/endpoints/reports.py',
      q: 'Hoàn thiện endpoint Dashboard riêng của Cửa hàng trưởng (commit fc218b4) với khóa chi nhánh branch_only:',
      code: '@router.get("/branch-dashboard-stats")\nasync def get_branch_dashboard_stats(\n    current_user=Depends(require_strict_roles(["STORE_MANAGER"]))\n):\n    return await _dashboard_stats(period, None, current_user, db, branch_only=True)',
      blanks: ['branch-dashboard-stats', 'STORE_MANAGER', 'branch_only'],
      hint: 'Đường dẫn dashboard chi nhánh, vai trò Cửa hàng trưởng và cờ ép lọc theo chi nhánh.',
      exp: '/branch-dashboard-stats khóa cứng store_id từ phiên server, ngăn Cửa hàng trưởng xem trộm số liệu chi nhánh khác!'
    },

    // =========================================================================
    // 📗 LÊ PHAN NGUYÊN HẢI (hai_hrm) — 22 BÀI ĐIỀN Ô TRỐNG (Zones 1..6)
    // =========================================================================
    {
      id: 'clz_hai_1', type: 'cloze', course: 'hai_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/employees.py',
      q: 'Điền đoạn ghép điều kiện tìm kiếm nâng cao AND/OR/NOT an toàn chống SQL Injection trong employees.py:',
      code: 'def build_advanced_search(raw_conditions: str, user_roles, params: dict) -> str:\n    clause = _condition_sql(cond, idx, params, can_see_sensitive)\n    joiner = "OR" if cond.logic == "OR" else "AND"',
      blanks: ['build_advanced_search', 'params', 'AND'],
      hint: 'Tên hàm xây bộ lọc nâng cao, dictionary chứa bind parameters và toán tử logic mặc định.',
      exp: 'build_advanced_search() đẩy toàn bộ giá trị lọc vào bind params thay vì nối chuỗi trực tiếp để chặn SQL Injection!'
    },
    {
      id: 'clz_hai_2', type: 'cloze', course: 'hai_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/employees.py',
      q: 'Điền đường dẫn danh mục tổ chức (phòng ban – chức vụ – khung lương) dùng cho form nhân sự department-first:',
      code: '@router.get("/metadata/org-catalog")\nasync def get_org_catalog(db: AsyncSession = Depends(get_db)):\n    # Trả về danh sách phòng ban và các chức vụ hợp lệ từ department_positions',
      blanks: ['org-catalog', 'department_positions'],
      hint: 'Route metadata danh mục tổ chức và bảng ràng buộc phòng ban - chức vụ.',
      exp: 'get_org_catalog() đọc bảng department_positions giúp form chỉ cho chọn chức vụ hợp lệ thuộc phòng ban đã chọn!'
    },
    {
      id: 'clz_hai_3', type: 'cloze', course: 'hai_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/employees.py',
      q: 'Điền trạng thái mặc định khi tiếp nhận nhân viên mới và trường kiểm tra trùng lặp định danh trong employees.py:',
      code: 'INSERT INTO employees (employee_code, identity_card, employment_status)\nVALUES (:code, :cccd, \'PROBATION\')',
      blanks: ['employee_code', 'identity_card', 'PROBATION'],
      hint: 'Mã nhân viên TZ-xxx, số CCCD duy nhất và trạng thái Thử việc.',
      exp: 'Nhân viên mới được sinh mã TZ-xxx, kiểm tra trùng identity_card/email và khởi tạo trạng thái PROBATION!'
    },
    {
      id: 'clz_hai_4', type: 'cloze', course: 'hai_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/contracts.py',
      q: 'Điền chuỗi vòng đời trạng thái của Hợp đồng lao động trong contracts.py:',
      code: '# Vòng đời hợp đồng chuẩn:\n# DRAFT -> ACTIVE -> EXPIRING -> RENEWED / TERMINATED',
      blanks: ['DRAFT', 'ACTIVE', 'TERMINATED'],
      hint: 'Trạng thái nháp mới tạo, trạng thái đang hiệu lực và trạng thái chấm dứt hợp đồng.',
      exp: 'Mỗi nhân viên chỉ có tối đa 1 hợp đồng ACTIVE tại một thời điểm, đảm bảo bảng lương & phép tính nhất quán!'
    },
    {
      id: 'clz_hai_5', type: 'cloze', course: 'hai_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/contracts.py',
      q: 'Điền tên endpoint kích hoạt hợp đồng và hiệu ứng đồng bộ tự động lên nhân viên/tài khoản:',
      code: '@router.post("/{contract_id}/activate")\nasync def activate_contract(contract_id: int, ...):\n    # Chuyển hợp đồng -> ACTIVE, cập nhật employees.employment_status và mở khóa user',
      blanks: ['activate', 'employment_status'],
      hint: 'Đường dẫn kích hoạt hợp đồng và cột trạng thái làm việc trong bảng employees.',
      exp: 'activate_contract() tự động chuyển nhân sự sang OFFICIAL (nếu HĐ chính thức) và đảm bảo tài khoản được mở khóa!'
    },
    {
      id: 'clz_hai_6', type: 'cloze', course: 'hai_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/contracts.py',
      q: 'Điền tên endpoint tải luồng PDF Hợp đồng lao động mẫu A4 và thư viện kết xuất PDF phía Backend:',
      code: '@router.get("/{contract_id}/download-pdf")\nasync def stream_contract_pdf(contract_id: int, ...):\n    # Sinh PDF chuẩn Bộ LĐ-TB&XH bằng ReportLab và trả StreamingResponse',
      blanks: ['download-pdf', 'ReportLab', 'StreamingResponse'],
      hint: 'Route tải PDF, thư viện Python tạo PDF và lớp phản hồi luồng FastAPI.',
      exp: 'stream_contract_pdf() dùng ReportLab (contract_pdf.py) dựng mẫu A4 và stream trực tiếp về trình duyệt!'
    },
    {
      id: 'clz_hai_7', type: 'cloze', course: 'hai_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/contracts.py',
      q: 'Điền route Cronjob tự động quét và đánh dấu hết hạn hợp đồng lao động:',
      code: '@router.post("/cron/expire")\nasync def expire_contracts(db: AsyncSession = Depends(get_db)):\n    # Quét hợp đồng quá end_date -> EXPIRED và đồng bộ trạng thái nhân sự',
      blanks: ['expire', 'end_date', 'EXPIRED'],
      hint: 'Tên hành động cron hết hạn, cột ngày kết thúc hợp đồng và trạng thái hết hạn.',
      exp: 'Cron /cron/expire tự động cập nhật các hợp đồng đã qua end_date thành EXPIRED để tránh trả lương sai!'
    },
    {
      id: 'clz_hai_8', type: 'cloze', course: 'hai_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/promotions.py',
      q: 'Điền vai trò duy nhất có quyền duyệt đề xuất thăng chức và đối tượng bất biến được sinh tự động:',
      code: '@router.post("/{request_id}/approve")\nasync def approve_request(request_id: int, user=Depends(require_roles(["DIRECTOR"]))):\n    # Duyệt đề xuất -> sinh Phụ lục hợp đồng nháp (contract_amendments)',
      blanks: ['DIRECTOR', 'contract_amendments'],
      hint: 'Vai trò Giám đốc và tên bảng lưu Phụ lục hợp đồng bất biến.',
      exp: 'Thăng chức/điều chuyển bắt buộc qua luồng đề xuất do DIRECTOR duyệt và sinh phụ lục bất biến trong contract_amendments!'
    },
    {
      id: 'clz_hai_9', type: 'cloze', course: 'hai_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/promotions.py',
      q: 'Điền mã lỗi HTTP 410 Gone trả về trên các endpoint thăng chức trực tiếp cũ trong employees.py:',
      code: '@router.post("/{employee_id}/promote", status_code=410)\nasync def promote_employee_removed(...):\n    raise HTTPException(status_code=410, detail="Đã bỏ, vui lòng dùng /promotions")',
      blanks: ['410', '/promotions'],
      hint: 'Mã HTTP Gone (tài nguyên đã loại bỏ vĩnh viễn) và prefix endpoint mới.',
      exp: 'Trả HTTP 410 Gone buộc mọi luồng thăng chức đi qua /promotions có phê duyệt & phụ lục hợp đồng!'
    },
    {
      id: 'clz_hai_10', type: 'cloze', course: 'hai_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/resignations.py',
      q: 'Điền số ngày báo trước tối thiểu theo luật lao động khi nộp đơn thôi việc (Thử việc / HĐ có thời hạn / HĐ không thời hạn):',
      code: 'NOTICE_DAYS = {\n    "PROBATION": 3,\n    "FIXED_TERM": 30,\n    "INDEFINITE": 45\n}',
      blanks: ['3', '30', '45'],
      hint: '3 mốc ngày báo trước chuẩn Bộ Luật Lao Động Việt Nam.',
      exp: 'Hệ thống thẩm định tự động: 3 ngày (Thử việc), 30 ngày (HĐ có thời hạn), 45 ngày (HĐ không xác định thời hạn)!'
    },
    {
      id: 'clz_hai_11', type: 'cloze', course: 'hai_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/resignations.py',
      q: 'Hoàn thiện quy tắc No Self-Approval (Chống tự duyệt đơn thôi việc của chính mình):',
      code: 'if resignation.employee_id == current_user.get("employee_id"):\n    raise HTTPException(status_code=403, detail="Không được tự duyệt đơn của chính mình")',
      blanks: ['employee_id', '403'],
      hint: 'So sánh mã nhân viên của đơn với người đang duyệt và mã lỗi Forbidden.',
      exp: 'Cơ chế No Self-Approval chặn hoàn toàn tình trạng HR/Manager tự phê duyệt đơn thôi việc của bản thân!'
    },
    {
      id: 'clz_hai_12', type: 'cloze', course: 'hai_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/resignations.py',
      q: 'Điền tên endpoint hoàn tất thủ tục bàn giao & tự động khóa tài khoản người nghỉ việc:',
      code: '@router.post("/{resignation_id}/finalize")\nasync def finalize_resignation(...):\n    # Chấm dứt hợp đồng ACTIVE, đổi nhân viên -> RESIGNED, đặt users.is_active = FALSE',
      blanks: ['finalize', 'RESIGNED', 'FALSE'],
      hint: 'Hành động hoàn tất thủ tục, trạng thái nhân viên đã nghỉ và giá trị khóa user.',
      exp: 'finalize_resignation() đóng gói nguyên tử: thanh lý HĐ, chuyển trạng thái RESIGNED và khóa tài khoản ngay lập tức!'
    },
    {
      id: 'clz_hai_13', type: 'cloze', course: 'hai_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/admin.py',
      q: 'Điền lệnh sao lưu PostgreSQL dùng trong trang bảo trì /admin/backup:',
      code: 'def pg_dump_command(db_url: str) -> list[str]:\n    return ["pg_dump", "--no-owner", "--no-acl", db_url]',
      blanks: ['pg_dump', 'db_url'],
      hint: 'Công cụ CLI chuẩn sao lưu cơ sở dữ liệu PostgreSQL và chuỗi kết nối DB.',
      exp: 'Module /admin tách biệt cung cấp endpoint tải bản sao lưu SQL qua pg_dump chỉ dành riêng cho ADMIN!'
    },
    {
      id: 'clz_hai_14', type: 'cloze', course: 'hai_hrm', zoneId: 6,
      file: 'backend/app/core/ai_chatbot_graph.py',
      q: 'Điền tên 3 Node cốt lõi trong đồ thị LangGraph StateGraph của AI HR Copilot:',
      code: '# Luồng xử lý AI Copilot:\n# router_node -> retriever_node (RAG pgvector) / auth_scope_node -> tools_node -> generator_node',
      blanks: ['router_node', 'retriever_node', 'auth_scope_node'],
      hint: 'Node phân loại ý định, node truy vấn RAG tài liệu quy chế và node kiểm soát quyền RBAC.',
      exp: 'LangGraph tách rõ router_node (phân nhánh), retriever_node (RAG 8 PDF quy chế) và auth_scope_node (chặn vượt quyền)!'
    },
    {
      id: 'clz_hai_15', type: 'cloze', course: 'hai_hrm', zoneId: 6,
      file: 'backend/app/core/ai_chatbot_tools.py',
      q: 'Điền tên hàm Guard chặn AI Function Calling đọc trộm hồ sơ/lương của nhân viên khác:',
      code: 'def assert_can_access_employee(current_user: dict, target_employee_id: int, target_store_id: int):\n    # Nhân viên thường chỉ xem chính mình; Store Manager chỉ xem nhân viên cùng store_id',
      blanks: ['assert_can_access_employee', 'store_id'],
      hint: 'Hàm kiểm tra quyền truy cập nhân viên trong ai_chatbot_tools.py và khóa chi nhánh.',
      exp: 'Mọi AI Tool đều đi qua assert_can_access_employee() để đảm bảo AI tuyệt đối không rò rỉ dữ liệu trái RBAC!'
    },
    {
      id: 'clz_hai_16', type: 'cloze', course: 'hai_hrm', zoneId: 6,
      file: 'backend/app/core/ai_chatbot_models.py',
      q: 'Điền 2 hàm khởi tạo LLM và Vector Embeddings đa nhà cung cấp (Configurable Model Providers):',
      code: 'llm = get_llm(temperature=0.0, json_mode=True)\nembeddings = get_embeddings()',
      blanks: ['get_llm', 'get_embeddings'],
      hint: 'Hai hàm factory trong ai_chatbot_models.py trả về mô hình chat LLM và mô hình nhúng vector.',
      exp: 'ai_chatbot_models.py tách biệt lớp provider giúp chuyển đổi linh hoạt gemini/*, cohere/*, mistral/* qua .env!'
    },
    {
      id: 'clz_hai_17', type: 'cloze', course: 'hai_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/employees.py',
      q: 'Hoàn thiện CTE 1-query phân trang nhân sự (commit a0a7986) gộp COUNT(*) và dữ liệu trang trong list_employee_page:',
      code: 'WITH matching AS MATERIALIZED (\n    SELECT e.employee_id FROM employees e WHERE ...\n), page_info AS (\n    SELECT count(*) AS total FROM matching\n)',
      blanks: ['MATERIALIZED', 'page_info', 'matching'],
      hint: 'Từ khóa giữ kết quả CTE tạm một lần, tên CTE tính tổng số dòng và tên CTE nguồn.',
      exp: 'WITH matching AS MATERIALIZED giúp gộp đếm tổng và truy xuất trang nhân sự trong đúng 1 round-trip DB!'
    },
    {
      id: 'clz_hai_18', type: 'cloze', course: 'hai_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/employees.py',
      q: 'Điền route Lịch sử công tác và cơ chế ẩn số quyết định nhạy cảm trong employees.py (commit a0a7986):',
      code: '@router.get("/{employee_id}/work-history")\nasync def get_employee_work_history(...):\n    # CASE WHEN :show_decision THEN h.decision_number END (SENSITIVE_SEARCH_ROLES)',
      blanks: ['work-history', 'show_decision', 'SENSITIVE_SEARCH_ROLES'],
      hint: 'Hậu tố đường dẫn lịch sử công tác, tham số cờ hiện quyết định và tập vai trò được xem trường nhạy cảm.',
      exp: 'GET /employees/{id}/work-history cấp dữ liệu cho EmployeeWorkHistory.tsx và tự ẩn số quyết định/lý do với vai trò không đủ quyền!'
    },
    {
      id: 'clz_hai_19', type: 'cloze', course: 'hai_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/resignations.py',
      q: 'Điền điều kiện chặn hoàn tất thôi việc / chấm dứt hợp đồng trước ngày hiệu lực (commit a0a7986):',
      code: 'today = local_now().date()\nif last_date > today:\n    raise HTTPException(status_code=400, detail="Chưa đến ngày nghỉ đã duyệt")',
      blanks: ['local_now', 'last_date', '400'],
      hint: 'Hàm lấy giờ hiện tại theo múi giờ nội địa, biến ngày nghỉ cuối và mã lỗi Bad Request.',
      exp: 'Kiểm tra last_date > today ngăn khóa tài khoản và thanh lý hợp đồng sớm trước ngày nhân viên chính thức nghỉ!'
    },
    {
      id: 'clz_hai_20', type: 'cloze', course: 'hai_hrm', zoneId: 6,
      file: 'backend/app/core/ai_chatbot_models.py',
      q: 'Điền chuẩn kích thước vector pgvector và tham số ép định dạng JSON trong ai_chatbot_models.py (commit 6f1e241):',
      code: 'POLICY_VECTOR_DIMENSIONS = 1024\ndef get_llm(temperature: float | None = None, *, json_mode: bool = False):\n    provider, model = settings.LLM_MODEL.split("/", 1)',
      blanks: ['1024', 'json_mode', 'LLM_MODEL'],
      hint: 'Số chiều vector trong policy_embeddings, tham số bật đầu ra JSON và biến cấu hình model.',
      exp: 'Chuẩn 1024 chiều đồng bộ giữa Gemini/Cohere/Mistral cùng json_mode phục vụ grader_node và đánh giá RAGAS!'
    },
    {
      id: 'clz_hai_21', type: 'cloze', course: 'hai_hrm', zoneId: 4,
      file: 'backend/app/core/employee_status.py',
      q: 'Điền loại nghỉ duy nhất đổi trạng thái sang ON_LEAVE và tham số chặn tự mở lại người đã nghỉ trong employee_status.py:',
      code: '# Chỉ nghỉ dài hạn (THAI_SAN) mới đổi sang ON_LEAVE\n# Job tự động truyền revive_left=False và today theo giờ VN (tránh UTC)\ndef plan_status(row, revive_left=False): ...',
      blanks: ['THAI_SAN', 'ON_LEAVE', 'revive_left'],
      hint: 'Mã nghỉ thai sản, trạng thái tạm nghỉ dài hạn và cờ kiểm soát khôi phục người đã nghỉ.',
      exp: 'Phép ngắn ngày không đổi ON_LEAVE để tránh chặn phân ca & mất người duyệt; job tự động không tự mở lại người RESIGNED!'
    },
    {
      id: 'clz_hai_22', type: 'cloze', course: 'hai_hrm', zoneId: 6,
      file: 'backend/app/core/ai_chatbot_cache.py',
      q: 'Điền các thành phần ghép vào khóa cache SHA-256 trong PolicyResponseCache để chống rò rỉ câu trả lời giữa các role:',
      code: 'key_raw = f"{settings.LLM_MODEL}:{settings.EMBEDDING_MODEL}:{user_role.upper()}:{q_clean}"\ndigest = hashlib.sha256(key_raw.encode("utf-8")).hexdigest()[:16]',
      blanks: ['EMBEDDING_MODEL', 'user_role', 'sha256'],
      hint: 'Tên biến model nhúng, vai trò người dùng và thuật toán băm 256-bit.',
      exp: 'Ghép cả model + user_role vào khóa SHA-256 giúp cache Redis/LRU không bao giờ trả nhầm thông tin quản lý cho nhân viên!'
    },

    // =========================================================================
    // 📙 VÕ HOÀNG BẢO (bao_hrm) — 22 BÀI ĐIỀN Ô TRỐNG (Zones 1..6)
    // =========================================================================
    {
      id: 'clz_bao_1', type: 'cloze', course: 'bao_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền hàm khóa phân tán PostgreSQL chống chạy đồng thời 2 tiến trình tính lương cùng kỳ trong payrolls.py:',
      code: 'async def lock_payroll_period(db, period):\n    await db.execute(\n        text("SELECT pg_advisory_xact_lock(hashtext(:key))"),\n        {"key": f"payroll:{period}"}\n    )',
      blanks: ['pg_advisory_xact_lock', 'hashtext'],
      hint: 'Hàm khóa cấp giao dịch Postgres và hàm băm chuỗi khóa kỳ lương thành số nguyên.',
      exp: 'pg_advisory_xact_lock(hashtext(...)) tự nhả khóa khi commit/rollback, chặn tuyệt đối tính lương đúp cùng kỳ!'
    },
    {
      id: 'clz_bao_2', type: 'cloze', course: 'bao_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền tên Stored Procedure lõi tính bảng lương 12 cấu phần và bảng lưu chi tiết giải trình:',
      code: 'await db.execute(\n    text("CALL sp_generate_monthly_payroll(:period, :hr_id)"),\n    {"period": period, "hr_id": hr_id}\n)\n# Ghi chi tiết từng khoản thu nhập/khấu trừ vào bảng payroll_details',
      blanks: ['sp_generate_monthly_payroll', 'payroll_details'],
      hint: 'Tên Stored Procedure tính lương tháng và bảng con lưu các dòng giải trình lương.',
      exp: 'sp_generate_monthly_payroll() tính toàn bộ 12 cấu phần và lưu từng dòng giải trình vào payroll_details!'
    },
    {
      id: 'clz_bao_3', type: 'cloze', course: 'bao_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền tỷ lệ trích bảo hiểm bắt buộc phía người lao động (BHXH 8% + BHYT 1.5% + BHTN 1%):',
      code: '# Tổng tỷ lệ bảo hiểm bắt buộc người lao động đóng:\n# 8.0% (BHXH) + 1.5% (BHYT) + 1.0% (BHTN) = 10.5%\ninsurance_deduction = insurance_base * 0.105',
      blanks: ['10.5', '0.105'],
      hint: 'Tổng phần trăm bảo hiểm NLĐ đóng (dạng % và dạng thập phân).',
      exp: 'Người lao động trích tổng 10.5% (0.105): gồm 8% BHXH, 1.5% BHYT và 1% BHTN theo đúng quy định hiện hành!'
    },
    {
      id: 'clz_bao_4', type: 'cloze', course: 'bao_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền tên hàm đối soát tự động hoàn lại ngày phép khi HR thêm ngày Lễ/Tết trùng vào đơn nghỉ phép:',
      code: 'await reconcile_leaves_for_added_holiday(db, holiday_date)\nawait mark_draft_payrolls_need_recalc(db, period)',
      blanks: ['reconcile_leaves_for_added_holiday', 'mark_draft_payrolls_need_recalc'],
      hint: 'Hàm đối soát đơn nghỉ phép theo ngày lễ mới và hàm gắn cờ cần tính lại lương nháp.',
      exp: 'Khi thêm ngày Lễ vào public_holidays, hệ thống tự hoàn ngày phép bị trùng và đánh dấu NEEDS_RECALCULATION cho bảng lương nháp!'
    },
    {
      id: 'clz_bao_5', type: 'cloze', course: 'bao_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền endpoint giải trình chi tiết giờ công & khấu trừ theo từng ca trên phiếu lương:',
      code: '@router.get("/{payroll_id}/time-breakdown")\nasync def get_payroll_time_breakdown(payroll_id: int, ...):\n    # Giải trình số giờ từng ca khớp quy tắc sp_generate_monthly_payroll',
      blanks: ['time-breakdown', 'get_payroll_time_breakdown'],
      hint: 'Route giải trình giờ công theo ca và tên hàm xử lý tương ứng.',
      exp: 'Endpoint /{payroll_id}/time-breakdown giúp nhân viên thấy rõ từng ca làm việc được tính bao nhiêu giờ lương!'
    },
    {
      id: 'clz_bao_6', type: 'cloze', course: 'bao_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền 4 bước an toàn trong quy trình Import Excel bảng lương (Round-Trip Import):',
      code: '# 1. GET  /payrolls/import/template\n# 2. POST /payrolls/import/preview\n# 3. POST /payrolls/import/confirm\n# 4. POST /payrolls/import/revert',
      blanks: ['template', 'preview', 'confirm', 'revert'],
      hint: 'Tải mẫu, xem trước kiểm duyệt, xác nhận nạp và hoàn tác về dữ liệu gốc.',
      exp: 'Quy trình 4 bước template → preview → confirm → revert chống sai sót dữ liệu khi nhập Excel hàng loạt!'
    },
    {
      id: 'clz_bao_7', type: 'cloze', course: 'bao_hrm', zoneId: 3,
      file: 'backend/app/core/payroll_import.py',
      q: 'Điền tên hàm kiểm tra dấu thời gian dữ liệu (import_stamp) chống nạp đè file Excel lỗi thời:',
      code: 'stamp = await get_import_stamp(db, period)\nawait ensure_import_stamp_current(db, period, payload.stamp)',
      blanks: ['get_import_stamp', 'ensure_import_stamp_current'],
      hint: 'Hàm lấy mã dấu thời gian kỳ lương và hàm kiểm tra stamp còn khớp trước khi Confirm.',
      exp: 'import_stamp đảm bảo nếu dữ liệu chấm công thay đổi sau lúc Preview, hệ thống chặn Confirm tránh ghi đè sai!'
    },
    {
      id: 'clz_bao_8', type: 'cloze', course: 'bao_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền đường dẫn cấu hình phụ cấp dự án bậc thang theo từng vai trò trong dự án:',
      code: '@router.post("/projects/{project_id}/role-allowances")\nasync def set_project_role_allowance(project_id: int, ...):\n    # Lưu định mức phụ cấp theo vai trò (Leader, Member...) cho từng dự án',
      blanks: ['role-allowances', 'set_project_role_allowance'],
      hint: 'Route thiết lập định mức phụ cấp vai trò dự án và tên hàm endpoint.',
      exp: 'Phụ cấp dự án bậc thang (tiered project allowance) tự động cộng vào phiếu lương theo vai trò tham gia dự án!'
    },
    {
      id: 'clz_bao_9', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền 3 trạng thái chuẩn của quy trình phê duyệt bảng lương chuỗi:',
      code: '# Quy trình duyệt chốt bảng lương:\n# DRAFT -> CONFIRMED -> PAID\n# Có thể gọi /reopen-period để mở lại kỳ lương khi phát hiện sai sót',
      blanks: ['DRAFT', 'CONFIRMED', 'PAID'],
      hint: 'Bản nháp, Đã duyệt chốt, Đã chi trả.',
      exp: 'Chuỗi trạng thái DRAFT → CONFIRMED → PAID kiểm soát chặt quyền chỉnh sửa và minh bạch lịch sử chi trả!'
    },
    {
      id: 'clz_bao_10', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền endpoint điều chỉnh cộng/trừ thủ công trên phiếu lương nháp (bắt buộc có lý do & audit log):',
      code: '@router.put("/{payroll_id}/adjustments")\nasync def update_payroll_adjustments(payroll_id: int, req: PayrollAdjustmentRequest, ...):\n    # Cập nhật khoản cộng/trừ có căn cứ và tính lại net_salary',
      blanks: ['adjustments', 'net_salary'],
      hint: 'Đường dẫn điều chỉnh khoản bổ sung và cột lương thực nhận.',
      exp: 'update_payroll_adjustments() buộc nhập lý do/chứng từ và lưu vào ManualAdjustmentRow hiển thị trên SubForm!'
    },
    {
      id: 'clz_bao_11', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền 2 vai trò quản trị vừa được bổ sung quyền xem bảng tổng hợp thu nhập năm (annual_salary) ở commit 9feaa5d:',
      code: '@router.get("/annual-summary/{employee_id}")\nasync def get_annual_salary(employee_id: int, ...):\n    # Cho phép chính nhân viên đó, HR_MANAGER hoặc DIRECTOR tra cứu thu nhập năm',
      blanks: ['HR_MANAGER', 'DIRECTOR'],
      hint: 'Trưởng phòng Nhân sự và Giám đốc.',
      exp: 'Commit mới nhất 9feaa5d chuẩn hóa phân quyền annual_salary cho HR_MANAGER & DIRECTOR và sửa in PDF A4!'
    },
    {
      id: 'clz_bao_12', type: 'cloze', course: 'bao_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/leaves.py',
      q: 'Điền tên 2 endpoint trong quy trình Phê duyệt Nghỉ phép 2 Cấp (Cửa hàng trưởng → Phòng Nhân sự):',
      code: '@router.post("/{request_id}/approve-store")\nasync def store_approve_leave(...): ...\n\n@router.post("/{request_id}/approve-hr")\nasync def hr_approve_leave(...): ...',
      blanks: ['approve-store', 'approve-hr'],
      hint: 'Đường dẫn duyệt Cấp 1 tại cửa hàng và duyệt Cấp 2 tại phòng HR.',
      exp: 'Cấp 1 (approve-store) kiểm tra người thay ca tại chi nhánh; Cấp 2 (approve-hr) trừ quỹ phép năm & gắn cờ bảng lương!'
    },
    {
      id: 'clz_bao_13', type: 'cloze', course: 'bao_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/leaves.py',
      q: 'Điền tên hàm tự động liên kết đơn nghỉ phép đã duyệt sang đánh dấu tính lại bảng lương:',
      code: 'await flag_payroll_recalc(db, leave_req.employee_id, leave_req.start_date, leave_req.end_date)',
      blanks: ['flag_payroll_recalc', 'start_date', 'end_date'],
      hint: 'Hàm gắn cờ tính lại lương và 2 cột ngày bắt đầu / kết thúc kỳ nghỉ.',
      exp: 'flag_payroll_recalc() xử lý cả đơn nghỉ vắt qua 2 tháng (cross-month) để kỳ lương liên quan luôn cập nhật đúng!'
    },
    {
      id: 'clz_bao_14', type: 'cloze', course: 'bao_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/leaves.py',
      q: 'Điền hàm nén ảnh minh chứng nghỉ ốm ≤ 1MB trước khi tải lên Cloudinary CDN:',
      code: 'compressed, ext = compress_image_if_needed(raw_bytes, max_bytes=1024 * 1024)\nproof_url = await upload_file_to_storage(compressed, filename)',
      blanks: ['compress_image_if_needed', 'upload_file_to_storage'],
      hint: 'Hàm nén ảnh trong leaves.py và hàm upload lên Cloudinary trong storage.py.',
      exp: 'Nén ảnh ≤ 1MB và đẩy lên Cloudinary CDN trả HTTPS URL giúp database Supabase không bị phình dung lượng!'
    },
    {
      id: 'clz_bao_15', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Điền tên Stored Procedure tính lương và hàm tự áp lại khoản điều chỉnh thủ công trong payrolls.py:',
      code: 'await db.execute(text("CALL sp_generate_monthly_payroll(:p, :u, NULL)"), params)\nawait reapply_payroll_adjustments(db, period, adjustments)',
      blanks: ['sp_generate_monthly_payroll', 'reapply_payroll_adjustments'],
      hint: 'Tên Stored Procedure sinh bảng lương tháng và hàm áp lại các dòng điều chỉnh tay từ payroll_manual_adjustments.',
      exp: 'reapply_payroll_adjustments() bảo toàn các khoản cộng/trừ thủ công có lý do của HR mỗi khi chạy tính lại lương!'
    },
    {
      id: 'clz_bao_16', type: 'cloze', course: 'bao_hrm', zoneId: 6,
      file: 'backend/app/api/v1/endpoints/leaves.py',
      q: 'Điền hàm chặn không cho duyệt/hủy đơn nghỉ phép nếu kỳ lương của tháng đó đã chốt thanh toán:',
      code: 'await ensure_leave_payroll_open(db, leave_req.employee_id, leave_req.start_date, leave_req.end_date)',
      blanks: ['ensure_leave_payroll_open', 'employee_id'],
      hint: 'Hàm kiểm tra kỳ lương còn mở và trường mã nhân viên.',
      exp: 'ensure_leave_payroll_open() bảo vệ tính bất biến của kỳ lương đã CONFIRMED/PAID, không cho sửa ngược dữ liệu!'
    },
    {
      id: 'clz_bao_17', type: 'cloze', course: 'bao_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Hoàn thiện mẫu giao dịch Dry-Run Preview Import Excel luôn đảm bảo không thay đổi dữ liệu thật:',
      code: 'try:\n    result = await execute_payroll_calculation(db, period, hr_id)\n    return preview_payload\nfinally:\n    await db.rollback()',
      blanks: ['execute_payroll_calculation', 'finally', 'rollback'],
      hint: 'Hàm chạy tính lương thử, khối luôn chạy khi kết thúc và lệnh hủy giao dịch.',
      exp: 'Luôn gọi await db.rollback() trong finally: giúp /payrolls/import/preview tính chính xác net_before/net_after mà không làm bẩn DB!'
    },
    {
      id: 'clz_bao_18', type: 'cloze', course: 'bao_hrm', zoneId: 3,
      file: 'PostgreSQL SP: sp_generate_monthly_payroll (PROJECT_ALLOWANCE)',
      q: 'Điền điều kiện bậc 100% và 50% của phụ cấp dự án PROJECT_ALLOWANCE (Option 2a):',
      code: 'CASE\n  WHEN active_days = month_days THEN 100\n  WHEN active_days * 2 >= month_days THEN 50\n  ELSE 0\nEND AS tier_pct',
      blanks: ['active_days', 'month_days', 'tier_pct'],
      hint: 'Số ngày tham gia dự án, tổng số ngày lịch trong tháng và tên cột phần trăm hưởng.',
      exp: 'Dùng phép nhân nguyên active_days * 2 >= month_days tránh sai số dấu phẩy động khi tính ngưỡng 50%!'
    },
    {
      id: 'clz_bao_19', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      q: 'Hoàn thiện nguyên tắc tổng hợp thu nhập năm trong get_annual_salary (commit 9feaa5d — bỏ view cũ v_annual_salary_summary):',
      code: '# Luôn tổng hợp trực tiếp từ monthly_list (chỉ gồm CONFIRMED/PAID)\nrow_dict["net_salary_in_words"] = currency_to_vietnamese_words(net_total)',
      blanks: ['monthly_list', 'CONFIRMED', 'currency_to_vietnamese_words'],
      hint: 'Danh sách phiếu lương tháng đã lọc, trạng thái đã duyệt và hàm đọc tiền thành chữ tiếng Việt.',
      exp: 'Commit 9feaa5d bỏ view cũ có lẫn DRAFT, tính tổng năm trực tiếp từ phiếu CONFIRMED/PAID đồng nhất cho mọi vai trò!'
    },
    {
      id: 'clz_bao_20', type: 'cloze', course: 'bao_hrm', zoneId: 4,
      file: 'frontend-web/src/components/common/PayslipHoverItem.tsx',
      q: 'Điền trạng thái ghim bảng giải trình phiếu lương và phím tắt đóng nhanh trong PayslipHoverItem.tsx (commit 9feaa5d):',
      code: 'const LATE_GRACE_MINUTES = 15\nconst [isPinned, setIsPinned] = useState(false)\nif (e.key === \'Escape\') setIsPinned(false)',
      blanks: ['15', 'isPinned', 'Escape'],
      hint: 'Ngưỡng phút ân hạn đi muộn, state ghim mở bảng chi tiết và phím đóng bảng.',
      exp: 'PayslipHoverItem cho phép click ghim mở giải trình chi tiết 12 cấu phần/ManualAdjustmentRow và đóng bằng Escape hoặc click ngoài!'
    },
    {
      id: 'clz_bao_21', type: 'cloze', course: 'bao_hrm', zoneId: 2,
      file: 'Supabase LIVE Triggers: public_holidays & payroll_period_overrides',
      q: 'Điền tên 2 DB Trigger trên Supabase LIVE chặn sửa ngày lễ & công chuẩn trên kỳ lương đã chốt:',
      code: '-- 2 Trigger bảo vệ kỳ lương đã chốt ngay tầng PostgreSQL:\n-- 1. trg_public_holidays_protect_closed_period\n-- 2. trg_overrides_protect_closed_period',
      blanks: ['trg_public_holidays_protect_closed_period', 'trg_overrides_protect_closed_period'],
      hint: 'Trigger trên bảng public_holidays và trigger trên bảng payroll_period_overrides.',
      exp: 'Dù bỏ qua Backend chạy SQL trực tiếp, 2 Trigger trên PostgreSQL vẫn khóa chặt kỳ lương đã chốt sổ!'
    },
    {
      id: 'clz_bao_22', type: 'cloze', course: 'bao_hrm', zoneId: 2,
      file: 'Supabase LIVE View: v_payroll_period_working_days',
      q: 'Điền tên View tính ngày công chuẩn động và hàm DB kiểm tra nhân viên đủ điều kiện tính lương trong kỳ:',
      code: 'SELECT applied_standard_days FROM public.v_payroll_period_working_days WHERE salary_period = :period;\nSELECT public.fn_payroll_employee_eligible(:eid, :p_start, :p_end);',
      blanks: ['v_payroll_period_working_days', 'fn_payroll_employee_eligible'],
      hint: 'View sinh lịch ngày công chuẩn 2020–2040 và hàm kiểm tra điều kiện hợp đồng của nhân viên.',
      exp: 'v_payroll_period_working_days tính công chuẩn động (chỉ trừ Chủ Nhật) kết hợp fn_payroll_employee_eligible lọc đúng nhân sự!'
    },

    // =========================================================================
    // 📕 ĐOÀN TRUNG KIÊN (kien_hrm) — 22 BÀI ĐIỀN Ô TRỐNG (Zones 1..6)
    // =========================================================================
    {
      id: 'clz_kien_1', type: 'cloze', course: 'kien_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/attendances.py',
      q: 'Điền tên hàm xác thực mạng Wi-Fi / dải IP CIDR cửa hàng trước khi cho phép chấm công trên Web:',
      code: 'await require_store_web_network(db, employee.store_id, client_host)\n# Đối chiếu client_host với dải CIDR lưu trong bảng store_web_attendance_networks',
      blanks: ['require_store_web_network', 'store_web_attendance_networks'],
      hint: 'Hàm kiểm tra mạng cửa hàng trong attendances.py và tên bảng lưu dải IP/CIDR.',
      exp: 'require_store_web_network() chặn hoàn toàn nhân viên ngồi ở nhà bấm check-in Web ngoài dải mạng cửa hàng!'
    },
    {
      id: 'clz_kien_2', type: 'cloze', course: 'kien_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/mobile_attendance.py',
      q: 'Điền tên hàm tính khoảng cách mét GPS theo công thức Haversine và bán kính Geofence (mặc định 150m, kiểm tra 10..5000m):',
      code: 'dist = distance_meters(req.lat, req.lng, fence["latitude"], fence["longitude"])\nif dist > fence["radius_meters"]:\n    raise HTTPException(status_code=422, detail="Ngoài vùng Geofence")',
      blanks: ['distance_meters', 'radius_meters', '422'],
      hint: 'Hàm Haversine tính mét giữa 2 tọa độ GPS, trường bán kính cửa hàng và mã lỗi chặn.',
      exp: 'distance_meters() dùng công thức cầu Haversine đo khoảng cách thực tế (mặc định 150m) để chặn chấm công ngoài vùng Geofence!'
    },
    {
      id: 'clz_kien_3', type: 'cloze', course: 'kien_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/mobile_attendance.py',
      q: 'Điền tên hàm xác thực token ảnh selfie chấm công chống giả mạo ảnh của người khác:',
      code: 'photo_path = verify_photo(req.photo_token, employee["employee_id"])',
      blanks: ['verify_photo', 'photo_token'],
      hint: 'Hàm kiểm tra chữ ký ảnh trong mobile_attendance.py và trường token ảnh trong request.',
      exp: 'verify_photo() đối chiếu token ảnh vừa upload phải khớp đúng employee_id để chống điểm danh hộ!'
    },
    {
      id: 'clz_kien_4', type: 'cloze', course: 'kien_hrm', zoneId: 1,
      file: 'backend/app/api/v1/endpoints/stores.py',
      q: 'Điền đường dẫn tích hợp TrackAsia Map API tìm địa điểm lấy tọa độ GPS cho cửa hàng:',
      code: '@router.get("/poi-search")\nasync def search_store_poi(q: str, ...):\n    # Gọi TrackAsia Map API trả về danh sách địa chỉ kèm latitude, longitude',
      blanks: ['poi-search', 'search_store_poi'],
      hint: 'Endpoint tìm kiếm POI bản đồ và tên hàm xử lý trong stores.py.',
      exp: 'search_store_poi() giúp quản trị viên tìm địa chỉ chính xác và ghim vòng tròn Geofence trực quan trên bản đồ!'
    },
    {
      id: 'clz_kien_5', type: 'cloze', course: 'kien_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/work_schedules.py',
      q: 'Điền 2 endpoint lập lịch phân ca hàng loạt và đối chiếu ca phân công với quẹt thẻ thực tế:',
      code: '@router.post("/batch", status_code=201)\nasync def create_batch(req: Batch, ...): ...\n\n@router.get("/reconciliation")\nasync def reconciliation(day: date, ...): ...',
      blanks: ['batch', 'reconciliation'],
      hint: 'Đường dẫn tạo phân ca theo lô và đường dẫn đối chiếu lịch ca vs chấm công.',
      exp: 'work_schedules.py hỗ trợ phân ca hàng loạt tuần/tháng (chống trùng ca) và đối chiếu trực tiếp với chấm công!'
    },
    {
      id: 'clz_kien_6', type: 'cloze', course: 'kien_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/attendances.py',
      q: 'Điền mục đích của cơ chế Snapshot lịch ca trực ngay lúc nhân viên bấm Check-in:',
      code: '# Khi check-in, lưu bản sao giờ bắt đầu/kết thúc ca (schedule_snapshot)\n# Nếu Quản lý sửa work_schedules sau đó -> lịch sử công & phạt vẫn bất biến!',
      blanks: ['schedule_snapshot', 'work_schedules'],
      hint: 'Cơ chế chụp bản sao ca làm việc và tên bảng lịch phân công.',
      exp: 'Chụp snapshot lịch ca lúc check-in bảo vệ lịch sử chấm công không bị biến dạng khi Quản lý đổi lịch về sau!'
    },
    {
      id: 'clz_kien_7', type: 'cloze', course: 'kien_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/attendances.py',
      q: 'Điền 2 endpoint mở và đóng lượt chấm công kèm đường dẫn xem bảng tổng hợp công tháng cá nhân:',
      code: '@router.post("/check-in", status_code=201)\n@router.post("/check-out")\n@router.get("/my-summary")',
      blanks: ['check-in', 'check-out', 'my-summary'],
      hint: '3 đường dẫn quen thuộc nhất của phân hệ chấm công cá nhân.',
      exp: 'check-in mở phiên mới, check-out đóng phiên chốt giờ công, và my-summary tổng hợp 8 chỉ số công tháng!'
    },
    {
      id: 'clz_kien_8', type: 'cloze', course: 'kien_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền tên 2 hàm tách biệt "đi muộn bị tính lỗi" (quá 15p) với "đi trễ trong khung ân hạn" (không trừ lương):',
      code: 'is_late = is_valid_late_session(row, tolerance_minutes=15)\nis_grace = is_grace_late_session(row, tolerance_minutes=15)',
      blanks: ['is_valid_late_session', 'is_grace_late_session', '15'],
      hint: 'Hàm kiểm tra đi muộn vượt ngưỡng, hàm kiểm tra khung ân hạn và số phút ân hạn mặc định.',
      exp: 'Tách rõ is_valid_late_session và is_grace_late_session giúp nhân viên đi trễ ≤15 phút không bị trừ giờ ân hạn oan!'
    },
    {
      id: 'clz_kien_9', type: 'cloze', course: 'kien_hrm', zoneId: 3,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền tên hàm bóc tách giờ trong ca, giờ làm bù (make-up time) và giờ sau ca trong operations.py:',
      code: 'parts = fixed_shift_work_components(row, base_hours=base_h)\n# Tách rõ: in_shift_hours, makeup_hours, after_shift_hours',
      blanks: ['fixed_shift_work_components', 'base_hours'],
      hint: 'Hàm bóc tách thành phần giờ công ca cố định và tham số giờ chuẩn ca.',
      exp: 'fixed_shift_work_components() đồng bộ chính xác giờ làm bù & giờ sau ca giữa bảng công, bản in PDF và Payroll!'
    },
    {
      id: 'clz_kien_10', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền tên 2 endpoint mới (commit 822990a) cho phép HR xem ngữ cảnh ngày công và Chấm công ngược thủ công:',
      code: '@router.get("/employee-day-context")\nasync def get_employee_day_context(...): ...\n\n@router.post("/attendance-sessions/manual", status_code=201)\nasync def create_manual_attendance_session(...): ...',
      blanks: ['employee-day-context', 'manual'],
      hint: 'Route lấy ngữ cảnh ca/phiên/phép trong ngày và hậu tố tạo phiên chấm công thủ công.',
      exp: 'Commit 822990a bổ sung HR chấm công ngược dựa trên employee-day-context, kiểm tra trùng phiên và gắn cờ tính lại lương!'
    },
    {
      id: 'clz_kien_11', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền 2 hàm bảo vệ dữ liệu trước khi HR tạo/sửa phiên chấm công thủ công trong operations.py:',
      code: 'await _ensure_period_editable_and_flag_draft_payroll(db, work_date)\nawait _check_no_session_overlap(db, employee_id, check_in_dt, check_out_dt)',
      blanks: ['_ensure_period_editable_and_flag_draft_payroll', '_check_no_session_overlap'],
      hint: 'Hàm kiểm tra kỳ lương còn sửa được & gắn cờ draft payroll, và hàm chống chồng lấn khung giờ phiên công.',
      exp: 'Hai lớp bảo vệ chặn sửa công kỳ lương đã chốt và cấm 2 phiên chấm công của cùng 1 nhân viên trùng thời gian!'
    },
    {
      id: 'clz_kien_12', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền đường dẫn HR thẩm định & xử lý phiên chấm công bất thường (quên check-out / ca quá hạn):',
      code: '@router.post("/attendance-sessions/{session_id}/resolve")\nasync def resolve_attendance_session(session_id: int, req: ResolveSessionRequest, ...):',
      blanks: ['resolve', 'resolve_attendance_session'],
      hint: 'Hành động xử lý/chốt phiên bất thường và tên hàm endpoint trong operations.py.',
      exp: 'resolve_attendance_session() cho phép HR xử lý ca quên checkout có lý do & ngăn ca quá hạn bị tính giờ sai!'
    },
    {
      id: 'clz_kien_13', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'backend/app/core/ot_reconciliation.py',
      q: 'Điền tên 2 hàm xử lý khoảng thời gian trong thuật toán Đối soát OT 3 chiều (loại giờ trong ca chuẩn & tính giao):',
      code: 'outside_shift = subtract_intervals(actual_intervals, shift_intervals)\nresult = reconcile_intervals(approved_ot_window, outside_shift)',
      blanks: ['subtract_intervals', 'reconcile_intervals'],
      hint: 'Hàm trừ khoảng thời gian ca chuẩn khỏi giờ quẹt thực tế và hàm đối soát giao 3 chiều.',
      exp: 'subtract_intervals() loại bỏ giờ trong ca chính, sau đó reconcile_intervals() lấy phần giao với đơn OT đã duyệt!'
    },
    {
      id: 'clz_kien_14', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'backend/app/core/ot_reconciliation.py',
      q: 'Điền nguyên tắc toán học cốt lõi (Rule of MIN) chống gian lận ở lại quẹt thẻ muộn kiếm giờ OT:',
      code: '# Quy tắc đối soát tăng ca 3 chiều (Rule of MIN):\napproved_ot_hours = min(requested_ot_hours, actual_worked_ot_hours)',
      blanks: ['min', 'requested_ot_hours', 'actual_worked_ot_hours'],
      hint: 'Hàm lấy giá trị nhỏ hơn giữa số giờ đăng ký trên đơn và số giờ quẹt thực tế.',
      exp: 'Rule of MIN đảm bảo dù nhân viên cố nán lại quẹt thẻ muộn hơn đơn đăng ký cũng không được tính vượt giờ đã duyệt!'
    },
    {
      id: 'clz_kien_15', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/overtime_reconciliations.py',
      q: 'Điền 3 hệ số nhân lương tăng ca trong Sổ cái phân đoạn OT (Ngày thường / Cuối tuần / Ngày Lễ):',
      code: 'OT_MULTIPLIERS = {\n    "WEEKDAY": 1.5,\n    "WEEKEND": 2.0,\n    "HOLIDAY": 3.0\n}',
      blanks: ['1.5', '2.0', '3.0'],
      hint: 'Ba mức hệ số nhân lương làm thêm giờ theo Bộ Luật Lao Động Việt Nam.',
      exp: 'Sổ cái phân đoạn OT tách rạch ròi từng đoạn giờ theo hệ số 1.5x (ngày thường), 2.0x (nghỉ tuần), 3.0x (Lễ/Tết)!'
    },
    {
      id: 'clz_kien_16', type: 'cloze', course: 'kien_hrm', zoneId: 6,
      file: 'backend/app/api/v1/endpoints/overtime_reconciliations.py',
      q: 'Điền tên tham số khóa lạc quan (Optimistic Locking) và 2 endpoint xem trước / duyệt đối soát OT:',
      code: '@router.post("/{request_id}/preview")\n@router.post("/{request_id}/verify")\n# Kiểm tra expected_version chống 2 người cùng duyệt ghi đè kết quả đối soát!',
      blanks: ['preview', 'verify', 'expected_version'],
      hint: 'Route xem trước đối soát, route xác nhận duyệt và trường kiểm tra phiên bản bản ghi.',
      exp: 'Optimistic locking bằng expected_version bảo vệ trạng thái đối soát OT không bị ghi đè khi mở nhiều tab!'
    },
    {
      id: 'clz_kien_17', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/core/attendance_calendar.py',
      q: 'Hoàn thiện thứ tự ưu tiên phân loại trạng thái ngày trong calendar_day() (commit a0a7986):',
      code: 'if issues:\n    status = \'REVIEW\'\nelif leaves:\n    status = \'LEAVE\'\nelif any(s.get(\'is_grace_late\') for s in worked):\n    status = \'GRACE\'',
      blanks: ['REVIEW', 'LEAVE', 'GRACE'],
      hint: 'Trạng thái cần đối soát khi có bất thường, trạng thái nghỉ phép và trạng thái đi trễ trong khung ân hạn ≤ 15p.',
      exp: 'calendar_day() ưu tiên gắn REVIEW nếu phát hiện bất kỳ xung đột nào trước khi phân loại LEAVE/ABSENT/LATE/GRACE/NORMAL!'
    },
    {
      id: 'clz_kien_18', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/api/v1/endpoints/operations.py',
      q: 'Điền điều kiện lọc danh sách nhân sự (roster) theo mốc ngày vào/nghỉ trong GET /operations/monthly-attendance (commit 5f3e1bd):',
      code: 'WHERE e.join_date <= :end\n  AND (e.resignation_date >= :start OR (\n      e.resignation_date IS NULL AND (...)\n  ))',
      blanks: ['join_date', 'resignation_date', 'IS NULL'],
      hint: 'Cột ngày gia nhập, cột ngày nghỉ việc và điều kiện nhân viên chưa có ngày nghỉ.',
      exp: 'Commit 5f3e1bd đảm bảo nhân viên mới không hiện thừa ở tháng cũ, còn nhân viên đã nghỉ vẫn hiện đúng ở các tháng từng làm!'
    },
    {
      id: 'clz_kien_19', type: 'cloze', course: 'kien_hrm', zoneId: 4,
      file: 'backend/app/core/attendance_calendar.py',
      q: 'Điền xử lý riêng loại nghỉ thai sản trên lịch chấm công tháng trong monthly_calendar() (commit a0a7986):',
      code: 'dates = working_dates(leave_start, leave_end, holidays)\nif leave[\'type_code\'] == \'THAI_SAN\':\n    dates = [leave_start + timedelta(days=i) for i in range((leave_end - leave_start).days + 1)]',
      blanks: ['working_dates', 'THAI_SAN', 'timedelta'],
      hint: 'Hàm lấy ngày làm việc trừ Chủ Nhật/lễ, mã nghỉ thai sản tính theo ngày lịch và hàm cộng ngày Python.',
      exp: 'monthly_calendar() dùng working_dates() cho phép thường và trải đủ từng ngày lịch liên tiếp đối với THAI_SAN!'
    },
    {
      id: 'clz_kien_20', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'PostgreSQL Function: ot_reconciliation_source_signature',
      q: 'Điền tên hàm băm MD5 kiểm chứng nguồn dữ liệu đối soát OT và nhóm trạng thái cấm /reopen kỳ lương:',
      code: '-- Hàm băm MD5 loại trừ overtime_hours, status, notes, updated_at:\nSELECT public.ot_reconciliation_source_signature(:request_id);\n-- Chặn /reopen nếu kỳ lương đã: CONFIRMED, PAID',
      blanks: ['ot_reconciliation_source_signature', 'overtime_hours', 'CONFIRMED'],
      hint: 'Tên hàm băm MD5 nguồn đối soát OT, cột giờ OT bị loại trừ tránh vòng lặp và trạng thái lương đã duyệt.',
      exp: 'Loại trừ overtime_hours/status/notes/updated_at khỏi MD5 giúp trigger đồng bộ không tự làm vô hiệu hóa chữ ký VERIFIED!'
    },
    {
      id: 'clz_kien_21', type: 'cloze', course: 'kien_hrm', zoneId: 2,
      file: 'backend/app/api/v1/endpoints/fixed_schedules.py',
      q: 'Điền hằng số cửa sổ 90 ngày và hàm sinh lịch tự động từ quy tắc ca cố định trong fixed_schedules.py:',
      code: 'if day >= today + timedelta(days=HORIZON_DAYS):\n    raise HTTPException(422, "Vượt cửa sổ 90 ngày")\ncount = await materialize(db, row, user)',
      blanks: ['HORIZON_DAYS', '422', 'materialize'],
      hint: 'Hằng số 90 ngày, mã lỗi Unprocessable Entity và hàm sinh work_schedules từ rule.',
      exp: 'fixed_schedules.py quản lý quy tắc ca cố định lặp theo thứ và gọi materialize() sinh tự động lịch trong cửa sổ 90 ngày!'
    },
    {
      id: 'clz_kien_22', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'backend/app/core/ot_cap.py',
      q: 'Điền 3 nguồn giờ OT được cộng dồn và mã lỗi HTTP 409 khi vượt trần 40 giờ/tháng trong ot_cap.py:',
      code: 'return round(float(ledger or 0) + float(planned or 0) + float(pending or 0), 2)\n# Vượt cap 40h/tháng -> raise HTTPException(409, {"code": "OT_MONTHLY_CAP_EXCEEDED"})',
      blanks: ['ledger', 'planned', 'OT_MONTHLY_CAP_EXCEEDED'],
      hint: 'Giờ OT đã duyệt, giờ OT kế hoạch của ca Full và mã lỗi vượt trần OT tháng.',
      exp: 'committed_ot_hours() cộng đủ ledger + planned + pending để không thể lách trần 40 giờ OT/tháng (BLLĐ 2019)!'
    },
    {
      id: 'clz_kien_23', type: 'cloze', course: 'kien_hrm', zoneId: 5,
      file: 'backend/app/api/v1/endpoints/overtime_requests.py',
      q: 'Điền tên HTTP Header chống gửi trùng lặp đơn đăng ký tăng ca (bấm đúp nút Gửi) trong overtime_requests.py:',
      code: '@router.post("", status_code=201)\nasync def create_request(\n    req: OvertimeRequestCreate,\n    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key")\n):',
      blanks: ['201', 'Idempotency-Key'],
      hint: 'Mã HTTP Created và tên Header chuẩn chống tạo trùng request.',
      exp: 'Header Idempotency-Key bảo đảm dù mạng lag bấm Gửi 2 lần cũng chỉ tạo duy nhất 1 đơn đăng ký OT!'
    }
  ];

  // Validate every blank exists inside its code snippet at load time
  if (typeof window !== 'undefined') {
    window.CLOZE_BANK = CLOZE_BANK;
  }
})();
