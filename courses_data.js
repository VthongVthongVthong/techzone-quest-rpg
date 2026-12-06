// AUTO-GENERATED LIVE-VERIFIED COURSES DATA FOR ALL 4 SGU TECHZONE HRM MEMBERS
// Members: Huỳnh Viễn Thông, Lê Phan Nguyên Hải, Võ Hoàng Bảo, Đoàn Trung Kiên
window.REQUIRED_WILD_WINS = 5;
window.MERMAID_ERD_CODE = "erDiagram\n    employees ||--o| users : \"1-1 (UNIQUE employee_id, CASCADE)\"\n    users ||--o{ user_roles : \"1-N (App giới hạn 1 role)\"\n    roles ||--o{ user_roles : \"1-N\"\n    roles ||--o{ role_permissions : \"M-N\"\n    permissions ||--o{ role_permissions : \"M-N\"\n    users ||--o{ audit_logs : \"1-N (ON DELETE SET NULL)\"\n\n    departments ||--o{ employees : \"1-N\"\n    stores ||--o{ employees : \"1-N (SET NULL)\"\n    positions ||--o{ employees : \"1-N\"\n    education_levels ||--o{ employees : \"1-N\"\n    employees ||--o{ contracts : \"1-N (CASCADE)\"\n    employees ||--o{ resignation_requests : \"1-N\"\n\n    employees ||--o{ payrolls : \"1-N (UNIQUE emp+period)\"\n    payrolls ||--o{ payroll_details : \"1-N (12 cấu phần)\"\n    payrolls ||--o| payroll_manual_adjustments : \"1-1\"\n    employees ||--o{ employee_sales : \"1-N (Generated total_revenue)\"\n    employee_sales ||--o| commissions : \"1-1\"\n    employees ||--o{ attendances : \"1-N\"\n    employees ||--o{ leave_requests : \"1-N\"\n    leave_types ||--o{ leave_requests : \"1-N\"";
window.SVG_ERD_DIAGRAM = "\n<svg viewBox=\"0 0 860 390\" width=\"100%\" style=\"min-width:680px;display:block;font-family:Segoe UI,sans-serif;\">\n  <defs>\n    <marker id=\"arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#1e3a8a\"/>\n    </marker>\n  </defs>\n  <!-- Group backgrounds -->\n  <rect x=\"8\" y=\"8\" width=\"420\" height=\"185\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n  <text x=\"18\" y=\"26\" font-size=\"11\" font-weight=\"900\" fill=\"#1d4ed8\">NHÓM 1: AUTH, RBAC &amp; AUDIT LOGS (Sở hữu trực tiếp)</text>\n\n  <rect x=\"440\" y=\"8\" width=\"412\" height=\"185\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#22c55e\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n  <text x=\"452\" y=\"26\" font-size=\"11\" font-weight=\"900\" fill=\"#15803d\">NHÓM 2: NHÂN SỰ, HỢP ĐỒNG &amp; TỔ CHỨC</text>\n\n  <rect x=\"8\" y=\"205\" width=\"844\" height=\"176\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n  <text x=\"18\" y=\"223\" font-size=\"11\" font-weight=\"900\" fill=\"#b45309\">NHÓM 3: LƯƠNG (TCOW), DOANH SỐ, CHẤM CÔNG &amp; NGHỈ PHÉP (Reports truy vấn)</text>\n\n  <!-- Relations lines -->\n  <g stroke=\"#1e3a8a\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#arr)\">\n    <path d=\"M 145 78 L 195 78\"/>\n    <path d=\"M 295 78 L 325 78\"/>\n    <path d=\"M 372 108 L 372 132\"/>\n    <path d=\"M 325 156 L 285 156\"/>\n    <path d=\"M 80 112 L 80 132\"/>\n    <path d=\"M 455 78 L 145 78\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <path d=\"M 595 78 L 635 78\"/>\n    <path d=\"M 525 112 L 525 132\"/>\n    <path d=\"M 690 112 L 690 132\"/>\n    <path d=\"M 525 182 L 525 238\"/>\n    <path d=\"M 190 275 L 230 275\"/>\n    <path d=\"M 380 275 L 420 275\"/>\n    <path d=\"M 570 275 L 610 275\"/>\n    <path d=\"M 760 275 L 785 275\"/>\n    <path d=\"M 110 315 L 110 332\"/>\n    <path d=\"M 305 315 L 305 332\"/>\n  </g>\n\n  <!-- Boxes Group 1: RBAC -->\n  <g font-size=\"10.5\">\n    <rect x=\"20\" y=\"42\" width=\"125\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2.5\"/>\n    <rect x=\"20\" y=\"42\" width=\"125\" height=\"20\" rx=\"6\" fill=\"#1d4ed8\"/>\n    <text x=\"82\" y=\"56\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"900\">users (60)</text>\n    <text x=\"27\" y=\"75\" fill=\"#0f172a\">PK user_id</text>\n    <text x=\"27\" y=\"88\" fill=\"#dc2626\" font-weight=\"700\">UQ employee_id (1-1)</text>\n    <text x=\"27\" y=\"101\" fill=\"#475569\">password_hash, is_active</text>\n\n    <rect x=\"195\" y=\"46\" width=\"100\" height=\"58\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"195\" y=\"46\" width=\"100\" height=\"19\" rx=\"6\" fill=\"#2563eb\"/>\n    <text x=\"245\" y=\"59\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">user_roles (60)</text>\n    <text x=\"202\" y=\"79\" fill=\"#0f172a\">PK user_id, role_id</text>\n    <text x=\"202\" y=\"93\" fill=\"#475569\">assigned_by</text>\n\n    <rect x=\"325\" y=\"46\" width=\"94\" height=\"62\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"325\" y=\"46\" width=\"94\" height=\"19\" rx=\"6\" fill=\"#7c3aed\"/>\n    <text x=\"372\" y=\"59\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">roles (5)</text>\n    <text x=\"331\" y=\"79\" fill=\"#0f172a\">PK role_id</text>\n    <text x=\"331\" y=\"93\" fill=\"#475569\">UQ role_code</text>\n\n    <rect x=\"315\" y=\"132\" width=\"104\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"315\" y=\"132\" width=\"104\" height=\"18\" rx=\"6\" fill=\"#7c3aed\"/>\n    <text x=\"367\" y=\"145\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">role_perms (45)</text>\n    <text x=\"321\" y=\"164\" fill=\"#0f172a\">PK role_id, perm_id</text>\n\n    <rect x=\"180\" y=\"132\" width=\"105\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"180\" y=\"132\" width=\"105\" height=\"18\" rx=\"6\" fill=\"#6d28d9\"/>\n    <text x=\"232\" y=\"145\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">permissions (18)</text>\n    <text x=\"186\" y=\"164\" fill=\"#0f172a\">UQ permission_code</text>\n\n    <rect x=\"20\" y=\"132\" width=\"140\" height=\"52\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"20\" y=\"132\" width=\"140\" height=\"18\" rx=\"6\" fill=\"#0f172a\"/>\n    <text x=\"90\" y=\"145\" text-anchor=\"middle\" fill=\"#fde047\" font-weight=\"800\">audit_logs (950)</text>\n    <text x=\"26\" y=\"163\" fill=\"#059669\" font-weight=\"700\">FK user_id (SET NULL)</text>\n    <text x=\"26\" y=\"176\" fill=\"#475569\">old/new_values JSONB</text>\n\n    <!-- Group 2: Org & HR -->\n    <rect x=\"455\" y=\"42\" width=\"140\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2.5\"/>\n    <rect x=\"455\" y=\"42\" width=\"140\" height=\"20\" rx=\"6\" fill=\"#15803d\"/>\n    <text x=\"525\" y=\"56\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"900\">employees (61)</text>\n    <text x=\"462\" y=\"75\" fill=\"#0f172a\">PK employee_id</text>\n    <text x=\"462\" y=\"88\" fill=\"#15803d\" font-weight=\"700\">full_name [GENERATED]</text>\n    <text x=\"462\" y=\"101\" fill=\"#475569\">store_id, dept, pos, edu</text>\n\n    <rect x=\"635\" y=\"42\" width=\"205\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"635\" y=\"42\" width=\"205\" height=\"20\" rx=\"6\" fill=\"#16a34a\"/>\n    <text x=\"737\" y=\"56\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">stores(6) • depts(5) • pos(9) • edu(5)</text>\n    <text x=\"642\" y=\"75\" fill=\"#0f172a\">Danh mục chuẩn 3NF</text>\n    <text x=\"642\" y=\"89\" fill=\"#475569\">position_allowance, default_role_id</text>\n    <text x=\"642\" y=\"102\" fill=\"#475569\">company_profile (1) — in A4/Excel</text>\n\n    <rect x=\"455\" y=\"132\" width=\"148\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"455\" y=\"132\" width=\"148\" height=\"18\" rx=\"6\" fill=\"#047857\"/>\n    <text x=\"529\" y=\"145\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">contracts (72)</text>\n    <text x=\"462\" y=\"163\" fill=\"#0f172a\">basic/insurance_salary</text>\n    <text x=\"462\" y=\"176\" fill=\"#475569\">status (LEFT JOIN LATERAL)</text>\n\n    <rect x=\"625\" y=\"132\" width=\"215\" height=\"50\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"625\" y=\"132\" width=\"215\" height=\"18\" rx=\"6\" fill=\"#be123c\"/>\n    <text x=\"732\" y=\"145\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">resignation_requests (5)</text>\n    <text x=\"632\" y=\"163\" fill=\"#0f172a\">FK created_by, approved_by → users</text>\n    <text x=\"632\" y=\"176\" fill=\"#be123c\" font-weight=\"700\">Duyệt → tự khóa users.is_active=FALSE</text>\n\n    <!-- Group 3: Payroll, Sales, Attendance, Leaves -->\n    <rect x=\"20\" y=\"238\" width=\"170\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2.5\"/>\n    <rect x=\"20\" y=\"238\" width=\"170\" height=\"20\" rx=\"6\" fill=\"#d97706\"/>\n    <text x=\"105\" y=\"252\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"900\">payrolls (308)</text>\n    <text x=\"27\" y=\"271\" fill=\"#0f172a\">UQ(employee_id, salary_period)</text>\n    <text x=\"27\" y=\"285\" fill=\"#b45309\" font-weight=\"700\">gross_income, net_salary</text>\n    <text x=\"27\" y=\"299\" fill=\"#475569\">Nguồn TCOW &amp; 3 Ma trận Quý</text>\n\n    <rect x=\"20\" y=\"332\" width=\"170\" height=\"40\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <text x=\"105\" y=\"348\" text-anchor=\"middle\" fill=\"#92400e\" font-weight=\"800\">payroll_details (2.677)</text>\n    <text x=\"105\" y=\"363\" text-anchor=\"middle\" fill=\"#475569\">12 cấu phần • ON DELETE CASCADE</text>\n\n    <rect x=\"230\" y=\"238\" width=\"150\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"230\" y=\"238\" width=\"150\" height=\"20\" rx=\"6\" fill=\"#ea580c\"/>\n    <text x=\"305\" y=\"252\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">employee_sales (69)</text>\n    <text x=\"237\" y=\"271\" fill=\"#0f172a\">phone, laptop, accessory</text>\n    <text x=\"237\" y=\"285\" fill=\"#15803d\" font-weight=\"700\">total_revenue [GENERATED]</text>\n    <text x=\"237\" y=\"299\" fill=\"#15803d\" font-weight=\"700\">kpi_rate [GENERATED]</text>\n\n    <rect x=\"230\" y=\"332\" width=\"150\" height=\"40\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <text x=\"305\" y=\"348\" text-anchor=\"middle\" fill=\"#c2410c\" font-weight=\"800\">commissions (69)</text>\n    <text x=\"305\" y=\"363\" text-anchor=\"middle\" fill=\"#475569\">1-1 sale_record_id (CASCADE)</text>\n\n    <rect x=\"420\" y=\"238\" width=\"150\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"420\" y=\"238\" width=\"150\" height=\"20\" rx=\"6\" fill=\"#0284c7\"/>\n    <text x=\"495\" y=\"252\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">attendances (3.900)</text>\n    <text x=\"427\" y=\"271\" fill=\"#0f172a\">work_date, status</text>\n    <text x=\"427\" y=\"285\" fill=\"#475569\">actual_work_hours, OT</text>\n    <text x=\"427\" y=\"299\" fill=\"#0284c7\" font-weight=\"700\">Nguồn /attendance-summary</text>\n\n    <rect x=\"610\" y=\"238\" width=\"150\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <rect x=\"610\" y=\"238\" width=\"150\" height=\"20\" rx=\"6\" fill=\"#0d9488\"/>\n    <text x=\"685\" y=\"252\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"800\">leave_requests (74)</text>\n    <text x=\"617\" y=\"271\" fill=\"#0f172a\">status (2 cấp + DIRECTOR)</text>\n    <text x=\"617\" y=\"285\" fill=\"#475569\">total_days, leave_type_id</text>\n    <text x=\"617\" y=\"299\" fill=\"#0d9488\" font-weight=\"700\">Nguồn /leave-summary</text>\n\n    <rect x=\"785\" y=\"238\" width=\"58\" height=\"76\" rx=\"8\" fill=\"#fff\" stroke=\"#1e1b4b\" stroke-width=\"2\"/>\n    <text x=\"814\" y=\"268\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"800\">leave</text>\n    <text x=\"814\" y=\"282\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"800\">types</text>\n    <text x=\"814\" y=\"296\" text-anchor=\"middle\" fill=\"#475569\">(6)</text>\n\n    <rect x=\"420\" y=\"332\" width=\"423\" height=\"40\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"631\" y=\"349\" text-anchor=\"middle\" fill=\"#991b1b\" font-weight=\"800\">🛡️ Bảo mật DB: REVOKE ALL FROM anon, authenticated (Khóa Supabase Public API)</text>\n    <text x=\"631\" y=\"364\" text-anchor=\"middle\" fill=\"#7f1d1d\">Tổng Supabase Live: 60 Bảng • 7 Views • 2 Stored Procedures (sp_generate_monthly_payroll, sp_calculate_monthly_commission)</text>\n  </g>\n</svg>";
window.RPG_COURSES = [
  {
    "slug": "thong_hrm",
    "memberPreset": "thong",
    "memberName": "Huỳnh Viễn Thông",
    "mssv": "3123411287",
    "title": "Tuyến Thông — Kiến Trúc 3 Lớp, DB 3NF, RBAC, CRUD 5đ & Báo Cáo TCOW",
    "shortTitle": "Thông (RBAC • CRUD • TCOW)",
    "description": "6 Vòng thực chiến bám sát 17 commits của Thông: Pool 3 kết nối & 3 lớp, DB 60 bảng 3NF, staff_scope & Bcrypt/429, CRUD 5 điểm & Smart Delete, LEFT JOIN LATERAL & TCOW 23.5% + Ma trận 4 Quý, Chung kết Tuần 15.",
    "heroCfg": {
      "hair": "#17152e",
      "hairHi": "#475569",
      "cap": "#2563eb",
      "coat": "#2563eb",
      "coatSh": "#1e40af",
      "coatHi": "#60a5fa",
      "pants": "#1e293b",
      "boots": "#78350f",
      "accent": "#facc15",
      "scarf": "#facc15",
      "backpack": "#e11d48",
      "glasses": true
    },
    "defaultDocByZone": {
      "1": "database.py",
      "2": "db_erd",
      "3": "deps.py",
      "4": "crud_5pts",
      "5": "reports.py",
      "6": "payrolls.py"
    },
    "docZoneMap": {
      "database.py": 1,
      "main.py": 1,
      "config.py": 1,
      "api.ts": 1,
      "types_index.ts": 1,
      "Sidebar_Topbar": 1,
      "db_erd": 2,
      "deps.py": 3,
      "router.py": 3,
      "security.py": 3,
      "auth.py": 3,
      "AuthContext.tsx": 3,
      "crud_5pts": 4,
      "users.py": 4,
      "UserAccessPage.tsx": 4,
      "EmployeeSearchSelect.tsx": 4,
      "audit_logs.py": 4,
      "resignations.py": 4,
      "AccountPage.tsx": 4,
      "reports.py": 5,
      "ReportsPage.tsx": 5,
      "AdvancedSearchModal.tsx": 5,
      "excel_exporter.py": 5,
      "payrolls.py": 6,
      "vietnamese_number.py": 6
    },
    "docs": [
      {
        "id": "crud_5pts",
        "title": "⭐ CRUD 5 Điểm (Thêm•Sửa•Xóa)",
        "tag": "TRỌNG TÂM 5Đ",
        "path": "Luồng 3 lớp hoàn chỉnh: UserAccessPage.tsx → api.ts → users.py / payrolls.py / audit_logs.py → Supabase",
        "explain": "<strong>Cốt lõi 5 điểm đầu tiên của đồ án (Thêm – Sửa – Xóa – Tìm kiếm):</strong><br>• <strong>1. Quản lý Tài khoản (<code>users.py</code> + <code>UserAccessPage.tsx</code> + <code>EmployeeSearchSelect.tsx</code>):</strong> Thêm user 1-1 nhân viên (<code>POST /users</code>), Sửa thông tin/role/khóa-mở/reset pass (<code>PUT /users/{id}</code>), Xóa thông minh Soft/Hard Delete (<code>DELETE /users/{id}</code>), Tìm kiếm tức thì bằng <code>useMemo</code> &amp; lọc không dấu tiếng Việt.<br>• <strong>2. Quản lý Dự án &amp; Thành viên (<code>payrolls.py</code> — MOD-07):</strong> Thêm/Sửa/Xóa dự án (<code>/payrolls/projects</code>) và gán/sửa/xóa thành viên kèm phụ cấp dự án.<br>• <strong>3. Hồ sơ cá nhân &amp; Nhật ký (<code>auth.py</code> + <code>audit_logs.py</code>):</strong> Tự cập nhật SĐT/địa chỉ, đổi mật khẩu, upload avatar; tra cứu &amp; lọc phân trang Audit Logs.",
        "code": "# BẢN ĐỒ CRUD 5 ĐIỂM TRONG PHẦN CODE CỦA HUỲNH VIỄN THÔNG\n\n# [C - CREATE] POST /api/v1/users (users.py L124–L235)\n# 1. Check quyền ADMIN (require_roles([\"ADMIN\"]))\n# 2. Check trùng username / email -> HTTP 400\n# 3. Check employee_id tồn tại & chưa gắn user nào (1-1) -> HTTP 400\n# 4. get_password_hash(password) -> INSERT INTO users ... RETURNING\n# 5. INSERT INTO user_roles (1 tài khoản = 1 vai trò) -> db.commit()\n# 6. record_audit_log(\"CREATE_USER\") -> Trả UserResponse (201 Created)\n\n# [R - READ & SEARCH] GET /api/v1/users & GET /api/v1/audit-logs\n# - Backend: JOIN users + employees + departments + stores + roles\n# - Frontend (UserAccessPage.tsx): useMemo lọc tức thì theo từ khóa, trạng thái, vai trò, liên kết NV\n# - Frontend (EmployeeSearchSelect.tsx): normalize('NFD') tìm tiếng Việt có dấu / không dấu\n# - Audit Logs (audit_logs.py): lọc động WHERE action/entity_name/start_date/end_date + LIMIT/OFFSET\n\n# [U - UPDATE] PUT /api/v1/users/{id}, PUT /{id}/status, PUT /{id}/roles, POST /{id}/reset-password\n# - Check trùng email, check 1-1 employee_id, CHẶN tự khóa mình, CHẶN tự gỡ role ADMIN\n# - UPDATE users SET ... + cập nhật user_roles + record_audit_log(old_values, new_values)\n\n# [D - DELETE] DELETE /api/v1/users/{id} (Smart Soft/Hard Delete — users.py L440–L515)\n# - Chặn tự xóa chính mình -> Đếm tham chiếu 4 bảng nghiệp vụ:\n#   + total_refs > 0 -> SOFT DELETE (UPDATE users SET is_active = FALSE)\n#   + total_refs == 0 -> HARD DELETE (DELETE user_roles -> DELETE users)",
        "zone": 4
      },
      {
        "id": "db_erd",
        "title": "🗄️ Sơ Đồ ERD & DB 60 Bảng",
        "tag": "DATABASE",
        "path": "Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)",
        "explain": "<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.",
        "isDb": true,
        "mermaid": "erDiagram\n    employees ||--o| users : \"1-1 (UNIQUE employee_id, CASCADE)\"\n    users ||--o{ user_roles : \"1-N (App giới hạn 1 role)\"\n    roles ||--o{ user_roles : \"1-N\"\n    roles ||--o{ role_permissions : \"M-N\"\n    permissions ||--o{ role_permissions : \"M-N\"\n    users ||--o{ audit_logs : \"1-N (ON DELETE SET NULL)\"\n\n    departments ||--o{ employees : \"1-N\"\n    stores ||--o{ employees : \"1-N (SET NULL)\"\n    positions ||--o{ employees : \"1-N\"\n    education_levels ||--o{ employees : \"1-N\"\n    employees ||--o{ contracts : \"1-N (CASCADE)\"\n    employees ||--o{ resignation_requests : \"1-N\"\n\n    employees ||--o{ payrolls : \"1-N (UNIQUE emp+period)\"\n    payrolls ||--o{ payroll_details : \"1-N (12 cấu phần)\"\n    payrolls ||--o| payroll_manual_adjustments : \"1-1\"\n    employees ||--o{ employee_sales : \"1-N (Generated total_revenue)\"\n    employee_sales ||--o| commissions : \"1-1\"\n    employees ||--o{ attendances : \"1-N\"\n    employees ||--o{ leave_requests : \"1-N\"\n    leave_types ||--o{ leave_requests : \"1-N\"",
        "zone": 2
      },
      {
        "id": "main.py",
        "title": "main.py",
        "tag": "APP ENTRY",
        "path": "backend/app/main.py (L21–L202)",
        "explain": "<strong>Điểm khởi động Backend FastAPI:</strong> (1) <code>lifespan</code> kiểm tra kết nối Supabase khi bật server &amp; đóng pool an toàn khi tắt; (2) <code>CORSMiddleware</code> cho phép Frontend truy cập; (3) <code>ClientIPMiddleware</code> gán IP thật (hỗ trợ Cloudflare <code>True-Client-IP</code>) vào <code>client_ip_var</code> cho Audit Log; (4) Global <code>SQLAlchemyError</code> handler đổi lỗi trùng khóa thành <code>409</code>, lỗi FK thành <code>422</code> và che dấu câu SQL thô chống lộ schema.",
        "code": "# backend/app/main.py (L86–L179)\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=settings.CORS_ORIGINS,\n    allow_origin_regex=settings.CORS_ORIGIN_REGEX,\n    allow_credentials=True, allow_methods=[\"*\"], allow_headers=[\"*\"],\n)\n\nclass ClientIPMiddleware:\n    \"\"\"Gán IP thật của client vào ContextVar client_ip_var cho Audit Log.\"\"\"\n    async def __call__(self, scope, receive, send):\n        if scope[\"type\"] == \"http\":\n            if settings.TRUST_TRUE_CLIENT_IP:\n                raw = dict(scope[\"headers\"]).get(b\"true-client-ip\", b\"\").decode(\"latin-1\").strip()\n                scope[\"client\"] = (str(ipaddress.ip_address(raw)), 0)\n            client_ip_var.set(scope[\"client\"][0] if scope.get(\"client\") else None)\n        await self.app(scope, receive, send)\n\n@app.exception_handler(SQLAlchemyError)\nasync def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):\n    error_str = str(getattr(exc, 'orig', exc)).lower()\n    if \"duplicate key\" in error_str or \"unique constraint\" in error_str:\n        return JSONResponse(status_code=409, content={\"detail\": \"Dữ liệu bị trùng lặp.\"})\n    if \"foreign key\" in error_str:\n        return JSONResponse(status_code=422, content={\"detail\": \"Dữ liệu liên kết không hợp lệ.\"})\n    return JSONResponse(status_code=500, content={\"detail\": \"Sự cố xử lý dữ liệu máy chủ.\"})",
        "zone": 1
      },
      {
        "id": "config.py",
        "title": "config.py",
        "tag": "CONFIG .ENV",
        "path": "backend/app/core/config.py (L28–L157)",
        "explain": "<strong>Quản lý biến môi trường an toàn bằng Pydantic Settings:</strong> Đọc từ file ẩn <code>backend/.env</code> (không hardcode mật khẩu DB hay JWT key vào Git!). Bắt buộc phải có <code>DATABASE_URL</code>, <code>SYNC_DATABASE_URL</code>, <code>JWT_SECRET_KEY</code> — nếu thiếu sẽ fail-fast báo lỗi rõ ngay lúc khởi động. <code>ENABLE_DEMO_ACCOUNTS = False</code> mặc định để tắt API lộ tài khoản demo.",
        "code": "# backend/app/core/config.py (L91–L143)\nclass Settings(BaseSettings):\n    PROJECT_NAME: str = \"TechZone HRM API\"\n    API_V1_STR: str = \"/api/v1\"\n\n    DATABASE_URL: str              # Bắt buộc trong .env (postgresql+asyncpg://...)\n    SYNC_DATABASE_URL: str         # Bắt buộc trong .env\n    JWT_SECRET_KEY: str            # Khóa bí mật ký JWT HS256\n    ALGORITHM: str = \"HS256\"\n    ACCESS_TOKEN_EXPIRE_MINUTES: int = 480  # 8 giờ làm việc\n    ENABLE_DEMO_ACCOUNTS: bool = False      # Tắt /auth/test-accounts trên production\n    TRUST_TRUE_CLIENT_IP: bool = False      # Bật khi chạy sau Cloudflare/Render\n\n    @field_validator(\"DATABASE_URL\", \"SYNC_DATABASE_URL\", \"JWT_SECRET_KEY\", mode=\"before\")\n    @classmethod\n    def require_security_configuration(cls, value):\n        if not isinstance(value, str) or not value.strip():\n            raise ValueError(\"Required backend setting must not be empty\")\n        return value.strip()",
        "zone": 1
      },
      {
        "id": "database.py",
        "title": "database.py",
        "tag": "BACKEND CORE",
        "path": "backend/app/core/database.py (L12–L65)",
        "explain": "<strong>Ý nghĩa khi vấn đáp:</strong> Quản lý Async Connection Pool kết nối Supabase Session Pooler (cổng 5432). Giữ <code>pool_size=3, max_overflow=0</code> tránh tràn giới hạn client của Supabase, <code>pool_pre_ping=True</code> chống kết nối chết, <code>release_connection(db)</code> trả kết nối trước khi gọi API ngoài, và <code>get_db()</code> tự động <code>rollback()</code> khi lỗi + <code>close()</code> trong <code>finally</code>.",
        "code": "# backend/app/core/database.py (L12–L65)\nengine = create_async_engine(\n    settings.DATABASE_URL,\n    echo=False, future=True,\n    pool_size=3,          # Supabase Session Pooler giới hạn client dùng chung\n    max_overflow=0,       # Không cho mở tràn kết nối khi tải tăng đột biến\n    pool_timeout=15,\n    pool_recycle=300,     # Tái tạo kết nối sau 5 phút\n    pool_pre_ping=True    # Kiểm tra kết nối còn sống trước khi cấp phát\n)\n\nAsyncSessionLocal = async_sessionmaker(\n    bind=engine, class_=AsyncSession,\n    expire_on_commit=False, autocommit=False, autoflush=False\n)\n\nasync def release_connection(db: AsyncSession) -> None:\n    \"\"\"Trả kết nối về pool sớm — không được giữ khi chờ API ngoài (AI/Cloudinary).\"\"\"\n    try:\n        await db.commit()\n    except SQLAlchemyError:\n        await db.rollback()\n\nasync def get_db() -> AsyncGenerator[AsyncSession, None]:\n    async with AsyncSessionLocal() as session:\n        try:\n            yield session\n        except Exception:\n            await session.rollback()\n            raise\n        finally:\n            await session.close()",
        "zone": 1
      },
      {
        "id": "security.py",
        "title": "security.py",
        "tag": "AUTH",
        "path": "backend/app/core/security.py (L7–L60)",
        "explain": "<strong>Ý nghĩa khi vấn đáp:</strong> Băm mật khẩu 1 chiều bằng Bcrypt kèm muối ngẫu nhiên (<code>bcrypt.gensalt()</code>) chống Rainbow Table; xác minh fail-closed (lỗi luôn trả <code>False</code>); ký JWT bằng <code>HS256</code> với <code>JWT_SECRET_KEY</code> trong <code>.env</code>, thời hạn 480 phút (8 tiếng).",
        "code": "# backend/app/core/security.py (L7–L60)\ndef verify_password(plain_password: str, hashed_password: str) -> bool:\n    try:\n        if not hashed_password or not plain_password:\n            return False\n        if hashed_password.startswith(\"$2a$\") or hashed_password.startswith(\"$2b$\"):\n            normalized = \"$2b$\" + hashed_password[4:] if hashed_password.startswith(\"$2a$\") else hashed_password\n            return bcrypt.checkpw(plain_password.encode(\"utf-8\"), normalized.encode(\"utf-8\"))\n        return plain_password == hashed_password\n    except Exception:\n        return False  # Fail-closed\n\ndef get_password_hash(password: str) -> str:\n    salt = bcrypt.gensalt()\n    return bcrypt.hashpw(password.encode(\"utf-8\"), salt).decode(\"utf-8\")\n\ndef create_access_token(subject, roles=None, expires_delta=None) -> str:\n    now = datetime.now(timezone.utc)\n    expire = now + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))\n    to_encode = {\"sub\": str(subject), \"roles\": roles or [], \"iat\": int(now.timestamp()), \"exp\": int(expire.timestamp())}\n    return jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM)",
        "zone": 3
      },
      {
        "id": "deps.py",
        "title": "deps.py",
        "tag": "RBAC & AUDIT",
        "path": "backend/app/api/deps.py (L21–L234)",
        "explain": "<strong>Cửa khẩu an ninh của toàn bộ Backend:</strong> (1) Cấm đọc <code>?token=</code> trên URL; (2) Giải mã JWT, truy vấn live <code>users</code> + kiểm tra <code>is_active</code>; (3) Cơ chế <code>staff_scope</code> đổi role <code>ADMIN → EMPLOYEE</code> ở mọi router nghiệp vụ (không còn bypass!); (4) <code>require_strict_roles</code> cho Reports; (5) <code>record_audit_log</code> lưu <code>old_values/new_values</code> dạng <code>JSONB</code> + IP từ <code>client_ip_var</code>.",
        "code": "# backend/app/api/deps.py (L21–L234)\nclient_ip_var: ContextVar[Optional[str]] = ContextVar(\"client_ip\", default=None)\n\nasync def get_current_user(request: Request, token=Depends(oauth2_scheme), db=Depends(get_db)) -> dict:\n    # Không đọc token từ query string (?token=) tránh lộ JWT trong log!\n    if not token:\n        raise HTTPException(401, \"Chưa cung cấp Access Token.\")\n    payload = decode_token(token)\n    if not payload or not payload.get(\"sub\"):\n        raise HTTPException(401, \"Token không hợp lệ hoặc đã hết hạn.\")\n\n    # Truy vấn live từ Supabase (users + employees + roles + permissions)\n    if not user_row[\"is_active\"]:\n        raise HTTPException(403, \"Tài khoản đang bị khóa.\")\n\n    # Nếu router nghiệp vụ gắn staff_scope -> hạ ADMIN xuống EMPLOYEE!\n    if getattr(request.state, \"staff_scope\", False):\n        roles = staff_roles(roles)\n\n    await release_connection(db)\n    return {**dict(user_row), \"roles\": roles, \"permissions\": permissions}\n\ndef staff_roles(roles: List[str]) -> List[str]:\n    if \"ADMIN\" not in roles:\n        return roles\n    mapped = [r for r in roles if r != \"ADMIN\"]\n    return mapped if \"EMPLOYEE\" in mapped else mapped + [\"EMPLOYEE\"]\n\ndef require_strict_roles(allowed_roles: List[str]):\n    def role_checker(current_user: dict = Depends(get_current_user)):\n        if not any(role in allowed_roles for role in current_user.get(\"roles\", [])):\n            raise HTTPException(403, f\"Yêu cầu vai trò: {', '.join(allowed_roles)}\")\n        return current_user\n    return role_checker\n\nasync def record_audit_log(db, user_id, action, entity_name, entity_id=None, old_values=None, new_values=None, ip_address=None):\n    insert_query = text(\"\"\"\n        INSERT INTO audit_logs (user_id, action, entity_name, entity_id, old_values, new_values, ip_address)\n        VALUES (:uid, :action, :entity, :eid, CAST(:old AS jsonb), CAST(:new AS jsonb), :ip);\n    \"\"\")\n    await db.execute(insert_query, {...})\n    await db.commit()",
        "zone": 3
      },
      {
        "id": "router.py",
        "title": "router.py",
        "tag": "ROUTING",
        "path": "backend/app/api/v1/router.py (L14–L63)",
        "explain": "<strong>Điểm ăn điểm phân quyền:</strong> Mọi router nghiệp vụ (<code>employees</code>, <code>contracts</code>, <code>leaves</code>, <code>payrolls</code>, <code>reports</code>, <code>ai-chatbot</code>...) đều gắn <code>dependencies=[Depends(staff_scope)]</code>. Riêng các router quản trị (<code>/users</code>, <code>/roles</code>, <code>/audit-logs</code>, <code>/admin</code>) KHÔNG gắn <code>staff_scope</code> để ADMIN toàn quyền quản trị hệ thống.",
        "code": "# backend/app/api/v1/router.py (L24–L43)\n# Router QUẢN TRỊ (giữ nguyên quyền ADMIN):\napi_router.include_router(auth.router, prefix=\"/auth\", tags=[\"Auth\"])\napi_router.include_router(users.router, prefix=\"/users\", tags=[\"Users\"])\napi_router.include_router(admin.router, prefix=\"/admin\", tags=[\"Admin\"])\napi_router.include_router(roles.router, prefix=\"/roles\", tags=[\"Roles & RBAC\"])\napi_router.include_router(audit_logs.router, prefix=\"/audit-logs\", tags=[\"Audit Logs\"])\n\n# Router NGHIỆP VỤ (gắn staff_scope -> ADMIN trở thành EMPLOYEE):\napi_router.include_router(employees.router, prefix=\"/employees\", dependencies=[Depends(staff_scope)])\napi_router.include_router(contracts.router, prefix=\"/contracts\", dependencies=[Depends(staff_scope)])\napi_router.include_router(resignations.router, prefix=\"/resignations\", dependencies=[Depends(staff_scope)])\napi_router.include_router(leaves.router, prefix=\"/leaves\", dependencies=[Depends(staff_scope)])\napi_router.include_router(payrolls.router, prefix=\"/payrolls\", dependencies=[Depends(staff_scope)])\napi_router.include_router(reports.router, prefix=\"/reports\", dependencies=[Depends(staff_scope)])",
        "zone": 3
      },
      {
        "id": "auth.py",
        "title": "auth.py",
        "tag": "AUTH API",
        "path": "backend/app/api/v1/endpoints/auth.py (L23–L460)",
        "explain": "<strong>Gồm các bảo mật hiện đại:</strong> (1) <code>UserRateLimiter(5 lần / 5 phút → HTTP 429)</code> chống dò mật khẩu; (2) <code>/change-password</code> dùng <code>SELECT ... FOR UPDATE</code> + <code>SecretStr</code>; (3) <code>/avatar</code> giải mã Base64 Data URL ≤ 5MB, upload storage và cập nhật đồng thời <code>users.avatar_url</code> + <code>employees.avatar</code> trong cùng 1 transaction.",
        "code": "# backend/app/api/v1/endpoints/auth.py\n# Chống brute-force: sai 5 lần trong 5 phút -> HTTP 429\nlogin_failures = UserRateLimiter(max_requests=5, window_seconds=300)\n\n@router.post(\"/login\", response_model=TokenResponse)\nasync def login(request: Request, db: AsyncSession = Depends(get_db)):\n    throttle_key = f\"login:{client_ip}:{username.lower()}\"\n    if login_failures.is_blocked(throttle_key):\n        raise HTTPException(429, \"Đăng nhập sai quá nhiều lần. Thử lại sau 5 phút.\")\n    # ... Kiểm tra user tồn tại, is_active=True, verify_password(Bcrypt) ...\n    login_failures.reset(throttle_key)\n    access_token = create_access_token(subject=user[\"username\"], roles=roles)\n    await record_audit_log(db, user[\"user_id\"], \"LOGIN\", \"users\", str(user[\"user_id\"]))\n    return TokenResponse(access_token=access_token, ...)\n\n@router.post(\"/avatar\")\nasync def upload_avatar_base64(body: AvatarUploadRequest, current_user=Depends(get_current_user), db=Depends(get_db)):\n    # Regex bóc tách Data URL -> base64.b64decode -> kiểm tra <= 5MB\n    avatar_url = await upload_file_to_storage(content=image_bytes, filename=filename, folder=\"avatars\")\n    await db.execute(text(\"UPDATE users SET avatar_url = :url WHERE user_id = :id;\"), {\"url\": avatar_url, \"id\": user_id})\n    if current_user.get(\"employee_id\"):\n        await db.execute(text(\"UPDATE employees SET avatar = :url WHERE employee_id = :eid;\"), {\"url\": avatar_url, \"eid\": current_user[\"employee_id\"]})\n    await db.commit()",
        "zone": 3
      },
      {
        "id": "users.py",
        "title": "users.py (Full CRUD)",
        "tag": "CRUD 5Đ",
        "path": "backend/app/api/v1/endpoints/users.py (L14–L622 • Create, Read, Update, Smart Delete)",
        "explain": "<strong>File CRUD 5 điểm quan trọng nhất của Thông:</strong> Chỉ <code>ADMIN</code> truy cập; <strong>Read</strong> (<code>GET /users</code>, <code>/linkable-employees</code> không lộ lương/CCCD); <strong>Create</strong> (<code>POST /users</code> check trùng &amp; 1-1 nhân viên, băm Bcrypt, gán 1 role); <strong>Update</strong> (<code>PUT /users/{id}</code>, khóa/mở, đổi role, reset về <code>TechZone@2026</code>); <strong>Delete</strong> (Smart Soft/Hard Delete).",
        "code": "# backend/app/api/v1/endpoints/users.py — FULL CRUD (Create / Read / Update / Smart Delete)\nDEFAULT_RESET_PASSWORD = \"TechZone@2026\"\n\n# 1. [CREATE] Tạo tài khoản mới & ràng buộc 1-1 với nhân viên (L124–L235)\n@router.post(\"\", status_code=201)\nasync def create_user(user_in: UserCreate, db=Depends(get_db), current_user=Depends(require_roles([\"ADMIN\"]))):\n    # Check trùng username / email\n    existing = (await db.execute(text(\"SELECT user_id FROM users WHERE username=:u OR email=:e\"),\n                                 {\"u\": user_in.username, \"e\": user_in.email})).first()\n    if existing: raise HTTPException(400, \"Tên đăng nhập hoặc Email đã tồn tại.\")\n    # Check 1-1: nhân viên chưa liên kết user khác\n    if user_in.employee_id and (await db.execute(text(\"SELECT 1 FROM users WHERE employee_id=:eid\"), {\"eid\": user_in.employee_id})).first():\n        raise HTTPException(400, \"Nhân viên này đã liên kết tài khoản khác.\")\n    hashed = get_password_hash(user_in.password)\n    new_u = (await db.execute(text(\"\"\"\n        INSERT INTO users (username, password_hash, email, phone, employee_id, is_active)\n        VALUES (:u, :p, :e, :ph, :eid, TRUE) RETURNING user_id, username;\n    \"\"\"), {...})).mappings().first()\n    await db.execute(text(\"INSERT INTO user_roles (user_id, role_id, assigned_by) VALUES (:uid, :rid, :by)\"), ...)\n    await db.commit()\n\n# 2. [UPDATE] Sửa email, SĐT, liên kết nhân viên, trạng thái & 1 vai trò (L238–L399)\n@router.put(\"/{user_id}\")\nasync def update_user(user_id: int, user_in: UserUpdate, db=Depends(get_db), current_user=Depends(require_roles([\"ADMIN\"]))):\n    if user_id == current_user[\"user_id\"] and user_in.is_active is False:\n        raise HTTPException(400, \"Bạn không thể tự khóa tài khoản của chính mình.\")\n    # UPDATE users SET email=..., phone=..., employee_id=..., is_active=... WHERE user_id=:id\n    # Đổi 1 role duy nhất: DELETE FROM user_roles -> INSERT INTO user_roles (chặn tự gỡ ADMIN)\n\n# 3. [DELETE] Smart Soft / Hard Delete bảo toàn lịch sử kiểm toán (L440–L515)\n@router.delete(\"/{user_id}\")\nasync def delete_user(user_id: int, db=Depends(get_db), current_user=Depends(require_roles([\"ADMIN\"]))):\n    if user_id == current_user[\"user_id\"]:\n        raise HTTPException(400, \"Bạn không thể tự xóa tài khoản của chính mình.\")\n    total_refs = sum((await db.execute(text(\"\"\"\n        SELECT (SELECT COUNT(*) FROM contracts WHERE created_by=:uid OR activated_by=:uid OR terminated_by=:uid) AS c1,\n               (SELECT COUNT(*) FROM resignation_requests WHERE created_by=:uid OR approved_by=:uid) AS c2,\n               (SELECT COUNT(*) FROM overtime_requests WHERE created_by=:uid OR reviewed_by=:uid OR cancelled_by=:uid OR revoked_by=:uid) AS c3,\n               (SELECT COUNT(*) FROM payroll_manual_adjustments WHERE edited_by=:uid) AS c4;\n    \"\"\"), {\"uid\": user_id})).mappings().first().values())\n    if total_refs > 0:\n        await db.execute(text(\"UPDATE users SET is_active = FALSE WHERE user_id = :id;\"), {\"id\": user_id})\n    else:\n        await db.execute(text(\"DELETE FROM user_roles WHERE user_id = :id;\"), {\"id\": user_id})\n        await db.execute(text(\"DELETE FROM users WHERE user_id = :id;\"), {\"id\": user_id})\n    await db.commit()",
        "zone": 4
      },
      {
        "id": "audit_logs.py",
        "title": "audit_logs.py",
        "tag": "AUDIT & SEARCH",
        "path": "backend/app/api/v1/endpoints/audit_logs.py (L34–L140)",
        "explain": "<strong>Tra cứu &amp; lọc phân trang Nhật ký thanh tra (Chỉ ADMIN):</strong> Xây dựng mệnh đề <code>WHERE</code> động an toàn bằng Bind Parameters (lọc <code>action</code>, <code>entity_name</code>, khoảng ngày <code>start_date</code>/<code>end_date</code> chuẩn kiểu <code>Optional[date]</code> từ commit <code>0813ceb</code>), đếm tổng + phân trang <code>LIMIT :limit OFFSET :offset</code>.",
        "code": "# backend/app/api/v1/endpoints/audit_logs.py (L40–L108)\n@router.get(\"\", response_model=AuditLogResponse)\nasync def get_audit_logs(page: int = 1, page_size: Optional[int] = None,\n                         action: Optional[str] = None, entity_name: Optional[str] = None,\n                         start_date: Optional[date] = None, end_date: Optional[date] = None,\n                         db=Depends(get_db), current_user=Depends(require_roles([\"ADMIN\"]))):\n    where_clauses, params = [], {}\n    if action:      where_clauses.append(\"a.action = :action\");           params[\"action\"] = action\n    if entity_name: where_clauses.append(\"a.entity_name = :entity_name\"); params[\"entity_name\"] = entity_name\n    if start_date:  where_clauses.append(\"DATE(a.created_at) >= :sd\");    params[\"sd\"] = start_date\n    if end_date:    where_clauses.append(\"DATE(a.created_at) <= :ed\");    params[\"ed\"] = end_date\n    where_sql = \" AND \".join(where_clauses) if where_clauses else \"1=1\"\n    # SELECT a.*, u.username FROM audit_logs a LEFT JOIN users u ... ORDER BY a.log_id DESC LIMIT :limit OFFSET :offset",
        "zone": 4
      },
      {
        "id": "payrolls.py",
        "title": "payrolls.py",
        "tag": "PAYROLL & MOD-07",
        "path": "backend/app/api/v1/endpoints/payrolls.py (L54, L609, L1138–L1450, L3153)",
        "explain": "<strong>Phần nền tảng Thông đóng góp trong Payroll:</strong> (1) Khóa phân tán <code>pg_advisory_xact_lock</code> chống 2 HR bấm chốt lương cùng lúc; (2) Gọi Stored Procedure <code>sp_generate_monthly_payroll</code> bẻ 12 cấu phần lương; (3) CRUD Dự án &amp; Thành viên hưởng phụ cấp dự án (MOD-07); (4) Đọc lương thực nhận thành chữ tiếng Việt (<code>currency_to_vietnamese_words</code>) cho phiếu lương A4.",
        "code": "# backend/app/api/v1/endpoints/payrolls.py (Các phần cốt lõi Thông xây nền)\n# 1. Khóa phân tán chống chạy chốt lương đồng thời cho cùng 1 kỳ (L54)\nawait db.execute(text(\"SELECT pg_advisory_xact_lock(hashtext(:key))\"), {\"key\": f\"payroll:{period}\"})\n\n# 2. Kích hoạt Stored Procedure tính 12 cấu phần lương toàn chuỗi (L609)\nawait db.execute(text(\"CALL sp_generate_monthly_payroll(:period, :hr_id, :eid)\"),\n                 {\"period\": period, \"hr_id\": hr_id, \"eid\": employee_id})\n\n# 3. Đọc số tiền thực nhận thành chữ tiếng Việt trên Phiếu lương A4 (L3153)\nnet_in_words = currency_to_vietnamese_words(float(row[\"net_salary\"] or 0))\n\n# 4. CRUD Dự án mở rộng điểm bán & Phụ cấp dự án (MOD-07, L1138–L1450):\n# - GET/POST/PUT/DELETE /api/v1/payrolls/projects\n# - POST/PUT/DELETE     /api/v1/payrolls/projects/{id}/members",
        "zone": 6
      },
      {
        "id": "resignations.py",
        "title": "resignations.py",
        "tag": "AUTO LOCK",
        "path": "backend/app/api/v1/endpoints/resignations.py (L511–L529 & L610–L643)",
        "explain": "<strong>Nghiệp vụ tự động khóa tài khoản khi nghỉ việc:</strong> Ngay khi đơn thôi việc được duyệt có hiệu lực hoặc bấm Hoàn tất thủ tục bàn giao, backend tự động vô hiệu hóa tài khoản <code>users.is_active = FALSE</code> và ghi <code>audit_logs</code>.",
        "code": "# backend/app/api/v1/endpoints/resignations.py (L511–L529)\n# Tự động vô hiệu hóa tài khoản đăng nhập khi nhân viên nghỉ việc\nuser_res = await db.execute(text(\"\"\"\n    UPDATE users\n    SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP\n    WHERE employee_id = :eid\n    RETURNING user_id, username;\n\"\"\"), {\"eid\": resignation[\"employee_id\"]})\n\nlocked_u = user_res.mappings().first()\nif locked_u:\n    await record_audit_log(\n        db=db, user_id=user_id,\n        action=\"DEACTIVATE_USER_ON_RESIGNATION\",\n        entity_name=\"users\", entity_id=str(locked_u[\"user_id\"]),\n        old_values={\"is_active\": True},\n        new_values={\"is_active\": False, \"reason\": f\"Thôi việc hiệu lực ngay theo đơn #{resignation_id}\"}\n    )",
        "zone": 4
      },
      {
        "id": "reports.py",
        "title": "reports.py",
        "tag": "REPORTS & TCOW",
        "path": "backend/app/api/v1/endpoints/reports.py (2.236 dòng • 16 Endpoints)",
        "explain": "<strong>Trái tim phân hệ Báo cáo của Thông (cập nhật <code>fc218b4</code>):</strong> (1) Tách <code>_dashboard_stats</code> &amp; thêm <code>GET /reports/branch-dashboard-stats</code> (<code>STORE_MANAGER</code>, <code>branch_only=True</code>); (2) <code>LEFT JOIN LATERAL</code> lấy 1 hợp đồng ưu tiên; (3) Tính <strong>TCOW = Gross + 23.5% DN đóng</strong> &amp; cảnh báo ≥ 95%; (4) <code>get_headcount_trend</code> tối ưu thành 1 câu SQL CTE (<code>generate_series</code> + <code>FILTER</code>) hết N+1; (5) 3 API Ma trận Quý/Năm.",
        "code": "# backend/app/api/v1/endpoints/reports.py (L36–L88, L710–L920, L1239–L1285)\n# 1. Endpoint Dashboard riêng cho Cửa hàng trưởng (commit fc218b4)\n@router.get(\"/branch-dashboard-stats\")\nasync def get_branch_dashboard_stats(\n    period: Optional[str] = Query(None),\n    current_user: dict = Depends(require_strict_roles([\"STORE_MANAGER\"])),\n    db: AsyncSession = Depends(get_db),\n):\n    return await _dashboard_stats(period, None, current_user, db, branch_only=True)\n\n# 2. Server-side Data Scoping & LEFT JOIN LATERAL hợp đồng ưu tiên (ACTIVE -> TERMINATED)\nif \"STORE_MANAGER\" in user_roles and not any(r in (\"DIRECTOR\", \"HR_MANAGER\") for r in user_roles):\n    store_id = current_user.get(\"store_id\")  # Luôn ghi đè từ DB/JWT, không tin URL client!\n\n# 3. Single-query CTE cho get_headcount_trend (bỏ vòng lặp N+1 từng tháng)\nWITH bounds AS (...),\nmonths AS (SELECT generate_series(min_m, max_m, interval '1 month')::date AS month_start FROM bounds)\nSELECT to_char(m.month_start, 'YYYY-MM') AS period,\n       count(*) FILTER (WHERE e.join_date >= m.month_start AND ...) AS hired,\n       count(*) FILTER (WHERE e.termination_date >= m.month_start AND ...) AS resigned,\n       count(*) FILTER (WHERE e.join_date <= month_end AND ...) AS active_total\nFROM months m LEFT JOIN employees e ON true GROUP BY m.month_start ORDER BY m.month_start\n\n# 4. Tính TCOW = Gross + 23.5% DN đóng (17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ) & 3 API /matrix/*",
        "zone": 5
      },
      {
        "id": "excel_exporter.py",
        "title": "excel_exporter.py",
        "tag": "EXCEL EXPORT",
        "path": "backend/app/core/excel_exporter.py (L6–L422 • Commit 944d3c4)",
        "explain": "<strong>Xuất Excel chuyên nghiệp bằng OpenPyXL:</strong> Hỗ trợ xuất 1 sheet (<code>create_styled_excel</code>) và đa sheet (<code>create_multisheet_excel</code>), auto-fit độ rộng cột, freeze panes, format <code>#,##0 \"đ\"</code>, tổng cộng viền kép. Cập nhật <code>944d3c4</code> bổ sung <code>editable_keys</code> (<code>EDITABLE_HEADER_FILL</code>), <code>protect_readonly</code> (khóa ô readonly bằng <code>ws.protection.sheet = True</code>) và sheet metadata <code>_TZ_META</code> (<code>veryHidden</code>).",
        "code": "# backend/app/core/excel_exporter.py (L46–L230 & L239–L422)\ndef create_styled_excel(..., sheet_name=\"Báo cáo\", editable_keys=None, protect_readonly=False, ...):\n    # Hỗ trợ xuất template Export -> Sửa -> Import:\n    # - Cột thuộc editable_keys tô màu EDITABLE_HEADER_FILL & Protection(locked=False)\n    # - protect_readonly=True: khóa toàn bộ ô chỉ đọc & bật ws.protection.sheet = True\n    # - Ghi metadata kiểm tra toàn vẹn vào sheet \"_TZ_META\" (sheet_state = \"veryHidden\")\n\ndef create_multisheet_excel(sheets: List[Dict[str, Any]], company_name: Optional[str] = None) -> io.BytesIO:\n    wb = Workbook()\n    for s in sheets:\n        ws = wb.create_sheet(title=s[\"sheet_name\"][:30])\n        # Header công ty, tiêu đề in hoa, format '#,##0 \"đ\"', DOUBLE_BOTTOM_BORDER & freeze_panes\n    output = io.BytesIO()\n    wb.save(output)\n    output.seek(0)\n    return output",
        "zone": 5
      },
      {
        "id": "vietnamese_number.py",
        "title": "vietnamese_number.py",
        "tag": "PAYSLIP A4",
        "path": "backend/app/core/vietnamese_number.py (L3–L69)",
        "explain": "<strong>Thuật toán đọc tiền thành chữ tiếng Việt chuẩn kế toán:</strong> Tách số thành từng cụm 3 chữ số (nghìn, triệu, tỷ), xử lý chính xác các quy tắc ngữ âm khó như \"mốt\" (21), \"lăm\" (15, 25), \"lẻ\" (105) để in dòng <em>\"Bằng chữ: ...\"</em> trên phiếu lương A4.",
        "code": "# backend/app/core/vietnamese_number.py (L6–L37)\ndef _read_three_digits(n: int, show_zero_hundred: bool = False) -> str:\n    hundred, ten, unit = n // 100, (n % 100) // 10, n % 10\n    res = []\n    if hundred > 0 or show_zero_hundred:\n        res.append(f\"{DIGIT_NAMES[hundred]} trăm\")\n    if ten > 1:\n        res.append(f\"{DIGIT_NAMES[ten]} mươi\")\n        if unit == 1: res.append(\"mốt\")\n        elif unit == 5: res.append(\"lăm\")\n        elif unit > 0: res.append(DIGIT_NAMES[unit])\n    elif ten == 1:\n        res.append(\"mười\")\n        if unit == 5: res.append(\"lăm\")\n        elif unit > 0: res.append(DIGIT_NAMES[unit])\n    elif ten == 0 and (hundred > 0 or show_zero_hundred) and unit > 0:\n        res.append(f\"lẻ {DIGIT_NAMES[unit]}\")\n    return \" \".join(res)",
        "zone": 6
      },
      {
        "id": "ReportsPage.tsx",
        "title": "ReportsPage.tsx",
        "tag": "FRONTEND UI",
        "path": "frontend-web/src/pages/ReportsPage.tsx (3.364 dòng • Commit fc218b4)",
        "explain": "<strong>Màn hình điều hành trọng điểm (4 Tabs + Main-Subform + Lazy-Load theo Tab):</strong> Từ commit <code>fc218b4</code>, bỏ cache/prefetch toàn cục cũ; dùng <code>scope</code> memoized theo <code>[period, selectedStoreId, user?.user_id]</code> và <code>loadReports</code> chỉ tải endpoint của <code>activeTab</code> đang mở (giữ gọn cho pool 3 slot DB). Vẫn giữ RAM cache <code>payrollsCacheRef</code> mở Subform 0ms, <code>isChartAnimated</code> (900ms) và <code>CHART_COLORS</code> dùng CSS vars.",
        "code": "// frontend-web/src/pages/ReportsPage.tsx (L661–L794 — Commit fc218b4)\nconst scope = useMemo(\n  () => ({ values: {} as Partial<ReportsData> }),\n  [period, selectedStoreId, user?.user_id],\n)\n\nuseEffect(() => {\n  let live = true\n  const load = async <K extends keyof ReportsData>(key: K, fetchData: () => Promise<ReportsData[K]>, fallback: ReportsData[K]) => {\n    if (key in scope.values) return // Đã tải trong scope hiện tại -> bỏ qua!\n    ...\n  }\n  if (activeTab === 'demographics') { /* load monthlyStatusFull, demographics, headcountTrend */ }\n  if (activeTab === 'payroll')      { /* load payrollTrend */ }\n  if (activeTab === 'attendance' || isPrintModalOpen) { /* load leaveSummary */ }\n  return () => { live = false }\n}, [activeTab, isPrintModalOpen, period, scope, selectedStoreId])",
        "zone": 5
      },
      {
        "id": "AdvancedSearchModal.tsx",
        "title": "AdvancedSearchModal.tsx",
        "tag": "QUERY BUILDER",
        "path": "frontend-web/src/components/common/AdvancedSearchModal.tsx (L1, L93–L182)",
        "explain": "<strong>Động cơ Tìm kiếm nâng cao (Yêu cầu #5 của cô):</strong> Hỗ trợ 4 kiểu dữ liệu (<code>number</code>, <code>date</code> — nâng cấp dùng <code>&lt;DatePicker editable /&gt;</code> từ <code>0813ceb</code>, <code>string</code>, <code>select</code>), 10 toán tử quan hệ (<code>=, !=, &gt;, &lt;, &gt;=, &lt;=, CONTAINS...</code>), cờ phủ định <code>isNot</code> (NOT) và nối logic <code>AND / OR</code> từ trái sang phải.",
        "code": "// frontend-web/src/components/common/AdvancedSearchModal.tsx (L93–L182)\nexport function evaluateAdvancedSearch<T>(item: T, conditions: SearchCondition[], fieldsConfig: SearchFieldConfig[]): boolean {\n  const valid = conditions.filter(c => String(c.value ?? '').trim() !== '');\n  if (!valid.length) return true;\n  const fieldMap = new Map(fieldsConfig.map(f => [f.key, f]));\n\n  const evaluateSingle = (cond: SearchCondition): boolean => {\n    const type = fieldMap.get(cond.fieldKey)?.type || 'string';\n    const rawVal = (item as any)[cond.fieldKey];\n    let res = false;\n    if (type === 'number') {\n      const a = Number(rawVal), b = Number(cond.value);\n      res = cond.operator === '>' ? a > b : cond.operator === '>=' ? a >= b\n          : cond.operator === '<' ? a < b : cond.operator === '<=' ? a <= b\n          : cond.operator === '!=' ? a !== b : a === b;\n    } else { /* date / string CONTAINS, STARTS_WITH... */ }\n    return cond.isNot ? !res : res; // Phép toán NOT phủ định\n  };\n\n  let finalResult = evaluateSingle(valid[0]);\n  for (let i = 1; i < valid.length; i++) {\n    const cur = evaluateSingle(valid[i]);\n    finalResult = valid[i].logic === 'OR' ? (finalResult || cur) : (finalResult && cur);\n  }\n  return finalResult;\n}",
        "zone": 5
      },
      {
        "id": "UserAccessPage.tsx",
        "title": "UserAccessPage.tsx",
        "tag": "ADMIN UI",
        "path": "frontend-web/src/pages/UserAccessPage.tsx (L39–L70, L312–L430 • Commit 2e02759)",
        "explain": "<strong>Màn hình quản trị tài khoản (Chỉ ADMIN):</strong> Gọi song song <code>userApi.getAll()</code>, <code>roleApi.getAll()</code>, <code>userApi.getLinkableEmployees()</code>; xác nhận mật khẩu real-time + Eye/EyeOff; phím <code>Escape</code> đóng modal; và <code>overlayMouseDownTargetRef</code> chống đóng nhầm khi bôi đen chữ kéo ra ngoài.",
        "code": "// frontend-web/src/pages/UserAccessPage.tsx (L44–L70 — Commit 2e02759)\nconst overlayMouseDownTargetRef = useRef<EventTarget | null>(null)\n\nconst handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {\n  overlayMouseDownTargetRef.current = e.target\n}\n\nconst handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {\n  // Chỉ đóng modal khi CẢ mousedown VÀ click đều diễn ra trên chính backdrop!\n  // Tránh đóng nhầm khi bôi đen chữ trong modal rồi thả chuột ra ngoài.\n  if (e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget) {\n    setActiveModal(null)\n  }\n  overlayMouseDownTargetRef.current = null\n}\n\n// Đóng modal khi nhấn Escape\nuseEffect(() => {\n  if (!activeModal) return\n  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveModal(null) }\n  document.addEventListener('keydown', onKey)\n  return () => document.removeEventListener('keydown', onKey)\n}, [activeModal])",
        "zone": 4
      },
      {
        "id": "AccountPage.tsx",
        "title": "AccountPage.tsx",
        "tag": "PROFILE UI",
        "path": "frontend-web/src/pages/AccountPage.tsx (L38–L165)",
        "explain": "<strong>Trang hồ sơ cá nhân 4 Tabs:</strong> Tổng quan, Ảnh đại diện (kéo thả + preview bằng <code>FileReader.readAsDataURL()</code>), Bảo mật (đổi mật khẩu), Ca làm việc. Upload avatar xong gọi <code>await refreshUser()</code> từ <code>AuthContext.tsx</code> giúp Topbar &amp; Sidebar đổi ảnh ngay trong 0.1s không cần F5.",
        "code": "// frontend-web/src/pages/AccountPage.tsx (L113–L165)\nconst { refreshUser } = useAuth()\n\nconst handleFileChange = (file: File) => {\n  if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) return\n  const reader = new FileReader()\n  reader.onload = (e) => setAvatarPreview(String(e.target?.result || ''))\n  reader.readAsDataURL(file) // Đọc ảnh thành Base64 Data URL để preview & gửi API\n}\n\nconst handleSaveAvatar = async () => {\n  await authApi.uploadAvatarBase64(avatarPreview) // Đồng bộ users + employees\n  await refreshUser() // Gọi lại GET /auth/me -> Topbar & Sidebar cập nhật tức thì!\n}",
        "zone": 4
      },
      {
        "id": "api.ts",
        "title": "services/api.ts",
        "tag": "API CLIENT",
        "path": "frontend-web/src/services/api.ts (L225–L240, L1054–L1090)",
        "explain": "<strong>Cầu nối HTTP Client giữa React và FastAPI:</strong> Tự động gắn Header <code>Authorization: Bearer &lt;JWT&gt;</code> cho mọi request JSON và cả <code>getBlob()</code> khi xuất Excel (đã xóa bỏ truyền <code>?token=</code> trên URL từ commit <code>1ce044a</code>). Chứa đầy đủ <code>authApi</code>, <code>userApi</code> (CRUD 5 điểm), và <code>reportApi</code> (16 endpoints + 3 Ma trận Quý/Năm).",
        "code": "// frontend-web/src/services/api.ts (L225–L240 & reportApi)\nasync getBlob(endpoint: string, params?: Record<string, any>): Promise<Blob> {\n  const headers: Record<string, string> = {};\n  const token = tokenService.get();\n  if (token && token !== 'null' && token !== 'undefined') {\n    headers['Authorization'] = `Bearer ${token}`; // Gửi qua Header, KHÔNG dùng ?token=\n  }\n  const response = await fetch(this.buildUrl(endpoint, params), { method: 'GET', headers });\n  if (!response.ok) throw new Error('Xuất file thất bại');\n  return response.blob();\n}\n\nexport const reportApi = {\n  exportOverviewExcel: (period?: string, storeId?: number) =>\n    api.getBlob('/reports/export/overview/excel', { period, store_id: storeId }),\n  getQuarterlyPayrollMatrix: (year: number, storeId?: number) =>\n    api.get('/reports/matrix/quarterly-payroll', { year, store_id: storeId }),\n  getPayrollMatrixByStore: (year: number) => api.get('/reports/matrix/by-store', { year }),\n  getPayrollMatrixByEmployee: (year: number) => api.get('/reports/matrix/by-employee', { year }),\n};",
        "zone": 1
      },
      {
        "id": "AuthContext.tsx",
        "title": "AuthContext.tsx",
        "tag": "GLOBAL STATE",
        "path": "frontend-web/src/contexts/AuthContext.tsx (L34–L157)",
        "explain": "<strong>Quản lý trạng thái đăng nhập toàn ứng dụng:</strong> (1) Kiểm tra 2 cổng tách biệt: <code>ADMIN</code> chỉ được đăng nhập tại <code>/admin/login</code>, nhân sự nghiệp vụ đăng nhập tại <code>/login</code>; (2) Tự xác thực lại token qua <code>authApi.getMe()</code> khi tải trang; (3) Cung cấp <code>refreshUser()</code> để đồng bộ Avatar &amp; hồ sơ lên Topbar/Sidebar ngay lập tức.",
        "code": "// frontend-web/src/contexts/AuthContext.tsx (L85–L156)\nconst login = useCallback(async (username: string, password: string, portal: 'staff' | 'admin' = 'staff') => {\n  const response = await authApi.login(username, password);\n  // Tách 2 cổng đăng nhập riêng biệt:\n  const isAdminAccount = response.roles.includes('ADMIN');\n  if (portal === 'admin' && !isAdminAccount) throw new Error('Không có quyền quản trị hệ thống.');\n  if (portal === 'staff' && isAdminAccount) throw new Error('ADMIN vui lòng đăng nhập tại /admin/login.');\n  setUser({ ...response });\n}, []);\n\nconst refreshUser = useCallback(async () => {\n  const profile = await authApi.getMe(); // Lấy dữ liệu mới nhất từ Backend\n  setUser(profile);                      // Cập nhật React Context -> Topbar & Sidebar đổi ngay\n  userService.set(profile);              // Lưu LocalStorage\n}, []);",
        "zone": 3
      },
      {
        "id": "EmployeeSearchSelect.tsx",
        "title": "EmployeeSearchSelect.tsx",
        "tag": "CRUD UI COMPONENT",
        "path": "frontend-web/src/components/common/EmployeeSearchSelect.tsx (L59–L109)",
        "explain": "<strong>Dropdown chọn nhân viên thông minh (hỗ trợ CRUD User 1-1):</strong> (1) Tìm kiếm thời gian thực <strong>cả có dấu và không dấu tiếng Việt</strong> nhờ <code>normalize(\"NFD\").replace(/\\p{M}/gu, \"\")</code>; (2) Render popover bằng <code>createPortal</code> nổi ra ngoài modal không bị cắt <code>overflow: hidden</code>; (3) Disable các nhân viên đã gắn tài khoản để giữ ràng buộc 1-1 ngay từ giao diện.",
        "code": "// frontend-web/src/components/common/EmployeeSearchSelect.tsx (L70–L89)\nconst filteredEmployees = useMemo(() => {\n  if (!searchTerm.trim()) return employees\n  const normalize = (val: unknown) =>\n    String(val ?? '').normalize('NFD').replace(/\\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase().trim()\n  const term = normalize(searchTerm)\n  return employees.filter(emp =>\n    normalize(emp.full_name).includes(term) ||\n    normalize(emp.employee_code).includes(term) ||\n    normalize(emp.store_name).includes(term) ||\n    String(emp.phone || '').includes(term)\n  )\n}, [employees, searchTerm])",
        "zone": 4
      },
      {
        "id": "Sidebar_Topbar",
        "title": "Sidebar & Topbar.tsx",
        "tag": "LAYOUT & NAVIGATION",
        "path": "frontend-web/src/components/layout/Sidebar.tsx & Topbar.tsx (Commit fc218b4)",
        "explain": "<strong>Kiến trúc điều hướng phân quyền &amp; đồng bộ hồ sơ tức thì:</strong> (1) Menu được tạo động theo vai trò qua <code>navigationForUser(user)</code> và ghi nhớ bằng <code>userKey</code> trong <code>useMemo</code>; (2) Avatar &amp; họ tên đọc từ <code>AuthContext</code> nên khi upload ảnh mới ở <code>AccountPage</code> sẽ cập nhật ngay; (3) Sau commit <code>fc218b4</code>, bỏ hover-prefetch cũ ở Sidebar để trang <code>ReportsPage.tsx</code> tự lazy-load gọn theo từng Tab.",
        "code": "// frontend-web/src/components/layout/Sidebar.tsx (L33–L35 & L196–L222)\nconst userKey = `${user?.user_id || ''}-${(user?.roles || []).join(',')}-${user?.employee_id || ''}-${user?.store_id || ''}`\nconst navItems = useMemo<NavItemConfig[]>(() => navigationForUser(user), [userKey])\n\n// Mục menu điều hướng chuẩn Accessibility (aria-current & Enter/Space):\n<div\n  key={item.id}\n  className={`nav-item ${isActive ? 'active' : ''}`}\n  onClick={() => handleNavigate(item.path)}\n  onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') handleNavigate(item.path) }}\n  role=\"link\" tabIndex={0}\n  aria-current={location.pathname === item.path ? 'page' : undefined}\n>\n  {Icons[item.icon]}\n  {!collapsed && <span className=\"nav-item-label\">{item.label}</span>}\n</div>",
        "zone": 1
      },
      {
        "id": "types_index.ts",
        "title": "types/index.ts",
        "tag": "TYPESCRIPT TYPES",
        "path": "frontend-web/src/types/index.ts (L890–L1020 • Commits 8eab8a7 & 1ce044a)",
        "explain": "<strong>Định nghĩa hợp đồng kiểu dữ liệu (Type Safety) giữa Backend &amp; Frontend:</strong> Định nghĩa chặt chẽ các Interface cho <code>User</code>, <code>UserCreate</code>, <code>DemographicsReportData</code> (gồm cả <code>summary</code>), <code>HRStatusReportData</code> (<code>working_staff</code>, <code>on_leave_staff</code>, <code>new_hire_staff</code>) và <code>by_store</code> giúp TypeScript bắt lỗi sai tên trường ngay lúc build.",
        "code": "// frontend-web/src/types/index.ts (L893–L1012)\nexport interface DemographicsReportData {\n  total_employees?: number;\n  summary?: {\n    total_employees: number; avg_basic_salary: number;\n    min_basic_salary: number; max_basic_salary: number;\n    avg_seniority_years: number; top_education: string;\n  };\n  education: Array<{ education_level: string; total: number; percent?: number }>;\n  salary_range: Array<{ salary_range: string; total: number; percent?: number }>;\n  seniority: Array<{ seniority_group: string; total: number; percent?: number }>;\n  details?: any[];\n}",
        "zone": 1
      }
    ],
    "zones": [
      {
        "id": 0,
        "code": "NHÀ RIÊNG",
        "name": "Phòng Của Thông",
        "isIndoor": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "MỞ MÀN • 14 NGÀY TRƯỚC GIỜ G TUẦN 15",
          "crisis": "Buổi chấm đồ án SGU TechZone HRM sắp đến (mỗi thành viên 1 laptop ngồi hàng ngang, chạy DB Local trực tiếp). 6 Thực Thể Lỗi Hệ Thống đã xuất hiện trên 6 phân hệ trọng yếu.",
          "whyWild": "Chuẩn bị kỹ hành trang trong phòng: soi lại Laptop (Kho Code & DB ERD) và nhận Trà Sữa từ Mẹ.",
          "whyBoss": "Bước ra cửa gặp Giáo Sư FastAPI để chính thức bước vào chương trình huấn luyện vấn đáp 1 kèm 1."
        },
        "theme": {
          "grass": "#eab676",
          "grass2": "#eab676",
          "grassHi": "#f5cca0",
          "grassSh": "#c88c4b",
          "path": "#eab676",
          "pathBorder": "#c88c4b",
          "tree": "#78350f",
          "treeTop": "#92400e",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e293b",
          "skyBot": "#334155",
          "ground": "#eab676"
        },
        "map": [
          "WWIIWWWWWIIWWW",
          "WBS..KK..V..PW",
          "W............W",
          "W............W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W............W",
          "W.P........P.W",
          "W............W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 6
        },
        "warps": [
          {
            "x": 6,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_0_mom",
            "name": "Mẹ Thông",
            "x": 9,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#92400e",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#334155",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Dậy rồi hả Thông! Sắp tới tuần 15 bảo vệ đồ án SGU TechZone HRM rồi đó. Giáo Sư FastAPI đang đứng đợi con ngay trước cửa nhà kìa! Mẹ pha sẵn cho con ly Trà Sữa mang theo nè!",
            "knowledgeTitle": "Hành Trang Xuất Phát (Phòng Của Thông)",
            "knowledgeHtml": "\n          • <strong>Bàn học &amp; Laptop (góc trên):</strong> Tương tác để mở thẳng <strong>📚 Kho Code Thực Tế &amp; Sơ Đồ DB ERD</strong> bất kỳ lúc nào!<br>\n          • <strong>Bước ra thảm đỏ phía dưới</strong> để ra <strong>Làng Khởi Đầu SGU</strong> gặp <strong>Giáo Sư FastAPI</strong>!<br>\n          • <strong>Thể thức chấm thật tuần 15:</strong> Mỗi thành viên mang <strong>1 laptop ngồi thành 1 hàng</strong>, cài sẵn <strong>DB Local</strong> trước khi vào phòng!",
            "giftHeal": true
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 99,
        "code": "PHÒNG THI",
        "name": "Phòng Thi Thử Vấn Đáp SGU",
        "isIndoor": true,
        "isClassroom": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "PHÒNG THI THỬ • MÔ PHỎNG BẢO VỆ ĐỒ ÁN TUẦN 15",
          "crisis": "Không gian lớp học bảo vệ thực tế: hàng ngang 4 bàn laptop DB Local, bảng xanh và Cô Giáo Chấm Đồ Án trực tiếp vấn đáp theo Gói Deal (50% / 70% / 100%), Gói Challenge và Viết Code Tay được AI Groq chấm trực tiếp!",
          "whyWild": "Xem lại Bảng Quy Trình (góc phải trên) hoặc ngồi vào bàn laptop chuẩn bị tâm lý.",
          "whyBoss": "Tiến lên bục giảng nói chuyện với Cô Giáo Chấm Đồ Án để bắt đầu bài thi thử!"
        },
        "theme": {
          "grass": "#e7e5e4",
          "grass2": "#e7e5e4",
          "grassHi": "#f5f5f4",
          "grassSh": "#d6d3d1",
          "path": "#e7e5e4",
          "pathBorder": "#a8a29e",
          "tree": "#065f46",
          "treeTop": "#059669",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e3a8a",
          "skyBot": "#3b82f6",
          "ground": "#e7e5e4"
        },
        "map": [
          "WWIICCCCCCCCIIWW",
          "WP............SW",
          "W....MM.......PW",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "WP.....EE.....PW",
          "WWWWWWWEEWWWWWWW"
        ],
        "spawn": {
          "x": 7,
          "y": 9
        },
        "warps": [
          {
            "x": 7,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 8,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_exam_teacher",
            "name": "Cô Giáo Chấm Đồ Án",
            "x": 8,
            "y": 2,
            "isExamTeacher": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "longHair": true,
              "coat": "#be123c",
              "coatSh": "#881337",
              "coatHi": "#fb7185",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào em! Đã tải sẵn DB Local xuống máy và sẵn sàng vào bàn kiểm tra vấn đáp thử đồ án SGU TechZone HRM chưa?",
            "knowledgeTitle": "Quy Trình Chấm Đồ Án Thực Tế (vandap.html)",
            "knowledgeHtml": "• <strong>Gói Deal (50% / 70% / 100%):</strong> 12 câu hỏi (mốc tối đa 12 điểm chia theo %).<br>• <strong>Gói Challenge:</strong> Nâng mức điểm sau Deal (được quyền từ chối không mất điểm!).<br>• <strong>Viết Code Tay:</strong> Hoàn thành vấn đáp sẽ code tay phần vừa trả lời và chấm trực tiếp bằng AI Groq!"
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 98,
        "code": "PET SHOP",
        "name": "Cửa Hàng Thú Cưng SGU",
        "badgeName": "",
        "isIndoor": true,
        "isPetShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🐾 CỬA HÀNG THÚ CƯNG SGU (ZONE 2)",
          "crisis": "Không gian ấm cúng trưng bày 5 bé thú cưng pixel 16-bit: Mèo Trắng, Mèo Đen, Chó Trắng, Chó Đen và Chim Vàng Anh (đậu lên vai khi bạn đứng yên!).",
          "whyWild": "Nhấn vào Cô Chủ Pet Shop hoặc các chuồng thú cưng / quầy lễ tân để nhận nuôi (500 Xu/bé)!",
          "whyBoss": "Sau khi nhận nuôi, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Pet bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#fef3c7",
          "grass2": "#fde68a",
          "grassHi": "#fffbeb",
          "grassSh": "#fcd34d",
          "path": "#fef3c7",
          "pathBorder": "#14b8a6",
          "tree": "#0f766e",
          "treeTop": "#14b8a6",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#0f766e",
          "skyBot": "#2dd4bf",
          "ground": "#fef3c7"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.AA......BB.W",
          "W............W",
          "W....CCCC....W",
          "W.T..CCCC.GG.W",
          "W............W",
          "W.......P....W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_petshop_owner",
            "name": "Cô Chủ Pet Shop",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isPetShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#92400e",
              "hairHi": "#f59e0b",
              "longHair": true,
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#064e3b",
              "boots": "#0f172a",
              "accent": "#fef08a"
            },
            "intro": "Chào mừng đến Cửa Hàng Thú Cưng SGU! Tất cả các bé Mèo, Cún và Chim Vàng Anh (đậu vai) đều đồng giá 500 Xu nhé!",
            "knowledgeTitle": "Cửa Hàng Thú Cưng SGU",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 97,
        "code": "AURA SHOP",
        "name": "Tiệm Hào Quang 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isAuraShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "✨ TIỆM HÀO QUANG 16-BIT (ZONE 3)",
          "crisis": "Không gian huyền bí trưng bày 6 loại Hào Quang tỏa sáng bao bọc toàn thân nhân vật (250–500 Xu) kèm bóng mờ chuyển động trùng màu cực ngầu!",
          "whyWild": "Nhấn vào Pháp Sư Hào Quang, quầy pha lê hoặc bất kỳ bệ trưng bày hào quang (1–6) nào để xem trước trực tiếp & mua!",
          "whyBoss": "Sau khi sở hữu, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Hào Quang bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#1e1b4b",
          "grass2": "#312e81",
          "grassHi": "#4c1d95",
          "grassSh": "#0f172a",
          "path": "#312e81",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#090617",
          "skyBot": "#4c1d95",
          "ground": "#1e1b4b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........4.W",
          "W....CCCC....W",
          "W.2..CCCC..5.W",
          "W....CCCC....W",
          "W.3........6.W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_aurashop_master",
            "name": "Pháp Sư Hào Quang",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isAuraShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#e9d5ff",
              "hairHi": "#ffffff",
              "longHair": true,
              "coat": "#6d28d9",
              "coatSh": "#4c1d95",
              "coatHi": "#c084fc",
              "pants": "#1e1b4b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào mừng tới Tiệm Hào Quang 16-Bit! Hãy dạo quanh 6 bệ pha lê trưng bày hoặc chọn mua hào quang bao bọc toàn thân (chỉ 250–500 Xu) nhé!",
            "knowledgeTitle": "Tiệm Hào Quang 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 96,
        "code": "MOUNT SHOP",
        "name": "Tiệm Phương Tiện 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isMountShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🛹 TIỆM PHƯƠNG TIỆN & THÚ CƯỠI 16-BIT (ZONE 4)",
          "crisis": "Gara độ xe pixel trưng bày 4 phương tiện siêu ngầu: Ván Trượt Skateboard, Xe Đạp SGU, Cân Đẩu Vân và Đĩa Bay Mini (+25% đến +40% tốc độ chạy)!",
          "whyWild": "Nhấn vào Kỹ Sư Độ Xe, quầy gara hoặc 4 bệ trưng bày xe (1–4) để xem trước & mua (300–600 Xu)!",
          "whyBoss": "Sau khi mua, mở 🎒 Túi Đồ (phím B) để lên xe / cất xe bất cứ lúc nào — cả phòng đều thấy bạn lướt vèo vèo!"
        },
        "theme": {
          "grass": "#1e293b",
          "grass2": "#334155",
          "grassHi": "#475569",
          "grassSh": "#0f172a",
          "path": "#334155",
          "pathBorder": "#38bdf8",
          "tree": "#0f172a",
          "treeTop": "#0284c7",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#1e293b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........3.W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W.2..CCCC..4.W",
          "W............W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_mountshop_mech",
            "name": "Kỹ Sư Độ Xe SGU",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isMountShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "cap": "#ef4444",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào tay đua! Muốn lướt quanh bản đồ mở rộng 48×28 siêu nhanh không? Thử ngay Ván Trượt, Xe Đạp, Cân Đẩu Vân hoặc Đĩa Bay Mini nhé!",
            "knowledgeTitle": "Tiệm Phương Tiện 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 95,
        "code": "SGU LAND",
        "name": "Công Viên Giải Trí SGU Land",
        "badgeName": "",
        "isIndoor": false,
        "isParkZone": true,
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "🎡 CÔNG VIÊN GIẢI TRÍ SGU LAND (64x40 SIÊU RỘNG • 14 TRÒ CHƠI!)",
          "crisis": "Khu vui chơi 16-bit mở rộng 64x40 với đầy đủ cảm giác mạnh & giải trí cùng bạn bè: Đu Quay Khổng Lồ, Tàu Cướp Biển, Tàu Lượn Vòng Quanh Công Viên, Ngựa Gỗ Hoàng Gia, Tháp Rơi Tự Do, Xe Điện Đụng, Sàn Disco Audition, Đạp Vịt Thiên Nga, Nhà Ma 16-Bit & Góc Arcade 2 Người Chơi Realtime!",
          "whyWild": "Click hoặc bấm Space vào bất kỳ trò chơi nào! Lái Xe Điện Đụng, nhảy Disco LED, ngồi Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt hoặc vào Nhà Ma 16-Bit!",
          "whyBoss": "Khu Hội Chợ phía Nam có 7 gian hàng: 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Ném Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P (Cờ Caro • Oẳn Tù Tì)!"
        },
        "theme": {
          "grass": "#86efac",
          "grass2": "#6ee7b7",
          "grassHi": "#bbf7d0",
          "grassSh": "#22c55e",
          "tallDark": "#166534",
          "tallMid": "#22c55e",
          "tallHi": "#86efac",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#ec4899",
          "tree": "#15803d",
          "treeTop": "#22c55e",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#f472b6",
          "skyTop": "#ec4899",
          "skyBot": "#fef08a",
          "ground": "#86efac"
        },
        "map": [
          "################################################################",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#............F....................F..........F.................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..L.........L..........L.........L..........L........L.....L..#",
          "#..==========================================================..#",
          "#...............==........==........==.......==................#",
          "#.F.............==........==........==.......==.......F........#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~O~~.#",
          "#.F.............============........===========.......F..~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========........L.......#",
          "#..==========================================================..#",
          "#...................==................................===......#",
          "#...F...............==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~O~~~~~~~~~~~.==.............L.................L===......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~O~~.==................................===......#",
          "#....~~~~~~O~~~~~~~.==................................===......#",
          "#...F~~~~~~~~~~~~~~F==................................===......#",
          "#...................==.............L.................L===......#",
          "#...=========================================================..#",
          "#...=========================================================..#",
          "#..............................===.............................#",
          "#......F......F.......F.......L===L.......F.......F......F.....#",
          "#..............................===.............................#",
          "#.............................L===L............................#",
          "###############################===##############################"
        ],
        "spawn": {
          "x": 32,
          "y": 37
        },
        "portal": null,
        "warps": [
          {
            "x": 31,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 32,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 33,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 31,
            "y": 16,
            "toZone": 93,
            "toX": 10,
            "toY": 11,
            "toDir": "up",
            "label": "Vào SGU Bar Club & Audition"
          },
          {
            "x": 49,
            "y": 15,
            "toZone": 94,
            "toX": 2,
            "toY": 14,
            "toDir": "up",
            "label": "Vào Nhà Ma 16-Bit"
          }
        ],
        "structures": [
          {
            "kind": "ferris_wheel",
            "x": 4,
            "y": 3,
            "w": 8,
            "h": 8
          },
          {
            "kind": "pirate_ship",
            "x": 15,
            "y": 5,
            "w": 6,
            "h": 5
          },
          {
            "kind": "coaster_station",
            "x": 26,
            "y": 3,
            "w": 5,
            "h": 3
          },
          {
            "kind": "carousel",
            "x": 36,
            "y": 4,
            "w": 7,
            "h": 6
          },
          {
            "kind": "drop_tower",
            "x": 48,
            "y": 3,
            "w": 4,
            "h": 7
          },
          {
            "kind": "bumper_arena",
            "x": 3,
            "y": 12,
            "w": 12,
            "h": 7,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 21,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "firework",
            "x": 41,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "popcorn_cart",
            "x": 19,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "fountain",
            "x": 23,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "disco_club",
            "x": 29,
            "y": 13,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 16
          },
          {
            "kind": "vending",
            "x": 39,
            "y": 14,
            "w": 1,
            "h": 2
          },
          {
            "kind": "haunted_house",
            "x": 47,
            "y": 12,
            "w": 5,
            "h": 4,
            "doorX": 49,
            "doorY": 15
          },
          {
            "kind": "bench",
            "x": 19,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 24,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 39,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 46,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "swan_dock",
            "x": 10,
            "y": 21,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_mole",
            "x": 23,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_claw",
            "x": 31,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_wheel",
            "x": 39,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_shoot",
            "x": 47,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_hoops",
            "x": 23,
            "y": 29,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_punch",
            "x": 31,
            "y": 29,
            "w": 2,
            "h": 2
          },
          {
            "kind": "booth_arcade",
            "x": 38,
            "y": 29,
            "w": 4,
            "h": 2
          },
          {
            "kind": "firework",
            "x": 48,
            "y": 29,
            "w": 2,
            "h": 1
          }
        ],
        "signText": "🎡 Chào mừng đến SGU LAND 64x40! Phía Bắc: Đu Quay, Tàu Cướp Biển, Tàu Lượn, Ngựa Gỗ, Tháp Rơi Tự Do • Trung Tâm: Xe Điện Đụng, Sàn Disco Audition, Nhà Ma 16-Bit • Tây Nam: Bến Đạp Vịt • Phía Nam: 7 Gian Hàng Hội Chợ & Arcade 2P!",
        "npcs": [
          {
            "id": "npc_park_host",
            "name": "Chú Hề SGU Land",
            "x": 28,
            "y": 35,
            "isShop": false,
            "spriteCfg": {
              "skin": "#fff1f2",
              "skinSh": "#fecdd3",
              "hair": "#ef4444",
              "hairHi": "#fb7185",
              "cap": "#facc15",
              "coat": "#ec4899",
              "coatSh": "#be185d",
              "coatHi": "#f472b6",
              "pants": "#2563eb",
              "boots": "#facc15",
              "accent": "#38bdf8"
            },
            "intro": "Chào mừng tới SGU LAND bản Đại Tiệc 64x40! 🎡 Mới mở thêm 🏴‍☠️ Tàu Cướp Biển, 🗼 Tháp Rơi Tự Do, 🚗 Sân Xe Điện Đụng, 💃 Sàn Disco Audition, 🦢 Đạp Vịt Thiên Nga, 👻 Nhà Ma 16-Bit, 🏀 Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P đấu Caro/Oẳn Tù Tì chung với đồng đội đó!",
            "knowledgeTitle": "Bản Đồ Đại Tiệc SGU Land (64x40)",
            "knowledgeHtml": "• <strong>Dãy Cảm Giác Mạnh (Bắc):</strong> 🎡 Đu Quay Khổng Lồ, 🏴‍☠️ Tàu Cướp Biển, 🎢 Tàu Lượn Vòng Quanh Công Viên, 🎠 Ngựa Gỗ Hoàng Gia, 🗼 Tháp Rơi Tự Do.<br>• <strong>Quảng Trường Trung Tâm:</strong> 🚗 Sân Xe Điện Đụng (đi thẳng vào lái & đụng bạn bè!), 💃 Sàn Nhảy Disco LED + 🎧 DJ Audition, 👻 Nhà Ma 16-Bit (mê cung đèn pin!), 🍿 Bắp Rang & 🎆 Pháo Hoa.<br>• <strong>Hồ Thiên Nga (Tây Nam):</strong> 🦢 Bến Đạp Vịt Thiên Nga lượn vòng hồ.<br>• <strong>Phố Hội Chợ (Nam):</strong> 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Bóng Rổ, 🥊 Đo Lực & 🎮 Arcade 2P (Cờ Caro & Oẳn Tù Tì Realtime!)."
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 94,
        "code": "NHÀ MA",
        "name": "Nhà Ma 16-Bit SGU Land",
        "badgeName": "",
        "isIndoor": true,
        "isHauntedRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "👻 NHÀ MA 16-BIT — MÊ CUNG ĐÈN PIN!",
          "crisis": "Bóng tối bao trùm! Chỉ có vòng ánh sáng đèn pin quanh người bạn và 3 con ma pixel đang lảng vảng hù \"BÙ!\" khắp hành lang!",
          "whyWild": "Tìm lối thoát EXIT màu xanh lá ở góc Đông Bắc (trên cùng bên phải) nhanh nhất có thể để lập Kỷ Lục Thoát Hiểm!",
          "whyBoss": "Hoặc đi xuống cửa EXIT phía Nam (2,15) nếu muốn quay ra SGU Land sớm!"
        },
        "theme": {
          "grass": "#1e1b2e",
          "grass2": "#1e1b2e",
          "grassHi": "#312e81",
          "grassSh": "#0f172a",
          "path": "#26213b",
          "pathBorder": "#581c87",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#f97316",
          "skyTop": "#020617",
          "skyBot": "#1e1b4b",
          "ground": "#1e1b2e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWWWW",
          "WWWWWWWWWWWWWWWWWWWEEW",
          "WWW.....PWWWWW.......W",
          "WWW.WWWWWWWWWW.WWWW..W",
          "WWW............WWWW..W",
          "WWWWWWWWWW.WWW.WWWP..W",
          "WWWWWWWWWW.WWW.WWWW..W",
          "WW.........WWW.WWWWWWW",
          "WW.WWW.WWW.WWW.W....WW",
          "WW.WWW.WWW.WWW.WPWW.WW",
          "WW.WWW.PWW.WWW.WWWW.WW",
          "WW.WWWWWWWWWWW.WWWW.WW",
          "WW..................WW",
          "WW..PWWWWWWWWWWWWWWWWW",
          "WW..WWWWWWWWWWWWWWWWWW",
          "WWEWWWWWWWWWWWWWWWWWWW"
        ],
        "spawn": {
          "x": 2,
          "y": 14
        },
        "portal": null,
        "warps": [
          {
            "x": 19,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 20,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 2,
            "y": 15,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Quay ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "👻 Mê cung Nhà Ma 16-Bit (Random Map mỗi lần vào)! Tìm cửa EXIT góc Đông Bắc để lập kỷ lục!",
        "npcs": [],
        "boss": null,
        "wild": null
      },
      {
        "id": 93,
        "code": "BAR CLUB",
        "name": "SGU Night Club & Audition Bar",
        "badgeName": "",
        "isIndoor": true,
        "isDiscoClubRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🪩 SGU NIGHT CLUB & AUDITION BAR (NHẠC CLUB RIÊNG!)",
          "crisis": "Không gian Bar Club 16-bit sống động với DJ SGU đánh nhạc EDM trực tiếp, sàn nhảy LED cầu vồng tự động nhảy theo điệu nhạc và quầy Cocktail Bar!",
          "whyWild": "Bước lên sàn LED giữa phòng để nhảy múa cùng bạn bè, hoặc nói chuyện với DJ SGU để chơi Audition 16-Bit đua top Bảng Xếp Hạng!",
          "whyBoss": "Ghé quầy Bar phía trái gặp Bartender gọi nước Mocktail chill cùng team!"
        },
        "theme": {
          "grass": "#0f0a1e",
          "grass2": "#0f0a1e",
          "grassHi": "#312e81",
          "grassSh": "#020617",
          "path": "#1e1b4b",
          "pathBorder": "#ec4899",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#ec4899",
          "skyTop": "#090617",
          "skyBot": "#1e1b4b",
          "ground": "#0f0a1e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWW",
          "WWWWWWS......SWWWWWW",
          "W....WS......SW....W",
          "W.B..WSJJJJJJSW..C.W",
          "W.B............C.C.W",
          "W.B...DDDDDDDD.....W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD.....W",
          "W.....DDDDDDDD...C.W",
          "W.C..............C.W",
          "W..................W",
          "W..................W",
          "WWWWWWWWWEWWWWWWWWWW"
        ],
        "spawn": {
          "x": 9,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 9,
            "y": 13,
            "toZone": 95,
            "toX": 31,
            "toY": 17,
            "toDir": "down",
            "label": "Ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "🪩 SGU Night Club & Audition Bar! Nói chuyện với DJ SGU để chơi Audition 16-Bit!",
        "npcs": [
          {
            "id": "npc_club_dj",
            "name": "🎧 DJ SGU Beat",
            "x": 9,
            "y": 2,
            "isShop": false,
            "isClubDj": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#06b6d4",
              "hairHi": "#67e8f9",
              "cap": "#ec4899",
              "coat": "#1e1b4b",
              "coatSh": "#0f172a",
              "coatHi": "#4f46e5",
              "pants": "#0f172a",
              "boots": "#ec4899",
              "accent": "#facc15",
              "glasses": true
            },
            "intro": "YO YO YO!! Chào mừng tới SGU NIGHT CLUB!! 🎧🔥 Lên sàn LED nhảy cực sung hoặc bấm vào bàn DJ để thử tài Audition 16-Bit leo Top Bảng Xếp Hạng nhé!",
            "knowledgeTitle": "SGU Night Club & Audition",
            "knowledgeHtml": "• Bấm vào <strong>🎧 DJ SGU Beat</strong> hoặc <strong>Bàn DJ</strong> để mở máy <strong>Audition 16-Bit</strong> đua Top!<br>• Đứng trên <strong>Sàn Nhảy LED Cầu Vồng</strong> ở giữa để tự động nhảy múa cùng bạn bè!"
          },
          {
            "id": "npc_club_bartender",
            "name": "🍸 Bartender SGU",
            "x": 1,
            "y": 6,
            "isShop": false,
            "isClubBartender": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#17152e",
              "hairHi": "#475569",
              "coat": "#f8fafc",
              "coatSh": "#cbd5e1",
              "coatHi": "#ffffff",
              "pants": "#0f172a",
              "boots": "#17152e",
              "accent": "#f43f5e"
            },
            "intro": "Chào bạn! 🍸 Hôm nay team SGU HRM muốn gọi ly Mocktail Neon hay Nước Chanh Dây miễn phí để chill nhạc Club nào?",
            "knowledgeTitle": "Quầy Bar SGU Club",
            "knowledgeHtml": "• Quầy Bar phục vụ <strong>Mocktail Neon 0 độ cồn</strong> miễn phí cổ vũ tinh thần bảo vệ đồ án Tuần 15!"
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 1,
        "code": "ZONE 1",
        "name": "Làng Khởi Đầu SGU",
        "badgeName": "🏅 Kiến Trúc",
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "CHƯƠNG 1 • BÓNG MA TÀI LIỆU LỆCH CODE",
          "crisis": "Báo cáo README viết từ đầu kỳ đang lệch 8 điểm quan trọng so với code LIVE (ví dụ pool_size=5 hay ADMIN bypass). Nếu lên bàn chấm mà nói theo README cũ, cô kiểm tra code thật sẽ nghi ngờ bạn không tự code!",
          "whyWild": "Rà soát đủ 5/5 dấu vết bug trong bụi cỏ Làng SGU để phản xạ đúng kiến trúc 3 lớp, cấu hình .env, pool kết nối và cơ chế gọi API.",
          "whyBoss": "Tiêu diệt Bóng Ma README Cũ để xóa bỏ hoàn toàn ký ức sai lệch trước khi bước vào vòng kiểm tra CSDL 3NF!"
        },
        "theme": {
          "grass": "#74c668",
          "grass2": "#68ba5d",
          "grassHi": "#a7e883",
          "grassSh": "#4a9345",
          "tallDark": "#14532d",
          "tallMid": "#16a34a",
          "tallHi": "#86efac",
          "path": "#f5dfa9",
          "pathAlt": "#e8cb8a",
          "pathHi": "#fef9e7",
          "pathBorder": "#c29958",
          "tree": "#1d6f42",
          "treeTop": "#34a853",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#38bdf8",
          "skyBot": "#e0f2fe",
          "ground": "#68ba5d"
        },
        "map": [
          "################################################################",
          "#....F.........F..........F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#....................................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..................................................============#",
          "#....................................F..~~~~.......=......F...=#",
          "#.......................................~O~~.L.....=..~~~~....=#",
          "#..L...=..T......==........=====...=....~~~~.......=..~O~~.L..=#",
          "#......======================================..=====..~~~~....=#",
          "#..F...=........===........=..\"\"\"\"\"=..~~~~=.=......=..........=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=..\"\"\"\"\"=..~O~~=.=......=..\"\"\"\"....=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..L...=.=......=..\"\"\"\"....=#",
          "#..----=--------===--------=.......=........=......=......L...=#",
          "#..F...=====================.......============================G",
          "#......=........===........=..............=........=..........=#",
          "#..~~~~=..F.....===..\"\"\"\"..=..L..F...F....=........=..F.......=#",
          "#..~O~~=........===..\"\"\"\"..=.........\"\"\"\".=..F.....=..........=#",
          "#..~~~O=..L.....===..\"\"\"\"..=..\"\"\"\"\"..\"\"\"\".=........=..L.......=#",
          "#..~~~~=..\"\"\"\"..===........=..\"\"\"\"\"..\"\"\"\".=..L.....=..........=#",
          "#..F...=..\"\"\"\"..=========..=..\"\"\"\"\".......=........=..........=#",
          "#......=....F..............=....F....L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 7,
          "y": 7
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 7,
            "y": 5,
            "toZone": 0,
            "toX": 6,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Nhà Của Thông"
          },
          {
            "x": 31,
            "y": 5,
            "toZone": 99,
            "toX": 7,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Phòng Thi Thử"
          },
          {
            "x": 37,
            "y": 6,
            "toZone": 95,
            "toX": 32,
            "toY": 37,
            "toDir": "up",
            "label": "Vào Công Viên SGU Land"
          }
        ],
        "structures": [
          {
            "kind": "house_home",
            "x": 5,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 7,
            "doorY": 5
          },
          {
            "kind": "lab_sgu",
            "x": 14,
            "y": 2,
            "w": 6,
            "h": 4
          },
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "exam_hall",
            "x": 29,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 5
          },
          {
            "kind": "park_gate",
            "x": 35,
            "y": 4,
            "w": 4,
            "h": 3,
            "doorX": 37,
            "doorY": 6
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 21,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          }
        ],
        "signText": "📌 Làng Khởi Đầu SGU: Nói chuyện với Giáo Sư FastAPI & Kỹ Sư Pooler, rà soát đủ 5/5 Quái Bug trong bụi cỏ 🌿 để mở Cổng Boss Bóng Ma README Cũ!",
        "npcs": [
          {
            "id": "npc_1_1",
            "name": "Giáo Sư FastAPI",
            "x": 10,
            "y": 7,
            "spriteCfg": {
              "hair": "#e2e8f0",
              "hairHi": "#ffffff",
              "coat": "#ffffff",
              "coatSh": "#cbd5e1",
              "coatHi": "#ffffff",
              "pants": "#334155",
              "accent": "#2563eb",
              "glasses": true,
              "mustache": true
            },
            "intro": "Chào Hiệp Sĩ Thông! Nhớ kỹ Kiến trúc 3 lớp và 8 điểm README cũ đã lỗi thời nhé! Phải đi bụi cỏ xử lý đủ 5 trận thực chiến mới đủ bản lĩnh đấu Bóng Ma README Cũ!",
            "knowledgeTitle": "Kiến trúc 3 lớp & Cảnh báo lệch README cũ",
            "knowledgeHtml": "\n          <strong>1. Kiến trúc 3 lớp (Yêu cầu #3 của cô):</strong><br>\n          • <strong>Presentation:</strong> React + TypeScript (<code>ReportsPage</code>, <code>UserAccessPage</code>, <code>AccountPage</code>).<br>\n          • <strong>Business / API:</strong> FastAPI + RBAC (<code>deps.py</code>, <code>users.py</code>, <code>reports.py</code>).<br>\n          • <strong>Data Access:</strong> SQLAlchemy Async (<code>database.py</code>) → Supabase PostgreSQL (<strong>60 bảng</strong>, 7 Views, 2 Stored Procedures).<br>\n          <strong>2. Tránh bẫy README cũ:</strong> ADMIN không còn bypass; DB pool là <code>pool_size=3, max_overflow=0</code>; Reports dùng SQL <code>LEFT JOIN LATERAL</code>!"
          },
          {
            "id": "npc_1_2",
            "name": "Kỹ Sư Pooler",
            "x": 14,
            "y": 16,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#92400e",
              "cap": "#facc15",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Ta trông coi cầu nối Supabase trong database.py! Nắm chắc vòng đời get_db() và release_connection(db) trước khi vào đấu trường nhé!",
            "knowledgeTitle": "Connection Pool & get_db() trong database.py",
            "knowledgeHtml": "\n          • <code>pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300</code>: giữ pool nhỏ phù hợp giới hạn Supabase Session Pooler.<br>\n          • <code>release_connection(db)</code>: trả kết nối về pool trước khi gọi API ngoài.<br>\n          • <strong>get_db():</strong> <code>yield session</code> → lỗi gọi <code>await session.rollback()</code> → <code>finally: await session.close()</code>."
          },
          {
            "id": "npc_1_shop",
            "name": "Chị Chủ Trà Sữa",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#ffffff",
              "apron": true
            },
            "intro": "Ghé Quầy Trà Sữa SGU mua 🧃 hồi máu, 🔎 Kính Lúp hay 🛡️ Khiên Chống Trừ Điểm trước khi vào bụi cỏ và đánh Boss nha!"
          }
        ],
        "wild": {
          "name": "Quái Làng SGU",
          "species": [
            {
              "name": "Slime Lỗi 500",
              "sprite": "bug_slime",
              "tag": "Phổ biến"
            },
            {
              "name": "Dơi Timeout Pool",
              "sprite": "pool_bat",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Cóc CORS 404",
              "sprite": "cors_toad",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w1_1",
              "type": "quiz",
              "q": "Trong buổi chấm đồ án thực tế của cô, thể thức vấn đáp diễn ra thế nào?",
              "opts": [
                "Mỗi thành viên mang 1 laptop ngồi thành 1 hàng ngang để cô hỏi và kiểm tra trực tiếp từng máy",
                "Nhóm cử duy nhất 1 đại diện mang máy lên trình chiếu slide và trả lời thay cho toàn bộ thành viên",
                "Cả nhóm nộp mã nguồn lên hệ thống trước rồi làm bài kiểm tra trắc nghiệm tập trung trên giấy",
                "Nhóm quay sẵn video demo chạy từ đầu đến cuối gửi trước, đến buổi chấm chỉ nghe nhận xét"
              ],
              "ans": 0,
              "exp": "Chính xác! Mỗi người 1 laptop ngồi hàng ngang, cài sẵn DB Local và mở sẵn các file code phần mình phụ trách!"
            },
            {
              "id": "w1_2",
              "type": "quiz",
              "q": "Trong database.py hiện tại (LIVE), vì sao cấu hình pool_size=3 và max_overflow=0?",
              "opts": [
                "Do SQLAlchemy Async chỉ cho phép tối đa 3 kết nối đồng thời trên phiên bản Python 3.11",
                "Do FastAPI tự động đóng toàn bộ pool sau mỗi request nên không cần mở rộng kết nối",
                "Để giữ số kết nối gọn nhẹ, phù hợp giới hạn client của Supabase Session Pooler khi dùng chung",
                "Để ép tất cả truy vấn SQL chạy tuần tự từng câu một nhằm giảm dung lượng bộ nhớ RAM của Web"
              ],
              "ans": 2,
              "exp": "Chuẩn kiến trúc Supabase Session Pooler! Kết hợp pool_pre_ping=True và pool_recycle=300 chống đứt kết nối ngầm."
            },
            {
              "id": "w1_3",
              "type": "quiz",
              "q": "Trong kiến trúc 3 lớp của TechZone HRM, vai trò chính của hai tệp main.py và config.py nằm ở tầng nào?",
              "opts": [
                "Tầng Presentation — biên dịch giao diện React và quản lý trạng thái hiển thị trên trình duyệt",
                "Tầng Data Access — định nghĩa khóa ngoại, View và thực thi Stored Procedure trong PostgreSQL",
                "Tầng Network Proxy — nén tập tin tĩnh và phân giải tên miền trước khi gói tin vào máy chủ",
                "Tầng Business / API Application — khởi tạo ứng dụng FastAPI, cấu hình CORS và nạp biến .env"
              ],
              "ans": 3,
              "exp": "Đúng rồi! main.py khởi tạo FastAPI app, CORS, router; config.py nạp biến môi trường từ .env qua pydantic-settings."
            },
            {
              "id": "w1_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 từ khóa cấu hình pool kết nối trong database.py!",
              "code": "engine = create_async_engine(\n  settings.DATABASE_URL,\n  pool_size=3,\n  max_overflow=0,\n  pool_pre_ping=True\n)",
              "blanks": [
                "pool_size",
                "pool_pre_ping"
              ],
              "exp": "Tuyệt vời! Bạn đã nắm chắc tham số pool LIVE trong <code>database.py</code>!",
              "coach": "Khi điền sai cấu hình pool, nhớ ngay bộ tứ LIVE trong <code>database.py</code>: <code>pool_size=3</code>, <code>max_overflow=0</code>, <code>pool_pre_ping=True</code>, <code>pool_recycle=300</code>. Lên bàn cô hỏi phải đọc vanh vách con số 3 thay vì 5 ở README cũ!"
            },
            {
              "id": "w1_5",
              "type": "quiz",
              "q": "Hàm release_connection(db) trong database.py được thiết kế để giải quyết vấn đề hiệu năng nào?",
              "opts": [
                "Đóng vĩnh viễn toàn bộ AsyncEngine của FastAPI mỗi khi một người dùng bấm nút đăng xuất",
                "Trả sớm kết nối DB về pool trước khi endpoint chờ tác vụ chậm bên ngoài như gọi AI API hoặc xuất tệp",
                "Tự động chạy lệnh COMMIT mọi thay đổi chưa lưu để tránh mất dữ liệu khi mất kết nối mạng",
                "Tăng tạm thời giá trị max_overflow lên gấp đôi khi có nhiều người cùng xem báo cáo quỹ lương"
              ],
              "ans": 1,
              "exp": "Chuẩn kỹ thuật cao! Giữ kết nối rỗi trong lúc chờ I/O ngoài là nguyên nhân hàng đầu làm cạn pool 3 slot!",
              "coach": "Bạn đang nhầm vai trò của <code>release_connection(db)</code>! Vì <code>pool_size=3, max_overflow=0</code> rất hẹp, nếu 1 request giữ kết nối DB trong khi chờ API ngoài (ví dụ Gemini AI) thì 3 request song song là nghẽn toàn hệ thống. Hãy mở <code>database.py</code> đọc lại hàm này!"
            },
            {
              "id": "w1_6",
              "type": "quiz",
              "q": "Trong frontend-web/src/services/api.ts, vì sao mọi request API đều gom qua một ApiClient tập trung thay vì gọi fetch rải rác?",
              "opts": [
                "Để tự động đính kèm Authorization: Bearer token, chuẩn hóa xử lý lỗi 401/403 và hỗ trợ tải file qua getBlob()",
                "Vì trình duyệt Chrome cấm sử dụng hàm fetch() trực tiếp bên trong các component React viết bằng TypeScript",
                "Để mã hóa toàn bộ nội dung JSON gửi lên Backend bằng thuật toán Bcrypt trước khi truyền qua mạng",
                "Để lưu tạm toàn bộ bảng employees và payrolls vào localStorage giúp web chạy không cần Backend"
              ],
              "ans": 0,
              "exp": "Xuất sắc! Đây là bằng chứng sống động cho kiến trúc phân tầng sạch ở phía Presentation!",
              "coach": "Khi cô hỏi về luồng gọi API ở Frontend, tuyệt đối không nói chung chung! Phải chỉ thẳng vào <code>api.ts</code>: tập trung <code>VITE_API_URL</code>, tự gắn header <code>Authorization: Bearer</code>, xử lý lỗi thống nhất và có <code>getBlob()</code> để tải Excel an toàn không lộ token trên URL!"
            },
            {
              "id": "w1_7",
              "type": "quiz",
              "q": "Trong dự án TechZone HRM, nhóm dùng những công nghệ/thư viện nào để mã hóa mật khẩu, xác thực đăng nhập và phân quyền API ở Backend?",
              "opts": [
                "Lưu mật khẩu dạng văn bản thuần, xác thực bằng cookie không ký số và ẩn nút giao diện trên trình duyệt",
                "Băm mật khẩu 1 chiều bằng Bcrypt (kèm salt ngẫu nhiên), xác thực phiên bằng JWT (HS256, hạn 480 phút) và phân quyền RBAC qua FastAPI Depends (deps.py)",
                "Mã hóa mật khẩu bằng thuật toán MD5 hai chiều để có thể giải mã gửi lại mật khẩu gốc qua email khi người dùng quên",
                "Dùng mã hóa Base64 cho mật khẩu và truyền quyền hạn người dùng qua tham số ?role=ADMIN trên URL"
              ],
              "ans": 1,
              "exp": "Chuẩn câu hỏi nền tảng cô hay hỏi đầu buổi! Nêu rõ bộ 3: Bcrypt (security.py) + JWT HS256 + FastAPI Depends RBAC (deps.py)!",
              "coach": "Câu tủ vấn đáp phần Thông: Mã hóa mật khẩu = <strong>Bcrypt</strong> (<code>bcrypt.gensalt/hashpw/checkpw</code>); Xác thực = <strong>JWT HS256</strong> (480 phút); Phân quyền = <strong>FastAPI Depends</strong> (<code>get_current_user</code>, <code>require_roles</code>, <code>require_strict_roles</code>, <code>staff_scope</code>)!"
            }
          ]
        },
        "boss": {
          "name": "Bóng Ma README Cũ",
          "sprite": "ghost",
          "x": 30,
          "y": 13,
          "rewardCoins": 80,
          "rewardXp": 100,
          "taunt": "Hù! Ngươi cứ học thuộc pool_size=5 với ADMIN bypass đi, lên bàn cô hỏi là dính bẫy ngay!",
          "encounters": [
            {
              "type": "quiz",
              "q": "So với README cũ, cấu hình kết nối Supabase trong code LIVE của database.py hiện tại là gì?",
              "opts": [
                "pool_size=5, max_overflow=5, tắt pool_pre_ping và giữ kết nối mở suốt vòng đời ứng dụng",
                "pool_size=3, max_overflow=0, pool_pre_ping=True, pool_recycle=300 kèm hàm release_connection(db)",
                "pool_size=10, max_overflow=20, dùng kết nối đồng bộ psycopg2 cho toàn bộ các endpoint báo cáo",
                "Không dùng connection pool mà mở mới một phiên AsyncSession riêng rồi hủy sau mỗi câu SELECT"
              ],
              "ans": 1,
              "exp": "Chính xác! Supabase Session Pooler giới hạn client dùng chung nên giữ pool_size=3, max_overflow=0!"
            },
            {
              "type": "quiz",
              "q": "Trong mô hình 3 lớp của TechZone HRM, tệp deps.py và reports.py nằm ở tầng nào và tương tác với tầng nào?",
              "opts": [
                "Nằm ở tầng Presentation, gọi trực tiếp câu lệnh SQL xuống Supabase mà không cần lớp API",
                "Nằm ở tầng Data Access, chịu trách nhiệm tạo bảng và quản lý chỉ mục vật lý trên đĩa cứng",
                "Nằm ở tầng Business / API, kiểm tra JWT/RBAC và điều phối truy vấn qua lớp Data Access",
                "Nằm ở tầng Storage, chỉ dùng để lưu trữ tập tin Excel xuất ra rồi gửi đường dẫn về Frontend"
              ],
              "ans": 2,
              "exp": "Chuẩn 3-Layer: Presentation (React) → Business/API (FastAPI, deps.py, endpoints) → Data Access (database.py + PostgreSQL)."
            },
            {
              "type": "cloze",
              "q": "⌨️ NIỆM CHÚ KẾT LIỄU: Điền từ khóa còn thiếu cho hàm get_db() trong database.py!",
              "code": "async def get_db():\n  async with AsyncSessionLocal() as session:\n    try:\n      yield session\n    except Exception:\n      await session.rollback()\n      raise\n    finally:\n      await session.close()",
              "blanks": [
                "yield",
                "rollback",
                "finally",
                "close"
              ],
              "exp": "Hoàn hảo! Bóng Ma README Cũ đã tan biến, cổng sang Hang Động Database 3NF đã mở!"
            }
          ]
        }
      },
      {
        "id": 2,
        "code": "ZONE 2",
        "name": "Hang Động Database 3NF",
        "badgeName": "💎 Chuẩn 3NF",
        "biome": "cave",
        "particle": "crystal",
        "story": {
          "chapter": "CHƯƠNG 2 • ÁN TỬ \"DB LỦNG = KHÔNG CHẤM\"",
          "crisis": "Quy định sắt đá nhất của cô là: kiểm tra thiết kế CSDL đầu tiên, nếu \"DB lủng\" (thiếu khóa ngoại, vi phạm 3NF, dư thừa sai lệch) thì dừng chấm ngay lập tức!",
          "whyWild": "Rà soát đủ 5/5 tinh thể dữ liệu trong Hang 3NF để nắm lòng cấu trúc 60 bảng, quan hệ 1-1, tách M-N, Generated Columns và 2 Stored Procedures.",
          "whyBoss": "Hạ gục Quái Vật DB Lủng bằng lý luận chuẩn hóa và câu SQL đếm nhân sự chi nhánh để bảo vệ vững chắc cánh cửa chấm đồ án!"
        },
        "theme": {
          "grass": "#c4b5fd",
          "grass2": "#b7a4f7",
          "grassHi": "#e9d5ff",
          "grassSh": "#8b5cf6",
          "tallDark": "#4c1d95",
          "tallMid": "#7c3aed",
          "tallHi": "#ddd6fe",
          "path": "#fef08a",
          "pathAlt": "#fde047",
          "pathHi": "#fefce8",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "treeHi": "#d8b4fe",
          "water": "#ec4899",
          "waterDeep": "#9d174d",
          "flower": "#38bdf8",
          "skyTop": "#4c1d95",
          "skyBot": "#c4b5fd",
          "ground": "#a78bfa"
        },
        "map": [
          "################################################################",
          "#~~~....F....\"\"\"\"\"\"....L....F....~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~O.........\"\"\"\"\"\"..............~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~...L..=============..F.......~~................============#",
          "#.........=...........=.....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T.....=....F......=.....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..=======.....===....=.....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=...........===....======.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\".....===.........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\"..=========..L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\"..=.......=......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============........========.......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..FF...=..............=........=......=......L...=#",
          "#..L..~~~~..=.......===========================================G",
          "#.....~O~~..=========.....................=........=..........=#",
          "#.....~~~~.....===.....\"\"\"\"\"\"........F....=........=..F.......=#",
          "#..\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L.....\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F...===.....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\"......===...................\"\"\"\".=..L.....=..........=#",
          "#......L..=============....F..............=........=..........=#",
          "#~~~...........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 1,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 1"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 98,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Pet Shop"
          }
        ],
        "structures": [
          {
            "kind": "shop_pet",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ],
        "signText": "💎 Hang Động Database 3NF: Cô dặn \"DB lủng sẽ KHÔNG CHẤM!\" — Học đủ 2 Mentor và xử lý đủ 5/5 Quái Hang 3NF trong bụi cỏ tím để mở khóa Boss!",
        "npcs": [
          {
            "id": "npc_2_1",
            "name": "Thợ Mỏ 3NF",
            "x": 12,
            "y": 5,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "cap": "#f59e0b",
              "coat": "#7c3aed",
              "coatSh": "#5b21b6",
              "coatHi": "#a78bfa",
              "pants": "#1e293b",
              "accent": "#fde047"
            },
            "intro": "Chào Hiệp Sĩ! Nắm chắc 3 bằng chứng DB 60 bảng của TechZone KHÔNG LỦNG nhé!",
            "knowledgeTitle": "Chứng minh DB TechZone KHÔNG LỦNG (3NF)",
            "knowledgeHtml": "\n          • <strong>1-1 Users–Employees:</strong> Đặt <code>employee_id UNIQUE</code> trên <code>users</code> (không đặt <code>user_id</code> trên <code>employees</code> tránh rác NULL).<br>\n          • <strong>Tách M-N chuẩn 3NF:</strong> Không lưu <code>role_name</code> vào <code>users</code>; tách <code>roles</code>, <code>permissions</code>, <code>user_roles</code>, <code>role_permissions</code>.<br>\n          • <strong>Audit bảo toàn vết:</strong> <code>audit_logs.user_id</code> dùng <code>ON DELETE SET NULL</code>."
          },
          {
            "id": "npc_2_2",
            "name": "Nhà Giả Kim Postgres",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#f8fafc",
              "hairHi": "#ffffff",
              "coat": "#db2777",
              "coatSh": "#9d174d",
              "coatHi": "#f472b6",
              "pants": "#312e81",
              "accent": "#38bdf8",
              "glasses": true
            },
            "intro": "Muốn hạ Quái Vật DB Lủng, nhớ Generated Columns và mẫu SQL đếm nhân sự theo chi nhánh này!",
            "knowledgeTitle": "Generated Columns & Mẫu SQL đếm nhân sự",
            "knowledgeHtml": "\n          • <code>employees.full_name</code> &amp; <code>employee_sales.total_revenue</code> là <strong>Generated Columns</strong> → DB tự tính, không bao giờ dư thừa sai lệch!<br>\n          • <strong>Mẫu SQL đánh Boss (≤ 7 dòng):</strong>\n          <pre>SELECT s.store_name, COUNT(e.employee_id) AS total_staff\nFROM stores s\nLEFT JOIN employees e ON s.store_id = e.store_id\n  AND e.employment_status IN ('ACTIVE', 'PROBATION')\nGROUP BY s.store_id, s.store_name ORDER BY total_staff DESC;</pre>"
          }
        ],
        "wild": {
          "name": "Quái Hang 3NF",
          "species": [
            {
              "name": "Tiểu Quỷ NULL-FK",
              "sprite": "null_imp",
              "tag": "Phổ biến"
            },
            {
              "name": "Bọ Trùng Dòng",
              "sprite": "dup_beetle",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Golem Dư Thừa",
              "sprite": "shard_golem",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w2_1",
              "type": "quiz",
              "q": "Kiểm kê trực tiếp trên PostgreSQL live của TechZone HRM hiện có quy mô cấu trúc thế nào?",
              "opts": [
                "Gồm 42 bảng dữ liệu, 12 Views thống kê và 5 Stored Procedures tự động chạy cuối tháng",
                "Gồm 60 bảng chuẩn hóa, 7 Views phân tích và 2 Stored Procedures tính lương và hoa hồng",
                "Gồm 35 bảng nghiệp vụ chính, 4 Views báo cáo và hoàn toàn không sử dụng Stored Procedure",
                "Gồm 75 bảng tổng hợp, 10 Views tạm và 3 Stored Procedures riêng cho từng cấp quản trị"
              ],
              "ans": 1,
              "exp": "Chuẩn số liệu kiểm kê trực tiếp trên PostgreSQL: 60 bảng, 7 Views, 2 Stored Procedures (sp_generate_monthly_payroll & sp_calculate_monthly_commission)!"
            },
            {
              "id": "w2_2",
              "type": "quiz",
              "q": "Vì sao quan hệ 1-1 giữa users và employees đặt khóa ngoại employee_id (UNIQUE) trên bảng users thay vì đặt user_id trên employees?",
              "opts": [
                "Vì nhiều nhân viên chưa cần tài khoản web hoặc có tài khoản quản trị riêng, tránh cột NULL rác trên employees",
                "Vì bảng employees không có khóa chính dạng số nguyên nên PostgreSQL không cho gắn khóa ngoại sang users",
                "Vì đặt khóa ngoại trên users cho phép một nhân viên sở hữu đồng thời nhiều tài khoản với nhiều mật khẩu khác nhau",
                "Vì khi xóa một tài khoản đăng nhập trên users thì hệ thống sẽ tự động xóa luôn toàn bộ hồ sơ trong employees"
              ],
              "ans": 0,
              "exp": "Rất chắc tay về thiết kế CSDL! Ngoài ra ràng buộc UNIQUE đảm bảo 1 nhân viên chỉ liên kết tối đa 1 tài khoản."
            },
            {
              "id": "w2_3",
              "type": "quiz",
              "q": "Hai Stored Procedures chính trong PostgreSQL của dự án TechZone HRM đảm nhiệm nghiệp vụ gì?",
              "opts": [
                "Tự động sao lưu bảng audit_logs mỗi đêm và dọn dẹp các phiên đăng nhập JWT đã hết hạn",
                "Kiểm tra trùng lặp email khi tạo user mới và tự động khóa tài khoản khi nhân viên nghỉ việc",
                "Chốt bảng lương 12 cấu phần (sp_generate_monthly_payroll) và tính hoa hồng (sp_calculate_monthly_commission)",
                "Tổng hợp ma trận quỹ lương 4 quý theo chi nhánh và xuất tập tin báo cáo Excel nhiều sheet"
              ],
              "ans": 2,
              "exp": "Đúng! Hai SP này đảm bảo tính nhất quán dữ liệu tài chính và chống race condition bằng pg_advisory_xact_lock!"
            },
            {
              "id": "w2_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền từ khóa khóa ngoại bảo toàn lịch sử kiểm toán trên bảng audit_logs!",
              "code": "ALTER TABLE audit_logs\nADD CONSTRAINT fk_audit_user\nFOREIGN KEY (user_id) REFERENCES users(user_id)\nON DELETE SET NULL;",
              "blanks": [
                "FOREIGN KEY",
                "SET NULL"
              ],
              "exp": "Tuyệt vời! Bạn đã nắm vững thiết kế toàn vẹn lịch sử trên <code>db_erd</code>!",
              "coach": "Lưu ý: <code>audit_logs</code> tuyệt đối KHÔNG được dùng <code>ON DELETE CASCADE</code> vì sẽ xóa mất dấu vết kiểm toán! Phải dùng <code>FOREIGN KEY ... ON DELETE SET NULL</code>."
            },
            {
              "id": "w2_5",
              "type": "quiz",
              "q": "Vì sao TechZone HRM tách quan hệ phân quyền thành 4 bảng roles, permissions, user_roles, role_permissions thay vì lưu cột role_name ngay trong users?",
              "opts": [
                "Để đảm bảo chuẩn hóa 3NF, tránh phụ thuộc bắc cầu, không lặp chuỗi role_name và dễ mở rộng quyền sau này",
                "Vì PostgreSQL giới hạn độ dài tối đa của mỗi bảng không được vượt quá 10 cột thuộc tính văn bản",
                "Vì SQLAlchemy không cho phép thực hiện truy vấn WHERE trên cột có kiểu dữ liệu VARCHAR trong bảng users",
                "Để bắt buộc mỗi nhân viên phải sở hữu đồng thời tất cả 5 vai trò khác nhau trong hệ thống quản trị"
              ],
              "ans": 0,
              "exp": "Chuẩn 3NF sách giáo khoa! Và ở tầng ứng dụng (users.py) mình chủ động giới hạn 1 user = 1 role rõ ràng.",
              "coach": "Khi cô hỏi \"tại sao phải tách bảng trung gian user_roles?\", phải trả lời đúng 2 ý: (1) Đạt chuẩn 3NF không lặp chuỗi & tránh dị thường cập nhật tên role; (2) Cho phép mở rộng mô hình RBAC linh hoạt dù nghiệp vụ hiện tại ứng dụng giới hạn 1 user = 1 role. Xem lại <code>db_erd</code>!"
            },
            {
              "id": "w2_6",
              "type": "quiz",
              "q": "Trong bảng payrolls, ràng buộc UNIQUE (employee_id, salary_period) có tác dụng thực tế gì ở tầng CSDL?",
              "opts": [
                "Giới hạn mỗi nhân viên chỉ được nhận lương duy nhất một lần trong suốt thời gian làm việc tại công ty",
                "Ngăn chặn tạo trùng hai bảng lương cho cùng một nhân viên trong cùng một kỳ lương ngay cả khi gọi API song song",
                "Tự động sắp xếp danh sách bảng lương theo thứ tự giảm dần của lương thực lĩnh khi xuất báo cáo Excel",
                "Cho phép xóa tự động toàn bộ chi tiết lương cũ trong payroll_details mỗi khi nhân viên chuyển chi nhánh"
              ],
              "ans": 1,
              "exp": "Rất chuẩn toàn vẹn dữ liệu! Kết hợp với pg_advisory_xact_lock tạo thành 2 lớp phòng thủ chống trùng lương.",
              "coach": "Lỗi trùng bảng lương là lỗi tài chính cực nặng! Nhớ: ràng buộc <code>UNIQUE (employee_id, salary_period)</code> trên bảng <code>payrolls</code> đảm bảo tầng DB không bao giờ cho phép 1 nhân viên có 2 phiếu lương cùng kỳ <code>YYYY-MM</code>!"
            },
            {
              "id": "w2_7",
              "type": "quiz",
              "q": "Kiểm kê trực tiếp trên PostgreSQL LIVE của hệ thống, các Database Views và Triggers bảo vệ dữ liệu gồm những điểm cốt lõi nào để chứng minh DB chặt chẽ (không bị lủng)?",
              "opts": [
                "Gồm 7 Views (như v_user_active_permissions nối 6 bảng RBAC, v_hr_demographics_report, v_payroll_period_working_days), 134 Foreign Keys, 32 UNIQUE, 3 Generated Columns và 14 Triggers bảo vệ dữ liệu lõi",
                "Toàn bộ 7 Views chỉ dùng để hiển thị danh sách nhân viên đang nghỉ phép và DB không có bất kỳ Trigger nào",
                "Database không có khóa ngoại FOREIGN KEY để tăng tốc độ ghi bảng attendances và payroll_details",
                "Chỉ có duy nhất 1 View v_annual_salary_summary và bảng users bị trùng khóa chính với bảng employees"
              ],
              "ans": 0,
              "exp": "Nắm trọn kiến trúc PostgreSQL LIVE: 134 Foreign Keys, 32 UNIQUE, 3 Generated Columns, 7 Views, 14 Triggers và 2 Stored Procedures!",
              "coach": "Khi cô rà soát \"DB lủng\" (Yêu cầu #2 <code>vandap.html</code>), tự tin nêu các con số thật: <strong>134 Foreign Keys</strong>, <strong>32 UNIQUE</strong>, <strong>3 Generated Columns</strong>, <strong>7 Views</strong> (như <code>v_user_active_permissions</code> nối 6 bảng chuẩn 3NF) và <strong>14 Triggers</strong> bảo vệ kỳ chốt/hợp đồng/lịch sử!"
            },
            {
              "id": "w2_8",
              "type": "quiz",
              "q": "Theo quy chế chấm đồ án tuần 15 (vandap.html), bộ quy tắc tính điểm vấn đáp và phân gói cá nhân nào sau đây là CHÍNH XÁC?",
              "opts": [
                "Vấn đáp chung 12 câu (sai trừ 1đ/câu); thiếu Main-Subform trừ 1đ; DB lủng không chấm; Gói 100 gõ thống kê ≤ 10 dòng, Gói 70 gõ thống kê BUS/SQL dễ hơn, Gói 50 giải thích code & 3 thực thể",
                "Vấn đáp chung 5 câu trắc nghiệm; chọn Gói 100 nhưng không làm được sẽ tự động hạ xuống Gói 70 lấy 7 điểm",
                "Không bắt buộc cài đặt DB Local vì cô sẽ chấm trực tiếp qua mạng Wi-Fi trường trên bản deploy online",
                "Chỉ cần nộp slide PowerPoint và báo phần trăm (%) đóng góp thay vì trình bày phần việc thực tế đã làm"
              ],
              "ans": 0,
              "exp": "Chuẩn từng chữ quy chế vandap.html! Nhớ tránh Gói Zero (đăng ký 100/70 nhưng không làm được) và trình bày cụ thể phần việc thực tế!",
              "coach": "Đọc kỹ <code>vandap.html</code>: (1) Tải sẵn DB Local; (2) Vấn đáp 12 câu, sai -1đ; (3) Main-Subform thiếu -1đ; (4) DB lủng không chấm; (5) Chọn Gói Challenge (50→60/70) được quyền từ chối câu thử thách an toàn!"
            }
          ]
        },
        "boss": {
          "name": "Quái Vật DB Lủng",
          "sprite": "dbmonster",
          "x": 30,
          "y": 13,
          "rewardCoins": 95,
          "rewardXp": 115,
          "taunt": "Grr! Ta muốn nhét role_name vào users và xóa sạch audit_logs khi xóa user! Ngươi dám cản ta không?",
          "encounters": [
            {
              "type": "quiz",
              "q": "Vì sao bảng employee_sales có cột total_revenue mà KHÔNG bị đánh giá là lỗi dư thừa dữ liệu vi phạm 3NF?",
              "opts": [
                "Vì Frontend tự tính tổng doanh số 3 ngành hàng rồi gửi kèm lên API mỗi lần nhân viên lưu biểu mẫu",
                "Vì đây là PostgreSQL Generated Column, DB tự động tính toán đồng bộ nên không bao giờ lệch dữ liệu",
                "Vì có một tác vụ cron chạy lúc nửa đêm để quét lại toàn bộ bảng và cộng dồn lại cột total_revenue",
                "Vì cột này chỉ dùng cho mục đích hiển thị trên biểu đồ và cho phép nhập tay độc lập với 3 ngành hàng"
              ],
              "ans": 1,
              "exp": "Generated Column đảm bảo tổng 3 ngành hàng luôn khớp 100% ở tầng DB!"
            },
            {
              "type": "quiz",
              "q": "Khóa ngoại audit_logs.user_id được thiết kế theo quy tắc xóa nào để bảo toàn lịch sử kiểm toán?",
              "opts": [
                "ON DELETE CASCADE — tự động xóa toàn bộ dòng lịch sử liên quan để không còn mã user cũ",
                "ON DELETE RESTRICT — chặn hoàn toàn việc xóa mọi user ngay cả tài khoản thử nghiệm chưa có giao dịch",
                "ON DELETE SET NULL — giữ nguyên toàn bộ bản ghi kiểm toán và chỉ đặt user_id về NULL khi user bị xóa",
                "NO FOREIGN KEY — bỏ hẳn ràng buộc khóa ngoại để bảng audit_logs ghi tự do mà không kiểm tra users"
              ],
              "ans": 2,
              "exp": "ON DELETE SET NULL giữ nguyên dòng log dù user thử nghiệm có bị xóa!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS: Gõ câu SQL đếm số nhân sự đang làm (ACTIVE, PROBATION) theo từng chi nhánh!",
              "code": "SELECT s.store_name, COUNT(e.employee_id) AS total_staff\nFROM stores s\nLEFT JOIN employees e\n  ON s.store_id = e.store_id\n  AND e.employment_status IN ('ACTIVE', 'PROBATION')\nGROUP BY s.store_id, s.store_name\nORDER BY total_staff DESC;",
              "mustHave": [
                "COUNT",
                "LEFT JOIN",
                "GROUP BY",
                "ORDER BY"
              ],
              "hint": "SELECT s.store_name, COUNT(e.employee_id) FROM stores s LEFT JOIN employees e ON ... AND employment_status IN (...) GROUP BY ... ORDER BY ... DESC;",
              "exp": "BÙM! Quái Vật DB Lủng đã gục ngã! Bạn nhận được Huy Hiệu 3NF 💎!"
            }
          ]
        }
      },
      {
        "id": 3,
        "code": "ZONE 3",
        "name": "Pháo Đài Cổng RBAC",
        "badgeName": "🛡️ Bảo Mật",
        "biome": "cyber",
        "particle": "cyber",
        "story": {
          "chapter": "CHƯƠNG 3 • TƯỜNG LỬA PHÂN QUYỀN & CHỐNG XÂM NHẬP",
          "crisis": "Dữ liệu nhân sự & bảng lương cực kỳ nhạy cảm. Nếu ADMIN vẫn bypass được vào báo cáo, hay lộ JWT trên URL ?token=, hệ thống sẽ bị cô đánh giá yếu bảo mật nghiêm trọng!",
          "whyWild": "Dọn đủ 5/5 lỗ hổng trong bụi dữ liệu xanh để nắm chắc staff_scope, Bcrypt salt, JWT HS256, api.getBlob() và REVOKE ALL trên Supabase.",
          "whyBoss": "Truy bắt Hacker Brute-Force để chứng minh bạn làm chủ toàn bộ tầng bảo vệ deps.py, security.py và auth.py!"
        },
        "theme": {
          "grass": "#94a3b8",
          "grass2": "#8596ad",
          "grassHi": "#cbd5e1",
          "grassSh": "#475569",
          "tallDark": "#0f172a",
          "tallMid": "#0284c7",
          "tallHi": "#7dd3fc",
          "path": "#bae6fd",
          "pathAlt": "#7dd3fc",
          "pathHi": "#f0f9ff",
          "pathBorder": "#0284c7",
          "tree": "#0f172a",
          "treeTop": "#334155",
          "treeHi": "#64748b",
          "water": "#0ea5e9",
          "waterDeep": "#0369a1",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#64748b"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#.........\"\"\"\"\"\".........\"\"\"\"\"\"......\"\"\"\"..L......\"\"\"\"....L....#",
          "#...===================............................============#",
          "#...=.................=..............F..~~~~.......=......F...=#",
          "#...=..T...~~~~~......=......L..........~O~~.L.....=..~~~~....=#",
          "#...=......~O~~~......=======...........~~~~.......=..~O~~.L..=#",
          "#...=......~~~~~............=......==========..=====..~~~~....=#",
          "#...=............\"\"\"\".......=......=..~~~~=.=......=..........=#",
          "#...=========....\"\"\"\".......=......=..~O~~=.=......=..\"\"\"\"....=#",
          "#...........=....\"\"\"\".......=......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........========......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..L.....=.............=........=......=......L...=#",
          "#..~~~~.....=........==========================================G",
          "#..~O~~.....==========....................=........=..........=#",
          "#..~~~~.....=........=....\"\"\"\"\"\".....F....=........=..F.......=#",
          "#...........=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\"..=........=......L........\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\"..==========....................=........=..........=#",
          "#......L...............F.............L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 2,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 2"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 97,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Hào Quang"
          }
        ],
        "structures": [
          {
            "kind": "shop_aura",
            "x": 24,
            "y": 3,
            "w": 4,
            "h": 3,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ],
        "signText": "🛡️ Pháo Đài RBAC: Gặp Đội Trưởng deps.py & Pháp Sư Mật Mã, dọn đủ 5/5 lỗ hổng trong bụi dữ liệu xanh để mở cổng truy bắt Hacker Brute-Force!",
        "npcs": [
          {
            "id": "npc_3_1",
            "name": "Đội Trưởng deps.py",
            "x": 9,
            "y": 4,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#475569",
              "cap": "#1d4ed8",
              "coat": "#1e40af",
              "coatSh": "#1e3a8a",
              "coatHi": "#3b82f6",
              "pants": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào mừng tới Pháo Đài RBAC! Nghe kỹ bí kíp staff_scope và cấm truyền ?token= trên URL!",
            "knowledgeTitle": "staff_scope, 5 Roles & Khóa Supabase Public API",
            "knowledgeHtml": "\n          • <strong>5 Roles:</strong> <code>ADMIN</code>, <code>DIRECTOR</code>, <code>HR_MANAGER</code>, <code>STORE_MANAGER</code>, <code>EMPLOYEE</code>.<br>\n          • <strong>staff_scope (router.py &amp; deps.py):</strong> Mọi router nghiệp vụ gắn <code>Depends(staff_scope)</code> → đổi <code>ADMIN</code> thành <code>EMPLOYEE</code>! ADMIN chỉ dùng cổng <code>/admin</code>.<br>\n          • <strong>Cấm ?token= trên URL:</strong> Tải Excel bằng <code>api.getBlob()</code> gửi <code>Authorization: Bearer</code>.<br>\n          • <strong>Khóa PostgREST công khai:</strong> <code>REVOKE ALL</code> đối với <code>anon</code> và <code>authenticated</code> trên schema <code>public</code> của Supabase."
          },
          {
            "id": "npc_3_2",
            "name": "Pháp Sư Mật Mã",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#6d28d9",
              "hairHi": "#c084fc",
              "coat": "#581c87",
              "coatSh": "#3b0764",
              "coatHi": "#9333ea",
              "pants": "#0f172a",
              "accent": "#4ade80",
              "glasses": true
            },
            "intro": "Hacker Brute-Force đang rình ở cổng! Nắm chắc Bcrypt, JWT HS256 & Rate Limit 429 nhé!",
            "knowledgeTitle": "Bcrypt, JWT HS256 & Chống Brute-Force (auth.py)",
            "knowledgeHtml": "\n          • <strong>Bcrypt:</strong> <code>bcrypt.gensalt()</code> sinh muối ngẫu nhiên → 2 mật khẩu giống nhau cho 2 hash khác nhau; <code>verify_password()</code> fail-closed.<br>\n          • <strong>JWT HS256:</strong> Hạn <code>480 phút</code>, chứa <code>sub, roles, iat, exp</code>.<br>\n          • <strong>Rate Limit:</strong> <code>UserRateLimiter(5 lần / 5 phút)</code> theo <code>IP + username</code> → chặn <code>HTTP 429</code>."
          }
        ],
        "wild": {
          "name": "Quái Pháo Đài RBAC",
          "species": [
            {
              "name": "Ma Trơi ?token=",
              "sprite": "token_wisp",
              "tag": "Phổ biến"
            },
            {
              "name": "Nhện Brute-Force",
              "sprite": "brute_spider",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Drone ADMIN Bypass",
              "sprite": "bypass_drone",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w3_1",
              "type": "quiz",
              "q": "Vì sao TechZone HRM loại bỏ cách truyền JWT qua query string ?token=... khi tải báo cáo Excel?",
              "opts": [
                "Vì độ dài chuẩn của URL trình duyệt không đủ chứa chuỗi JWT mã hóa HS256 có payload phân quyền",
                "Vì tham số ?token= dễ bị lộ qua lịch sử trình duyệt, proxy log và Referer; nên tải bằng api.getBlob() kèm header Bearer",
                "Vì FastAPI StreamingResponse chỉ hỗ trợ xác thực qua Cookie HttpOnly chứ không đọc được tham số query string",
                "Vì trình duyệt sẽ tự động mã hóa lại định dạng tệp .xlsx sang văn bản thuần nếu URL có chứa tham số token"
              ],
              "ans": 1,
              "exp": "Rất chuẩn an toàn thông tin! api.getBlob() trong api.ts gửi Bearer token trong header an toàn."
            },
            {
              "id": "w3_2",
              "type": "quiz",
              "q": "Trên Supabase PostgreSQL, hệ thống khóa quyền truy cập API tự sinh (PostgREST) bằng cơ chế bảo vệ nào để chặn kẻ lạ dùng anon key đọc thẳng bảng lương?",
              "opts": [
                "Xóa bỏ toàn bộ khóa ngoại công khai và chuyển các bảng nhân sự sang một schema ẩn mới",
                "Cấp quyền chỉ đọc (SELECT) cho vai trò anon để Frontend truy vấn nhanh mà không cần qua FastAPI",
                "Chạy REVOKE ALL trên mọi bảng, View và hàm thuộc schema public đối với vai trò anon và authenticated để ép mọi luồng đi qua FastAPI",
                "Mã hóa toàn bộ cột lương trong bảng payrolls bằng thuật toán Bcrypt trước khi đẩy lên Supabase"
              ],
              "ans": 2,
              "exp": "Chặn đứng việc ai đó lấy anon key gọi thẳng PostgREST đọc dữ liệu nhân sự/lương!"
            },
            {
              "id": "w3_3",
              "type": "quiz",
              "q": "Khi hai người dùng đặt cùng một mật khẩu giống nhau, vì sao hai chuỗi hash Bcrypt lưu trong DB lại khác nhau?",
              "opts": [
                "Vì bcrypt.gensalt() tạo ra chuỗi muối (salt) ngẫu nhiên khác nhau cho từng lần băm để chống Rainbow Table",
                "Vì hệ thống ghép thêm mã user_id và tên đăng nhập vào đầu mật khẩu rồi mới chạy hàm băm SHA-256 cố định",
                "Vì thuật toán Bcrypt sử dụng khóa bí mật JWT_SECRET_KEY thay đổi ngẫu nhiên sau mỗi lần khởi động lại server",
                "Vì mật khẩu đầu tiên được băm ở Frontend bằng TypeScript còn mật khẩu thứ hai được băm ở Backend Python"
              ],
              "ans": 0,
              "exp": "Chuẩn lý thuyết mật mã học! Và verify_password() thiết kế fail-closed trả False nếu có lỗi."
            },
            {
              "id": "w3_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên dependency chặn ADMIN bypass trong router.py & deps.py!",
              "code": "api_router.include_router(\n  reports.router,\n  prefix=\"/reports\",\n  dependencies=[Depends(staff_scope)]\n)",
              "blanks": [
                "Depends",
                "staff_scope"
              ],
              "exp": "Xuất sắc! Bạn đã nắm chắc cơ chế tách cổng trong <code>router.py</code> và <code>deps.py</code>!",
              "coach": "Nhớ kỹ kiến trúc tách quyền hiện tại: mọi router nghiệp vụ đều gắn <code>dependencies=[Depends(staff_scope)]</code> trong <code>router.py</code> để hạ quyền ADMIN xuống EMPLOYEE trên nghiệp vụ, chỉ cho ADMIN quản trị ở cổng <code>/admin</code>!"
            },
            {
              "id": "w3_5",
              "type": "quiz",
              "q": "Trong deps.py, hàm require_strict_roles([\"DIRECTOR\", \"HR_MANAGER\"]) khác gì so với kiểm tra phân quyền lỏng ở Frontend?",
              "opts": [
                "Frontend chỉ ẩn nút giao diện cho gọn, còn Backend đọc vai trò thật từ DB/JWT mỗi request và chặn 403 nếu không đúng quyền",
                "Frontend thực hiện chặn bảo mật mạnh hơn vì trình duyệt ngăn hoàn toàn người dùng mở công cụ Postman gọi API",
                "Backend chỉ kiểm tra tên vai trò do người dùng gửi kèm trong body JSON của request POST để tiết kiệm truy vấn DB",
                "Cả hai đều có mức độ an toàn như nhau miễn là mã nguồn React đã được đóng gói minify khi triển khai production"
              ],
              "ans": 0,
              "exp": "Chuẩn nguyên lý Zero-Trust phía Server! Ẩn nút trên UI chỉ là UX, chặn ở Backend mới là bảo mật thật.",
              "coach": "Nếu lên bàn cô mà trả lời \"em ẩn nút trên Sidebar rồi\" là mất điểm ngay! Phải giải thích rõ: ẩn trên <code>Sidebar.tsx</code> chỉ là UX; còn bảo mật thực sự nằm ở <code>deps.py</code> (<code>get_current_user</code> + <code>require_strict_roles</code>) xác thực từ JWT & DB và trả 403!"
            },
            {
              "id": "w3_6",
              "type": "quiz",
              "q": "Trong AuthContext.tsx (Frontend), hàm refreshUser() giữ vai trò gì khi người dùng cập nhật thông tin cá nhân hoặc ảnh đại diện?",
              "opts": [
                "Tự động đăng xuất người dùng về màn hình Login để buộc nhập lại mật khẩu và cấp JWT mới",
                "Gọi lại GET /auth/me để đồng bộ state user mới nhất trong Context giúp Topbar và Sidebar cập nhật tức thì không cần F5",
                "Xóa sạch toàn bộ cache localStorage rồi tải lại toàn bộ trang web bằng lệnh window.location.reload()",
                "Tự động cấp thêm quyền ADMIN tạm thời trong 5 phút để người dùng được phép đổi ảnh đại diện của mình"
              ],
              "ans": 1,
              "exp": "Chuẩn React Context flow! Kết nối mượt giữa AccountPage.tsx → AuthContext.tsx → Topbar/Sidebar!",
              "coach": "Hãy nhớ luồng cập nhật real-time bạn đã code trong <code>AuthContext.tsx</code> và <code>AccountPage.tsx</code>: sau khi upload avatar lên <code>auth.py</code> thành công, Frontend gọi <code>refreshUser()</code> để lấy lại profile từ <code>/auth/me</code>, nhờ đó <code>Topbar.tsx</code> & <code>Sidebar.tsx</code> đổi ảnh ngay lập tức không cần reload!"
            },
            {
              "id": "w3_7",
              "type": "quiz",
              "q": "Trong reports.py (commit fc218b4), vì sao tách riêng endpoint GET /api/v1/reports/branch-dashboard-stats cho Cửa hàng trưởng?",
              "opts": [
                "Để chỉ STORE_MANAGER (qua require_strict_roles) được gọi, ép branch_only=True lấy store_id của chính user và đếm đúng chi nhánh đó",
                "Vì trình duyệt Chrome không cho phép STORE_MANAGER gửi request GET đến đường dẫn /reports/dashboard-stats",
                "Để cho phép STORE_MANAGER tùy ý truyền store_id của chi nhánh khác lên URL xem đối chiếu doanh thu",
                "Vì endpoint này trả về định dạng tệp nhị phân Excel thay vì đối tượng JSON như dashboard-stats"
              ],
              "ans": 0,
              "exp": "Chuẩn bảo mật phân quyền chi nhánh! Không bao giờ để STORE_MANAGER đọc nhầm tổng số cửa hàng hay số liệu chi nhánh khác!",
              "coach": "Mở đầu file <code>reports.py</code> sẽ thấy <code>_dashboard_stats(..., branch_only=False)</code> dùng chung cho <code>/dashboard-stats</code> (<code>DIRECTOR</code>, <code>HR_MANAGER</code>) và <code>/branch-dashboard-stats</code> (<code>require_strict_roles([\"STORE_MANAGER\"])</code>, <code>branch_only=True</code>)!"
            }
          ]
        },
        "boss": {
          "name": "Hacker Brute-Force",
          "sprite": "hacker",
          "x": 30,
          "y": 13,
          "rewardCoins": 105,
          "rewardXp": 125,
          "taunt": "Hehe! Ta sẽ spam 100 mật khẩu và dùng nick ADMIN chui vào xem báo cáo lương!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi tài khoản ADMIN gọi vào /api/v1/reports/dashboard-stats (router nghiệp vụ có gắn staff_scope), điều gì xảy ra?",
              "opts": [
                "ADMIN có quyền cao nhất nên tự động bypass qua require_strict_roles và xem trọn toàn bộ dữ liệu lương",
                "Hệ thống tự động chuyển hướng request của ADMIN sang cổng /admin để trả về danh sách người dùng",
                "Hệ thống trả về mã 200 OK kèm dữ liệu rỗng để ẩn thông tin mà không báo lỗi phân quyền",
                "staff_scope hạ ngữ cảnh ADMIN xuống EMPLOYEE rồi require_strict_roles từ chối bằng lỗi 403 Forbidden"
              ],
              "ans": 3,
              "exp": "Tường lửa RBAC bất khả xâm phạm! ADMIN chỉ quản trị trên cổng /admin."
            },
            {
              "type": "quiz",
              "q": "Khi kẻ tấn công nhập sai mật khẩu quá 5 lần trong vòng 5 phút ở /auth/login, API trả về mã trạng thái HTTP nào?",
              "opts": [
                "401 Unauthorized kèm thông báo khóa vĩnh viễn tài khoản trong bảng users",
                "403 Forbidden và tự động xóa token cũ trong cơ sở dữ liệu kiểm toán",
                "429 Too Many Requests từ UserRateLimiter theo cặp địa chỉ IP và username",
                "503 Service Unavailable để tạm ngưng toàn bộ endpoint đăng nhập trong 5 phút"
              ],
              "ans": 2,
              "exp": "UserRateLimiter(max_requests=5, window_seconds=300) trả ngay HTTP 429!"
            },
            {
              "type": "cloze",
              "q": "⌨️ NIỆM CHÚ MÃ HÓA: Hoàn thiện Bcrypt & JWT trong security.py!",
              "code": "def get_password_hash(password: str) -> str:\n  salt = bcrypt.gensalt()\n  return bcrypt.hashpw(password.encode(\"utf-8\"), salt).decode(\"utf-8\")\n\ndef create_access_token(subject, roles):\n  return jwt.encode({\"sub\": str(subject), \"roles\": roles}, settings.JWT_SECRET_KEY, algorithm=\"HS256\")",
              "blanks": [
                "gensalt",
                "hashpw",
                "JWT_SECRET_KEY",
                "HS256"
              ],
              "exp": "Hacker Brute-Force đã bị tống giam! Huy Hiệu Bảo Mật 🛡️ thuộc về bạn!"
            }
          ]
        }
      },
      {
        "id": 4,
        "code": "ZONE 4",
        "name": "Thành Phố Tài Khoản",
        "badgeName": "🔑 Tài Khoản",
        "biome": "autumn",
        "particle": "leaf",
        "story": {
          "chapter": "CHƯƠNG 4 • TRẬN CHIẾN 5 ĐIỂM NỀN TẢNG CRUD",
          "crisis": "Chức năng Thêm – Sửa – Xóa – Tìm kiếm chiếm tới 5 ĐIỂM cơ bản trong bảng điểm chấm đồ án! Búa Hard-Delete đang đe dọa làm gãy khóa ngoại lịch sử của 18 bảng liên quan đến users.",
          "whyWild": "Xử lý đủ 5/5 sự cố trong công viên mùa thu để thuộc nằm lòng từng bước luồng CRUD 3 lớp, Smart Soft/Hard Delete, tự khóa khi nghỉ việc và Audit Log.",
          "whyBoss": "Đập tan Búa Hard-Delete Mù Quáng bằng câu SQL đếm tham chiếu 4 bảng để bảo vệ trọn vẹn 5 điểm nền tảng!"
        },
        "theme": {
          "grass": "#fdba74",
          "grass2": "#f5ad62",
          "grassHi": "#ffedd5",
          "grassSh": "#c2410c",
          "tallDark": "#7c2d12",
          "tallMid": "#ea580c",
          "tallHi": "#fed7aa",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#b45309",
          "tree": "#9a3412",
          "treeTop": "#ea580c",
          "treeHi": "#fdba74",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fef08a",
          "skyTop": "#fb923c",
          "skyBot": "#fef3c7",
          "ground": "#f59e0b"
        },
        "map": [
          "################################################################",
          "#....F........\"\"\"\"\"\"......F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#.............\"\"\"\"\"\".................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..L..........\"\"\"\"\"\"...............................============#",
          "#....================..............................=......F...=#",
          "#....=..T...........=..............................=..~~~~....=#",
          "#....=..............========....L..................=..~O~~.L..=#",
          "#....=..\"\"\"\"\"\"......=......=.......==========..=====..~~~~....=#",
          "#....=..\"\"\"\"\"\"..L...=......=.......=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"\"\"......=......=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#....================......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........=======.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..F....................=........=......=......L...=#",
          "#..~~~~....=..=================================================G",
          "#..~O~~....=....===.......................=........=..........=#",
          "#..~~~~....=....===....\"\"\"\"\"\"..L.....F....=........=..F.......=#",
          "#..F.......=....===....\"\"\"\"\"\"........\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\".=....===....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\".=..L.===..................\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\".=....===========..F............=........=..........=#",
          "#..........=.........................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 3,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 3"
          },
          {
            "x": 38,
            "y": 6,
            "toZone": 96,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Phương Tiện"
          }
        ],
        "structures": [
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          }
        ],
        "signText": "🔑 Thành Phố Tài Khoản Mùa Thu: Ôn trọn bộ CRUD 5 ĐIỂM, Smart Delete & Avatar Real-time! Xử lý đủ 5/5 Quái Phố Tài Khoản để mở Cổng Boss!",
        "npcs": [
          {
            "id": "npc_4_1",
            "name": "Quản Đốc users.py",
            "x": 10,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#ea580c",
              "coatSh": "#9a3412",
              "coatHi": "#fb923c",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Đừng quên phần CRUD Thêm – Sửa – Xóa – Tìm kiếm chiếm tận 5 ĐIỂM cơ bản! Nắm trọn luồng 3 lớp trước khi gặp Búa Hard-Delete!",
            "knowledgeTitle": "CRUD Thêm–Sửa–Xóa–Tìm Kiếm (5 Điểm Cơ Bản!) & Smart Delete",
            "knowledgeHtml": "\n          • <strong>Luồng <code>CRUD 5 điểm</code> (<code>UserAccessPage</code> → <code>api.ts</code> → <code>users.py</code> → Supabase):</strong><br>\n          • <strong>Xem &amp; Tìm kiếm:</strong> <code>GET /users</code> + lọc client-side bằng <code>useMemo</code> + tìm không dấu trong <code>EmployeeSearchSelect</code> + phân trang <code>audit_logs.py</code>.<br>\n          • <strong>Thêm (POST) &amp; Sửa (PUT):</strong> Check trùng username/email, ràng buộc 1-1 <code>employee_id</code>, băm Bcrypt, 1 user = 1 role, chống tự khóa/tự gỡ ADMIN.<br>\n          • <strong>Xóa (Smart Delete):</strong> Đếm tham chiếu 4 bảng → <code>&gt; 0</code> thì Soft Delete (<code>is_active=FALSE</code>), <code>= 0</code> mới Hard Delete. Reset pass về <code>TechZone@2026</code>."
          },
          {
            "id": "npc_4_2",
            "name": "Chuyên Viên Hồ Sơ",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#475569",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#334155",
              "accent": "#ffffff",
              "glasses": true
            },
            "intro": "Nhớ 3 chi tiết ăn điểm về Nghỉ việc, Avatar và UX Modal ở commit mới nhất 2e02759 nhé!",
            "knowledgeTitle": "Tự khóa khi nghỉ việc, Avatar Real-time & UX Modal",
            "knowledgeHtml": "\n          • <strong>Tự khóa khi thôi việc (resignations.py):</strong> Duyệt đơn thôi việc → tự động <code>UPDATE users SET is_active = FALSE</code> + ghi <code>audit_logs</code>.<br>\n          • <strong>Avatar Real-time (AccountPage):</strong> Upload Base64 ≤ 5MB → đồng bộ <code>users.avatar_url</code> + <code>employees.avatar</code> → gọi <code>refreshUser()</code> cập nhật Topbar/Sidebar không cần F5.<br>\n          • <strong>UX Modal (UserAccessPage):</strong> Có xác nhận mật khẩu + <code>Eye/EyeOff</code> + phím <code>Escape</code> + <code>overlayMouseDownTargetRef</code> chống đóng nhầm khi bôi đen chữ."
          },
          {
            "id": "npc_4_shop",
            "name": "Trà Sữa Chi Nhánh 4",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#ffffff",
              "apron": true
            },
            "intro": "Bổ sung Trà Sữa & Khiên ở chi nhánh Thành Phố Mùa Thu nhé!"
          }
        ],
        "wild": {
          "name": "Quái Phố Tài Khoản",
          "species": [
            {
              "name": "Bot Xóa Nhầm",
              "sprite": "orphan_bot",
              "tag": "Phổ biến"
            },
            {
              "name": "Cáo Trùng Email",
              "sprite": "mail_fox",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Hồn Ma Mật Khẩu",
              "sprite": "pass_phantom",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w4_1",
              "type": "quiz",
              "q": "Trong users.py, khi Quản trị viên thực hiện đặt lại mật khẩu (Reset Password), hệ thống áp dụng chính sách nào?",
              "opts": [
                "Đặt lại về hằng số DEFAULT_RESET_PASSWORD = \"TechZone@2026\", băm Bcrypt rồi ghi nhận vào audit_logs",
                "Sinh chuỗi ngẫu nhiên 6 chữ số rồi lưu dạng văn bản thuần vào cột temp_password của bảng users",
                "Đặt mật khẩu mới trùng với mã nhân viên (employee_code) và tự động đăng xuất toàn bộ hệ thống",
                "Xóa bỏ bản ghi tài khoản cũ rồi tạo một user_id mới với vai trò mặc định là EMPLOYEE"
              ],
              "ans": 0,
              "exp": "Đúng! DEFAULT_RESET_PASSWORD = \"TechZone@2026\" (được băm Bcrypt trước khi lưu và ghi Audit Log)!"
            },
            {
              "id": "w4_2",
              "type": "quiz",
              "q": "Endpoint GET /api/v1/users/linkable-employees được xây dựng để giải quyết yêu cầu CRUD nào?",
              "opts": [
                "Lấy toàn bộ danh sách nhân viên đã nghỉ việc để Quản trị viên xóa hẳn tài khoản lịch sử",
                "Lấy danh sách các tài khoản ADMIN và DIRECTOR đang hoạt động để phân công duyệt phép 2 cấp",
                "Trả về các nhân viên đang làm việc và chưa gắn với tài khoản nào nhằm đảm bảo liên kết 1-1",
                "Đồng bộ lại họ tên và ảnh đại diện từ bảng users sang toàn bộ hồ sơ nhân sự trong bảng employees"
              ],
              "ans": 2,
              "exp": "Chuẩn ràng buộc 1-1! Kết hợp với component EmployeeSearchSelect hỗ trợ tìm kiếm không dấu tiếng Việt."
            },
            {
              "id": "w4_3",
              "type": "quiz",
              "q": "Trong auth.py, API đổi mật khẩu (/change-password) dùng cơ chế khóa SQL nào để tránh xung đột cập nhật đồng thời?",
              "opts": [
                "Sử dụng LOCK TABLE users IN ACCESS EXCLUSIVE MODE khóa toàn bộ bảng tài khoản",
                "Sử dụng SELECT ... FOR UPDATE để khóa đúng dòng user đang đổi mật khẩu trong transaction",
                "Sử dụng pg_advisory_xact_lock trên toàn bộ chi nhánh của nhân viên đang gửi yêu cầu",
                "Không cần khóa ở tầng DB mà chỉ vô hiệu hóa nút bấm ở Frontend bằng biến trạng thái loading"
              ],
              "ans": 1,
              "exp": "Chính xác! SELECT ... FOR UPDATE khóa dòng user trong transaction khi xác thực mật khẩu cũ và cập nhật hash mới!"
            },
            {
              "id": "w4_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Hoàn thiện quy tắc Soft Delete khi user đã có dữ liệu tham chiếu lịch sử!",
              "code": "if total_refs > 0:\n  # Soft Delete bảo toàn khóa ngoại\n  UPDATE users SET is_active = FALSE WHERE user_id = :uid",
              "blanks": [
                "total_refs",
                "is_active"
              ],
              "exp": "Xuất sắc! Bạn đã nắm chắc nhánh Soft Delete trong <code>users.py</code>!",
              "coach": "Nhớ logic Smart Delete 2 nhánh trong <code>users.py</code>: đếm <code>total_refs</code> trên 4 bảng lịch sử; nếu <code>&gt; 0</code> thì Soft Delete (<code>is_active = FALSE</code>), chỉ khi <code>= 0</code> mới cho Hard Delete!"
            },
            {
              "id": "w4_5",
              "type": "quiz",
              "q": "Khi Quản trị viên thực hiện Sửa tài khoản (PUT /api/v1/users/{id}) trong users.py, hệ thống có hai chốt chặn tự bảo vệ nào?",
              "opts": [
                "Không cho phép ADMIN tự khóa chính tài khoản mình đang đăng nhập và không cho tự gỡ quyền ADMIN của chính mình",
                "Không cho phép đổi địa chỉ email nếu tài khoản đó đã từng tạo ít nhất một bản ghi trong bảng audit_logs",
                "Không cho phép chỉnh sửa bất kỳ tài khoản nào thuộc vai trò HR_MANAGER hoặc DIRECTOR trong giờ hành chính",
                "Bắt buộc phải nhập lại mật khẩu hiện tại của nhân viên bị sửa mới cho phép cập nhật vai trò mới trong user_roles"
              ],
              "ans": 0,
              "exp": "Quá chắc nghiệp vụ! Chống tự khóa và tự gỡ quyền ADMIN tránh tình huống hệ thống mất sạch quản trị viên!",
              "coach": "Đây là điểm cộng cực lớn khi cô hỏi về chức năng Sửa (Update) trong phần <code>CRUD 5 điểm</code>! Mở <code>users.py</code> xem ngay 2 chốt an toàn: kiểm tra <code>target_user_id == current_user[\"user_id\"]</code> để chặn tự khóa (<code>is_active=False</code>) và chặn tự gỡ role <code>ADMIN</code>!"
            },
            {
              "id": "w4_6",
              "type": "quiz",
              "q": "Trong audit_logs.py và UserAccessPage.tsx, dữ liệu Nhật ký kiểm toán được truy xuất theo cơ chế nào để tránh quá tải khi log lớn?",
              "opts": [
                "Tải toàn bộ hàng chục nghìn dòng audit_logs trong một lần gọi GET duy nhất rồi lưu vào biến state của trình duyệt",
                "Áp dụng phân trang phía máy chủ (LIMIT/OFFSET hoặc page/page_size) kèm bộ lọc theo hành động, đối tượng và thời gian",
                "Chỉ lưu lại tối đa 50 dòng log mới nhất trong bảng audit_logs và tự động xóa vĩnh viễn các dòng log cũ hơn",
                "Tách mỗi loại hành động CREATE, UPDATE, DELETE thành 3 cơ sở dữ liệu PostgreSQL riêng biệt khác nhau"
              ],
              "ans": 1,
              "exp": "Chuẩn hiệu năng thực tế! Kết hợp phân trang ở audit_logs.py giúp trang quản trị luôn mượt mà.",
              "coach": "Nhớ phân biệt rõ: bảng <code>users</code> ít dòng nên lọc nhanh client-side bằng <code>useMemo</code> ở <code>UserAccessPage.tsx</code>, còn <code>audit_logs.py</code> tăng trưởng liên tục theo thời gian nên bắt buộc dùng phân trang & lọc phía Server!"
            },
            {
              "id": "w4_7",
              "type": "quiz",
              "q": "Biến overlayMouseDownTargetRef trong UserAccessPage.tsx (commit 2e02759) giải quyết lỗi UX nào khi thao tác trên Modal Thêm/Sửa user?",
              "opts": [
                "Ngăn modal tự đóng nhầm khi người dùng nhấn bôi đen chữ bên trong form rồi vô tình thả chuột ra ngoài vùng backdrop",
                "Tự động lưu nháp tên đăng nhập và mật khẩu vào sessionStorage mỗi khi người dùng nhấn phím Escape",
                "Chặn trình duyệt tự động điền mật khẩu đã lưu từ các trang web khác vào ô xác nhận mật khẩu",
                "Khóa hoàn toàn con lăn cuộn trang của bảng danh sách tài khoản trong lúc đang gọi API xóa user"
              ],
              "ans": 0,
              "exp": "Chi tiết UX cực tinh tế! Chỉ đóng modal khi CẢ mousedown VÀ click đều diễn ra trực tiếp trên chính modal-overlay (cùng với phím Escape)!",
              "coach": "Khi cô hỏi về trải nghiệm giao diện modal ở <code>UserAccessPage.tsx</code>, nêu 3 điểm mới: xác nhận <code>confirmPassword</code> + nút mắt ẩn/hiện, phím <code>Escape</code> đóng nhanh, và <code>overlayMouseDownTargetRef</code> chống đóng nhầm khi bôi đen chữ!"
            },
            {
              "id": "w4_8",
              "type": "quiz",
              "q": "Ở audit_logs.py và AdvancedSearchModal.tsx (commit 0813ceb), kiểu dữ liệu và bộ chọn ngày được nâng cấp thế nào?",
              "opts": [
                "audit_logs.py đổi start_date/end_date thành Optional[date] để validate ngay ở FastAPI; Frontend thay <input type=\"date\"> bằng <DatePicker editable />",
                "Bỏ hoàn toàn bộ lọc ngày trong audit_logs.py và chỉ cho phép tìm theo username dạng chuỗi tự do",
                "Lưu trường ngày lọc dưới dạng số nguyên Unix timestamp tính bằng mili-giây trong câu SQL",
                "Dùng ô text tự gõ định dạng MM-DD-YYYY mà không qua kiểm tra kiểu Pydantic ở tầng API"
              ],
              "ans": 0,
              "exp": "Chuẩn đồng bộ Backend-Frontend! Optional[date] chặn chuỗi ngày lỗi ngay ở tầng validation trước khi chạm vào SQL.",
              "coach": "Kiểm tra lại dòng 1 của <code>AdvancedSearchModal.tsx</code> (import <code>DatePicker</code>) và chữ ký hàm <code>get_audit_logs</code> trong <code>audit_logs.py</code> (<code>start_date: Optional[date]</code>, <code>end_date: Optional[date]</code>)!"
            }
          ]
        },
        "boss": {
          "name": "Búa Hard-Delete Mù Quáng",
          "sprite": "hammer",
          "x": 30,
          "y": 13,
          "rewardCoins": 115,
          "rewardXp": 140,
          "taunt": "Xóa user là cứ DELETE FROM users thẳng tay! Hợp đồng với bảng lương kệ nó lỗi!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trong luồng Thêm tài khoản (POST /api/v1/users — CRUD 5 điểm), Backend thực hiện kiểm tra gì trước khi INSERT?",
              "opts": [
                "Chỉ kiểm tra username không rỗng ở Pydantic schema rồi INSERT thẳng vào bảng users để DB tự báo lỗi",
                "Kiểm tra quyền HR_MANAGER, tạo mật khẩu ngẫu nhiên và tự động gắn đồng thời cả 3 vai trò mặc định",
                "Xác thực quyền ADMIN, kiểm trùng username/email, check employee_id 1-1, băm Bcrypt, gán 1 role và ghi audit_logs",
                "Kiểm tra danh sách tài khoản trên Frontend bằng useMemo, nếu không trùng thì Backend bỏ qua bước kiểm tra DB"
              ],
              "ans": 2,
              "exp": "Chuẩn luồng CRUD 3 lớp! Đảm bảo toàn vẹn dữ liệu 1-1 và ghi đầy đủ Audit Log."
            },
            {
              "type": "quiz",
              "q": "Khi duyệt đơn thôi việc nhân viên trong resignations.py, hệ thống xử lý tài khoản đăng nhập liên kết ra sao?",
              "opts": [
                "Chuyển vai trò của tài khoản từ vai trò cũ xuống EMPLOYEE để vẫn vào xem được phiếu lương cũ",
                "Thực hiện Hard Delete xóa hẳn dòng tài khoản trong bảng users và xóa luôn toàn bộ user_roles",
                "Giữ nguyên tài khoản hoạt động cho đến hết tháng hiện tại rồi mới để Quản trị viên tự khóa tay",
                "Tự động chạy UPDATE users SET is_active = FALSE để khóa đăng nhập ngay lập tức và ghi audit_logs"
              ],
              "ans": 3,
              "exp": "Tự động vô hiệu hóa tài khoản ngay lập tức — đúng nghiệp vụ doanh nghiệp!"
            },
            {
              "type": "quiz",
              "q": "Trong UserAccessPage.tsx (commit 2e02759), biến overlayMouseDownTargetRef được thêm vào để khắc phục lỗi UX nào?",
              "opts": [
                "Ngăn đóng nhầm modal khi người dùng bôi đen chữ bên trong rồi kéo thả chuột ra ngoài nền backdrop",
                "Tự động lưu nháp dữ liệu biểu mẫu vào localStorage khi người dùng vô tình bấm phím Escape",
                "Ngăn gửi trùng hai request POST /users khi người dùng nhấn đúp nhanh vào nút xác nhận tạo tài khoản",
                "Theo dõi vị trí con trỏ chuột để tự động cuộn danh sách nhân viên trong dropdown EmployeeSearchSelect"
              ],
              "ans": 0,
              "exp": "Cực tinh tế! Chỉ đóng modal khi cả mousedown và click đều diễn ra trên chính backdrop."
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS: Gõ câu SQL đếm tổng tham chiếu lịch sử của :uid trên 4 bảng cho Smart Delete!",
              "code": "SELECT\n  (SELECT COUNT(*) FROM contracts WHERE created_by = :uid OR activated_by = :uid OR terminated_by = :uid)\n  + (SELECT COUNT(*) FROM resignation_requests WHERE created_by = :uid OR approved_by = :uid)\n  + (SELECT COUNT(*) FROM overtime_requests WHERE created_by = :uid OR reviewed_by = :uid)\n  + (SELECT COUNT(*) FROM payroll_manual_adjustments WHERE edited_by = :uid)\n  AS total_refs;",
              "mustHave": [
                "COUNT",
                "contracts",
                "resignation_requests",
                "overtime_requests",
                "total_refs"
              ],
              "hint": "Cộng 4 subquery COUNT(*) từ contracts, resignation_requests, overtime_requests, payroll_manual_adjustments AS total_refs;",
              "exp": "Búa Hard-Delete vỡ tan! Bạn đã mở khóa Huy Hiệu Tài Khoản 🔑!"
            }
          ]
        }
      },
      {
        "id": 5,
        "code": "ZONE 5",
        "name": "Tháp Tuyết TCOW & Ma Trận",
        "badgeName": "📊 Thống Kê",
        "biome": "snow",
        "particle": "snow",
        "story": {
          "chapter": "CHƯƠNG 5 • CỬA ẢI GÓI 70%–100%: THỐNG KÊ & MA TRẬN",
          "crisis": "Đây là phân hệ giá trị cao nhất do chính bạn xây dựng: Main-Subform (thiếu trừ 1đ), Lọc nâng cao AND/OR/NOT, 3 Ma trận Quý/Năm, LEFT JOIN LATERAL và TCOW 23.5%.",
          "whyWild": "Vượt qua đủ 5/5 thử thách trên đỉnh tuyết để nắm chắc từng công thức bảo hiểm, câu SQL Pivot và kiến trúc xuất Excel đa sheet.",
          "whyBoss": "Hạ gục Rồng Ma Trận 4 Quý bằng câu SQL Pivot ≤ 10 dòng để chứng minh bạn sẵn sàng đăng ký Gói 100%!"
        },
        "theme": {
          "grass": "#bae6fd",
          "grass2": "#a5dcfb",
          "grassHi": "#f0f9ff",
          "grassSh": "#38bdf8",
          "tallDark": "#0c4a6e",
          "tallMid": "#0284c7",
          "tallHi": "#e0f2fe",
          "path": "#ffffff",
          "pathAlt": "#e0f2fe",
          "pathHi": "#ffffff",
          "pathBorder": "#0284c7",
          "tree": "#0c4a6e",
          "treeTop": "#0284c7",
          "treeHi": "#e0f2fe",
          "water": "#2563eb",
          "waterDeep": "#1e3a8a",
          "flower": "#facc15",
          "skyTop": "#0284c7",
          "skyBot": "#e0f2fe",
          "ground": "#7dd3fc"
        },
        "map": [
          "################################################################",
          "#~~~~...L....\"\"\"\"\"\"....L....F..~~~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~~O........\"\"\"\"\"\"............~~~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~~...================...........................============#",
          "#.......=..............=....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T...=......F.......=....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..======.....===......=....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=..........===......=====.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\"....===..........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\".=========...L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\".=.......=.......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.......=========.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..FF...=...............=........=......=......L...=#",
          "#..L..~~~~.=.......============================================G",
          "#.....~O~~.=========......................=........=..........=#",
          "#.....~~~~....===.....\"\"\"\"\"\"..L......F....=........=..F.......=#",
          "#..\"\"\"\"\"\".....===.....\"\"\"\"\"\".........\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F..===.....\"\"\"\"\"\".........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\".....===....................\"\"\"\".=..L.....=..........=#",
          "#......L..=============.....F.............=........=..........=#",
          "#~~~~..........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 4,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 4"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ],
        "signText": "📊 Tháp Tuyết TCOW & Ma Trận: Nắm chắc LEFT JOIN LATERAL, TCOW 23.5%, Main-Subform và xử lý đủ 5/5 Quái Tuyết để thách đấu Rồng Ma Trận 4 Quý!",
        "npcs": [
          {
            "id": "npc_5_1",
            "name": "Kiến Trúc Sư reports.py",
            "x": 11,
            "y": 5,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#7dd3fc",
              "pants": "#1e293b",
              "accent": "#ffffff",
              "glasses": true
            },
            "intro": "Đây là phân hệ \"nặng ký\" nhất của cậu! Nhớ LATERAL, TCOW 23.5% và Excel đa sheet trước khi đấu Rồng 4 Quý!",
            "knowledgeTitle": "LEFT JOIN LATERAL, TCOW 23.5% & Xuất Excel/A4",
            "knowledgeHtml": "\n          • <strong>Point-in-time SQL:</strong> <code>/monthly-status</code> &amp; <code>/demographics</code> dùng <code>LEFT JOIN LATERAL (... ORDER BY ACTIVE→TERMINATED LIMIT 1)</code> lấy đúng 1 HĐ cho mỗi NV.<br>\n          • <strong>TCOW (/payroll-fund):</strong> <code>TCOW = Gross + 23.5% DN đóng</code> (17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ), cảnh báo khi ≥ 95% <code>budget_cap</code>.<br>\n          • <strong>Excel &amp; In A4:</strong> <code>create_multisheet_excel</code> (4 sheet Overview, 2 sheet TCOW), <code>vietnamese_number.py</code> đọc tiền chữ."
          },
          {
            "id": "npc_5_2",
            "name": "Nghệ Nhân Main-Subform",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#065f46",
              "hairHi": "#34d399",
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Nhớ 3 Ma trận Quý/Năm, Main-Subform (thiếu -1đ!) và câu SQL Pivot 4 Quý bằng FILTER nhé!",
            "knowledgeTitle": "Main-Subform, Lọc AND/OR/NOT & SQL Ma Trận 4 Quý",
            "knowledgeHtml": "\n          • <strong>Main-Subform (ReportsPage.tsx):</strong> Trái = Biểu đồ/Ma trận Quý-Năm; bấm vào trượt ngang panel Subform bên phải hiển thị N bản ghi con + bộ lọc <code>AND/OR/NOT/&gt;/&gt;=</code>.<br>\n          • <strong>3 Ma trận Quý/Năm:</strong> <code>/matrix/quarterly-payroll</code>, <code>/matrix/by-store</code>, <code>/matrix/by-employee</code>.<br>\n          • <strong>Bí kíp SQL Pivot 4 Quý:</strong> <code>SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('01','02','03'))</code>."
          }
        ],
        "wild": {
          "name": "Quái Tháp Tuyết TCOW",
          "species": [
            {
              "name": "Băng Tinh Pivot",
              "sprite": "frost_pivot",
              "tag": "Phổ biến"
            },
            {
              "name": "Sói Lệch 23.5%",
              "sprite": "burden_wolf",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Chim Cánh Cụt View Cũ",
              "sprite": "view_penguin",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w5_1",
              "type": "quiz",
              "q": "Tỷ lệ 23.5% chi phí doanh nghiệp đóng thêm trong công thức TCOW (/reports/payroll-fund) gồm 4 cấu phần nào?",
              "opts": [
                "10.5% BHXH + 8% BHYT + 3% BHTN + 2% thuế TNCN khấu trừ tại nguồn",
                "17.5% BHXH + 3% BHYT + 1% BHTN + 2% Kinh phí Công đoàn (KPCĐ)",
                "15% BHXH + 4.5% BHYT + 2% BHTN + 2% quỹ thưởng doanh số quý",
                "8% BHXH + 1.5% BHYT + 1% BHTN + 13% phụ cấp trách nhiệm chi nhánh"
              ],
              "ans": 1,
              "exp": "Chính xác tuyệt đối! 17.5 + 3 + 1 + 2 = 23.5% trên nền lương đóng BH (insurance_base)!"
            },
            {
              "id": "w5_2",
              "type": "quiz",
              "q": "Vì sao /reports/monthly-status và /demographics dùng LEFT JOIN LATERAL (... LIMIT 1) thay vì LEFT JOIN thường hoặc View cũ?",
              "opts": [
                "Vì PostgreSQL không cho phép sử dụng hàm tổng hợp COUNT cùng với View trên Supabase",
                "Vì LEFT JOIN LATERAL giúp tự động sắp xếp bảng chữ cái theo tên chi nhánh nhanh hơn ORDER BY",
                "Để chọn đúng duy nhất 1 hợp đồng ưu tiên (ACTIVE → TERMINATED) tại thời điểm báo cáo, tránh nhân đôi nhân viên",
                "Vì LEFT JOIN thường chỉ ghép được tối đa 2 bảng còn LATERAL cho phép ghép đồng thời nhiều bảng hơn"
              ],
              "ans": 2,
              "exp": "Chuẩn point-in-time analytics! Không bao giờ bị đếm trùng 1 người có 2 hợp đồng!"
            },
            {
              "id": "w5_3",
              "type": "quiz",
              "q": "Trong bộ tiêu chí chấm của cô, màn hình Main-Subform (Master-Detail) trên ReportsPage.tsx hoạt động thế nào và quan trọng ra sao?",
              "opts": [
                "Chỉ là yêu cầu cộng điểm khuyến khích; bấm nút xuất Excel sẽ tự mở một tab trình duyệt mới",
                "Là yêu cầu bắt buộc (thiếu trừ 1 điểm); chọn thanh biểu đồ/ma trận bên trái để trượt panel danh sách con bên phải",
                "Là tính năng chỉ áp dụng cho màn hình đăng nhập để tách biểu mẫu nhập mật khẩu và đặt lại mật khẩu",
                "Là cách gọi khác của thanh điều hướng Sidebar nằm bên trái khi chuyển qua lại giữa các trang quản lý"
              ],
              "ans": 1,
              "exp": "Đúng! ReportsPage.tsx đã có giao diện Main-Subform rõ ràng: bấm thanh biểu đồ/dòng ma trận bên trái → trượt panel chi tiết N nhân sự bên phải!"
            },
            {
              "id": "w5_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền mệnh đề PostgreSQL dùng để Pivot tổng lương Quý 1 trong 1 dòng SQL!",
              "code": "SUM(p.net_salary) FILTER (\n  WHERE RIGHT(p.salary_period, 2) IN ('01','02','03')\n) AS q1_net",
              "blanks": [
                "FILTER",
                "RIGHT"
              ],
              "exp": "Phá vỡ thành công! Bạn đã thuộc cú pháp Pivot gọn nhất trong <code>reports.py</code>!",
              "coach": "Khi cô yêu cầu gõ SQL thống kê theo Quý trong ≤ 10 dòng, dùng <code>SUM(...) FILTER (WHERE RIGHT(salary_period, 2) IN (...))</code> ngắn gọn và sạch hơn rất nhiều so với viết 4 nhánh <code>CASE WHEN</code>!"
            },
            {
              "id": "w5_5",
              "type": "quiz",
              "q": "Trong excel_exporter.py, hàm create_multisheet_excel() xử lý xuất báo cáo Báo Cáo Tổng Quan và Quỹ Lương TCOW như thế nào?",
              "opts": [
                "Ghi toàn bộ dữ liệu ra định dạng CSV thô không có định dạng rồi đổi đuôi tệp thành .xlsx trước khi trả về",
                "Dùng openpyxl tạo workbook nhiều sheet có định dạng tiêu đề, độ rộng cột, định dạng tiền tệ rồi stream qua BytesIO",
                "Chụp ảnh màn hình các biểu đồ trên trình duyệt React rồi chèn hình ảnh tĩnh vào từng trang tính của file Excel",
                "Lưu tạm file Excel ra ổ đĩa C:\\ của máy chủ Backend rồi trả về đường dẫn tệp cục bộ cho trình duyệt tự mở"
              ],
              "ans": 1,
              "exp": "Chuẩn xuất báo cáo chuyên nghiệp! Streaming từ BytesIO không để lại file rác trên ổ đĩa server.",
              "coach": "Mở ngay <code>excel_exporter.py</code> để nhớ kỹ 3 từ khóa ghi điểm: <code>openpyxl</code> + <code>BytesIO</code> (tạo trong RAM không lưu rác ổ cứng) + <code>StreamingResponse</code> trả về qua <code>api.getBlob()</code>!"
            },
            {
              "id": "w5_6",
              "type": "quiz",
              "q": "Bộ lọc tìm kiếm nâng cao trong AdvancedSearchModal.tsx đáp ứng yêu cầu #5 của cô bằng tổ hợp toán tử nào?",
              "opts": [
                "Chỉ hỗ trợ tìm kiếm gần đúng theo một từ khóa họ tên duy nhất bằng hàm includes() không phân biệt hoa thường",
                "Cho phép ghép nhiều điều kiện động với tổ hợp logic AND / OR, phủ định NOT và so sánh số học > / >=",
                "Chỉ cho phép lọc theo đúng hai tiêu chí cố định là phòng ban và trạng thái hợp đồng trên thanh công cụ",
                "Bắt buộc người dùng tự gõ trực tiếp mệnh đề SQL WHERE vào ô văn bản rồi gửi nguyên chuỗi xuống PostgreSQL"
              ],
              "ans": 1,
              "exp": "Chuẩn yêu cầu #5 của cô! Có cả AND, OR, NOT và phép so sánh > / >= đánh giá tuần tự bằng reduce().",
              "coach": "Nhớ kiểm tra lại <code>AdvancedSearchModal.tsx</code>! Khi cô kiểm tra Yêu cầu #5, bạn phải demo tạo ít nhất 2 dòng điều kiện nối bằng <code>AND/OR</code>, bật công tắc <code>NOT</code> và chọn phép so sánh <code>&gt;</code> hoặc <code>&gt;=</code> ngay trên Subform của <code>ReportsPage.tsx</code>!"
            },
            {
              "id": "w5_7",
              "type": "quiz",
              "q": "Trong reports.py (commit fc218b4), hàm get_headcount_trend() đã được viết lại tối ưu hiệu năng so với vòng lặp N tháng trước đây như thế nào?",
              "opts": [
                "Chuyển từ vòng lặp N+1 câu truy vấn từng tháng sang 1 câu SQL CTE duy nhất dùng generate_series và count(*) FILTER (WHERE ...)",
                "Tách mỗi tháng thành 3 kết nối AsyncSession chạy song song nhằm ép mở toàn bộ giới hạn kết nối của pooler",
                "Lưu tĩnh kết quả biến động nhân sự vào một tệp JSON trên ổ đĩa rồi trả trực tiếp không cần truy vấn DB",
                "Chỉ tính toán quân số ở Frontend bằng cách tải toàn bộ bảng employees rồi nhóm theo tháng bằng JavaScript"
              ],
              "ans": 0,
              "exp": "Đỉnh cao tối ưu SQL! Chỉ đúng 1 round-trip database với generate_series + count(*) FILTER (WHERE ...) cho toàn bộ chuỗi 6–24 tháng!",
              "coach": "Mở ngay <code>get_headcount_trend</code> trong <code>reports.py</code>! Cú pháp CTE <code>WITH bounds AS (...), months AS (SELECT generate_series(...)) ... count(*) FILTER (WHERE ...)</code> dẹp sạch lỗi N+1 query!"
            },
            {
              "id": "w5_8",
              "type": "quiz",
              "q": "Trên ReportsPage.tsx hiện tại (commit fc218b4), dữ liệu báo cáo được tải như thế nào để tránh quá tải Supabase pool 3 kết nối?",
              "opts": [
                "Tải trước toàn bộ 8 API ngay khi người dùng rê chuột vào Sidebar rồi lưu vào biến Map toàn cục reportsPageDataCache",
                "Lazy-load theo Tab qua đối tượng scope (useMemo theo period, selectedStoreId, user_id), bỏ prefetch ở Sidebar và giữ payrollsCacheRef 0ms",
                "Chỉ tải dữ liệu khi người dùng nhấn F5 tải lại trang, tắt hoàn toàn bộ lọc chuyển kỳ lương theo tháng",
                "Gửi định kỳ request GET lại tất cả 4 tab mỗi 5 giây một lần bằng setInterval để làm mới biểu đồ"
              ],
              "ans": 1,
              "exp": "Chính xác tuyệt đối! Nhờ bỏ prefetch/cache toàn cục cũ và chuyển sang lazy-load theo Tab (activeTab) bằng scope, số truy vấn đồng thời giảm mạnh mà Subform vẫn mở 0ms!",
              "coach": "Cẩn thận câu gài này! Phiên bản LIVE từ <code>fc218b4</code> đã XÓA <code>prefetchReportsOverview</code> ở Sidebar và chuyển <code>ReportsPage.tsx</code> sang <strong>lazy-load theo Tab qua <code>scope</code></strong> (chỉ giữ <code>payrollsCacheRef</code> + khóa animation 900ms <code>isChartAnimated</code> + CSS vars <code>CHART_COLORS</code>)!"
            },
            {
              "id": "w5_9",
              "type": "quiz",
              "q": "Trên Trung tâm Báo cáo (ReportsPage.tsx), nhóm sử dụng thư viện nào để vẽ biểu đồ trực quan và dùng kỹ thuật gì chống giật nhãn khi mở Subform?",
              "opts": [
                "Vẽ biểu đồ bằng thẻ <table> HTML thuần kết hợp độ rộng % bằng CSS inline",
                "Dùng thư viện Recharts (SVG: AreaChart, BarChart, ComposedChart, PieChart) và khóa animation bằng state isChartAnimated sau 900ms chống giật nhãn <tspan>",
                "Dùng Python Matplotlib vẽ ảnh PNG trên Backend rồi gửi chuỗi Base64 về trình duyệt hiển thị",
                "Dùng Flash Player tích hợp sẵn để dựng biểu đồ 3D tương tác trên trình duyệt"
              ],
              "ans": 1,
              "exp": "Chuẩn bài trả lời câu hỏi công nghệ Render Chart! Nêu rõ Recharts (4 loại biểu đồ) + khóa animation 900ms!",
              "coach": "Khi cô hỏi \"Em dùng gì để vẽ biểu đồ?\": trả lời ngay <strong>Recharts</strong> (nền SVG: <code>AreaChart</code> biến động nhân sự, <code>BarChart</code> học vấn/thâm niên, <code>ComposedChart</code> Quỹ lương vs Ngân sách, <code>PieChart</code> cơ cấu lương/chuyên cần) + khóa <code>isChartAnimated</code> sau 900ms!"
            },
            {
              "id": "w5_10",
              "type": "quiz",
              "q": "Trong phân hệ Báo cáo của Thông, nhóm triển khai xuất file Excel (.xlsx), CSV tiếng Việt và in PDF báo cáo A4 bằng những công nghệ/cách thức nào?",
              "opts": [
                "Excel dùng thư viện openpyxl ở Backend (stream qua io.BytesIO + api.getBlob() kèm Bearer header); CSV chèn UTF-8 BOM (\\uFEFF); PDF báo cáo A4 dùng ReportsPrintModal.tsx + CSS @media print + window.print()",
                "Cả Excel, CSV lẫn PDF đều chụp ảnh màn hình trình duyệt rồi lưu trực tiếp xuống ổ đĩa C:\\ của máy chủ",
                "Dùng Microsoft Office cài sẵn trên máy chủ Linux để tự mở phần mềm Excel và bấm Save As PDF",
                "Chỉ cho phép xuất văn bản .txt thuần không định dạng và yêu cầu người dùng tự copy dán vào Word"
              ],
              "ans": 0,
              "exp": "Trọn bộ 3 định dạng xuất báo cáo! Nhớ phân biệt: Báo cáo/Phiếu lương A4 dùng CSS @media print, còn Hợp đồng pháp lý dùng ReportLab ở Backend!",
              "coach": "Câu cực hay gặp khi vấn đáp: <strong>Excel</strong> = <code>openpyxl</code> + <code>BytesIO</code> + <code>api.getBlob()</code>; <strong>CSV</strong> = thêm <code>\\uFEFF</code> (UTF-8 BOM) chống lỗi font Windows; <strong>PDF Báo cáo A4</strong> = <code>ReportsPrintModal.tsx</code> + <code>@media print</code> + <code>window.print()</code>!"
            }
          ]
        },
        "boss": {
          "name": "Rồng Ma Trận 4 Quý",
          "sprite": "dragon",
          "x": 30,
          "y": 13,
          "rewardCoins": 145,
          "rewardXp": 175,
          "taunt": "GẦM!! Viết nổi câu SQL Ma trận Chi nhánh × 4 Quý trong 10 dòng thì ta mới chịu thua!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Công thức tính Tổng Chi Phí Nhân Sự — TCOW (Total Cost of Workforce) trong /reports/payroll-fund được xác định thế nào?",
              "opts": [
                "Lấy tổng lương thực lĩnh (Net) cộng với toàn bộ thưởng hoa hồng và trừ đi các khoản phạt đi muộn",
                "Lấy tổng thu nhập gộp (Gross) trừ đi 10.5% phần bảo hiểm người lao động tự đóng hàng tháng",
                "Lấy tổng thu nhập gộp (Gross) cộng thêm 23.5% chi phí bảo hiểm và KPCĐ phần doanh nghiệp đóng",
                "Lấy lương cơ bản theo hợp đồng nhân với số ngày công chuẩn rồi cộng phụ cấp ăn trưa cố định"
              ],
              "ans": 2,
              "exp": "Chính xác! TCOW = Gross + 23.5% DN đóng (17.5% BHXH + 3% BHYT + 1% BHTN + 2% KPCĐ)!"
            },
            {
              "type": "cloze",
              "q": "🧩 NIỆM CHÚ LỌC NÂNG CAO: Hoàn thiện hàm evalConditions (AND/OR/NOT/>/>=)!",
              "code": "function evalConditions(item, conds) {\n  const check = (c) => {\n    const a = Number(item[c.fieldKey]), b = Number(c.value);\n    const ok = c.op === '>=' ? a >= b : a > b;\n    return c.isNot ? !ok : ok;\n  };\n  return conds.slice(1).reduce((res, c) =>\n    c.logic === 'OR' ? (res || check(c)) : (res && check(c)), check(conds[0])\n  );\n}",
              "blanks": [
                "Number",
                ">=",
                "isNot",
                "reduce",
                "OR"
              ],
              "exp": "Chuẩn Yêu cầu #5 của cô về tìm kiếm nâng cao đa điều kiện!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "🐉 ĐÒN KẾT LIỄU RỒNG (GÓI 100%): Gõ câu SQL Ma trận Quỹ lương Net theo Chi nhánh × 4 Quý & Cả Năm :year (≤ 10 dòng)!",
              "code": "SELECT COALESCE(s.store_name, 'Văn phòng chính') AS store_name,\n       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('01','02','03')), 0) AS q1_net,\n       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('04','05','06')), 0) AS q2_net,\n       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('07','08','09')), 0) AS q3_net,\n       COALESCE(SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('10','11','12')), 0) AS q4_net,\n       COALESCE(SUM(p.net_salary), 0) AS total_year_net\nFROM payrolls p\nJOIN employees e ON p.employee_id = e.employee_id\nLEFT JOIN stores s ON e.store_id = s.store_id\nWHERE p.salary_period LIKE :year || '-%'\nGROUP BY s.store_id, s.store_name ORDER BY total_year_net DESC;",
              "mustHave": [
                "SUM",
                "FILTER",
                "RIGHT",
                "LIKE",
                "GROUP BY"
              ],
              "hint": "Pivot 4 quý bằng SUM(p.net_salary) FILTER (WHERE RIGHT(p.salary_period, 2) IN ('01','02','03')) ... WHERE p.salary_period LIKE :year || '-%' GROUP BY ...",
              "exp": "HẠ GỤC RỒNG 4 QUÝ! Bạn nhận được Huy Hiệu Thống Kê 📊 — Tiến tới Hội Trường Chung Kết Tuần 15!"
            }
          ]
        }
      },
      {
        "id": 6,
        "code": "FINAL",
        "name": "Hội Trường Chung Kết Tuần 15",
        "badgeName": "👑 Gói 100%",
        "biome": "final",
        "particle": "gold",
        "story": {
          "chapter": "CHƯƠNG CUỐI • PHÒNG CHẤM ĐỒ ÁN TUẦN 15",
          "crisis": "Ngày bảo vệ chính thức đã đến! Mỗi thành viên đặt laptop thành 1 hàng ngang. Cô sẽ kiểm tra trực tiếp DB Local, gài bẫy SQL Injection, hỏi chéo phần đồng đội và yêu cầu gõ tay hàm thống kê Gói 100%.",
          "whyWild": "Vượt qua đủ 5/5 câu hỏi xoáy trong vườn vàng để vững tâm lý, nhớ quy chế Gói 0/50/70/100 và cover trọn phần Hải – Bảo – Kiên.",
          "whyBoss": "Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để hoàn tất hành trình và bước vào phòng thi với sự tự tin tuyệt đối!"
        },
        "theme": {
          "grass": "#fef08a",
          "grass2": "#fde047",
          "grassHi": "#fefce8",
          "grassSh": "#ca8a04",
          "tallDark": "#854d0e",
          "tallMid": "#eab308",
          "tallHi": "#fef9c3",
          "path": "#fffbeb",
          "pathAlt": "#fef3c7",
          "pathHi": "#ffffff",
          "pathBorder": "#b45309",
          "tree": "#78350f",
          "treeTop": "#d97706",
          "treeHi": "#fde047",
          "water": "#f59e0b",
          "waterDeep": "#b45309",
          "flower": "#e11d48",
          "skyTop": "#d97706",
          "skyBot": "#fef3c7",
          "ground": "#facc15"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#..F......\"\"\"\"\"\".........\"\"\"\"\"\"..F...\"\"\"\"..L......\"\"\"\"....L....#",
          "#....=================.............................============#",
          "#....=...............=.....\"\"\"\"......F..~~~~.......=......F...=#",
          "#....=..T....F.......=.....\"\"\"\".........~O~~.L.....=..~~~~....=#",
          "#....=...............=======............~~~~.......=..~O~~.L..=#",
          "#....=..\"\"\"\".........=.............==========..=====..~~~~....=#",
          "#....=..\"\"\"\"..====...=.............=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"..=..=..L=.............=..~O~~=.=......=..\"\"\"\"....=#",
          "#=============...===========.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "==============...===========.......=..L...=.=......=..\"\"\"\"....=#",
          "#............=..FF...=.............=........=......=......L...=#",
          "#..L..F......=.......========================..===============.#",
          "#............=========....................=........=..........=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L....F....=........=..F.......=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\".......\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..F...===.....\"\"\"\"\"\".......\"\"\"\".=........=..L.......=#",
          "#...............===..................\"\"\"\".=..L.....=..........=#",
          "#.....L...===============.....F...........=........=..........=#",
          "#....................................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 5,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 5"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ],
        "signText": "👑 Hội Trường Chung Kết Tuần 15: Gặp Mentor & Đồng Đội, vượt qua đủ 5/5 Quái Hội Trường để mở màn đối đầu FINAL BOSS Cô Giáo Chấm Đồ Án!",
        "npcs": [
          {
            "id": "npc_6_1",
            "name": "Mentor Vấn Đáp",
            "x": 10,
            "y": 4,
            "spriteCfg": {
              "hair": "#78350f",
              "hairHi": "#facc15",
              "coat": "#ca8a04",
              "coatSh": "#854d0e",
              "coatHi": "#fde047",
              "pants": "#1e293b",
              "accent": "#ffffff",
              "glasses": true
            },
            "intro": "Tới phòng chấm rồi! Cô sẽ đi tới từng laptop ngồi hàng ngang. Hãy thuộc 2 câu gài bẫy kinh điển trước khi gặp Cô!",
            "knowledgeTitle": "Bí kíp vượt ải Cô Giáo (Ngồi hàng ngang 1 laptop)",
            "knowledgeHtml": "\n          • <strong>Báo cáo mở đầu:</strong> Kể rõ <strong>4 phần việc thực tế</strong> (Backend/RBAC, User/Smart Delete, Reports/TCOW/Ma trận, Main-Subform/Advanced Search) — không chỉ nói %!<br>\n          • <strong>Gài bẫy SQL Injection f-string:</strong> Giá trị user (<code>:period, :store_id, :year</code>) đều qua <strong>Bind Parameters</strong>; f-string chỉ ghép hằng chuỗi cố định của server.<br>\n          • <strong>Chống Store Manager xem trộm chi nhánh khác:</strong> Backend tự ghi đè <code>store_id = current_user[\"store_id\"]</code>!"
          },
          {
            "id": "npc_6_2",
            "name": "Đồng Đội (Hải•Bảo•Kiên)",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#60a5fa",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#1e293b",
              "accent": "#38bdf8"
            },
            "intro": "Để cậu cover tốt cho Gói 70%–100%, bọn tớ tóm tắt nhanh các phần còn lại của nhóm nè!",
            "knowledgeTitle": "Tổng quan toàn dự án (Cover cho Gói 70%–100%)",
            "knowledgeHtml": "\n          • <strong>Hải:</strong> Hồ sơ Nhân sự, Hợp đồng &amp; Thăng chức (tự đổi role), AI HR Assistant (LangGraph + RAG <code>pgvector</code>), tách cổng <code>/admin</code>.<br>\n          • <strong>Bảo:</strong> Nghỉ phép duyệt 2 cấp + No Self-Approval (<code>DIRECTOR</code>), Giao diện Bảng lương &amp; Động cơ 12 cấu phần (<code>sp_generate_monthly_payroll</code> + <code>pg_advisory_xact_lock</code>).<br>\n          • <strong>Kiên:</strong> Phân ca &amp; Chấm công Mobile/Web (Geofence, Wi-Fi), Doanh số 3 ngành hàng &amp; Hoa hồng (<code>sp_calculate_monthly_commission</code>)."
          }
        ],
        "wild": {
          "name": "Quái Hội Trường Tuần 15",
          "species": [
            {
              "name": "Cú Mèo Hỏi Xoáy",
              "sprite": "exam_owl",
              "tag": "Phổ biến"
            },
            {
              "name": "Rắn SQL Injection",
              "sprite": "sqli_cobra",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Sư Tử Gói Zero",
              "sprite": "zero_lion",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "w6_1",
              "type": "quiz",
              "q": "Theo quy chế chấm Gói điểm của cô, chuyện gì xảy ra nếu đăng ký Gói 70% hoặc 100% nhưng không gõ được đoạn code yêu cầu?",
              "opts": [
                "Được tự động hạ xuống Gói 50% miễn là vẫn giải thích miệng được chức năng thêm sửa xóa",
                "Bị rớt trực tiếp xuống Gói Zero (0 điểm quá trình) nên phải luyện gõ chắc tay trước khi đăng ký",
                "Chỉ bị trừ 1 điểm vào tổng điểm thi cuối kỳ và vẫn giữ nguyên phần điểm thực hành của nhóm",
                "Được phép đổi sang một câu hỏi lý thuyết khác nhẹ hơn trong bộ 12 câu hỏi chung của lớp"
              ],
              "ans": 1,
              "exp": "Rất tỉnh táo! Vì vậy phải luyện tay gõ nhuần nhuyễn các câu ≤10 dòng trước khi đăng ký Gói 100%!"
            },
            {
              "id": "w6_2",
              "type": "quiz",
              "q": "Cơ chế nào trong sp_generate_monthly_payroll ngăn 2 HR bấm \"Chốt lương\" cùng lúc gây trùng bảng lương?",
              "opts": [
                "Tạm thời khóa đăng nhập toàn bộ tài khoản HR_MANAGER khác trong lúc quá trình tính lương đang chạy",
                "Dùng khóa giao dịch pg_advisory_xact_lock kết hợp ràng buộc UNIQUE (employee_id, salary_period)",
                "Chỉ dựa vào trạng thái nút bấm disabled trên React Frontend và lưu cờ kiểm tra trong sessionStorage",
                "Tự động chạy lệnh DELETE xóa sạch toàn bộ bảng payrolls trước rồi mới tính lại từ đầu mỗi lần bấm"
              ],
              "ans": 1,
              "exp": "Quá xuất sắc! Trả lời được câu cover phần Bảo là ghi điểm cực mạnh cho Gói 100%!"
            },
            {
              "id": "w6_3",
              "type": "quiz",
              "q": "Tệp vietnamese_number.py trong backend/app/core/ đảm nhiệm chức năng nghiệp vụ nào trong hệ thống?",
              "opts": [
                "Chuyển đổi chuỗi tiếng Việt có dấu thành không dấu để phục vụ bộ lọc tìm kiếm nhân viên",
                "Định dạng ngày tháng theo chuẩn dd/MM/yyyy và chuyển đổi múi giờ sang Asia/Ho_Chi_Minh",
                "Chuyển đổi số tiền lương thành chuỗi chữ tiếng Việt chuẩn để in Phiếu Lương khổ A4 chính quy",
                "Kiểm tra định dạng số điện thoại 10 chữ số và mã căn cước công dân trong hồ sơ nhân viên"
              ],
              "ans": 2,
              "exp": "Chuẩn xác! In phiếu lương A4 chính quy trong payrolls.py cần đọc số tiền bằng chữ tiếng Việt chính xác."
            },
            {
              "id": "w6_4",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền cơ chế chống Store Manager sửa store_id xem trộm chi nhánh khác!",
              "code": "if \"STORE_MANAGER\" in roles:\n  store_id = current_user[\"store_id\"]",
              "blanks": [
                "STORE_MANAGER",
                "current_user"
              ],
              "exp": "Xuất sắc! Bạn đã nắm chắc Server-side Data Scoping trong <code>reports.py</code>!",
              "coach": "Nhớ câu thần chú khi cô hỏi bảo mật theo chi nhánh: không bao giờ tin <code>store_id</code> từ client gửi lên đối với <code>STORE_MANAGER</code> — Backend luôn tự ghi đè <code>store_id = current_user[\"store_id\"]</code>!"
            },
            {
              "id": "w6_5",
              "type": "quiz",
              "q": "Nếu cô hỏi mở đầu \"Em hãy trình bày phần việc em phụ trách trong nhóm\", cách trả lời nào ghi điểm cao nhất?",
              "opts": [
                "Chỉ báo ngắn gọn em đóng góp khoảng 25% đến 30% khối lượng code chung của cả nhóm rồi chờ cô hỏi tiếp",
                "Nêu rõ 4 trụ cột cụ thể: Kiến trúc Backend/RBAC, CRUD User & Smart Delete, Báo cáo TCOW/3 Ma trận, Main-Subform & Lọc nâng cao",
                "Đọc thuộc lòng toàn bộ danh sách 60 tên bảng cơ sở dữ liệu theo thứ tự bảng chữ cái từ đầu đến cuối",
                "Chỉ mở giao diện đăng nhập và bảng lương của đồng đội để minh họa tổng quan trước khi nói tới phần của mình"
              ],
              "ans": 1,
              "exp": "Tuyệt vời! Nêu rõ 4 phân hệ cụ thể của mình ngay từ đầu giúp dẫn dắt cuộc vấn đáp vào đúng sân nhà!",
              "coach": "Sai chiến thuật vấn đáp rồi! Cô rất ghét câu trả lời chung chung \"em làm 25%\". Hãy trình bày mạch lạc đúng 4 mảng bạn trực tiếp code (có thể đối chiếu trong <code>CRUD 5 điểm</code>, <code>deps.py</code>, <code>users.py</code>, <code>reports.py</code>, <code>ReportsPage.tsx</code>)!"
            },
            {
              "id": "w6_6",
              "type": "quiz",
              "q": "Trước khi vào phòng chấm đồ án tuần 15, bước chuẩn bị bắt buộc nào trên laptop cá nhân giúp tránh rớt điểm ngay từ phút đầu?",
              "opts": [
                "Chỉ cần mở sẵn bản web deploy trên internet bằng 4G điện thoại mà không cần cài PostgreSQL dưới máy cá nhân",
                "Cài sẵn và kiểm tra DB Local (PostgreSQL + dữ liệu mẫu), mở sẵn Backend/Frontend chạy mượt và đánh dấu sẵn các file code chính",
                "Xóa sạch toàn bộ dữ liệu thử nghiệm trong bảng payrolls và employees để DB thật trống trải cho dễ nhìn",
                "Nén toàn bộ mã nguồn vào một tệp ZIP trên Desktop và tắt hết các công cụ soạn thảo code để tiết kiệm pin"
              ],
              "ans": 1,
              "exp": "Quá chuẩn kỷ luật phòng thi! DB Local + môi trường chạy mượt + mở sẵn file code là chìa khóa bình tĩnh!",
              "coach": "Cô đã dặn rất gắt trong nội quy: bắt buộc tải & chạy sẵn <strong>DB Local</strong> trước ở nhà! Mất mạng hay lỗi Supabase giữa phòng chấm mà không có DB Local là mất luôn cơ hội demo!"
            },
            {
              "id": "w6_7",
              "type": "quiz",
              "q": "Trong excel_exporter.py (commit 944d3c4), bộ tham số editable_keys, protect_readonly và sheet _TZ_META hỗ trợ nghiệp vụ gì?",
              "opts": [
                "Tự động dịch toàn bộ tiêu đề cột từ tiếng Việt sang tiếng Anh bằng OpenPyXL trước khi tải file về",
                "Xuất file mẫu có thể Import lại: khóa ô chỉ đọc (ws.protection.sheet=True), tô nổi cột editable_keys và lưu metadata vào sheet _TZ_META ở trạng thái veryHidden",
                "Nén toàn bộ workbook .xlsx thành tệp PDF khổ A4 và gắn mật khẩu mở tệp bằng mã nhân viên",
                "Ẩn toàn bộ cột số tiền lương thực nhận trên Excel để người dùng chỉ nhìn thấy biểu đồ cột"
              ],
              "ans": 1,
              "exp": "Xuất sắc! Bảo vệ toàn vẹn mẫu Export → Sửa → Import chống sửa nhầm mã NV hoặc cột hệ thống bằng sheet protection + _TZ_META (veryHidden)!",
              "coach": "Mở nửa đầu <code>excel_exporter.py</code> xem hàm <code>create_styled_excel</code>: có thêm <code>sheet_name</code>, <code>editable_keys</code> (<code>EDITABLE_HEADER_FILL</code>), <code>protect_readonly</code> và sheet metadata <code>_TZ_META</code> đặt <code>sheet_state = \"veryHidden\"</code>!"
            }
          ]
        },
        "boss": {
          "name": "CÔ GIÁO CHẤM ĐỒ ÁN",
          "sprite": "lecturer",
          "x": 30,
          "y": 13,
          "rewardCoins": 300,
          "rewardXp": 350,
          "taunt": "Mở laptop lên! DB local có chưa? Trả lời câu gài bẫy rồi gõ Top 5 nhân viên lương Net cao nhất năm cho cô xem!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Cô gài bẫy: \"Trong reports.py có dùng f-string nối {emp_store_filter} vào câu SQL, vậy API này có dính lỗi SQL Injection không?\"",
              "opts": [
                "Có nguy cơ cao vì bất kỳ câu SQL nào sử dụng f-string trong Python đều cho phép chèn mã độc thẳng vào truy vấn",
                "Không bị, vì SQLAlchemy Async tự động kiểm tra và xóa hết ký tự nháy đơn khỏi mọi chuỗi f-string trước khi chạy",
                "Không bị, vì dữ liệu người dùng đều đi qua Bind Parameters (:period, :store_id); f-string chỉ nối hằng chuỗi cố định",
                "Không bị, vì giao diện React Frontend đã lọc sẵn chỉ cho chọn chi nhánh từ danh sách dropdown cố định trên màn hình"
              ],
              "ans": 2,
              "exp": "Trả lời cực kỳ bản lĩnh và chuẩn xác kỹ thuật!"
            },
            {
              "type": "quiz",
              "q": "Làm sao ngăn một STORE_MANAGER chi nhánh Q1 dùng Postman sửa tham số store_id=2 để xem trộm quỹ lương chi nhánh Q3?",
              "opts": [
                "Ẩn ô chọn chi nhánh trên giao diện ReportsPage.tsx để người dùng không thể tự thay đổi store_id",
                "Backend kiểm tra vai trò từ JWT/DB rồi chủ động ghi đè store_id = current_user[\"store_id\"] ở tầng server",
                "Mã hóa tham số store_id bằng Base64 trước khi gửi qua query string để người dùng khó đoán mã số",
                "Chỉ cho phép gọi API báo cáo từ trình duyệt web bằng cách kiểm tra tiêu đề User-Agent và CORS"
              ],
              "ans": 1,
              "exp": "Server-side Data Scoping — chuẩn mực bảo mật API!"
            },
            {
              "type": "cloze",
              "q": "🧩 CÔ KIỂM TRA NHANH: Hoàn thiện hàm tính TCOW 23.5% & cảnh báo 95% (Python)!",
              "code": "def calc_tcow(rows, budget_cap=1_250_000_000.0):\n  gross = sum(float(r[\"gross_income\"] or 0) for r in rows)\n  burden = sum(round(float(r[\"insurance_base\"] or 0) * 0.235, 2) for r in rows)\n  tcow = round(gross + burden, 2)\n  pct = round((tcow / budget_cap) * 100, 2) if budget_cap > 0 else 0\n  return {\"tcow\": tcow, \"pct\": pct, \"is_warning\": pct >= 95.0}",
              "blanks": [
                "sum",
                "0.235",
                "budget_cap",
                "95.0"
              ],
              "exp": "Rất tốt! Cô đã gật đầu hài lòng — còn đòn cuối Gói 100%!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "🎓 THỬ THÁCH CHỐT HẠ GÓI 100%: Gõ SQL lấy Top 5 Nhân viên có tổng lương thực lĩnh (Net) cao nhất năm :year (≤ 9 dòng)!",
              "code": "SELECT e.employee_code, e.full_name,\n       COALESCE(s.store_name, 'Văn phòng chính') AS store_name,\n       COUNT(p.payroll_id) AS paid_months,\n       COALESCE(SUM(p.net_salary), 0) AS total_net\nFROM payrolls p\nJOIN employees e ON p.employee_id = e.employee_id\nLEFT JOIN stores s ON e.store_id = s.store_id\nWHERE p.salary_period LIKE :year || '-%'\nGROUP BY e.employee_id, e.employee_code, e.full_name, s.store_name\nORDER BY total_net DESC LIMIT 5;",
              "mustHave": [
                "COUNT",
                "SUM",
                "LIKE",
                "GROUP BY",
                "LIMIT"
              ],
              "hint": "SELECT e.employee_code, e.full_name, store_name, COUNT(p.payroll_id), SUM(p.net_salary) FROM payrolls JOIN employees LEFT JOIN stores WHERE salary_period LIKE :year || '-%' GROUP BY ... ORDER BY total_net DESC LIMIT 5;",
              "exp": "🏆 CHÚC MỪNG VÔ ĐỊCH! Bạn đã hạ gục Final Boss Tuần 15 và giành trọn 6/6 Huy Hiệu Gói 100%!"
            }
          ]
        }
      }
    ]
  },
  {
    "slug": "hai_hrm",
    "memberPreset": "hai",
    "memberName": "Lê Phan Nguyên Hải",
    "mssv": "3121411081",
    "title": "Tuyến Hải — Nhân Sự, Hợp Đồng, Thăng Chức, /admin & AI Copilot",
    "shortTitle": "Hải (HĐ • Thăng Chức • AI)",
    "description": "6 Vòng thực chiến bám sát 127+ commits của Hải: Catalog/Họ tên VN, Hợp đồng & PDF ReportLab, Thăng chức & Phụ lục bất biến, Thôi việc & DIRECTOR, Tách cổng /admin & Backup, AI LangGraph Self-RAG.",
    "heroCfg": {
      "hair": "#1e1b4b",
      "hairHi": "#6366f1",
      "cap": "#7c3aed",
      "coat": "#7c3aed",
      "coatSh": "#5b21b6",
      "coatHi": "#a78bfa",
      "pants": "#1e293b",
      "boots": "#451a03",
      "accent": "#fde047",
      "scarf": "#38bdf8",
      "backpack": "#f59e0b",
      "glasses": false
    },
    "defaultDocByZone": {
      "1": "hai_catalog",
      "2": "hai_contracts",
      "3": "hai_promotions",
      "4": "hai_resignations",
      "5": "hai_admin",
      "6": "hai_ai_graph"
    },
    "docZoneMap": {
      "hai_catalog": 1,
      "hai_contracts": 2,
      "hai_promotions": 3,
      "hai_resignations": 4,
      "hai_admin": 5,
      "hai_ai_graph": 6,
      "db_erd": 2
    },
    "docs": [
      {
        "id": "hai_catalog",
        "zone": 1,
        "title": "catalog.py & Department Positions",
        "tag": "Zone 1",
        "path": "backend/app/api/v1/endpoints/catalog.py + employees.py",
        "explain": "<strong>Ràng buộc Phòng ban–Chức vụ &amp; Chuẩn hóa Họ/Tên VN:</strong><br>\n        • Bảng <code>department_positions(department_id, position_id)</code> khóa cặp hợp lệ khi tạo/chuyển nhân sự.<br>\n        • <code>positions.default_role_id</code> gắn role mặc định (<code>STORE_MGR→STORE_MANAGER</code>, <code>HR_DIR→HR_MANAGER</code>, <code>DIRECTOR→DIRECTOR</code>, <code>ADMIN_SYS→ADMIN</code>).<br>\n        • Chuẩn hóa họ tên tiếng Việt trên <code>employees</code>: <code>last_name</code> chỉ chứa đúng 1 từ Họ, còn Tên đệm + Tên nằm trong <code>first_name</code> (giữ nguyên cột tự sinh <code>full_name</code>).<br>\n        • <code>list_employee_page</code> gộp phân trang bằng 1 CTE <code>WITH matching AS MATERIALIZED</code>, <code>get_lookups</code> gộp 5 bảng bằng <code>ARRAY(SELECT row_to_json(...))</code> và <code>GET /employees/{id}/work-history</code> phục vụ <code>EmployeeWorkHistory.tsx</code>.",
        "code": "async def _position_rows(db: AsyncSession, today: date, position_id: Optional[int] = None):\n    rows = (await db.execute(text(\"\"\"\n        SELECT p.position_id, p.position_code, p.position_name, p.base_salary_min, p.base_salary_max,\n               p.position_allowance, p.is_store_role, p.is_active, dr.role_code AS default_role_code,\n               (SELECT count(*) FROM employees e\n                  JOIN contracts c ON c.employee_id = e.employee_id AND c.status = 'ACTIVE'\n                  CROSS JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, :today) t\n                 WHERE e.position_id = p.position_id AND e.employment_status = ANY(:working)\n                   AND ((p.base_salary_min IS NOT NULL AND t.basic_salary < p.base_salary_min)\n                        OR (p.base_salary_max IS NOT NULL AND t.basic_salary > p.base_salary_max))) AS out_of_band_count\n        FROM positions p JOIN roles dr ON dr.role_id = p.default_role_id\n        ORDER BY p.is_active DESC, p.position_name\n    \"\"\"), {\"working\": list(WORKING_STATUSES), \"today\": today})).mappings().all()"
      },
      {
        "id": "hai_contracts",
        "zone": 2,
        "title": "contracts.py & contract_pdf.py",
        "tag": "Zone 2",
        "path": "backend/app/api/v1/endpoints/contracts.py + core/contract_pdf.py",
        "explain": "<strong>Vòng đời Hợp đồng, Gia hạn kế thừa Phụ lục &amp; PDF ReportLab:</strong><br>\n        • Khi gia hạn (<code>POST /contracts/{id}/renew</code>), gọi <code>fn_contract_effective_terms(contract_id, new_start)</code> để kế thừa đúng chức vụ &amp; mức lương đã cập nhật qua các phụ lục <code>ACTIVE</code>.<br>\n        • <code>POST /contracts/{id}/activate</code> tự mở khóa <code>users.is_active = TRUE</code> và chuyển nhân viên về <code>ACTIVE</code> nếu tái tuyển dụng.<br>\n        • <code>contract_pdf.py</code> dùng ReportLab xuất PDF A4 chuẩn Nghị định 30/2020/NĐ-CP ở server, chống chỉnh sửa F12.",
        "code": "terms = (await db.execute(text(\"\"\"\n    SELECT position_id, department_id, basic_salary, insurance_salary\n    FROM public.fn_contract_effective_terms(:cid, :on)\n\"\"\"), {\"cid\": contract_id, \"on\": new_start})).mappings().first()\ncarried_position_id = terms[\"position_id\"] if terms else current_contract.get(\"position_id\")\ncarried_salary = terms[\"basic_salary\"] if terms else current_contract[\"basic_salary\"]\nnew_salary = renew_data.new_basic_salary if renew_data.new_basic_salary is not None else carried_salary\nawait ensure_contract_salary_in_band(\n    db, current_contract[\"employee_id\"], renew_data.new_position_id or carried_position_id,\n    new_salary, \"Lương cơ bản của hợp đồng gia hạn\"\n)\nawait ContractService.validate_overlap(db, current_contract[\"employee_id\"], new_start, new_end)"
      },
      {
        "id": "hai_promotions",
        "zone": 3,
        "title": "promotions.py & Phụ lục Bất biến",
        "tag": "Zone 3",
        "path": "backend/app/api/v1/endpoints/promotions.py + core/promotion_service.py",
        "explain": "<strong>Thăng chức / Điều chuyển / Giáng chức &amp; Phụ lục PL-YYYY-NNNN:</strong><br>\n        • Bảng <code>promotion_requests</code> (<code>TRANSFER | PROMOTION | DEMOTION</code>), trạng thái <code>PENDING → APPROVED → SIGNED → APPLIED</code>.<br>\n        • Trigger <code>trg_contracts_protect_terms</code> khóa 10 cột điều khoản cốt lõi của <code>contracts</code> khi không còn <code>DRAFT</code> — mọi thay đổi đều phải qua <code>contract_amendments</code> mã <code>PL-YYYY-NNNN</code>.<br>\n        • <code>AUTO_ROLE_CODES = (\"EMPLOYEE\", \"STORE_MANAGER\", \"HR_MANAGER\")</code> — không bao giờ tự gán <code>ADMIN</code> hay <code>DIRECTOR</code>!",
        "code": "@amendments_router.post(\"/amendments/{amendment_id}/file\", summary=\"Tải bản phụ lục đã ký\")\nasync def upload_amendment_file(\n    amendment_id: int, file: UploadFile = File(...),\n    current_user: dict = Depends(require_roles(HR_OR_DIRECTOR)),\n    db: AsyncSession = Depends(get_db),\n):\n    content = await _read_upload(file, {\"application/pdf\"})\n    url = await upload_file_to_storage(content=content, filename=file.filename, folder=\"contract_amendments\", content_type=\"application/pdf\")\n    await svc.set_amendment_file(db, current_user, amendment_id, url)\n    return {\"message\": \"Tải phụ lục đã ký thành công\", \"file_url\": url}\n\n@amendments_router.post(\"/amendments/{amendment_id}/activate\", summary=\"Kích hoạt phụ lục (cần bản đã ký)\")\nasync def activate_amendment(amendment_id: int, body: Optional[AmendmentActivate] = None,\n                             current_user: dict = Depends(require_roles(HR_OR_DIRECTOR)), db: AsyncSession = Depends(get_db)):\n    return await svc.activate_amendment(db, current_user, amendment_id, body.signed_date if body else None)"
      },
      {
        "id": "hai_resignations",
        "zone": 4,
        "title": "resignations.py & No Self-Approval",
        "tag": "Zone 4",
        "path": "backend/app/api/v1/endpoints/resignations.py + core/resignation_service.py",
        "explain": "<strong>Quy trình Thôi việc &amp; Nguyên tắc Chống Tự Duyệt (DIRECTOR):</strong><br>\n        • Đơn tự nộp (<code>POST /resignations/me</code>) kiểm tra báo trước tối thiểu 1 tháng lịch bằng <code>relativedelta(months=1)</code>.<br>\n        • <strong>No Self-Approval:</strong> Đơn của <code>HR_MANAGER</code>/<code>ADMIN</code> bắt buộc do <code>DIRECTOR</code> duyệt; ngược lại <code>DIRECTOR</code> chỉ duyệt đơn của <code>HR_MANAGER</code>/<code>ADMIN</code>.<br>\n        • Khi hoàn tất (<code>/finalize</code> hoặc ngày nghỉ cuối ≤ hôm nay): chuyển nhân viên sang <code>RESIGNED</code>, khóa <code>users.is_active = FALSE</code> và chấm dứt hợp đồng. Commit <code>a0a7986</code> chặn <code>terminate_contract</code> / <code>finalize_resignation</code> trước ngày hiệu lực (<code>HTTP 400</code>) và thêm bộ lọc <code>contract_id</code>.",
        "code": "applicant_roles = [r[\"role_code\"] for r in applicant_roles_res.mappings().all()]\nis_hr_or_admin_resigner = any(r in applicant_roles for r in (\"HR_MANAGER\", \"ADMIN\"))\nis_director = \"DIRECTOR\" in user_roles\n\nif is_hr_or_admin_resigner and not is_director:\n    raise HTTPException(\n        status_code=403,\n        detail=\"Đơn thôi việc của Trưởng phòng Nhân sự / Quản trị viên chỉ được Giám đốc phê duyệt (No Self-Approval).\"\n    )\nif is_director and not is_hr_or_admin_resigner:\n    raise HTTPException(\n        status_code=403,\n        detail=\"Giám đốc chỉ duyệt đơn thôi việc của Trưởng phòng Nhân sự / Quản trị viên.\"\n    )"
      },
      {
        "id": "hai_admin",
        "zone": 5,
        "title": "admin.py — Tách /admin & Backup DB",
        "tag": "Zone 5",
        "path": "backend/app/api/v1/endpoints/admin.py",
        "explain": "<strong>Tách cổng Quản trị /admin &amp; Sao lưu CSDL an toàn:</strong><br>\n        • Vì router nghiệp vụ gắn <code>staff_scope</code> (hạ <code>ADMIN → EMPLOYEE</code>), các thao tác bảo trì hệ thống tách riêng vào <code>/api/v1/admin</code>.<br>\n        • <code>GET /admin/backup</code> chạy <code>pg_dump --schema=public --no-owner --no-privileges</code> trong <code>asyncio.to_thread</code> (timeout 300s, có fallback Docker <code>postgres:17</code>).<br>\n        • Lỗi <code>stderr</code> chỉ ghi log server (không trả ra client để tránh lộ host/mật khẩu DB) và ghi <code>DATABASE_BACKUP</code> vào <code>audit_logs</code>.",
        "code": "@router.get(\"/backup\", summary=\"Tải bản sao lưu database (Chỉ ADMIN)\")\nasync def admin_backup_database(request: Request, current_user: dict = Depends(require_roles([\"ADMIN\"])), db: AsyncSession = Depends(get_db)):\n    cmd = pg_dump_command(settings.SYNC_DATABASE_URL)\n    try:\n        result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)\n    except subprocess.TimeoutExpired:\n        raise HTTPException(504, \"Sao lưu quá thời gian cho phép (5 phút).\")\n    if result.returncode != 0:\n        print(f\"[BACKUP_ERROR] {result.stderr.decode(errors='replace')[-2000:]}\")\n        raise HTTPException(500, \"Sao lưu thất bại.\")\n    filename = f\"techzone_hrm_backup_{datetime.now():%Y%m%d_%H%M%S}.sql\"\n    await record_audit_log(db=db, user_id=current_user[\"user_id\"], action=\"DATABASE_BACKUP\", entity_name=\"database\")"
      },
      {
        "id": "hai_ai_graph",
        "zone": 6,
        "title": "ai_chatbot_graph.py — LangGraph Self-RAG",
        "tag": "Zone 6",
        "path": "backend/app/core/ai_chatbot_graph.py + ai_chatbot_models.py",
        "explain": "<strong>AI HR Copilot — Multi-Provider LLM + Self-RAG + RBAC Tools:</strong><br>\n        • Hỗ trợ đổi provider linh hoạt: <code>gemini/*</code>, <code>cohere/*</code>, <code>mistral/*</code>; vector <code>1024</code> chiều trên <code>pgvector</code>.<br>\n        • Đồ thị <strong>Self-RAG</strong>: <code>router_node</code> (guardrails chặn jailbreak) → <code>retriever_node</code> → <code>grader_node</code> → nếu context không liên quan thì <code>rewrite_node</code> thử lại tối đa 2 lần.<br>\n        • Luôn gọi <code>await release_connection(db)</code> sau bước DB để không giữ nghẽn pool 3 kết nối trong lúc chờ LLM; <code>validator_node</code> lưu đề xuất hành động (HITL) trạng thái <code>PENDING</code>.",
        "code": "grd_res = await grader_node(state)\nstate.update(grd_res)\n\n# Self-RAG Retry Loop (tối đa 2 lần)\nwhile not state[\"is_context_relevant\"] and state[\"retry_count\"] < 2:\n    rew_res = await rewrite_node(state)\n    state.update(rew_res)\n    ret_res = await retriever_node(state, db)\n    await release_connection(db)\n    state.update(ret_res)\n    grd_res = await grader_node(state)\n    state.update(grd_res)\n\nif state[\"intent\"] in [\"PERSONAL_DATA\", \"HR_OPERATION\", \"HYBRID\"]:\n    auth_res = await auth_scope_node(state)\n    if state[\"tool_auth_status\"] == \"ALLOWED\":\n        tls_res = await tools_node(state, db)\n        await release_connection(db)"
      },
      {
        "id": "db_erd",
        "title": "🗄️ Sơ Đồ ERD & DB 60 Bảng",
        "tag": "DATABASE",
        "path": "Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)",
        "explain": "<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.",
        "isDb": true,
        "mermaid": "erDiagram\n    employees ||--o| users : \"1-1 (UNIQUE employee_id, CASCADE)\"\n    users ||--o{ user_roles : \"1-N (App giới hạn 1 role)\"\n    roles ||--o{ user_roles : \"1-N\"\n    roles ||--o{ role_permissions : \"M-N\"\n    permissions ||--o{ role_permissions : \"M-N\"\n    users ||--o{ audit_logs : \"1-N (ON DELETE SET NULL)\"\n\n    departments ||--o{ employees : \"1-N\"\n    stores ||--o{ employees : \"1-N (SET NULL)\"\n    positions ||--o{ employees : \"1-N\"\n    education_levels ||--o{ employees : \"1-N\"\n    employees ||--o{ contracts : \"1-N (CASCADE)\"\n    employees ||--o{ resignation_requests : \"1-N\"\n\n    employees ||--o{ payrolls : \"1-N (UNIQUE emp+period)\"\n    payrolls ||--o{ payroll_details : \"1-N (12 cấu phần)\"\n    payrolls ||--o| payroll_manual_adjustments : \"1-1\"\n    employees ||--o{ employee_sales : \"1-N (Generated total_revenue)\"\n    employee_sales ||--o| commissions : \"1-1\"\n    employees ||--o{ attendances : \"1-N\"\n    employees ||--o{ leave_requests : \"1-N\"\n    leave_types ||--o{ leave_requests : \"1-N\"",
        "zone": 2
      }
    ],
    "zones": [
      {
        "id": 0,
        "code": "NHÀ RIÊNG",
        "name": "Phòng Của Hải",
        "isIndoor": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "MỞ MÀN • 14 NGÀY TRƯỚC GIỜ G TUẦN 15",
          "crisis": "Buổi chấm đồ án SGU TechZone HRM sắp đến (mỗi thành viên 1 laptop ngồi hàng ngang, chạy DB Local trực tiếp). 6 Thực Thể Lỗi Hệ Thống đã xuất hiện trên 6 phân hệ trọng yếu.",
          "whyWild": "Chuẩn bị kỹ hành trang trong phòng: soi lại Laptop (Kho Code & DB ERD) và nhận Trà Sữa từ Mẹ.",
          "whyBoss": "Bước ra cửa gặp Giáo Sư FastAPI để chính thức bước vào chương trình huấn luyện vấn đáp 1 kèm 1."
        },
        "theme": {
          "grass": "#eab676",
          "grass2": "#eab676",
          "grassHi": "#f5cca0",
          "grassSh": "#c88c4b",
          "path": "#eab676",
          "pathBorder": "#c88c4b",
          "tree": "#78350f",
          "treeTop": "#92400e",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e293b",
          "skyBot": "#334155",
          "ground": "#eab676"
        },
        "map": [
          "WWIIWWWWWIIWWW",
          "WBS..KK..V..PW",
          "W............W",
          "W............W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W............W",
          "W.P........P.W",
          "W............W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 6
        },
        "warps": [
          {
            "x": 6,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_0_mom",
            "name": "Mẹ Hải",
            "x": 9,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#92400e",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#334155",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Dậy rồi hả Hải! Sắp tới tuần 15 bảo vệ đồ án SGU TechZone HRM (Hải (HĐ • Thăng Chức • AI)) rồi đó. Giáo Sư đang đợi con ngay trước cửa nhà kìa! Mẹ pha sẵn ly Trà Sữa mang theo nè!",
            "knowledgeTitle": "Hành Trang Xuất Phát (Phòng Của Thông)",
            "knowledgeHtml": "\n          • <strong>Bàn học &amp; Laptop (góc trên):</strong> Tương tác để mở thẳng <strong>📚 Kho Code Thực Tế &amp; Sơ Đồ DB ERD</strong> bất kỳ lúc nào!<br>\n          • <strong>Bước ra thảm đỏ phía dưới</strong> để ra <strong>Làng Khởi Đầu SGU</strong> gặp <strong>Giáo Sư FastAPI</strong>!<br>\n          • <strong>Thể thức chấm thật tuần 15:</strong> Mỗi thành viên mang <strong>1 laptop ngồi thành 1 hàng</strong>, cài sẵn <strong>DB Local</strong> trước khi vào phòng!",
            "giftHeal": true
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 99,
        "code": "PHÒNG THI",
        "name": "Phòng Thi Thử Vấn Đáp SGU",
        "isIndoor": true,
        "isClassroom": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "PHÒNG THI THỬ • MÔ PHỎNG BẢO VỆ ĐỒ ÁN TUẦN 15",
          "crisis": "Không gian lớp học bảo vệ thực tế: hàng ngang 4 bàn laptop DB Local, bảng xanh và Cô Giáo Chấm Đồ Án trực tiếp vấn đáp theo Gói Deal (50% / 70% / 100%), Gói Challenge và Viết Code Tay được AI Groq chấm trực tiếp!",
          "whyWild": "Xem lại Bảng Quy Trình (góc phải trên) hoặc ngồi vào bàn laptop chuẩn bị tâm lý.",
          "whyBoss": "Tiến lên bục giảng nói chuyện với Cô Giáo Chấm Đồ Án để bắt đầu bài thi thử!"
        },
        "theme": {
          "grass": "#e7e5e4",
          "grass2": "#e7e5e4",
          "grassHi": "#f5f5f4",
          "grassSh": "#d6d3d1",
          "path": "#e7e5e4",
          "pathBorder": "#a8a29e",
          "tree": "#065f46",
          "treeTop": "#059669",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e3a8a",
          "skyBot": "#3b82f6",
          "ground": "#e7e5e4"
        },
        "map": [
          "WWIICCCCCCCCIIWW",
          "WP............SW",
          "W....MM.......PW",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "WP.....EE.....PW",
          "WWWWWWWEEWWWWWWW"
        ],
        "spawn": {
          "x": 7,
          "y": 9
        },
        "warps": [
          {
            "x": 7,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 8,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_exam_teacher",
            "name": "Cô Giáo Chấm Đồ Án",
            "x": 8,
            "y": 2,
            "isExamTeacher": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "longHair": true,
              "coat": "#be123c",
              "coatSh": "#881337",
              "coatHi": "#fb7185",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào em! Đã tải sẵn DB Local xuống máy và sẵn sàng vào bàn kiểm tra vấn đáp thử đồ án SGU TechZone HRM chưa?",
            "knowledgeTitle": "Quy Trình Chấm Đồ Án Thực Tế (vandap.html)",
            "knowledgeHtml": "• <strong>Gói Deal (50% / 70% / 100%):</strong> 12 câu hỏi (mốc tối đa 12 điểm chia theo %).<br>• <strong>Gói Challenge:</strong> Nâng mức điểm sau Deal (được quyền từ chối không mất điểm!).<br>• <strong>Viết Code Tay:</strong> Hoàn thành vấn đáp sẽ code tay phần vừa trả lời và chấm trực tiếp bằng AI Groq!"
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 98,
        "code": "PET SHOP",
        "name": "Cửa Hàng Thú Cưng SGU",
        "badgeName": "",
        "isIndoor": true,
        "isPetShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🐾 CỬA HÀNG THÚ CƯNG SGU (ZONE 2)",
          "crisis": "Không gian ấm cúng trưng bày 5 bé thú cưng pixel 16-bit: Mèo Trắng, Mèo Đen, Chó Trắng, Chó Đen và Chim Vàng Anh (đậu lên vai khi bạn đứng yên!).",
          "whyWild": "Nhấn vào Cô Chủ Pet Shop hoặc các chuồng thú cưng / quầy lễ tân để nhận nuôi (500 Xu/bé)!",
          "whyBoss": "Sau khi nhận nuôi, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Pet bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#fef3c7",
          "grass2": "#fde68a",
          "grassHi": "#fffbeb",
          "grassSh": "#fcd34d",
          "path": "#fef3c7",
          "pathBorder": "#14b8a6",
          "tree": "#0f766e",
          "treeTop": "#14b8a6",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#0f766e",
          "skyBot": "#2dd4bf",
          "ground": "#fef3c7"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.AA......BB.W",
          "W............W",
          "W....CCCC....W",
          "W.T..CCCC.GG.W",
          "W............W",
          "W.......P....W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_petshop_owner",
            "name": "Cô Chủ Pet Shop",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isPetShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#92400e",
              "hairHi": "#f59e0b",
              "longHair": true,
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#064e3b",
              "boots": "#0f172a",
              "accent": "#fef08a"
            },
            "intro": "Chào mừng đến Cửa Hàng Thú Cưng SGU! Tất cả các bé Mèo, Cún và Chim Vàng Anh (đậu vai) đều đồng giá 500 Xu nhé!",
            "knowledgeTitle": "Cửa Hàng Thú Cưng SGU",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 97,
        "code": "AURA SHOP",
        "name": "Tiệm Hào Quang 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isAuraShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "✨ TIỆM HÀO QUANG 16-BIT (ZONE 3)",
          "crisis": "Không gian huyền bí trưng bày 6 loại Hào Quang tỏa sáng bao bọc toàn thân nhân vật (250–500 Xu) kèm bóng mờ chuyển động trùng màu cực ngầu!",
          "whyWild": "Nhấn vào Pháp Sư Hào Quang, quầy pha lê hoặc bất kỳ bệ trưng bày hào quang (1–6) nào để xem trước trực tiếp & mua!",
          "whyBoss": "Sau khi sở hữu, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Hào Quang bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#1e1b4b",
          "grass2": "#312e81",
          "grassHi": "#4c1d95",
          "grassSh": "#0f172a",
          "path": "#312e81",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#090617",
          "skyBot": "#4c1d95",
          "ground": "#1e1b4b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........4.W",
          "W....CCCC....W",
          "W.2..CCCC..5.W",
          "W....CCCC....W",
          "W.3........6.W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_aurashop_master",
            "name": "Pháp Sư Hào Quang",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isAuraShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#e9d5ff",
              "hairHi": "#ffffff",
              "longHair": true,
              "coat": "#6d28d9",
              "coatSh": "#4c1d95",
              "coatHi": "#c084fc",
              "pants": "#1e1b4b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào mừng tới Tiệm Hào Quang 16-Bit! Hãy dạo quanh 6 bệ pha lê trưng bày hoặc chọn mua hào quang bao bọc toàn thân (chỉ 250–500 Xu) nhé!",
            "knowledgeTitle": "Tiệm Hào Quang 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 96,
        "code": "MOUNT SHOP",
        "name": "Tiệm Phương Tiện 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isMountShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🛹 TIỆM PHƯƠNG TIỆN & THÚ CƯỠI 16-BIT (ZONE 4)",
          "crisis": "Gara độ xe pixel trưng bày 4 phương tiện siêu ngầu: Ván Trượt Skateboard, Xe Đạp SGU, Cân Đẩu Vân và Đĩa Bay Mini (+25% đến +40% tốc độ chạy)!",
          "whyWild": "Nhấn vào Kỹ Sư Độ Xe, quầy gara hoặc 4 bệ trưng bày xe (1–4) để xem trước & mua (300–600 Xu)!",
          "whyBoss": "Sau khi mua, mở 🎒 Túi Đồ (phím B) để lên xe / cất xe bất cứ lúc nào — cả phòng đều thấy bạn lướt vèo vèo!"
        },
        "theme": {
          "grass": "#1e293b",
          "grass2": "#334155",
          "grassHi": "#475569",
          "grassSh": "#0f172a",
          "path": "#334155",
          "pathBorder": "#38bdf8",
          "tree": "#0f172a",
          "treeTop": "#0284c7",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#1e293b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........3.W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W.2..CCCC..4.W",
          "W............W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_mountshop_mech",
            "name": "Kỹ Sư Độ Xe SGU",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isMountShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "cap": "#ef4444",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào tay đua! Muốn lướt quanh bản đồ mở rộng 48×28 siêu nhanh không? Thử ngay Ván Trượt, Xe Đạp, Cân Đẩu Vân hoặc Đĩa Bay Mini nhé!",
            "knowledgeTitle": "Tiệm Phương Tiện 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 95,
        "code": "SGU LAND",
        "name": "Công Viên Giải Trí SGU Land",
        "badgeName": "",
        "isIndoor": false,
        "isParkZone": true,
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "🎡 CÔNG VIÊN GIẢI TRÍ SGU LAND (64x40 SIÊU RỘNG • 14 TRÒ CHƠI!)",
          "crisis": "Khu vui chơi 16-bit mở rộng 64x40 với đầy đủ cảm giác mạnh & giải trí cùng bạn bè: Đu Quay Khổng Lồ, Tàu Cướp Biển, Tàu Lượn Vòng Quanh Công Viên, Ngựa Gỗ Hoàng Gia, Tháp Rơi Tự Do, Xe Điện Đụng, Sàn Disco Audition, Đạp Vịt Thiên Nga, Nhà Ma 16-Bit & Góc Arcade 2 Người Chơi Realtime!",
          "whyWild": "Click hoặc bấm Space vào bất kỳ trò chơi nào! Lái Xe Điện Đụng, nhảy Disco LED, ngồi Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt hoặc vào Nhà Ma 16-Bit!",
          "whyBoss": "Khu Hội Chợ phía Nam có 7 gian hàng: 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Ném Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P (Cờ Caro • Oẳn Tù Tì)!"
        },
        "theme": {
          "grass": "#86efac",
          "grass2": "#6ee7b7",
          "grassHi": "#bbf7d0",
          "grassSh": "#22c55e",
          "tallDark": "#166534",
          "tallMid": "#22c55e",
          "tallHi": "#86efac",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#ec4899",
          "tree": "#15803d",
          "treeTop": "#22c55e",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#f472b6",
          "skyTop": "#ec4899",
          "skyBot": "#fef08a",
          "ground": "#86efac"
        },
        "map": [
          "################################################################",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#............F....................F..........F.................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..L.........L..........L.........L..........L........L.....L..#",
          "#..==========================================================..#",
          "#...............==........==........==.......==................#",
          "#.F.............==........==........==.......==.......F........#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~O~~.#",
          "#.F.............============........===========.......F..~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========........L.......#",
          "#..==========================================================..#",
          "#...................==................................===......#",
          "#...F...............==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~O~~~~~~~~~~~.==.............L.................L===......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~O~~.==................................===......#",
          "#....~~~~~~O~~~~~~~.==................................===......#",
          "#...F~~~~~~~~~~~~~~F==................................===......#",
          "#...................==.............L.................L===......#",
          "#...=========================================================..#",
          "#...=========================================================..#",
          "#..............................===.............................#",
          "#......F......F.......F.......L===L.......F.......F......F.....#",
          "#..............................===.............................#",
          "#.............................L===L............................#",
          "###############################===##############################"
        ],
        "spawn": {
          "x": 32,
          "y": 37
        },
        "portal": null,
        "warps": [
          {
            "x": 31,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 32,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 33,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 31,
            "y": 16,
            "toZone": 93,
            "toX": 10,
            "toY": 11,
            "toDir": "up",
            "label": "Vào SGU Bar Club & Audition"
          },
          {
            "x": 49,
            "y": 15,
            "toZone": 94,
            "toX": 2,
            "toY": 14,
            "toDir": "up",
            "label": "Vào Nhà Ma 16-Bit"
          }
        ],
        "structures": [
          {
            "kind": "ferris_wheel",
            "x": 4,
            "y": 3,
            "w": 8,
            "h": 8
          },
          {
            "kind": "pirate_ship",
            "x": 15,
            "y": 5,
            "w": 6,
            "h": 5
          },
          {
            "kind": "coaster_station",
            "x": 26,
            "y": 3,
            "w": 5,
            "h": 3
          },
          {
            "kind": "carousel",
            "x": 36,
            "y": 4,
            "w": 7,
            "h": 6
          },
          {
            "kind": "drop_tower",
            "x": 48,
            "y": 3,
            "w": 4,
            "h": 7
          },
          {
            "kind": "bumper_arena",
            "x": 3,
            "y": 12,
            "w": 12,
            "h": 7,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 21,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "firework",
            "x": 41,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "popcorn_cart",
            "x": 19,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "fountain",
            "x": 23,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "disco_club",
            "x": 29,
            "y": 13,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 16
          },
          {
            "kind": "vending",
            "x": 39,
            "y": 14,
            "w": 1,
            "h": 2
          },
          {
            "kind": "haunted_house",
            "x": 47,
            "y": 12,
            "w": 5,
            "h": 4,
            "doorX": 49,
            "doorY": 15
          },
          {
            "kind": "bench",
            "x": 19,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 24,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 39,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 46,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "swan_dock",
            "x": 10,
            "y": 21,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_mole",
            "x": 23,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_claw",
            "x": 31,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_wheel",
            "x": 39,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_shoot",
            "x": 47,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_hoops",
            "x": 23,
            "y": 29,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_punch",
            "x": 31,
            "y": 29,
            "w": 2,
            "h": 2
          },
          {
            "kind": "booth_arcade",
            "x": 38,
            "y": 29,
            "w": 4,
            "h": 2
          },
          {
            "kind": "firework",
            "x": 48,
            "y": 29,
            "w": 2,
            "h": 1
          }
        ],
        "signText": "🎡 Chào mừng đến SGU LAND 64x40! Phía Bắc: Đu Quay, Tàu Cướp Biển, Tàu Lượn, Ngựa Gỗ, Tháp Rơi Tự Do • Trung Tâm: Xe Điện Đụng, Sàn Disco Audition, Nhà Ma 16-Bit • Tây Nam: Bến Đạp Vịt • Phía Nam: 7 Gian Hàng Hội Chợ & Arcade 2P!",
        "npcs": [
          {
            "id": "npc_park_host",
            "name": "Chú Hề SGU Land",
            "x": 28,
            "y": 35,
            "isShop": false,
            "spriteCfg": {
              "skin": "#fff1f2",
              "skinSh": "#fecdd3",
              "hair": "#ef4444",
              "hairHi": "#fb7185",
              "cap": "#facc15",
              "coat": "#ec4899",
              "coatSh": "#be185d",
              "coatHi": "#f472b6",
              "pants": "#2563eb",
              "boots": "#facc15",
              "accent": "#38bdf8"
            },
            "intro": "Chào mừng tới SGU LAND bản Đại Tiệc 64x40! 🎡 Mới mở thêm 🏴‍☠️ Tàu Cướp Biển, 🗼 Tháp Rơi Tự Do, 🚗 Sân Xe Điện Đụng, 💃 Sàn Disco Audition, 🦢 Đạp Vịt Thiên Nga, 👻 Nhà Ma 16-Bit, 🏀 Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P đấu Caro/Oẳn Tù Tì chung với đồng đội đó!",
            "knowledgeTitle": "Bản Đồ Đại Tiệc SGU Land (64x40)",
            "knowledgeHtml": "• <strong>Dãy Cảm Giác Mạnh (Bắc):</strong> 🎡 Đu Quay Khổng Lồ, 🏴‍☠️ Tàu Cướp Biển, 🎢 Tàu Lượn Vòng Quanh Công Viên, 🎠 Ngựa Gỗ Hoàng Gia, 🗼 Tháp Rơi Tự Do.<br>• <strong>Quảng Trường Trung Tâm:</strong> 🚗 Sân Xe Điện Đụng (đi thẳng vào lái & đụng bạn bè!), 💃 Sàn Nhảy Disco LED + 🎧 DJ Audition, 👻 Nhà Ma 16-Bit (mê cung đèn pin!), 🍿 Bắp Rang & 🎆 Pháo Hoa.<br>• <strong>Hồ Thiên Nga (Tây Nam):</strong> 🦢 Bến Đạp Vịt Thiên Nga lượn vòng hồ.<br>• <strong>Phố Hội Chợ (Nam):</strong> 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Bóng Rổ, 🥊 Đo Lực & 🎮 Arcade 2P (Cờ Caro & Oẳn Tù Tì Realtime!)."
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 94,
        "code": "NHÀ MA",
        "name": "Nhà Ma 16-Bit SGU Land",
        "badgeName": "",
        "isIndoor": true,
        "isHauntedRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "👻 NHÀ MA 16-BIT — MÊ CUNG ĐÈN PIN!",
          "crisis": "Bóng tối bao trùm! Chỉ có vòng ánh sáng đèn pin quanh người bạn và 3 con ma pixel đang lảng vảng hù \"BÙ!\" khắp hành lang!",
          "whyWild": "Tìm lối thoát EXIT màu xanh lá ở góc Đông Bắc (trên cùng bên phải) nhanh nhất có thể để lập Kỷ Lục Thoát Hiểm!",
          "whyBoss": "Hoặc đi xuống cửa EXIT phía Nam (2,15) nếu muốn quay ra SGU Land sớm!"
        },
        "theme": {
          "grass": "#1e1b2e",
          "grass2": "#1e1b2e",
          "grassHi": "#312e81",
          "grassSh": "#0f172a",
          "path": "#26213b",
          "pathBorder": "#581c87",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#f97316",
          "skyTop": "#020617",
          "skyBot": "#1e1b4b",
          "ground": "#1e1b2e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWWWW",
          "WWWWWWWWWWWWWWWWWWWEEW",
          "WWW.....PWWWWW.......W",
          "WWW.WWWWWWWWWW.WWWW..W",
          "WWW............WWWW..W",
          "WWWWWWWWWW.WWW.WWWP..W",
          "WWWWWWWWWW.WWW.WWWW..W",
          "WW.........WWW.WWWWWWW",
          "WW.WWW.WWW.WWW.W....WW",
          "WW.WWW.WWW.WWW.WPWW.WW",
          "WW.WWW.PWW.WWW.WWWW.WW",
          "WW.WWWWWWWWWWW.WWWW.WW",
          "WW..................WW",
          "WW..PWWWWWWWWWWWWWWWWW",
          "WW..WWWWWWWWWWWWWWWWWW",
          "WWEWWWWWWWWWWWWWWWWWWW"
        ],
        "spawn": {
          "x": 2,
          "y": 14
        },
        "portal": null,
        "warps": [
          {
            "x": 19,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 20,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 2,
            "y": 15,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Quay ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "👻 Mê cung Nhà Ma 16-Bit (Random Map mỗi lần vào)! Tìm cửa EXIT góc Đông Bắc để lập kỷ lục!",
        "npcs": [],
        "boss": null,
        "wild": null
      },
      {
        "id": 93,
        "code": "BAR CLUB",
        "name": "SGU Night Club & Audition Bar",
        "badgeName": "",
        "isIndoor": true,
        "isDiscoClubRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🪩 SGU NIGHT CLUB & AUDITION BAR (NHẠC CLUB RIÊNG!)",
          "crisis": "Không gian Bar Club 16-bit sống động với DJ SGU đánh nhạc EDM trực tiếp, sàn nhảy LED cầu vồng tự động nhảy theo điệu nhạc và quầy Cocktail Bar!",
          "whyWild": "Bước lên sàn LED giữa phòng để nhảy múa cùng bạn bè, hoặc nói chuyện với DJ SGU để chơi Audition 16-Bit đua top Bảng Xếp Hạng!",
          "whyBoss": "Ghé quầy Bar phía trái gặp Bartender gọi nước Mocktail chill cùng team!"
        },
        "theme": {
          "grass": "#0f0a1e",
          "grass2": "#0f0a1e",
          "grassHi": "#312e81",
          "grassSh": "#020617",
          "path": "#1e1b4b",
          "pathBorder": "#ec4899",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#ec4899",
          "skyTop": "#090617",
          "skyBot": "#1e1b4b",
          "ground": "#0f0a1e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWW",
          "WWWWWWS......SWWWWWW",
          "W....WS......SW....W",
          "W.B..WSJJJJJJSW..C.W",
          "W.B............C.C.W",
          "W.B...DDDDDDDD.....W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD.....W",
          "W.....DDDDDDDD...C.W",
          "W.C..............C.W",
          "W..................W",
          "W..................W",
          "WWWWWWWWWEWWWWWWWWWW"
        ],
        "spawn": {
          "x": 9,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 9,
            "y": 13,
            "toZone": 95,
            "toX": 31,
            "toY": 17,
            "toDir": "down",
            "label": "Ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "🪩 SGU Night Club & Audition Bar! Nói chuyện với DJ SGU để chơi Audition 16-Bit!",
        "npcs": [
          {
            "id": "npc_club_dj",
            "name": "🎧 DJ SGU Beat",
            "x": 9,
            "y": 2,
            "isShop": false,
            "isClubDj": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#06b6d4",
              "hairHi": "#67e8f9",
              "cap": "#ec4899",
              "coat": "#1e1b4b",
              "coatSh": "#0f172a",
              "coatHi": "#4f46e5",
              "pants": "#0f172a",
              "boots": "#ec4899",
              "accent": "#facc15",
              "glasses": true
            },
            "intro": "YO YO YO!! Chào mừng tới SGU NIGHT CLUB!! 🎧🔥 Lên sàn LED nhảy cực sung hoặc bấm vào bàn DJ để thử tài Audition 16-Bit leo Top Bảng Xếp Hạng nhé!",
            "knowledgeTitle": "SGU Night Club & Audition",
            "knowledgeHtml": "• Bấm vào <strong>🎧 DJ SGU Beat</strong> hoặc <strong>Bàn DJ</strong> để mở máy <strong>Audition 16-Bit</strong> đua Top!<br>• Đứng trên <strong>Sàn Nhảy LED Cầu Vồng</strong> ở giữa để tự động nhảy múa cùng bạn bè!"
          },
          {
            "id": "npc_club_bartender",
            "name": "🍸 Bartender SGU",
            "x": 1,
            "y": 6,
            "isShop": false,
            "isClubBartender": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#17152e",
              "hairHi": "#475569",
              "coat": "#f8fafc",
              "coatSh": "#cbd5e1",
              "coatHi": "#ffffff",
              "pants": "#0f172a",
              "boots": "#17152e",
              "accent": "#f43f5e"
            },
            "intro": "Chào bạn! 🍸 Hôm nay team SGU HRM muốn gọi ly Mocktail Neon hay Nước Chanh Dây miễn phí để chill nhạc Club nào?",
            "knowledgeTitle": "Quầy Bar SGU Club",
            "knowledgeHtml": "• Quầy Bar phục vụ <strong>Mocktail Neon 0 độ cồn</strong> miễn phí cổ vũ tinh thần bảo vệ đồ án Tuần 15!"
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 1,
        "code": "ZONE 1",
        "name": "Làng Tổ Chức & Catalog",
        "badgeName": "🏛️ Tổ Chức",
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "CHƯƠNG 1 (HẢI) • RÀNG BUỘC PHÒNG BAN – CHỨC VỤ & HỌ TÊN VN",
          "crisis": "Dữ liệu nhân sự cũ từng bị nhập nhầm chức vụ sai phòng ban và lưu ghép 2–3 chữ vào cột last_name. Nếu không chuẩn hóa bằng department_positions và catalog.py, phân quyền mặc định theo chức vụ sẽ sai lệch!",
          "whyWild": "Hoàn thành 5/5 thử thách bụi cỏ về department_positions, default_role_id, chuẩn hóa tách họ tên VN và kiểm tra lương ngoài khung.",
          "whyBoss": "Hạ Bóng Ma Hồ Sơ Lộn Xộn để bảo vệ nền tảng quản trị tổ chức sạch chuẩn 3NF!"
        },
        "signText": "🏛️ Làng Tổ Chức (Hải): Gặp Chuyên Gia Catalog & Kỹ Sư Nhân Sự, xử lý đủ 5/5 sự cố trong bụi cỏ để mở cổng đấu Boss!",
        "npcs": [
          {
            "id": "h_npc_1_1",
            "name": "Kiến Trúc Sư Catalog",
            "x": 10,
            "y": 7,
            "spriteCfg": {
              "hair": "#e2e8f0",
              "hairHi": "#fff",
              "coat": "#7c3aed",
              "coatSh": "#5b21b6",
              "coatHi": "#a78bfa",
              "pants": "#1e293b",
              "accent": "#fde047",
              "glasses": true
            },
            "intro": "Chào Hải! Nắm chắc bảng department_positions, positions.default_role_id và quy tắc tách họ/tên tiếng Việt nhé!",
            "knowledgeTitle": "Catalog Phòng Ban–Chức Vụ & Tách Họ Tên Tiếng Việt",
            "knowledgeHtml": "• Bảng <code>hai_catalog</code> (<code>department_positions</code>) chặn gán chức vụ không thuộc phòng ban.<br>• <code>positions.default_role_id</code> quy định vai trò mặc định: <code>STORE_MGR→STORE_MANAGER</code>, <code>HR_DIR→HR_MANAGER</code>, <code>DIRECTOR→DIRECTOR</code>, <code>ADMIN_SYS→ADMIN</code>.<br>• Chuẩn hóa họ tên VN trên <code>employees</code>: <code>last_name</code> chỉ giữ đúng 1 từ Họ, đẩy tên đệm sang <code>first_name</code>."
          },
          {
            "id": "h_npc_1_2",
            "name": "Quản Đốc Lương Khung",
            "x": 14,
            "y": 16,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "accent": "#fff"
            },
            "intro": "Trong catalog.py, chú ý cách tính out_of_band_count và các chức vụ được bảo vệ PROTECTED_POSITION_CODES!",
            "knowledgeTitle": "Bảo vệ Chức vụ Cốt lõi & Kiểm tra Lương Ngoài Khung",
            "knowledgeHtml": "• <code>PROTECTED_POSITION_CODES = (\"DIRECTOR\", \"ADMIN_SYS\", \"STORE_MGR\")</code> cấm sửa <code>default_role_code</code> hoặc vô hiệu hóa.<br>• <code>out_of_band_count</code> dùng <code>CROSS JOIN LATERAL fn_contract_effective_terms</code> để đếm nhân viên có lương thực tế nằm ngoài <code>[base_salary_min, base_salary_max]</code>."
          },
          {
            "id": "h_npc_1_shop",
            "name": "Chị Chủ Trà Sữa",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Ghé mua Trà Sữa & Khiên trước khi vào bụi cỏ nhé Hải!"
          }
        ],
        "wild": {
          "name": "Quái Tổ Chức",
          "species": [
            {
              "name": "Slime Sai Chức Vụ",
              "sprite": "bug_slime",
              "tag": "Phổ biến"
            },
            {
              "name": "Dơi Tràn Khung Lương",
              "sprite": "pool_bat",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Cóc Lệch Họ Tên",
              "sprite": "cors_toad",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw1_1",
              "type": "quiz",
              "q": "Bảng public.department_positions trong phân hệ Tổ chức (catalog.py) có khóa chính và mục đích nghiệp vụ gì?",
              "opts": [
                "Khóa chính ghép (department_id, position_id) nhằm ràng buộc mỗi phòng ban chỉ gán được các chức vụ hợp lệ",
                "Khóa chính tự tăng serial cho phép một nhân viên giữ đồng thời nhiều phòng ban khác nhau trong cùng một tháng",
                "Lưu trữ lịch sử mức lương cơ bản của từng chức vụ theo từng năm để thay thế bảng contracts",
                "Tự động đồng bộ danh sách phòng ban lên bộ nhớ trình duyệt mà không cần kiểm tra khóa ngoại ở DB"
              ],
              "ans": 0,
              "exp": "Chính xác! Ràng buộc M-N chuẩn 3NF ngăn gán nhầm chức vụ trái phòng ban.",
              "coach": "Mở <code>hai_catalog</code>: bảng <code>department_positions</code> dùng khóa chính kép <code>(department_id, position_id)</code> với <code>ON DELETE CASCADE</code> để kiểm soát cặp Phòng ban – Chức vụ hợp lệ."
            },
            {
              "id": "hw1_2",
              "type": "quiz",
              "q": "Hệ thống chuẩn hóa dữ liệu Họ và Tên tiếng Việt trên bảng employees như thế nào mà không làm thay đổi cột full_name?",
              "opts": [
                "Gộp toàn bộ last_name và first_name vào một cột văn bản duy nhất rồi xóa bỏ cột generated full_name",
                "Tách sao cho last_name chỉ giữ đúng 1 từ Họ và chuyển phần Tên đệm + Tên sang first_name; vì full_name là Generated Column nên giữ nguyên 100%",
                "Chuyển đổi toàn bộ họ tên nhân viên sang chữ không dấu tiếng Anh để phục vụ xuất hóa đơn điện tử",
                "Tự động viết hoa toàn bộ chữ cái trong tên nhân viên và xóa bỏ mọi khoảng trắng thừa ở giữa tên"
              ],
              "ans": 1,
              "exp": "Chuẩn dữ liệu tên tiếng Việt! Giúp sắp xếp và tìm kiếm theo tên chính xác mà không làm đổi full_name.",
              "coach": "Lưu ý: dùng <code>split_part(btrim(last_name), ' ', 1)</code> giữ 1 từ Họ trong <code>last_name</code>, đẩy tên đệm sang <code>first_name</code> nên cột generated <code>full_name</code> vẫn giữ nguyên!"
            },
            {
              "id": "hw1_3",
              "type": "quiz",
              "q": "Trong catalog.py, nhóm PROTECTED_POSITION_CODES gồm những mã chức vụ nào bị cấm đổi default_role_code hoặc khóa is_active?",
              "opts": [
                "Gồm SALES_STAFF, TECH_STAFF và CASHIER vì đây là lực lượng bán hàng chiếm tỷ trọng lớn nhất chuỗi",
                "Gồm DIRECTOR, ADMIN_SYS và STORE_MGR vì gắn trực tiếp với quyền quản trị lõi và vai trò cửa hàng trưởng",
                "Gồm HR_STAFF và SALES_LEAD để tránh làm gián đoạn quy trình nhập liệu doanh số bán lẻ cuối tháng",
                "Gồm toàn bộ tất cả các chức vụ đang có từ 1 nhân viên trở lên trong bảng employees"
              ],
              "ans": 1,
              "exp": "Đúng! Bảo vệ 3 chức vụ xương sống DIRECTOR, ADMIN_SYS và STORE_MGR tránh phá vỡ luồng RBAC.",
              "coach": "Kiểm tra lại <code>hai_catalog</code>: 3 mã bảo vệ cứng là <code>(\"DIRECTOR\", \"ADMIN_SYS\", \"STORE_MGR\")</code> — kể cả DIRECTOR cũng không được tắt <code>is_active</code> hay đổi role mặc định của chúng!"
            },
            {
              "id": "hw1_4",
              "type": "quiz",
              "q": "Trong PUT /api/v1/catalog/positions/{id}/salary-band, vì sao cần khóa dòng bằng SELECT ... FOR UPDATE trước khi cập nhật?",
              "opts": [
                "Để tự động tăng lương cho toàn bộ nhân viên đang giữ chức vụ đó ngay khi khung lương thay đổi",
                "Để tuần tự hóa cập nhật đồng thời, đảm bảo kiểm tra min <= max và ghi audit_logs nhất quán trong transaction",
                "Để tạm thời khóa đăng nhập toàn bộ tài khoản thuộc phòng nhân sự trong khi sửa khung lương",
                "Vì PostgreSQL bắt buộc phải có FOR UPDATE trên mọi câu lệnh đọc bảng có khóa ngoại"
              ],
              "ans": 1,
              "exp": "Chuẩn transaction concurrency! Và chỉ DIRECTOR mới được sửa khung lương của chức vụ DIRECTOR.",
              "coach": "Nhớ 2 điểm ăn tiền ở <code>catalog.py</code>: khóa dòng <code>FOR UPDATE</code> chống race condition + kiểm tra <code>min &lt;= max</code> + giới hạn quyền <code>DIRECTOR</code> khi sửa chức vụ Ban Giám Đốc."
            },
            {
              "id": "hw1_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên bảng nối Phòng ban – Chức vụ và cột role mặc định trong positions!",
              "code": "SELECT p.position_code, dr.role_code\nFROM positions p\nJOIN roles dr ON dr.role_id = p.default_role_id\nJOIN department_positions dp ON dp.position_id = p.position_id;",
              "blanks": [
                "default_role_id",
                "department_positions"
              ],
              "exp": "Tuyệt vời! Bạn đã nắm chắc cấu trúc Catalog mới nhất!",
              "coach": "Xem lại <code>hai_catalog</code>: cột mới trên <code>positions</code> là <code>default_role_id</code> và bảng ánh xạ là <code>department_positions</code>."
            },
            {
              "id": "hw1_6",
              "type": "quiz",
              "q": "Trong commit a0a7986 (employees.py), list_employee_page và get_lookups được tối ưu SQL như thế nào để giảm round-trip tới Supabase?",
              "opts": [
                "Tách thành 10 câu SELECT nhỏ chạy tuần tự từng bảng danh mục một để dễ debug",
                "list_employee_page gộp COUNT(*) và phân trang thành 1 CTE (WITH matching AS MATERIALIZED); get_lookups gộp 5 danh mục bằng ARRAY(SELECT row_to_json(...))",
                "Lưu tĩnh toàn bộ danh sách nhân viên vào tệp JSON trên máy chủ Frontend thay vì truy vấn PostgreSQL",
                "Bỏ phân trang LIMIT/OFFSET và tải toàn bộ hàng nghìn hồ sơ nhân sự trong một lần gọi duy nhất"
              ],
              "ans": 1,
              "exp": "Tối ưu cực sắc sảo cho mạng Supabase! Giảm hẳn từ 2–5 lần gọi DB xuống còn đúng 1 round-trip!",
              "coach": "Mở <code>employees.py</code> xem <code>list_employee_page</code> (<code>WITH matching AS MATERIALIZED</code>) và <code>get_lookups</code> (<code>ARRAY(SELECT row_to_json(...))</code>)!"
            },
            {
              "id": "hw1_7",
              "type": "quiz",
              "q": "Endpoint GET /api/v1/employees/{employee_id}/work-history (commit a0a7986) bảo vệ thông tin nhạy cảm nào đối với tài khoản không thuộc SENSITIVE_SEARCH_ROLES?",
              "opts": [
                "Ẩn hoàn toàn ngày hiệu lực (effective_date) và tên chức vụ mới của nhân viên",
                "Dùng CASE WHEN :show_decision để trả NULL cho decision_number, reason và promotion_request_id khi user không thuộc SENSITIVE_SEARCH_ROLES",
                "Trả về mã lỗi 500 Internal Server Error cho tất cả mọi vai trò ngoài ADMIN",
                "Tự động xóa bảng position_histories sau mỗi lần hiển thị trên EmployeeWorkHistory.tsx"
              ],
              "ans": 1,
              "exp": "Chuẩn phân quyền theo cột (column-level privacy) ngay trong SQL!",
              "coach": "Xem <code>get_employee_work_history</code> trong <code>employees.py</code>: vẫn hiển thị mốc thay đổi chức vụ/phòng ban/cửa hàng nhưng ẩn <code>decision_number</code>, <code>reason</code>, <code>promotion_request_id</code> theo <code>SENSITIVE_SEARCH_ROLES</code>!"
            },
            {
              "id": "hw1_8",
              "type": "quiz",
              "q": "Module core/salary_band.py (ensure_contract_salary_in_band) kiểm tra mức lương cơ bản theo khung chức vụ như thế nào để đảm bảo chính xác tiền tệ?",
              "opts": [
                "Ép kiểu sang float rồi làm tròn tới hàng triệu trước khi so sánh với mức lương tối thiểu vùng",
                "Dùng kiểu Decimal đối chiếu với positions.base_salary_min/max (cận NULL là không giới hạn) và trả HTTP 422 nếu ngoài khung, dùng chung cho Hợp đồng & Thăng chức",
                "Chỉ cảnh báo màu vàng ở Frontend React mà không kiểm tra ở Backend FastAPI",
                "Tự động sửa mức lương người dùng nhập vào thành giá trị trung bình cộng của khung lương"
              ],
              "ans": 1,
              "exp": "Dùng Decimal chống sai số dấu phẩy động và khóa thống nhất ở mọi điểm nhập lương (tạo/sửa/gia hạn/kích hoạt HĐ & phụ lục)!",
              "coach": "Mở <code>core/salary_band.py</code>: hàm <code>band_message</code> &amp; <code>ensure_contract_salary_in_band</code> dùng <code>Decimal</code> và ném <code>HTTPException(422)</code>!"
            }
          ]
        },
        "boss": {
          "name": "Bóng Ma Hồ Sơ Lộn Xộn",
          "sprite": "ghost",
          "x": 30,
          "y": 13,
          "rewardCoins": 90,
          "rewardXp": 110,
          "taunt": "Hù! Ta sẽ gán chức vụ Giám Đốc vào cửa hàng bán lẻ và để lương vượt khung mà không ai hay biết!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trong catalog.py, cột out_of_band_count được tính dựa trên mức lương nào của nhân viên?",
              "opts": [
                "Lấy mức lương cơ bản ban đầu ghi cố định trong hợp đồng gốc mà bỏ qua mọi phụ lục điều chỉnh sau đó",
                "Gọi CROSS JOIN LATERAL fn_contract_effective_terms(contract_id, today) để lấy mức lương hiệu lực đã phủ phụ lục ACTIVE",
                "Lấy lương thực lĩnh (net_salary) của bảng lương tháng gần nhất đã thanh toán trong bảng payrolls",
                "Lấy trung bình cộng của base_salary_min và base_salary_max rồi so sánh với phụ cấp chức vụ"
              ],
              "ans": 1,
              "exp": "Chuẩn xác! Luôn dùng fn_contract_effective_terms để phản ánh đúng lương sau thăng chức/điều chỉnh!",
              "coach": "Xem ngay snippet <code>hai_catalog</code>: dùng <code>CROSS JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, :today) t</code> để kiểm tra lương thực tế so với khung!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL liệt kê mã chức vụ, role mặc định và số nhân viên đang làm việc theo từng chức vụ!",
              "code": "SELECT p.position_code, r.role_code, COUNT(e.employee_id) AS emp_count\nFROM positions p\nJOIN roles r ON p.default_role_id = r.role_id\nLEFT JOIN employees e ON e.position_id = p.position_id AND e.employment_status IN ('ACTIVE', 'PROBATION')\nGROUP BY p.position_id, p.position_code, r.role_code ORDER BY emp_count DESC;",
              "mustHave": [
                "default_role_id",
                "LEFT JOIN",
                "COUNT",
                "GROUP BY"
              ],
              "hint": "JOIN roles qua default_role_id, LEFT JOIN employees lọc ACTIVE/PROBATION rồi GROUP BY...",
              "exp": "Hạ gục Bóng Ma Hồ Sơ Lộn Xộn! Mở khóa Zone 2 — Hợp Đồng Lao Động!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#74c668",
          "grass2": "#68ba5d",
          "grassHi": "#a7e883",
          "grassSh": "#4a9345",
          "tallDark": "#14532d",
          "tallMid": "#16a34a",
          "tallHi": "#86efac",
          "path": "#f5dfa9",
          "pathAlt": "#e8cb8a",
          "pathHi": "#fef9e7",
          "pathBorder": "#c29958",
          "tree": "#1d6f42",
          "treeTop": "#34a853",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#38bdf8",
          "skyBot": "#e0f2fe",
          "ground": "#68ba5d"
        },
        "map": [
          "################################################################",
          "#....F.........F..........F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#....................................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..................................................============#",
          "#....................................F..~~~~.......=......F...=#",
          "#.......................................~O~~.L.....=..~~~~....=#",
          "#..L...=..T......==........=====...=....~~~~.......=..~O~~.L..=#",
          "#......======================================..=====..~~~~....=#",
          "#..F...=........===........=..\"\"\"\"\"=..~~~~=.=......=..........=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=..\"\"\"\"\"=..~O~~=.=......=..\"\"\"\"....=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..L...=.=......=..\"\"\"\"....=#",
          "#..----=--------===--------=.......=........=......=......L...=#",
          "#..F...=====================.......============================G",
          "#......=........===........=..............=........=..........=#",
          "#..~~~~=..F.....===..\"\"\"\"..=..L..F...F....=........=..F.......=#",
          "#..~O~~=........===..\"\"\"\"..=.........\"\"\"\".=..F.....=..........=#",
          "#..~~~O=..L.....===..\"\"\"\"..=..\"\"\"\"\"..\"\"\"\".=........=..L.......=#",
          "#..~~~~=..\"\"\"\"..===........=..\"\"\"\"\"..\"\"\"\".=..L.....=..........=#",
          "#..F...=..\"\"\"\"..=========..=..\"\"\"\"\".......=........=..........=#",
          "#......=....F..............=....F....L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 7,
          "y": 7
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 7,
            "y": 5,
            "toZone": 0,
            "toX": 6,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Nhà Của Thông"
          },
          {
            "x": 31,
            "y": 5,
            "toZone": 99,
            "toX": 7,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Phòng Thi Thử"
          },
          {
            "x": 37,
            "y": 6,
            "toZone": 95,
            "toX": 32,
            "toY": 37,
            "toDir": "up",
            "label": "Vào Công Viên SGU Land"
          }
        ],
        "structures": [
          {
            "kind": "house_home",
            "x": 5,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 7,
            "doorY": 5
          },
          {
            "kind": "lab_sgu",
            "x": 14,
            "y": 2,
            "w": 6,
            "h": 4
          },
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "exam_hall",
            "x": 29,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 5
          },
          {
            "kind": "park_gate",
            "x": 35,
            "y": 4,
            "w": 4,
            "h": 3,
            "doorX": 37,
            "doorY": 6
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 21,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          }
        ]
      },
      {
        "id": 2,
        "code": "ZONE 2",
        "name": "Hang Động Hợp Đồng & PDF",
        "badgeName": "📄 Hợp Đồng",
        "biome": "cave",
        "particle": "crystal",
        "story": {
          "chapter": "CHƯƠNG 2 (HẢI) • VÒNG ĐỜI HỢP ĐỒNG & PDF PHÁP LÝ",
          "crisis": "Hợp đồng lao động là văn bản pháp lý cốt lõi: nếu kích hoạt chồng chéo 2 hợp đồng ACTIVE hoặc in bằng trình duyệt để người dùng sửa F12, doanh nghiệp sẽ gặp rủi ro pháp lý nặng!",
          "whyWild": "Vượt qua 5/5 thử thách về validate_overlap, fn_contract_effective_terms khi gia hạn, mở khóa user khi kích hoạt và ReportLab PDF.",
          "whyBoss": "Đánh bại Quái Vật Hợp Đồng Chồng Chéo để bảo vệ tính pháp lý cho toàn bộ vòng đời hợp đồng!"
        },
        "signText": "📄 Hang Hợp Đồng (Hải): Gặp Luật Sư Hợp Đồng & Nghệ Nhân PDF, vượt qua 5/5 thử thách bụi cỏ để mở Cổng Boss!",
        "npcs": [
          {
            "id": "h_npc_2_1",
            "name": "Luật Sư Hợp Đồng",
            "x": 12,
            "y": 5,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "coat": "#7c3aed",
              "coatSh": "#5b21b6",
              "coatHi": "#a78bfa",
              "pants": "#1e293b",
              "accent": "#fde047"
            },
            "intro": "Nhớ kỹ cơ chế kích hoạt hợp đồng và gia hạn kế thừa phụ lục ACTIVE nhé!",
            "knowledgeTitle": "Kích hoạt, Gia hạn & Chống Chồng Chéo Hợp Đồng",
            "knowledgeHtml": "• <code>POST /contracts/{id}/activate</code> kiểm tra khung lương + <code>validate_overlap</code>, tự mở khóa <code>users.is_active = TRUE</code> nếu tái tuyển dụng.<br>• <code>POST /contracts/{id}/renew</code> gọi <code>fn_contract_effective_terms</code> trong <code>hai_contracts</code> để kế thừa lương &amp; chức vụ mới nhất."
          },
          {
            "id": "h_npc_2_2",
            "name": "Nghệ Nhân ReportLab",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#f8fafc",
              "hairHi": "#fff",
              "coat": "#db2777",
              "coatSh": "#9d174d",
              "coatHi": "#f472b6",
              "pants": "#312e81",
              "accent": "#38bdf8",
              "glasses": true
            },
            "intro": "Vì sao phải sinh PDF bằng ReportLab ở Backend thay vì window.print() ở trình duyệt? Ghi nhớ thật chắc nhé!",
            "knowledgeTitle": "Engine contract_pdf.py & Cronjob Cảnh báo 30 ngày",
            "knowledgeHtml": "• <code>contract_pdf.py</code> sinh PDF A4 chuẩn Nghị định 30/2020/NĐ-CP ở server (fallback font Unicode Times/Arial/DejaVu), chống sửa bằng F12.<br>• <code>contract_cron.py</code> quét hằng ngày các HĐ sắp hết hạn ≤ 30 ngày."
          }
        ],
        "wild": {
          "name": "Quái Hợp Đồng",
          "species": [
            {
              "name": "Tiểu Quỷ Trùng Ngày HĐ",
              "sprite": "null_imp",
              "tag": "Phổ biến"
            },
            {
              "name": "Bọ Lệch Lương Gia Hạn",
              "sprite": "dup_beetle",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Golem Font Lỗi PDF",
              "sprite": "shard_golem",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw2_1",
              "type": "quiz",
              "q": "Khi gọi POST /api/v1/contracts/{id}/renew để gia hạn hợp đồng, nếu HR để trống lương mới thì hệ thống lấy mức lương nào?",
              "opts": [
                "Lấy mức lương trong hợp đồng gốc ban đầu dù trước đó nhân viên đã có phụ lục thăng chức tăng lương",
                "Gọi fn_contract_effective_terms(contract_id, new_start) để kế thừa chức vụ và mức lương đã phủ các phụ lục ACTIVE",
                "Tự động đặt mức lương mới bằng mức sàn base_salary_min của bảng positions",
                "Báo lỗi 400 Bad Request bắt buộc HR phải nhập tay lại toàn bộ mọi thông số lương và phòng ban"
              ],
              "ans": 1,
              "exp": "Cực kỳ chặt chẽ! Kế thừa đúng điều khoản hiệu lực đã qua phụ lục ACTIVE.",
              "coach": "Mở <code>hai_contracts</code>: hàm <code>fn_contract_effective_terms(:cid, :on)</code> đảm bảo hợp đồng gia hạn không bao giờ làm tụt lương nhân viên vừa được thăng chức!"
            },
            {
              "id": "hw2_2",
              "type": "quiz",
              "q": "Khi kích hoạt hợp đồng mới (POST /contracts/{id}/activate) cho nhân viên cũ từng thôi việc (RESIGNED), hệ thống tự động đồng bộ gì?",
              "opts": [
                "Giữ nguyên trạng thái RESIGNED và yêu cầu ADMIN phải tự vào tạo một tài khoản đăng nhập hoàn toàn mới",
                "Chuyển nhân viên về ACTIVE, xóa resignation_date, tự động mở khóa users.is_active = TRUE và ghi đầy đủ audit_logs",
                "Chỉ đổi trạng thái hợp đồng sang ACTIVE còn trạng thái nhân viên và tài khoản phải chờ qua đầu tháng sau",
                "Xóa toàn bộ lịch sử đơn thôi việc cũ trong bảng resignation_requests để hồ sơ trông như nhân viên mới"
              ],
              "ans": 1,
              "exp": "Rất thực tế cho bài toán tái tuyển dụng (rehire)! Mọi thay đổi đều lưu audit_logs.",
              "coach": "Nhớ 3 đồng bộ liên hoàn của <code>POST /contracts/{id}/activate</code>: (1) Contract → <code>ACTIVE</code>, (2) Employee → <code>ACTIVE</code> & xóa <code>resignation_date</code>, (3) User → <code>is_active = TRUE</code> + ghi 3 audit log!"
            },
            {
              "id": "hw2_3",
              "type": "quiz",
              "q": "Vì sao TechZone HRM kết xuất Hợp đồng lao động PDF bằng ReportLab ở Backend thay vì dùng window.print() trên trình duyệt?",
              "opts": [
                "Vì trình duyệt Chrome và Edge không hỗ trợ in văn bản có chứa dấu tiếng Việt theo chuẩn Unicode",
                "Để cố định tuyệt đối định dạng pháp lý A4 chuẩn Nghị định 30/2020/NĐ-CP và ngăn người dùng dùng F12 sửa điều khoản lương trước khi in",
                "Vì React không thể hiển thị văn bản dài hơn 2 trang A4 trên cùng một giao diện modal",
                "Để lưu thẳng file nhị phân PDF vào cột TEXT của bảng employees cho dễ truy vấn SQL"
              ],
              "ans": 1,
              "exp": "Câu trả lời ghi điểm tuyệt đối trước hội đồng về tính pháp lý và bảo mật tài liệu!",
              "coach": "Hợp đồng là chứng từ pháp lý! Dùng <code>contract_pdf.py</code> (ReportLab server-side) cố định chuẩn A4 + fallback font Unicode + chống sửa nội dung bằng F12."
            },
            {
              "id": "hw2_4",
              "type": "quiz",
              "q": "Trong _contract_read_scope của contracts.py, Cửa hàng trưởng (STORE_MANAGER) được phép xem hợp đồng ở phạm vi nào?",
              "opts": [
                "Xem toàn bộ hợp đồng của mọi chi nhánh trong chuỗi kể cả lương Ban Giám Đốc",
                "Chỉ xem hợp đồng của nhân viên thuộc đúng store_id của mình và thông tin nhạy cảm về lương được che (mask)",
                "Không được xem bất kỳ hợp đồng nào, kể cả hợp đồng cá nhân của chính mình",
                "Được phép xem, sửa trực tiếp mức lương cơ bản và kích hoạt hợp đồng cho nhân viên chi nhánh"
              ],
              "ans": 1,
              "exp": "Chuẩn phân quyền theo phạm vi chi nhánh kết hợp che dữ liệu lương nhạy cảm!",
              "coach": "Nhớ 3 tầng đọc của <code>contracts.py</code>: <code>HR_MANAGER/DIRECTOR</code> xem toàn bộ; <code>STORE_MANAGER</code> chỉ xem đúng <code>store_id</code> và che lương; <code>EMPLOYEE</code> chỉ xem của chính mình."
            },
            {
              "id": "hw2_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên hàm SQL lấy điều khoản hợp đồng hiệu lực và hàm kiểm tra chồng chéo ngày!",
              "code": "SELECT position_id, basic_salary FROM public.fn_contract_effective_terms(:cid, :on);\n# Python validation:\nawait ContractService.validate_overlap(db, emp_id, new_start, new_end)",
              "blanks": [
                "fn_contract_effective_terms",
                "validate_overlap"
              ],
              "exp": "Chuẩn bài! Bạn đã sẵn sàng đối đầu Boss Hợp Đồng!",
              "coach": "Ghi nhớ 2 tên hàm lõi của <code>hai_contracts</code>: <code>fn_contract_effective_terms</code> và <code>validate_overlap</code>."
            }
          ]
        },
        "boss": {
          "name": "Quái Vật Hợp Đồng Chồng Chéo",
          "sprite": "dbmonster",
          "x": 30,
          "y": 13,
          "rewardCoins": 100,
          "rewardXp": 120,
          "taunt": "Grr! Ta sẽ tạo 2 hợp đồng ACTIVE cùng lúc và in hợp đồng bằng F12 sửa lương lên 100 triệu!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Điều kiện nào cho phép một hợp đồng được gia hạn bằng POST /api/v1/contracts/{id}/renew?",
              "opts": [
                "Mọi hợp đồng kể cả DRAFT hoặc CANCELLED đều được gia hạn nhiều lần liên tiếp",
                "Chỉ hợp đồng ở trạng thái ACTIVE hoặc EXPIRED và chưa từng được hợp đồng khác trỏ previous_contract_id tới",
                "Chỉ cho phép gia hạn sau khi hợp đồng cũ đã bị chấm dứt sớm bằng trạng thái TERMINATED",
                "Chỉ cho phép gia hạn khi nhân viên đã làm việc liên tục đủ 3 năm tại công ty"
              ],
              "ans": 1,
              "exp": "Chuẩn nghiệp vụ! Kiểm tra previous_contract_id ngăn gia hạn trùng 2 lần từ cùng 1 hợp đồng cũ.",
              "coach": "Trong <code>hai_contracts</code>, điều kiện gia hạn là trạng thái <code>ACTIVE/EXPIRED</code> và chưa có hợp đồng kế nhiệm (<code>previous_contract_id</code>), kèm kiểm tra khung lương + chống overlap."
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL tìm các hợp đồng ACTIVE sắp hết hạn trong vòng 30 ngày tới!",
              "code": "SELECT c.contract_number, e.full_name, c.end_date\nFROM contracts c\nJOIN employees e ON c.employee_id = e.employee_id\nWHERE c.status = 'ACTIVE' AND c.end_date IS NOT NULL\n  AND c.end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days'\nORDER BY c.end_date ASC;",
              "mustHave": [
                "ACTIVE",
                "BETWEEN",
                "INTERVAL",
                "ORDER BY"
              ],
              "hint": "JOIN employees, lọc status = ACTIVE và end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days'",
              "exp": "Hạ gục Quái Vật Hợp Đồng Chồng Chéo! Mở khóa Zone 3 — Thăng Chức & Phụ Lục Bất Biến!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#c4b5fd",
          "grass2": "#b7a4f7",
          "grassHi": "#e9d5ff",
          "grassSh": "#8b5cf6",
          "tallDark": "#4c1d95",
          "tallMid": "#7c3aed",
          "tallHi": "#ddd6fe",
          "path": "#fef08a",
          "pathAlt": "#fde047",
          "pathHi": "#fefce8",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "treeHi": "#d8b4fe",
          "water": "#ec4899",
          "waterDeep": "#9d174d",
          "flower": "#38bdf8",
          "skyTop": "#4c1d95",
          "skyBot": "#c4b5fd",
          "ground": "#a78bfa"
        },
        "map": [
          "################################################################",
          "#~~~....F....\"\"\"\"\"\"....L....F....~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~O.........\"\"\"\"\"\"..............~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~...L..=============..F.......~~................============#",
          "#.........=...........=.....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T.....=....F......=.....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..=======.....===....=.....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=...........===....======.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\".....===.........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\"..=========..L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\"..=.......=......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============........========.......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..FF...=..............=........=......=......L...=#",
          "#..L..~~~~..=.......===========================================G",
          "#.....~O~~..=========.....................=........=..........=#",
          "#.....~~~~.....===.....\"\"\"\"\"\"........F....=........=..F.......=#",
          "#..\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L.....\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F...===.....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\"......===...................\"\"\"\".=..L.....=..........=#",
          "#......L..=============....F..............=........=..........=#",
          "#~~~...........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 1,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 1"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 98,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Pet Shop"
          }
        ],
        "structures": [
          {
            "kind": "shop_pet",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 3,
        "code": "ZONE 3",
        "name": "Pháo Đài Thăng Chức & Phụ Lục",
        "badgeName": "🚀 Thăng Chức",
        "biome": "cyber",
        "particle": "cyber",
        "story": {
          "chapter": "CHƯƠNG 3 (HẢI) • PHỤ LỤC HỢP ĐỒNG BẤT BIẾN (PL-YYYY-NNNN)",
          "crisis": "Một hợp đồng đã ký (ACTIVE) KHÔNG được phép sửa trực tiếp 10 cột điều khoản cốt lõi! Mọi quyết định thăng chức, điều chuyển, tăng lương phải đi qua quy trình phê duyệt và sinh Phụ lục bất biến.",
          "whyWild": "Xử lý 5/5 thử thách về trg_contracts_protect_terms, promotion_requests, contract_amendments và phân quyền AUTO_ROLE_CODES.",
          "whyBoss": "Đánh bại Hacker Sửa Trộm Hợp Đồng để khẳng định kiến trúc bất biến cấp Database Trigger!"
        },
        "signText": "🚀 Pháo Đài Thăng Chức (Hải): Nắm chắc Trigger bất biến hợp đồng & Phụ lục PL-YYYY-NNNN, săn đủ 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "h_npc_3_1",
            "name": "Đội Trưởng Trigger",
            "x": 9,
            "y": 4,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#475569",
              "cap": "#1d4ed8",
              "coat": "#1e40af",
              "coatSh": "#1e3a8a",
              "coatHi": "#3b82f6",
              "pants": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Trigger trg_contracts_protect_terms chặn sửa 10 cột cốt lõi khi hợp đồng đã ra khỏi DRAFT!",
            "knowledgeTitle": "Bất biến Hợp đồng & Phụ lục PL-YYYY-NNNN",
            "knowledgeHtml": "• Xem <code>hai_promotions</code>: mọi thay đổi chức vụ/lương sau khi ký đều tạo <code>contract_amendments</code> mã <code>PL-YYYY-NNNN</code> (dùng <code>pg_advisory_xact_lock</code>).<br>• Chỉ <code>DIRECTOR</code> được <code>/approve</code> hay <code>/reject</code> đề xuất thăng/giáng chức.<br>• <code>DEMOTION</code> (giáng chức/giảm lương) bắt buộc phải có <code>attachment_url</code>."
          },
          {
            "id": "h_npc_3_2",
            "name": "Thẩm Định Viên Quyền",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#6d28d9",
              "hairHi": "#c084fc",
              "coat": "#581c87",
              "coatSh": "#3b0764",
              "coatHi": "#9333ea",
              "pants": "#0f172a",
              "accent": "#4ade80",
              "glasses": true
            },
            "intro": "Chú ý quy tắc AUTO_ROLE_CODES và hiệu lực ngày 1 đầu tháng của lương vs ngày bổ nhiệm nhé!",
            "knowledgeTitle": "Đồng bộ Role An Toàn & Hiệu Lực Lương/Điều Chuyển",
            "knowledgeHtml": "• <code>AUTO_ROLE_CODES = (\"EMPLOYEE\", \"STORE_MANAGER\", \"HR_MANAGER\")</code> — tuyệt đối không tự leo thang lên <code>ADMIN</code> hay <code>DIRECTOR</code>.<br>• <code>PROMOTION/DEMOTION</code> đổi lương có hiệu lực từ ngày mùng 1 đầu tháng (<code>EXTRACT(DAY)=1</code>); riêng <code>TRANSFER</code> đổi chi nhánh được phép chọn ngày bất kỳ."
          }
        ],
        "wild": {
          "name": "Quái Thăng Chức",
          "species": [
            {
              "name": "Ma Trơi Sửa HĐ Gốc",
              "sprite": "token_wisp",
              "tag": "Phổ biến"
            },
            {
              "name": "Nhện Leo Thang Quyền",
              "sprite": "brute_spider",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Drone Thiếu File Ký",
              "sprite": "bypass_drone",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw3_1",
              "type": "quiz",
              "q": "Trigger trg_contracts_protect_terms trên bảng contracts thực hiện cơ chế bảo vệ dữ liệu nào?",
              "opts": [
                "Tự động xóa hợp đồng nếu nhân viên không chấm công đủ 10 ngày trong tháng đầu tiên",
                "Chặn mọi lệnh UPDATE vào 10 cột điều khoản cốt lõi khi hợp đồng không còn ở trạng thái DRAFT",
                "Tự động tăng lương cơ bản thêm 5% mỗi năm khi hợp đồng chuyển sang trạng thái RENEWED",
                "Chỉ cho phép tài khoản EMPLOYEE tự sửa mức lương bảo hiểm của bản thân trên cổng ESS"
              ],
              "ans": 1,
              "exp": "Đỉnh cao thiết kế toàn vẹn cấp DB! Ép mọi thay đổi phải có dấu vết Phụ lục hợp đồng!",
              "coach": "Mở <code>hai_promotions</code>: trigger <code>trg_contracts_protect_terms</code> khóa cứng 10 cột điều khoản sau khi hợp đồng không còn <code>DRAFT</code>; muốn thay đổi phải qua <code>contract_amendments</code>!"
            },
            {
              "id": "hw3_2",
              "type": "quiz",
              "q": "Điều kiện bắt buộc ở tầng DB để kích hoạt một phụ lục hợp đồng (contract_amendments) sang trạng thái ACTIVE là gì?",
              "opts": [
                "Phải có file_url bản phụ lục đã ký (chk_amendment_active_needs_signed_file) và hợp đồng gốc đang ACTIVE",
                "Chỉ cần trạng thái của phụ lục đang là CANCELLED và ngày hiệu lực nhỏ hơn ngày hôm nay",
                "Chỉ cần HR nhập lý do ngắn hơn 50 ký tự mà không cần tải bản PDF phụ lục đã ký",
                "Phải tạm thời chuyển hợp đồng gốc về trạng thái DRAFT rồi mới kích hoạt phụ lục"
              ],
              "ans": 0,
              "exp": "Chuẩn ràng buộc DB CHECK + Trigger! Không có bản PDF đã ký là DB từ chối kích hoạt ngay.",
              "coach": "Nhớ ràng buộc <code>chk_amendment_active_needs_signed_file</code>: <code>status &lt;&gt; 'ACTIVE' OR file_url IS NOT NULL</code>, kèm kiểm tra chống tự kích hoạt trong <code>hai_promotions</code>!"
            },
            {
              "id": "hw3_3",
              "type": "quiz",
              "q": "Khi apply_request áp dụng quyết định thăng chức, danh sách AUTO_ROLE_CODES loại trừ những vai trò nhạy cảm nào khỏi việc tự động gán?",
              "opts": [
                "Loại trừ EMPLOYEE và STORE_MANAGER để giữ toàn bộ tài khoản ở quyền mặc định ban đầu",
                "Loại trừ ADMIN và DIRECTOR — chỉ tự động đồng bộ trong nhóm (EMPLOYEE, STORE_MANAGER, HR_MANAGER)",
                "Loại trừ HR_MANAGER và chỉ cho phép tự động cấp quyền ADMIN khi nhân viên lên cấp trưởng nhóm",
                "Không loại trừ vai trò nào, hệ thống tự động cấp cả 5 vai trò cho mọi vị trí quản lý"
              ],
              "ans": 1,
              "exp": "Nguyên tắc tối thiểu đặc quyền cực kỳ sắc bén! Ngăn leo thang đặc quyền trái phép.",
              "coach": "Khi cô hỏi về bảo mật đồng bộ role khi thăng chức, đọc ngay <code>AUTO_ROLE_CODES = (\"EMPLOYEE\", \"STORE_MANAGER\", \"HR_MANAGER\")</code> — tuyệt đối không tự gán <code>ADMIN</code> hay <code>DIRECTOR</code>!"
            },
            {
              "id": "hw3_4",
              "type": "quiz",
              "q": "Trong quy trình bổ nhiệm (promotion_requests), quy định ngày hiệu lực (effective_date) giữa điều chuyển (TRANSFER) và thăng chức (PROMOTION) khác nhau thế nào?",
              "opts": [
                "Cả TRANSFER và PROMOTION đều bắt buộc chọn ngày 15 giữa tháng để khớp kỳ tạm ứng lương",
                "PROMOTION giữ ngày hiệu lực lương vào mùng 1 tháng kế tiếp (appointment_date bổ nhiệm tổ chức), còn TRANSFER thuần đổi chi nhánh được chọn ngày bất kỳ",
                "TRANSFER bắt buộc chờ sang đầu năm dương lịch mới còn PROMOTION có hiệu lực ngay lập tức trong giờ hành chính",
                "Không có ràng buộc CHECK ngày hiệu lực ở DB, chỉ kiểm tra bằng cảnh báo vàng trên giao diện Web"
              ],
              "ans": 1,
              "exp": "Rất sát nghiệp vụ kế toán lương! Không làm vỡ cách tính lương trong tháng khi đổi bậc lương.",
              "coach": "Ghi nhớ: <code>PROMOTION</code> có <code>effective_date</code> vào ngày mùng 1 tháng sau (tránh gãy công thức lương giữa tháng), còn <code>TRANSFER</code> thuần đổi chi nhánh không đổi lương được chọn ngày bất kỳ!"
            },
            {
              "id": "hw3_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền định dạng mã phụ lục hợp đồng và 3 loại đề xuất trong promotion_requests!",
              "code": "-- Mã phụ lục chuẩn: PL-YYYY-NNNN\nCHECK (request_type IN ('TRANSFER', 'PROMOTION', 'DEMOTION'))\nCHECK (request_type <> 'DEMOTION' OR attachment_url IS NOT NULL)",
              "blanks": [
                "PROMOTION",
                "DEMOTION"
              ],
              "exp": "Chuẩn xác! Giáng chức (DEMOTION) luôn bắt buộc đính kèm biên bản chứng cứ!",
              "coach": "Xem lại <code>hai_promotions</code>: 3 loại là <code>TRANSFER</code>, <code>PROMOTION</code>, <code>DEMOTION</code>; riêng <code>DEMOTION</code> có ràng buộc <code>chk_promotion_demotion_needs_attachment</code>!"
            }
          ]
        },
        "boss": {
          "name": "Hacker Sửa Trộm Hợp Đồng",
          "sprite": "hacker",
          "x": 30,
          "y": 13,
          "rewardCoins": 110,
          "rewardXp": 130,
          "taunt": "Hehe! Ta sẽ chạy UPDATE thẳng basic_salary trên hợp đồng ACTIVE và tự duyệt phụ lục của chính mình!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi hợp đồng gốc bị chấm dứt (TERMINATED) hoặc hủy (CANCELLED), trigger trg_contracts_close_amendments tự động làm gì?",
              "opts": [
                "Giữ nguyên các phụ lục DRAFT và đề xuất thăng chức PENDING để dùng lại cho hợp đồng kế tiếp",
                "Tự động hủy toàn bộ phụ lục DRAFT và các đề xuất promotion_requests đang mở (PENDING/APPROVED/SIGNED)",
                "Xóa vĩnh viễn toàn bộ các phụ lục ACTIVE lịch sử khỏi bảng contract_amendments",
                "Tự động kích hoạt toàn bộ phụ lục DRAFT lên ACTIVE trước khi đóng hợp đồng"
              ],
              "ans": 1,
              "exp": "Tuyệt vời! Tránh hoàn toàn tình trạng đề xuất thăng chức \"mồ côi\" treo trên hợp đồng đã chấm dứt!",
              "coach": "Trigger <code>trg_contracts_close_amendments</code> đảm bảo tính nhất quán vòng đời: đóng hợp đồng gốc là tự đóng sạch các phụ lục DRAFT và đề xuất mở!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy danh sách đề xuất thăng chức đang chờ duyệt (PENDING) kèm tên nhân viên và chức vụ mới!",
              "code": "SELECT pr.decision_number, e.full_name, p.position_name, pr.new_basic_salary, pr.effective_date\nFROM promotion_requests pr\nJOIN employees e ON pr.employee_id = e.employee_id\nJOIN positions p ON pr.new_position_id = p.position_id\nWHERE pr.status = 'PENDING'\nORDER BY pr.requested_at DESC;",
              "mustHave": [
                "promotion_requests",
                "JOIN",
                "PENDING",
                "ORDER BY"
              ],
              "hint": "JOIN employees và positions từ promotion_requests WHERE status = PENDING ORDER BY requested_at DESC;",
              "exp": "Hạ gục Hacker Sửa Trộm Hợp Đồng! Mở khóa Zone 4 — Thôi Việc & Quản Trị DIRECTOR!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#94a3b8",
          "grass2": "#8596ad",
          "grassHi": "#cbd5e1",
          "grassSh": "#475569",
          "tallDark": "#0f172a",
          "tallMid": "#0284c7",
          "tallHi": "#7dd3fc",
          "path": "#bae6fd",
          "pathAlt": "#7dd3fc",
          "pathHi": "#f0f9ff",
          "pathBorder": "#0284c7",
          "tree": "#0f172a",
          "treeTop": "#334155",
          "treeHi": "#64748b",
          "water": "#0ea5e9",
          "waterDeep": "#0369a1",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#64748b"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#.........\"\"\"\"\"\".........\"\"\"\"\"\"......\"\"\"\"..L......\"\"\"\"....L....#",
          "#...===================............................============#",
          "#...=.................=..............F..~~~~.......=......F...=#",
          "#...=..T...~~~~~......=......L..........~O~~.L.....=..~~~~....=#",
          "#...=......~O~~~......=======...........~~~~.......=..~O~~.L..=#",
          "#...=......~~~~~............=......==========..=====..~~~~....=#",
          "#...=............\"\"\"\".......=......=..~~~~=.=......=..........=#",
          "#...=========....\"\"\"\".......=......=..~O~~=.=......=..\"\"\"\"....=#",
          "#...........=....\"\"\"\".......=......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........========......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..L.....=.............=........=......=......L...=#",
          "#..~~~~.....=........==========================================G",
          "#..~O~~.....==========....................=........=..........=#",
          "#..~~~~.....=........=....\"\"\"\"\"\".....F....=........=..F.......=#",
          "#...........=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\"..=........=......L........\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\"..==========....................=........=..........=#",
          "#......L...............F.............L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 2,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 2"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 97,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Hào Quang"
          }
        ],
        "structures": [
          {
            "kind": "shop_aura",
            "x": 24,
            "y": 3,
            "w": 4,
            "h": 3,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 4,
        "code": "ZONE 4",
        "name": "Thành Phố Thôi Việc & Governance",
        "badgeName": "⚖️ Quản Trị",
        "biome": "autumn",
        "particle": "leaf",
        "story": {
          "chapter": "CHƯƠNG 4 (HẢI) • THÔI VIỆC AN TOÀN & CHỐNG TỰ DUYỆT",
          "crisis": "Nếu Trưởng phòng HR tự duyệt đơn thôi việc của chính mình hoặc nhân viên nghỉ việc xong mà tài khoản vẫn mở vào xem lương được, công ty sẽ gặp thảm họa quản trị & rò rỉ dữ liệu!",
          "whyWild": "Xử lý 5/5 thử thách về quy tắc No Self-Approval (DIRECTOR), kiểm tra báo trước 1 tháng và chuỗi vô hiệu hóa liên hoàn khi /finalize.",
          "whyBoss": "Hạ Búa Tự Duyệt Đặc Quyền để khóa chặt tính minh bạch quản trị nội bộ!"
        },
        "signText": "⚖️ Thành Phố Thôi Việc (Hải): Nắm chắc No Self-Approval (DIRECTOR) & chuỗi khóa tài khoản khi thôi việc, hoàn thành 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "h_npc_4_1",
            "name": "Giám Đốc Governance",
            "x": 10,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#ea580c",
              "coatSh": "#9a3412",
              "coatHi": "#fb923c",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Nhớ quy tắc thép No Self-Approval: HR/Admin nộp đơn chỉ DIRECTOR được duyệt, còn DIRECTOR không duyệt đơn của nhân viên thường!",
            "knowledgeTitle": "Phân tầng Thẩm quyền DIRECTOR & No Self-Approval",
            "knowledgeHtml": "• Xem <code>hai_resignations</code>: chặn tự duyệt / tự từ chối (<code>403</code>).<br>• Đơn của <code>HR_MANAGER/ADMIN</code> → chỉ <code>DIRECTOR</code> duyệt.<br>• Đơn của <code>EMPLOYEE/STORE_MANAGER</code> → <code>HR_MANAGER</code> duyệt (<code>DIRECTOR</code> bị chặn <code>403</code> đúng phân cấp!)."
          },
          {
            "id": "h_npc_4_2",
            "name": "Chuyên Viên Bàn Giao",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#475569",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#334155",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Kiểm tra kỹ điều kiện báo trước 1 tháng lịch (relativedelta) và chuỗi 3 bảng cập nhật khi /finalize nhé!",
            "knowledgeTitle": "Báo trước 1 tháng & Vô hiệu hóa 3 bảng liên hoàn",
            "knowledgeHtml": "• <code>POST /resignations/me</code> kiểm tra thời hạn báo trước bằng <code>relativedelta(months=1)</code> + kiểm tra <code>ALLOWED_ATTACHMENT_PREFIXES</code>.<br>• Khi <code>/finalize</code> (hoặc <code>approved_last_working_date &lt;= today</code>): <code>employees→RESIGNED</code>, <code>users.is_active=FALSE</code>, <code>contracts→TERMINATED</code>."
          },
          {
            "id": "h_npc_4_shop",
            "name": "Trà Sữa Chi Nhánh 4",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Bổ sung vật phẩm cho chặng nước rút nhé Hải!"
          }
        ],
        "wild": {
          "name": "Quái Quản Trị",
          "species": [
            {
              "name": "Bot Tự Duyệt Đơn",
              "sprite": "orphan_bot",
              "tag": "Phổ biến"
            },
            {
              "name": "Cáo Lệch Ngày Nghỉ",
              "sprite": "mail_fox",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Hồn Ma User Quên Khóa",
              "sprite": "pass_phantom",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw4_1",
              "type": "quiz",
              "q": "Trong resignations.py, điều gì xảy ra nếu Giám đốc (DIRECTOR) cố gắng duyệt đơn thôi việc của một nhân viên bán hàng (EMPLOYEE)?",
              "opts": [
                "Hệ thống cho phép duyệt ngay vì DIRECTOR có quyền lực cao nhất trên mọi đơn từ của công ty",
                "Hệ thống trả về 403 Forbidden vì DIRECTOR chỉ duyệt đơn của HR_MANAGER hoặc ADMIN theo đúng phân cấp",
                "Hệ thống tự động chuyển đơn sang trạng thái DRAFT để Cửa hàng trưởng duyệt lại từ đầu",
                "Hệ thống duyệt sơ bộ Cấp 1 rồi đẩy ngược xuống cho HR_MANAGER duyệt Cấp 2"
              ],
              "ans": 1,
              "exp": "Phân cấp quản trị cực chuẩn! Không giẫm chân quyền của HR và giữ đúng No Self-Approval.",
              "coach": "Xem trực tiếp <code>hai_resignations</code>: có 2 nhánh <code>403</code> đối xứng: đơn HR/Admin buộc <code>DIRECTOR</code> duyệt, và <code>DIRECTOR</code> chỉ duyệt đơn HR/Admin!"
            },
            {
              "id": "hw4_2",
              "type": "quiz",
              "q": "Khi hoàn tất thôi việc (POST /resignations/{id}/finalize), 3 bảng CSDL nào được cập nhật đồng bộ trong cùng giao dịch?",
              "opts": [
                "Chỉ cập nhật bảng resignation_requests sang FINALIZED, còn tài khoản và hợp đồng để ADMIN tự xử lý tay",
                "Cập nhật employees (RESIGNED), users (is_active = FALSE) và contracts (TERMINATED) kèm ghi audit_logs",
                "Xóa sạch bản ghi trong employees, payrolls và audit_logs để giải phóng dung lượng database",
                "Chỉ khóa users.is_active = FALSE còn giữ hợp đồng ở trạng thái ACTIVE để tiếp tục chạy lương tháng sau"
              ],
              "ans": 1,
              "exp": "Đóng vòng đời nhân sự trọn vẹn, không bao giờ lọt tài khoản nhân viên đã nghỉ!",
              "coach": "Nhớ bộ 3 đồng bộ bắt buộc ở <code>resignations.py</code>: <code>employees → RESIGNED</code> + <code>users → is_active = FALSE</code> + <code>contracts → TERMINATED</code>!"
            },
            {
              "id": "hw4_3",
              "type": "quiz",
              "q": "Trong POST /api/v1/resignations/me, hệ thống dùng cơ chế gì để thẩm định ngày làm việc cuối đề xuất và tệp đính kèm?",
              "opts": [
                "Tính chính xác tối thiểu 1 tháng lịch bằng relativedelta(months=1) và kiểm tra URL tệp thuộc ALLOWED_ATTACHMENT_PREFIXES",
                "Cho phép nhân viên chọn ngày nghỉ bất kỳ trong quá khứ hoặc hiện tại miễn có nhập lý do trên 10 ký tự",
                "Bắt buộc trừ cố định 45 ngày tính từ ngày ký hợp đồng đầu tiên bất kể loại hợp đồng nào",
                "Chấp nhận mọi đường dẫn HTTP bất kỳ trên internet vào trường attachment_url mà không cần kiểm tra tiền tố"
              ],
              "ans": 0,
              "exp": "Chặn cả lỗi nghiệp vụ lẫn lỗ hổng nhúng link độc hại (SSRF/XSS URL)!",
              "coach": "Commit <code>c7646de</code> mới nhất đã siết chặt kiểm tra khoảng ngày và tiền tố URL an toàn <code>ALLOWED_ATTACHMENT_PREFIXES</code> trong <code>resignations.py</code>!"
            },
            {
              "id": "hw4_4",
              "type": "quiz",
              "q": "Khi nhân viên muốn tự hủy đơn thôi việc qua POST /api/v1/resignations/me/{id}/cancel, hai điều kiện bắt buộc nào phải thỏa?",
              "opts": [
                "Đơn có thể ở bất kỳ trạng thái nào kể cả FINALIZED miễn là chưa quá 7 ngày",
                "Người gọi phải chính là người tạo đơn (created_by = user_id) và đơn vẫn đang ở trạng thái PENDING",
                "Phải có chữ ký đồng ý của Giám đốc trước khi nhân viên được phép hủy đơn nháp",
                "Chỉ cần trạng thái đơn chưa chuyển sang REJECTED là bất kỳ ai cùng cửa hàng cũng hủy hộ được"
              ],
              "ans": 1,
              "exp": "Rõ ràng, chống hủy đơn của người khác và chống hủy đơn đã duyệt!",
              "coach": "Luôn kiểm tra quyền sở hữu (<code>created_by = user_id</code>) và trạng thái (<code>PENDING</code>) trên mọi endpoint tự phục vụ!"
            },
            {
              "id": "hw4_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền điều kiện phân quyền bắt buộc DIRECTOR duyệt đơn của HR/Admin!",
              "code": "is_hr_or_admin = any(r in applicant_roles for r in (\"HR_MANAGER\", \"ADMIN\"))\nif is_hr_or_admin and not is_director:\n    raise HTTPException(status_code=403, detail=\"No Self-Approval\")",
              "blanks": [
                "HR_MANAGER",
                "is_director"
              ],
              "exp": "Chính xác! Cốt lõi quản trị nội bộ không ai tự duyệt mình!",
              "coach": "Xem lại <code>hai_resignations</code>: kiểm tra <code>(\"HR_MANAGER\", \"ADMIN\")</code> và yêu cầu <code>is_director</code>!"
            },
            {
              "id": "hw4_6",
              "type": "quiz",
              "q": "Theo commit a0a7986 trong contracts.py và resignations.py, điều gì xảy ra nếu HR bấm chấm dứt hợp đồng hoặc hoàn tất thôi việc khi ngày hiệu lực lớn hơn hôm nay?",
              "opts": [
                "Hệ thống lập tức khóa tài khoản và chấm dứt hợp đồng ngay hôm nay dù chưa tới ngày nghỉ đã duyệt",
                "Backend so sánh với local_now().date() và từ chối bằng HTTP 400 vì chỉ được xác nhận khi đã đến ngày hiệu lực",
                "Hệ thống tự động sửa ngày hiệu lực lùi về ngày hôm qua để cho phép lưu thành công",
                "Hệ thống chỉ khóa tài khoản người dùng còn giữ trạng thái hợp đồng ACTIVE đến cuối tháng"
              ],
              "ans": 1,
              "exp": "Chặn khóa nhầm tài khoản sớm khi nhân viên vẫn đang trong thời gian bàn giao!",
              "coach": "Nhớ chốt kiểm tra ngày hiệu lực trong cả <code>terminate_contract</code> (<code>contracts.py</code>) và <code>finalize_resignation</code> (<code>resignations.py</code>): <code>if last_date &gt; today: raise HTTPException(400, ...)</code>!"
            },
            {
              "id": "hw4_7",
              "type": "quiz",
              "q": "Trong core/employee_status.py (apply_status_rules & plan_status), vì sao CHỈ nghỉ thai sản (THAI_SAN) mới đổi trạng thái sang ON_LEAVE và phải truyền today từ giờ Việt Nam?",
              "opts": [
                "Vì phép ngắn ngày mà đổi ON_LEAVE sẽ chặn phân ca, loại khỏi import lương và mất người duyệt; còn CURRENT_DATE của DB là UTC sẽ lệch ngày so với giờ VN",
                "Vì PostgreSQL không hỗ trợ trạng thái ON_LEAVE cho các đơn nghỉ có độ dài dưới 30 ngày",
                "Vì nhân viên nghỉ phép năm luôn bị khóa vĩnh viễn tài khoản đăng nhập giống nhân viên RESIGNED",
                "Vì hàm apply_status_rules chỉ chạy thủ công mỗi năm 1 lần vào ngày 1 tháng 1"
              ],
              "ans": 0,
              "exp": "Chi tiết nghiệp vụ cực sâu! Thêm nữa job tự động đặt revive_left=False để không bao giờ tự mở lại tài khoản người đã nghỉ.",
              "coach": "Mở <code>core/employee_status.py</code>: đọc ngay comment đầu file &amp; <code>plan_status(row, revive_left=False)</code> — cô hỏi về đồng bộ trạng thái &amp; múi giờ UTC trả lời câu này là hết bài!"
            }
          ]
        },
        "boss": {
          "name": "Búa Tự Duyệt Đặc Quyền",
          "sprite": "hammer",
          "x": 30,
          "y": 13,
          "rewardCoins": 115,
          "rewardXp": 140,
          "taunt": "Ta là HR Manager, ta nộp đơn rồi ta tự bấm Approve cho nhanh! Ai cản nổi ta?",
          "encounters": [
            {
              "type": "quiz",
              "q": "Nếu đơn thôi việc được duyệt có approved_last_working_date <= ngày hiện tại (today), hệ thống xử lý thế nào?",
              "opts": [
                "Vẫn giữ trạng thái APPROVED và chờ HR phải bấm thêm nút /finalize vào ngày hôm sau",
                "Tự động kích hoạt hoàn tất ngay lập tức: chuyển nhân viên sang RESIGNED, khóa user và chấm dứt hợp đồng",
                "Từ chối lưu và bắt buộc chọn ngày làm việc cuối lùi về sau ít nhất 30 ngày",
                "Chỉ khóa tài khoản user còn giữ hợp đồng ACTIVE cho đến cuối tháng"
              ],
              "ans": 1,
              "exp": "Xử lý rất thông minh, tránh độ trễ khóa tài khoản khi ngày nghỉ cuối đã đến!",
              "coach": "Trong <code>resignations.py</code>, nếu ngày làm việc cuối đã duyệt ≤ hôm nay thì kích hoạt ngay luồng đóng hồ sơ + khóa user + đóng hợp đồng!"
            },
            {
              "type": "typing",
              "lang": "Python",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ đoạn kiểm tra No Self-Approval trong resignations.py!",
              "code": "is_hr_or_admin = any(r in applicant_roles for r in (\"HR_MANAGER\", \"ADMIN\"))\nis_director = \"DIRECTOR\" in user_roles\nif is_hr_or_admin and not is_director:\n    raise HTTPException(status_code=403, detail=\"Only DIRECTOR can approve\")\nif is_director and not is_hr_or_admin:\n    raise HTTPException(status_code=403, detail=\"DIRECTOR approves HR/ADMIN only\")",
              "mustHave": [
                "HR_MANAGER",
                "DIRECTOR",
                "403",
                "HTTPException"
              ],
              "hint": "Kiểm tra is_hr_or_admin & is_director với 2 nhánh raise HTTPException(status_code=403, ...)",
              "exp": "Đập tan Búa Tự Duyệt Đặc Quyền! Mở khóa Zone 5 — Cổng /admin & Backup DB!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fdba74",
          "grass2": "#f5ad62",
          "grassHi": "#ffedd5",
          "grassSh": "#c2410c",
          "tallDark": "#7c2d12",
          "tallMid": "#ea580c",
          "tallHi": "#fed7aa",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#b45309",
          "tree": "#9a3412",
          "treeTop": "#ea580c",
          "treeHi": "#fdba74",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fef08a",
          "skyTop": "#fb923c",
          "skyBot": "#fef3c7",
          "ground": "#f59e0b"
        },
        "map": [
          "################################################################",
          "#....F........\"\"\"\"\"\"......F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#.............\"\"\"\"\"\".................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..L..........\"\"\"\"\"\"...............................============#",
          "#....================..............................=......F...=#",
          "#....=..T...........=..............................=..~~~~....=#",
          "#....=..............========....L..................=..~O~~.L..=#",
          "#....=..\"\"\"\"\"\"......=......=.......==========..=====..~~~~....=#",
          "#....=..\"\"\"\"\"\"..L...=......=.......=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"\"\"......=......=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#....================......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........=======.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..F....................=........=......=......L...=#",
          "#..~~~~....=..=================================================G",
          "#..~O~~....=....===.......................=........=..........=#",
          "#..~~~~....=....===....\"\"\"\"\"\"..L.....F....=........=..F.......=#",
          "#..F.......=....===....\"\"\"\"\"\"........\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\".=....===....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\".=..L.===..................\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\".=....===========..F............=........=..........=#",
          "#..........=.........................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 3,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 3"
          },
          {
            "x": 38,
            "y": 6,
            "toZone": 96,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Phương Tiện"
          }
        ],
        "structures": [
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          }
        ]
      },
      {
        "id": 5,
        "code": "ZONE 5",
        "name": "Tháp Tuyết /admin & Vận Hành",
        "badgeName": "⚙️ Cổng Admin",
        "biome": "snow",
        "particle": "snow",
        "story": {
          "chapter": "CHƯƠNG 5 (HẢI) • TÁCH CỔNG /ADMIN, BACKUP DB & CLOUDFLARE IP",
          "crisis": "Tách ADMIN khỏi nghiệp vụ nhân sự là bước ngoặt kiến trúc lớn (commit 72d55ee, da2ba4d, c8a8f2a). Nếu backup DB làm lộ mật khẩu ở stderr hay ghi sai IP proxy Render/Cloudflare, hệ thống sẽ hở sườn!",
          "whyWild": "Xử lý 5/5 thử thách về admin.py, pg_dump thread/Docker fallback, Cloudflare True-Client-IP và tách cổng /admin.",
          "whyBoss": "Hạ Rồng Hạ Tầng Bảo Trì để làm chủ hoàn toàn kiến trúc triển khai thực tế!"
        },
        "signText": "⚙️ Tháp Tuyết /admin (Hải): Nắm chắc tách cổng /admin, GET /admin/backup & Cloudflare IP, hoàn thành 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "h_npc_5_1",
            "name": "Kỹ Sư Bảo Trì /admin",
            "x": 11,
            "y": 5,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#7dd3fc",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Chú ý cách GET /admin/backup chạy pg_dump an toàn không block event loop và không rò stderr nhé!",
            "knowledgeTitle": "Tách /admin & GET /admin/backup An Toàn",
            "knowledgeHtml": "• Xem <code>hai_admin</code>: <code>GET /admin/backup</code> chỉ cho <code>ADMIN</code>, chạy <code>pg_dump</code> qua <code>asyncio.to_thread(..., timeout=300)</code> (fallback Docker <code>postgres:17</code>).<br>• Không trả <code>stderr</code> về client để tránh lộ chuỗi kết nối DB!<br>• Commit <code>da2ba4d</code>: ADMIN dùng các trang cá nhân tự phục vụ dưới tư cách <code>EMPLOYEE</code>."
          },
          {
            "id": "h_npc_5_2",
            "name": "Kỹ Sư Render & Docker",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#065f46",
              "hairHi": "#34d399",
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Khi deploy lên Render qua Cloudflare, nhớ cơ chế lấy True-Client-IP và Dockerfile của Backend nhé!",
            "knowledgeTitle": "Triển khai Docker, Cloudflare True-Client-IP & Mobile ESS",
            "knowledgeHtml": "• Commit <code>25215a7</code>: lấy IP thật của người dùng từ header Cloudflare <code>True-Client-IP</code> khi chạy sau proxy Render để ghi đúng <code>audit_logs</code>.<br>• Commit <code>aaa082b</code>: đóng gói Backend bằng <code>Dockerfile</code> chuẩn triển khai.<br>• Commit <code>11ee4db</code>: giải thích chi tiết trừ giờ theo từng ca trên phiếu lương."
          }
        ],
        "wild": {
          "name": "Quái Hạ Tầng",
          "species": [
            {
              "name": "Băng Tinh Lộ Stderr",
              "sprite": "frost_pivot",
              "tag": "Phổ biến"
            },
            {
              "name": "Sói Block Event Loop",
              "sprite": "burden_wolf",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Chim Cánh Cụt Proxy IP",
              "sprite": "view_penguin",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw5_1",
              "type": "quiz",
              "q": "Trong GET /api/v1/admin/backup (admin.py), vì sao lệnh pg_dump được chạy bằng asyncio.to_thread(subprocess.run, ..., timeout=300)?",
              "opts": [
                "Để tránh chặn (block) event loop bất đồng bộ của FastAPI và đảm bảo tương thích trên cả Windows lẫn Linux",
                "Vì Python 3.11 không cho phép gọi thư viện subprocess bên trong các hàm bình thường của FastAPI",
                "Để nén tự động file backup SQL thành định dạng ZIP trước khi lưu lên ổ cứng cục bộ",
                "Để tự động chia nhỏ database thành 60 file SQL riêng lẻ rồi gửi lần lượt qua WebSocket"
              ],
              "ans": 0,
              "exp": "Rất chắc tay về Python Async! Lại còn có timeout 300s chống treo tiến trình.",
              "coach": "Xem <code>hai_admin</code>: chạy <code>subprocess.run</code> trong <code>asyncio.to_thread</code> tránh block event loop (và tránh lỗi asyncio subprocess trên Windows) + đặt <code>timeout=300</code>!"
            },
            {
              "id": "hw5_2",
              "type": "quiz",
              "q": "Khi pg_dump thất bại (returncode != 0) trong admin.py, vì sao không trả nội dung result.stderr về cho trình duyệt client?",
              "opts": [
                "Vì trình duyệt không thể hiển thị chuỗi ký tự ASCII dài hơn 2000 ký tự trong mã lỗi 500",
                "Vì stderr của pg_dump có thể chứa host, username hoặc thông tin nhạy cảm của DB nên chỉ ghi log server",
                "Vì FastAPI tự động xóa sạch mọi thông điệp lỗi khi mã trạng thái HTTP lớn hơn 499",
                "Vì tệp backup thực chất vẫn thành công dù mã trả về khác 0 nên không cần báo chi tiết"
              ],
              "ans": 1,
              "exp": "Nguyên tắc bảo mật phòng thủ chiều sâu — tuyệt đối không rò credential ra response lỗi!",
              "coach": "Mở <code>hai_admin</code>: chỉ <code>print(\"[BACKUP_ERROR] ...\")</code> ở server log, trả thông báo chung 500 về client!"
            },
            {
              "id": "hw5_3",
              "type": "quiz",
              "q": "Vì sao phải tạo endpoint POST /api/v1/admin/sync-employee-statuses riêng trong admin.py thay vì để ADMIN gọi thẳng /api/v1/contracts/sync-employee-statuses?",
              "opts": [
                "Vì đường dẫn /contracts đã bị xóa khỏi hệ thống sau khi tách module quản trị",
                "Vì router /contracts gắn Depends(staff_scope) hạ quyền ADMIN xuống EMPLOYEE nên ADMIN bị chặn 403 trên router nghiệp vụ",
                "Vì endpoint trên /contracts chỉ chạy được cho duy nhất một nhân viên chứ không chạy toàn chuỗi",
                "Vì FastAPI không cho phép một role gọi nhiều hơn 2 router có tiền tố khác nhau"
              ],
              "ans": 1,
              "exp": "Mạch lạc kiến trúc từ đầu đến cuối! Giải thích cực thuyết phục cơ chế tách cổng /admin.",
              "coach": "Nhớ mối liên kết giữa <code>router.py</code> (gắn <code>staff_scope</code> lên router nghiệp vụ) và <code>admin.py</code> (cổng riêng cho <code>ADMIN</code> quản trị hệ thống)!"
            },
            {
              "id": "hw5_4",
              "type": "quiz",
              "q": "Commit 25215a7 xử lý vấn đề ghi Audit Log nào khi triển khai Backend trên Render đứng sau Cloudflare?",
              "opts": [
                "Ưu tiên đọc IP thật của người dùng từ header Cloudflare True-Client-IP thay vì chỉ ghi IP nội bộ của reverse proxy",
                "Tự động ẩn toàn bộ địa chỉ IP thành 0.0.0.0 để tuân thủ quy định bảo mật dữ liệu châu Âu",
                "Ghi nhật ký kiểm toán sang một tệp văn bản .txt trên máy chủ Render thay vì lưu vào PostgreSQL",
                "Chặn toàn bộ người dùng truy cập từ mạng 4G di động không đi qua Cloudflare"
              ],
              "ans": 0,
              "exp": "Kinh nghiệm triển khai thực tế cực giá trị khi giải trình trước hội đồng!",
              "coach": "Khi chạy sau proxy (Cloudflare/Render), <code>request.client.host</code> chỉ là IP proxy nên phải đọc <code>True-Client-IP</code> có kiểm soát để audit log chính xác!"
            },
            {
              "id": "hw5_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 từ khóa thực thi pg_dump không chặn event loop và ghi log kiểm toán trong admin.py!",
              "code": "result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)\nawait record_audit_log(db=db, user_id=current_user[\"user_id\"], action=\"DATABASE_BACKUP\", entity_name=\"database\")",
              "blanks": [
                "to_thread",
                "DATABASE_BACKUP"
              ],
              "exp": "Chuẩn xác! Bạn đã làm chủ cổng bảo trì /admin!",
              "coach": "Xem lại <code>hai_admin</code>: <code>asyncio.to_thread</code> và action <code>DATABASE_BACKUP</code>."
            }
          ]
        },
        "boss": {
          "name": "Rồng Hạ Tầng Bảo Trì",
          "sprite": "dragon",
          "x": 30,
          "y": 13,
          "rewardCoins": 140,
          "rewardXp": 170,
          "taunt": "GẦM! Nếu máy chủ không cài sẵn pg_dump và ADMIN cần tải backup an toàn thì ngươi xoay xở sao?",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trong admin.py, khi máy chủ không có sẵn binary pg_dump cục bộ, hệ thống xử lý dự phòng bằng cách nào?",
              "opts": [
                "Tự động xuất toàn bộ 60 bảng sang định dạng CSV rồi gộp chung vào một file Excel",
                "Fallback sang chạy container tạm docker run --rm postgres:17 pg_dump với --schema=public --no-owner --no-privileges",
                "Tắt hoàn toàn tính năng sao lưu và yêu cầu ADMIN đăng nhập vào giao diện web của Supabase",
                "Chỉ sao lưu riêng 3 bảng users, employees và payrolls bằng câu lệnh SELECT Python"
              ],
              "ans": 1,
              "exp": "Rất thực tế trên môi trường Windows/Docker! Không cần cài đặt thủ công PostgreSQL client.",
              "coach": "Xem <code>hai_admin</code>: có sẵn fallback <code>docker run --rm postgres:17 pg_dump --schema=public --no-owner --no-privileges</code>!"
            },
            {
              "type": "typing",
              "lang": "Python",
              "q": "⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ đoạn chạy pg_dump trong thread & kiểm tra lỗi an toàn của admin.py!",
              "code": "cmd = pg_dump_command(settings.SYNC_DATABASE_URL)\nresult = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)\nif result.returncode != 0:\n    print(f\"[BACKUP_ERROR] {result.stderr.decode(errors='replace')[-2000:]}\")\n    raise HTTPException(500, \"Sao lưu thất bại.\")",
              "mustHave": [
                "to_thread",
                "timeout",
                "returncode",
                "HTTPException"
              ],
              "hint": "Gọi asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300) rồi kiểm tra returncode != 0",
              "exp": "HẠ GỤC RỒNG HẠ TẦNG! Tiến vào Hội Trường Chung Kết AI HR Copilot!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#bae6fd",
          "grass2": "#a5dcfb",
          "grassHi": "#f0f9ff",
          "grassSh": "#38bdf8",
          "tallDark": "#0c4a6e",
          "tallMid": "#0284c7",
          "tallHi": "#e0f2fe",
          "path": "#ffffff",
          "pathAlt": "#e0f2fe",
          "pathHi": "#ffffff",
          "pathBorder": "#0284c7",
          "tree": "#0c4a6e",
          "treeTop": "#0284c7",
          "treeHi": "#e0f2fe",
          "water": "#2563eb",
          "waterDeep": "#1e3a8a",
          "flower": "#facc15",
          "skyTop": "#0284c7",
          "skyBot": "#e0f2fe",
          "ground": "#7dd3fc"
        },
        "map": [
          "################################################################",
          "#~~~~...L....\"\"\"\"\"\"....L....F..~~~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~~O........\"\"\"\"\"\"............~~~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~~...================...........................============#",
          "#.......=..............=....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T...=......F.......=....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..======.....===......=....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=..........===......=====.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\"....===..........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\".=========...L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\".=.......=.......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.......=========.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..FF...=...............=........=......=......L...=#",
          "#..L..~~~~.=.......============================================G",
          "#.....~O~~.=========......................=........=..........=#",
          "#.....~~~~....===.....\"\"\"\"\"\"..L......F....=........=..F.......=#",
          "#..\"\"\"\"\"\".....===.....\"\"\"\"\"\".........\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F..===.....\"\"\"\"\"\".........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\".....===....................\"\"\"\".=..L.....=..........=#",
          "#......L..=============.....F.............=........=..........=#",
          "#~~~~..........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 4,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 4"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 6,
        "code": "FINAL",
        "name": "Hội Trường AI Copilot & Tuần 15",
        "badgeName": "🤖 Gói 100% AI",
        "biome": "final",
        "particle": "gold",
        "story": {
          "chapter": "CHƯƠNG CUỐI (HẢI) • AI LANGGRAPH SELF-RAG & BẢO VỆ TUẦN 15",
          "crisis": "AI HR Copilot là điểm nhấn công nghệ nổi bật nhất của đồ án — nhưng cô sẽ hỏi rất sâu: làm sao chống ảo giác (Hallucination), chống Prompt Injection, tránh nghẽn DB pool khi gọi LLM và bảo vệ dữ liệu lương khi trace?",
          "whyWild": "Hoàn thành 5/5 thử thách cuối về Self-RAG retry loop, Multi-provider LLM, auth_scope_node, release_connection(db) và sanitize trace.",
          "whyBoss": "Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!"
        },
        "signText": "🤖 Hội Trường AI Copilot (Hải): Nắm chắc LangGraph Self-RAG, Multi-Provider & RBAC Tools, hoàn thành 5/5 bụi cỏ để gặp Final Boss!",
        "npcs": [
          {
            "id": "h_npc_6_1",
            "name": "Kiến Trúc Sư LangGraph",
            "x": 10,
            "y": 4,
            "spriteCfg": {
              "hair": "#78350f",
              "hairHi": "#facc15",
              "coat": "#ca8a04",
              "coatSh": "#854d0e",
              "coatHi": "#fde047",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Nhớ rõ từng node trong ai_chatbot_graph.py: router → retriever → grader → rewrite (max 2) → auth_scope → tools → validator → generator!",
            "knowledgeTitle": "Kiến trúc LangGraph Self-RAG & Multi-Provider",
            "knowledgeHtml": "• Xem <code>hai_ai_graph</code>: hỗ trợ đổi model <code>gemini/*</code>, <code>cohere/*</code>, <code>mistral/*</code> + vector 1024 chiều trên <code>pgvector</code>.<br>• <strong>Self-RAG:</strong> <code>grader_node</code> chấm độ liên quan; nếu trượt thì <code>rewrite_node</code> viết lại câu hỏi và tìm lại tối đa 2 lần.<br>• Luôn gọi <code>await release_connection(db)</code> ngay sau truy vấn để không khóa pool khi chờ LLM!"
          },
          {
            "id": "h_npc_6_2",
            "name": "Vệ Binh Guardrails",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#60a5fa",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#1e293b",
              "accent": "#38bdf8"
            },
            "intro": "Đừng quên 3 chốt an toàn AI: Regex Guardrails, HITL validator_node (PENDING) và sanitize LangSmith trace che số tài khoản/lương!",
            "knowledgeTitle": "Guardrails, HITL Proposal & Bảo Mật Trace",
            "knowledgeHtml": "• <code>router_node</code> chạy regex nhanh chặn jailbreak/code-gen ngoài HR trước khi tốn token LLM.<br>• <code>validator_node</code> lưu đề xuất hành động (HITL) ở trạng thái <code>PENDING</code> chờ người dùng xác nhận.<br>• <code>sanitize_trace_inputs/outputs</code> che <code>bank_account_number</code>, <code>tax_code</code>, <code>salary</code> khi đẩy trace lên LangSmith."
          }
        ],
        "wild": {
          "name": "Quái AI Copilot",
          "species": [
            {
              "name": "Cú Mèo Ảo Giác RAG",
              "sprite": "exam_owl",
              "tag": "Phổ biến"
            },
            {
              "name": "Rắn Prompt Injection",
              "sprite": "sqli_cobra",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Sư Tử Nghẽn Pool AI",
              "sprite": "zero_lion",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "hw6_1",
              "type": "quiz",
              "q": "Vòng lặp Self-RAG trong ai_chatbot_graph.py giải quyết bài toán gì khi tra cứu quy chế trên pgvector?",
              "opts": [
                "Tự động dịch toàn bộ câu trả lời của AI sang song ngữ Anh – Việt trước khi hiển thị",
                "Nếu grader_node đánh giá ngữ cảnh tìm được không liên quan thì rewrite_node viết lại câu truy vấn và tìm lại tối đa 2 lần",
                "Gửi cùng một câu hỏi đồng thời lên cả 3 hãng Gemini, Cohere và Mistral rồi chọn câu trả lời dài nhất",
                "Lưu toàn bộ lịch sử trò chuyện của tất cả nhân viên thành một đoạn văn bản chung để nạp vào prompt"
              ],
              "ans": 1,
              "exp": "Rất ấn tượng! Self-RAG nâng độ chính xác truy hồi tài liệu lên cao hơn hẳn RAG một bước đơn thuần.",
              "coach": "Xem <code>hai_ai_graph</code>: <code>while not state[\"is_context_relevant\"] and state[\"retry_count\"] &lt; 2</code> gọi <code>rewrite_node → retriever_node → grader_node</code>!"
            },
            {
              "id": "hw6_2",
              "type": "quiz",
              "q": "Vì sao sau mỗi bước retriever_node và tools_node trong ai_chatbot_graph.py đều gọi await release_connection(db)?",
              "opts": [
                "Để xóa sạch bộ nhớ cache của bảng ai_policy_cache sau mỗi lượt hỏi đáp",
                "Để trả kết nối về pool (chỉ có 3 kết nối) trước khi bước LLM chạy mất vài giây, tránh làm treo toàn bộ hệ thống",
                "Để buộc PostgreSQL chạy lệnh ROLLBACK hủy bỏ toàn bộ dữ liệu đọc được từ các tool",
                "Vì thư viện LangGraph yêu cầu đóng vĩnh viễn AsyncEngine sau mỗi node đồ thị"
              ],
              "ans": 1,
              "exp": "Gắn kết siêu chặt với kiến trúc pool_size=3 của dự án! Cô nghe câu này chắc chắn gật gù!",
              "coach": "Nhớ sự kết hợp giữa Hải & Thông: DB pool chỉ có <code>pool_size=3</code> nên <code>ai_chatbot_graph.py</code> gọi <code>await release_connection(db)</code> ngay sau bước DB trước khi chờ API LLM!"
            },
            {
              "id": "hw6_3",
              "type": "quiz",
              "q": "Cơ chế Human-in-the-Loop (HITL) ở validator_node trong AI HR Copilot hoạt động thế nào khi người dùng yêu cầu thực hiện thao tác nghiệp vụ?",
              "opts": [
                "AI tự động ghi thẳng vào bảng leave_requests và tự phê duyệt luôn không cần người dùng kiểm tra lại",
                "validator_node tạo bản ghi ai_chat_action_proposals trạng thái PENDING để người dùng xác nhận rõ ràng trước khi thực thi thật",
                "AI từ chối toàn bộ mọi yêu cầu liên quan đến dữ liệu cá nhân và chỉ trả lời câu hỏi quy chế tĩnh",
                "AI tự động gửi email xin mật khẩu quản trị viên để chạy câu lệnh SQL trực tiếp trên Supabase"
              ],
              "ans": 1,
              "exp": "Chuẩn an toàn AI doanh nghiệp! Tránh AI thực thi nhầm thao tác làm thay đổi dữ liệu nhân sự.",
              "coach": "Nhớ vai trò của <code>validator_node</code> & bảng <code>ai_chat_action_proposals</code>: mọi thao tác đề xuất đều ở <code>PENDING</code> chờ người dùng bấm xác nhận!"
            },
            {
              "id": "hw6_4",
              "type": "quiz",
              "q": "Các hàm sanitize_trace_inputs / sanitize_trace_outputs trong ai_chatbot_graph.py bảo vệ thông tin nào khi bật LangSmith tracing?",
              "opts": [
                "Xóa toàn bộ câu hỏi của người dùng và chỉ gửi mã user_id lên LangSmith",
                "Che mờ AsyncSession, dữ liệu lương (payroll/salary), bank_account_number, tax_code và insurance_code khỏi log trace",
                "Mã hóa toàn bộ cơ sở dữ liệu PostgreSQL bằng khóa bí mật của LangSmith trước khi truy vấn",
                "Chặn hoàn toàn không cho nhân viên hỏi bất kỳ câu nào có chứa từ khóa lương hoặc hợp đồng"
              ],
              "ans": 1,
              "exp": "Cực kỳ chuyên nghiệp về bảo mật dữ liệu PII khi dùng observability cloud!",
              "coach": "Ghi nhớ: <code>sanitize_trace_inputs/outputs</code> loại bỏ object <code>AsyncSession</code> và che toàn bộ dữ liệu nhạy cảm (<code>salary</code>, <code>bank_account_number</code>, <code>tax_code</code>, <code>insurance_code</code>)!"
            },
            {
              "id": "hw6_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên node kiểm tra quyền RBAC cho tool và lệnh trả kết nối DB trong ai_chatbot_graph.py!",
              "code": "auth_res = await auth_scope_node(state)\nif state[\"tool_auth_status\"] == \"ALLOWED\":\n    tls_res = await tools_node(state, db)\n    await release_connection(db)",
              "blanks": [
                "auth_scope_node",
                "release_connection"
              ],
              "exp": "Xuất sắc! Đủ bản lĩnh bước vào trận chung kết với Cô Giáo!",
              "coach": "Xem lại <code>hai_ai_graph</code>: <code>auth_scope_node</code> kiểm tra quyền RBAC trước khi chạy <code>tools_node</code>, sau đó gọi <code>release_connection(db)</code>!"
            },
            {
              "id": "hw6_6",
              "type": "quiz",
              "q": "Trong core/ai_chatbot_models.py (commit 6f1e241), hàm get_llm() và get_embeddings() hỗ trợ 3 nhà cung cấp nào và chuẩn kích thước vector bao nhiêu chiều?",
              "opts": [
                "Hỗ trợ gemini/*, cohere/* và mistral/* theo cấu hình .env với chuẩn POLICY_VECTOR_DIMENSIONS = 1024 và tùy chọn json_mode",
                "Chỉ hỗ trợ duy nhất một mô hình cố định OpenAI GPT-4 với kích thước vector 1536 chiều",
                "Chạy mô hình AI cục bộ bằng JavaScript trên trình duyệt React mà không dùng API key",
                "Hỗ trợ 2 provider là SQLite và Redis với kích thước vector 256 chiều"
              ],
              "ans": 0,
              "exp": "Thiết kế provider-agnostic cực kỳ sạch! Đổi provider trong .env mà không cần sửa đồ thị LangGraph hay script evaluate_ragas.py.",
              "coach": "Mở <code>ai_chatbot_models.py</code>: tách chuỗi <code>provider/model</code> cho <code>gemini</code>, <code>cohere</code>, <code>mistral</code>; giữ <code>POLICY_VECTOR_DIMENSIONS = 1024</code> và hỗ trợ <code>json_mode=True</code> cho <code>grader_node</code> &amp; RAGAS!"
            },
            {
              "id": "hw6_7",
              "type": "quiz",
              "q": "Lớp PolicyResponseCache trong core/ai_chatbot_cache.py thiết kế bộ đệm câu hỏi quy chế mấy tầng và tạo khóa cache SHA-256 từ những thành phần nào?",
              "opts": [
                "Một tầng duy nhất lưu vào localStorage trình duyệt và chỉ lấy nguyên chuỗi câu hỏi làm khóa",
                "Hai tầng: Redis (nếu có REDIS_URL) tự fallback sang In-Memory LRU (1000 mục, TTL 3600s); khóa SHA-256 ghép LLM_MODEL:EMBEDDING_MODEL:user_role:query",
                "Lưu toàn bộ câu trả lời vào file văn bản .txt trên máy chủ và không bao giờ hết hạn",
                "Chỉ dùng cho tài khoản ADMIN và bỏ qua việc phân biệt vai trò user_role trong khóa cache"
              ],
              "ans": 1,
              "exp": "Quá chuẩn kỹ thuật Caching! Ghép đủ model + user_role vào SHA-256 chống trả nhầm câu trả lời nhạy cảm giữa các vai trò!",
              "coach": "Mở <code>core/ai_chatbot_cache.py</code>: nhớ 2 tầng (Redis → In-Memory <code>OrderedDict</code> LRU TTL 3600s) và công thức <code>_normalize_key</code> gồm <code>LLM_MODEL:EMBEDDING_MODEL:user_role:q_clean</code>!"
            },
            {
              "id": "hw6_8",
              "type": "quiz",
              "q": "Trên Supabase LIVE, hàm PostgreSQL match_policy_documents_mistral() và bộ 3 Trigger trên contracts/contract_amendments bảo vệ hệ thống ra sao?",
              "opts": [
                "match_policy_documents_mistral lọc user_role ngay trong truy vấn pgvector; 3 triggers (trg_contracts_protect_terms, trg_contracts_close_amendments, trg_contract_amendments_guard) bảo vệ tính bất biến hợp đồng ngay tầng DB",
                "Cả hàm vector lẫn trigger chỉ dùng để tạo dữ liệu mẫu thử nghiệm rồi xóa đi khi chạy thật",
                "Hàm vector search trả về toàn bộ 91 chunks không cần ngưỡng match_threshold hay user_role",
                "Trigger tự động xóa sạch phụ lục hợp đồng cũ mỗi khi hợp đồng gốc được gia hạn"
              ],
              "ans": 0,
              "exp": "Defense-in-depth từ tầng PostgreSQL thực thụ! Kể cả gọi SQL trực tiếp cũng không phá được quy tắc hợp đồng!",
              "coach": "Nhớ các đối tượng Supabase LIVE phần Hải: hàm <code>match_policy_documents_mistral(..., user_role)</code> trên 91 chunks <code>policy_embeddings</code> + bộ 3 triggers bảo vệ <code>contracts</code> &amp; <code>contract_amendments</code>!"
            }
          ]
        },
        "boss": {
          "name": "CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN HẢI)",
          "sprite": "lecturer",
          "x": 30,
          "y": 13,
          "rewardCoins": 300,
          "rewardXp": 350,
          "taunt": "Hải mở laptop lên! Giải thích cơ chế AI chống ảo giác, bảo mật công cụ và gõ câu SQL đếm hợp đồng hiệu lực theo phòng ban cho cô xem!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Cô hỏi: \"Trong AI HR Copilot, nếu một EMPLOYEE gõ prompt yêu cầu AI xem bảng lương của toàn công ty thì hệ thống chặn ở lớp nào?\"",
              "opts": [
                "Chỉ dặn trong System Prompt của LLM là không được tiết lộ dữ liệu của người khác",
                "Chặn bằng code cứng tại auth_scope_node (RBAC) và tool luôn lọc theo current_user trong DB nên LLM không bao giờ nhận được dữ liệu người khác",
                "Chỉ ẩn ô nhập liệu AI trên giao diện đối với tài khoản có vai trò EMPLOYEE",
                "Cho AI truy vấn toàn bộ bảng payrolls rồi dùng biểu thức chính quy xóa tên nhân viên khác trước khi in ra"
              ],
              "ans": 1,
              "exp": "Trả lời chuẩn mực kỹ thuật AI Security! Bảo mật nằm ở tầng code/DB (auth_scope_node), không bao giờ chỉ tin vào prompt!",
              "coach": "Đừng bao giờ dựa vào mỗi lời dặn trong prompt! Phải nhấn mạnh <code>auth_scope_node</code> + ràng buộc <code>current_user</code> ngay trong SQL của <code>ai_chatbot_tools.py</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL thống kê số hợp đồng ACTIVE và tổng quỹ lương cơ bản hiệu lực (fn_contract_effective_terms) theo từng phòng ban!",
              "code": "SELECT d.department_name, COUNT(c.contract_id) AS active_contracts,\n       COALESCE(SUM(t.basic_salary), 0) AS total_effective_salary\nFROM departments d\nLEFT JOIN employees e ON e.department_id = d.department_id\nLEFT JOIN contracts c ON c.employee_id = e.employee_id AND c.status = 'ACTIVE'\nLEFT JOIN LATERAL public.fn_contract_effective_terms(c.contract_id, CURRENT_DATE) t ON TRUE\nGROUP BY d.department_id, d.department_name ORDER BY total_effective_salary DESC;",
              "mustHave": [
                "COUNT",
                "SUM",
                "fn_contract_effective_terms",
                "GROUP BY"
              ],
              "hint": "LEFT JOIN employees, contracts (ACTIVE) và LATERAL fn_contract_effective_terms(c.contract_id, CURRENT_DATE) rồi GROUP BY phòng ban!",
              "exp": "🏆 CHÚC MỪNG LÊ PHAN NGUYÊN HẢI VÔ ĐỊCH GÓI 100%!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fef08a",
          "grass2": "#fde047",
          "grassHi": "#fefce8",
          "grassSh": "#ca8a04",
          "tallDark": "#854d0e",
          "tallMid": "#eab308",
          "tallHi": "#fef9c3",
          "path": "#fffbeb",
          "pathAlt": "#fef3c7",
          "pathHi": "#ffffff",
          "pathBorder": "#b45309",
          "tree": "#78350f",
          "treeTop": "#d97706",
          "treeHi": "#fde047",
          "water": "#f59e0b",
          "waterDeep": "#b45309",
          "flower": "#e11d48",
          "skyTop": "#d97706",
          "skyBot": "#fef3c7",
          "ground": "#facc15"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#..F......\"\"\"\"\"\".........\"\"\"\"\"\"..F...\"\"\"\"..L......\"\"\"\"....L....#",
          "#....=================.............................============#",
          "#....=...............=.....\"\"\"\"......F..~~~~.......=......F...=#",
          "#....=..T....F.......=.....\"\"\"\".........~O~~.L.....=..~~~~....=#",
          "#....=...............=======............~~~~.......=..~O~~.L..=#",
          "#....=..\"\"\"\".........=.............==========..=====..~~~~....=#",
          "#....=..\"\"\"\"..====...=.............=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"..=..=..L=.............=..~O~~=.=......=..\"\"\"\"....=#",
          "#=============...===========.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "==============...===========.......=..L...=.=......=..\"\"\"\"....=#",
          "#............=..FF...=.............=........=......=......L...=#",
          "#..L..F......=.......========================..===============.#",
          "#............=========....................=........=..........=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L....F....=........=..F.......=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\".......\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..F...===.....\"\"\"\"\"\".......\"\"\"\".=........=..L.......=#",
          "#...............===..................\"\"\"\".=..L.....=..........=#",
          "#.....L...===============.....F...........=........=..........=#",
          "#....................................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 5,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 5"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      }
    ]
  },
  {
    "slug": "bao_hrm",
    "memberPreset": "bao",
    "memberName": "Võ Hoàng Bảo",
    "mssv": "3123411030",
    "title": "Tuyến Bảo — Động Cơ Lương, Import Excel, Dự Án, Nghỉ Phép 2 Cấp & Mobile",
    "shortTitle": "Bảo (Lương • Phép • Excel)",
    "description": "6 Vòng thực chiến bám sát 53 commits của Bảo: Khóa pg_advisory_xact_lock & 12 cấu phần lương, Giờ ca cố định & holiday_paid_days, Phụ cấp dự án 0/50/100% & Excel Round-trip, Duyệt lương & ESS A4, Nghỉ phép 2 cấp & Cross-month, Đơn OT & Cloudinary.",
    "heroCfg": {
      "hair": "#064e3b",
      "hairHi": "#34d399",
      "cap": "#059669",
      "coat": "#10b981",
      "coatSh": "#047857",
      "coatHi": "#6ee7b7",
      "pants": "#1e293b",
      "boots": "#78350f",
      "accent": "#fef08a",
      "scarf": "#facc15",
      "backpack": "#0284c7",
      "glasses": true
    },
    "defaultDocByZone": {
      "1": "bao_payroll_lock",
      "2": "bao_fixed_shift",
      "3": "bao_import_tier",
      "4": "bao_payroll_flow",
      "5": "bao_leaves",
      "6": "bao_storage_ot"
    },
    "docZoneMap": {
      "bao_payroll_lock": 1,
      "bao_fixed_shift": 2,
      "bao_import_tier": 3,
      "bao_payroll_flow": 4,
      "bao_leaves": 5,
      "bao_storage_ot": 6,
      "db_erd": 2
    },
    "docs": [
      {
        "id": "bao_payroll_lock",
        "zone": 1,
        "title": "payrolls.py — Lock & Fault-Tolerant Calc",
        "tag": "Zone 1",
        "path": "backend/app/api/v1/endpoints/payrolls.py + sp_generate_monthly_payroll",
        "explain": "<strong>Chốt lương Chống Tranh chấp &amp; Tính lại Từng Nhân Viên (Live):</strong><br>\n        • <code>lock_payroll_period(db, period)</code> dùng <code>pg_advisory_xact_lock(hashtext('payroll:' || period))</code> khóa giao dịch cả khi kỳ chưa có dòng nào.<br>\n        • <code>sp_generate_monthly_payroll(p_period, p_hr_user_id, p_employee_id DEFAULT NULL)</code> hỗ trợ tính lại 1 người mà không đụng phiếu <code>CONFIRMED/PAID</code>; nhân viên chưa có HĐ hợp lệ được bỏ qua an toàn vào <code>skipped_employees</code>.<br>\n        • <code>ensure_payroll_ot_procedure_is_approval_gated</code> soi <code>pg_get_functiondef</code> đảm bảo SP chỉ tính OT đã duyệt trong <code>attendance_overtime_approvals</code>.",
        "code": "async def lock_payroll_period(db, period):\n    await db.execute(text(\"SELECT pg_advisory_xact_lock(hashtext(:key))\"), {\"key\": f\"payroll:{period}\"})\n\nasync def execute_payroll_calculation(db, period: str, hr_id: int, employee_id: int | None = None) -> dict:\n    await lock_payroll_period(db, period)\n    await ensure_period_not_finalized(db, period)\n    await ensure_payroll_ot_procedure_is_approval_gated(db)\n    await ensure_ot_period_policy(db, period)\n    if employee_id is None:\n        await db.execute(text(\"CALL sp_calculate_monthly_commission(:period)\"), {\"period\": period})\n    await db.execute(\n        text(\"CALL sp_generate_monthly_payroll(:period, :hr_id, :emp_id)\"),\n        {\"period\": period, \"hr_id\": hr_id, \"emp_id\": employee_id}\n    )"
      },
      {
        "id": "bao_fixed_shift",
        "zone": 2,
        "title": "Giờ Ca Cố Định & Ngày Lễ Có Lương",
        "tag": "Zone 2",
        "path": "PostgreSQL Functions: fn_attendance_payable_hours + fn_employee_holiday_paid_days",
        "explain": "<strong>Chuẩn hóa Giờ Ca Cố Định &amp; Ngày Lễ Có Lương (Live):</strong><br>\n        • <code>fn_attendance_payable_hours</code> chỉ tính phần <strong>giao thoa</strong> <code>[check_in, check_out] ∩ [shift_start, shift_end]</code> — ở lại ngoài ca không bù được đi trễ; trừ giờ nghỉ giữa ca nếu bao trùm <code>midpoint</code>.<br>\n        • Cột <code>payrolls.holiday_paid_days</code>: công chuẩn <code>auto_standard_days</code> chỉ trừ <strong>Chủ Nhật</strong> (không trừ ngày lễ khỏi mẫu số nữa), còn ngày lễ được cộng qua <code>fn_employee_holiday_paid_days</code>!",
        "code": "v_overlap_hours := LEAST(\n    GREATEST(0, COALESCE(p_actual_hours, 0)),\n    GREATEST(0, EXTRACT(EPOCH FROM (\n        LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)\n    )) / 3600.0)\n);\nv_midpoint := v_window_start + ((v_window_end - v_window_start) * 0.5);\nIF v_break_minutes > 0 AND p_check_in <= v_midpoint AND p_check_out >= v_midpoint THEN\n    v_break_hours := LEAST(v_credited_before_break, v_break_minutes / 60.0);\nEND IF;\nRETURN ROUND(GREATEST(0, LEAST(v_cap_hours, v_credited_before_break - v_break_hours)), 2);"
      },
      {
        "id": "bao_import_tier",
        "zone": 3,
        "title": "Excel Round-Trip & Phụ Cấp Dự Án 0/50/100%",
        "tag": "Zone 3",
        "path": "backend/app/core/payroll_import.py + core/excel_exporter.py",
        "explain": "<strong>Excel Export–Import Round-trip &amp; Phụ cấp Dự án Theo Bậc (Live 01/12):</strong><br>\n        • File Export nhúng sheet ẩn <code>_TZ_META</code> (chứa <code>template_stamp</code> chống ghi đè cũ &amp; baseline từng NV để chỉ ghi đè khi số ngày thực sự bị sửa).<br>\n        • <code>POST /payrolls/import/preview</code> chạy thử toàn bộ <code>execute_payroll_calculation</code> trong transaction để hiện chính xác <code>net_before / net_after</code> rồi <strong>luôn gọi <code>await db.rollback()</code> trong <code>finally:</code></strong>!<br>\n        • <strong>PROJECT_ALLOWANCE (Option 2a):</strong> đủ cả tháng = <code>100%</code>, <code>active_days * 2 &gt;= month_days</code> = <code>50%</code>, dưới nửa tháng = <code>0%</code>!",
        "code": "CASE\n    WHEN base.active_days = base.month_days THEN 100\n    WHEN base.active_days * 2 >= base.month_days THEN 50\n    ELSE 0\nEND AS tier_pct,\nCASE\n    WHEN base.active_days = base.month_days THEN base.monthly_allowance\n    WHEN base.active_days * 2 >= base.month_days THEN ROUND(base.monthly_allowance * 0.5, 0)\n    ELSE 0\nEND AS earned_amount\n-- Từ project_members JOIN projects WHERE prj.status IN ('IN_PROGRESS', 'ACTIVE', 'COMPLETED')"
      },
      {
        "id": "bao_payroll_flow",
        "zone": 4,
        "title": "PayrollPage, Adjustments & Annual Salary",
        "tag": "Zone 4",
        "path": "backend/app/api/v1/endpoints/payrolls.py + frontend-web/src/pages/PayrollPage.tsx",
        "explain": "<strong>Quy trình DRAFT → CONFIRMED → PAID, Điều chỉnh &amp; Tổng hợp Năm:</strong><br>\n        • <code>PUT /payrolls/{id}/adjustments</code> (0–100M VNĐ, lý do ≥ 5 ký tự, khóa <code>FOR UPDATE</code>) được giữ nguyên sau mỗi lần tính lại nhờ <code>reapply_payroll_adjustments</code>.<br>\n        • <code>ensure_fresh_payroll</code> chặn duyệt <code>CONFIRMED</code> nếu có phiếu <code>NEEDS_RECALCULATION</code> hoặc quyết định OT mới hơn <code>calculated_at</code>.<br>\n        • Commit <code>9feaa5d</code>: <code>/employee/{id}/annual</code> bỏ đọc view cũ <code>v_annual_salary_summary</code> (vốn cộng cả <code>DRAFT</code>), tổng hợp trực tiếp <strong>chỉ các tháng CONFIRMED/PAID</strong> cho mọi vai trò (kể cả HR_MANAGER/DIRECTOR) kèm <code>net_salary_in_words</code>; đồng thời nâng cấp <code>PayslipHoverItem.tsx</code> (ghim <code>isPinned</code>, phím <code>Escape</code>, <code>ManualAdjustmentRow</code>) và chuẩn in PDF A4 <code>PayslipPrint.css</code>.",
        "code": "# Quy trình kiểm soát độ tươi dữ liệu trước khi confirm-all:\n# 1. Phải có bản ghi payroll_calculation_runs cho kỳ lương\n# 2. Không có quyết định OT nào cập nhật sau calculated_at\n# 3. Không có phiếu lương nào đang gắn cờ NEEDS_RECALCULATION\n# 4. standard_working_days khớp v_payroll_period_working_days.applied_standard_days\n# Sau sp_generate_monthly_payroll:\n# gross_income = total_earnings + total_allowances + total_bonuses\n# net_salary = gross_income - total_deductions (BH 10.5% + phạt trễ >15p = 50k)"
      },
      {
        "id": "bao_leaves",
        "zone": 5,
        "title": "leaves.py — Nghỉ Phép 2 Cấp & Cross-Month",
        "tag": "Zone 5",
        "path": "backend/app/api/v1/endpoints/leaves.py + core/leave_days.py",
        "explain": "<strong>Nghỉ Phép 2 Cấp, Tạo Đơn Hộ &amp; Phân Tách Vắt Tháng (Live):</strong><br>\n        • Tạo đơn hộ xử lý chung ngay trong <code>POST /leaves</code> qua trường tùy chọn <code>req.employee_id</code> (không tách endpoint riêng).<br>\n        • Trạng thái thật: <code>PENDING → STORE_APPROVED → HR_APPROVED</code>. Đơn của <code>HR_MANAGER/ADMIN</code> chỉ <code>DIRECTOR</code> được duyệt; đơn NV/CHT chỉ <code>HR_MANAGER</code> được duyệt.<br>\n        • Đơn vắt qua 2 tháng được kiểm tra mở kỳ lương trên cả 2 tháng và tách từng ngày qua <code>generate_series(GREATEST(start, p_start), LEAST(end, p_end), '1 day')</code>.",
        "code": "is_hr_or_admin = any(r in applicant_roles for r in (\"HR_MANAGER\", \"ADMIN\"))\nis_director = \"DIRECTOR\" in user_roles\n\nif is_hr_or_admin and not is_director:\n    raise HTTPException(\n        status_code=403,\n        detail=\"Đơn nghỉ phép của HR_MANAGER / ADMIN chỉ được Giám đốc phê duyệt (No Self-Approval).\"\n    )\nif is_director and not is_hr_or_admin:\n    raise HTTPException(\n        status_code=403,\n        detail=\"Giám đốc chỉ duyệt đơn nghỉ phép của Trưởng phòng Nhân sự / Quản trị viên.\"\n    )"
      },
      {
        "id": "bao_storage_ot",
        "zone": 6,
        "title": "storage.py, In A4 & Giao Diện Đơn Từ",
        "tag": "Zone 6",
        "path": "backend/app/core/storage.py + PayslipPrint.css + LeavePrint.css + OvertimeRequestsPage.tsx",
        "explain": "<strong>Cloudinary CDN Fallback, In A4 &amp; Ranh Giới Đơn OT — Lương (Live):</strong><br>\n        • <code>storage.py</code> ký upload REST Cloudinary bằng <code>SHA-1</code> (timeout 45s, không cần SDK nặng); nếu lỗi mạng tự fallback lưu cục bộ <code>backend/uploads/{folder}/</code>. Ảnh nghỉ ốm được <strong>Pillow</strong> nén ≤ 1MB trước khi tải lên.<br>\n        • In A4 Phiếu lương &amp; Đơn nghỉ dùng <code>PayslipPrint.css</code> / <code>LeavePrint.css</code> (<code>@media print</code> + <code>window.print()</code>). Giao diện tách sub-menu <code>OvertimeRequestsPage.tsx</code>, còn động cơ lương <strong>chỉ</strong> đọc sổ cái <code>attendance_overtime_approvals</code> đã đối soát (Kiên).",
        "code": "raw_to_sign = f\"public_id={public_id}&timestamp={timestamp}{api_secret}\"\nsignature = hashlib.sha1(raw_to_sign.encode()).hexdigest()\nupload_url = f\"https://api.cloudinary.com/v1_1/{cloud_name}/{resource_type}/upload\"\n\nasync with httpx.AsyncClient(timeout=45.0) as client:\n    res = await client.post(upload_url, data={\"api_key\": api_key, \"timestamp\": timestamp, \"public_id\": public_id, \"signature\": signature}, files={\"file\": (filename, content, content_type)})\n    if res.status_code == 200 and res.json().get(\"secure_url\"):\n        return res.json()[\"secure_url\"]\n# Nếu lỗi hoặc chưa cấu hình Cloudinary -> tự động lưu cục bộ backend/uploads/{folder}/"
      },
      {
        "id": "db_erd",
        "title": "🗄️ Sơ Đồ ERD & DB 60 Bảng",
        "tag": "DATABASE",
        "path": "Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)",
        "explain": "<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.",
        "isDb": true,
        "mermaid": "erDiagram\n    employees ||--o| users : \"1-1 (UNIQUE employee_id, CASCADE)\"\n    users ||--o{ user_roles : \"1-N (App giới hạn 1 role)\"\n    roles ||--o{ user_roles : \"1-N\"\n    roles ||--o{ role_permissions : \"M-N\"\n    permissions ||--o{ role_permissions : \"M-N\"\n    users ||--o{ audit_logs : \"1-N (ON DELETE SET NULL)\"\n\n    departments ||--o{ employees : \"1-N\"\n    stores ||--o{ employees : \"1-N (SET NULL)\"\n    positions ||--o{ employees : \"1-N\"\n    education_levels ||--o{ employees : \"1-N\"\n    employees ||--o{ contracts : \"1-N (CASCADE)\"\n    employees ||--o{ resignation_requests : \"1-N\"\n\n    employees ||--o{ payrolls : \"1-N (UNIQUE emp+period)\"\n    payrolls ||--o{ payroll_details : \"1-N (12 cấu phần)\"\n    payrolls ||--o| payroll_manual_adjustments : \"1-1\"\n    employees ||--o{ employee_sales : \"1-N (Generated total_revenue)\"\n    employee_sales ||--o| commissions : \"1-1\"\n    employees ||--o{ attendances : \"1-N\"\n    employees ||--o{ leave_requests : \"1-N\"\n    leave_types ||--o{ leave_requests : \"1-N\"",
        "zone": 2
      }
    ],
    "zones": [
      {
        "id": 0,
        "code": "NHÀ RIÊNG",
        "name": "Phòng Của Bảo",
        "isIndoor": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "MỞ MÀN • 14 NGÀY TRƯỚC GIỜ G TUẦN 15",
          "crisis": "Buổi chấm đồ án SGU TechZone HRM sắp đến (mỗi thành viên 1 laptop ngồi hàng ngang, chạy DB Local trực tiếp). 6 Thực Thể Lỗi Hệ Thống đã xuất hiện trên 6 phân hệ trọng yếu.",
          "whyWild": "Chuẩn bị kỹ hành trang trong phòng: soi lại Laptop (Kho Code & DB ERD) và nhận Trà Sữa từ Mẹ.",
          "whyBoss": "Bước ra cửa gặp Giáo Sư FastAPI để chính thức bước vào chương trình huấn luyện vấn đáp 1 kèm 1."
        },
        "theme": {
          "grass": "#eab676",
          "grass2": "#eab676",
          "grassHi": "#f5cca0",
          "grassSh": "#c88c4b",
          "path": "#eab676",
          "pathBorder": "#c88c4b",
          "tree": "#78350f",
          "treeTop": "#92400e",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e293b",
          "skyBot": "#334155",
          "ground": "#eab676"
        },
        "map": [
          "WWIIWWWWWIIWWW",
          "WBS..KK..V..PW",
          "W............W",
          "W............W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W............W",
          "W.P........P.W",
          "W............W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 6
        },
        "warps": [
          {
            "x": 6,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_0_mom",
            "name": "Mẹ Bảo",
            "x": 9,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#92400e",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#334155",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Dậy rồi hả Bảo! Sắp tới tuần 15 bảo vệ đồ án SGU TechZone HRM (Bảo (Lương • Phép • Excel)) rồi đó. Giáo Sư đang đợi con ngay trước cửa nhà kìa! Mẹ pha sẵn ly Trà Sữa mang theo nè!",
            "knowledgeTitle": "Hành Trang Xuất Phát (Phòng Của Thông)",
            "knowledgeHtml": "\n          • <strong>Bàn học &amp; Laptop (góc trên):</strong> Tương tác để mở thẳng <strong>📚 Kho Code Thực Tế &amp; Sơ Đồ DB ERD</strong> bất kỳ lúc nào!<br>\n          • <strong>Bước ra thảm đỏ phía dưới</strong> để ra <strong>Làng Khởi Đầu SGU</strong> gặp <strong>Giáo Sư FastAPI</strong>!<br>\n          • <strong>Thể thức chấm thật tuần 15:</strong> Mỗi thành viên mang <strong>1 laptop ngồi thành 1 hàng</strong>, cài sẵn <strong>DB Local</strong> trước khi vào phòng!",
            "giftHeal": true
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 99,
        "code": "PHÒNG THI",
        "name": "Phòng Thi Thử Vấn Đáp SGU",
        "isIndoor": true,
        "isClassroom": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "PHÒNG THI THỬ • MÔ PHỎNG BẢO VỆ ĐỒ ÁN TUẦN 15",
          "crisis": "Không gian lớp học bảo vệ thực tế: hàng ngang 4 bàn laptop DB Local, bảng xanh và Cô Giáo Chấm Đồ Án trực tiếp vấn đáp theo Gói Deal (50% / 70% / 100%), Gói Challenge và Viết Code Tay được AI Groq chấm trực tiếp!",
          "whyWild": "Xem lại Bảng Quy Trình (góc phải trên) hoặc ngồi vào bàn laptop chuẩn bị tâm lý.",
          "whyBoss": "Tiến lên bục giảng nói chuyện với Cô Giáo Chấm Đồ Án để bắt đầu bài thi thử!"
        },
        "theme": {
          "grass": "#e7e5e4",
          "grass2": "#e7e5e4",
          "grassHi": "#f5f5f4",
          "grassSh": "#d6d3d1",
          "path": "#e7e5e4",
          "pathBorder": "#a8a29e",
          "tree": "#065f46",
          "treeTop": "#059669",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e3a8a",
          "skyBot": "#3b82f6",
          "ground": "#e7e5e4"
        },
        "map": [
          "WWIICCCCCCCCIIWW",
          "WP............SW",
          "W....MM.......PW",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "WP.....EE.....PW",
          "WWWWWWWEEWWWWWWW"
        ],
        "spawn": {
          "x": 7,
          "y": 9
        },
        "warps": [
          {
            "x": 7,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 8,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_exam_teacher",
            "name": "Cô Giáo Chấm Đồ Án",
            "x": 8,
            "y": 2,
            "isExamTeacher": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "longHair": true,
              "coat": "#be123c",
              "coatSh": "#881337",
              "coatHi": "#fb7185",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào em! Đã tải sẵn DB Local xuống máy và sẵn sàng vào bàn kiểm tra vấn đáp thử đồ án SGU TechZone HRM chưa?",
            "knowledgeTitle": "Quy Trình Chấm Đồ Án Thực Tế (vandap.html)",
            "knowledgeHtml": "• <strong>Gói Deal (50% / 70% / 100%):</strong> 12 câu hỏi (mốc tối đa 12 điểm chia theo %).<br>• <strong>Gói Challenge:</strong> Nâng mức điểm sau Deal (được quyền từ chối không mất điểm!).<br>• <strong>Viết Code Tay:</strong> Hoàn thành vấn đáp sẽ code tay phần vừa trả lời và chấm trực tiếp bằng AI Groq!"
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 98,
        "code": "PET SHOP",
        "name": "Cửa Hàng Thú Cưng SGU",
        "badgeName": "",
        "isIndoor": true,
        "isPetShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🐾 CỬA HÀNG THÚ CƯNG SGU (ZONE 2)",
          "crisis": "Không gian ấm cúng trưng bày 5 bé thú cưng pixel 16-bit: Mèo Trắng, Mèo Đen, Chó Trắng, Chó Đen và Chim Vàng Anh (đậu lên vai khi bạn đứng yên!).",
          "whyWild": "Nhấn vào Cô Chủ Pet Shop hoặc các chuồng thú cưng / quầy lễ tân để nhận nuôi (500 Xu/bé)!",
          "whyBoss": "Sau khi nhận nuôi, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Pet bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#fef3c7",
          "grass2": "#fde68a",
          "grassHi": "#fffbeb",
          "grassSh": "#fcd34d",
          "path": "#fef3c7",
          "pathBorder": "#14b8a6",
          "tree": "#0f766e",
          "treeTop": "#14b8a6",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#0f766e",
          "skyBot": "#2dd4bf",
          "ground": "#fef3c7"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.AA......BB.W",
          "W............W",
          "W....CCCC....W",
          "W.T..CCCC.GG.W",
          "W............W",
          "W.......P....W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_petshop_owner",
            "name": "Cô Chủ Pet Shop",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isPetShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#92400e",
              "hairHi": "#f59e0b",
              "longHair": true,
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#064e3b",
              "boots": "#0f172a",
              "accent": "#fef08a"
            },
            "intro": "Chào mừng đến Cửa Hàng Thú Cưng SGU! Tất cả các bé Mèo, Cún và Chim Vàng Anh (đậu vai) đều đồng giá 500 Xu nhé!",
            "knowledgeTitle": "Cửa Hàng Thú Cưng SGU",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 97,
        "code": "AURA SHOP",
        "name": "Tiệm Hào Quang 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isAuraShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "✨ TIỆM HÀO QUANG 16-BIT (ZONE 3)",
          "crisis": "Không gian huyền bí trưng bày 6 loại Hào Quang tỏa sáng bao bọc toàn thân nhân vật (250–500 Xu) kèm bóng mờ chuyển động trùng màu cực ngầu!",
          "whyWild": "Nhấn vào Pháp Sư Hào Quang, quầy pha lê hoặc bất kỳ bệ trưng bày hào quang (1–6) nào để xem trước trực tiếp & mua!",
          "whyBoss": "Sau khi sở hữu, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Hào Quang bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#1e1b4b",
          "grass2": "#312e81",
          "grassHi": "#4c1d95",
          "grassSh": "#0f172a",
          "path": "#312e81",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#090617",
          "skyBot": "#4c1d95",
          "ground": "#1e1b4b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........4.W",
          "W....CCCC....W",
          "W.2..CCCC..5.W",
          "W....CCCC....W",
          "W.3........6.W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_aurashop_master",
            "name": "Pháp Sư Hào Quang",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isAuraShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#e9d5ff",
              "hairHi": "#ffffff",
              "longHair": true,
              "coat": "#6d28d9",
              "coatSh": "#4c1d95",
              "coatHi": "#c084fc",
              "pants": "#1e1b4b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào mừng tới Tiệm Hào Quang 16-Bit! Hãy dạo quanh 6 bệ pha lê trưng bày hoặc chọn mua hào quang bao bọc toàn thân (chỉ 250–500 Xu) nhé!",
            "knowledgeTitle": "Tiệm Hào Quang 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 96,
        "code": "MOUNT SHOP",
        "name": "Tiệm Phương Tiện 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isMountShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🛹 TIỆM PHƯƠNG TIỆN & THÚ CƯỠI 16-BIT (ZONE 4)",
          "crisis": "Gara độ xe pixel trưng bày 4 phương tiện siêu ngầu: Ván Trượt Skateboard, Xe Đạp SGU, Cân Đẩu Vân và Đĩa Bay Mini (+25% đến +40% tốc độ chạy)!",
          "whyWild": "Nhấn vào Kỹ Sư Độ Xe, quầy gara hoặc 4 bệ trưng bày xe (1–4) để xem trước & mua (300–600 Xu)!",
          "whyBoss": "Sau khi mua, mở 🎒 Túi Đồ (phím B) để lên xe / cất xe bất cứ lúc nào — cả phòng đều thấy bạn lướt vèo vèo!"
        },
        "theme": {
          "grass": "#1e293b",
          "grass2": "#334155",
          "grassHi": "#475569",
          "grassSh": "#0f172a",
          "path": "#334155",
          "pathBorder": "#38bdf8",
          "tree": "#0f172a",
          "treeTop": "#0284c7",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#1e293b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........3.W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W.2..CCCC..4.W",
          "W............W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_mountshop_mech",
            "name": "Kỹ Sư Độ Xe SGU",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isMountShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "cap": "#ef4444",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào tay đua! Muốn lướt quanh bản đồ mở rộng 48×28 siêu nhanh không? Thử ngay Ván Trượt, Xe Đạp, Cân Đẩu Vân hoặc Đĩa Bay Mini nhé!",
            "knowledgeTitle": "Tiệm Phương Tiện 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 95,
        "code": "SGU LAND",
        "name": "Công Viên Giải Trí SGU Land",
        "badgeName": "",
        "isIndoor": false,
        "isParkZone": true,
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "🎡 CÔNG VIÊN GIẢI TRÍ SGU LAND (64x40 SIÊU RỘNG • 14 TRÒ CHƠI!)",
          "crisis": "Khu vui chơi 16-bit mở rộng 64x40 với đầy đủ cảm giác mạnh & giải trí cùng bạn bè: Đu Quay Khổng Lồ, Tàu Cướp Biển, Tàu Lượn Vòng Quanh Công Viên, Ngựa Gỗ Hoàng Gia, Tháp Rơi Tự Do, Xe Điện Đụng, Sàn Disco Audition, Đạp Vịt Thiên Nga, Nhà Ma 16-Bit & Góc Arcade 2 Người Chơi Realtime!",
          "whyWild": "Click hoặc bấm Space vào bất kỳ trò chơi nào! Lái Xe Điện Đụng, nhảy Disco LED, ngồi Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt hoặc vào Nhà Ma 16-Bit!",
          "whyBoss": "Khu Hội Chợ phía Nam có 7 gian hàng: 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Ném Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P (Cờ Caro • Oẳn Tù Tì)!"
        },
        "theme": {
          "grass": "#86efac",
          "grass2": "#6ee7b7",
          "grassHi": "#bbf7d0",
          "grassSh": "#22c55e",
          "tallDark": "#166534",
          "tallMid": "#22c55e",
          "tallHi": "#86efac",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#ec4899",
          "tree": "#15803d",
          "treeTop": "#22c55e",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#f472b6",
          "skyTop": "#ec4899",
          "skyBot": "#fef08a",
          "ground": "#86efac"
        },
        "map": [
          "################################################################",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#............F....................F..........F.................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..L.........L..........L.........L..........L........L.....L..#",
          "#..==========================================================..#",
          "#...............==........==........==.......==................#",
          "#.F.............==........==........==.......==.......F........#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~O~~.#",
          "#.F.............============........===========.......F..~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========........L.......#",
          "#..==========================================================..#",
          "#...................==................................===......#",
          "#...F...............==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~O~~~~~~~~~~~.==.............L.................L===......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~O~~.==................................===......#",
          "#....~~~~~~O~~~~~~~.==................................===......#",
          "#...F~~~~~~~~~~~~~~F==................................===......#",
          "#...................==.............L.................L===......#",
          "#...=========================================================..#",
          "#...=========================================================..#",
          "#..............................===.............................#",
          "#......F......F.......F.......L===L.......F.......F......F.....#",
          "#..............................===.............................#",
          "#.............................L===L............................#",
          "###############################===##############################"
        ],
        "spawn": {
          "x": 32,
          "y": 37
        },
        "portal": null,
        "warps": [
          {
            "x": 31,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 32,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 33,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 31,
            "y": 16,
            "toZone": 93,
            "toX": 10,
            "toY": 11,
            "toDir": "up",
            "label": "Vào SGU Bar Club & Audition"
          },
          {
            "x": 49,
            "y": 15,
            "toZone": 94,
            "toX": 2,
            "toY": 14,
            "toDir": "up",
            "label": "Vào Nhà Ma 16-Bit"
          }
        ],
        "structures": [
          {
            "kind": "ferris_wheel",
            "x": 4,
            "y": 3,
            "w": 8,
            "h": 8
          },
          {
            "kind": "pirate_ship",
            "x": 15,
            "y": 5,
            "w": 6,
            "h": 5
          },
          {
            "kind": "coaster_station",
            "x": 26,
            "y": 3,
            "w": 5,
            "h": 3
          },
          {
            "kind": "carousel",
            "x": 36,
            "y": 4,
            "w": 7,
            "h": 6
          },
          {
            "kind": "drop_tower",
            "x": 48,
            "y": 3,
            "w": 4,
            "h": 7
          },
          {
            "kind": "bumper_arena",
            "x": 3,
            "y": 12,
            "w": 12,
            "h": 7,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 21,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "firework",
            "x": 41,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "popcorn_cart",
            "x": 19,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "fountain",
            "x": 23,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "disco_club",
            "x": 29,
            "y": 13,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 16
          },
          {
            "kind": "vending",
            "x": 39,
            "y": 14,
            "w": 1,
            "h": 2
          },
          {
            "kind": "haunted_house",
            "x": 47,
            "y": 12,
            "w": 5,
            "h": 4,
            "doorX": 49,
            "doorY": 15
          },
          {
            "kind": "bench",
            "x": 19,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 24,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 39,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 46,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "swan_dock",
            "x": 10,
            "y": 21,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_mole",
            "x": 23,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_claw",
            "x": 31,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_wheel",
            "x": 39,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_shoot",
            "x": 47,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_hoops",
            "x": 23,
            "y": 29,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_punch",
            "x": 31,
            "y": 29,
            "w": 2,
            "h": 2
          },
          {
            "kind": "booth_arcade",
            "x": 38,
            "y": 29,
            "w": 4,
            "h": 2
          },
          {
            "kind": "firework",
            "x": 48,
            "y": 29,
            "w": 2,
            "h": 1
          }
        ],
        "signText": "🎡 Chào mừng đến SGU LAND 64x40! Phía Bắc: Đu Quay, Tàu Cướp Biển, Tàu Lượn, Ngựa Gỗ, Tháp Rơi Tự Do • Trung Tâm: Xe Điện Đụng, Sàn Disco Audition, Nhà Ma 16-Bit • Tây Nam: Bến Đạp Vịt • Phía Nam: 7 Gian Hàng Hội Chợ & Arcade 2P!",
        "npcs": [
          {
            "id": "npc_park_host",
            "name": "Chú Hề SGU Land",
            "x": 28,
            "y": 35,
            "isShop": false,
            "spriteCfg": {
              "skin": "#fff1f2",
              "skinSh": "#fecdd3",
              "hair": "#ef4444",
              "hairHi": "#fb7185",
              "cap": "#facc15",
              "coat": "#ec4899",
              "coatSh": "#be185d",
              "coatHi": "#f472b6",
              "pants": "#2563eb",
              "boots": "#facc15",
              "accent": "#38bdf8"
            },
            "intro": "Chào mừng tới SGU LAND bản Đại Tiệc 64x40! 🎡 Mới mở thêm 🏴‍☠️ Tàu Cướp Biển, 🗼 Tháp Rơi Tự Do, 🚗 Sân Xe Điện Đụng, 💃 Sàn Disco Audition, 🦢 Đạp Vịt Thiên Nga, 👻 Nhà Ma 16-Bit, 🏀 Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P đấu Caro/Oẳn Tù Tì chung với đồng đội đó!",
            "knowledgeTitle": "Bản Đồ Đại Tiệc SGU Land (64x40)",
            "knowledgeHtml": "• <strong>Dãy Cảm Giác Mạnh (Bắc):</strong> 🎡 Đu Quay Khổng Lồ, 🏴‍☠️ Tàu Cướp Biển, 🎢 Tàu Lượn Vòng Quanh Công Viên, 🎠 Ngựa Gỗ Hoàng Gia, 🗼 Tháp Rơi Tự Do.<br>• <strong>Quảng Trường Trung Tâm:</strong> 🚗 Sân Xe Điện Đụng (đi thẳng vào lái & đụng bạn bè!), 💃 Sàn Nhảy Disco LED + 🎧 DJ Audition, 👻 Nhà Ma 16-Bit (mê cung đèn pin!), 🍿 Bắp Rang & 🎆 Pháo Hoa.<br>• <strong>Hồ Thiên Nga (Tây Nam):</strong> 🦢 Bến Đạp Vịt Thiên Nga lượn vòng hồ.<br>• <strong>Phố Hội Chợ (Nam):</strong> 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Bóng Rổ, 🥊 Đo Lực & 🎮 Arcade 2P (Cờ Caro & Oẳn Tù Tì Realtime!)."
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 94,
        "code": "NHÀ MA",
        "name": "Nhà Ma 16-Bit SGU Land",
        "badgeName": "",
        "isIndoor": true,
        "isHauntedRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "👻 NHÀ MA 16-BIT — MÊ CUNG ĐÈN PIN!",
          "crisis": "Bóng tối bao trùm! Chỉ có vòng ánh sáng đèn pin quanh người bạn và 3 con ma pixel đang lảng vảng hù \"BÙ!\" khắp hành lang!",
          "whyWild": "Tìm lối thoát EXIT màu xanh lá ở góc Đông Bắc (trên cùng bên phải) nhanh nhất có thể để lập Kỷ Lục Thoát Hiểm!",
          "whyBoss": "Hoặc đi xuống cửa EXIT phía Nam (2,15) nếu muốn quay ra SGU Land sớm!"
        },
        "theme": {
          "grass": "#1e1b2e",
          "grass2": "#1e1b2e",
          "grassHi": "#312e81",
          "grassSh": "#0f172a",
          "path": "#26213b",
          "pathBorder": "#581c87",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#f97316",
          "skyTop": "#020617",
          "skyBot": "#1e1b4b",
          "ground": "#1e1b2e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWWWW",
          "WWWWWWWWWWWWWWWWWWWEEW",
          "WWW.....PWWWWW.......W",
          "WWW.WWWWWWWWWW.WWWW..W",
          "WWW............WWWW..W",
          "WWWWWWWWWW.WWW.WWWP..W",
          "WWWWWWWWWW.WWW.WWWW..W",
          "WW.........WWW.WWWWWWW",
          "WW.WWW.WWW.WWW.W....WW",
          "WW.WWW.WWW.WWW.WPWW.WW",
          "WW.WWW.PWW.WWW.WWWW.WW",
          "WW.WWWWWWWWWWW.WWWW.WW",
          "WW..................WW",
          "WW..PWWWWWWWWWWWWWWWWW",
          "WW..WWWWWWWWWWWWWWWWWW",
          "WWEWWWWWWWWWWWWWWWWWWW"
        ],
        "spawn": {
          "x": 2,
          "y": 14
        },
        "portal": null,
        "warps": [
          {
            "x": 19,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 20,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 2,
            "y": 15,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Quay ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "👻 Mê cung Nhà Ma 16-Bit (Random Map mỗi lần vào)! Tìm cửa EXIT góc Đông Bắc để lập kỷ lục!",
        "npcs": [],
        "boss": null,
        "wild": null
      },
      {
        "id": 93,
        "code": "BAR CLUB",
        "name": "SGU Night Club & Audition Bar",
        "badgeName": "",
        "isIndoor": true,
        "isDiscoClubRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🪩 SGU NIGHT CLUB & AUDITION BAR (NHẠC CLUB RIÊNG!)",
          "crisis": "Không gian Bar Club 16-bit sống động với DJ SGU đánh nhạc EDM trực tiếp, sàn nhảy LED cầu vồng tự động nhảy theo điệu nhạc và quầy Cocktail Bar!",
          "whyWild": "Bước lên sàn LED giữa phòng để nhảy múa cùng bạn bè, hoặc nói chuyện với DJ SGU để chơi Audition 16-Bit đua top Bảng Xếp Hạng!",
          "whyBoss": "Ghé quầy Bar phía trái gặp Bartender gọi nước Mocktail chill cùng team!"
        },
        "theme": {
          "grass": "#0f0a1e",
          "grass2": "#0f0a1e",
          "grassHi": "#312e81",
          "grassSh": "#020617",
          "path": "#1e1b4b",
          "pathBorder": "#ec4899",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#ec4899",
          "skyTop": "#090617",
          "skyBot": "#1e1b4b",
          "ground": "#0f0a1e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWW",
          "WWWWWWS......SWWWWWW",
          "W....WS......SW....W",
          "W.B..WSJJJJJJSW..C.W",
          "W.B............C.C.W",
          "W.B...DDDDDDDD.....W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD.....W",
          "W.....DDDDDDDD...C.W",
          "W.C..............C.W",
          "W..................W",
          "W..................W",
          "WWWWWWWWWEWWWWWWWWWW"
        ],
        "spawn": {
          "x": 9,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 9,
            "y": 13,
            "toZone": 95,
            "toX": 31,
            "toY": 17,
            "toDir": "down",
            "label": "Ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "🪩 SGU Night Club & Audition Bar! Nói chuyện với DJ SGU để chơi Audition 16-Bit!",
        "npcs": [
          {
            "id": "npc_club_dj",
            "name": "🎧 DJ SGU Beat",
            "x": 9,
            "y": 2,
            "isShop": false,
            "isClubDj": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#06b6d4",
              "hairHi": "#67e8f9",
              "cap": "#ec4899",
              "coat": "#1e1b4b",
              "coatSh": "#0f172a",
              "coatHi": "#4f46e5",
              "pants": "#0f172a",
              "boots": "#ec4899",
              "accent": "#facc15",
              "glasses": true
            },
            "intro": "YO YO YO!! Chào mừng tới SGU NIGHT CLUB!! 🎧🔥 Lên sàn LED nhảy cực sung hoặc bấm vào bàn DJ để thử tài Audition 16-Bit leo Top Bảng Xếp Hạng nhé!",
            "knowledgeTitle": "SGU Night Club & Audition",
            "knowledgeHtml": "• Bấm vào <strong>🎧 DJ SGU Beat</strong> hoặc <strong>Bàn DJ</strong> để mở máy <strong>Audition 16-Bit</strong> đua Top!<br>• Đứng trên <strong>Sàn Nhảy LED Cầu Vồng</strong> ở giữa để tự động nhảy múa cùng bạn bè!"
          },
          {
            "id": "npc_club_bartender",
            "name": "🍸 Bartender SGU",
            "x": 1,
            "y": 6,
            "isShop": false,
            "isClubBartender": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#17152e",
              "hairHi": "#475569",
              "coat": "#f8fafc",
              "coatSh": "#cbd5e1",
              "coatHi": "#ffffff",
              "pants": "#0f172a",
              "boots": "#17152e",
              "accent": "#f43f5e"
            },
            "intro": "Chào bạn! 🍸 Hôm nay team SGU HRM muốn gọi ly Mocktail Neon hay Nước Chanh Dây miễn phí để chill nhạc Club nào?",
            "knowledgeTitle": "Quầy Bar SGU Club",
            "knowledgeHtml": "• Quầy Bar phục vụ <strong>Mocktail Neon 0 độ cồn</strong> miễn phí cổ vũ tinh thần bảo vệ đồ án Tuần 15!"
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 1,
        "code": "ZONE 1",
        "name": "Làng Động Cơ Lương 12 Cấu Phần",
        "badgeName": "💰 Động Cơ Lương",
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "CHƯƠNG 1 (BẢO) • KHÓA GIAO DỊCH & ĐỘNG CƠ LƯƠNG 12 CẤU PHẦN",
          "crisis": "Khi 2 chuyên viên HR cùng bấm \"Tính Lương\" một kỳ hoặc 1 nhân viên thiếu hợp đồng làm sập cả đợt chạy lương toàn chuỗi, bảng lương công ty sẽ tê liệt!",
          "whyWild": "Hoàn thành 5/5 thử thách bụi cỏ về pg_advisory_xact_lock, tính lại đơn lẻ fault-tolerant, 12 cấu phần lương và kiểm định OT approval gate.",
          "whyBoss": "Tiêu diệt Bóng Ma Trùng Bảng Lương để bảo vệ tính nguyên tử của hệ thống tính lương!"
        },
        "signText": "💰 Làng Động Cơ Lương (Bảo): Nắm chắc pg_advisory_xact_lock, 12 cấu phần & tính lại chống lỗi từng phiếu, vượt qua 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "b_npc_1_1",
            "name": "Kiến Trúc Sư Payroll SP",
            "x": 10,
            "y": 7,
            "spriteCfg": {
              "hair": "#e2e8f0",
              "hairHi": "#fff",
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#1e293b",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào Bảo! Nhớ hàm sp_generate_monthly_payroll nay có 3 tham số hỗ trợ tính lại 1 người (p_employee_id) và không bao giờ đụng phiếu CONFIRMED/PAID nhé!",
            "knowledgeTitle": "Lock Kỳ Lương & Tính Lại Chống Lỗi",
            "knowledgeHtml": "• Xem <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock(hashtext('payroll:' || period))</code> khóa toàn kỳ kể cả khi chưa có dòng nào.<br>• Nhân viên thiếu hợp đồng được bỏ qua an toàn vào <code>skipped_employees</code> thay vì crash cả kỳ.<br>• <code>ensure_payroll_ot_procedure_is_approval_gated</code> kiểm tra mã nguồn SP trước khi chạy!"
          },
          {
            "id": "b_npc_1_2",
            "name": "Chuyên Gia 12 Cấu Phần",
            "x": 14,
            "y": 16,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "accent": "#fff"
            },
            "intro": "Nắm chắc công thức Bottom-Up: BASE_SALARY_DEDUCTION trừ ngay trong total_earnings còn BH 10.5% + phạt 50k nằm trong total_deductions!",
            "knowledgeTitle": "Công Thức Gross / Net & Bảo Hiểm 10.5%",
            "knowledgeHtml": "• <code>total_earnings = GREATEST(0, CONTRACT_SALARY - BASE_SALARY_DEDUCTION + OVERTIME)</code>.<br>• <code>gross_income = total_earnings + total_allowances + total_bonuses</code>.<br>• <code>total_deductions</code> gồm BH bắt buộc <strong>10.5%</strong> (8% BHXH + 1.5% BHYT + 1% BHTN) + phạt đi trễ &gt; 15p (<strong>50.000đ/lần</strong>)."
          },
          {
            "id": "b_npc_1_shop",
            "name": "Chị Chủ Trà Sữa",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Ghé mua Trà Sữa hồi máu trước khi tính lương nhé Bảo!"
          }
        ],
        "wild": {
          "name": "Quái Động Cơ Lương",
          "species": [
            {
              "name": "Slime Chạy Trùng Kỳ",
              "sprite": "bug_slime",
              "tag": "Phổ biến"
            },
            {
              "name": "Dơi Thiếu Hợp Đồng",
              "sprite": "pool_bat",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Cóc Trừ Nhầm Khấu Trừ",
              "sprite": "cors_toad",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw1_1",
              "type": "quiz",
              "q": "Hàm lock_payroll_period(db, period) trong payrolls.py dùng cơ chế nào để ngăn hai tiến trình cùng tính hoặc chốt một kỳ lương?",
              "opts": [
                "Khóa toàn bộ bảng payrolls bằng LOCK TABLE ACCESS EXCLUSIVE khiến nhân viên không xem được phiếu lương cũ",
                "Gọi SELECT pg_advisory_xact_lock(hashtext('payroll:' || period)) để khóa giao dịch đúng theo kỳ lương kể cả khi chưa có dòng nào",
                "Lưu biến boolean đang chạy vào một dictionary trong bộ nhớ RAM của tiến trình FastAPI",
                "Tạo một dòng dữ liệu giả có employee_id = 0 trong bảng payrolls làm cờ khóa rồi xóa đi sau khi chạy xong"
              ],
              "ans": 1,
              "exp": "Tuyệt vời! Advisory transaction lock tự giải phóng khi COMMIT/ROLLBACK và khóa được cả kỳ lương rỗng.",
              "coach": "Mở <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock(hashtext('payroll:' || period))</code> là chìa khóa chống race condition chuẩn PostgreSQL!"
            },
            {
              "id": "bw1_2",
              "type": "quiz",
              "q": "Trong Stored Procedure tính lương sp_generate_monthly_payroll, khi chạy tính lương toàn chuỗi mà có 1 nhân viên chưa có hợp đồng hợp lệ thì hệ thống xử lý ra sao?",
              "opts": [
                "Hủy bỏ (ROLLBACK) toàn bộ đợt tính lương của cả 60 nhân viên và trả về mã lỗi 500 Internal Server Error",
                "Bỏ qua an toàn nhân viên thiếu hợp đồng, vẫn tính bình thường cho các nhân viên còn lại và báo cáo trong skipped_employees",
                "Tự động tạo tạm một hợp đồng nháp mức lương 5.000.000đ để ép tính ra phiếu lương cho đủ danh sách",
                "Lấy mức lương trung bình của phòng ban nhân viên đó để điền tạm vào cột contract_salary"
              ],
              "ans": 1,
              "exp": "Rất thực tế! Một hồ sơ thiếu hợp đồng không làm kẹt lương của cả chuỗi cửa hàng.",
              "coach": "Nhớ cơ chế fault-tolerant: <code>sp_generate_monthly_payroll(p_period, p_hr_user_id, p_employee_id DEFAULT NULL)</code> chịu lỗi từng hồ sơ và trả danh sách <code>skipped_employees</code>!"
            },
            {
              "id": "bw1_3",
              "type": "quiz",
              "q": "Trong sp_generate_monthly_payroll, khoản BASE_SALARY_DEDUCTION được cộng/trừ vào chỉ tiêu nào để tránh tính trùng hai lần?",
              "opts": [
                "Trừ trực tiếp bên trong total_earnings (CONTRACT_SALARY - BASE_SALARY_DEDUCTION + OVERTIME) và loại trừ khỏi total_deductions",
                "Cộng vào tổng thu nhập gross_income rồi trừ đồng thời cả trong total_earnings lẫn total_deductions",
                "Chỉ đưa vào total_deductions cùng với bảo hiểm 10.5% để giữ nguyên total_earnings bằng lương hợp đồng",
                "Không lưu vào payroll_details mà chỉ ghi chú dạng chuỗi văn bản ở cột adjustment_reason"
              ],
              "ans": 0,
              "exp": "Chuẩn kế toán Bottom-Up! Nhờ vậy Gross đã phản ánh đúng lương theo công thực tế trước khi trừ BH & phạt.",
              "coach": "Cực kỳ hay bị hỏi xoáy! <code>BASE_SALARY_DEDUCTION</code> trừ ở <code>total_earnings</code> và có điều kiện <code>item_code != 'BASE_SALARY_DEDUCTION'</code> khi cộng <code>total_deductions</code>!"
            },
            {
              "id": "bw1_4",
              "type": "quiz",
              "q": "Hàm ensure_payroll_ot_procedure_is_approval_gated trong payrolls.py kiểm tra điều gì trước khi cho chạy Stored Procedure tính lương?",
              "opts": [
                "Kiểm tra xem tất cả nhân viên đã bấm nút xác nhận nhận lương của tháng trước hay chưa",
                "Đọc pg_get_functiondef của SP để bảo đảm OT chỉ lấy từ attendance_overtime_approvals (decision=APPROVED) và không đọc thẳng overtime_requests",
                "Kiểm tra kết nối internet tới Cloudinary để bảo đảm xuất được file ảnh phiếu lương",
                "Kiểm tra xem số giờ OT của mỗi chi nhánh có lớn hơn 100 giờ hay không"
              ],
              "ans": 1,
              "exp": "Chốt bảo vệ fail-closed (409) cực kỳ thông minh, chống triển khai nhầm bản SP cũ!",
              "coach": "Nhớ kiến trúc tách biệt: <code>overtime_requests</code> là đề xuất, còn tiền lương chỉ được đọc <code>attendance_overtime_approvals</code> đã đối soát & duyệt!"
            },
            {
              "id": "bw1_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 từ khóa bảo vệ khóa kỳ lương và 3 tham số của SP tính lương!",
              "code": "SELECT pg_advisory_xact_lock(hashtext('payroll:' || :period));\nCALL sp_generate_monthly_payroll(:period, :hr_id, :emp_id);",
              "blanks": [
                "pg_advisory_xact_lock",
                "sp_generate_monthly_payroll"
              ],
              "exp": "Chuẩn xác! Bạn đã làm chủ tầng khóa và khởi chạy tính lương!",
              "coach": "Xem lại <code>bao_payroll_lock</code>: <code>pg_advisory_xact_lock</code> và 3 tham số của <code>sp_generate_monthly_payroll</code>!"
            }
          ]
        },
        "boss": {
          "name": "Bóng Ma Trùng Bảng Lương",
          "sprite": "ghost",
          "x": 30,
          "y": 13,
          "rewardCoins": 90,
          "rewardXp": 110,
          "taunt": "Hù! Ta sẽ bấm Tính Lương 2 máy cùng lúc và ghi đè luôn các phiếu đã PAID!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi chạy tính lại (recalculate) cho kỳ lương đã có một số phiếu CONFIRMED/PAID, sp_generate_monthly_payroll xử lý phạm vi xóa như thế nào?",
              "opts": [
                "Xóa toàn bộ mọi phiếu lương trong kỳ bất kể trạng thái rồi sinh lại từ đầu cho đồng nhất",
                "Chỉ xóa và tính lại các dòng đang ở trạng thái DRAFT hoặc NEEDS_RECALCULATION, giữ nguyên tuyệt đối phiếu CONFIRMED/PAID",
                "Tự động chuyển các phiếu PAID ngược về DRAFT rồi mới tiến hành tính lại toàn bộ",
                "Chỉ cho phép chạy tính lại khi bảng payrolls của kỳ đó chưa có bất kỳ dòng nào"
              ],
              "ans": 1,
              "exp": "An toàn tài chính tuyệt đối — không bao giờ làm xê dịch phiếu lương đã chốt/chi trả!",
              "coach": "Xem <code>bao_payroll_lock</code>: bước dọn dẹp của SP chỉ xóa <code>payment_status IN ('DRAFT', 'NEEDS_RECALCULATION')</code> theo phạm vi <code>p_employee_id</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng thu nhập Gross, tổng bảo hiểm và tổng Net của kỳ :period theo từng trạng thái thanh toán!",
              "code": "SELECT payment_status, COUNT(payroll_id) AS total_slips,\n       COALESCE(SUM(gross_income), 0) AS sum_gross,\n       COALESCE(SUM(total_insurance), 0) AS sum_ins,\n       COALESCE(SUM(net_salary), 0) AS sum_net\nFROM payrolls WHERE salary_period = :period\nGROUP BY payment_status ORDER BY payment_status;",
              "mustHave": [
                "payment_status",
                "SUM",
                "gross_income",
                "GROUP BY"
              ],
              "hint": "SELECT payment_status, COUNT, SUM(gross_income), SUM(total_insurance), SUM(net_salary) FROM payrolls WHERE salary_period = :period GROUP BY payment_status;",
              "exp": "Hạ gục Bóng Ma Trùng Bảng Lương! Mở khóa Zone 2 — Giờ Ca Cố Định & Ngày Lễ!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#74c668",
          "grass2": "#68ba5d",
          "grassHi": "#a7e883",
          "grassSh": "#4a9345",
          "tallDark": "#14532d",
          "tallMid": "#16a34a",
          "tallHi": "#86efac",
          "path": "#f5dfa9",
          "pathAlt": "#e8cb8a",
          "pathHi": "#fef9e7",
          "pathBorder": "#c29958",
          "tree": "#1d6f42",
          "treeTop": "#34a853",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#38bdf8",
          "skyBot": "#e0f2fe",
          "ground": "#68ba5d"
        },
        "map": [
          "################################################################",
          "#....F.........F..........F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#....................................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..................................................============#",
          "#....................................F..~~~~.......=......F...=#",
          "#.......................................~O~~.L.....=..~~~~....=#",
          "#..L...=..T......==........=====...=....~~~~.......=..~O~~.L..=#",
          "#......======================================..=====..~~~~....=#",
          "#..F...=........===........=..\"\"\"\"\"=..~~~~=.=......=..........=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=..\"\"\"\"\"=..~O~~=.=......=..\"\"\"\"....=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..L...=.=......=..\"\"\"\"....=#",
          "#..----=--------===--------=.......=........=......=......L...=#",
          "#..F...=====================.......============================G",
          "#......=........===........=..............=........=..........=#",
          "#..~~~~=..F.....===..\"\"\"\"..=..L..F...F....=........=..F.......=#",
          "#..~O~~=........===..\"\"\"\"..=.........\"\"\"\".=..F.....=..........=#",
          "#..~~~O=..L.....===..\"\"\"\"..=..\"\"\"\"\"..\"\"\"\".=........=..L.......=#",
          "#..~~~~=..\"\"\"\"..===........=..\"\"\"\"\"..\"\"\"\".=..L.....=..........=#",
          "#..F...=..\"\"\"\"..=========..=..\"\"\"\"\".......=........=..........=#",
          "#......=....F..............=....F....L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 7,
          "y": 7
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 7,
            "y": 5,
            "toZone": 0,
            "toX": 6,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Nhà Của Thông"
          },
          {
            "x": 31,
            "y": 5,
            "toZone": 99,
            "toX": 7,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Phòng Thi Thử"
          },
          {
            "x": 37,
            "y": 6,
            "toZone": 95,
            "toX": 32,
            "toY": 37,
            "toDir": "up",
            "label": "Vào Công Viên SGU Land"
          }
        ],
        "structures": [
          {
            "kind": "house_home",
            "x": 5,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 7,
            "doorY": 5
          },
          {
            "kind": "lab_sgu",
            "x": 14,
            "y": 2,
            "w": 6,
            "h": 4
          },
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "exam_hall",
            "x": 29,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 5
          },
          {
            "kind": "park_gate",
            "x": 35,
            "y": 4,
            "w": 4,
            "h": 3,
            "doorX": 37,
            "doorY": 6
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 21,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          }
        ]
      },
      {
        "id": 2,
        "code": "ZONE 2",
        "name": "Hang Động Giờ Ca & Ngày Lễ",
        "badgeName": "⏰ Công & Lễ",
        "biome": "cave",
        "particle": "crystal",
        "story": {
          "chapter": "CHƯƠNG 2 (BẢO) • GIAO THOA CA CỐ ĐỊNH & NGÀY LỄ CÓ LƯƠNG",
          "crisis": "Tháng có ngày lễ 2/9 hay 30/4 từng dễ bị tính trùng công hoặc trừ sai mẫu số ngày công chuẩn! Còn nhân viên đi trễ 1 tiếng rồi nán lại sau ca 1 tiếng có được bù giờ vào lương chính không?",
          "whyWild": "Hoàn thành 5/5 thử thách về fn_attendance_payable_hours, midpoint break, holiday_paid_days và chống đếm trùng ngày lễ.",
          "whyBoss": "Hạ Quái Vật Lệch Công Ngày Lễ để chứng minh công thức tính công tuyệt đối chính xác!"
        },
        "signText": "⏰ Hang Giờ Ca & Ngày Lễ (Bảo): Nắm chắc giao thoa ca cố định, midpoint break & holiday_paid_days, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "b_npc_2_1",
            "name": "Thợ Mỏ Giờ Ca Cố Định",
            "x": 12,
            "y": 5,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "coat": "#7c3aed",
              "coatSh": "#5b21b6",
              "coatHi": "#a78bfa",
              "pants": "#1e293b",
              "accent": "#fde047"
            },
            "intro": "Chú ý quy tắc tính giờ công chính: chỉ tính phần giao thoa với khung ca — không lấy giờ ở lại ngoài ca để bù đi trễ!",
            "knowledgeTitle": "Giao Thoa Ca Cố Định & Midpoint Break",
            "knowledgeHtml": "• Xem <code>bao_fixed_shift</code>: <code>v_overlap_hours = LEAST(actual, (LEAST(check_out, shift_end) - GREATEST(check_in, shift_start))/3600)</code>.<br>• Chỉ trừ giờ nghỉ giữa ca (<code>break_minutes</code>) khi phiên làm việc phủ qua điểm giữa ca (<code>check_in &lt;= midpoint AND check_out &gt;= midpoint</code>).<br>• Grace 15p chỉ miễn phạt 50k, không cộng thêm giờ công chính!"
          },
          {
            "id": "b_npc_2_2",
            "name": "Nhà Giả Kim Ngày Lễ",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#f8fafc",
              "hairHi": "#fff",
              "coat": "#db2777",
              "coatSh": "#9d174d",
              "coatHi": "#f472b6",
              "pants": "#312e81",
              "accent": "#38bdf8",
              "glasses": true
            },
            "intro": "Quy tắc chuẩn hóa ngày lễ cực đẹp: công chuẩn chỉ trừ Chủ Nhật, còn ngày lễ được hưởng lương riêng qua holiday_paid_days!",
            "knowledgeTitle": "Chuẩn Hóa Ngày Lễ Có Lương",
            "knowledgeHtml": "• <code>v_payroll_period_working_days</code> tính <code>auto_standard_days</code> chỉ loại <strong>Chủ Nhật</strong> (không trừ ngày lễ khỏi mẫu số).<br>• <code>fn_employee_holiday_paid_days</code> cộng ngày lễ có lương cho nhân viên đủ điều kiện (không nghỉ thai sản, có hợp đồng hợp lệ).<br>• Chống đếm trùng: CTE chấm công thường loại trừ ngày lễ (<code>AND NOT d.is_holiday</code>)!"
          }
        ],
        "wild": {
          "name": "Quái Giờ Ca & Lễ",
          "species": [
            {
              "name": "Tiểu Quỷ Bù Giờ Chui",
              "sprite": "null_imp",
              "tag": "Phổ biến"
            },
            {
              "name": "Bọ Đếm Trùng Lễ",
              "sprite": "dup_beetle",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Golem Nghỉ Giữa Ca",
              "sprite": "shard_golem",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw2_1",
              "type": "quiz",
              "q": "Theo hàm tính giờ công fn_attendance_payable_hours, nếu nhân viên đi trễ 1 giờ trong ca 08:00–17:00 rồi tự ý ở lại tới 18:00 thì giờ công chính được tính thế nào?",
              "opts": [
                "Vẫn tính đủ 8 giờ công chính vì tổng thời gian ở tại cửa hàng đủ 8 tiếng",
                "Chỉ tính phần giao thoa với khung ca [08:00, 17:00] nên bị thiếu 1 giờ; ở lại ngoài ca không được bù cho đi trễ",
                "Tự động chuyển 1 giờ ở lại sau 17:00 thành 1.5 giờ OT mà không cần đơn duyệt",
                "Hủy bỏ hoàn toàn ngày công hôm đó về 0 giờ vì check-out vượt quá giờ kết thúc ca"
              ],
              "ans": 1,
              "exp": "Rất chuẩn xác! Quy tắc strict fixed-shift intersection triệt tiêu kẽ hở tự ý đổi giờ làm.",
              "coach": "Mở <code>bao_fixed_shift</code>: <code>LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)</code> — phần ngoài ca không bao giờ bù cho phần thiếu trong ca!"
            },
            {
              "id": "bw2_2",
              "type": "quiz",
              "q": "Điều kiện nào trong fn_attendance_payable_hours kích hoạt việc trừ giờ nghỉ giữa ca (v_break_minutes)?",
              "opts": [
                "Trừ cố định 1 giờ nghỉ trưa cho mọi lượt chấm công kể cả khi nhân viên chỉ làm nửa buổi sáng",
                "Chỉ trừ khi v_break_minutes > 0 và khoảng làm việc bao phủ điểm giữa ca (check_in <= midpoint AND check_out >= midpoint)",
                "Không bao giờ trừ giờ nghỉ giữa ca vì công thức ca chuẩn đã trừ sẵn 15 phút grace period",
                "Chỉ trừ giờ nghỉ giữa ca đối với các ca làm việc vào ngày Chủ Nhật hoặc ngày lễ"
              ],
              "ans": 1,
              "exp": "Tinh tế! Nhân viên chỉ làm nửa ca sáng hoặc nửa ca chiều sẽ không bị trừ oan giờ nghỉ trưa!",
              "coach": "Xem <code>bao_fixed_shift</code>: điều kiện <code>p_check_in &lt;= v_midpoint AND p_check_out &gt;= v_midpoint</code> giúp không trừ oan nhân viên làm nửa ca!"
            },
            {
              "id": "bw2_3",
              "type": "quiz",
              "q": "Trong quy trình tính lương, ngày lễ công cộng (public_holidays) được hạch toán thế nào vào công chuẩn tháng và bảng lương?",
              "opts": [
                "Trừ ngày lễ ra khỏi mẫu số công chuẩn tháng nên tháng có nhiều lễ thì đơn giá một ngày công tăng vọt",
                "Mẫu số auto_standard_days chỉ trừ Chủ Nhật; ngày lễ đủ điều kiện được ghi nhận hưởng lương qua cột payrolls.holiday_paid_days",
                "Nhân viên phải tự nộp đơn xin nghỉ phép năm cho các ngày lễ mới được tính lương ngày đó",
                "Chỉ tính hưởng lương ngày lễ cho cấp quản lý còn nhân viên bán hàng phải đi làm mới có lương"
              ],
              "ans": 1,
              "exp": "Chuẩn quy chế kế toán hiện đại! Giữ đơn giá công ổn định và minh bạch số ngày nghỉ lễ hưởng lương.",
              "coach": "Nhớ 2 điểm quan trọng: mẫu số chỉ loại Chủ Nhật (<code>DOW &lt;&gt; 0</code>) và cộng ngày lễ qua <code>fn_employee_holiday_paid_days</code> vào cột <code>holiday_paid_days</code>!"
            },
            {
              "id": "bw2_4",
              "type": "quiz",
              "q": "Nhóm đối tượng nào KHÔNG được cộng ngày lễ hưởng lương trong fn_employee_holiday_paid_days?",
              "opts": [
                "Nhân viên có hợp đồng thử việc hoặc nhân viên bán hàng làm việc xoay ca tại chi nhánh cửa hàng",
                "Nhân viên chưa gia nhập, đã nghỉ việc, không có hợp đồng hợp lệ ngày lễ hoặc đang nghỉ thai sản (THAI_SAN)",
                "Nhân viên đã sử dụng hết toàn bộ 12 ngày phép năm tiêu chuẩn trước thời điểm diễn ra ngày lễ đó",
                "Nhân viên có từ một lần đi muộn quá 15 phút bị phạt tiền trong cùng kỳ lương của tháng đó"
              ],
              "ans": 1,
              "exp": "Chuẩn luật BHXH & lao động! Nghỉ thai sản hưởng chế độ BHXH nên không hưởng trùng lương lễ công ty.",
              "coach": "Nhớ 3 điều kiện của <code>fn_employee_holiday_paid_days</code>: đang trong thời gian làm việc + có hợp đồng hợp lệ ngày lễ + không trong thời gian <code>THAI_SAN</code>!"
            },
            {
              "id": "bw2_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 hàm tính giao thoa đầu/cuối ca trong fn_attendance_payable_hours!",
              "code": "LEAST(p_check_out, v_window_end) - GREATEST(p_check_in, v_window_start)",
              "blanks": [
                "LEAST",
                "GREATEST"
              ],
              "exp": "Chuẩn công thức giao thoa 2 đoạn thời gian!",
              "coach": "Giao thoa của <code>[A, B]</code> và <code>[C, D]</code> luôn là <code>LEAST(B, D) - GREATEST(A, C)</code>!"
            },
            {
              "id": "bw2_6",
              "type": "quiz",
              "q": "Trên Supabase LIVE, hai DB Trigger nào chặn trực tiếp việc thêm/sửa/xóa ngày lễ hoặc ghi đè công chuẩn trên kỳ lương đã chốt (kể cả khi chạy SQL trực tiếp)?",
              "opts": [
                "trg_public_holidays_protect_closed_period và trg_overrides_protect_closed_period (gọi fn_protect_holidays/overrides_on_closed_periods)",
                "Chỉ kiểm tra bằng nút disabled trên PayrollPage.tsx, không có trigger nào ở PostgreSQL",
                "trg_payrolls_updated_at tự động xóa ngày lễ nếu ngày đó trùng với ngày Chủ Nhật",
                "trg_users_updated_at khóa tài khoản HR nếu bấm sửa bảng public_holidays"
              ],
              "ans": 0,
              "exp": "Phòng thủ tầng Database quá chắc! Kết hợp View v_payroll_period_working_days (generate_series 2020–2040) tạo chuẩn kế toán cực kỳ chặt chẽ.",
              "coach": "Khi cô hỏi về bảo vệ dữ liệu kỳ lương đã chốt trên Supabase LIVE, nêu đủ 2 Trigger: <code>trg_public_holidays_protect_closed_period</code> và <code>trg_overrides_protect_closed_period</code>!"
            },
            {
              "id": "bw2_7",
              "type": "quiz",
              "q": "Trên Supabase LIVE, hai hàm PostgreSQL fn_payroll_employee_eligible() và fn_payroll_contract() phối hợp trong sp_generate_monthly_payroll để làm gì?",
              "opts": [
                "Xác định nhân viên có hợp đồng hợp lệ giao với khoảng [p_start, p_end] của kỳ lương và chọn đúng hợp đồng áp dụng để tính lương",
                "Tự động gửi email phiếu lương PDF cho toàn bộ khách hàng mua hàng tại TechZone",
                "Tạo ngẫu nhiên danh sách thưởng nóng cuối năm cho 5 nhân viên may mắn",
                "Xóa các nhân viên đang thử việc ra khỏi bảng employees trước khi tính lương"
              ],
              "ans": 0,
              "exp": "Đúng thiết kế modular trong PostgreSQL! Kết hợp fn_employee_daily_standard_hours và fn_payroll_position_at đảm bảo tính lương chính xác kể cả khi nhân viên mới vào hoặc đổi chức vụ giữa tháng.",
              "coach": "Nhớ bộ hàm DB hỗ trợ <code>sp_generate_monthly_payroll</code> trên Supabase LIVE: <code>fn_payroll_employee_eligible</code>, <code>fn_payroll_contract</code>, <code>fn_payroll_position_at</code>, <code>fn_employee_daily_standard_hours</code>!"
            }
          ]
        },
        "boss": {
          "name": "Quái Vật Lệch Công Ngày Lễ",
          "sprite": "dbmonster",
          "x": 30,
          "y": 13,
          "rewardCoins": 100,
          "rewardXp": 120,
          "taunt": "Grr! Ta sẽ đếm trùng ngày lễ vào cả chấm công thường lẫn holiday_paid_days để phình quỹ lương!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Vì sao khi một kỳ lương đã có phiếu CONFIRMED/PAID, việc thêm ngày lễ mới vào public_holidays sẽ KHÔNG làm đổi công chuẩn của kỳ đã chốt đó?",
              "opts": [
                "Vì hệ thống tự động xóa ngày lễ mới nếu nó rơi vào năm hiện tại",
                "Vì fn_payroll_standard_days ưu tiên locked_standard_days cho kỳ đã chốt và endpoint holidays cũng chặn sửa ngày lễ thuộc kỳ đã chốt",
                "Vì cột standard_working_days luôn cố định bằng 26 cho mọi tháng trong năm",
                "Vì bảng public_holidays không có khóa liên kết gì với quy trình tính lương"
              ],
              "ans": 1,
              "exp": "Chuẩn nguyên tắc bất biến dữ liệu kế toán lịch sử!",
              "coach": "Nhớ thứ tự ưu tiên của <code>fn_payroll_standard_days</code>: <code>COALESCE(locked_standard_days, override_working_days, auto_standard_days)</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng ngày công thực tế, ngày lễ hưởng lương (holiday_paid_days) và lương Net theo từng nhân viên kỳ :period!",
              "code": "SELECT e.employee_code, e.full_name, p.actual_working_days, p.holiday_paid_days, p.net_salary\nFROM payrolls p\nJOIN employees e ON p.employee_id = e.employee_id\nWHERE p.salary_period = :period\nORDER BY p.net_salary DESC;",
              "mustHave": [
                "holiday_paid_days",
                "actual_working_days",
                "JOIN",
                "ORDER BY"
              ],
              "hint": "SELECT e.employee_code, e.full_name, p.actual_working_days, p.holiday_paid_days, p.net_salary FROM payrolls p JOIN employees e...",
              "exp": "Hạ gục Quái Vật Lệch Công Ngày Lễ! Mở khóa Zone 3 — Excel Round-Trip & Dự Án 0/50/100%!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#c4b5fd",
          "grass2": "#b7a4f7",
          "grassHi": "#e9d5ff",
          "grassSh": "#8b5cf6",
          "tallDark": "#4c1d95",
          "tallMid": "#7c3aed",
          "tallHi": "#ddd6fe",
          "path": "#fef08a",
          "pathAlt": "#fde047",
          "pathHi": "#fefce8",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "treeHi": "#d8b4fe",
          "water": "#ec4899",
          "waterDeep": "#9d174d",
          "flower": "#38bdf8",
          "skyTop": "#4c1d95",
          "skyBot": "#c4b5fd",
          "ground": "#a78bfa"
        },
        "map": [
          "################################################################",
          "#~~~....F....\"\"\"\"\"\"....L....F....~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~O.........\"\"\"\"\"\"..............~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~...L..=============..F.......~~................============#",
          "#.........=...........=.....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T.....=....F......=.....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..=======.....===....=.....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=...........===....======.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\".....===.........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\"..=========..L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\"..=.......=......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============........========.......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..FF...=..............=........=......=......L...=#",
          "#..L..~~~~..=.......===========================================G",
          "#.....~O~~..=========.....................=........=..........=#",
          "#.....~~~~.....===.....\"\"\"\"\"\"........F....=........=..F.......=#",
          "#..\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L.....\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F...===.....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\"......===...................\"\"\"\".=..L.....=..........=#",
          "#......L..=============....F..............=........=..........=#",
          "#~~~...........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 1,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 1"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 98,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Pet Shop"
          }
        ],
        "structures": [
          {
            "kind": "shop_pet",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 3,
        "code": "ZONE 3",
        "name": "Pháo Đài Excel & Dự Án Bậc Thang",
        "badgeName": "📊 Excel & Dự Án",
        "biome": "cyber",
        "particle": "cyber",
        "story": {
          "chapter": "CHƯƠNG 3 (BẢO) • EXCEL EXPORT–IMPORT ROUND-TRIP & PHỤ CẤP DỰ ÁN",
          "crisis": "Kế toán thường muốn xuất Excel ra chỉnh phụ cấp/thưởng rồi nhập ngược lại — nếu không có cơ chế Preview Rollback và _TZ_META baseline, file cũ sẽ ghi đè hỏng sạch dữ liệu chấm công thật!",
          "whyWild": "Vượt qua 5/5 thử thách về _TZ_META template_stamp, Preview rollback trong finally:, revert batch và Phụ cấp Dự án 0%/50%/100%.",
          "whyBoss": "Đánh bại Hacker File Excel Cũ để làm chủ quy trình Import/Export an toàn chuẩn doanh nghiệp!"
        },
        "signText": "📊 Pháo Đài Excel & Dự Án (Bảo): Nắm chắc _TZ_META, Preview Rollback & Phụ cấp dự án 0/50/100%, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "b_npc_3_1",
            "name": "Kỹ Sư Round-Trip Excel",
            "x": 9,
            "y": 4,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#475569",
              "cap": "#1d4ed8",
              "coat": "#1e40af",
              "coatSh": "#1e3a8a",
              "coatHi": "#3b82f6",
              "pants": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Điểm ăn tiền nhất là luồng Export → Sửa cột được phép → Import Preview chạy thử SP rồi ROLLBACK trong finally:!",
            "knowledgeTitle": "Excel Round-Trip, _TZ_META & Revert Batch",
            "knowledgeHtml": "• Xem <code>bao_import_tier</code>: file Export nhúng sheet ẩn <code>_TZ_META</code> (chứa <code>template_stamp</code> &amp; baseline ngày công từng NV) bằng thư viện <code>openpyxl</code>.<br>• <code>POST /import/preview</code> mô phỏng tính lương thật ra <code>net_before/net_after</code> rồi <strong>luôn <code>await db.rollback()</code></strong>.<br>• <code>POST /import/revert</code> hoàn tác cả lô <code>payroll_import_batches</code> về công máy chấm công."
          },
          {
            "id": "b_npc_3_2",
            "name": "Quản Lý Dự Án Bậc Thang",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#6d28d9",
              "hairHi": "#c084fc",
              "coat": "#581c87",
              "coatSh": "#3b0764",
              "coatHi": "#9333ea",
              "pants": "#0f172a",
              "accent": "#4ade80",
              "glasses": true
            },
            "intro": "Nhớ công thức phụ cấp dự án 3 mức (0% / 50% / 100%) dựa trên số ngày tham gia dự án trong tháng nhé!",
            "knowledgeTitle": "Phụ Cấp Dự Án Theo Bậc (0% / 50% / 100%)",
            "knowledgeHtml": "• Chỉ tính cho dự án ở trạng thái <code>IN_PROGRESS</code>, <code>ACTIVE</code>, <code>COMPLETED</code> (loại <code>PLANNING/CANCELLED</code>).<br>• So số ngày tham gia <code>active_days</code> với số ngày trong tháng <code>month_days</code>:<br>  - Đủ tháng (<code>=</code>): <strong>100%</strong> • Từ nửa tháng (<code>*2 &gt;=</code>): <strong>50%</strong> • Dưới nửa tháng: <strong>0%</strong>."
          }
        ],
        "wild": {
          "name": "Quái Excel & Dự Án",
          "species": [
            {
              "name": "Ma Trơi Ghi Đè Công",
              "sprite": "token_wisp",
              "tag": "Phổ biến"
            },
            {
              "name": "Nhện File Cũ Hết Hạn",
              "sprite": "brute_spider",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Drone Dự Án Cancelled",
              "sprite": "bypass_drone",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw3_1",
              "type": "quiz",
              "q": "Trong POST /api/v1/payrolls/import/preview, làm sao hệ thống tính được chính xác net_before và net_after bằng Stored Procedure thật mà KHÔNG làm thay đổi dữ liệu trong DB?",
              "opts": [
                "Nhân bản toàn bộ 60 bảng sang một database tạm mới rồi xóa database đó sau khi xem trước",
                "Chạy thử upsert override và execute_payroll_calculation bên trong transaction rồi luôn gọi await db.rollback() trong khối finally:",
                "Chỉ ước lượng gần đúng bằng công thức cộng trừ đơn giản ở JavaScript trên trình duyệt Web",
                "Lưu tạm kết quả vào DB thật trước, nếu người dùng không bấm Xác nhận sau 5 phút mới xóa"
              ],
              "ans": 1,
              "exp": "Kỹ thuật transactional dry-run cực đỉnh! Chính xác 100% như chạy thật và sạch bóng DB!",
              "coach": "Khi cô hỏi về <code>/import/preview</code>, nhấn mạnh ngay: chạy thử <code>execute_payroll_calculation</code> trong transaction để lấy đúng <code>net_before/net_after</code> rồi <strong>bắt buộc <code>await db.rollback()</code> trong <code>finally:</code></strong>!"
            },
            {
              "id": "bw3_2",
              "type": "quiz",
              "q": "Sheet ẩn _TZ_META trong file Excel xuất ra từ GET /payrolls/export/excel lưu baseline ngày công từng nhân viên để giải quyết vấn đề gì?",
              "opts": [
                "Để ẩn mật khẩu đăng nhập của kế toán trưởng tránh người khác mở được file Excel",
                "Để khi import ngược lại chỉ kích hoạt ghi đè công cho những dòng thực sự bị sửa ngày, không vô tình ghi đè công máy của các dòng chỉ thêm thưởng",
                "Để tự động dịch toàn bộ tên nhân viên sang chữ in hoa khi mở bằng Microsoft Excel",
                "Để nén dung lượng file .xlsx xuống dưới 100KB trước khi gửi qua email"
              ],
              "ans": 1,
              "exp": "Rất tinh tế! Tách bạch hoàn toàn Attendance Override với Extra-Only Override!",
              "coach": "Xem <code>bao_import_tier</code>: <code>_TZ_META</code> lưu <code>template_stamp</code> (khóa lạc quan) + baseline từng nhân viên để những dòng không sửa ngày công vẫn giữ nguyên dữ liệu máy chấm công!"
            },
            {
              "id": "bw3_3",
              "type": "quiz",
              "q": "Theo quy tắc phụ cấp dự án bậc thang (PROJECT_ALLOWANCE), một nhân viên tham gia dự án ACTIVE đúng 15 ngày trong tháng có 30 ngày sẽ nhận bao nhiêu % phụ cấp?",
              "opts": [
                "Nhận 100% vì đã vượt mốc 14 ngày làm việc tối thiểu trong tháng",
                "Nhận 50% vì active_days * 2 >= month_days (15 * 2 >= 30) nhưng chưa đủ trọn tháng",
                "Nhận 0% vì chỉ các nhân viên tham gia trọn 100% số ngày lịch trong tháng mới được hưởng",
                "Nhận tỷ lệ lẻ chính xác 15/30 nhân thêm hệ số thưởng KPI cá nhân"
              ],
              "ans": 1,
              "exp": "Chuẩn Option 2a (0% / 50% / 100%) bằng phép nhân nguyên tránh sai số dấu phẩy động!",
              "coach": "Mở <code>bao_import_tier</code>: kiểm tra <code>active_days = month_days → 100%</code>, <code>active_days * 2 &gt;= month_days → 50%</code>, ngược lại <code>0%</code>!"
            },
            {
              "id": "bw3_4",
              "type": "quiz",
              "q": "Khi HR phát hiện lô import Excel bị nhầm số liệu, endpoint POST /api/v1/payrolls/import/revert thực hiện những bước nào?",
              "opts": [
                "Xóa toàn bộ bảng payrolls của kỳ lương đó và buộc HR phải tự nhập lại từng nhân viên bằng tay",
                "Đánh dấu batch là REVERTED, xóa các dòng payroll_import_overrides của kỳ, chạy lại tính lương từ công máy chấm công và ghi audit_logs",
                "Chỉ ẩn tên file Excel khỏi lịch sử import còn giữ nguyên số tiền thưởng đã cộng vào phiếu lương",
                "Khóa luôn chức năng import Excel của kỳ đó vĩnh viễn không cho nhập lại nữa"
              ],
              "ans": 1,
              "exp": "Quy trình hoàn tác 1 nút bấm an toàn, minh bạch và có dấu vết kiểm toán đầy đủ!",
              "coach": "Nhớ 4 bước của <code>/import/revert</code>: đánh dấu <code>REVERTED</code> → xóa <code>payroll_import_overrides</code> → chạy lại <code>execute_payroll_calculation</code> từ dữ liệu máy → ghi <code>REVERT_PAYROLL_IMPORT</code>!"
            },
            {
              "id": "bw3_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 ngưỡng bậc phụ cấp dự án (100% và 50%) trong công thức PROJECT_ALLOWANCE!",
              "code": "CASE\n  WHEN active_days = month_days THEN monthly_allowance\n  WHEN active_days * 2 >= month_days THEN ROUND(monthly_allowance * 0.5, 0)\n  ELSE 0\nEND",
              "blanks": [
                "month_days",
                "0.5"
              ],
              "exp": "Chuẩn bài! Sẵn sàng đập tan Boss Excel!",
              "coach": "Xem lại <code>bao_import_tier</code>: đủ <code>month_days</code> hưởng 100%, nửa tháng trở lên nhân <code>0.5</code>!"
            },
            {
              "id": "bw3_6",
              "type": "quiz",
              "q": "Khi xuất file mẫu bảng lương (commit 944d3c4) để HR sửa rồi Import lại, excel_exporter.py bảo vệ các cột hệ thống như mã NV hay lương cơ bản bằng cách nào?",
              "opts": [
                "Xóa bỏ hoàn toàn các cột hệ thống khỏi file Excel xuất ra để HR tự điền lại tên nhân viên",
                "Truyền editable_keys và protect_readonly=True để bật ws.protection.sheet=True khóa các cột chỉ đọc, mở khóa & tô màu riêng cột được sửa, kèm sheet _TZ_META veryHidden",
                "Xuất file định dạng PDF không cho phép sửa bất kỳ ô dữ liệu nào trên bảng tính",
                "Chỉ ghi một dòng cảnh báo màu đỏ ở cuối bảng mà không khóa ô trên Excel"
              ],
              "ans": 1,
              "exp": "Kỹ thuật khóa sheet bảo vệ toàn vẹn template Excel round-trip cực chuyên nghiệp!",
              "coach": "Nhớ sự kết hợp giữa <code>excel_exporter.py</code> (<code>editable_keys</code>, <code>protect_readonly</code>, <code>_TZ_META</code> trạng thái <code>veryHidden</code>) và <code>payroll_import.py</code>!"
            }
          ]
        },
        "boss": {
          "name": "Hacker File Excel Cũ",
          "sprite": "hacker",
          "x": 30,
          "y": 13,
          "rewardCoins": 110,
          "rewardXp": 130,
          "taunt": "Hehe! Ta sẽ tải lên file Excel xuất từ 3 ngày trước để ghi đè mất toàn bộ ngày công mới sửa!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Cơ chế nào ngăn người dùng nạp nhầm một file Excel cũ đã xuất ra trước khi dữ liệu lương kỳ đó bị thay đổi?",
              "opts": [
                "Kiểm tra kích thước tệp tin phải bằng đúng kích thước tệp mẫu ban đầu tới từng byte",
                "Kiểm tra template_stamp (khóa lạc quan) lưu trong sheet ẩn _TZ_META đối chiếu với trạng thái mới nhất của kỳ lương",
                "Chỉ cho phép import file trong vòng đúng 60 giây tính từ lúc bấm tải xuống",
                "Yêu cầu người dùng phải đổi tên file theo đúng mã nhân viên của mình trước khi tải lên"
              ],
              "ans": 1,
              "exp": "Optimistic Concurrency Control trên file Excel — thiết kế cực kỳ sắc sảo!",
              "coach": "Trong <code>payroll_import.py</code>, <code>template_stamp</code> trong <code>_TZ_META</code> đảm bảo phát hiện ngay file đã lỗi thời trước khi cho xác nhận import!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy lịch sử các lô import Excel đang ACTIVE của kỳ :period kèm tổng Net!",
              "code": "SELECT batch_id, file_name, created_count, updated_count, total_net, status\nFROM payroll_import_batches\nWHERE salary_period = :period AND status = 'ACTIVE'\nORDER BY imported_at DESC;",
              "mustHave": [
                "payroll_import_batches",
                "ACTIVE",
                "total_net",
                "ORDER BY"
              ],
              "hint": "SELECT batch_id, file_name, ..., total_net, status FROM payroll_import_batches WHERE salary_period = :period AND status = ACTIVE ORDER BY imported_at DESC;",
              "exp": "Hạ gục Hacker File Excel Cũ! Mở khóa Zone 4 — Duyệt Lương & ESS!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#94a3b8",
          "grass2": "#8596ad",
          "grassHi": "#cbd5e1",
          "grassSh": "#475569",
          "tallDark": "#0f172a",
          "tallMid": "#0284c7",
          "tallHi": "#7dd3fc",
          "path": "#bae6fd",
          "pathAlt": "#7dd3fc",
          "pathHi": "#f0f9ff",
          "pathBorder": "#0284c7",
          "tree": "#0f172a",
          "treeTop": "#334155",
          "treeHi": "#64748b",
          "water": "#0ea5e9",
          "waterDeep": "#0369a1",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#64748b"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#.........\"\"\"\"\"\".........\"\"\"\"\"\"......\"\"\"\"..L......\"\"\"\"....L....#",
          "#...===================............................============#",
          "#...=.................=..............F..~~~~.......=......F...=#",
          "#...=..T...~~~~~......=......L..........~O~~.L.....=..~~~~....=#",
          "#...=......~O~~~......=======...........~~~~.......=..~O~~.L..=#",
          "#...=......~~~~~............=......==========..=====..~~~~....=#",
          "#...=............\"\"\"\".......=......=..~~~~=.=......=..........=#",
          "#...=========....\"\"\"\".......=......=..~O~~=.=......=..\"\"\"\"....=#",
          "#...........=....\"\"\"\".......=......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........========......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..L.....=.............=........=......=......L...=#",
          "#..~~~~.....=........==========================================G",
          "#..~O~~.....==========....................=........=..........=#",
          "#..~~~~.....=........=....\"\"\"\"\"\".....F....=........=..F.......=#",
          "#...........=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\"..=........=......L........\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\"..==========....................=........=..........=#",
          "#......L...............F.............L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 2,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 2"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 97,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Hào Quang"
          }
        ],
        "structures": [
          {
            "kind": "shop_aura",
            "x": 24,
            "y": 3,
            "w": 4,
            "h": 3,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 4,
        "code": "ZONE 4",
        "name": "Thành Phố Duyệt Lương & ESS A4",
        "badgeName": "💳 Duyệt Lương",
        "biome": "autumn",
        "particle": "leaf",
        "story": {
          "chapter": "CHƯƠNG 4 (BẢO) • QUY TRÌNH DUYỆT LƯƠNG, ĐIỀU CHỈNH & TỔNG HỢP NĂM",
          "crisis": "Một phiếu lương đang có cờ NEEDS_RECALCULATION hoặc điều chỉnh tay không có lý do rõ ràng mà vẫn bấm duyệt PAID sẽ gây khiếu nại lương toàn chuỗi!",
          "whyWild": "Hoàn thành 5/5 thử thách về ensure_fresh_payroll, ManualAdjustmentRow, /unconfirm & /reopen-period, và quy tắc tổng hợp annual_salary mới nhất (9feaa5d).",
          "whyBoss": "Hạ Búa Duyệt Ẩu Bảng Lương để bảo vệ tính minh bạch từ bản nháp tới phiếu in A4!"
        },
        "signText": "💳 Thành Phố Duyệt Lương (Bảo): Nắm chắc ensure_fresh_payroll, ManualAdjustmentRow & annual_salary (9feaa5d), vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "b_npc_4_1",
            "name": "Kế Toán Trưởng C&B",
            "x": 10,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#ea580c",
              "coatSh": "#9a3412",
              "coatHi": "#fb923c",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Nhớ rõ 4 điều kiện của ensure_fresh_payroll trước khi cho confirm-all và quy tắc giữ điều chỉnh tay sau khi tính lại nhé!",
            "knowledgeTitle": "ensure_fresh_payroll & Bảo toàn Điều chỉnh Tay",
            "knowledgeHtml": "• Xem <code>bao_payroll_flow</code>: <code>ensure_fresh_payroll</code> chặn duyệt nếu thiếu calculation run, có OT cập nhật mới hơn, có phiếu <code>NEEDS_RECALCULATION</code> hoặc lệch công chuẩn.<br>• <code>PUT /payrolls/{id}/adjustments</code> bắt buộc lý do ≥ 5 ký tự và được áp lại tự động qua <code>reapply_payroll_adjustments</code>."
          },
          {
            "id": "b_npc_4_2",
            "name": "Chuyên Viên ESS & A4",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#475569",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#334155",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Nhớ cập nhật mới nhất ngày 01/12 (commit 9feaa5d): tổng hợp thu nhập năm chỉ cộng các tháng CONFIRMED/PAID cho tất cả mọi role!",
            "knowledgeTitle": "Annual Summary (9feaa5d), Deep-Links & In A4",
            "knowledgeHtml": "• <code>GET /payrolls/employee/{id}/annual</code> chỉ cộng các kỳ <code>CONFIRMED/PAID</code> (kể cả khi HR_MANAGER/DIRECTOR xem) và trả <code>net_salary_in_words</code>.<br>• SubForm nay hiển thị thêm <code>ManualAdjustmentRow</code> + <strong>deep-links</strong> nhảy thẳng từ Phiếu lương sang Chấm công / Nghỉ phép!"
          },
          {
            "id": "b_npc_4_shop",
            "name": "Trà Sữa Chi Nhánh 4",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Tiếp năng lượng cho vòng 4 nhé Bảo!"
          }
        ],
        "wild": {
          "name": "Quái Duyệt Lương",
          "species": [
            {
              "name": "Bot Duyệt Phiếu Cũ",
              "sprite": "orphan_bot",
              "tag": "Phổ biến"
            },
            {
              "name": "Cáo Xóa Điều Chỉnh",
              "sprite": "mail_fox",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Hồn Ma Lệch Tổng Năm",
              "sprite": "pass_phantom",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw4_1",
              "type": "quiz",
              "q": "Hàm ensure_fresh_payroll sẽ CHẶN thao tác chốt duyệt (confirm-all) trong trường hợp nào sau đây?",
              "opts": [
                "Khi tất cả nhân viên đều đã có phiếu lương ở trạng thái DRAFT khớp với ngày công chuẩn mới nhất",
                "Khi có quyết định duyệt OT mới hơn thời điểm tính lương (calculated_at) hoặc còn phiếu gắn cờ NEEDS_RECALCULATION",
                "Khi có ít nhất một nhân viên có khoản thưởng KPI bằng 0 đồng trong kỳ lương đó",
                "Khi kế toán chưa bấm nút xuất file báo cáo Excel ra máy tính cá nhân"
              ],
              "ans": 1,
              "exp": "Chặn đứng rủi ro chốt nhầm số liệu lương cũ đã lạc hậu so với chấm công/OT!",
              "coach": "Nhớ 4 chốt chặn của <code>ensure_fresh_payroll</code> trong <code>bao_payroll_flow</code>: phải có run, không có OT mới hơn, không còn <code>NEEDS_RECALCULATION</code>, khớp công chuẩn!"
            },
            {
              "id": "bw4_2",
              "type": "quiz",
              "q": "Khi HR nhập điều chỉnh tay (PUT /payrolls/{id}/adjustments) rồi sau đó chạy tính lại lương cho kỳ đó, khoản điều chỉnh tay này xử lý thế nào?",
              "opts": [
                "Bị xóa mất hoàn toàn vì Stored Procedure tính lại toàn bộ bảng từ đầu",
                "Được lưu bền vững ở bảng payroll_manual_adjustments và tự động áp lại qua reapply_payroll_adjustments sau khi SP chạy xong",
                "Tự động cộng gấp đôi số tiền mỗi lần HR bấm nút tính lại bảng lương",
                "Chỉ được áp dụng cho các phiếu đã chuyển sang trạng thái PAID"
              ],
              "ans": 1,
              "exp": "Trải nghiệm thực tế cực tốt cho HR — không bị mất công nhập lại điều chỉnh!",
              "coach": "Nhớ tách bạch <code>payroll_manual_adjustments</code> + hàm <code>reapply_payroll_adjustments</code> chạy ngay sau SP!"
            },
            {
              "id": "bw4_3",
              "type": "quiz",
              "q": "Theo commit 9feaa5d (01/12/2026), API tổng hợp thu nhập năm (/payrolls/employee/{id}/annual) cộng gộp các tháng ở trạng thái nào?",
              "opts": [
                "Cộng tất cả các tháng kể cả bản nháp DRAFT khi người xem là HR_MANAGER hoặc DIRECTOR",
                "Chỉ tổng hợp các tháng đã ở trạng thái CONFIRMED hoặc PAID thống nhất cho mọi vai trò để tránh lệch số liệu nháp",
                "Chỉ cộng duy nhất các tháng đã PAID còn bỏ qua toàn bộ các tháng đang CONFIRMED",
                "Tính bằng cách lấy lương hợp đồng tháng hiện tại nhân cố định với 12 tháng"
              ],
              "ans": 1,
              "exp": "Chính xác tuyệt đối theo commit mới nhất 9feaa5d!",
              "coach": "Commit <code>9feaa5d</code> đã thống nhất <code>annual_salary</code> chỉ tính các kỳ <code>CONFIRMED/PAID</code> cho cả HR/DIRECTOR để số liệu năm luôn chuẩn!"
            },
            {
              "id": "bw4_4",
              "type": "quiz",
              "q": "Sự khác nhau giữa POST /payrolls/{id}/unconfirm và POST /payrolls/reopen-period là gì?",
              "opts": [
                "unconfirm hạ 1 phiếu CONFIRMED chưa trả về DRAFT; reopen-period mở lại cả kỳ (kể cả CONFIRMED/PAID) về NEEDS_RECALCULATION và xóa payment_date",
                "Cả hai đều xóa vĩnh viễn toàn bộ phiếu lương của kỳ đó khỏi bảng payrolls",
                "unconfirm chỉ dành cho nhân viên tự bấm trên cổng ESS còn reopen-period dành cho Cửa hàng trưởng",
                "reopen-period chỉ đổi nhãn hiển thị ở giao diện Web mà không ghi nhật ký audit_logs"
              ],
              "ans": 0,
              "exp": "Phân biệt rạch ròi 2 tình huống sửa sai đơn lẻ và sửa sai toàn kỳ!",
              "coach": "Cả <code>/unconfirm</code> (<code>UNCONFIRM_PAYROLL</code>) và <code>/reopen-period</code> (<code>REOPEN_PAYROLL_PERIOD</code>) đều bắt buộc nhập lý do và ghi đầy đủ vào <code>audit_logs</code>!"
            },
            {
              "id": "bw4_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 trạng thái phiếu lương được phép cộng vào báo cáo thu nhập năm (9feaa5d)!",
              "code": "WHERE employee_id = :eid\n  AND salary_period LIKE :year || '-%'\n  AND payment_status IN ('CONFIRMED', 'PAID')",
              "blanks": [
                "CONFIRMED",
                "PAID"
              ],
              "exp": "Chuẩn xác 100% theo code LIVE!",
              "coach": "Chỉ cộng <code>CONFIRMED</code> và <code>PAID</code> để số liệu thu nhập năm luôn đáng tin cậy!"
            },
            {
              "id": "bw4_6",
              "type": "quiz",
              "q": "Vì sao commit 9feaa5d loại bỏ việc đọc view v_annual_salary_summary trong get_annual_salary() của payrolls.py?",
              "opts": [
                "Vì view v_annual_salary_summary không hỗ trợ tính tổng trên cột có kiểu dữ liệu số thực NUMERIC",
                "Vì view cũ cộng gộp cả các phiếu lương nháp DRAFT làm số liệu năm HR/Director xem bị lệch so với tổng các kỳ CONFIRMED/PAID thực tế",
                "Vì PostgreSQL trên Supabase giới hạn mỗi database chỉ được sử dụng tối đa 2 Views",
                "Vì view đó chỉ lưu dữ liệu lương của các năm trước 2025"
              ],
              "ans": 1,
              "exp": "Rất rõ nguyên nhân gốc! Tổng hợp trực tiếp từ monthly_list (CONFIRMED/PAID) đảm bảo 100% đồng nhất giữa mọi vai trò.",
              "coach": "Xem <code>bao_payroll_flow</code> & <code>payrolls.py</code>: sau <code>9feaa5d</code>, <code>get_annual_salary</code> luôn cộng trực tiếp từ <code>monthly_list</code> đã lọc <code>CONFIRMED/PAID</code>!"
            },
            {
              "id": "bw4_7",
              "type": "quiz",
              "q": "Component PayslipHoverItem.tsx (cập nhật 9feaa5d) nâng cao trải nghiệm đọc bảng giải trình phiếu lương bằng hai tính năng nào?",
              "opts": [
                "Cho phép click để ghim mở bảng chi tiết (isPinned, đóng khi click ngoài hoặc nhấn Escape) và hiển thị chi tiết đi muộn (>15p) / ManualAdjustmentRow trong SubForm",
                "Tự động ẩn toàn bộ các khoản khấu trừ và chỉ hiển thị con số thực lĩnh Net cuối cùng",
                "Cho phép nhân viên tự sửa trực tiếp mức lương cơ bản ngay trong khung tooltip",
                "Chuyển đổi toàn bộ bảng giải trình lương sang định dạng âm thanh đọc tự động"
              ],
              "ans": 0,
              "exp": "UX quá mượt cho cả nhân viên ESS lẫn HR đối chiếu trên PayrollPage!",
              "coach": "Mở <code>PayslipHoverItem.tsx</code>: state <code>isPinned</code> + lắng nghe <code>mousedown</code> bên ngoài và phím <code>Escape</code>, kèm hiển thị <code>ManualAdjustmentRow</code> &amp; <code>LATE_GRACE_MINUTES = 15</code>!"
            }
          ]
        },
        "boss": {
          "name": "Búa Duyệt Ẩu Bảng Lương",
          "sprite": "hammer",
          "x": 30,
          "y": 13,
          "rewardCoins": 115,
          "rewardXp": 140,
          "taunt": "Cứ bấm PAID thẳng từ DRAFT cho nhanh! Ai thèm quan tâm NEEDS_RECALCULATION với lý do điều chỉnh!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trên màn hình GET /api/v1/payrolls, nhân viên thường (EMPLOYEE) và Cửa hàng trưởng (STORE_MANAGER) chỉ được nhìn thấy phiếu lương ở những trạng thái nào?",
              "opts": [
                "Thấy cả phiếu DRAFT để tự góp ý chỉnh sửa trực tiếp với phòng Nhân sự",
                "Chỉ thấy các phiếu đã ở trạng thái CONFIRMED hoặc PAID, tuyệt đối ẩn phiếu DRAFT/NEEDS_RECALCULATION",
                "Chỉ thấy phiếu lương khi đã qua tháng kế tiếp ít nhất 15 ngày",
                "Không xem được phiếu lương trên Web, chỉ xem được trên ứng dụng di động"
              ],
              "ans": 1,
              "exp": "Bảo mật số liệu nháp tuyệt đối — nhân viên chỉ thấy khi HR đã thẩm định xong!",
              "coach": "Trong <code>payrolls.py</code>, mọi truy vấn của <code>EMPLOYEE</code> và <code>STORE_MANAGER</code> đều lọc chặt <code>payment_status IN ('CONFIRMED', 'PAID')</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy tổng thu nhập Net năm :year của nhân viên :eid chỉ tính các kỳ CONFIRMED/PAID!",
              "code": "SELECT employee_id, COUNT(payroll_id) AS paid_months,\n       COALESCE(SUM(gross_income), 0) AS annual_gross,\n       COALESCE(SUM(net_salary), 0) AS annual_net\nFROM payrolls\nWHERE employee_id = :eid AND salary_period LIKE :year || '-%'\n  AND payment_status IN ('CONFIRMED', 'PAID') GROUP BY employee_id;",
              "mustHave": [
                "CONFIRMED",
                "PAID",
                "SUM",
                "GROUP BY"
              ],
              "hint": "SELECT employee_id, COUNT, SUM(gross_income), SUM(net_salary) FROM payrolls WHERE ... AND payment_status IN ('CONFIRMED', 'PAID') GROUP BY employee_id;",
              "exp": "Đập tan Búa Duyệt Ẩu! Mở khóa Zone 5 — Nghỉ Phép 2 Cấp & Cross-Month!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fdba74",
          "grass2": "#f5ad62",
          "grassHi": "#ffedd5",
          "grassSh": "#c2410c",
          "tallDark": "#7c2d12",
          "tallMid": "#ea580c",
          "tallHi": "#fed7aa",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#b45309",
          "tree": "#9a3412",
          "treeTop": "#ea580c",
          "treeHi": "#fdba74",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fef08a",
          "skyTop": "#fb923c",
          "skyBot": "#fef3c7",
          "ground": "#f59e0b"
        },
        "map": [
          "################################################################",
          "#....F........\"\"\"\"\"\"......F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#.............\"\"\"\"\"\".................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..L..........\"\"\"\"\"\"...............................============#",
          "#....================..............................=......F...=#",
          "#....=..T...........=..............................=..~~~~....=#",
          "#....=..............========....L..................=..~O~~.L..=#",
          "#....=..\"\"\"\"\"\"......=......=.......==========..=====..~~~~....=#",
          "#....=..\"\"\"\"\"\"..L...=......=.......=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"\"\"......=......=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#....================......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........=======.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..F....................=........=......=......L...=#",
          "#..~~~~....=..=================================================G",
          "#..~O~~....=....===.......................=........=..........=#",
          "#..~~~~....=....===....\"\"\"\"\"\"..L.....F....=........=..F.......=#",
          "#..F.......=....===....\"\"\"\"\"\"........\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\".=....===....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\".=..L.===..................\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\".=....===========..F............=........=..........=#",
          "#..........=.........................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 3,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 3"
          },
          {
            "x": 38,
            "y": 6,
            "toZone": 96,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Phương Tiện"
          }
        ],
        "structures": [
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          }
        ]
      },
      {
        "id": 5,
        "code": "ZONE 5",
        "name": "Tháp Tuyết Nghỉ Phép 2 Cấp",
        "badgeName": "🗓️ Nghỉ Phép",
        "biome": "snow",
        "particle": "snow",
        "story": {
          "chapter": "CHƯƠNG 5 (BẢO) • NGHỈ PHÉP 2 CẤP, VẮT THÁNG & LIÊN KẾT LƯƠNG",
          "crisis": "Một đơn nghỉ kéo dài từ 29/10 sang 03/11 vắt qua 2 kỳ lương, hay đơn của HR bị tự duyệt sẽ làm sai toàn bộ phép năm và khấu trừ lương của cả 2 tháng!",
          "whyWild": "Hoàn thành 5/5 thử thách về trạng thái STORE_APPROVED → HR_APPROVED, tạo đơn hộ chung POST /leaves, tách ngày vắt tháng (generate_series) và khóa kỳ lương khi hủy đơn.",
          "whyBoss": "Hạ Rồng Phép Vắt Tháng để chứng minh sự ăn khớp tuyệt đối giữa Nghỉ phép và Tiền lương!"
        },
        "signText": "🗓️ Tháp Tuyết Nghỉ Phép (Bảo): Nắm chắc luồng 2 cấp, vắt qua 2 tháng & liên kết tự động bảng công/lương, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "b_npc_5_1",
            "name": "Kiến Trúc Sư leaves.py",
            "x": 11,
            "y": 5,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#7dd3fc",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Tránh bẫy README cũ nhé: code LIVE tạo đơn hộ ngay trong POST /leaves qua req.employee_id và dùng trạng thái STORE_APPROVED → HR_APPROVED!",
            "knowledgeTitle": "Trạng Thái LIVE & No Self-Approval (leaves.py)",
            "knowledgeHtml": "• Xem <code>bao_leaves</code>: luồng thật là <code>PENDING → STORE_APPROVED → HR_APPROVED</code>.<br>• Tạo đơn hộ dùng chung <code>POST /leaves</code> kèm <code>req.employee_id</code> (STORE_MANAGER bị khóa đúng <code>store_id</code>).<br>• <code>count_leave_days</code> trừ Chủ Nhật &amp; ngày lễ (riêng <code>THAI_SAN</code> tính ngày lịch)."
          },
          {
            "id": "b_npc_5_2",
            "name": "Nghệ Nhân Cross-Month",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#065f46",
              "hairHi": "#34d399",
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Chú ý cách đơn nghỉ vắt qua 2 tháng tự tách ngày theo từng kỳ và gắn cờ NEEDS_RECALCULATION cho cả 2 kỳ lương nhé!",
            "knowledgeTitle": "Đơn Vắt Tháng & Đồng Bộ Bảng Công/Lương",
            "knowledgeHtml": "• Khi duyệt <code>HR_APPROVED</code>: tự ghi từng ngày làm việc vào <code>attendances</code> và gắn cờ <code>NEEDS_RECALCULATION</code> cho mọi kỳ lương nằm trong <code>BETWEEN start AND end</code>.<br>• Khi hủy/thu hồi đơn đã duyệt: gọi <code>ensure_leave_payroll_open</code> chặn nếu 1 trong 2 kỳ lương đã <code>CONFIRMED/PAID</code>!"
          }
        ],
        "wild": {
          "name": "Quái Nghỉ Phép",
          "species": [
            {
              "name": "Băng Tinh Vắt 2 Tháng",
              "sprite": "frost_pivot",
              "tag": "Phổ biến"
            },
            {
              "name": "Sói Trùng Ngày Lễ",
              "sprite": "burden_wolf",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Chim Cánh Cụt Hủy Đơn",
              "sprite": "view_penguin",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw5_1",
              "type": "quiz",
              "q": "Trong code LIVE của leaves.py, tính năng quản lý tạo đơn nghỉ hộ cho nhân viên được triển khai qua endpoint nào?",
              "opts": [
                "Tách riêng endpoint POST /api/v1/leaves/for-employee không chia sẻ logic validate với POST /leaves",
                "Dùng chung POST /api/v1/leaves với trường tùy chọn req.employee_id (kiểm tra STORE_MANAGER chỉ tạo cho nhân viên đúng store_id)",
                "Chỉ hỗ trợ nhập đơn nghỉ hộ bằng cách import file Excel từ màn hình bảng lương",
                "Để quản lý đăng nhập tạm bằng mật khẩu của nhân viên rồi nộp đơn như bình thường"
              ],
              "ans": 1,
              "exp": "Đúng code LIVE! Tránh bẫy README cũ ghi /for-employee.",
              "coach": "Ghi nhớ thật kỹ sự thật code LIVE trong <code>bao_leaves</code>: tạo đơn hộ đi chung <code>POST /leaves</code> qua <code>req.employee_id</code> để tái sử dụng toàn bộ validate trùng ngày & quỹ phép!"
            },
            {
              "id": "bw5_2",
              "type": "quiz",
              "q": "Khi nhân viên nộp đơn nghỉ phép từ 29/10 đến 03/11 (vắt qua 2 tháng), hệ thống tính số ngày trừ lương cho riêng tháng 10 như thế nào?",
              "opts": [
                "Tính dồn toàn bộ số ngày nghỉ của cả đơn vào kỳ lương tháng 10 nơi đơn bắt đầu",
                "Dùng generate_series(GREATEST(start_date, p_start), LEAST(end_date, p_end), '1 day') cắt đúng các ngày làm việc rơi trong tháng 10",
                "Từ chối nhận đơn và yêu cầu nhân viên bắt buộc phải tách thủ công thành 2 đơn riêng cho 2 tháng",
                "Tính dồn toàn bộ sang tháng 11 khi ngày kết thúc đơn nằm ở tháng 11"
              ],
              "ans": 1,
              "exp": "Giải pháp SQL cực kỳ chuẩn xác — khớp hoàn hảo với hiển thị cross-month breakdown ở Frontend (commit 4174c97)!",
              "coach": "Mở <code>bao_leaves</code>: cả <code>sp_generate_monthly_payroll</code> lẫn Frontend <code>4174c97</code> đều tách rạch ròi từng ngày rơi vào từng tháng bằng <code>GREATEST / LEAST</code>!"
            },
            {
              "id": "bw5_3",
              "type": "quiz",
              "q": "Khi HR hủy hoặc thu hồi một đơn nghỉ phép đã duyệt (HR_APPROVED), hàm ensure_leave_payroll_open kiểm tra điều kiện an toàn nào?",
              "opts": [
                "Kiểm tra xem tất cả các kỳ lương mà đơn vắt qua đã bị chốt CONFIRMED/PAID chưa — nếu đã chốt thì chặn hủy để bảo vệ sổ sách",
                "Cho phép hủy tự do mọi lúc và tự động gửi email yêu cầu nhân viên chuyển khoản hoàn trả lại tiền lương",
                "Chỉ kiểm tra tháng bắt đầu của đơn mà bỏ qua tháng kết thúc nếu đơn vắt qua hai tháng",
                "Xóa luôn toàn bộ các dòng trong bảng attendances của cả tháng đó để nhân viên chấm công lại"
              ],
              "ans": 0,
              "exp": "Bảo toàn tính toàn vẹn giữa phân hệ Nghỉ phép và Kế toán Tiền lương!",
              "coach": "Nhớ nguyên tắc liên kết hai chiều: duyệt/hủy đơn luôn kiểm tra <code>salary_period BETWEEN to_char(start) AND to_char(end)</code> và đánh dấu <code>NEEDS_RECALCULATION</code> cho kỳ còn mở!"
            },
            {
              "id": "bw5_4",
              "type": "quiz",
              "q": "Hàm count_leave_days tính tổng số ngày nghỉ như thế nào giữa Nghỉ Thai Sản (THAI_SAN) và Phép Năm (PHEP_NAM)?",
              "opts": [
                "Cả hai loại đều chỉ đếm các ngày từ Thứ 2 đến Thứ 6 và loại trừ cả Thứ 7 lẫn Chủ Nhật",
                "THAI_SAN tính theo ngày lịch liên tiếp (gồm cả Chủ Nhật và lễ); các loại phép khác chỉ đếm ngày làm việc loại trừ Chủ Nhật và public_holidays",
                "Cả hai loại đều tính bằng công thức end_date - start_date + 1 không trừ bất kỳ ngày nào",
                "PHEP_NAM trừ cả ngày lễ còn THAI_SAN chỉ đếm các ngày chẵn trong tháng"
              ],
              "ans": 1,
              "exp": "Đúng chuẩn Bộ Luật Lao động Việt Nam!",
              "coach": "Nhớ sự khác biệt trong <code>app/core/leave_days.py</code>: <code>THAI_SAN</code> tính theo ngày lịch; các phép còn lại trừ Chủ Nhật và <code>public_holidays</code> (tránh trừ oan phép năm vào ngày lễ)!"
            },
            {
              "id": "bw5_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 trạng thái duyệt Cấp 1 và Cấp 2 thật trong leaves.py!",
              "code": "-- Luồng phê duyệt 2 cấp LIVE:\n'PENDING' -> 'STORE_APPROVED' -> 'HR_APPROVED'",
              "blanks": [
                "STORE_APPROVED",
                "HR_APPROVED"
              ],
              "exp": "Chuẩn code LIVE 100%!",
              "coach": "Tránh nhầm README cũ (<code>LEVEL1_APPROVED</code>) — code LIVE dùng <code>STORE_APPROVED</code> và <code>HR_APPROVED</code>!"
            }
          ]
        },
        "boss": {
          "name": "Rồng Phép Vắt Tháng",
          "sprite": "dragon",
          "x": 30,
          "y": 13,
          "rewardCoins": 140,
          "rewardXp": 170,
          "taunt": "GẦM!! Ngươi tách nổi ngày nghỉ vắt qua 2 tháng và chặn duyệt nhầm vai trò DIRECTOR không?",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi HR thêm một ngày lễ mới vào public_holidays trùng với đơn nghỉ phép năm đã duyệt của nhân viên, hệ thống tự xử lý ra sao?",
              "opts": [
                "Để nguyên số ngày phép đã trừ và yêu cầu nhân viên tự gửi đơn khiếu nại lên phòng nhân sự",
                "Gọi reconcile_leaves_for_added_holiday để tự tính lại/hủy phần ngày trùng lễ và gắn cờ NEEDS_RECALCULATION cho bảng lương DRAFT",
                "Tự động từ chối thêm ngày lễ mới nếu có bất kỳ nhân viên nào từng nộp đơn vào ngày đó",
                "Chuyển toàn bộ đơn phép năm đó thành đơn nghỉ không lương UNPAID"
              ],
              "ans": 1,
              "exp": "Tinh tế đến từng góc cạnh nghiệp vụ thực tế!",
              "coach": "Hàm <code>reconcile_leaves_for_added_holiday</code> trong <code>payrolls.py</code> tự động hoàn lại ngày phép bị trùng lễ và đánh dấu tính lại lương DRAFT!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ SQL thống kê tổng số đơn và tổng ngày nghỉ đã duyệt (HR_APPROVED) theo từng loại phép trong năm :year!",
              "code": "SELECT lt.leave_type_name, COUNT(lr.request_id) AS total_reqs,\n       COALESCE(SUM(lr.total_days), 0) AS sum_days\nFROM leave_requests lr\nJOIN leave_types lt ON lr.leave_type_id = lt.leave_type_id\nWHERE lr.status = 'HR_APPROVED' AND EXTRACT(YEAR FROM lr.start_date) = :year\nGROUP BY lt.leave_type_id, lt.leave_type_name ORDER BY sum_days DESC;",
              "mustHave": [
                "HR_APPROVED",
                "COUNT",
                "SUM",
                "GROUP BY"
              ],
              "hint": "JOIN leave_types từ leave_requests WHERE status = HR_APPROVED AND EXTRACT(YEAR FROM start_date) = :year GROUP BY...",
              "exp": "HẠ GỤC RỒNG PHÉP VẮT THÁNG! Tiến vào Hội Trường Chung Kết Tuần 15!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#bae6fd",
          "grass2": "#a5dcfb",
          "grassHi": "#f0f9ff",
          "grassSh": "#38bdf8",
          "tallDark": "#0c4a6e",
          "tallMid": "#0284c7",
          "tallHi": "#e0f2fe",
          "path": "#ffffff",
          "pathAlt": "#e0f2fe",
          "pathHi": "#ffffff",
          "pathBorder": "#0284c7",
          "tree": "#0c4a6e",
          "treeTop": "#0284c7",
          "treeHi": "#e0f2fe",
          "water": "#2563eb",
          "waterDeep": "#1e3a8a",
          "flower": "#facc15",
          "skyTop": "#0284c7",
          "skyBot": "#e0f2fe",
          "ground": "#7dd3fc"
        },
        "map": [
          "################################################################",
          "#~~~~...L....\"\"\"\"\"\"....L....F..~~~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~~O........\"\"\"\"\"\"............~~~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~~...================...........................============#",
          "#.......=..............=....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T...=......F.......=....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..======.....===......=....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=..........===......=====.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\"....===..........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\".=========...L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\".=.......=.......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.......=========.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..FF...=...............=........=......=......L...=#",
          "#..L..~~~~.=.......============================================G",
          "#.....~O~~.=========......................=........=..........=#",
          "#.....~~~~....===.....\"\"\"\"\"\"..L......F....=........=..F.......=#",
          "#..\"\"\"\"\"\".....===.....\"\"\"\"\"\".........\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F..===.....\"\"\"\"\"\".........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\".....===....................\"\"\"\".=..L.....=..........=#",
          "#......L..=============.....F.............=........=..........=#",
          "#~~~~..........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 4,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 4"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 6,
        "code": "FINAL",
        "name": "Hội Trường Chung Kết Tuần 15",
        "badgeName": "👑 Gói 100% C&B",
        "biome": "final",
        "particle": "gold",
        "story": {
          "chapter": "CHƯƠNG CUỐI (BẢO) • CLOUDINARY, IN A4 & BẢO VỆ TUẦN 15",
          "crisis": "Chặng cuối cùng trước mặt Cô Giáo! Bạn cần vững toàn diện từ lưu trữ minh chứng Cloudinary (có fallback cục bộ), tối ưu batch chống N+1 Query, công nghệ in A4 / Excel Round-trip, cho tới gõ tay SQL thống kê lương ≤ 10 dòng!",
          "whyWild": "Hoàn thành 5/5 thử thách cuối về storage.py SHA-1 fallback, Pillow nén ảnh ≤ 1MB, attach_payroll_details_batch, PayslipPrint.css @media print và công nghệ phân hệ C&B.",
          "whyBoss": "Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!"
        },
        "signText": "👑 Hội Trường Chung Kết (Bảo): Nắm chắc Cloudinary fallback, chống N+1 Query, In A4/Excel & SQL chốt hạ Gói 100%, vượt 5/5 bụi cỏ để gặp Cô!",
        "npcs": [
          {
            "id": "b_npc_6_1",
            "name": "Chuyên Gia Storage & In A4",
            "x": 10,
            "y": 4,
            "spriteCfg": {
              "hair": "#78350f",
              "hairHi": "#facc15",
              "coat": "#ca8a04",
              "coatSh": "#854d0e",
              "coatHi": "#fde047",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Chú ý chi tiết đắt giá: storage.py tự ký SHA-1 gọi thẳng REST Cloudinary không cần SDK, và tự fallback lưu cục bộ nếu mất mạng!",
            "knowledgeTitle": "Cloudinary SHA-1 Fallback, Pillow & In A4",
            "knowledgeHtml": "• Xem <code>bao_storage_ot</code>: ảnh minh chứng nghỉ ốm được <strong>Pillow</strong> tự nén ≤ 1MB rồi upload <strong>Cloudinary</strong> (fallback <code>backend/uploads/{folder}/</code>).<br>• In A4 Phiếu lương &amp; Đơn nghỉ dùng <code>PayslipPrint.css</code> / <code>LeavePrint.css</code> (<code>@media print</code> + <code>window.print()</code>); giao diện đơn OT được tách sub-menu <code>OvertimeRequestsPage.tsx</code>!"
          },
          {
            "id": "b_npc_6_2",
            "name": "Mentor Phản Biện Tuần 15",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#60a5fa",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#1e293b",
              "accent": "#38bdf8"
            },
            "intro": "Nhớ 4 mảng của Bảo để giới thiệu mở đầu tự tin: Động cơ lương 12 cấu phần, Excel Export–Import Round-trip, Nghỉ phép 2 cấp & Mobile ESS!",
            "knowledgeTitle": "Chiến Thuật Vấn Đáp Gói 100% (Tuyến Bảo)",
            "knowledgeHtml": "• Nhấn mạnh DB Local chạy sẵn trên laptop cá nhân, mở sẵn <code>payrolls.py</code>, <code>payroll_import.py</code>, <code>leaves.py</code> và <code>PayslipPrint.css</code>.<br>• Nắm nhanh phần đồng đội: Thông (RBAC/TCOW/Ma trận), Hải (HĐ/Thăng chức/AI), Kiên (Geofence/Snapshot/OT 3 chiều)."
          }
        ],
        "wild": {
          "name": "Quái Chung Kết C&B",
          "species": [
            {
              "name": "Cú Mèo Deadlock OT",
              "sprite": "exam_owl",
              "tag": "Phổ biến"
            },
            {
              "name": "Rắn Quá Trần 40 Giờ",
              "sprite": "sqli_cobra",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Sư Tử Mất Mạng CDN",
              "sprite": "zero_lion",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "bw6_1",
              "type": "quiz",
              "q": "Trong core/storage.py, điều gì xảy ra nếu dịch vụ Cloudinary tạm thời lỗi mạng hoặc máy chấm đồ án chạy offline DB Local?",
              "opts": [
                "Toàn bộ chức năng nộp đơn nghỉ ốm bị treo và trả về lỗi 500 không thể lưu đơn",
                "Hệ thống tự động fallback lưu tệp an toàn vào thư mục cục bộ backend/uploads/{folder}/ và trả về đường dẫn /uploads/...",
                "Hệ thống tự động chuyển ảnh thành chuỗi Base64 20MB rồi lưu thẳng vào cột TEXT trên PostgreSQL",
                "Hệ thống bỏ qua việc lưu tệp minh chứng và tự động chuyển đơn sang loại nghỉ không lương"
              ],
              "ans": 1,
              "exp": "Cực kỳ lợi hại khi chấm đồ án offline bằng DB Local tại phòng thi!",
              "coach": "Mở <code>bao_storage_ot</code>: <code>storage.py</code> ký SHA-1 gọi REST Cloudinary, và có sẵn phương án dự phòng ghi đĩa cục bộ <code>backend/uploads/{folder}/</code>!"
            },
            {
              "id": "bw6_2",
              "type": "quiz",
              "q": "Vì sao giao diện Web tách quản lý Đơn tăng ca (OvertimeRequestsPage.tsx) thành một mục riêng khỏi Đơn nghỉ phép và trên Bảng lương chỉ cộng giờ OT đã duyệt từ attendance_overtime_approvals?",
              "opts": [
                "Để nhân viên phải đăng nhập bằng 2 tài khoản khác nhau cho 2 loại đơn",
                "Vì nghiệp vụ nghỉ phép (trừ phép/ngày công) và tăng ca (đối soát với máy chấm công, nhân hệ số 1.5x/2.0x/3.0x) khác hẳn nhau; Payroll chỉ chi trả giờ OT đã đối soát thật",
                "Vì thư viện React không cho phép hiển thị quá 2 tab trên cùng một trang web",
                "Để ẩn toàn bộ lịch sử đơn tăng ca khỏi màn hình của Phòng Nhân sự"
              ],
              "ans": 1,
              "exp": "Rất rõ ranh giới nghiệp vụ giữa giao diện đơn từ (Bảo) và đối soát OT (Kiên)!",
              "coach": "Nhớ tách bạch rõ: Bảo phụ trách UI Quản lý đơn từ (<code>LeaveRequestsPage.tsx</code>, <code>OvertimeRequestsPage.tsx</code>) &amp; động cơ Lương chỉ nhận sổ cái <code>attendance_overtime_approvals</code>; Kiên phụ trách backend <code>overtime_requests.py</code> &amp; đối soát 3 chiều!"
            },
            {
              "id": "bw6_3",
              "type": "quiz",
              "q": "Trước khi gửi ảnh minh chứng nghỉ ốm lên Cloudinary qua POST /leaves/upload-proof, Backend thực hiện bước tối ưu nào?",
              "opts": [
                "Tự động nén và chuẩn hóa ảnh bằng thư viện Pillow xuống ≤ 1MB để tiết kiệm băng thông và tải nhanh trên Mobile",
                "Chuyển đổi mọi ảnh sang định dạng BMP không nén để giữ nguyên dung lượng gốc trên 15MB",
                "Cắt bỏ toàn bộ nửa dưới của hình ảnh để che chữ ký bác sĩ",
                "Chạy nhận diện giọng nói trên tệp hình ảnh rồi mới cho phép tải lên"
              ],
              "ans": 0,
              "exp": "Tối ưu thực tế cho người dùng 4G trên Mobile App!",
              "coach": "Trong <code>leaves.py</code>, <code>/upload-proof</code> dùng Pillow tự nén ảnh ≤ 1MB trước khi gọi <code>upload_file_to_storage</code>!"
            },
            {
              "id": "bw6_4",
              "type": "quiz",
              "q": "Trong quy trình tính lương, hàm attach_payroll_details_batch trên GET /api/v1/payrolls giúp khắc phục lỗi hiệu năng kinh điển nào?",
              "opts": [
                "Khắc phục lỗi tràn bộ nhớ RAM khi xuất file PDF hợp đồng lao động",
                "Khắc phục lỗi N+1 Query bằng cách tải hàng loạt toàn bộ payroll_details của danh sách phiếu lương trong 1 câu truy vấn",
                "Khắc phục lỗi SQL Injection khi người dùng lọc bảng lương theo tên phòng ban",
                "Khắc phục lỗi mất kết nối khi nhân viên đổi ảnh đại diện liên tục"
              ],
              "ans": 1,
              "exp": "Chuẩn tối ưu ORM/SQL! Không bao giờ chạy 60 câu SELECT riêng lẻ cho 60 phiếu lương!",
              "coach": "Nhớ nêu <code>attach_payroll_details_batch</code> khi cô hỏi về tối ưu hiệu suất danh sách bảng lương (commit <code>cb8ba58</code>)!"
            },
            {
              "id": "bw6_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền thuật toán băm chữ ký Cloudinary và lệnh nén ảnh max 1MB trước khi upload trong leaves.py!",
              "code": "signature = hashlib.sha1(raw_to_sign.encode()).hexdigest()\ncompressed, ext = compress_image_if_needed(raw_bytes, max_bytes=1024 * 1024)",
              "blanks": [
                "sha1",
                "compress_image_if_needed"
              ],
              "exp": "Chuẩn xác! Bước vào trận chung kết với Cô Giáo thôi!",
              "coach": "Xem lại <code>bao_storage_ot</code>: ký <code>hashlib.sha1</code> và nén ảnh bằng <code>compress_image_if_needed</code>!"
            },
            {
              "id": "bw6_6",
              "type": "quiz",
              "q": "Trong phân hệ Lương & Nghỉ phép của Bảo, nhóm dùng những công nghệ/kỹ thuật nào để in Phiếu lương A4, in Đơn nghỉ phép A4 và xuất/nhập bảng lương Excel?",
              "opts": [
                "In Phiếu lương & Đơn nghỉ A4 bằng CSS @media print (PayslipPrint.css, LeavePrint.css) + window.print() kèm đọc tiền bằng chữ; xuất/nhập Excel bằng openpyxl + sheet ẩn _TZ_META",
                "Cài đặt phần mềm Microsoft Word trên server để trộn thư in phiếu lương rồi gửi qua đường bưu điện",
                "Vẽ phiếu lương bằng thẻ <canvas> rồi xuất thành ảnh GIF động cho nhân viên tải về",
                "Chỉ cho phép xem số liệu trên màn hình mà không hỗ trợ in A4 hay xuất/nhập Excel"
              ],
              "ans": 0,
              "exp": "Trả lời gọn gàng, trúng thẳng trọng tâm công nghệ cô hay hỏi khi vấn đáp!",
              "coach": "Nhớ bộ công nghệ của Bảo: <strong>In A4</strong> = <code>PayslipPrint.css</code> / <code>LeavePrint.css</code> (<code>@media print</code> + <code>window.print()</code>); <strong>Excel Round-trip</strong> = <code>openpyxl</code> + <code>_TZ_META</code>; <strong>Ảnh minh chứng</strong> = <code>Pillow</code> nén ≤ 1MB + <code>Cloudinary</code> REST SHA-1!"
            }
          ]
        },
        "boss": {
          "name": "CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN BẢO)",
          "sprite": "lecturer",
          "x": 30,
          "y": 13,
          "rewardCoins": 300,
          "rewardXp": 350,
          "taunt": "Bảo mở laptop lên! Chứng minh công thức 12 cấu phần không trừ trùng và gõ SQL tổng hợp quỹ lương chi nhánh theo từng cấu phần cho cô xem!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Cô hỏi: \"Tại sao em tách bảng overtime_requests riêng và cấm sp_generate_monthly_payroll đọc trực tiếp từ overtime_requests?\"",
              "opts": [
                "Vì hai bảng nằm ở hai database khác nhau nên SQL không thể JOIN trực tiếp được",
                "Vì đơn xin OT chỉ là kế hoạch đề xuất; tiền lương chỉ được trả dựa trên giờ OT thực tế đã qua đối soát 3 chiều và duyệt trong attendance_overtime_approvals",
                "Vì bảng overtime_requests chỉ lưu trữ các đơn tăng ca của cấp quản lý chứ không lưu của nhân viên bán hàng",
                "Vì Stored Procedure chỉ đọc được tối đa 5 bảng trong một lần thực thi"
              ],
              "ans": 1,
              "exp": "Câu trả lời sắc bén thể hiện sự phối hợp hoàn hảo giữa phân hệ Bảo và Kiên!",
              "coach": "Nhấn mạnh ranh giới nghiệp vụ: <code>overtime_requests</code> = đề xuất kế hoạch; <code>attendance_overtime_approvals</code> = sự thật đã đối soát với máy chấm công!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL tổng hợp số tiền từng cấu phần lương (item_code, item_type) trên toàn chuỗi cho kỳ :period!",
              "code": "SELECT pd.item_code, pd.item_type,\n       COUNT(pd.detail_id) AS line_count,\n       COALESCE(SUM(pd.amount), 0) AS total_amount\nFROM payroll_details pd\nJOIN payrolls p ON pd.payroll_id = p.payroll_id\nWHERE p.salary_period = :period\nGROUP BY pd.item_code, pd.item_type ORDER BY total_amount DESC;",
              "mustHave": [
                "payroll_details",
                "JOIN",
                "SUM",
                "GROUP BY"
              ],
              "hint": "JOIN payrolls từ payroll_details WHERE p.salary_period = :period GROUP BY pd.item_code, pd.item_type ORDER BY total_amount DESC;",
              "exp": "🏆 CHÚC MỪNG VÕ HOÀNG BẢO VÔ ĐỊCH GÓI 100%!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fef08a",
          "grass2": "#fde047",
          "grassHi": "#fefce8",
          "grassSh": "#ca8a04",
          "tallDark": "#854d0e",
          "tallMid": "#eab308",
          "tallHi": "#fef9c3",
          "path": "#fffbeb",
          "pathAlt": "#fef3c7",
          "pathHi": "#ffffff",
          "pathBorder": "#b45309",
          "tree": "#78350f",
          "treeTop": "#d97706",
          "treeHi": "#fde047",
          "water": "#f59e0b",
          "waterDeep": "#b45309",
          "flower": "#e11d48",
          "skyTop": "#d97706",
          "skyBot": "#fef3c7",
          "ground": "#facc15"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#..F......\"\"\"\"\"\".........\"\"\"\"\"\"..F...\"\"\"\"..L......\"\"\"\"....L....#",
          "#....=================.............................============#",
          "#....=...............=.....\"\"\"\"......F..~~~~.......=......F...=#",
          "#....=..T....F.......=.....\"\"\"\".........~O~~.L.....=..~~~~....=#",
          "#....=...............=======............~~~~.......=..~O~~.L..=#",
          "#....=..\"\"\"\".........=.............==========..=====..~~~~....=#",
          "#....=..\"\"\"\"..====...=.............=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"..=..=..L=.............=..~O~~=.=......=..\"\"\"\"....=#",
          "#=============...===========.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "==============...===========.......=..L...=.=......=..\"\"\"\"....=#",
          "#............=..FF...=.............=........=......=......L...=#",
          "#..L..F......=.......========================..===============.#",
          "#............=========....................=........=..........=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L....F....=........=..F.......=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\".......\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..F...===.....\"\"\"\"\"\".......\"\"\"\".=........=..L.......=#",
          "#...............===..................\"\"\"\".=..L.....=..........=#",
          "#.....L...===============.....F...........=........=..........=#",
          "#....................................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 5,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 5"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      }
    ]
  },
  {
    "slug": "kien_hrm",
    "memberPreset": "kien",
    "memberName": "Đoàn Trung Kiên",
    "mssv": "3123411166",
    "title": "Tuyến Kiên — Geofence GPS, Phân Ca Snapshot, Chấm Công, HR Review & Đối Soát OT",
    "shortTitle": "Kiên (Chấm Công • GPS • OT)",
    "description": "6 Vòng thực chiến bám sát 65 commits của Kiên: Geofence Haversine & CIDR Wi-Fi, Phân ca & JSONB Snapshot bất biến, Chấm công 15p/50k & Giờ ca cố định, HR Chấm công ngược & In PDF đồng bộ, Đối soát OT 3 chiều (Microsecond Algebra) & Hoa hồng.",
    "heroCfg": {
      "hair": "#451a03",
      "hairHi": "#f59e0b",
      "cap": "#ea580c",
      "coat": "#ea580c",
      "coatSh": "#9a3412",
      "coatHi": "#fb923c",
      "pants": "#1e293b",
      "boots": "#0f172a",
      "accent": "#fef08a",
      "scarf": "#4ade80",
      "backpack": "#1d4ed8",
      "glasses": false
    },
    "defaultDocByZone": {
      "1": "kien_geofence",
      "2": "kien_schedule",
      "3": "kien_attendance",
      "4": "kien_operations",
      "5": "kien_ot_recon",
      "6": "kien_commission"
    },
    "docZoneMap": {
      "kien_geofence": 1,
      "kien_schedule": 2,
      "kien_attendance": 3,
      "kien_operations": 4,
      "kien_ot_recon": 5,
      "kien_commission": 6,
      "db_erd": 2
    },
    "docs": [
      {
        "id": "kien_geofence",
        "zone": 1,
        "title": "mobile_attendance.py & CIDR Allowlist",
        "tag": "Zone 1",
        "path": "backend/app/api/v1/endpoints/mobile_attendance.py + attendances.py + stores.py",
        "explain": "<strong>Xác thực Vị trí Đa tầng (GPS Haversine + Ảnh Nonce + Web CIDR):</strong><br>\n        • <code>mobile_store_geofences</code>: bán kính mặc định <strong>150m</strong> (CHECK 10..5000m); Haversine (<code>R = 6,371,000m</code>) yêu cầu <code>distance &lt;= radius</code>, <code>accuracy &lt;= min(100, radius)</code> và GPS tươi trong <code>-15..120 giây</code>.<br>\n        • Ảnh JPEG (<code>\\xff\\xd8\\xff</code> ≤ 5MB) ký HS256 JWT kèm <code>photo_nonce</code> dùng 1 lần + <code>UNIQUE(employee_id, request_id)</code> chống gửi trùng + <code>AtomicSession</code>.<br>\n        • Chấm công Web kiểm tra <code>store_web_attendance_networks</code> (tối đa 10 CIDR/cửa hàng) dựa trên socket IP thật, không tin raw <code>X-Forwarded-For</code>!",
        "code": "def distance_meters(lat1, lon1, lat2, lon2):\n    p1, p2 = math.radians(lat1), math.radians(lat2)\n    a = math.sin((p2-p1)/2)**2 + math.cos(p1)*math.cos(p2)*math.sin(math.radians(lon2-lon1)/2)**2\n    return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))\n\n# Kiểm tra GPS tươi (-15..120s) & bán kính Geofence:\ndistance = distance_meters(req.latitude, req.longitude, fence['latitude'], fence['longitude'])\nvalid = distance <= fence['radius_meters'] and req.accuracy_meters <= min(100, fence['radius_meters'])\nif valid:\n    result = await attendances.check_in(CheckInRequest(shift_id=req.shift_id), user, AtomicSession(db))\n# Lưu mobile_attendance_proofs (photo_nonce UNIQUE, request_id idempotency) rồi commit nguyên tử!"
      },
      {
        "id": "kien_schedule",
        "zone": 2,
        "title": "work_schedules & JSONB Snapshot Bất Biến",
        "tag": "Zone 2",
        "path": "backend/app/api/v1/endpoints/work_schedules.py + fixed_schedules.py",
        "explain": "<strong>Lịch Phân Ca BLLĐ 2019 &amp; Snapshot trong attendance_context JSONB (Live):</strong><br>\n        • <strong>Tránh bẫy README cũ:</strong> Không tạo bảng riêng mà lưu snapshot ngay trong cột <code>attendances.attendance_context JSONB</code> (gồm <code>schedule_status</code>, <code>planned</code>, <code>actual</code>, <code>hr_review</code>, <code>audit_history</code>)!<br>\n        • <code>PUT /work-schedules/{id}</code> trả <code>409 SCHEDULE_REFERENCED</code> nếu đã có lượt chấm công trỏ snapshot tới lịch đó.<br>\n        • Luật tuần (Điều 105 BLLĐ 2019): chặn &gt; <strong>6 ngày/tuần</strong> và &gt; <strong>48 giờ thường/tuần</strong>; partial unique index <code>WHERE cancelled_at IS NULL</code>.",
        "code": "ALTER TABLE attendances ADD COLUMN IF NOT EXISTS attendance_context JSONB;\n-- Partial unique index cho phép hủy ca cũ & xếp ca mới không xung đột:\nCREATE UNIQUE INDEX IF NOT EXISTS work_schedules_active_assignment\n ON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL;\n\n-- Cấu trúc attendance_context JSONB khi check-in:\n-- { \"version\": 1, \"schedule_status\": \"MATCHED\",\n--   \"planned\": {\"schedule_id\": ..., \"shift_id\": ..., \"starts_at\": ...},\n--   \"actual\":  {\"shift_id\": ..., \"start_time\": \"08:00\", \"end_time\": \"17:00\", \"work_hours\": 8, \"break_minutes\": 60} }"
      },
      {
        "id": "kien_attendance",
        "zone": 3,
        "title": "attendance.py — Đi Muộn, Phạt 50k & 24h Cap",
        "tag": "Zone 3",
        "path": "backend/app/core/attendance.py + endpoints/attendances.py",
        "explain": "<strong>Logic Tính Phút Đi Muộn, Cooldown 60s &amp; Giờ Ca Cố Định:</strong><br>\n        • <code>late_minutes = max(0, ceil((now - shift_start) / 60))</code> nên <code>15 phút 01 giây → 16 phút</code> (&gt; 15p grace → phạt <strong>50.000đ</strong>).<br>\n        • <code>COOLDOWN_SECONDS = 60</code> giữa check-in/out; <code>MAX_SESSION_HOURS = 24.0</code> (vượt 24h đặt <code>overtime_hours = 0</code>).<br>\n        • <strong>Quy tắc tính giờ công chính:</strong> Áp dụng <strong>giao thoa khung ca cố định</strong> (không cho tự ý ở lại ngoài ca để bù đi trễ)!",
        "code": "def late_minutes(now, shift_start):\n    # Làm tròn lên để 15m01s -> 16 phút (ngoài ngưỡng 15p ân hạn)\n    return max(0, ceil((now - shift_start).total_seconds() / 60))\n\ndef session_metrics(att, now):\n    context = att.get('attendance_context')\n    if context:\n        snapshot = context['actual']\n        att = dict(att, start_time=time.fromisoformat(snapshot['start_time']),\n                   end_time=time.fromisoformat(snapshot['end_time']), work_hours=snapshot['work_hours'])\n    elapsed = max(0, (now - local_time(att['check_in_time'])).total_seconds()) / 3600\n    capped = elapsed > MAX_SESSION_HOURS\n    hours = round(min(elapsed, MAX_SESSION_HOURS), 2)\n    late = (att['late_minutes'] or 0) > 15"
      },
      {
        "id": "kien_operations",
        "zone": 4,
        "title": "operations.py & attendance_calendar.py",
        "tag": "Zone 4",
        "path": "backend/app/api/v1/endpoints/operations.py + core/attendance_calendar.py (a0a7986, 5f3e1bd)",
        "explain": "<strong>HR Chấm Công Ngược, Lịch Công Tháng &amp; Lọc Roster Theo Ngày Làm Việc:</strong><br>\n        • <code>POST /operations/attendance-sessions/manual</code> (<code>MANUAL_SUPPLEMENT</code>) chặn ngày tương lai, ngoài ngày làm việc, trùng phép đã duyệt, trùng phiên khác và kỳ lương đã chốt; <code>/resolve</code> hỗ trợ 7 quyết định.<br>\n        • Commit <code>a0a7986</code>: thêm <code>core/attendance_calendar.py</code> (<code>calendar_day</code> phân 9 trạng thái <code>NORMAL/GRACE/LATE/EARLY/LATE_EARLY/LEAVE/ABSENT/PENDING/REVIEW</code> + gom <code>issues</code> cho <code>MonthlyAttendanceCalendar.tsx</code>) và gộp metadata <code>/monthly-attendance</code> thành 1 query.<br>\n        • Commit <code>5f3e1bd</code>: lọc roster bảng công tháng theo <code>e.join_date &lt;= :end AND (e.resignation_date &gt;= :start OR ...)</code>; <code>be921e8</code> đồng bộ 100% bản in PDF.",
        "code": "# operations.py — Tính giờ công chuẩn theo giao thoa ca cố định + nghỉ giữa ca\noverlap_seconds = max(0.0, (min(local_out, shift_end) - max(local_in, shift_start)).total_seconds())\nin_shift = overlap_seconds / 3600.0\ncredited_before_break = min(in_shift, candidate_hours)\n\nmidpoint = shift_start + (shift_end - shift_start) / 2\nbreak_hours = min(credited_before_break, break_minutes / 60.0) if (\n    break_minutes > 0 and local_in <= midpoint <= local_out\n) else 0.0\n\npayable = min(max(0.0, credited_before_break - break_hours), cap)"
      },
      {
        "id": "kien_ot_recon",
        "zone": 5,
        "title": "ot_reconciliation.py — Đại Số Khoảng & MD5 Signature",
        "tag": "Zone 5",
        "path": "backend/app/core/ot_reconciliation.py + endpoints/overtime_reconciliations.py",
        "explain": "<strong>Đối Soát Tăng Ca 3 Chiều Chính Xác Tới Microsecond (Live):</strong><br>\n        • Không chỉ lấy <code>MIN</code> đơn giản mà dùng <strong>đại số khoảng thời gian</strong>: giao <code>[check_in, check_out] ∩ [approved_start, approved_end]</code> → gộp <code>union_intervals</code> → trừ khoảng ca thường đã snapshot bằng <code>subtract_intervals</code> → tính chính xác từng <strong>microsecond</strong>!<br>\n        • <code>overtime_reconciliation_events</code> bất biến (trigger chặn UPDATE/DELETE với <code>ERRCODE 55000</code>).<br>\n        • <code>ot_reconciliation_source_signature</code> băm MD5 các trường lõi (loại trừ <code>overtime_hours/status/notes/updated_at</code> để tránh vòng lặp tự vô hiệu hóa khi trigger ghi ngược!).",
        "code": "worked = _overlap((check_in, check_out), approved)\nsnapshot_shift, snapshot_issue = _snapshot_shift(row, store_id)\nactual.append(worked)\nregular.append(snapshot_shift)\n...\nmerged_actual = union_intervals(actual)\neligible = subtract_intervals(merged_actual, regular)\nmicroseconds = sum(\n    (end - start).days * 86_400_000_000 + (end - start).seconds * 1_000_000 + (end - start).microseconds\n    for start, end in eligible\n)\n# Trigger fn_sync_ot_reconciliation_to_approvals() đồng bộ giờ đã VERIFIED sang attendance_overtime_approvals!"
      },
      {
        "id": "kien_commission",
        "zone": 6,
        "title": "Doanh Số, Hoa Hồng & Hệ Số OT 1.5x/2.0x/3.0x",
        "tag": "Zone 6",
        "path": "frontend-web/src/pages/SalesCommissionPage.tsx + sp_calculate_monthly_commission",
        "explain": "<strong>Doanh Số Bán Lẻ 3 Ngành Hàng, Hoa Hồng &amp; Kiểm Thử Tự Động:</strong><br>\n        • Bảng <code>employee_sales</code> dùng <strong>Generated Column</strong> <code>total_revenue</code> &amp; <code>kpi_achievement_rate</code> tự động cộng 3 ngành hàng (Điện thoại <strong>1%</strong>, Laptop <strong>1%</strong>, Phụ kiện <strong>3%</strong>) + thưởng KPI (≥100%: 1M, ≥120%: 2M).<br>\n        • Hệ số OT trong tính lương: Ngày thường <strong>1.5x</strong>, Chủ Nhật <strong>2.0x</strong>, Ngày lễ <strong>3.0x</strong>.<br>\n        • Bộ test <code>test_overtime_reconciliation.py</code> (1.170+ dòng) kiểm thử toàn bộ ca biên: quẹt dư/thiếu giờ, ca đêm, ngoại lệ &amp; giải trình.",
        "code": "-- Hệ số OT nạp động từ payroll_policy_settings:\n-- OVERTIME_RATE_NORMAL  = 1.50 (Ngày thường)\n-- OVERTIME_RATE_WEEKEND = 2.00 (Chủ Nhật: EXTRACT(DOW) = 0)\n-- OVERTIME_RATE_HOLIDAY = 3.00 (Ngày lễ trong public_holidays)\n-- Hoa hồng bán lẻ qua SP:\nCALL sp_calculate_monthly_commission(:period);\n-- employee_sales.total_revenue = phone_revenue + laptop_revenue + accessory_revenue [GENERATED]"
      },
      {
        "id": "db_erd",
        "title": "🗄️ Sơ Đồ ERD & DB 60 Bảng",
        "tag": "DATABASE",
        "path": "Supabase PostgreSQL 15+ (public schema • 60 bảng • 7 Views • 2 SP)",
        "explain": "<strong>Tổng quan CSDL thực tế để trả lời cô:</strong> Thiết kế đạt chuẩn 3NF (không lủng): quan hệ 1-1 <code>users.employee_id UNIQUE</code>, tách bảng trung gian <code>user_roles</code> &amp; <code>role_permissions</code>, dùng <code>ON DELETE SET NULL</code> cho <code>audit_logs</code>, dùng <code>Generated Columns</code> cho <code>full_name</code> &amp; <code>total_revenue</code>, và đã chạy <code>REVOKE ALL</code> khóa public PostgREST API.",
        "isDb": true,
        "mermaid": "erDiagram\n    employees ||--o| users : \"1-1 (UNIQUE employee_id, CASCADE)\"\n    users ||--o{ user_roles : \"1-N (App giới hạn 1 role)\"\n    roles ||--o{ user_roles : \"1-N\"\n    roles ||--o{ role_permissions : \"M-N\"\n    permissions ||--o{ role_permissions : \"M-N\"\n    users ||--o{ audit_logs : \"1-N (ON DELETE SET NULL)\"\n\n    departments ||--o{ employees : \"1-N\"\n    stores ||--o{ employees : \"1-N (SET NULL)\"\n    positions ||--o{ employees : \"1-N\"\n    education_levels ||--o{ employees : \"1-N\"\n    employees ||--o{ contracts : \"1-N (CASCADE)\"\n    employees ||--o{ resignation_requests : \"1-N\"\n\n    employees ||--o{ payrolls : \"1-N (UNIQUE emp+period)\"\n    payrolls ||--o{ payroll_details : \"1-N (12 cấu phần)\"\n    payrolls ||--o| payroll_manual_adjustments : \"1-1\"\n    employees ||--o{ employee_sales : \"1-N (Generated total_revenue)\"\n    employee_sales ||--o| commissions : \"1-1\"\n    employees ||--o{ attendances : \"1-N\"\n    employees ||--o{ leave_requests : \"1-N\"\n    leave_types ||--o{ leave_requests : \"1-N\"",
        "zone": 2
      }
    ],
    "zones": [
      {
        "id": 0,
        "code": "NHÀ RIÊNG",
        "name": "Phòng Của Kiên",
        "isIndoor": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "MỞ MÀN • 14 NGÀY TRƯỚC GIỜ G TUẦN 15",
          "crisis": "Buổi chấm đồ án SGU TechZone HRM sắp đến (mỗi thành viên 1 laptop ngồi hàng ngang, chạy DB Local trực tiếp). 6 Thực Thể Lỗi Hệ Thống đã xuất hiện trên 6 phân hệ trọng yếu.",
          "whyWild": "Chuẩn bị kỹ hành trang trong phòng: soi lại Laptop (Kho Code & DB ERD) và nhận Trà Sữa từ Mẹ.",
          "whyBoss": "Bước ra cửa gặp Giáo Sư FastAPI để chính thức bước vào chương trình huấn luyện vấn đáp 1 kèm 1."
        },
        "theme": {
          "grass": "#eab676",
          "grass2": "#eab676",
          "grassHi": "#f5cca0",
          "grassSh": "#c88c4b",
          "path": "#eab676",
          "pathBorder": "#c88c4b",
          "tree": "#78350f",
          "treeTop": "#92400e",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e293b",
          "skyBot": "#334155",
          "ground": "#eab676"
        },
        "map": [
          "WWIIWWWWWIIWWW",
          "WBS..KK..V..PW",
          "W............W",
          "W............W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W............W",
          "W.P........P.W",
          "W............W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 6
        },
        "warps": [
          {
            "x": 6,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 10,
            "toZone": 1,
            "toX": 7,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_0_mom",
            "name": "Mẹ Kiên",
            "x": 9,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#92400e",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#334155",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Dậy rồi hả Kiên! Sắp tới tuần 15 bảo vệ đồ án SGU TechZone HRM (Kiên (Chấm Công • GPS • OT)) rồi đó. Giáo Sư đang đợi con ngay trước cửa nhà kìa! Mẹ pha sẵn ly Trà Sữa mang theo nè!",
            "knowledgeTitle": "Hành Trang Xuất Phát (Phòng Của Thông)",
            "knowledgeHtml": "\n          • <strong>Bàn học &amp; Laptop (góc trên):</strong> Tương tác để mở thẳng <strong>📚 Kho Code Thực Tế &amp; Sơ Đồ DB ERD</strong> bất kỳ lúc nào!<br>\n          • <strong>Bước ra thảm đỏ phía dưới</strong> để ra <strong>Làng Khởi Đầu SGU</strong> gặp <strong>Giáo Sư FastAPI</strong>!<br>\n          • <strong>Thể thức chấm thật tuần 15:</strong> Mỗi thành viên mang <strong>1 laptop ngồi thành 1 hàng</strong>, cài sẵn <strong>DB Local</strong> trước khi vào phòng!",
            "giftHeal": true
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 99,
        "code": "PHÒNG THI",
        "name": "Phòng Thi Thử Vấn Đáp SGU",
        "isIndoor": true,
        "isClassroom": true,
        "badgeName": null,
        "particle": "none",
        "story": {
          "chapter": "PHÒNG THI THỬ • MÔ PHỎNG BẢO VỆ ĐỒ ÁN TUẦN 15",
          "crisis": "Không gian lớp học bảo vệ thực tế: hàng ngang 4 bàn laptop DB Local, bảng xanh và Cô Giáo Chấm Đồ Án trực tiếp vấn đáp theo Gói Deal (50% / 70% / 100%), Gói Challenge và Viết Code Tay được AI Groq chấm trực tiếp!",
          "whyWild": "Xem lại Bảng Quy Trình (góc phải trên) hoặc ngồi vào bàn laptop chuẩn bị tâm lý.",
          "whyBoss": "Tiến lên bục giảng nói chuyện với Cô Giáo Chấm Đồ Án để bắt đầu bài thi thử!"
        },
        "theme": {
          "grass": "#e7e5e4",
          "grass2": "#e7e5e4",
          "grassHi": "#f5f5f4",
          "grassSh": "#d6d3d1",
          "path": "#e7e5e4",
          "pathBorder": "#a8a29e",
          "tree": "#065f46",
          "treeTop": "#059669",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#1e3a8a",
          "skyBot": "#3b82f6",
          "ground": "#e7e5e4"
        },
        "map": [
          "WWIICCCCCCCCIIWW",
          "WP............SW",
          "W....MM.......PW",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "W..D..D..D..D..W",
          "W..H..H..H..H..W",
          "W..............W",
          "WP.....EE.....PW",
          "WWWWWWWEEWWWWWWW"
        ],
        "spawn": {
          "x": 7,
          "y": 9
        },
        "warps": [
          {
            "x": 7,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 8,
            "y": 11,
            "toZone": 1,
            "toX": 31,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_exam_teacher",
            "name": "Cô Giáo Chấm Đồ Án",
            "x": 8,
            "y": 2,
            "isExamTeacher": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "longHair": true,
              "coat": "#be123c",
              "coatSh": "#881337",
              "coatHi": "#fb7185",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào em! Đã tải sẵn DB Local xuống máy và sẵn sàng vào bàn kiểm tra vấn đáp thử đồ án SGU TechZone HRM chưa?",
            "knowledgeTitle": "Quy Trình Chấm Đồ Án Thực Tế (vandap.html)",
            "knowledgeHtml": "• <strong>Gói Deal (50% / 70% / 100%):</strong> 12 câu hỏi (mốc tối đa 12 điểm chia theo %).<br>• <strong>Gói Challenge:</strong> Nâng mức điểm sau Deal (được quyền từ chối không mất điểm!).<br>• <strong>Viết Code Tay:</strong> Hoàn thành vấn đáp sẽ code tay phần vừa trả lời và chấm trực tiếp bằng AI Groq!"
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 98,
        "code": "PET SHOP",
        "name": "Cửa Hàng Thú Cưng SGU",
        "badgeName": "",
        "isIndoor": true,
        "isPetShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🐾 CỬA HÀNG THÚ CƯNG SGU (ZONE 2)",
          "crisis": "Không gian ấm cúng trưng bày 5 bé thú cưng pixel 16-bit: Mèo Trắng, Mèo Đen, Chó Trắng, Chó Đen và Chim Vàng Anh (đậu lên vai khi bạn đứng yên!).",
          "whyWild": "Nhấn vào Cô Chủ Pet Shop hoặc các chuồng thú cưng / quầy lễ tân để nhận nuôi (500 Xu/bé)!",
          "whyBoss": "Sau khi nhận nuôi, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Pet bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#fef3c7",
          "grass2": "#fde68a",
          "grassHi": "#fffbeb",
          "grassSh": "#fcd34d",
          "path": "#fef3c7",
          "pathBorder": "#14b8a6",
          "tree": "#0f766e",
          "treeTop": "#14b8a6",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#0f766e",
          "skyBot": "#2dd4bf",
          "ground": "#fef3c7"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.AA......BB.W",
          "W............W",
          "W....CCCC....W",
          "W.T..CCCC.GG.W",
          "W............W",
          "W.......P....W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 2,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_petshop_owner",
            "name": "Cô Chủ Pet Shop",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isPetShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#92400e",
              "hairHi": "#f59e0b",
              "longHair": true,
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#064e3b",
              "boots": "#0f172a",
              "accent": "#fef08a"
            },
            "intro": "Chào mừng đến Cửa Hàng Thú Cưng SGU! Tất cả các bé Mèo, Cún và Chim Vàng Anh (đậu vai) đều đồng giá 500 Xu nhé!",
            "knowledgeTitle": "Cửa Hàng Thú Cưng SGU",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 97,
        "code": "AURA SHOP",
        "name": "Tiệm Hào Quang 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isAuraShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "✨ TIỆM HÀO QUANG 16-BIT (ZONE 3)",
          "crisis": "Không gian huyền bí trưng bày 6 loại Hào Quang tỏa sáng bao bọc toàn thân nhân vật (250–500 Xu) kèm bóng mờ chuyển động trùng màu cực ngầu!",
          "whyWild": "Nhấn vào Pháp Sư Hào Quang, quầy pha lê hoặc bất kỳ bệ trưng bày hào quang (1–6) nào để xem trước trực tiếp & mua!",
          "whyBoss": "Sau khi sở hữu, mở 🎒 Túi Đồ (phím B) để bật/tắt hoặc đổi Hào Quang bất cứ lúc nào!"
        },
        "theme": {
          "grass": "#1e1b4b",
          "grass2": "#312e81",
          "grassHi": "#4c1d95",
          "grassSh": "#0f172a",
          "path": "#312e81",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#090617",
          "skyBot": "#4c1d95",
          "ground": "#1e1b4b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........4.W",
          "W....CCCC....W",
          "W.2..CCCC..5.W",
          "W....CCCC....W",
          "W.3........6.W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 3,
            "toX": 26,
            "toY": 6,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_aurashop_master",
            "name": "Pháp Sư Hào Quang",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isAuraShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#e9d5ff",
              "hairHi": "#ffffff",
              "longHair": true,
              "coat": "#6d28d9",
              "coatSh": "#4c1d95",
              "coatHi": "#c084fc",
              "pants": "#1e1b4b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào mừng tới Tiệm Hào Quang 16-Bit! Hãy dạo quanh 6 bệ pha lê trưng bày hoặc chọn mua hào quang bao bọc toàn thân (chỉ 250–500 Xu) nhé!",
            "knowledgeTitle": "Tiệm Hào Quang 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 96,
        "code": "MOUNT SHOP",
        "name": "Tiệm Phương Tiện 16-Bit",
        "badgeName": "",
        "isIndoor": true,
        "isMountShopRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🛹 TIỆM PHƯƠNG TIỆN & THÚ CƯỠI 16-BIT (ZONE 4)",
          "crisis": "Gara độ xe pixel trưng bày 4 phương tiện siêu ngầu: Ván Trượt Skateboard, Xe Đạp SGU, Cân Đẩu Vân và Đĩa Bay Mini (+25% đến +40% tốc độ chạy)!",
          "whyWild": "Nhấn vào Kỹ Sư Độ Xe, quầy gara hoặc 4 bệ trưng bày xe (1–4) để xem trước & mua (300–600 Xu)!",
          "whyBoss": "Sau khi mua, mở 🎒 Túi Đồ (phím B) để lên xe / cất xe bất cứ lúc nào — cả phòng đều thấy bạn lướt vèo vèo!"
        },
        "theme": {
          "grass": "#1e293b",
          "grass2": "#334155",
          "grassHi": "#475569",
          "grassSh": "#0f172a",
          "path": "#334155",
          "pathBorder": "#38bdf8",
          "tree": "#0f172a",
          "treeTop": "#0284c7",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#1e293b"
        },
        "map": [
          "WWIIWWWWWWIIWW",
          "WP..........PW",
          "W....MMMM....W",
          "W.1........3.W",
          "W....CCCC....W",
          "W....CCCC....W",
          "W.2..CCCC..4.W",
          "W............W",
          "W.P........P.W",
          "WWWWWWEEWWWWWW"
        ],
        "spawn": {
          "x": 6,
          "y": 8
        },
        "warps": [
          {
            "x": 6,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          },
          {
            "x": 7,
            "y": 9,
            "toZone": 4,
            "toX": 38,
            "toY": 7,
            "toDir": "down"
          }
        ],
        "structures": [],
        "npcs": [
          {
            "id": "npc_mountshop_mech",
            "name": "Kỹ Sư Độ Xe SGU",
            "x": 6,
            "y": 1,
            "isShop": true,
            "isMountShop": true,
            "spriteCfg": {
              "skin": "#ffe4d0",
              "skinSh": "#eebfa0",
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "cap": "#ef4444",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "boots": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chào tay đua! Muốn lướt quanh bản đồ mở rộng 48×28 siêu nhanh không? Thử ngay Ván Trượt, Xe Đạp, Cân Đẩu Vân hoặc Đĩa Bay Mini nhé!",
            "knowledgeTitle": "Tiệm Phương Tiện 16-Bit",
            "knowledgeHtml": ""
          }
        ],
        "boss": null,
        "wild": null,
        "portal": null
      },
      {
        "id": 95,
        "code": "SGU LAND",
        "name": "Công Viên Giải Trí SGU Land",
        "badgeName": "",
        "isIndoor": false,
        "isParkZone": true,
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "🎡 CÔNG VIÊN GIẢI TRÍ SGU LAND (64x40 SIÊU RỘNG • 14 TRÒ CHƠI!)",
          "crisis": "Khu vui chơi 16-bit mở rộng 64x40 với đầy đủ cảm giác mạnh & giải trí cùng bạn bè: Đu Quay Khổng Lồ, Tàu Cướp Biển, Tàu Lượn Vòng Quanh Công Viên, Ngựa Gỗ Hoàng Gia, Tháp Rơi Tự Do, Xe Điện Đụng, Sàn Disco Audition, Đạp Vịt Thiên Nga, Nhà Ma 16-Bit & Góc Arcade 2 Người Chơi Realtime!",
          "whyWild": "Click hoặc bấm Space vào bất kỳ trò chơi nào! Lái Xe Điện Đụng, nhảy Disco LED, ngồi Tàu Cướp Biển, Tháp Rơi Tự Do, Đạp Vịt hoặc vào Nhà Ma 16-Bit!",
          "whyBoss": "Khu Hội Chợ phía Nam có 7 gian hàng: 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Ném Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P (Cờ Caro • Oẳn Tù Tì)!"
        },
        "theme": {
          "grass": "#86efac",
          "grass2": "#6ee7b7",
          "grassHi": "#bbf7d0",
          "grassSh": "#22c55e",
          "tallDark": "#166534",
          "tallMid": "#22c55e",
          "tallHi": "#86efac",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#ec4899",
          "tree": "#15803d",
          "treeTop": "#22c55e",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#f472b6",
          "skyTop": "#ec4899",
          "skyBot": "#fef08a",
          "ground": "#86efac"
        },
        "map": [
          "################################################################",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..............................................................#",
          "#............F....................F..........F.................#",
          "#..............................................................#",
          "#..............................................................#",
          "#..L.........L..........L.........L..........L........L.....L..#",
          "#..==========================================================..#",
          "#...............==........==........==.......==................#",
          "#.F.............==........==........==.......==.......F........#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~O~~.#",
          "#.F.............============........===========.......F..~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========..........~~~~~.#",
          "#...............============........===========........L.......#",
          "#..==========================================================..#",
          "#...................==................................===......#",
          "#...F...............==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~O~~~~~~~~~~~.==.............L.................L===......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.=====================================......#",
          "#....~~~~~~~~~~~~~~.==................................===......#",
          "#....~~~~~~~~~~~O~~.==................................===......#",
          "#....~~~~~~O~~~~~~~.==................................===......#",
          "#...F~~~~~~~~~~~~~~F==................................===......#",
          "#...................==.............L.................L===......#",
          "#...=========================================================..#",
          "#...=========================================================..#",
          "#..............................===.............................#",
          "#......F......F.......F.......L===L.......F.......F......F.....#",
          "#..............................===.............................#",
          "#.............................L===L............................#",
          "###############################===##############################"
        ],
        "spawn": {
          "x": 32,
          "y": 37
        },
        "portal": null,
        "warps": [
          {
            "x": 31,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 32,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 33,
            "y": 39,
            "toZone": 1,
            "toX": 37,
            "toY": 7,
            "toDir": "down",
            "label": "Ra ZONE 1"
          },
          {
            "x": 31,
            "y": 16,
            "toZone": 93,
            "toX": 10,
            "toY": 11,
            "toDir": "up",
            "label": "Vào SGU Bar Club & Audition"
          },
          {
            "x": 49,
            "y": 15,
            "toZone": 94,
            "toX": 2,
            "toY": 14,
            "toDir": "up",
            "label": "Vào Nhà Ma 16-Bit"
          }
        ],
        "structures": [
          {
            "kind": "ferris_wheel",
            "x": 4,
            "y": 3,
            "w": 8,
            "h": 8
          },
          {
            "kind": "pirate_ship",
            "x": 15,
            "y": 5,
            "w": 6,
            "h": 5
          },
          {
            "kind": "coaster_station",
            "x": 26,
            "y": 3,
            "w": 5,
            "h": 3
          },
          {
            "kind": "carousel",
            "x": 36,
            "y": 4,
            "w": 7,
            "h": 6
          },
          {
            "kind": "drop_tower",
            "x": 48,
            "y": 3,
            "w": 4,
            "h": 7
          },
          {
            "kind": "bumper_arena",
            "x": 3,
            "y": 12,
            "w": 12,
            "h": 7,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 21,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "firework",
            "x": 41,
            "y": 11,
            "w": 2,
            "h": 1
          },
          {
            "kind": "popcorn_cart",
            "x": 19,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "fountain",
            "x": 23,
            "y": 14,
            "w": 2,
            "h": 2
          },
          {
            "kind": "disco_club",
            "x": 29,
            "y": 13,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 16
          },
          {
            "kind": "vending",
            "x": 39,
            "y": 14,
            "w": 1,
            "h": 2
          },
          {
            "kind": "haunted_house",
            "x": 47,
            "y": 12,
            "w": 5,
            "h": 4,
            "doorX": 49,
            "doorY": 15
          },
          {
            "kind": "bench",
            "x": 19,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 24,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 39,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 46,
            "y": 18,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "swan_dock",
            "x": 10,
            "y": 21,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_mole",
            "x": 23,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_claw",
            "x": 31,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_wheel",
            "x": 39,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_shoot",
            "x": 47,
            "y": 23,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_hoops",
            "x": 23,
            "y": 29,
            "w": 3,
            "h": 2
          },
          {
            "kind": "booth_punch",
            "x": 31,
            "y": 29,
            "w": 2,
            "h": 2
          },
          {
            "kind": "booth_arcade",
            "x": 38,
            "y": 29,
            "w": 4,
            "h": 2
          },
          {
            "kind": "firework",
            "x": 48,
            "y": 29,
            "w": 2,
            "h": 1
          }
        ],
        "signText": "🎡 Chào mừng đến SGU LAND 64x40! Phía Bắc: Đu Quay, Tàu Cướp Biển, Tàu Lượn, Ngựa Gỗ, Tháp Rơi Tự Do • Trung Tâm: Xe Điện Đụng, Sàn Disco Audition, Nhà Ma 16-Bit • Tây Nam: Bến Đạp Vịt • Phía Nam: 7 Gian Hàng Hội Chợ & Arcade 2P!",
        "npcs": [
          {
            "id": "npc_park_host",
            "name": "Chú Hề SGU Land",
            "x": 28,
            "y": 35,
            "isShop": false,
            "spriteCfg": {
              "skin": "#fff1f2",
              "skinSh": "#fecdd3",
              "hair": "#ef4444",
              "hairHi": "#fb7185",
              "cap": "#facc15",
              "coat": "#ec4899",
              "coatSh": "#be185d",
              "coatHi": "#f472b6",
              "pants": "#2563eb",
              "boots": "#facc15",
              "accent": "#38bdf8"
            },
            "intro": "Chào mừng tới SGU LAND bản Đại Tiệc 64x40! 🎡 Mới mở thêm 🏴‍☠️ Tàu Cướp Biển, 🗼 Tháp Rơi Tự Do, 🚗 Sân Xe Điện Đụng, 💃 Sàn Disco Audition, 🦢 Đạp Vịt Thiên Nga, 👻 Nhà Ma 16-Bit, 🏀 Bóng Rổ, 🥊 Máy Đấm Đo Lực & 🎮 Arcade 2P đấu Caro/Oẳn Tù Tì chung với đồng đội đó!",
            "knowledgeTitle": "Bản Đồ Đại Tiệc SGU Land (64x40)",
            "knowledgeHtml": "• <strong>Dãy Cảm Giác Mạnh (Bắc):</strong> 🎡 Đu Quay Khổng Lồ, 🏴‍☠️ Tàu Cướp Biển, 🎢 Tàu Lượn Vòng Quanh Công Viên, 🎠 Ngựa Gỗ Hoàng Gia, 🗼 Tháp Rơi Tự Do.<br>• <strong>Quảng Trường Trung Tâm:</strong> 🚗 Sân Xe Điện Đụng (đi thẳng vào lái & đụng bạn bè!), 💃 Sàn Nhảy Disco LED + 🎧 DJ Audition, 👻 Nhà Ma 16-Bit (mê cung đèn pin!), 🍿 Bắp Rang & 🎆 Pháo Hoa.<br>• <strong>Hồ Thiên Nga (Tây Nam):</strong> 🦢 Bến Đạp Vịt Thiên Nga lượn vòng hồ.<br>• <strong>Phố Hội Chợ (Nam):</strong> 🔨 Đập Bug, 🕹️ Gắp Thú, 🎰 Vòng Quay, 🎯 Bắn Bóng, 🏀 Bóng Rổ, 🥊 Đo Lực & 🎮 Arcade 2P (Cờ Caro & Oẳn Tù Tì Realtime!)."
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 94,
        "code": "NHÀ MA",
        "name": "Nhà Ma 16-Bit SGU Land",
        "badgeName": "",
        "isIndoor": true,
        "isHauntedRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "👻 NHÀ MA 16-BIT — MÊ CUNG ĐÈN PIN!",
          "crisis": "Bóng tối bao trùm! Chỉ có vòng ánh sáng đèn pin quanh người bạn và 3 con ma pixel đang lảng vảng hù \"BÙ!\" khắp hành lang!",
          "whyWild": "Tìm lối thoát EXIT màu xanh lá ở góc Đông Bắc (trên cùng bên phải) nhanh nhất có thể để lập Kỷ Lục Thoát Hiểm!",
          "whyBoss": "Hoặc đi xuống cửa EXIT phía Nam (2,15) nếu muốn quay ra SGU Land sớm!"
        },
        "theme": {
          "grass": "#1e1b2e",
          "grass2": "#1e1b2e",
          "grassHi": "#312e81",
          "grassSh": "#0f172a",
          "path": "#26213b",
          "pathBorder": "#581c87",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#f97316",
          "skyTop": "#020617",
          "skyBot": "#1e1b4b",
          "ground": "#1e1b2e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWWWW",
          "WWWWWWWWWWWWWWWWWWWEEW",
          "WWW.....PWWWWW.......W",
          "WWW.WWWWWWWWWW.WWWW..W",
          "WWW............WWWW..W",
          "WWWWWWWWWW.WWW.WWWP..W",
          "WWWWWWWWWW.WWW.WWWW..W",
          "WW.........WWW.WWWWWWW",
          "WW.WWW.WWW.WWW.W....WW",
          "WW.WWW.WWW.WWW.WPWW.WW",
          "WW.WWW.PWW.WWW.WWWW.WW",
          "WW.WWWWWWWWWWW.WWWW.WW",
          "WW..................WW",
          "WW..PWWWWWWWWWWWWWWWWW",
          "WW..WWWWWWWWWWWWWWWWWW",
          "WWEWWWWWWWWWWWWWWWWWWW"
        ],
        "spawn": {
          "x": 2,
          "y": 14
        },
        "portal": null,
        "warps": [
          {
            "x": 19,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 20,
            "y": 1,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Thoát Nhà Ma (Thắng!)",
            "isHauntedWin": true
          },
          {
            "x": 2,
            "y": 15,
            "toZone": 95,
            "toX": 49,
            "toY": 16,
            "toDir": "down",
            "label": "Quay ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "👻 Mê cung Nhà Ma 16-Bit (Random Map mỗi lần vào)! Tìm cửa EXIT góc Đông Bắc để lập kỷ lục!",
        "npcs": [],
        "boss": null,
        "wild": null
      },
      {
        "id": 93,
        "code": "BAR CLUB",
        "name": "SGU Night Club & Audition Bar",
        "badgeName": "",
        "isIndoor": true,
        "isDiscoClubRoom": true,
        "biome": "indoor",
        "particle": "none",
        "story": {
          "chapter": "🪩 SGU NIGHT CLUB & AUDITION BAR (NHẠC CLUB RIÊNG!)",
          "crisis": "Không gian Bar Club 16-bit sống động với DJ SGU đánh nhạc EDM trực tiếp, sàn nhảy LED cầu vồng tự động nhảy theo điệu nhạc và quầy Cocktail Bar!",
          "whyWild": "Bước lên sàn LED giữa phòng để nhảy múa cùng bạn bè, hoặc nói chuyện với DJ SGU để chơi Audition 16-Bit đua top Bảng Xếp Hạng!",
          "whyBoss": "Ghé quầy Bar phía trái gặp Bartender gọi nước Mocktail chill cùng team!"
        },
        "theme": {
          "grass": "#0f0a1e",
          "grass2": "#0f0a1e",
          "grassHi": "#312e81",
          "grassSh": "#020617",
          "path": "#1e1b4b",
          "pathBorder": "#ec4899",
          "tree": "#3b0764",
          "treeTop": "#581c87",
          "water": "#0f172a",
          "waterDeep": "#020617",
          "flower": "#ec4899",
          "skyTop": "#090617",
          "skyBot": "#1e1b4b",
          "ground": "#0f0a1e"
        },
        "map": [
          "WWWWWWWWWWWWWWWWWWWW",
          "WWWWWWS......SWWWWWW",
          "W....WS......SW....W",
          "W.B..WSJJJJJJSW..C.W",
          "W.B............C.C.W",
          "W.B...DDDDDDDD.....W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD...C.W",
          "W.B...DDDDDDDD.....W",
          "W.....DDDDDDDD...C.W",
          "W.C..............C.W",
          "W..................W",
          "W..................W",
          "WWWWWWWWWEWWWWWWWWWW"
        ],
        "spawn": {
          "x": 9,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 9,
            "y": 13,
            "toZone": 95,
            "toX": 31,
            "toY": 17,
            "toDir": "down",
            "label": "Ra SGU Land"
          }
        ],
        "structures": [],
        "signText": "🪩 SGU Night Club & Audition Bar! Nói chuyện với DJ SGU để chơi Audition 16-Bit!",
        "npcs": [
          {
            "id": "npc_club_dj",
            "name": "🎧 DJ SGU Beat",
            "x": 9,
            "y": 2,
            "isShop": false,
            "isClubDj": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#06b6d4",
              "hairHi": "#67e8f9",
              "cap": "#ec4899",
              "coat": "#1e1b4b",
              "coatSh": "#0f172a",
              "coatHi": "#4f46e5",
              "pants": "#0f172a",
              "boots": "#ec4899",
              "accent": "#facc15",
              "glasses": true
            },
            "intro": "YO YO YO!! Chào mừng tới SGU NIGHT CLUB!! 🎧🔥 Lên sàn LED nhảy cực sung hoặc bấm vào bàn DJ để thử tài Audition 16-Bit leo Top Bảng Xếp Hạng nhé!",
            "knowledgeTitle": "SGU Night Club & Audition",
            "knowledgeHtml": "• Bấm vào <strong>🎧 DJ SGU Beat</strong> hoặc <strong>Bàn DJ</strong> để mở máy <strong>Audition 16-Bit</strong> đua Top!<br>• Đứng trên <strong>Sàn Nhảy LED Cầu Vồng</strong> ở giữa để tự động nhảy múa cùng bạn bè!"
          },
          {
            "id": "npc_club_bartender",
            "name": "🍸 Bartender SGU",
            "x": 1,
            "y": 6,
            "isShop": false,
            "isClubBartender": true,
            "spriteCfg": {
              "skin": "#fde0c4",
              "skinSh": "#e7b992",
              "hair": "#17152e",
              "hairHi": "#475569",
              "coat": "#f8fafc",
              "coatSh": "#cbd5e1",
              "coatHi": "#ffffff",
              "pants": "#0f172a",
              "boots": "#17152e",
              "accent": "#f43f5e"
            },
            "intro": "Chào bạn! 🍸 Hôm nay team SGU HRM muốn gọi ly Mocktail Neon hay Nước Chanh Dây miễn phí để chill nhạc Club nào?",
            "knowledgeTitle": "Quầy Bar SGU Club",
            "knowledgeHtml": "• Quầy Bar phục vụ <strong>Mocktail Neon 0 độ cồn</strong> miễn phí cổ vũ tinh thần bảo vệ đồ án Tuần 15!"
          }
        ],
        "boss": null,
        "wild": null
      },
      {
        "id": 1,
        "code": "ZONE 1",
        "name": "Làng Geofence GPS & Wi-Fi CIDR",
        "badgeName": "📍 Geofence",
        "biome": "village",
        "particle": "petal",
        "story": {
          "chapter": "CHƯƠNG 1 (KIÊN) • CHỐNG ĐIỂM DANH HỘ BẰNG GPS, NONCE & CIDR",
          "crisis": "Nhân viên ngồi quán cà phê gửi tọa độ GPS giả, dùng lại ảnh selfie cũ hoặc giả mạo header X-Forwarded-For để check-in hộ đồng nghiệp là lỗ hổng chí mạng của chuỗi bán lẻ!",
          "whyWild": "Hoàn thành 5/5 thử thách về Haversine, độ tươi GPS -15..120s, ảnh JWT photo_nonce dùng 1 lần, AtomicSession và kiểm tra socket IP theo CIDR.",
          "whyBoss": "Hạ Bóng Ma Fake GPS để chứng minh hàng rào xác thực điểm danh đa tầng bất khả xâm phạm!"
        },
        "signText": "📍 Làng Geofence (Kiên): Gặp Kỹ Sư GPS & Mạng CIDR, hoàn thành 5/5 thử thách bụi cỏ để mở Cổng Boss!",
        "npcs": [
          {
            "id": "k_npc_1_1",
            "name": "Kỹ Sư Mobile GPS",
            "x": 10,
            "y": 7,
            "spriteCfg": {
              "hair": "#e2e8f0",
              "hairHi": "#fff",
              "coat": "#ea580c",
              "coatSh": "#9a3412",
              "coatHi": "#fb923c",
              "pants": "#1e293b",
              "accent": "#fef08a",
              "glasses": true
            },
            "intro": "Chào Kiên! Chú ý bán kính mặc định trong mobile_store_geofences là 150m (10..5000m), độ tươi GPS -15..120s và ảnh JPEG ký JWT photo_nonce nhé!",
            "knowledgeTitle": "Haversine Geofence, Photo Nonce & AtomicSession",
            "knowledgeHtml": "• Xem <code>kien_geofence</code>: Haversine (<code>R=6,371,000m</code>) đòi hỏi <code>distance &lt;= radius</code> VÀ <code>accuracy &lt;= min(100, radius)</code>.<br>• Ảnh kiểm tra magic bytes JPEG (<code>\\xff\\xd8\\xff</code> ≤ 5MB), gắn <code>photo_nonce</code> dùng 1 lần chống gửi lại ảnh cũ.<br>• <code>AtomicSession</code> bảo đảm ghi bảng <code>attendances</code> và <code>mobile_attendance_proofs</code> cùng commit nguyên tử!"
          },
          {
            "id": "k_npc_1_2",
            "name": "Đội Trưởng Mạng CIDR",
            "x": 14,
            "y": 16,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#38bdf8",
              "pants": "#1e293b",
              "accent": "#fff"
            },
            "intro": "Chấm công Web kiểm tra dải CIDR trong store_web_attendance_networks từ IP socket thật — tuyệt đối không tin raw X-Forwarded-For!",
            "knowledgeTitle": "store_web_attendance_networks (CIDR Allowlist)",
            "knowledgeHtml": "• Tối đa 10 dải CIDR/cửa hàng; nếu cửa hàng chưa cấu hình thì cho phép mở mặc định.<br>• Unwrap địa chỉ IPv4-mapped IPv6 từ <code>request.client.host</code> để so khớp bằng <code>ipaddress.ip_network</code>."
          },
          {
            "id": "k_npc_1_shop",
            "name": "Chị Chủ Trà Sữa",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Ghé mua Trà Sữa trước khi săn bug GPS nhé Kiên!"
          }
        ],
        "wild": {
          "name": "Quái Geofence & Mạng",
          "species": [
            {
              "name": "Slime Fake GPS",
              "sprite": "bug_slime",
              "tag": "Phổ biến"
            },
            {
              "name": "Dơi Dùng Lại Ảnh Cũ",
              "sprite": "pool_bat",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Cóc Giả Mạo XFF",
              "sprite": "cors_toad",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw1_1",
              "type": "quiz",
              "q": "Trong mobile_attendance.py, ngoài việc khoảng cách Haversine <= radius_meters, hai điều kiện GPS nào nữa bắt buộc phải đạt?",
              "opts": [
                "Thiết bị phải bật Bluetooth đồng thời và đang cắm sạc pin trên 50%",
                "Độ chính xác accuracy_meters <= min(100, radius_meters) và thời điểm lấy GPS tươi trong khoảng -15 đến 120 giây",
                "Tọa độ phải khớp chính xác tới 6 chữ số thập phân với tâm cửa hàng và tốc độ di chuyển bằng 0",
                "Điện thoại bắt buộc phải kết nối mạng 5G của nhà mạng nội địa và tắt chế độ tiết kiệm pin"
              ],
              "ans": 1,
              "exp": "Chặn đứng GPS trôi sai số lớn và chặn gửi lại tọa độ đã lưu cache từ 1 tiếng trước!",
              "coach": "Mở <code>kien_geofence</code>: 3 điều kiện GPS song song: (1) <code>distance &lt;= radius</code>, (2) <code>accuracy &lt;= min(100, radius)</code>, (3) <code>-15 &lt;= now - captured_at &lt;= 120s</code>!"
            },
            {
              "id": "kw1_2",
              "type": "quiz",
              "q": "Cơ chế nào trong mobile_attendance.py ngăn nhân viên lưu 1 tấm ảnh selfie hôm nay rồi dùng lại để check-in cho nhiều ngày sau?",
              "opts": [
                "Ảnh chụp phải qua bước kiểm tra JPEG magic bytes (\\xff\\xd8\\xff), ký HS256 JWT hạn 600s kèm photo_nonce UNIQUE dùng duy nhất 1 lần",
                "Hệ thống tự động xóa toàn bộ thư viện ảnh trong điện thoại của nhân viên sau khi check-in xong",
                "Chỉ cho phép tải lên ảnh đen trắng có dung lượng nhỏ hơn 50KB",
                "So sánh kích thước pixel của ảnh mới phải khác hoàn toàn so với 10 ảnh trước đó"
              ],
              "ans": 0,
              "exp": "Thiết kế chống Replay Attack siêu chắc tay bằng JWT + Nonce UNIQUE ở DB!",
              "coach": "Nhớ chuỗi chống replay ảnh trong <code>mobile_attendance.py</code>: kiểm JPEG magic bytes → upload Cloudinary <code>authenticated</code> → ký JWT 600s có <code>nonce</code> → lưu cột <code>photo_nonce UNIQUE</code>!"
            },
            {
              "id": "kw1_3",
              "type": "quiz",
              "q": "Khi kiểm tra mạng Wi-Fi cửa hàng qua store_web_attendance_networks cho chấm công Web, vì sao attendances.py không tin trực tiếp header X-Forwarded-For từ client?",
              "opts": [
                "Vì trình duyệt không bao giờ gửi header X-Forwarded-For trên kết nối HTTPS",
                "Vì kẻ gian có thể dễ dàng tự chèn giả header X-Forwarded-For bằng Postman/extension để vượt qua dải CIDR cửa hàng",
                "Vì thư viện ipaddress của Python chỉ đọc được địa chỉ MAC vật lý chứ không đọc được IPv4",
                "Vì header này chỉ hỗ trợ định dạng IPv6 còn cửa hàng dùng IPv4"
              ],
              "ans": 1,
              "exp": "Chuẩn bảo mật mạng Web! Chỉ dùng observed socket IP đã unwrap IPv4-mapped IPv6.",
              "coach": "Trong <code>attendances.py</code>, <code>require_store_web_network()</code> đọc socket IP (<code>request.client.host</code>) để so với <code>store_web_attendance_networks</code>, tuyệt đối không tin raw header do client tự gửi!"
            },
            {
              "id": "kw1_4",
              "type": "quiz",
              "q": "Lớp AtomicSession trong mobile_attendance.py và ràng buộc UNIQUE(employee_id, request_id) giải quyết đồng thời hai vấn đề nào?",
              "opts": [
                "Ghi dữ liệu chấm công + bằng chứng ảnh/GPS nguyên tử (cùng thành công hoặc cùng hủy) và đảm bảo idempotency khi mạng lag gửi lặp request",
                "Tự động tăng bán kính Geofence lên 500m mỗi khi nhân viên mất sóng GPS trong tầng hầm",
                "Tự động chuyển ngôn ngữ ứng dụng di động sang tiếng Anh khi người dùng ở nước ngoài",
                "Cho phép một nhân viên check-in đồng thời cho hai cửa hàng khác nhau trong cùng một phút"
              ],
              "ans": 0,
              "exp": "Chuẩn kỹ thuật Mobile Backend! Chống mất bằng chứng và chống tạo 2 lượt check-in khi người dùng bấm đúp lúc mạng yếu.",
              "coach": "Ghi nhớ cặp bài trùng trong <code>kien_geofence</code>: <code>AtomicSession</code> (tính nguyên tử) + <code>UNIQUE(employee_id, request_id)</code> (idempotency chống double-submit)!"
            },
            {
              "id": "kw1_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền bán kính Trái Đất (mét) trong Haversine và cột chống dùng lại ảnh trong mobile_attendance_proofs!",
              "code": "return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))\n-- Bảng mobile_attendance_proofs: photo_nonce UUID NOT NULL UNIQUE",
              "blanks": [
                "6371000",
                "photo_nonce"
              ],
              "exp": "Chuẩn xác từng con số! Sẵn sàng hạ Boss Geofence!",
              "coach": "Xem lại <code>kien_geofence</code>: bán kính Trái Đất <code>6371000</code> mét và cột <code>photo_nonce</code>!"
            },
            {
              "id": "kw1_6",
              "type": "quiz",
              "q": "Trên Supabase LIVE, View v_attendance_photo_proof_monitor và hai hàm PostgreSQL fn_calculate_haversine_distance / fn_verify_store_geofence dùng để làm gì?",
              "opts": [
                "View nối attendance_photo_proofs, employees và stores để giám sát khoảng cách GPS/bán kính/ảnh/thiết bị; 2 hàm DB tính Haversine và xác thực Geofence trực tiếp trong PostgreSQL",
                "Chỉ dùng để vẽ bản đồ thời tiết tại cửa hàng trên giao diện đăng nhập",
                "Tự động xóa toàn bộ ảnh chấm công cũ hơn 24 giờ khỏi Cloudinary",
                "Chuyển đổi địa chỉ IP Wi-Fi sang tọa độ GPS kinh độ/vĩ độ"
              ],
              "ans": 0,
              "exp": "Rất chuẩn Supabase LIVE! Nắm rõ cả View giám sát lẫn hàm địa lý ở tầng Database.",
              "coach": "Khi cô kiểm tra Views/Functions trên Supabase, chỉ thẳng vào View <code>v_attendance_photo_proof_monitor</code> và 2 hàm <code>fn_calculate_haversine_distance</code>, <code>fn_verify_store_geofence</code>!"
            },
            {
              "id": "kw1_7",
              "type": "quiz",
              "q": "Trong phân hệ Cửa hàng & Điểm danh của Kiên, nhóm tích hợp công nghệ/API nào để tìm địa chỉ lấy tọa độ GPS và kiểm tra mạng Wi-Fi cửa hàng?",
              "opts": [
                "Tích hợp TrackAsia Map API (/stores/poi-search) lấy tọa độ Lat/Lng + công thức Haversine (Mobile) và thư viện ipaddress đối chiếu dải CIDR từ socket IP thật (Web)",
                "Dùng Google Sheets để nhân viên tự gõ tọa độ GPS bằng tay mỗi sáng",
                "Dùng kết nối Bluetooth tầm gần giữa điện thoại nhân viên với máy in hóa đơn",
                "Kiểm tra tên mạng Wi-Fi SSID do trình duyệt web tự gửi lên mà không cần kiểm tra IP"
              ],
              "ans": 0,
              "exp": "Trả lời rõ ràng đúng bộ công nghệ cốt lõi: TrackAsia Map API + Haversine + Python ipaddress CIDR!",
              "coach": "Câu tủ về công nghệ phần Kiên: Bản đồ/POI = <strong>TrackAsia Map API</strong>; Khoảng cách GPS = <strong>Haversine</strong> (bán kính mặc định 150m); Mạng Web = <strong>Python <code>ipaddress</code></strong> đối chiếu <code>store_web_attendance_networks</code>!"
            }
          ]
        },
        "boss": {
          "name": "Bóng Ma Fake GPS",
          "sprite": "ghost",
          "x": 30,
          "y": 13,
          "rewardCoins": 90,
          "rewardXp": 110,
          "taunt": "Hù! Ta sẽ bấm check-in 3 lần lúc mạng lag và gửi ảnh cũ kèm tọa độ cách cửa hàng 2 cây số!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Nếu nhân viên bấm Check-in Mobile ở vị trí ngoài bán kính Geofence (valid = False), hệ thống ghi gì vào database trước khi trả mã lỗi 422?",
              "opts": [
                "Không ghi bất kỳ dấu vết nào xuống database để tránh làm đầy dung lượng ổ cứng",
                "Vẫn lưu bằng chứng vào mobile_attendance_proofs với verification_status = REJECTED_GPS_OUT_OF_RANGE và attendance_id = NULL để phục vụ kiểm tra",
                "Vẫn tạo lượt check-in bình thường trong attendances nhưng đánh dấu trừ 50.000đ tiền phạt",
                "Khóa ngay lập tức tài khoản đăng nhập của nhân viên trong bảng users"
              ],
              "ans": 1,
              "exp": "Tuyệt vời! Lưu cả bằng chứng từ chối giúp HR đối chất minh bạch khi nhân viên khiếu nại!",
              "coach": "Xem trực tiếp snippet <code>kien_geofence</code>: kể cả khi <code>valid = False</code>, hệ thống vẫn lưu bản ghi <code>REJECTED_GPS_OUT_OF_RANGE</code> rồi mới raise <code>422</code>!"
            },
            {
              "type": "typing",
              "lang": "Python",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 5 dòng): Gõ hàm distance_meters (Haversine) tính khoảng cách giữa 2 tọa độ GPS!",
              "code": "def distance_meters(lat1, lon1, lat2, lon2):\n    p1, p2 = math.radians(lat1), math.radians(lat2)\n    a = math.sin((p2 - p1) / 2)**2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(lon2 - lon1) / 2)**2\n    return 6371000 * 2 * math.asin(math.sqrt(min(1, max(0, a))))",
              "mustHave": [
                "radians",
                "sin",
                "cos",
                "6371000",
                "asin"
              ],
              "hint": "Chuyển radians, tính a = sin((p2-p1)/2)**2 + cos(p1)*cos(p2)*sin(radians(lon2-lon1)/2)**2 rồi trả 6371000 * 2 * asin(sqrt(...))",
              "exp": "Hạ gục Bóng Ma Fake GPS! Mở khóa Zone 2 — Phân Ca & Snapshot Bất Biến!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#74c668",
          "grass2": "#68ba5d",
          "grassHi": "#a7e883",
          "grassSh": "#4a9345",
          "tallDark": "#14532d",
          "tallMid": "#16a34a",
          "tallHi": "#86efac",
          "path": "#f5dfa9",
          "pathAlt": "#e8cb8a",
          "pathHi": "#fef9e7",
          "pathBorder": "#c29958",
          "tree": "#1d6f42",
          "treeTop": "#34a853",
          "treeHi": "#86efac",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fb7185",
          "skyTop": "#38bdf8",
          "skyBot": "#e0f2fe",
          "ground": "#68ba5d"
        },
        "map": [
          "################################################################",
          "#....F.........F..........F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#....................................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..................................................============#",
          "#....................................F..~~~~.......=......F...=#",
          "#.......................................~O~~.L.....=..~~~~....=#",
          "#..L...=..T......==........=====...=....~~~~.......=..~O~~.L..=#",
          "#......======================================..=====..~~~~....=#",
          "#..F...=........===........=..\"\"\"\"\"=..~~~~=.=......=..........=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=..\"\"\"\"\"=..~O~~=.=......=..\"\"\"\"....=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "#..\"\"\".=..\"\"\"\"..===..\"\"\"\"..=.......=..L...=.=......=..\"\"\"\"....=#",
          "#..----=--------===--------=.......=........=......=......L...=#",
          "#..F...=====================.......============================G",
          "#......=........===........=..............=........=..........=#",
          "#..~~~~=..F.....===..\"\"\"\"..=..L..F...F....=........=..F.......=#",
          "#..~O~~=........===..\"\"\"\"..=.........\"\"\"\".=..F.....=..........=#",
          "#..~~~O=..L.....===..\"\"\"\"..=..\"\"\"\"\"..\"\"\"\".=........=..L.......=#",
          "#..~~~~=..\"\"\"\"..===........=..\"\"\"\"\"..\"\"\"\".=..L.....=..........=#",
          "#..F...=..\"\"\"\"..=========..=..\"\"\"\"\".......=........=..........=#",
          "#......=....F..............=....F....L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 7,
          "y": 7
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 7,
            "y": 5,
            "toZone": 0,
            "toX": 6,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Nhà Của Thông"
          },
          {
            "x": 31,
            "y": 5,
            "toZone": 99,
            "toX": 7,
            "toY": 9,
            "toDir": "up",
            "label": "Vào Phòng Thi Thử"
          },
          {
            "x": 37,
            "y": 6,
            "toZone": 95,
            "toX": 32,
            "toY": 37,
            "toDir": "up",
            "label": "Vào Công Viên SGU Land"
          }
        ],
        "structures": [
          {
            "kind": "house_home",
            "x": 5,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 7,
            "doorY": 5
          },
          {
            "kind": "lab_sgu",
            "x": 14,
            "y": 2,
            "w": 6,
            "h": 4
          },
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "exam_hall",
            "x": 29,
            "y": 2,
            "w": 5,
            "h": 4,
            "doorX": 31,
            "doorY": 5
          },
          {
            "kind": "park_gate",
            "x": 35,
            "y": 4,
            "w": 4,
            "h": 3,
            "doorX": 37,
            "doorY": 6
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 21,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          }
        ]
      },
      {
        "id": 2,
        "code": "ZONE 2",
        "name": "Hang Động Phân Ca & Snapshot",
        "badgeName": "📅 Phân Ca",
        "biome": "cave",
        "particle": "crystal",
        "story": {
          "chapter": "CHƯƠNG 2 (KIÊN) • PHÂN CA CHUẨN BLLĐ 2019 & JSONB SNAPSHOT",
          "crisis": "Cửa hàng trưởng thường hay điều chỉnh lịch ca đột xuất. Nếu không đóng băng Snapshot ca trực lúc Check-in và chặn sửa lịch đã chấm công, mọi dữ liệu đi muộn/tiền phạt trong quá khứ sẽ sai dây chuyền!",
          "whyWild": "Hoàn thành 5/5 thử thách về attendances.attendance_context JSONB, lỗi 409 SCHEDULE_REFERENCED, luật tuần 6 ngày / 48 giờ và partial unique index.",
          "whyBoss": "Hạ Quái Vật Sửa Lịch Quá Khứ để bảo vệ tính bất biến của dữ liệu chấm công!"
        },
        "signText": "📅 Hang Phân Ca & Snapshot (Kiên): Nắm chắc attendance_context JSONB (không phải bảng riêng!) và luật 6 ngày/48h, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "k_npc_2_1",
            "name": "Thợ Mỏ Snapshot JSONB",
            "x": 12,
            "y": 5,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#6366f1",
              "coat": "#7c3aed",
              "coatSh": "#5b21b6",
              "coatHi": "#a78bfa",
              "pants": "#1e293b",
              "accent": "#fde047"
            },
            "intro": "Cảnh báo lệch README cũ nhé: code LIVE lưu Snapshot ngay trong cột attendances.attendance_context JSONB (không tách bảng attendance_schedule_snapshots)!",
            "knowledgeTitle": "attendance_context JSONB & Khóa 409 SCHEDULE_REFERENCED",
            "knowledgeHtml": "• Xem <code>kien_schedule</code>: cột <code>attendances.attendance_context</code> lưu <code>planned</code>, <code>actual</code>, <code>schedule_status</code>, <code>hr_review</code>, <code>audit_history</code>.<br>• <code>PUT /work-schedules/{id}</code> trả <code>409 SCHEDULE_REFERENCED</code> nếu đã có lượt chấm công trỏ snapshot tới lịch đó!"
          },
          {
            "id": "k_npc_2_2",
            "name": "Giám Sát BLLĐ 2019",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#f8fafc",
              "hairHi": "#fff",
              "coat": "#db2777",
              "coatSh": "#9d174d",
              "coatHi": "#f472b6",
              "pants": "#312e81",
              "accent": "#38bdf8",
              "glasses": true
            },
            "intro": "Nhớ 2 chốt luật Điều 105 BLLĐ 2019 khi xếp ca tuần và partial unique index cho phép hủy ca cũ nhé!",
            "knowledgeTitle": "Luật Tuần 6 Ngày / 48 Giờ & Partial Unique Index",
            "knowledgeHtml": "• Chặn xếp &gt; <strong>6 ngày/tuần</strong> (<code>WEEKLY_DAY_OFF_REQUIRED</code>) và &gt; <strong>48 giờ thường/tuần</strong> (<code>WEEKLY_HOURS_OVER_48</code>).<br>• <code>work_schedules_active_assignment</code> là partial unique index <code>WHERE cancelled_at IS NULL</code> + lưu lịch sử vào <code>work_schedule_audits</code>."
          }
        ],
        "wild": {
          "name": "Quái Phân Ca",
          "species": [
            {
              "name": "Tiểu Quỷ Sửa Ca Cũ",
              "sprite": "null_imp",
              "tag": "Phổ biến"
            },
            {
              "name": "Bọ Quá 48 Giờ Tuần",
              "sprite": "dup_beetle",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Golem Trùng Ca Hủy",
              "sprite": "shard_golem",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw2_1",
              "type": "quiz",
              "q": "Trong database LIVE của TechZone HRM, bản chụp bất biến ca trực lúc nhân viên Check-in được lưu ở đâu?",
              "opts": [
                "Lưu trong một bảng riêng có tên attendance_schedule_snapshots tách biệt hoàn toàn với bảng attendances",
                "Lưu trực tiếp trong cột JSONB attendances.attendance_context (chứa planned, actual, schedule_status, hr_review)",
                "Lưu tạm vào bộ nhớ localStorage của trình duyệt web rồi gửi lên khi tính lương cuối tháng",
                "Không lưu snapshot mà mỗi lần tính lương sẽ truy vấn ngược lại bảng work_schedules"
              ],
              "ans": 1,
              "exp": "Chính xác 100% theo code LIVE! Không bị sập bẫy README cũ.",
              "coach": "Cực kỳ quan trọng: README cũ từng ghi bảng <code>attendance_schedule_snapshots</code> nhưng code LIVE thực tế dùng cột <code>attendances.attendance_context JSONB</code>! Xem <code>kien_schedule</code>!"
            },
            {
              "id": "kw2_2",
              "type": "quiz",
              "q": "Điều gì xảy ra nếu Cửa hàng trưởng gọi PUT /api/v1/work-schedules/{id} để sửa một lịch ca đã có nhân viên Check-in tham chiếu tới?",
              "opts": [
                "Hệ thống cho sửa bình thường và tự động tính lại toàn bộ tiền phạt đi muộn của nhân viên đó",
                "API từ chối bằng mã lỗi 409 SCHEDULE_REFERENCED vì snapshot trong attendance_context đã tham chiếu tới schedule_id này",
                "Hệ thống tự động xóa lượt chấm công của nhân viên để giữ lịch ca mới",
                "Hệ thống chỉ hiện cảnh báo vàng nhưng vẫn ghi đè khung giờ mới lên bản ghi cũ"
              ],
              "ans": 1,
              "exp": "Bảo vệ lịch sử phân ca và chấm công cực chặt!",
              "coach": "Nhớ mã lỗi <code>409 SCHEDULE_REFERENCED</code> trong <code>work_schedules.py</code> — bảo vệ bất biến mọi ca đã có phát sinh chấm công!"
            },
            {
              "id": "kw2_3",
              "type": "quiz",
              "q": "Theo Điều 105 BLLĐ 2019 cài đặt trong schedule_rules.py, hai ngưỡng giới hạn xếp ca hàng tuần (Thứ 2 – Chủ Nhật) là gì?",
              "opts": [
                "Tối đa 5 ngày làm việc và không quá 35 giờ thường mỗi tuần",
                "Tối đa 6 ngày làm việc (WEEKLY_DAY_OFF_REQUIRED) và không quá 48.0 giờ thường mỗi tuần (WEEKLY_HOURS_OVER_48)",
                "Cho phép xếp đủ 7 ngày/tuần miễn là tổng số giờ không vượt quá 60 giờ",
                "Không giới hạn số ngày hay số giờ xếp ca, chỉ giới hạn tối đa 2 ca trong cùng 1 ngày"
              ],
              "ans": 1,
              "exp": "Đúng chuẩn pháp luật lao động Việt Nam!",
              "coach": "Ghi nhớ 2 mã lỗi luật lao động: <code>WEEKLY_DAY_OFF_REQUIRED</code> (≤ 6 ngày/tuần) và <code>WEEKLY_HOURS_OVER_48</code> (≤ 48 giờ thường/tuần)!"
            },
            {
              "id": "kw2_4",
              "type": "quiz",
              "q": "Vì sao bảng work_schedules dùng partial unique index WHERE cancelled_at IS NULL thay vì ràng buộc UNIQUE toàn bảng?",
              "opts": [
                "Để cho phép một nhân viên cùng lúc làm hai ca trùng giờ nhau trong cùng một ngày",
                "Để khi hủy mềm một ca cũ (đặt cancelled_at), vẫn lưu lại lịch sử ca đã hủy mà không chặn việc xếp lại ca mới hợp lệ",
                "Vì PostgreSQL không hỗ trợ đánh index trên cột kiểu DATE",
                "Để tự động xóa vĩnh viễn các ca làm việc của tuần trước ra khỏi bảng work_schedules"
              ],
              "ans": 1,
              "exp": "Thiết kế partial unique index cực kỳ chuẩn mực của PostgreSQL!",
              "coach": "Xem <code>kien_schedule</code>: <code>CREATE UNIQUE INDEX work_schedules_active_assignment ON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL</code>!"
            },
            {
              "id": "kw2_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên cột JSONB lưu snapshot chấm công và điều kiện partial index của work_schedules!",
              "code": "ALTER TABLE attendances ADD COLUMN IF NOT EXISTS attendance_context JSONB;\nCREATE UNIQUE INDEX work_schedules_active_assignment\nON work_schedules(employee_id, work_date, shift_id) WHERE cancelled_at IS NULL;",
              "blanks": [
                "attendance_context",
                "cancelled_at"
              ],
              "exp": "Chuẩn xác tuyệt đối!",
              "coach": "Xem lại <code>kien_schedule</code>: cột <code>attendance_context</code> và điều kiện <code>cancelled_at IS NULL</code>!"
            },
            {
              "id": "kw2_6",
              "type": "quiz",
              "q": "Trong endpoints/fixed_schedules.py (bảng fixed_schedule_rules — 62 quy tắc live), quy tắc phân ca cố định tự sinh lịch như thế nào và chặn xung đột ra sao?",
              "opts": [
                "Mỗi nhân viên tối đa 1 ca cố định đang mở (stopped_at IS NULL), mặc định weekdays=\"1,2,3,4,5,6\", materialize() sinh lịch trong cửa sổ HORIZON_DAYS=90 ngày và báo 409 hủy lưu nếu trùng lịch sẵn có",
                "Cho phép tạo không giới hạn số ca cố định chồng lên nhau trong cùng một khung giờ và không ghi lịch sử kiểm toán",
                "Chỉ sinh lịch duy nhất cho ngày hôm sau và bắt quản lý bấm tạo lại mỗi sáng",
                "Tự động xóa toàn bộ đơn nghỉ phép đã duyệt của nhân viên để nhường chỗ cho ca cố định"
              ],
              "ans": 0,
              "exp": "Rất chắc tay về phân hệ Phân ca cố định (fixed_schedules.py + PersonalSchedulesPage.tsx)!",
              "coach": "Mở <code>endpoints/fixed_schedules.py</code>: nhớ <code>HORIZON_DAYS = 90</code>, mặc định <code>weekdays = \"1,2,3,4,5,6\"</code>, khóa 1 rule đang chạy/NV, gọi <code>materialize()</code> và ghi <code>fixed_schedule_audits</code>!"
            }
          ]
        },
        "boss": {
          "name": "Quái Vật Sửa Lịch Quá Khứ",
          "sprite": "dbmonster",
          "x": 30,
          "y": 13,
          "rewardCoins": 100,
          "rewardXp": 120,
          "taunt": "Grr! Ta sẽ sửa ca sáng 08:00 thành 09:00 sau khi nhân viên đã check-in để xóa sạch lỗi đi muộn!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trong bảng work_schedules, với ca làm việc qua đêm (ví dụ 22:00 – 06:00, tức end_time <= start_time), mốc thời gian ends_at được tính thế nào?",
              "opts": [
                "Giữ nguyên cùng ngày work_date nên ends_at nhỏ hơn starts_at",
                "Tự động cộng thêm INTERVAL '1 day' theo múi giờ Asia/Ho_Chi_Minh để ends_at rơi sang sáng ngày hôm sau",
                "Tách tự động thành 2 dòng lịch riêng biệt ở hai ngày liên tiếp",
                "Không hỗ trợ ca qua đêm và báo lỗi ngay khi lưu ca"
              ],
              "ans": 1,
              "exp": "Xử lý timezone & ca qua đêm cực chuẩn!",
              "coach": "Xem snippet <code>kien_schedule</code>: <code>CASE WHEN s.end_time &lt;= s.start_time THEN interval '1 day' ELSE interval '0' END</code> theo <code>Asia/Ho_Chi_Minh</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL lấy lịch phân ca còn hiệu lực (cancelled_at IS NULL) của chi nhánh :sid trong khoảng ngày :d1 đến :d2!",
              "code": "SELECT w.work_date, e.full_name, s.shift_name, s.start_time, s.end_time\nFROM work_schedules w\nJOIN employees e ON w.employee_id = e.employee_id\nJOIN work_shifts s ON w.shift_id = s.shift_id\nWHERE w.store_id = :sid AND w.cancelled_at IS NULL\n  AND w.work_date BETWEEN :d1 AND :d2 ORDER BY w.work_date, s.start_time;",
              "mustHave": [
                "work_schedules",
                "cancelled_at",
                "BETWEEN",
                "ORDER BY"
              ],
              "hint": "JOIN employees và work_shifts, lọc store_id = :sid AND cancelled_at IS NULL AND work_date BETWEEN :d1 AND :d2",
              "exp": "Hạ gục Quái Vật Sửa Lịch Quá Khứ! Mở khóa Zone 3 — Logic Chấm Công & Phạt Đi Muộn!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#c4b5fd",
          "grass2": "#b7a4f7",
          "grassHi": "#e9d5ff",
          "grassSh": "#8b5cf6",
          "tallDark": "#4c1d95",
          "tallMid": "#7c3aed",
          "tallHi": "#ddd6fe",
          "path": "#fef08a",
          "pathAlt": "#fde047",
          "pathHi": "#fefce8",
          "pathBorder": "#a855f7",
          "tree": "#4c1d95",
          "treeTop": "#7c3aed",
          "treeHi": "#d8b4fe",
          "water": "#ec4899",
          "waterDeep": "#9d174d",
          "flower": "#38bdf8",
          "skyTop": "#4c1d95",
          "skyBot": "#c4b5fd",
          "ground": "#a78bfa"
        },
        "map": [
          "################################################################",
          "#~~~....F....\"\"\"\"\"\"....L....F....~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~O.........\"\"\"\"\"\"..............~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~...L..=============..F.......~~................============#",
          "#.........=...........=.....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T.....=....F......=.....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..=======.....===....=.....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=...........===....======.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\".....===.........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\"..=========..L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\"..=.......=......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============........========.......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..FF...=..............=........=......=......L...=#",
          "#..L..~~~~..=.......===========================================G",
          "#.....~O~~..=========.....................=........=..........=#",
          "#.....~~~~.....===.....\"\"\"\"\"\"........F....=........=..F.......=#",
          "#..\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L.....\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F...===.....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\"......===...................\"\"\"\".=..L.....=..........=#",
          "#......L..=============....F..............=........=..........=#",
          "#~~~...........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 1,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 1"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 98,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Pet Shop"
          }
        ],
        "structures": [
          {
            "kind": "shop_pet",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 3,
        "code": "ZONE 3",
        "name": "Pháo Đài Chấm Công & Giờ Ca",
        "badgeName": "⏱️ Chấm Công",
        "biome": "cyber",
        "particle": "cyber",
        "story": {
          "chapter": "CHƯƠNG 3 (KIÊN) • ĐI MUỘN 15P01S, COOLDOWN 60S & TIẾN HÓA GIỜ CA",
          "crisis": "Một nhân viên đi trễ 15 phút 01 giây có bị phạt 50.000đ không? Quên check-out mở phiên quá 24 giờ thì sao? Và cơ chế làm bù (make-up time) đã thay đổi thế nào ở phiên bản LIVE?",
          "whyWild": "Hoàn thành 5/5 thử thách về ceil() 15m01s, COOLDOWN_SECONDS=60, MAX_SESSION_HOURS=24 và quy tắc giao thoa khung ca cố định.",
          "whyBoss": "Đánh bại Hacker Quên Check-Out để nắm chắc mọi ca biên trong attendance.py!"
        },
        "signText": "⏱️ Pháo Đài Chấm Công (Kiên): Nắm chắc ceil() 15m01s, giới hạn 24h & giờ ca cố định, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "k_npc_3_1",
            "name": "Đội Trưởng attendance.py",
            "x": 9,
            "y": 4,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#475569",
              "cap": "#1d4ed8",
              "coat": "#1e40af",
              "coatSh": "#1e3a8a",
              "coatHi": "#3b82f6",
              "pants": "#0f172a",
              "accent": "#facc15"
            },
            "intro": "Chú ý chi tiết tinh tế trong late_minutes(): dùng hàm ceil() để 15 phút 01 giây thành 16 phút và tính phạt 50.000đ!",
            "knowledgeTitle": "15m01s, Cooldown 60s & Giới Hạn Phiên 24 Giờ",
            "knowledgeHtml": "• Xem <code>kien_attendance</code>: <code>late_minutes = max(0, ceil((now - shift_start) / 60))</code> → 15m01s = 16p (&gt; 15p → <code>LATE</code>, phạt 50.000đ).<br>• <code>COOLDOWN_SECONDS = 60</code> chống bấm nhầm liên tục; <code>MAX_SESSION_HOURS = 24.0</code> (vượt 24h đặt <code>overtime_hours = 0</code>)."
          },
          {
            "id": "k_npc_3_2",
            "name": "Kỹ Sư Fixed-Shift",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#6d28d9",
              "hairHi": "#c084fc",
              "coat": "#581c87",
              "coatSh": "#3b0764",
              "coatHi": "#9333ea",
              "pants": "#0f172a",
              "accent": "#4ade80",
              "glasses": true
            },
            "intro": "Nhớ quy tắc tính giờ công hiện hành: chỉ tính giao thoa trong khung ca cố định, không cho ở lại sau ca bù giờ đi trễ nhé!",
            "knowledgeTitle": "Quy Tắc Giao Thoa Khung Ca Cố Định",
            "knowledgeHtml": "• Giờ công chính chỉ tính phần giao thoa trong khung ca <code>[shift_start, shift_end]</code>.<br>• Ngưỡng ân hạn 15 phút chỉ miễn phạt 50.000đ, không cộng khống giờ công chính; giờ ở lại ngoài ca không bù cho đi trễ!"
          }
        ],
        "wild": {
          "name": "Quái Chấm Công",
          "species": [
            {
              "name": "Ma Trơi 15 Phút 01 Giây",
              "sprite": "token_wisp",
              "tag": "Phổ biến"
            },
            {
              "name": "Nhện Phiên Mở 30 Giờ",
              "sprite": "brute_spider",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Drone Bấm Đúp 10 Giây",
              "sprite": "bypass_drone",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw3_1",
              "type": "quiz",
              "q": "Trong core/attendance.py, nhân viên vào ca lúc 08:15:01 (trễ 15 phút 01 giây so với 08:00:00) thì late_minutes trả về bao nhiêu và có bị tính LATE không?",
              "opts": [
                "Làm tròn xuống bằng int() nên trả về 15 phút, vẫn nằm trong ngưỡng ân hạn và không bị phạt",
                "Làm tròn lên bằng ceil() nên trả về 16 phút (> 15 phút grace period), gắn trạng thái LATE và phạt 50.000đ",
                "Trả về 0 phút vì hệ thống chỉ bắt đầu tính đi muộn sau mốc 08:30:00",
                "Báo lỗi 409 không cho phép nhân viên check-in sau 08:15:00"
              ],
              "ans": 1,
              "exp": "Cực kỳ chặt chẽ! Comment trong code giải thích rõ: \"Count started minutes so 15m01s is outside the 15-minute grace period\".",
              "coach": "Mở <code>kien_attendance</code>: <code>late_minutes</code> dùng <code>ceil()</code> để 15m01s → 16 phút, không có vùng xám giữa giây thứ 15:01 và 15:59!"
            },
            {
              "id": "kw3_2",
              "type": "quiz",
              "q": "Nếu nhân viên quên check-out suốt 30 giờ rồi mới bấm check-out, hàm session_metrics trong attendance.py xử lý thế nào?",
              "opts": [
                "Tính trọn 30 giờ làm việc và cộng thêm 22 giờ OT x1.5 vào bảng lương tháng đó",
                "Chặn trần tại MAX_SESSION_HOURS = 24.0, đặt overtime_hours = 0 và ghi chú cảnh báo lượt mở quá 24h cho HR xử lý",
                "Xóa bỏ luôn lượt check-in hôm đó khỏi database để nhân viên chấm công lại",
                "Tự động tính bằng đúng 8.0 giờ chuẩn mà không cần báo HR kiểm duyệt"
              ],
              "ans": 1,
              "exp": "Chống hoàn toàn tình trạng quên check-out biến thành 20+ tiếng OT khống!",
              "coach": "Xem <code>kien_attendance</code>: khi <code>elapsed &gt; MAX_SESSION_HOURS (24.0)</code> thì <code>overtime = 0</code> và gắn cảnh báo cho HR thẩm định!"
            },
            {
              "id": "kw3_3",
              "type": "quiz",
              "q": "Hằng số COOLDOWN_SECONDS = 60 trong quy trình check-in/check-out có tác dụng thực tế gì?",
              "opts": [
                "Bắt buộc nhân viên phải chờ đủ 60 giây sau khi mở trang web mới hiện nút check-in",
                "Chặn check-out ngay trong vòng 60 giây sau check-in và chặn check-in lại trong 60 giây sau check-out để tránh bấm nhầm sinh phiên rác",
                "Tự động đăng xuất phiên làm việc của nhân viên sau 60 giây không thao tác",
                "Đóng băng tọa độ GPS trên bản đồ trong 60 giây đầu tiên"
              ],
              "ans": 1,
              "exp": "Chống sinh hàng loạt phiên 0.00 giờ do người dùng bấm nhầm 2 lần liên tiếp!",
              "coach": "Nhớ <code>COOLDOWN_SECONDS = 60</code> bảo vệ dữ liệu chấm công sạch khỏi các cú click đúp!"
            },
            {
              "id": "kw3_4",
              "type": "quiz",
              "q": "Nếu nhân viên đi trễ 1 tiếng rồi tự ý ở lại thêm 1 tiếng sau giờ tan ca, hệ thống tính giờ công chính theo quy tắc nghiệp vụ nào?",
              "opts": [
                "Cho phép tự ý ở lại sau ca để bù trọn 1 tiếng đi trễ vào giờ công chính",
                "Áp dụng quy tắc giao thoa khung ca cố định [shift_start, shift_end] — không cho ở lại ngoài ca tự bù giờ đi trễ",
                "Tự động tính 1 tiếng ở lại thành 1.5 giờ OT mà không cần đơn tăng ca",
                "Chỉ áp dụng cho nhân viên thử việc còn nhân viên chính thức không giới hạn giờ"
              ],
              "ans": 1,
              "exp": "Rất chắc nghiệp vụ! Giao thoa khung ca cố định chống nhân viên tự ý xê dịch giờ trực cửa hàng.",
              "coach": "Quy tắc tính giờ công chính hiện hành là <strong>giao thoa khung ca cố định</strong> — giờ ở lại ngoài khung ca không bù cho đi trễ và không tự thành OT nếu chưa có đơn duyệt!"
            },
            {
              "id": "kw3_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền hàm làm tròn phút đi muộn và ngưỡng giới hạn phiên trong attendance.py!",
              "code": "late_mins = max(0, ceil((now - shift_start).total_seconds() / 60))\ncapped = elapsed > MAX_SESSION_HOURS",
              "blanks": [
                "ceil",
                "MAX_SESSION_HOURS"
              ],
              "exp": "Chuẩn bài! Tiến tới đấu Boss Pháo Đài Chấm Công!",
              "coach": "Xem lại <code>kien_attendance</code>: <code>ceil</code> và <code>MAX_SESSION_HOURS</code> (24.0)!"
            }
          ]
        },
        "boss": {
          "name": "Hacker Quên Check-Out",
          "sprite": "hacker",
          "x": 30,
          "y": 13,
          "rewardCoins": 110,
          "rewardXp": 130,
          "taunt": "Hehe! Ta sẽ vào trễ 15 phút 05 giây, quên check-out 28 tiếng rồi đòi tính 20 giờ tăng ca!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi nhân viên vừa đi muộn quá 15 phút vừa về sớm trước giờ kết thúc ca, hàm session_metrics gán trạng thái chấm công nào?",
              "opts": [
                "Chỉ gán trạng thái LATE và bỏ qua việc ghi nhận phút về sớm",
                "Gán trạng thái tổ hợp LATE_AND_EARLY kèm đầy đủ cả late_minutes và early_minutes",
                "Gán trạng thái ABSENT và hủy toàn bộ số giờ đã làm trong ngày",
                "Gán trạng thái NORMAL vì đã hoàn thành đủ cả hai thao tác check-in và check-out"
              ],
              "ans": 1,
              "exp": "Ghi nhận chính xác tổ hợp trạng thái LATE_AND_EARLY!",
              "coach": "Xem cuối hàm <code>session_metrics</code> trong <code>kien_attendance</code>: phân đủ <code>LATE_AND_EARLY</code>, <code>LATE</code>, <code>EARLY</code>, <code>OVERTIME</code>, <code>NORMAL</code>!"
            },
            {
              "type": "typing",
              "lang": "Python",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ đoạn tính late_minutes bằng ceil() và kiểm tra ngưỡng phạt 15 phút!",
              "code": "def late_minutes(now, shift_start):\n    return max(0, ceil((now - shift_start).total_seconds() / 60))\n\nlate = (att['late_minutes'] or 0) > 15\novertime = 0 if capped else round(max(0, hours - float(att['work_hours'])), 2)",
              "mustHave": [
                "ceil",
                "total_seconds",
                "> 15",
                "capped"
              ],
              "hint": "Dùng max(0, ceil((now - shift_start).total_seconds() / 60)), kiểm tra > 15 và overtime = 0 if capped else ...",
              "exp": "Hạ gục Hacker Quên Check-Out! Mở khóa Zone 4 — HR Chấm Công Ngược & In PDF!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#94a3b8",
          "grass2": "#8596ad",
          "grassHi": "#cbd5e1",
          "grassSh": "#475569",
          "tallDark": "#0f172a",
          "tallMid": "#0284c7",
          "tallHi": "#7dd3fc",
          "path": "#bae6fd",
          "pathAlt": "#7dd3fc",
          "pathHi": "#f0f9ff",
          "pathBorder": "#0284c7",
          "tree": "#0f172a",
          "treeTop": "#334155",
          "treeHi": "#64748b",
          "water": "#0ea5e9",
          "waterDeep": "#0369a1",
          "flower": "#facc15",
          "skyTop": "#0f172a",
          "skyBot": "#0284c7",
          "ground": "#64748b"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#.........\"\"\"\"\"\".........\"\"\"\"\"\"......\"\"\"\"..L......\"\"\"\"....L....#",
          "#...===================............................============#",
          "#...=.................=..............F..~~~~.......=......F...=#",
          "#...=..T...~~~~~......=......L..........~O~~.L.....=..~~~~....=#",
          "#...=......~O~~~......=======...........~~~~.......=..~O~~.L..=#",
          "#...=......~~~~~............=......==========..=====..~~~~....=#",
          "#...=............\"\"\"\".......=......=..~~~~=.=......=..........=#",
          "#...=========....\"\"\"\".......=......=..~O~~=.=......=..\"\"\"\"....=#",
          "#...........=....\"\"\"\".......=......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........========......=..L...=.=......=..\"\"\"\"....=#",
          "#...........=..L.....=.............=........=......=......L...=#",
          "#..~~~~.....=........==========================================G",
          "#..~O~~.....==========....................=........=..........=#",
          "#..~~~~.....=........=....\"\"\"\"\"\".....F....=........=..F.......=#",
          "#...........=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..=..\"\"\"\"..=....\"\"\"\"\"\".....\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\"..=........=......L........\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\"..==========....................=........=..........=#",
          "#......L...............F.............L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 2,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 2"
          },
          {
            "x": 26,
            "y": 5,
            "toZone": 97,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Hào Quang"
          }
        ],
        "structures": [
          {
            "kind": "shop_aura",
            "x": 24,
            "y": 3,
            "w": 4,
            "h": 3,
            "doorX": 26,
            "doorY": 5
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 4,
        "code": "ZONE 4",
        "name": "Thành Phố HR Review & PDF Công",
        "badgeName": "📋 HR Review",
        "biome": "autumn",
        "particle": "leaf",
        "story": {
          "chapter": "CHƯƠNG 4 (KIÊN) • HR CHẤM CÔNG NGƯỢC & ĐỒNG BỘ BẢN IN PDF",
          "crisis": "Khi nhân viên quên chấm công hoặc có phiên lỗi, HR cần công cụ chấm công bổ sung an toàn (MANUAL_SUPPLEMENT) và bản in PDF bảng công phải khớp 100% số giờ công với bảng lương!",
          "whyWild": "Hoàn thành 5/5 thử thách về operations.py (commits 822990a, be921e8), 7 quyết định hr_review, chặn chấm công ngược sai quy chế và đồng bộ PDF.",
          "whyBoss": "Hạ Búa Sửa Công Lệch Số để bảo đảm một nguồn sự thật duy nhất giữa Bảng Công – PDF – Bảng Lương!"
        },
        "signText": "📋 Thành Phố HR Review (Kiên): Nắm chắc operations.py (MANUAL_SUPPLEMENT, 7 quyết định hr_review & đồng bộ PDF), vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "k_npc_4_1",
            "name": "Quản Đốc operations.py",
            "x": 10,
            "y": 5,
            "spriteCfg": {
              "hair": "#451a03",
              "hairHi": "#b45309",
              "coat": "#ea580c",
              "coatSh": "#9a3412",
              "coatHi": "#fb923c",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Commit mới nhất 30/11 (822990a) bổ sung HR chấm công ngược (MANUAL_SUPPLEMENT) ngay trong operations.py với đầy đủ ràng buộc an toàn!",
            "knowledgeTitle": "HR Chấm Công Ngược & 7 Quyết Định Review",
            "knowledgeHtml": "• Xem <code>kien_operations</code>: <code>POST /operations/attendance-sessions/manual</code> chặn ngày tương lai, trước ngày vào/sau ngày nghỉ, trùng đơn phép đã duyệt, trùng phiên khác và kỳ lương đã <code>CONFIRMED/PAID</code>.<br>• Nếu kỳ đang <code>DRAFT</code> thì tự bật <code>NEEDS_RECALCULATION</code>!"
          },
          {
            "id": "k_npc_4_2",
            "name": "Nghệ Nhân Bản In PDF",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#475569",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#334155",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Nhớ commit be921e8 (30/11): đồng bộ 100% giờ công trên EmployeeAttendancePrintModal.tsx với bảng công chi tiết và bảng lương!",
            "knowledgeTitle": "Đồng Bộ Single Source of Truth (Bảng Công ↔ PDF ↔ Lương)",
            "knowledgeHtml": "• <code>EmployeeAttendancePrintModal.tsx</code> dùng trực tiếp <code>payable_hours</code>, <code>review_decision</code> và tổng kết từ <code>/operations/monthly-attendance</code>.<br>• Quyết định <code>EXCLUDED_INVALID</code> và <code>NEEDS_MORE_INFO</code> đều trả <code>0.0</code> giờ công tính lương!"
          },
          {
            "id": "k_npc_4_shop",
            "name": "Trà Sữa Chi Nhánh 4",
            "x": 26,
            "y": 6,
            "isShop": true,
            "spriteCfg": {
              "hair": "#be123c",
              "hairHi": "#fb7185",
              "longHair": true,
              "coat": "#fb7185",
              "coatSh": "#e11d48",
              "coatHi": "#fda4af",
              "pants": "#475569",
              "accent": "#fff",
              "apron": true
            },
            "intro": "Bổ sung vật phẩm ở Thành Phố Mùa Thu nhé Kiên!"
          }
        ],
        "wild": {
          "name": "Quái HR Review",
          "species": [
            {
              "name": "Bot Chấm Công Tương Lai",
              "sprite": "orphan_bot",
              "tag": "Phổ biến"
            },
            {
              "name": "Cáo Lệch Số Bản In",
              "sprite": "mail_fox",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Hồn Ma Ca Quá Hạn",
              "sprite": "pass_phantom",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw4_1",
              "type": "quiz",
              "q": "Trong commit 822990a (POST /operations/attendance-sessions/manual), HR chấm công ngược (MANUAL_SUPPLEMENT) bị CHẶN trong những tình huống nào?",
              "opts": [
                "Chỉ chặn khi nhân viên chưa tải ảnh đại diện lên trang tài khoản cá nhân",
                "Chặn ngày tương lai, trước ngày gia nhập/sau ngày nghỉ, trùng đơn nghỉ phép đã duyệt, trùng phiên khác và kỳ lương đã CONFIRMED/PAID",
                "Cho phép HR chấm công ngược cho mọi ngày kể cả ngày trong tháng đã thanh toán lương PAID",
                "Chỉ cho phép chấm công ngược cho các ngày Chủ Nhật còn ngày thường phải nhân viên tự bấm"
              ],
              "ans": 1,
              "exp": "Ràng buộc toàn vẹn nghiệp vụ quá kín kẽ! Không bao giờ làm hỏng kỳ lương đã chốt hay đè lên ngày nghỉ phép.",
              "coach": "Nhớ 5 chốt chặn của <code>/operations/attendance-sessions/manual</code>: tương lai, ngoài thời gian làm việc, trùng phép đã duyệt, trùng phiên, kỳ lương đã khóa!"
            },
            {
              "id": "kw4_2",
              "type": "quiz",
              "q": "Hai quyết định xử lý nào trong attendance_context.hr_review làm cho số giờ công tính lương (payable_hours) của phiên đó bằng 0.0?",
              "opts": [
                "CONFIRMED_RAW_WORK (xác nhận giờ công thực tế) và SHIFT_REASSIGNED (điều chỉnh phân lại ca làm việc)",
                "EXCLUDED_INVALID (loại bỏ phiên không hợp lệ) và NEEDS_MORE_INFO (tạm giữ payroll_hold chờ bổ sung)",
                "TIME_ADJUSTED (chỉnh sửa giờ vào/ra có nguồn xác minh) và CONFIRMED_LATE (xác nhận đi muộn)",
                "MANUAL_SUPPLEMENT (HR chấm công bổ sung ngược) và CLOSED_AT_SHIFT_END (đóng phiên theo giờ tan ca)"
              ],
              "ans": 1,
              "exp": "Chính xác! Cả SQL (fn_attendance_payable_hours) lẫn Python (operations.py) đều khớp quy tắc 0.0 giờ này!",
              "coach": "Mở <code>kien_operations</code>: <code>EXCLUDED_INVALID</code> và <code>NEEDS_MORE_INFO</code> đều chặn trả lương (<code>0.0h</code>) cho tới khi có kết luận hợp lệ!"
            },
            {
              "id": "kw4_3",
              "type": "quiz",
              "q": "Khi HR chỉnh sửa giờ vào/ra bằng quyết định TIME_ADJUSTED trong operations.py, hệ thống bảo toàn dấu vết kiểm toán bằng cách nào?",
              "opts": [
                "Ghi đè trực tiếp giờ mới vào check_in_time và xóa bỏ hoàn toàn giờ quẹt thẻ gốc ban đầu",
                "Yêu cầu verification_source và lý do >= 5 ký tự, lưu giữ original_check_in/out_time trong attendance_context và đồng bộ ctx[\"actual\"]",
                "Tạo một bản ghi nhân viên mới tạm thời để lưu giờ đã chỉnh sửa",
                "Chỉ lưu ghi chú trên giao diện trình duyệt mà không ghi vào database"
              ],
              "ans": 1,
              "exp": "Chuẩn Audit Trail doanh nghiệp — luôn truy vết được giờ quẹt gốc và nguồn xác minh!",
              "coach": "Ghi nhớ: <code>TIME_ADJUSTED</code> bắt buộc có <code>verification_source</code> + <code>reason &gt;= 5</code> và lưu nguyên <code>original_check_in/out_time</code> trong JSONB!"
            },
            {
              "id": "kw4_4",
              "type": "quiz",
              "q": "Commit be921e8 giải quyết vấn đề sai lệch số liệu giữa Bảng Công Chi Tiết và Bản In PDF (EmployeeAttendancePrintModal.tsx) bằng cách nào?",
              "opts": [
                "Để trình duyệt tự tính lại giờ công bằng công thức lấy giờ ra trừ giờ vào đơn giản lúc bấm in",
                "Đọc trực tiếp payable_hours, review_decision và tổng hợp chuẩn từ /operations/monthly-attendance (chung công thức với payroll)",
                "Xuất ảnh chụp màn hình bảng công bằng html2canvas rồi dán vào file PDF",
                "Làm tròn toàn bộ giờ công từng phiên lên số nguyên gần nhất trước khi in"
              ],
              "ans": 1,
              "exp": "Single Source of Truth — không bao giờ có cảnh bảng công ghi 1 kiểu, bản in ghi 1 kiểu, phiếu lương ghi 1 kiểu!",
              "coach": "Nhấn mạnh commit <code>be921e8</code>: bảng công chi tiết, bản in PDF và tính lương đều dùng chung logic <code>fixed_shift_work_components</code> (<code>payable_hours</code>)!"
            },
            {
              "id": "kw4_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên quyết định HR chấm công ngược và trạng thái kỳ lương bị đánh dấu lại nếu đang DRAFT!",
              "code": "-- review_decision khi HR chấm công bổ sung:\n'MANUAL_SUPPLEMENT'\n-- Cập nhật bảng payrolls kỳ đang mở:\nSET payment_status = 'NEEDS_RECALCULATION'",
              "blanks": [
                "MANUAL_SUPPLEMENT",
                "NEEDS_RECALCULATION"
              ],
              "exp": "Chuẩn xác 100% theo commit mới nhất 30/11!",
              "coach": "Xem lại <code>kien_operations</code>: <code>MANUAL_SUPPLEMENT</code> và cờ <code>NEEDS_RECALCULATION</code>!"
            },
            {
              "id": "kw4_6",
              "type": "quiz",
              "q": "Trong core/attendance_calendar.py (commit a0a7986), hàm calendar_day() gắn trạng thái REVIEW kèm danh sách issues trong những trường hợp bất thường nào?",
              "opts": [
                "Khi nhân viên đi làm đúng giờ hoặc đi trễ trong khung ân hạn ≤ 15 phút (GRACE)",
                "Khi thiếu giờ vào/ra, ca đã kết thúc chưa có lượt chấm công khớp lịch, vừa có công vừa có phép/vắng, hoặc có phiên needs_hr_review / is_excluded",
                "Khi ngày đó là ngày lễ công cộng trong bảng public_holidays",
                "Khi nhân viên có đơn nghỉ phép năm đã được HR duyệt trọn ngày đó"
              ],
              "ans": 1,
              "exp": "Rất chặt chẽ! Giúp quản lý nhìn lưới lịch tháng (MonthlyAttendanceCalendar.tsx) phát hiện ngay ngày nào cần xử lý đối soát.",
              "coach": "Mở <code>core/attendance_calendar.py</code> xem hàm <code>calendar_day()</code>: ưu tiên gom toàn bộ <code>issues</code> trước → nếu có bất kỳ issue nào thì trả trạng thái <code>REVIEW</code>!"
            },
            {
              "id": "kw4_7",
              "type": "quiz",
              "q": "Commit 5f3e1bd sửa điều kiện lọc danh sách nhân sự (roster) trong GET /operations/monthly-attendance như thế nào để tránh hiện sai nhân sự ở các tháng cũ?",
              "opts": [
                "Chỉ hiển thị các nhân viên có ít nhất 20 ngày công trong tháng và ẩn người mới thử việc",
                "Lọc theo mốc làm việc e.join_date <= :end AND (e.resignation_date >= :start OR (e.resignation_date IS NULL AND ...))",
                "Luôn hiển thị toàn bộ mọi nhân viên từng tạo trong database ở mọi tháng từ trước đến nay",
                "Ẩn toàn bộ nhân viên đã có trạng thái RESIGNED kể cả ở những tháng trước khi họ nghỉ việc"
              ],
              "ans": 1,
              "exp": "Chuẩn dữ liệu lịch sử theo thời gian! Nhân viên mới không bị hiện thừa ở tháng cũ, còn nhân viên đã nghỉ vẫn giữ đủ bảng công các tháng từng làm.",
              "coach": "Xem trực tiếp <code>monthly_attendance</code> trong <code>operations.py</code> (commit <code>5f3e1bd</code>): điều kiện <code>e.join_date &lt;= :end</code> kết hợp <code>e.resignation_date &gt;= :start</code>!"
            },
            {
              "id": "kw4_8",
              "type": "quiz",
              "q": "Trong commit a0a7986, GET /operations/monthly-attendance đã gộp 3 nguồn dữ liệu khởi tạo nào vào đúng 1 truy vấn SQL duy nhất?",
              "opts": [
                "Gộp danh sách nhân sự (people), cài đặt chính sách đi muộn (late_policy) và ngày công chuẩn (v_payroll_period_working_days) bằng ARRAY(SELECT row_to_json(...))",
                "Gộp toàn bộ bảng employees, contracts và ai_chat_messages vào một file CSV nén",
                "Gộp API check-in và check-out của tất cả chi nhánh thành một hàm đồng bộ",
                "Gộp bảng stores và bảng user_roles để bỏ qua kiểm tra phân quyền chi nhánh"
              ],
              "ans": 0,
              "exp": "Tối ưu round-trip database rất đẹp! Giảm tải rõ rệt cho pool 3 kết nối Supabase khi mở màn hình Công tháng / Lịch tháng.",
              "coach": "Xem <code>monthly_attendance</code> trong <code>operations.py</code>: kiểm tra <code>to_regclass</code> rồi chạy 1 câu SQL <code>metadata</code> dùng <code>ARRAY(SELECT row_to_json(...))</code>!"
            }
          ]
        },
        "boss": {
          "name": "Búa Sửa Công Lệch Số",
          "sprite": "hammer",
          "x": 30,
          "y": 13,
          "rewardCoins": 115,
          "rewardXp": 140,
          "taunt": "Sửa giờ công là cứ ghi đè thẳng tay, kệ bản in PDF với bảng lương lệch nhau!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Trong commit 822990a, khi một ca đã quá hạn chấm công được HR xử lý checkout (CLOSED_AT_SHIFT_END), điều gì giúp ngăn tính nhầm giờ công cho các ca không hợp lệ?",
              "opts": [
                "Tự động cộng thêm 2 giờ thưởng cho mọi ca quá hạn để bù lỗi quên check-out",
                "Chỉ cho phép CLOSED_AT_SHIFT_END trên phiên OPEN_SESSION đã qua giờ kết thúc ca và đối chiếu đúng khung ca hiệu lực trong attendance_context",
                "Chặn HR không bao giờ được phép đóng phiên OPEN_SESSION sau khi đã qua 24 giờ",
                "Tự động xóa phiên OPEN_SESSION sau 12 giờ mà không cần HR xem xét"
              ],
              "ans": 1,
              "exp": "Rất chắc tay về logic biên của HR review!",
              "coach": "Nhớ kiểm soát chặt trong <code>operations.py</code>: <code>CLOSED_AT_SHIFT_END</code> chỉ áp dụng cho phiên <code>OPEN_SESSION</code> đã qua giờ ca và tính đúng giao thoa khung ca!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU BOSS (≤ 6 dòng): Gõ SQL tìm các phiên chấm công trong tháng :period đang bị HR gắn cờ NEEDS_MORE_INFO hoặc EXCLUDED_INVALID!",
              "code": "SELECT a.attendance_id, e.full_name, a.work_date,\n       a.attendance_context->'hr_review'->>'review_decision' AS decision\nFROM attendances a\nJOIN employees e ON a.employee_id = e.employee_id\nWHERE to_char(a.work_date, 'YYYY-MM') = :period\n  AND a.attendance_context->'hr_review'->>'review_decision' IN ('NEEDS_MORE_INFO', 'EXCLUDED_INVALID');",
              "mustHave": [
                "attendance_context",
                "hr_review",
                "NEEDS_MORE_INFO",
                "EXCLUDED_INVALID"
              ],
              "hint": "Trích JSONB bằng a.attendance_context->'hr_review'->>'review_decision' IN ('NEEDS_MORE_INFO', 'EXCLUDED_INVALID')",
              "exp": "Đập tan Búa Sửa Công Lệch Số! Mở khóa Zone 5 — Đối Soát OT 3 Chiều!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fdba74",
          "grass2": "#f5ad62",
          "grassHi": "#ffedd5",
          "grassSh": "#c2410c",
          "tallDark": "#7c2d12",
          "tallMid": "#ea580c",
          "tallHi": "#fed7aa",
          "path": "#fef3c7",
          "pathAlt": "#fde68a",
          "pathHi": "#fffbeb",
          "pathBorder": "#b45309",
          "tree": "#9a3412",
          "treeTop": "#ea580c",
          "treeHi": "#fdba74",
          "water": "#38bdf8",
          "waterDeep": "#0284c7",
          "flower": "#fef08a",
          "skyTop": "#fb923c",
          "skyBot": "#fef3c7",
          "ground": "#f59e0b"
        },
        "map": [
          "################################################################",
          "#....F........\"\"\"\"\"\"......F..........\"\"\"\"..F......\"\"\"\"..F......#",
          "#.............\"\"\"\"\"\".................\"\"\"\"..L......\"\"\"\"....L....#",
          "#..L..........\"\"\"\"\"\"...............................============#",
          "#....================..............................=......F...=#",
          "#....=..T...........=..............................=..~~~~....=#",
          "#....=..............========....L..................=..~O~~.L..=#",
          "#....=..\"\"\"\"\"\"......=......=.......==========..=====..~~~~....=#",
          "#....=..\"\"\"\"\"\"..L...=......=.......=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"\"\"......=......=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#....================......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.........=======.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..F....................=........=......=......L...=#",
          "#..~~~~....=..=================================================G",
          "#..~O~~....=....===.......................=........=..........=#",
          "#..~~~~....=....===....\"\"\"\"\"\"..L.....F....=........=..F.......=#",
          "#..F.......=....===....\"\"\"\"\"\"........\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\".=....===....\"\"\"\"\"\"........\"\"\"\".=........=..L.......=#",
          "#...\"\"\"\"\"\".=..L.===..................\"\"\"\".=..L.....=..........=#",
          "#...\"\"\"\"\"\".=....===========..F............=........=..........=#",
          "#..........=.........................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 3,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 3"
          },
          {
            "x": 38,
            "y": 6,
            "toZone": 96,
            "toX": 6,
            "toY": 8,
            "toDir": "up",
            "label": "Vào Tiệm Phương Tiện"
          }
        ],
        "structures": [
          {
            "kind": "shop_boba",
            "x": 24,
            "y": 2,
            "w": 4,
            "h": 4
          },
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          }
        ]
      },
      {
        "id": 5,
        "code": "ZONE 5",
        "name": "Tháp Tuyết Đối Soát OT 3 Chiều",
        "badgeName": "⚡ Đối Soát OT",
        "biome": "snow",
        "particle": "snow",
        "story": {
          "chapter": "CHƯƠNG 5 (KIÊN) • ĐẠI SỐ KHOẢNG OT & CHỮ KÝ MD5 CHỐNG VÒNG LẶP",
          "crisis": "Đối soát tăng ca là phần kỹ thuật khó nhất của Kiên: tính chính xác từng microsecond, loại trừ phần trùng ca thường, ngăn sửa lịch sử event và chống trigger ghi ngược làm mất hiệu lực chữ ký đối soát!",
          "whyWild": "Hoàn thành 5/5 thử thách về union_intervals / subtract_intervals, trigger bất biến overtime_reconciliation_events, MD5 source_signature và đồng bộ sang approvals.",
          "whyBoss": "Hạ Rồng Đối Soát 3 Chiều để chứng minh trình độ thuật toán & DB trigger đẳng cấp!"
        },
        "signText": "⚡ Tháp Tuyết Đối Soát OT (Kiên): Nắm chắc đại số khoảng thời gian, MD5 source_signature & trigger đồng bộ lương, vượt 5/5 bụi cỏ để đấu Boss!",
        "npcs": [
          {
            "id": "k_npc_5_1",
            "name": "Kiến Trúc Sư ot_reconciliation",
            "x": 11,
            "y": 5,
            "spriteCfg": {
              "hair": "#0f172a",
              "hairHi": "#38bdf8",
              "coat": "#0284c7",
              "coatSh": "#0369a1",
              "coatHi": "#7dd3fc",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Đừng chỉ nói chung chung MIN — hãy khoe thuật toán union_intervals & subtract_intervals trừ khoảng ca thường chính xác tới microsecond nhé!",
            "knowledgeTitle": "Đại Số Khoảng Thời Gian & Bất Biến Events",
            "knowledgeHtml": "• Xem <code>kien_ot_recon</code>: giao <code>[check_in, check_out] ∩ [approved_start, approved_end]</code> → gộp <code>union_intervals</code> → trừ ca thường đã snapshot bằng <code>subtract_intervals</code>.<br>• <code>overtime_reconciliation_events</code> chỉ cho INSERT (trigger <code>ERRCODE 55000</code> chặn UPDATE/DELETE) + khóa lạc quan <code>version</code>."
          },
          {
            "id": "k_npc_5_2",
            "name": "Pháp Sư Chữ Ký MD5",
            "x": 16,
            "y": 17,
            "spriteCfg": {
              "hair": "#065f46",
              "hairHi": "#34d399",
              "coat": "#10b981",
              "coatSh": "#047857",
              "coatHi": "#6ee7b7",
              "pants": "#1e293b",
              "accent": "#fef08a"
            },
            "intro": "Nhớ bí kíp chữ ký kiểm chứng nguồn dữ liệu OT: vì sao MD5 source_signature phải loại trừ overtime_hours, status, notes, updated_at!",
            "knowledgeTitle": "MD5 Source Signature & Trigger Đồng Bộ",
            "knowledgeHtml": "• Khi đối soát sang <code>VERIFIED</code>, trigger <code>fn_sync_ot_reconciliation_to_approvals()</code> ghi giờ OT sang <code>attendance_overtime_approvals</code> và cập nhật <code>attendances.overtime_hours</code>.<br>• Vì thế <code>ot_reconciliation_source_signature</code> băm MD5 các trường lõi nhưng <strong>loại trừ</strong> <code>overtime_hours, status, notes, updated_at</code> để tránh tự làm lệch chữ ký!"
          }
        ],
        "wild": {
          "name": "Quái Đối Soát OT",
          "species": [
            {
              "name": "Băng Tinh Trùng Ca Thường",
              "sprite": "frost_pivot",
              "tag": "Phổ biến"
            },
            {
              "name": "Sói Vòng Lặp Chữ Ký",
              "sprite": "burden_wolf",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Chim Cánh Cụt Sửa Event",
              "sprite": "view_penguin",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw5_1",
              "type": "quiz",
              "q": "Trong core/ot_reconciliation.py, vì sao sau khi giao giờ quẹt thẻ với khung đơn OT đã duyệt, thuật toán vẫn phải chạy thêm subtract_intervals(merged_actual, regular)?",
              "opts": [
                "Để cộng thêm 30 phút nghỉ giải lao vào tổng số giờ tăng ca được hưởng lương",
                "Để loại bỏ hoàn toàn phần thời gian chồng lấn với ca làm việc thường (đã snapshot), tránh trả trùng vừa lương chính vừa lương OT x1.5",
                "Để xóa bỏ các khoảng thời gian dưới 15 phút khỏi bảng attendances",
                "Để tự động nhân đôi số giờ tăng ca nếu phiên làm việc bắt đầu sau 18:00"
              ],
              "ans": 1,
              "exp": "Chuẩn toán học khoảng thời gian! Tuyệt đối không trả trùng giờ ca thường thành giờ OT.",
              "coach": "Mở <code>kien_ot_recon</code>: <code>eligible = subtract_intervals(merged_actual, regular)</code> đảm bảo chỉ phần thời gian thực sự nằm ngoài ca thường mới được tính OT!"
            },
            {
              "id": "kw5_2",
              "type": "quiz",
              "q": "Trong cơ chế đối soát OT, vì sao hàm băm MD5 ot_reconciliation_source_signature(request_id) phải loại trừ các cột overtime_hours, status, notes và updated_at?",
              "opts": [
                "Vì PostgreSQL không cho phép băm MD5 trên các cột có kiểu dữ liệu số thực và thời gian",
                "Vì trigger đồng bộ sau khi VERIFIED sẽ cập nhật lại chính các cột đó trên attendances — nếu đưa vào MD5 sẽ gây tự vô hiệu hóa chữ ký (self-invalidation)",
                "Để giảm độ dài chuỗi băm MD5 từ 32 ký tự xuống còn 16 ký tự cho nhẹ bảng",
                "Vì các cột đó luôn mang giá trị NULL trong suốt vòng đời của đơn tăng ca"
              ],
              "ans": 1,
              "exp": "Một phát hiện kỹ thuật cực kỳ sâu sắc! Giải thích câu này trước cô là ăn điểm tuyệt đối.",
              "coach": "Ghi nhớ lỗi vòng lặp đã xử lý: trigger đồng bộ ghi vào <code>overtime_hours/status/notes</code> nên hàm băm <code>source_signature</code> phải loại trừ chúng để <code>v_overtime_verified_current</code> không bị tự rớt!"
            },
            {
              "id": "kw5_3",
              "type": "quiz",
              "q": "Bảng overtime_reconciliation_events được bảo vệ tính bất biến bằng cơ chế nào ở tầng PostgreSQL?",
              "opts": [
                "Chỉ ẩn nút chỉnh sửa và nút xóa bản ghi trên giao diện OvertimeApprovalsPanel.tsx đối với tài khoản thường",
                "Gắn trigger trg_ot_reconciliation_events_immutable chặn UPDATE/DELETE bằng ERRCODE 55000 (chỉ cho append-only INSERT)",
                "Định kỳ mỗi giờ tự động sao lưu toàn bộ dữ liệu bảng sự kiện ra tệp PDF lưu trên máy chủ Backend",
                "Thu hồi toàn bộ quyền INSERT, UPDATE và DELETE trên bảng để không tiến trình nào ghi thêm dòng mới"
              ],
              "ans": 1,
              "exp": "Audit log bất biến thực sự ở cấp Database — không ai sửa xóa được lịch sử duyệt OT!",
              "coach": "Nhớ tính chất append-only của <code>overtime_reconciliation_events</code> và <code>overtime_reconciliation_case_events</code> với trigger <code>ERRCODE 55000</code>!"
            },
            {
              "id": "kw5_4",
              "type": "quiz",
              "q": "Điều kiện CHECK trên bảng overtime_reconciliations yêu cầu gì mới cho phép chuyển sang trạng thái VERIFIED?",
              "opts": [
                "verified_microseconds > 0, có reviewed_by, reviewed_at và mảng review_issues phải rỗng ([])",
                "Chỉ cần nhân viên đã bấm xác nhận đồng ý trên ứng dụng di động",
                "Cho phép VERIFIED ngay cả khi còn cờ cảnh báo STORE_OR_SHIFT_MISMATCH miễn có ghi chú",
                "verified_microseconds có thể lớn hơn proposed_microseconds tối đa 2 giờ"
              ],
              "ans": 0,
              "exp": "Ràng buộc CHECK cực chặt: còn bất kỳ issue nào là DB chặn VERIFIED ngay lập tức!",
              "coach": "Nhớ ràng buộc CHECK ở DB: <code>verified_microseconds &lt;= proposed_microseconds</code> và khi <code>VERIFIED</code> thì <code>review_issues = '[]'::jsonb</code>!"
            },
            {
              "id": "kw5_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền 2 hàm đại số khoảng thời gian gộp phiên và trừ ca thường trong ot_reconciliation.py!",
              "code": "merged_actual = union_intervals(actual)\neligible = subtract_intervals(merged_actual, regular)",
              "blanks": [
                "union_intervals",
                "subtract_intervals"
              ],
              "exp": "Tuyệt vời! Sẵn sàng hạ Rồng Đối Soát 3 Chiều!",
              "coach": "Xem lại <code>kien_ot_recon</code>: <code>union_intervals</code> rồi <code>subtract_intervals</code>!"
            },
            {
              "id": "kw5_6",
              "type": "quiz",
              "q": "Trong core/ot_cap.py, hàm committed_ot_hours() tính tổng giờ OT đã cam kết trong tháng từ 3 nguồn nào để chặn cứng trần 40 giờ (409 OT_MONTHLY_CAP_EXCEEDED)?",
              "opts": [
                "Chỉ đếm các đơn OT đang ở trạng thái PENDING chờ duyệt của tuần cuối tháng",
                "Cộng đủ 3 nguồn: ledger (attendance_overtime_approvals đã APPROVED) + planned (work_shifts.planned_overtime_hours ca đã xếp) + pending (đơn OT đã APPROVED chưa đối soát)",
                "Chỉ tính tổng cột overtime_hours thô trên bảng attendances mà bỏ qua đơn OT chưa đối soát",
                "Nhân số ngày đi làm trong tháng với hằng số cố định 1.5 giờ"
              ],
              "ans": 1,
              "exp": "Chặn lách trần 40h/tháng tuyệt đối ở cả 3 nguồn phát sinh OT — đọc động MAX_MONTHLY_OT_HOURS từ payroll_policy_settings!",
              "coach": "Mở <code>core/ot_cap.py</code>: <code>committed_ot_hours = ledger + planned + pending</code>; vượt trần <code>require_ot_within_cap</code> trả ngay <code>409 OT_MONTHLY_CAP_EXCEEDED</code>!"
            },
            {
              "id": "kw5_7",
              "type": "quiz",
              "q": "Trên Supabase LIVE, View v_overtime_verified_current kiểm tra những điều kiện nào để bảo đảm bảng lương chỉ nhận giờ OT hợp lệ và còn hiệu lực?",
              "opts": [
                "Lọc r.status = VERIFIED, ot_reconciliation_request_eligible(r.request_id) và r.source_signature = ot_reconciliation_source_signature(r.request_id)",
                "Chỉ cần đơn overtime_requests có status = PENDING là tự động xuất hiện trong View",
                "Chỉ lọc các bản ghi có verified_microseconds > 0 mà không kiểm tra chữ ký MD5 nguồn",
                "Chỉ lấy 10 bản ghi tăng ca mới nhất của toàn công ty trong mỗi quý"
              ],
              "ans": 0,
              "exp": "Chuẩn định nghĩa View LIVE trên Supabase! Chữ ký MD5 lệch lập tức loại dòng OT đã bị sửa nguồn!",
              "coach": "Xem định nghĩa View <code>v_overtime_verified_current</code> trên Supabase: <code>status = 'VERIFIED' AND ot_reconciliation_request_eligible(request_id) AND source_signature = ot_reconciliation_source_signature(request_id)</code>!"
            }
          ]
        },
        "boss": {
          "name": "Rồng Đối Soát 3 Chiều",
          "sprite": "dragon",
          "x": 30,
          "y": 13,
          "rewardCoins": 140,
          "rewardXp": 170,
          "taunt": "GẦM!! Nêu rõ luồng từ lúc VERIFIED đến lúc vào phiếu lương và viết truy vấn thống kê giờ OT đã xác nhận xem nào!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Khi một đối soát OT đã VERIFIED nhưng HR muốn mở lại qua POST /overtime-reconciliations/{id}/reopen, hệ thống sẽ CHẶN trong trường hợp nào?",
              "opts": [
                "Khi số giờ OT nhỏ hơn 1.0 giờ",
                "Khi kỳ lương tương ứng của nhân viên đó đã bị chốt (CONFIRMED, PAID, LOCKED hoặc APPROVED)",
                "Khi đơn tăng ca được tạo trước ngày 15 của tháng",
                "Khi nhân viên đó không sử dụng ứng dụng di động để check-in"
              ],
              "ans": 1,
              "exp": "Khóa chặt đồng bộ với vòng đời kỳ lương — không sửa OT của kỳ đã chốt sổ!",
              "coach": "Trong <code>overtime_reconciliations.py</code>, <code>/reopen</code> luôn kiểm tra kỳ lương tương ứng; đã <code>CONFIRMED/PAID</code> là chặn tuyệt đối!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "⚔️ ĐÒN KẾT LIỄU RỒNG (≤ 6 dòng): Gõ SQL lấy tổng số giờ OT đã VERIFIED (quy từ verified_microseconds sang giờ) theo từng nhân viên!",
              "code": "SELECT e.employee_code, e.full_name,\n       ROUND(COALESCE(SUM(r.verified_microseconds), 0) / 3600000000.0, 2) AS verified_ot_hours\nFROM overtime_reconciliations r\nJOIN overtime_requests req ON r.request_id = req.request_id\nJOIN employees e ON req.employee_id = e.employee_id\nWHERE r.status = 'VERIFIED' GROUP BY e.employee_id, e.employee_code, e.full_name ORDER BY verified_ot_hours DESC;",
              "mustHave": [
                "verified_microseconds",
                "3600000000",
                "VERIFIED",
                "GROUP BY"
              ],
              "hint": "Chia SUM(verified_microseconds) cho 3600000000.0 (1 giờ = 3.6e9 microsecond), JOIN overtime_requests & employees WHERE status = VERIFIED!",
              "exp": "HẠ GỤC RỒNG ĐỐI SOÁT 3 CHIỀU! Tiến vào Hội Trường Chung Kết Tuần 15!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#bae6fd",
          "grass2": "#a5dcfb",
          "grassHi": "#f0f9ff",
          "grassSh": "#38bdf8",
          "tallDark": "#0c4a6e",
          "tallMid": "#0284c7",
          "tallHi": "#e0f2fe",
          "path": "#ffffff",
          "pathAlt": "#e0f2fe",
          "pathHi": "#ffffff",
          "pathBorder": "#0284c7",
          "tree": "#0c4a6e",
          "treeTop": "#0284c7",
          "treeHi": "#e0f2fe",
          "water": "#2563eb",
          "waterDeep": "#1e3a8a",
          "flower": "#facc15",
          "skyTop": "#0284c7",
          "skyBot": "#e0f2fe",
          "ground": "#7dd3fc"
        },
        "map": [
          "################################################################",
          "#~~~~...L....\"\"\"\"\"\"....L....F..~~~~..\"\"\"\"..F......\"\"\"\"..F......#",
          "#~~~O........\"\"\"\"\"\"............~~~~..\"\"\"\"..L......\"\"\"\"....L....#",
          "#~~~~...================...........................============#",
          "#.......=..............=....\"\"\"\".....F..~~~~.......=......F...=#",
          "#...T...=......F.......=....\"\"\"\"........~O~~.L.....=..~~~~....=#",
          "#..======.....===......=....\"\"\"\"........~~~~.......=..~O~~.L..=#",
          "#..=..........===......=====.......==========..=====..~~~~....=#",
          "#..=..\"\"\"\"....===..........=.......=..~~~~=.=......=..........=#",
          "#..=..\"\"\"\".=========...L...=.......=..~O~~=.=......=..\"\"\"\"....=#",
          "#..=..\"\"\"\".=.......=.......=.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "============.......=========.......=..L...=.=......=..\"\"\"\"....=#",
          "#..........=..FF...=...............=........=......=......L...=#",
          "#..L..~~~~.=.......============================================G",
          "#.....~O~~.=========......................=........=..........=#",
          "#.....~~~~....===.....\"\"\"\"\"\"..L......F....=........=..F.......=#",
          "#..\"\"\"\"\"\".....===.....\"\"\"\"\"\".........\"\"\"\".=..F.....=..........=#",
          "#..\"\"\"\"\"\"..F..===.....\"\"\"\"\"\".........\"\"\"\".=........=..L.......=#",
          "#..\"\"\"\"\"\".....===....................\"\"\"\".=..L.....=..........=#",
          "#......L..=============.....F.............=........=..........=#",
          "#~~~~..........................~~~~..L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": {
          "x": 63,
          "y": 13
        },
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 4,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 4"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "fountain",
            "x": 16,
            "y": 21,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      },
      {
        "id": 6,
        "code": "FINAL",
        "name": "Hội Trường Chung Kết Tuần 15",
        "badgeName": "🏆 Gói 100% Ops",
        "biome": "final",
        "particle": "gold",
        "story": {
          "chapter": "CHƯƠNG CUỐI (KIÊN) • DOANH SỐ, HOA HỒNG, HỆ SỐ OT & BẢO VỆ TUẦN 15",
          "crisis": "Đích đến cuối cùng! Cô sẽ kiểm tra hệ số OT 1.5x/2.0x/3.0x, công thức hoa hồng 3 ngành hàng (Generated Columns), bộ kiểm thử tự động 1.170+ dòng và yêu cầu gõ SQL chốt hạ Gói 100%!",
          "whyWild": "Hoàn thành 5/5 thử thách cuối về hệ số OT 1.5x/2.0x/3.0x, hoa hồng 1%/1%/3% + KPI 1M/2M, Generated Columns và test_overtime_reconciliation.py.",
          "whyBoss": "Chinh phục FINAL BOSS Cô Giáo Chấm Đồ Án để giành trọn Gói 100%!"
        },
        "signText": "🏆 Hội Trường Chung Kết (Kiên): Nắm chắc Hoa hồng 3 ngành hàng, Hệ số OT 1.5x/2.0x/3.0x & Test tự động, vượt 5/5 bụi cỏ để gặp Cô!",
        "npcs": [
          {
            "id": "k_npc_6_1",
            "name": "Chuyên Gia Doanh Số & OT",
            "x": 10,
            "y": 4,
            "spriteCfg": {
              "hair": "#78350f",
              "hairHi": "#facc15",
              "coat": "#ca8a04",
              "coatSh": "#854d0e",
              "coatHi": "#fde047",
              "pants": "#1e293b",
              "accent": "#fff",
              "glasses": true
            },
            "intro": "Nhớ rõ 3 hệ số OT (1.5x ngày thường, 2.0x Chủ Nhật, 3.0x ngày lễ) và tỷ lệ hoa hồng 3 ngành hàng nhé!",
            "knowledgeTitle": "Doanh Số 3 Ngành Hàng & Hệ Số OT (1.5x / 2.0x / 3.0x)",
            "knowledgeHtml": "• Xem <code>kien_commission</code>: Điện thoại <strong>1%</strong>, Laptop <strong>1%</strong>, Phụ kiện <strong>3%</strong> + Thưởng KPI (≥100%: 1M, ≥120%: 2M).<br>• <code>employee_sales.total_revenue</code> &amp; <code>kpi_achievement_rate</code> là <strong>Generated Columns</strong> chống dư thừa sai lệch.<br>• Hệ số OT nạp động từ <code>payroll_policy_settings</code>: <strong>1.5x / 2.0x / 3.0x</strong>."
          },
          {
            "id": "k_npc_6_2",
            "name": "Mentor Phản Biện Tuần 15",
            "x": 16,
            "y": 18,
            "spriteCfg": {
              "hair": "#1e1b4b",
              "hairHi": "#60a5fa",
              "coat": "#16a34a",
              "coatSh": "#15803d",
              "coatHi": "#4ade80",
              "pants": "#1e293b",
              "accent": "#38bdf8"
            },
            "intro": "Khoe bộ test tự động 1.170+ dòng (test_overtime_reconciliation.py) và nhớ cover thêm phần Thông, Hải, Bảo cho Gói 100% nhé!",
            "knowledgeTitle": "Chiến Thuật Vấn Đáp Gói 100% (Tuyến Kiên)",
            "knowledgeHtml": "• Giới thiệu 4 trụ cột của Kiên: Geofence/CIDR, Phân ca + JSONB Snapshot, Chấm công + HR Review + PDF Sync, Đối soát OT 3 chiều + Doanh số/Hoa hồng.<br>• Cài sẵn DB Local và chạy thử <code>test_overtime_reconciliation.py</code> trước khi vào phòng chấm!"
          }
        ],
        "wild": {
          "name": "Quái Chung Kết Ops",
          "species": [
            {
              "name": "Cú Mèo Hệ Số OT",
              "sprite": "exam_owl",
              "tag": "Phổ biến"
            },
            {
              "name": "Rắn Lệch Hoa Hồng",
              "sprite": "sqli_cobra",
              "tag": "Hiếm vừa"
            },
            {
              "name": "Sư Tử Bỏ Quên Test",
              "sprite": "zero_lion",
              "tag": "Hiếm"
            }
          ],
          "pool": [
            {
              "id": "kw6_1",
              "type": "quiz",
              "q": "Ba hệ số nhân tiền tăng ca (OT) được cấu hình trong payroll_policy_settings cho ngày thường, Chủ Nhật và ngày lễ lần lượt là bao nhiêu?",
              "opts": [
                "1.2x ngày thường, 1.5x Chủ Nhật và 2.0x ngày lễ",
                "1.5x ngày thường (OVERTIME_RATE_NORMAL), 2.0x Chủ Nhật (WEEKEND) và 3.0x ngày lễ (HOLIDAY)",
                "1.5x cho tất cả mọi ngày trong tuần và 2.5x cho riêng dịp Tết Nguyên Đán",
                "2.0x ngày thường, 2.5x Chủ Nhật và 4.0x ngày lễ"
              ],
              "ans": 1,
              "exp": "Đúng chuẩn Bộ Luật Lao động Việt Nam!",
              "coach": "Xem <code>kien_commission</code>: <code>1.50</code> (ngày thường), <code>2.00</code> (Chủ Nhật — <code>DOW=0</code>), <code>3.00</code> (ngày lễ trong <code>public_holidays</code>)!"
            },
            {
              "id": "kw6_2",
              "type": "quiz",
              "q": "Công thức hoa hồng bán lẻ 3 ngành hàng trong sp_calculate_monthly_commission áp dụng tỷ lệ nào?",
              "opts": [
                "Đồng mức 2% trên tổng doanh thu của cả 3 ngành hàng Điện thoại, Laptop và Phụ kiện",
                "1% Điện thoại + 1% Laptop + 3% Phụ kiện, kết hợp thưởng KPI 1.000.000đ (≥100%) hoặc 2.000.000đ (≥120%)",
                "3% Điện thoại + 3% Laptop + 1% Phụ kiện, không có thưởng vượt mốc KPI",
                "5% cho mọi sản phẩm bán được trong ngày cuối tuần"
              ],
              "ans": 1,
              "exp": "Chuẩn nghiệp vụ bán lẻ công nghệ (phụ kiện biên lợi nhuận cao nên hoa hồng 3%)!",
              "coach": "Ghi nhớ: <code>1%</code> Điện thoại, <code>1%</code> Laptop, <code>3%</code> Phụ kiện + thưởng KPI <code>1M / 2M</code>!"
            },
            {
              "id": "kw6_3",
              "type": "quiz",
              "q": "Vì sao bảng employee_sales có cột total_revenue và kpi_achievement_rate nhưng vẫn đạt chuẩn 3NF không bị coi là DB lủng?",
              "opts": [
                "Vì có một nhân viên kế toán kiểm tra và cập nhật lại bằng tay mỗi cuối tuần",
                "Vì cả hai cột đều là PostgreSQL Generated Columns được CSDL tự động tính toán đồng bộ khi dữ liệu gốc thay đổi",
                "Vì hệ thống chỉ lưu vào 2 cột đó chứ không lưu doanh thu riêng của 3 ngành hàng",
                "Vì hai cột đó được tính hoàn toàn ở giao diện React và không tồn tại trong bảng PostgreSQL"
              ],
              "ans": 1,
              "exp": "Câu trả lời chặn đứng câu hỏi xoáy về 3NF của cô!",
              "coach": "Nhớ 3 cột Generated trong toàn DB: <code>employees.full_name</code>, <code>employee_sales.total_revenue</code> và <code>employee_sales.kpi_achievement_rate</code>!"
            },
            {
              "id": "kw6_4",
              "type": "quiz",
              "q": "Trigger fn_sync_ot_reconciliation_to_approvals() làm thêm bước tinh tế nào trên bảng attendances khi đồng bộ một phiên OT đã VERIFIED?",
              "opts": [
                "Xóa bỏ giờ check-in/check-out gốc để nhân viên không nhìn thấy",
                "Ghi giờ đã duyệt sang attendance_overtime_approvals, xóa cảnh báo đi muộn/về sớm giả (trong biên 30p/15p của khung OT) và đổi trạng thái sang OVERTIME",
                "Tự động tạo thêm một đơn nghỉ phép bù 1 ngày cho nhân viên trong tháng kế tiếp",
                "Tự động cộng gấp đôi số ngày công thực tế của nhân viên trong ngày hôm đó"
              ],
              "ans": 1,
              "exp": "Rất chu đáo! Phiên làm OT độc lập ngoài ca thường sẽ không bị phạt đi muộn oan!",
              "coach": "Nhớ cơ chế của trigger đồng bộ OT: vừa nạp giờ vào <code>attendance_overtime_approvals</code> vừa xóa false late/early trên phiên OT!"
            },
            {
              "id": "kw6_5",
              "type": "cloze",
              "q": "🌿 QUÁI BỤI CỎ: Điền tên Stored Procedure tính hoa hồng bán lẻ và tên bảng lưu giờ OT đã duyệt cho bảng lương!",
              "code": "CALL sp_calculate_monthly_commission(:period);\nSELECT approved_ot_hours FROM attendance_overtime_approvals WHERE decision = 'APPROVED';",
              "blanks": [
                "sp_calculate_monthly_commission",
                "attendance_overtime_approvals"
              ],
              "exp": "Chuẩn xác! Bước vào trận chung kết với Cô Giáo thôi!",
              "coach": "Xem lại <code>kien_commission</code>: <code>sp_calculate_monthly_commission</code> và <code>attendance_overtime_approvals</code>!"
            }
          ]
        },
        "boss": {
          "name": "CÔ GIÁO CHẤM ĐỒ ÁN (TUYẾN KIÊN)",
          "sprite": "lecturer",
          "x": 30,
          "y": 13,
          "rewardCoins": 300,
          "rewardXp": 350,
          "taunt": "Kiên mở laptop lên! Chứng minh chống gian lận GPS/OT và gõ SQL Top 5 nhân viên doanh số bán lẻ cao nhất kỳ :period cho cô xem!",
          "encounters": [
            {
              "type": "quiz",
              "q": "Cô hỏi: \"Nếu nhân viên chụp ảnh màn hình cửa hàng sẵn ở nhà rồi giả GPS để điểm danh di động, hệ thống của em chặn bằng những lớp nào?\"",
              "opts": [
                "Chỉ kiểm tra xem điện thoại có bật dịch vụ định vị GPS và gửi tọa độ nằm trong phạm vi thành phố hay không",
                "Kết hợp Haversine <= radius, accuracy <= min(100, radius), GPS tươi -15..120s, ảnh JPEG ký JWT + photo_nonce dùng 1 lần và lưu proofs",
                "Chỉ yêu cầu nhân viên nhập tay mã xác thực cửa hàng gồm 4 ký tự vào ô ghi chú khi bấm nút điểm danh trên di động",
                "Chỉ kiểm tra địa chỉ IP mạng 4G của nhà mạng di động mà bỏ qua hoàn toàn việc đối chiếu tọa độ GPS và hình ảnh"
              ],
              "ans": 1,
              "exp": "Bản lĩnh trả lời chuẩn hệ thống thực tế! Bao quát đủ 5 chốt bảo vệ.",
              "coach": "Kể rõ đủ 5 chốt của <code>kien_geofence</code>: khoảng cách Haversine, độ chính xác accuracy, độ tươi GPS, JWT ảnh + <code>photo_nonce</code>, và lưu bằng chứng <code>mobile_attendance_proofs</code>!"
            },
            {
              "type": "typing",
              "lang": "SQL",
              "q": "🎓 CHỐT HẠ GÓI 100% (≤ 8 dòng): Gõ SQL lấy Top 5 nhân viên có tổng doanh số (total_revenue) và hoa hồng cao nhất kỳ :period!",
              "code": "SELECT e.employee_code, e.full_name, es.total_revenue,\n       COALESCE(cm.commission_amount, 0) AS commission_amount,\n       COALESCE(cm.kpi_bonus_amount, 0) AS kpi_bonus\nFROM employee_sales es\nJOIN employees e ON es.employee_id = e.employee_id\nLEFT JOIN commissions cm ON cm.sale_id = es.sale_id\nWHERE es.sales_period = :period\nORDER BY es.total_revenue DESC LIMIT 5;",
              "mustHave": [
                "employee_sales",
                "total_revenue",
                "commissions",
                "LIMIT"
              ],
              "hint": "JOIN employees và LEFT JOIN commissions từ employee_sales WHERE sales_period = :period ORDER BY total_revenue DESC LIMIT 5;",
              "exp": "🏆 CHÚC MỪNG ĐOÀN TRUNG KIÊN VÔ ĐỊCH GÓI 100%!"
            }
          ]
        },
        "isIndoor": false,
        "theme": {
          "grass": "#fef08a",
          "grass2": "#fde047",
          "grassHi": "#fefce8",
          "grassSh": "#ca8a04",
          "tallDark": "#854d0e",
          "tallMid": "#eab308",
          "tallHi": "#fef9c3",
          "path": "#fffbeb",
          "pathAlt": "#fef3c7",
          "pathHi": "#ffffff",
          "pathBorder": "#b45309",
          "tree": "#78350f",
          "treeTop": "#d97706",
          "treeHi": "#fde047",
          "water": "#f59e0b",
          "waterDeep": "#b45309",
          "flower": "#e11d48",
          "skyTop": "#d97706",
          "skyBot": "#fef3c7",
          "ground": "#facc15"
        },
        "map": [
          "################################################################",
          "#....L....\"\"\"\"\"\"....L....\"\"\"\"\"\"......\"\"\"\"..F......\"\"\"\"..F......#",
          "#..F......\"\"\"\"\"\".........\"\"\"\"\"\"..F...\"\"\"\"..L......\"\"\"\"....L....#",
          "#....=================.............................============#",
          "#....=...............=.....\"\"\"\"......F..~~~~.......=......F...=#",
          "#....=..T....F.......=.....\"\"\"\".........~O~~.L.....=..~~~~....=#",
          "#....=...............=======............~~~~.......=..~O~~.L..=#",
          "#....=..\"\"\"\".........=.............==========..=====..~~~~....=#",
          "#....=..\"\"\"\"..====...=.............=..~~~~=.=......=..........=#",
          "#....=..\"\"\"\"..=..=..L=.............=..~O~~=.=......=..\"\"\"\"....=#",
          "#=============...===========.......=..~~~~=.=......=..\"\"\"\"..F.=#",
          "==============...===========.......=..L...=.=......=..\"\"\"\"....=#",
          "#............=..FF...=.............=........=......=......L...=#",
          "#..L..F......=.......========================..===============.#",
          "#............=========....................=........=..........=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\"..L....F....=........=..F.......=#",
          "#...\"\"\"\"\"\"......===.....\"\"\"\"\"\".......\"\"\"\".=..F.....=..........=#",
          "#...\"\"\"\"\"\"..F...===.....\"\"\"\"\"\".......\"\"\"\".=........=..L.......=#",
          "#...............===..................\"\"\"\".=..L.....=..........=#",
          "#.....L...===============.....F...........=........=..........=#",
          "#....................................L....=........===========.#",
          "#......=....F.......=...F..........=.......=.......=.....F.....#",
          "#..~~~~=............=..............=..~~~~.=.......=..~~~~.....#",
          "#..~O~~=..==========.===========...=..~O~~.=.......=..~O~~..L..#",
          "#..~~~~=..=....F...............=...=..~~~~.=.......=..~~~~.....#",
          "#..L...====..\"\"\"\"..L.....\"\"\"\"..=====.......=.......=....\"\"\"\"...#",
          "#......F.....\"\"\"\"........\"\"\"\"......F.......L.......=....\"\"\"\"...#",
          "#......=............=..............=.......=.......=...........#",
          "#..L...=....F.......=....~~~~......=..F....=..L....=....F......#",
          "#......==================~O~~=======================...........#",
          "#..\"\"\"\"=............=....~~~~......=.......=.......=..\"\"\"\".....#",
          "#..\"\"\"\"=..F.........=..............=..L....=.......=..\"\"\"\"..L..#",
          "#..\"\"\"\"=......~~~~..=..............=.......=..~~~~.=..\"\"\"\".....#",
          "#......=======~O~~==================..F....===~O~~==...........#",
          "#..L..........~~~~.........F..................~~~~......F......#",
          "################################################################"
        ],
        "spawn": {
          "x": 2,
          "y": 11
        },
        "portal": null,
        "warps": [
          {
            "x": 0,
            "y": 11,
            "toZone": 5,
            "toX": 62,
            "toY": 13,
            "toDir": "left",
            "label": "Quay về ZONE 5"
          }
        ],
        "structures": [
          {
            "kind": "gym_arch",
            "x": 28,
            "y": 10,
            "w": 5,
            "h": 2,
            "walkable": true
          },
          {
            "kind": "vending",
            "x": 48,
            "y": 11,
            "w": 1,
            "h": 2
          },
          {
            "kind": "campfire",
            "x": 55,
            "y": 17,
            "w": 2,
            "h": 2
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 15,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "bench",
            "x": 55,
            "y": 19,
            "w": 2,
            "h": 1,
            "walkable": true
          },
          {
            "kind": "firework",
            "x": 29,
            "y": 31,
            "w": 2,
            "h": 1
          },
          {
            "kind": "waypoint",
            "x": 8,
            "y": 14,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 52,
            "pairY": 28,
            "wpLabel": "Đi nhanh Khu Đông Nam"
          },
          {
            "kind": "waypoint",
            "x": 52,
            "y": 28,
            "w": 1,
            "h": 1,
            "walkable": true,
            "pairX": 8,
            "pairY": 14,
            "wpLabel": "Về nhanh Trung Tâm"
          },
          {
            "kind": "bench",
            "x": 13,
            "y": 22,
            "w": 2,
            "h": 1,
            "walkable": true
          }
        ]
      }
    ]
  }
];
