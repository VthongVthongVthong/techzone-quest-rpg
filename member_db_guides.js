// ============================================================================
// LIVE-VERIFIED DATABASE GUIDES PER MEMBER (FOR "📘 SỔ KIẾN THỨC -> 🗄️ DATABASE PHẦN CỦA TÔI")
// Audited against Supabase PostgreSQL 17 LIVE (60 tables, 7 Views, 2 SPs) & Git commits up to Dec 2026!
// Clearly separates: Owned Tables vs Shared/Co-authored vs Read-Only Cross-Module Tables + old_readme Diffs!
// ============================================================================

window.MEMBER_DB_GUIDES = {
  thong_hrm: {
    owner: 'Huỳnh Viễn Thông (MSSV: 3123411287)',
    roleSummary: 'Nhóm trưởng • Kiến trúc CSDL 3NF (60 bảng), Xác thực JWT/Bcrypt, RBAC & Audit Logs, Quản lý Tài khoản (Admin 20đ), Pháp nhân Công ty & Trung tâm Báo cáo TCOW/Ma trận.',
    dbStats: 'Supabase PostgreSQL 17 LIVE: <strong>60 bảng</strong> chuẩn 3NF • <strong>7 Views</strong> • <strong>2 Stored Procedures</strong> • <strong>5 Roles</strong> • Khóa public PostgREST API bằng <code>REVOKE ALL</code> (<code>20261106</code>).',
    ownedTables: [
      {
        name: 'users', rows: '60',
        keys: 'PK(user_id), UQ(username), UQ(email), UQ(employee_id)',
        fks: 'employee_id → employees(employee_id) [ON DELETE CASCADE]',
        notes: 'Lưu password_hash (Bcrypt), is_active (khóa/mở & Soft Delete), avatar_url, last_login. Nhờ UNIQUE(employee_id) đảm bảo quan hệ 1-1 chặt ngay tầng DB!'
      },
      {
        name: 'roles', rows: '5',
        keys: 'PK(role_id), UQ(role_code)',
        fks: '—',
        notes: '5 vai trò LIVE: ADMIN, HR_MANAGER, STORE_MANAGER, EMPLOYEE, DIRECTOR (thêm ở migration 20261020_director_role.sql — old_readme ghi 4 vai trò là đã cũ!).'
      },
      {
        name: 'permissions', rows: '18',
        keys: 'PK(permission_id), UQ(permission_code)',
        fks: '—',
        notes: 'Danh mục 18 quyền chia 7 module (ATTENDANCE, EMPLOYEE, LEAVE, PAYROLL, REPORT, STORE, SYSTEM).'
      },
      {
        name: 'role_permissions', rows: '45',
        keys: 'PK(role_id, permission_id)',
        fks: 'role_id → roles [CASCADE], permission_id → permissions [CASCADE]',
        notes: 'Bảng trung gian chuẩn hóa quan hệ M-N giữa roles và permissions, phục vụ /roles/matrix và nạp permissions vào /auth/me.'
      },
      {
        name: 'user_roles', rows: '60',
        keys: 'PK(user_id, role_id)',
        fks: 'user_id → users [CASCADE], role_id → roles [CASCADE]',
        notes: 'Có assigned_by, assigned_at. Tầng App giới hạn 1 tài khoản = 1 vai trò chính (đổi role sẽ DELETE cũ rồi INSERT mới).'
      },
      {
        name: 'audit_logs', rows: '950+',
        keys: 'PK(log_id BIGINT)',
        fks: 'user_id → users(user_id) [ON DELETE SET NULL]',
        notes: 'Lưu action, entity_name, entity_id, old_values & new_values kiểu JSONB, ip_address (từ ClientIPMiddleware). Dùng SET NULL để xóa user không mất lịch sử kiểm toán!'
      },
      {
        name: 'company_profile', rows: '1',
        keys: 'PK(company_id)',
        fks: '—',
        notes: 'Tạo ở 20261105_company_profile.sql. Lưu tên pháp nhân, MST, địa chỉ, SĐT công ty cho GET /reports/company-profile (in A4 & tiêu đề Excel).'
      }
    ],
    sharedTables: [
      {
        name: 'projects & project_members',
        withWhom: 'Thông (nền tảng & CRUD cơ bản) + Bảo (mở rộng project_roles, project_role_allowances, bậc thang 0%/50%/100%)',
        notes: 'PK(project_id), UQ(project_code), UQ(project_id, employee_id). Phụ cấp dự án cộng vào bảng lương.'
      },
      {
        name: 'sp_generate_monthly_payroll & sp_calculate_monthly_commission',
        withWhom: 'Thông (viết nền tảng 2 SP ban đầu) + Bảo (nâng cấp SP lương 3 tham số fault-tolerant, advisory lock) + Kiên (nghiệp vụ doanh số/hoa hồng)',
        notes: 'Khi cô hỏi, nói rõ mình xây nền tảng SP & cơ chế gọi, còn công thức công chuẩn cố định/bậc thang là Bảo nâng cấp sau!'
      },
      {
        name: '4 Views Báo Cáo & RBAC',
        withWhom: 'Thông thiết kế ban đầu',
        notes: 'v_user_active_permissions, v_annual_salary_summary (vẫn dùng in lương năm — Bảo sửa chỉ lấy CONFIRMED/PAID), v_monthly_hr_status_report & v_hr_demographics_report (xem cảnh báo bên dưới!).'
      }
    ],
    crossReadTables: [
      { owner: 'Hải (Nhân sự & HĐ)', tables: 'employees (full_name Generated), departments (cây parent_id), positions, education_levels, contracts (LEFT JOIN LATERAL tránh fan-out!), resignation_requests (Thông làm phần tự khóa users.is_active=FALSE khi duyệt)' },
      { owner: 'Bảo (Lương & Nghỉ phép)', tables: 'payrolls (nguồn TCOW & 3 Ma trận Q1–Q4), payroll_details (12 cấu phần), payroll_manual_adjustments (check Smart Delete), leave_requests & leave_types (nguồn /leave-summary & trạng thái ON_LEAVE)' },
      { owner: 'Kiên (Cửa hàng, Chấm công, Sales)', tables: 'stores (phân bổ by_store & scoping STORE_MANAGER), attendances (nguồn /attendance-summary), employee_sales (total_revenue & kpi_rate Generated), commissions, overtime_requests (check Smart Delete)' }
    ],
    oldReadmeDiffs: [
      '<strong>Quy mô DB:</strong> <code>old_readme</code> ghi <strong>56 bảng / 4 roles</strong> → Thực tế LIVE hiện là <strong>60 bảng / 5 roles</strong> (thêm <code>DIRECTOR</code>, <code>promotion_requests</code>, <code>contract_amendments</code>, <code>department_positions</code>...).',
      '<strong>Connection Pool (database.py):</strong> <code>old_readme</code> ghi <code>pool_size=5, max_overflow=5</code> → Code LIVE là <code>pool_size=3, max_overflow=0, pool_recycle=300, pool_pre_ping=True</code> + <code>release_connection(db)</code> cho Supabase Session Pooler.',
      '<strong>Quyền ADMIN (deps.py):</strong> <code>old_readme</code> ghi ADMIN bypass mọi quyền → Code LIVE <strong>ĐÃ GỠ BYPASS</strong>! Router nghiệp vụ gắn <code>staff_scope</code> hạ ADMIN thành EMPLOYEE; Reports dùng <code>require_strict_roles(["DIRECTOR","HR_MANAGER"])</code>.',
      '<strong>Truy vấn Reports dùng View hay SQL?:</strong> <code>old_readme</code> ghi <code>/monthly-status</code> &amp; <code>/demographics</code> đọc thẳng View cũ → Code LIVE (commits <code>1c6fb15</code>, <code>1ce044a</code>) đã chuyển sang <strong>SQL trực tiếp dùng <code>LEFT JOIN LATERAL</code></strong> trên <code>contracts</code> để chốt quân số Point-in-time theo kỳ <code>YYYY-MM</code> không nhân đôi dòng!',
      '<strong>Token xuất Excel:</strong> <code>old_readme</code> truyền <code>?token=</code> trên URL → Code LIVE <strong>ĐÃ CẤM</strong>, dùng <code>Authorization: Bearer</code> qua <code>api.getBlob()</code>.',
      '<strong>Reset Password:</strong> <code>POST /users/{id}/reset-password</code> luôn reset về <code>TechZone@2026</code> (không nhận body) và ghi Audit Log.',
      '<strong>Smart Delete Edge Case cần nhớ:</strong> <code>users.py</code> đang check 4 bảng tham chiếu, nhưng DB LIVE có <strong>18 bảng</strong> chứa FK <code>NO ACTION</code> trỏ về <code>users.user_id</code> — nắm sẵn để trả lời nếu cô hỏi!'
    ],
    mermaid: `erDiagram
    employees ||--o| users : "1-1 (UNIQUE employee_id, CASCADE)"
    users ||--o{ user_roles : "1-N (App: 1 role)"
    roles ||--o{ user_roles : "1-N (5 roles LIVE)"
    roles ||--o{ role_permissions : "M-N (45 rows)"
    permissions ||--o{ role_permissions : "M-N (18 perms)"
    users ||--o{ audit_logs : "1-N (JSONB, SET NULL)"
    company_profile {
        int company_id PK
        string company_name
        string tax_code
    }`
  },

  hai_hrm: {
    owner: 'Lê Phan Nguyên Hải (MSSV: 3121411081)',
    roleSummary: 'Hồ sơ Nhân sự, Cơ cấu Tổ chức, Hợp đồng & Phụ lục bất biến, Điều chuyển/Thăng chức, Nghỉ việc (No Self-Approval), Backup DB & AI HR Copilot (LangGraph Self-RAG).',
    dbStats: 'Sở hữu trực tiếp <strong>13 bảng</strong> (Nhân sự, Tổ chức, Hợp đồng, Phụ lục, Thăng chức, Nghỉ việc & AI Copilot) trong tổng 60 bảng LIVE.',
    ownedTables: [
      { name: 'employees', rows: '61', keys: 'PK(employee_id), UQ(employee_code, identity_card, company_email)', fks: 'store_id, department_id, position_id, education_level_id', notes: 'full_name là Generated Column; migration 20261201 tách 1 từ Họ vào last_name, đẩy tên đệm sang first_name.' },
      { name: 'departments & department_positions', rows: '5 / map', keys: 'PK(department_id), PK(department_id, position_id)', fks: 'parent_id → departments (cây đệ quy)', notes: 'department_positions (20261130) ràng buộc chức vụ hợp lệ theo từng phòng ban.' },
      { name: 'positions & education_levels', rows: '9 / 5', keys: 'PK(position_id), PK(education_level_id)', fks: 'positions.default_role_id → roles (20261202)', notes: 'default_role_id tự map vai trò RBAC tương ứng khi bổ nhiệm/thăng chức.' },
      { name: 'contracts & contract_amendments', rows: '72 / PL', keys: 'PK(contract_id), UQ(contract_number), UQ(PL-YYYY-NNNN)', fks: 'employee_id [CASCADE], contract_id', notes: 'Trigger trg_contracts_protect_terms chặn sửa thẳng lương HĐ đã ký; hàm fn_contract_effective_terms tính điều khoản hiệu lực.' },
      { name: 'promotion_requests & position_histories', rows: 'Live', keys: 'PK(request_id), PK(history_id)', fks: 'employee_id, old/new position & store, approved_by → users', notes: 'Hỗ trợ TRANSFER | PROMOTION | DEMOTION kèm ngày hiệu lực (20261129–20261204).' },
      { name: 'resignation_requests', rows: '5', keys: 'PK(resignation_id)', fks: 'employee_id, contract_id, created_by/approved_by → users', notes: 'Chặn tuyệt đối tự duyệt (No Self-Approval kể cả DIRECTOR); khi duyệt tự khóa users.is_active=FALSE.' },
      { name: 'ai_chat_messages, ai_chat_action_proposals, policy_embeddings', rows: 'AI', keys: 'PK + vector(embedding)', fks: 'user_id → users, employee_id → employees', notes: 'Phục vụ LangGraph Self-RAG (grader_node/rewrite_node max 2 vòng, release_connection(db) tránh nghẽn pool).' }
    ],
    sharedTables: [],
    crossReadTables: [
      { owner: 'Thông (Auth & RBAC)', tables: 'users, roles, user_roles (cập nhật role khi thăng chức & khóa is_active khi nghỉ việc), audit_logs' },
      { owner: 'Kiên (Chi nhánh)', tables: 'stores (gắn cửa hàng công tác & điều chuyển chi nhánh)' }
    ],
    oldReadmeDiffs: [
      '<strong>Mới bổ sung sau README cũ:</strong> Các bảng <code>promotion_requests</code> (<code>20261129</code>), <code>contract_amendments</code> + trigger <code>trg_contracts_protect_terms</code>, <code>department_positions</code> (<code>20261130</code>), <code>positions.default_role_id</code> (<code>20261202</code>) và migration chuẩn hóa họ tên <code>20261201</code>.',
      '<strong>Backup DB:</strong> <code>GET /admin/backup</code> dùng <code>pg_dump</code> (có Docker fallback, che <code>stderr</code> tránh lộ thông tin).'
    ],
    mermaid: `erDiagram
    departments ||--o{ department_positions : "1-N"
    positions ||--o{ department_positions : "1-N"
    roles ||--o{ positions : "default_role_id"
    employees ||--o{ contracts : "1-N"
    contracts ||--o{ contract_amendments : "PL-YYYY-NNNN (immutable)"
    employees ||--o{ promotion_requests : "TRANSFER/PROMO/DEMO"
    employees ||--o{ resignation_requests : "No Self-Approval"`
  },

  bao_hrm: {
    owner: 'Võ Hoàng Bảo (MSSV: 3123411030)',
    roleSummary: 'Tính lương & Chốt kỳ (Advisory Lock, Excel Round-Trip), Phụ cấp dự án bậc thang, Nghỉ phép 2 cấp, Đăng ký OT, Lưu trữ Cloudinary & Thông báo Mobile.',
    dbStats: 'Sở hữu trực tiếp <strong>15 bảng</strong> (Payroll, Import Excel, Project Allowance, Leave, OT Request, Notifications) + nâng cấp <code>sp_generate_monthly_payroll</code>.',
    ownedTables: [
      { name: 'payrolls & payroll_details', rows: '308 / 2.677', keys: 'PK(payroll_id), UQ(employee_id, salary_period)', fks: 'employee_id, store_id, payroll_id [CASCADE]', notes: 'sp_generate_monthly_payroll (3 tham số fault-tolerant) + pg_advisory_xact_lock chống race condition; 12 cấu phần lương.' },
      { name: 'payroll_manual_adjustments, payroll_policy_settings, payroll_period_bonuses, payroll_period_overrides', rows: 'Config', keys: 'PK', fks: 'payroll_id, edited_by/created_by → users', notes: 'Chính sách lương, thưởng kỳ, điều chỉnh thủ công và override ngày công chuẩn.' },
      { name: 'payroll_import_batches & payroll_import_overrides', rows: 'Import', keys: 'PK(batch_id), PK(override_id)', fks: 'batch_id, employee_id, imported_by → users', notes: 'Excel Round-Trip có sheet ẩn _TZ_META; /import/preview luôn await db.rollback() trong finally:.' },
      { name: 'project_roles & project_role_allowances', rows: 'Tiered', keys: 'PK(role_code), PK(id)', fks: 'project_id, role_code', notes: 'Phụ cấp dự án bậc thang PROJECT_ALLOWANCE 0% / 50% / 100% theo ngày công (20261205).' },
      { name: 'leave_types, leave_requests, public_holidays', rows: '6 / 74 / lễ', keys: 'PK', fks: 'employee_id, leave_type_id, store_manager_id, hr_approver_id', notes: 'Duyệt 2 cấp STORE_APPROVED → HR_APPROVED, hỗ trợ nộp hộ qua POST /leaves; holiday_paid_days (20261123) chỉ loại Chủ nhật khỏi mẫu số.' },
      { name: 'overtime_requests, overtime_request_events, notifications, notification_reads', rows: '51+', keys: 'PK', fks: 'employee_id, store_id, user_id → users', notes: 'overtime_requests tách rời khỏi SP tính lương (đi qua đối soát OT); storage.py ký SHA-1 Cloudinary + fallback local.' }
    ],
    sharedTables: [],
    crossReadTables: [
      { owner: 'Thông (Auth & Reports)', tables: 'users, audit_logs, v_annual_salary_summary (chỉ cộng CONFIRMED/PAID — commit 9feaa5d)' },
      { owner: 'Kiên (Chấm công & Sales)', tables: 'attendances (qua fn_attendance_payable_hours), work_schedules, commissions' }
    ],
    oldReadmeDiffs: [
      '<strong>Mới cập nhật LIVE:</strong> <code>sp_generate_monthly_payroll</code> 3 tham số fault-tolerant (<code>20261120</code>), <code>fn_attendance_payable_hours</code> giao thoa ca cố định (<code>20261122</code>), <code>holiday_paid_days</code> (<code>20261123</code>), <code>PROJECT_ALLOWANCE</code> bậc thang 0/50/100% (<code>20261205</code>), <code>annual_salary</code> chỉ tính <code>CONFIRMED/PAID</code>.'
    ],
    mermaid: `erDiagram
    employees ||--o{ payrolls : "UQ(emp, period)"
    payrolls ||--o{ payroll_details : "12 components"
    payrolls ||--o| payroll_manual_adjustments : "1-1"
    payroll_import_batches ||--o{ payroll_import_overrides : "_TZ_META"
    employees ||--o{ leave_requests : "2-level approval"
    leave_types ||--o{ leave_requests : "1-N"`
  },

  kien_hrm: {
    owner: 'Đoàn Trung Kiên (MSSV: 3123411166)',
    roleSummary: 'Chi nhánh & Geofence GPS/CIDR Wi-Fi, Phân ca & Lịch cố định, Chấm công Web/Mobile, Đối soát OT (Interval Algebra) & Doanh số/Hoa hồng.',
    dbStats: 'Sở hữu trực tiếp <strong>19 bảng</strong> (Stores, Geofence/CIDR, Shifts/Schedules, Attendances/Proofs, OT Reconciliations, Sales & Commissions).',
    ownedTables: [
      { name: 'stores, store_geofences, mobile_store_geofences, store_web_attendance_networks', rows: '6+', keys: 'PK(store_id), UQ(store_code)', fks: 'store_id, manager_employee_id → employees', notes: 'Mobile Geofence Haversine mặc định 150m + GPS (-15..120s); Web CIDR kiểm tra socket IP thật (không tin raw X-Forwarded-For).' },
      { name: 'work_shifts, work_schedules, work_schedule_audits, fixed_schedule_rules, fixed_schedule_audits', rows: 'Ca/Lịch', keys: 'PK', fks: 'employee_id, store_id, shift_id, fixed_rule_id', notes: 'Chặn xóa ca đang tham chiếu bằng HTTP 409 SCHEDULE_REFERENCED; audit mọi thay đổi lịch.' },
      { name: 'attendances, attendance_photo_proofs, mobile_attendance_proofs, attendance_overtime_approvals', rows: '3.900+', keys: 'PK(attendance_id)', fks: 'employee_id, store_id, shift_id', notes: 'Snapshot lưu trong attendances.attendance_context JSONB (KHÔNG phải bảng riêng!); đi trễ làm tròn ceil() (15p01s→16p); JPEG kèm JWT photo_nonce; HR MANUAL_SUPPLEMENT + PDF sync.' },
      { name: 'overtime_reconciliations (+ events, cases, case_events)', rows: 'OT Ledger', keys: 'PK, UQ(request_id)', fks: 'overtime_requests, employee_id, store_id, reviewer → users', notes: 'Đại số khoảng thời gian microsecond (union_intervals, subtract_intervals); hệ số 1.5x/2.0x/3.0x; MD5 ot_reconciliation_source_signature phát hiện đổi nguồn.' },
      { name: 'employee_sales & commissions', rows: '69 / 69', keys: 'UQ(employee_id, salary_period), UQ(sale_record_id)', fks: 'employee_id, store_id, sale_record_id [CASCADE]', notes: 'total_revenue & kpi_achievement_rate là Generated Columns; 1-1 với commissions.' }
    ],
    sharedTables: [],
    crossReadTables: [
      { owner: 'Thông (Auth & SP)', tables: 'users, audit_logs, sp_calculate_monthly_commission' },
      { owner: 'Bảo (OT Request & Payroll)', tables: 'overtime_requests (nguồn đầu vào đối soát OT), payrolls (Mobile xem phiếu lương)' }
    ],
    oldReadmeDiffs: [
      '<strong>Lưu ý chống nhầm:</strong> Snapshot lịch/mạng chấm công nằm trong cột <code>attendances.attendance_context JSONB</code> (không tạo bảng snapshot riêng); bù giờ <code>20261122</code> đã thay thế cách tính cũ; bổ sung MD5 <code>ot_reconciliation_source_signature</code> (<code>20261107</code>) và HR <code>MANUAL_SUPPLEMENT</code> (<code>be921e8</code>).'
    ],
    mermaid: `erDiagram
    stores ||--o| mobile_store_geofences : "150m Haversine"
    stores ||--o{ store_web_attendance_networks : "CIDR IP"
    employees ||--o{ attendances : "attendance_context JSONB"
    overtime_requests ||--o| overtime_reconciliations : "Interval Algebra"
    employees ||--o{ employee_sales : "Generated total_revenue"
    employee_sales ||--o| commissions : "1-1"`
  }
};

window.renderMyDatabasePanelHtml = function(courseSlug) {
  const g = window.MEMBER_DB_GUIDES[courseSlug] || window.MEMBER_DB_GUIDES.thong_hrm;
  const e = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const ownedRows = g.ownedTables.map(t => `
    <tr>
      <td><strong><code>${e(t.name)}</code></strong><div style="font-size:0.7rem;color:#64748b;">~${e(t.rows)} dòng</div></td>
      <td style="font-size:0.76rem;"><code>${e(t.keys)}</code></td>
      <td style="font-size:0.76rem;">${e(t.fks)}</td>
      <td style="font-size:0.78rem;">${e(t.notes)}</td>
    </tr>
  `).join('');

  const sharedHtml = g.sharedTables.length ? `
    <div style="margin-top:12px;">
      <div style="font-weight:900;font-size:0.9rem;color:#b45309;margin-bottom:5px;">🤝 Bảng / Stored Procedure / Views Phối Hợp Chung:</div>
      ${g.sharedTables.map(s => `
        <div class="dex-entry" style="background:#fffbeb;border-color:#d97706;">
          <div style="font-weight:900;font-size:0.84rem;color:#92400e;"><code>${e(s.name)}</code> — <span style="font-weight:700;">${e(s.withWhom)}</span></div>
          <div style="font-size:0.79rem;margin-top:3px;color:#334155;">${e(s.notes)}</div>
        </div>
      `).join('')}
    </div>
  ` : '';

  const crossHtml = `
    <div style="margin-top:12px;">
      <div style="font-weight:900;font-size:0.9rem;color:#475569;margin-bottom:5px;">🔗 Bảng Của Đồng Đội (Chỉ Đọc / JOIN Chéo — KHÔNG nhận nhầm là mình làm CRUD!):</div>
      ${g.crossReadTables.map(c => `
        <div class="dex-entry" style="background:#f8fafc;border-color:#94a3b8;">
          <strong style="color:#1e3a8a;font-size:0.82rem;">👤 ${e(c.owner)}:</strong>
          <span style="font-size:0.8rem;color:#334155;"> ${e(c.tables)}</span>
        </div>
      `).join('')}
    </div>
  `;

  const diffHtml = `
    <div style="margin-top:12px;background:#fff1f2;border:2.5px solid #e11d48;border-radius:12px;padding:10px 12px;">
      <div style="font-weight:900;font-size:0.88rem;color:#be123c;margin-bottom:6px;">⚠️ CẢNH BÁO LỆCH SO VỚI <code>old_readme</code> (Đã Cập Nhật Theo Commit LIVE!):</div>
      <ul style="margin:0;padding-left:18px;font-size:0.8rem;line-height:1.58;color:#1e293b;">
        ${g.oldReadmeDiffs.map(d => `<li style="margin-bottom:4px;">${d}</li>`).join('')}
      </ul>
    </div>
  `;

  const svgBlock = (courseSlug === 'thong_hrm' && typeof SVG_ERD_DIAGRAM !== 'undefined' && SVG_ERD_DIAGRAM)
    ? `<div style="margin-top:12px;"><div style="font-weight:900;font-size:0.88rem;color:#1e3a8a;margin-bottom:6px;">🖼️ Sơ Đồ ERD Toàn Cảnh 3 Nhóm (Nhóm 1 là bảng Thông sở hữu trực tiếp!):</div><div class="erd-svg-wrap">${SVG_ERD_DIAGRAM}</div></div>`
    : '';

  return `
    <div style="background:#eff6ff;border:2.5px solid #1d4ed8;border-radius:12px;padding:10px 12px;margin-bottom:10px;">
      <div style="font-weight:900;font-size:0.98rem;color:#1e3a8a;">🗄️ DATABASE PHẦN CỦA BẠN — ${e(g.owner)}</div>
      <div style="font-size:0.81rem;color:#1e293b;margin-top:3px;">${e(g.roleSummary)}</div>
      <div style="font-size:0.78rem;color:#0f766e;margin-top:5px;">${g.dbStats}</div>
    </div>

    <div style="font-weight:900;font-size:0.9rem;color:#15803d;margin-bottom:5px;">✅ Bảng Bạn SỞ HỮU TRỰC TIẾP (Học kỹ PK / FK / Ràng buộc 3NF để trả lời Gói 50%–100%!):</div>
    <div style="overflow-x:auto;">
      <table class="db-ref-table" style="font-size:0.8rem;">
        <thead><tr><th>Bảng CSDL</th><th>Khóa chính / Unique</th><th>Khóa ngoại &amp; Xóa</th><th>Đặc điểm kỹ thuật LIVE</th></tr></thead>
        <tbody>${ownedRows}</tbody>
      </table>
    </div>

    ${sharedHtml}
    ${crossHtml}
    ${diffHtml}
    ${svgBlock}

    <div class="insp-code-wrap" style="margin-top:12px;">
      <div class="insp-code-bar">
        <span>🧜‍♀️ Sơ Đồ Mermaid ERD Riêng Phần Của Bạn</span>
        <button type="button" class="c-btn sm mint" onclick="try{navigator.clipboard.writeText(window.MEMBER_DB_GUIDES['${courseSlug}'].mermaid)}catch{};SFX.coin();this.textContent='✅ Đã Copy!'">📋 Copy Mermaid</button>
      </div>
      <pre class="insp-pre" style="max-height:200px;">${e(g.mermaid)}</pre>
    </div>
  `;
};
