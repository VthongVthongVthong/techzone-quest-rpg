// ============================================================================
// CODE PREVIEWS LIBRARY — LIVE-VERIFIED FUNCTION & SQL EXCERPTS FOR QUESTIONS
// Powers the "👁️ Preview Code" toggle in Wild/Boss Battles & Mock Oral Exam
// Covers all 4 SGU TechZone HRM courses (Thông, Hải, Bảo, Kiên)
// ============================================================================
(function () {
  'use strict';

  const NON_CODE_QIDS = new Set(['w1_1', 'w6_1', 'w6_5', 'w6_6']);

  const SNIPPETS = {
    // -------------------- THÔNG: ZONE 1 (CORE & 3-TIER) --------------------
    release_connection: {
      title: 'release_connection(db)',
      file: 'backend/app/core/database.py',
      lines: 'L48–L54',
      lang: 'Python',
      docId: 'database.py',
      highlight: ['def release_connection', 'await db.commit()', 'await db.rollback()'],
      code: `async def release_connection(db: AsyncSession) -> None:
    """Trả kết nối về pool: pool chỉ có 3 kết nối, không được giữ khi chờ API ngoài."""
    try:
        await db.commit()
    except SQLAlchemyError:
        await db.rollback()`
    },
    pool_config: {
      title: 'create_async_engine (Pool Config LIVE)',
      file: 'backend/app/core/database.py',
      lines: 'L12–L21',
      lang: 'Python',
      docId: 'database.py',
      highlight: ['pool_size=3', 'max_overflow=0', 'pool_pre_ping=True'],
      code: `# Giữ pool nhỏ vì session pooler Supabase giới hạn client dùng chung cho
# cùng database/role. Mỗi process tối đa 3 async + 1 sync connection;
# không cho overflow tạo thêm client khi tải tăng đột biến.
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=False,
    future=True,
    pool_size=3,
    max_overflow=0,
    pool_timeout=15,
    pool_recycle=300,
    pool_pre_ping=True
)`
    },
    get_db: {
      title: 'get_db() Dependency',
      file: 'backend/app/core/database.py',
      lines: 'L57–L65',
      lang: 'Python',
      docId: 'database.py',
      highlight: ['async def get_db', 'yield session', 'await session.rollback()', 'await session.close()'],
      code: `# Dependency cấp phát Database Session cho FastAPI
async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()`
    },
    main_config: {
      title: 'main.py + config.py (Backend Entry & Settings)',
      file: 'backend/app/main.py & backend/app/core/config.py',
      lines: 'main.py L86–L179 • config.py L91–L143',
      lang: 'Python',
      docId: 'main.py',
      highlight: ['CORSMiddleware', 'ClientIPMiddleware', 'SQLAlchemyError', 'class Settings'],
      code: `# backend/app/main.py — Middleware & Global DB Error Handler
app.add_middleware(CORSMiddleware, allow_origins=settings.CORS_ORIGINS, allow_credentials=True, ...)

class ClientIPMiddleware:
    """Gán IP thật của client vào ContextVar client_ip_var cho Audit Log."""
    async def __call__(self, scope, receive, send): ...

@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    # Đổi duplicate key -> 409, foreign key -> 422, che giấu câu SQL thô -> 500
    ...

# backend/app/core/config.py — Đọc biến môi trường bắt buộc từ backend/.env
class Settings(BaseSettings):
    DATABASE_URL: str
    SYNC_DATABASE_URL: str
    JWT_SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 480
    ENABLE_DEMO_ACCOUNTS: bool = False`
    },
    api_client: {
      title: 'class ApiClient (Frontend HTTP Client)',
      file: 'frontend-web/src/services/api.ts',
      lines: 'L135–L190',
      lang: 'TypeScript',
      docId: 'api.ts',
      highlight: ['class ApiClient', 'Authorization', 'Bearer', 'response.status === 401'],
      code: `class ApiClient {
  private baseUrl: string;
  private pendingReads = new Map<string, Promise<unknown>>();

  private getHeaders(isFormData: boolean = false): HeadersInit {
    const headers: Record<string, string> = {};
    if (!isFormData) headers['Content-Type'] = 'application/json';

    const token = tokenService.get();
    if (token && token !== 'null' && token !== 'undefined') {
      headers['Authorization'] = \`Bearer \${token}\`;
    }
    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 401) {
      clearAuth();
      window.location.href = '/login';
    }
    ...
  }
}`
    },
    api_get_blob: {
      title: 'ApiClient.getBlob() — Tải file an toàn bằng Bearer Header',
      file: 'frontend-web/src/services/api.ts',
      lines: 'L238–L255',
      lang: 'TypeScript',
      docId: 'api.ts',
      highlight: ['async getBlob', "headers['Authorization'] = `Bearer ${token}`"],
      code: `async getBlob(endpoint: string, params?: Record<string, any>): Promise<Blob> {
  const headers: Record<string, string> = {};
  const token = tokenService.get();
  if (token && token !== 'null' && token !== 'undefined') {
    headers['Authorization'] = \`Bearer \${token}\`;
  }

  // KHÔNG gắn ?token=... trên URL (tránh rò rỉ vào access log, browser history, Referer)
  const response = await fetch(this.buildUrl(endpoint, params), {
    method: 'GET',
    headers,
  });
  if (response.status === 401) {
    if (tokenService.get()) { clearAuth(); window.location.href = '/login'; }
    throw new Error('Phiên đăng nhập đã hết hạn.');
  }
  return response.blob();
}`
    },
    three_tier_deps_reports: {
      title: 'Tầng Business / API: deps.py → reports.py → PostgreSQL',
      file: 'backend/app/api/deps.py & endpoints/reports.py',
      lines: 'deps.py L163 • reports.py L710',
      lang: 'Python',
      docId: 'deps.py',
      highlight: ['Depends(require_roles', 'Depends(get_db)', 'db.execute(text('],
      code: `# Tầng 2 (Business Logic / FastAPI Endpoint):
# Nhận request từ Tầng 1 (React/TypeScript) -> kiểm tra JWT & RBAC qua deps.py
# -> truy vấn Tầng 3 (PostgreSQL) qua AsyncSession get_db()
@router.get("/payroll-fund")
async def get_payroll_fund_summary(
    period: Optional[str] = Query("2026-09"),
    store_id: Optional[int] = Query(None),
    current_user: dict = Depends(require_roles(["DIRECTOR", "HR_MANAGER", "STORE_MANAGER"])),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(text("SELECT ... FROM payrolls ..."), params)
    return {...}`
    },

    // -------------------- THÔNG: ZONE 2 (DATABASE 3NF) --------------------
    db_scale_live: {
      title: 'Kiểm kê cấu trúc PostgreSQL LIVE (Supabase)',
      file: 'Supabase public schema (LIVE 2026)',
      lines: '60 Tables • 7 Views • 2 Stored Procedures',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['60 bảng', '7 Views', '2 Stored Procedures', '5 roles'],
      code: `-- Kiểm kê trực tiếp schema public trên Supabase PostgreSQL LIVE:
-- • 60 bảng (tables): users, roles (5 vai trò: ADMIN, DIRECTOR, HR_MANAGER, STORE_MANAGER, EMPLOYEE),
--   permissions (18), role_permissions (45), user_roles (60), audit_logs, company_profile,
--   employees, departments, department_positions, positions, stores, contracts, contract_amendments,
--   promotion_requests, resignation_requests, payrolls, payroll_details, attendances, leave_requests, ...
-- • 7 Views: v_user_active_permissions, v_annual_salary_summary, v_monthly_hr_status_report,
--   v_hr_demographics_report, ...
-- • 2 Stored Procedures: sp_generate_monthly_payroll, sp_calculate_monthly_commission`
    },
    db_users_employees_1to1: {
      title: 'Quan hệ 1-1: users.employee_id UNIQUE → employees',
      file: 'PostgreSQL Schema DDL (users)',
      lines: 'Constraint UNIQUE + FK CASCADE',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['UNIQUE', 'REFERENCES employees(employee_id)', 'ON DELETE CASCADE'],
      code: `CREATE TABLE public.users (
    user_id       SERIAL PRIMARY KEY,
    username      VARCHAR(50)  UNIQUE NOT NULL,
    email         VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    employee_id   INT UNIQUE REFERENCES public.employees(employee_id) ON DELETE CASCADE,
    is_active     BOOLEAN DEFAULT TRUE,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Đặt FK employee_id (nullable + UNIQUE) trên bảng users giúp:
-- 1) Nhân viên có thể tồn tại trước khi cấp tài khoản (không cần cột user_id NULL tràn lan)
-- 2) Tài khoản hệ thống (VD: admin thuần) có thể có employee_id = NULL`
    },
    db_stored_procedures: {
      title: '2 Stored Procedures chính trong PostgreSQL',
      file: 'backend/migrations/*payroll* & *commission*',
      lines: 'sp_generate_monthly_payroll & sp_calculate_monthly_commission',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['sp_generate_monthly_payroll', 'sp_calculate_monthly_commission'],
      code: `-- 1. Tính & tổng hợp bảng lương tháng (3 tham số: kỳ lương, user tạo, employee_id tùy chọn)
CALL public.sp_generate_monthly_payroll(:period, :created_by, :employee_id);
-- -> Tính Gross, 12 cấu phần payroll_details, BHXH/BHYT/BHTN 10.5%, thuế TNCN lũy tiến, Net

-- 2. Tính hoa hồng bán lẻ theo 3 ngành hàng (Điện thoại / Laptop / Phụ kiện) & KPI
CALL public.sp_calculate_monthly_commission(:period);
-- -> Ghi nhận hoa hồng 1-1 vào bảng commissions theo doanh số employee_sales`
    },
    db_audit_logs_fk: {
      title: 'Bảng audit_logs — Bảo toàn lịch sử kiểm toán',
      file: 'PostgreSQL Schema DDL (audit_logs)',
      lines: 'FK ON DELETE SET NULL + JSONB',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['ON DELETE SET NULL', 'JSONB'],
      code: `CREATE TABLE public.audit_logs (
    log_id      BIGSERIAL PRIMARY KEY,
    user_id     INT REFERENCES public.users(user_id) ON DELETE SET NULL,
    action      VARCHAR(100) NOT NULL,
    entity_name VARCHAR(100) NOT NULL,
    entity_id   INT,
    old_values  JSONB,
    new_values  JSONB,
    ip_address  VARCHAR(50),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
    },
    db_rbac_4tables: {
      title: 'Thiết kế chuẩn hóa 3NF cho RBAC (4 bảng)',
      file: 'PostgreSQL Schema DDL (RBAC)',
      lines: 'roles, permissions, user_roles, role_permissions',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['user_roles', 'role_permissions', 'PRIMARY KEY (role_id, permission_id)'],
      code: `CREATE TABLE roles (role_id SERIAL PRIMARY KEY, role_code VARCHAR(50) UNIQUE NOT NULL, role_name VARCHAR(100));
CREATE TABLE permissions (permission_id SERIAL PRIMARY KEY, permission_code VARCHAR(100) UNIQUE NOT NULL);

CREATE TABLE user_roles (
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
    role_id INT REFERENCES roles(role_id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);
CREATE TABLE role_permissions (
    role_id       INT REFERENCES roles(role_id) ON DELETE CASCADE,
    permission_id INT REFERENCES permissions(permission_id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);`
    },
    db_payrolls_unique: {
      title: 'Ràng buộc chống trùng bảng lương trên payrolls',
      file: 'PostgreSQL Schema DDL (payrolls)',
      lines: 'UNIQUE (employee_id, salary_period)',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['UNIQUE (employee_id, salary_period)'],
      code: `CREATE TABLE public.payrolls (
    payroll_id    SERIAL PRIMARY KEY,
    employee_id   INT NOT NULL REFERENCES employees(employee_id),
    salary_period VARCHAR(7) NOT NULL,   -- VD: '2026-09'
    gross_income  NUMERIC(15,2) NOT NULL,
    net_salary    NUMERIC(15,2) NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'DRAFT',
    CONSTRAINT uq_payrolls_emp_period UNIQUE (employee_id, salary_period)
);`
    },
    db_generated_sales: {
      title: 'Cột sinh tự động (Generated Column) trên employee_sales',
      file: 'PostgreSQL Schema DDL (employee_sales)',
      lines: 'GENERATED ALWAYS AS ... STORED',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['GENERATED ALWAYS AS', 'STORED'],
      code: `CREATE TABLE public.employee_sales (
    sale_record_id    SERIAL PRIMARY KEY,
    employee_id       INT NOT NULL REFERENCES employees(employee_id),
    sale_period       VARCHAR(7) NOT NULL,
    phone_revenue     NUMERIC(15,2) DEFAULT 0,
    laptop_revenue    NUMERIC(15,2) DEFAULT 0,
    accessory_revenue NUMERIC(15,2) DEFAULT 0,
    sales_target      NUMERIC(15,2) DEFAULT 0,
    total_revenue     NUMERIC(15,2) GENERATED ALWAYS AS
                      (phone_revenue + laptop_revenue + accessory_revenue) STORED,
    kpi_achievement_rate NUMERIC(5,2) GENERATED ALWAYS AS (...) STORED
);`
    },

    // -------------------- THÔNG: ZONE 3 (SECURITY & RBAC) --------------------
    revoke_public_api: {
      title: 'Khóa PostgREST Public API trên Supabase',
      file: 'backend/migrations/20261106_revoke_public_api_access.sql',
      lines: 'L1–L9',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['REVOKE ALL ON ALL TABLES', 'FROM anon, authenticated', 'ALTER DEFAULT PRIVILEGES'],
      code: `-- Backend kết nối thẳng PostgreSQL bằng role postgres; web và mobile không dùng API tự sinh của Supabase.
REVOKE ALL ON ALL TABLES    IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON SCHEMA public                  FROM anon, authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES    FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON SEQUENCES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON FUNCTIONS FROM anon, authenticated;`
    },
    bcrypt_jwt: {
      title: 'verify_password(), get_password_hash() & create_access_token()',
      file: 'backend/app/core/security.py',
      lines: 'L7–L55',
      lang: 'Python',
      docId: 'security.py',
      highlight: ['bcrypt.gensalt()', 'bcrypt.checkpw', 'jwt.encode', 'HS256'],
      code: `def get_password_hash(password: str) -> str:
    salt = bcrypt.gensalt()  # Sinh muối ngẫu nhiên mỗi lần băm
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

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

def create_access_token(subject, roles=None, expires_delta=None) -> str:
    now = datetime.now(timezone.utc)
    expire = now + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode = {"sub": str(subject), "roles": roles or [], "iat": int(now.timestamp()), "exp": int(expire.timestamp())}
    return jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM)`
    },
    staff_scope: {
      title: 'staff_scope & Router Separation (Chặn ADMIN bypass)',
      file: 'backend/app/api/deps.py & backend/app/api/v1/router.py',
      lines: 'deps.py L102–L110 • router.py L16–L30',
      lang: 'Python',
      docId: 'deps.py',
      highlight: ['staff_scope', 'staff_roles(roles)', 'Depends(staff_scope)'],
      code: `# backend/app/api/v1/router.py — Gắn staff_scope cho mọi router nghiệp vụ HR/Payroll/Reports
api_router.include_router(employees.router, prefix="/employees", dependencies=[Depends(staff_scope)])
api_router.include_router(payrolls.router,  prefix="/payrolls",  dependencies=[Depends(staff_scope)])
api_router.include_router(reports.router,   prefix="/reports",   dependencies=[Depends(staff_scope)])

# backend/app/api/deps.py — Lọc bỏ vai trò ADMIN khỏi scope nghiệp vụ
def staff_scope(request: Request):
    request.state.staff_scope = True

# Trong get_current_user():
roles = list({row["role_code"] for row in perm_rows if row["role_code"]})
if getattr(request.state, "staff_scope", False):
    roles = staff_roles(roles)  # Loại bỏ 'ADMIN' -> gọi /reports hay /payrolls sẽ bị 403 Forbidden!`
    },
    require_strict_roles: {
      title: 'require_strict_roles(allowed_roles)',
      file: 'backend/app/api/deps.py',
      lines: 'L163–L177',
      lang: 'Python',
      docId: 'deps.py',
      highlight: ['def require_strict_roles', 'HTTP_403_FORBIDDEN'],
      code: `def require_strict_roles(allowed_roles: List[str]):
    """
    Dependency kiểm tra vai trò NGHIÊM NGẶT (Strict RBAC).
    Chỉ cho phép chính xác các roles được chỉ định (KHÔNG tự động bypass cho ADMIN).
    Dành cho các phân hệ bảo mật nhạy cảm (như Báo cáo quản trị chỉ Giám đốc & HR được xem).
    """
    def role_checker(current_user: dict = Depends(get_current_user)):
        user_roles = current_user.get("roles", [])
        if not any(role in allowed_roles for role in user_roles):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Truy cập bị từ chối. Yêu cầu một trong các vai trò: {', '.join(allowed_roles)}"
            )
        return current_user
    return role_checker`
    },
    refresh_user: {
      title: 'refreshUser() trong AuthContext.tsx',
      file: 'frontend-web/src/contexts/AuthContext.tsx',
      lines: 'L135–L152',
      lang: 'TypeScript',
      docId: 'AuthContext.tsx',
      highlight: ['const refreshUser', 'authApi.getMe()', 'setUser(authUser)', 'userService.set(authUser)'],
      code: `const refreshUser = useCallback(async () => {
  try {
    const profile = await authApi.getMe();
    const authUser: AuthUser = {
      user_id: profile.user_id,
      username: profile.username,
      full_name: profile.full_name,
      avatar_url: profile.avatar_url,
      roles: profile.roles,
      permissions: profile.permissions,
      employee_id: profile.employee_id,
      store_id: profile.store_id,
      store_name: profile.store_name,
    };
    setUser(authUser);
    userService.set(authUser);  // Đồng bộ cả React state lẫn localStorage ngay lập tức
  } catch (error) {
    clearAuth();
  }
}, []);`
    },
    login_rate_limit: {
      title: 'login_failures Rate Limiter (5 lần / 5 phút)',
      file: 'backend/app/api/v1/endpoints/auth.py',
      lines: 'L22–L24 & login()',
      lang: 'Python',
      docId: 'auth.py',
      highlight: ['UserRateLimiter(max_requests=5, window_seconds=300)', '429'],
      code: `# 5 lần sai trong 5 phút cho cùng IP và tài khoản thì tạm chặn; đăng nhập đúng xóa bộ đếm.
login_failures = UserRateLimiter(max_requests=5, window_seconds=300)

# Trong POST /api/v1/auth/login:
rate_key = f"{client_ip}:{login_data.username.strip().lower()}"
if login_failures.is_blocked(rate_key):
    raise HTTPException(
        status_code=status.HTTP_429_TOO_MANY_REQUESTS,
        detail="Bạn đã nhập sai mật khẩu quá 5 lần. Vui lòng thử lại sau 5 phút."
    )`
    },

    // -------------------- THÔNG: ZONE 4 (CRUD 5 ĐIỂM) --------------------
    reset_password: {
      title: 'POST /users/{user_id}/reset-password',
      file: 'backend/app/api/v1/endpoints/users.py',
      lines: 'L402–L424',
      lang: 'Python',
      docId: 'users.py',
      highlight: ['DEFAULT_RESET_PASSWORD', 'get_password_hash', 'require_roles(["ADMIN"])'],
      code: `DEFAULT_RESET_PASSWORD = "TechZone@2026"

@router.post("/{user_id}/reset-password")
async def reset_user_password(
    user_id: int, request: Request,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(require_roles(["ADMIN"]))
):
    user_res = await db.execute(text("SELECT user_id, username FROM users WHERE user_id = :id;"), {"id": user_id})
    user_row = user_res.mappings().first()
    if not user_row:
        raise HTTPException(status_code=404, detail="Không tìm thấy tài khoản.")

    hashed = get_password_hash(DEFAULT_RESET_PASSWORD)
    await db.execute(
        text("UPDATE users SET password_hash = :hash, updated_at = CURRENT_TIMESTAMP WHERE user_id = :id;"),
        {"hash": hashed, "id": user_id}
    )
    await db.commit()`
    },
    linkable_employees: {
      title: 'GET /api/v1/users/linkable-employees',
      file: 'backend/app/api/v1/endpoints/users.py',
      lines: 'L59–L77',
      lang: 'Python',
      docId: 'users.py',
      highlight: ['/linkable-employees', 'require_roles(["ADMIN"])', 'e.employee_id, e.employee_code, e.full_name'],
      code: `@router.get(
    "/linkable-employees",
    summary="Danh sách nhân viên để gắn vào tài khoản (chỉ thông tin định danh)",
    description="Chỉ ADMIN. Không trả lương, CCCD hay dữ liệu nghiệp vụ."
)
async def list_linkable_employees(
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(require_roles(["ADMIN"]))
):
    res = await db.execute(text("""
        SELECT e.employee_id, e.employee_code, e.full_name, e.phone, e.employment_status,
               s.store_name, d.department_name, pos.position_name
        FROM employees e
        LEFT JOIN stores s ON e.store_id = s.store_id
        LEFT JOIN departments d ON e.department_id = d.department_id
        LEFT JOIN positions pos ON e.position_id = pos.position_id
        ORDER BY e.employee_code;
    """))
    return [dict(r) for r in res.mappings().all()]`
    },
    change_password_lock: {
      title: 'POST /auth/change-password (Khóa dòng FOR UPDATE)',
      file: 'backend/app/api/v1/endpoints/auth.py',
      lines: 'L50–L66',
      lang: 'Python',
      docId: 'auth.py',
      highlight: ['FOR UPDATE', 'verify_password', 'get_password_hash'],
      code: `@router.post("/change-password")
async def change_password(payload: PasswordChange, db: AsyncSession = Depends(get_db), current_user: dict = Depends(get_current_user)):
    # Khóa bi quan dòng tài khoản đang đổi mật khẩu để tránh xung đột cập nhật đồng thời
    row = (await db.execute(
        text("SELECT password_hash FROM users WHERE user_id = :id FOR UPDATE"),
        {"id": current_user["user_id"]}
    )).mappings().first()

    if not verify_password(payload.current_password.get_secret_value(), row["password_hash"]):
        raise HTTPException(status_code=400, detail="Mật khẩu hiện tại không đúng.")

    await db.execute(
        text("UPDATE users SET password_hash = :hash, updated_at = CURRENT_TIMESTAMP WHERE user_id = :id"),
        {"hash": get_password_hash(payload.new_password.get_secret_value()), "id": current_user["user_id"]}
    )
    await db.commit()`
    },
    smart_delete: {
      title: 'DELETE /users/{user_id} — Smart Soft / Hard Delete',
      file: 'backend/app/api/v1/endpoints/users.py',
      lines: 'L445–L495',
      lang: 'Python',
      docId: 'users.py',
      highlight: ['user_id == current_user["user_id"]', 'total_refs', 'is_active = FALSE', 'DELETE FROM users'],
      code: `async def delete_user(user_id: int, request: Request, db: AsyncSession = Depends(get_db), current_user: dict = Depends(require_roles(["ADMIN"]))):
    if user_id == current_user["user_id"]:
        raise HTTPException(400, "Bạn không thể tự xóa tài khoản của chính mình.")

    check_refs = await db.execute(text("""
        SELECT
            (SELECT COUNT(*) FROM contracts WHERE created_by = :uid OR activated_by = :uid OR terminated_by = :uid) AS cnt_contracts,
            (SELECT COUNT(*) FROM resignation_requests WHERE created_by = :uid OR approved_by = :uid) AS cnt_resignations,
            (SELECT COUNT(*) FROM overtime_requests WHERE created_by = :uid OR reviewed_by = :uid OR cancelled_by = :uid OR revoked_by = :uid) AS cnt_ot,
            (SELECT COUNT(*) FROM payroll_manual_adjustments WHERE edited_by = :uid) AS cnt_payroll;
    """), {"uid": user_id})
    total_refs = sum(check_refs.mappings().first().values())

    if total_refs > 0:
        # SOFT DELETE — giữ toàn vẹn lịch sử giao dịch
        await db.execute(text("UPDATE users SET is_active = FALSE WHERE user_id = :id"), {"id": user_id})
    else:
        # HARD DELETE — tài khoản sạch chưa phát sinh chứng từ
        await db.execute(text("DELETE FROM user_roles WHERE user_id = :id"), {"id": user_id})
        await db.execute(text("DELETE FROM users WHERE user_id = :id"), {"id": user_id})`
    },
    update_user_guards: {
      title: 'PUT /users/{user_id} — 2 Chốt chặn tự bảo vệ của ADMIN',
      file: 'backend/app/api/v1/endpoints/users.py',
      lines: 'L244–L350',
      lang: 'Python',
      docId: 'users.py',
      highlight: ['user_id == current_user["user_id"]', 'is_active is False', 'ADMIN'],
      code: `# 1. Trong PUT /users/{user_id} & PUT /users/{user_id}/status:
if user_id == current_user["user_id"] and user_in.is_active is False:
    raise HTTPException(400, "Bạn không thể tự khóa tài khoản của chính mình.")

# 2. Trong PUT /users/{user_id}/roles:
if user_id == current_user["user_id"] and "ADMIN" not in new_role_codes:
    raise HTTPException(400, "Bạn không thể tự gỡ vai trò ADMIN của chính mình.")`
    },
    create_user: {
      title: 'POST /api/v1/users — Validation trước khi INSERT',
      file: 'backend/app/api/v1/endpoints/users.py',
      lines: 'L131–L178',
      lang: 'Python',
      docId: 'users.py',
      highlight: ['WHERE username = :username OR email = :email', 'employee_id', 'get_password_hash'],
      code: `async def create_user(request: Request, user_in: UserCreate, db: AsyncSession = Depends(get_db), current_user: dict = Depends(require_roles(["ADMIN"]))):
    # 1. Kiểm tra username hoặc email đã tồn tại chưa -> HTTP 400
    existing = (await db.execute(text("""
        SELECT user_id, username, email FROM users
        WHERE username = :username OR email = :email;
    """), {"username": user_in.username, "email": user_in.email})).mappings().first()
    if existing:
        raise HTTPException(status_code=400, detail="Tên đăng nhập hoặc email đã được sử dụng.")

    # 2. Nếu có employee_id -> kiểm tra NV tồn tại & chưa gắn user nào (1-1) -> HTTP 400
    # 3. Hash mật khẩu bằng Bcrypt -> INSERT users RETURNING -> INSERT user_roles -> record_audit_log()`
    },
    audit_logs_pagination: {
      title: 'GET /api/v1/audit-logs — Lọc Optional[date] & Phân trang Server-side',
      file: 'backend/app/api/v1/endpoints/audit_logs.py',
      lines: 'L34–L92 (Commit 0813ceb)',
      lang: 'Python',
      docId: 'audit_logs.py',
      highlight: ['Optional[date]', 'page: int = Query(1', 'LIMIT :limit OFFSET :offset', 'COUNT(*)'],
      code: `@router.get("", response_model=AuditLogResponse)
async def get_audit_logs(
    page: int = Query(1, ge=1),
    page_size: Optional[int] = Query(None, ge=1, le=200),
    action: Optional[str] = None, entity_name: Optional[str] = None,
    start_date: Optional[date] = None, end_date: Optional[date] = None,
    db: AsyncSession = Depends(get_db),
    current_user: dict = Depends(require_roles(["ADMIN"]))
):
    # Xây mệnh đề WHERE động theo filter -> chạy COUNT(*) + SELECT ... ORDER BY created_at DESC LIMIT :limit OFFSET :offset
    offset = (page - 1) * actual_limit
    ...`
    },
    resignation_autolock: {
      title: 'Tự động khóa tài khoản khi duyệt/hoàn tất thôi việc',
      file: 'backend/app/api/v1/endpoints/resignations.py',
      lines: 'L511–L529 & L610–L643',
      lang: 'Python',
      docId: 'resignations.py',
      highlight: ['UPDATE users SET is_active = FALSE', 'WHERE employee_id = :eid'],
      code: `# Khi đơn thôi việc có hiệu lực (approved_last_working_date <= today hoặc finalize):
# 1. Cập nhật employees.employment_status = 'RESIGNED'
# 2. Chấm dứt hợp đồng đang ACTIVE (contracts.status = 'TERMINATED')
# 3. Tự động khóa tài khoản đăng nhập liên kết 1-1:
await db.execute(
    text("UPDATE users SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE employee_id = :eid"),
    {"eid": req_row["employee_id"]}
)`
    },
    overlay_mousedown_ref: {
      title: 'overlayMouseDownTargetRef trong UserAccessPage.tsx',
      file: 'frontend-web/src/pages/UserAccessPage.tsx',
      lines: 'L45–L58',
      lang: 'TypeScript',
      docId: 'UserAccessPage.tsx',
      highlight: ['overlayMouseDownTargetRef', 'e.target === e.currentTarget', 'overlayMouseDownTargetRef.current === e.currentTarget'],
      code: `// Ref tracking mousedown target on modal overlay to prevent accidental modal close on text selection
const overlayMouseDownTargetRef = useRef<EventTarget | null>(null)

const handleOverlayMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
  overlayMouseDownTargetRef.current = e.target
}

const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
  // Chỉ đóng modal khi cả mousedown và click đều diễn ra trực tiếp trên chính modal-overlay
  // Nếu người dùng bắt đầu bôi đen chữ trong modal rồi kéo thả chuột ra ngoài -> KHÔNG ĐÓNG MODAL
  if (e.target === e.currentTarget && overlayMouseDownTargetRef.current === e.currentTarget) {
    setActiveModal(null)
  }
  overlayMouseDownTargetRef.current = null
}`
    },

    // -------------------- THÔNG: ZONE 5 (REPORTS, TCOW, LATERAL) --------------------
    tcow_payroll_fund: {
      title: 'GET /reports/payroll-fund — Công thức TCOW & 23.5% DN đóng',
      file: 'backend/app/api/v1/endpoints/reports.py',
      lines: 'L710–L755',
      lang: 'Python',
      docId: 'reports.py',
      highlight: ['23.5%', 'BHXH 17.5%', 'BHYT 3.0%', 'BHTN 1.0%', 'KPCĐ 2.0%', 'TCOW = Gross + 23.5%'],
      code: `@router.get("/payroll-fund")
async def get_payroll_fund_summary(
    period: Optional[str] = Query("2026-09"),
    store_id: Optional[int] = Query(None),
    budget_cap: Optional[float] = Query(1250000000.0),
    current_user: dict = Depends(require_roles(["DIRECTOR", "HR_MANAGER", "STORE_MANAGER"])),
    db: AsyncSession = Depends(get_db)
):
    """
    Báo cáo Quản trị Chi phí Lao động Toàn phần (TCOW - Total Cost of Workforce):
    1. Tổng thu nhập gộp (Gross Pay = Lương CB + Phụ cấp + OT + Thưởng + Hoa hồng)
    2. Chi phí DN đóng 23.5% (BHXH 17.5% + BHYT 3.0% + BHTN 1.0% + KPCĐ 2.0%)
    3. Tổng Giảm trừ NLĐ (Bảo hiểm 10.5% + Thuế TNCN + Phạt)
    4. Quỹ thực nhận (Net Pay - Tiền thực chuyển khoản)
    5. Tổng Chi Phí Nhân Sự (TCOW = Gross + 23.5% DN đóng)
    """`
    },
    lateral_join_reports: {
      title: 'LEFT JOIN LATERAL (... LIMIT 1) chống nhân dòng hợp đồng',
      file: 'backend/app/api/v1/endpoints/reports.py',
      lines: 'L346–L360',
      lang: 'SQL',
      docId: 'reports.py',
      highlight: ['LEFT JOIN LATERAL', 'ORDER BY CASE WHEN c_sub.status', 'LIMIT 1', ') c ON TRUE'],
      code: `FROM employees e
LEFT JOIN stores s           ON e.store_id = s.store_id
LEFT JOIN departments d      ON e.department_id = d.department_id
LEFT JOIN positions pos      ON e.position_id = pos.position_id
LEFT JOIN education_levels edu ON e.education_level_id = edu.education_level_id
LEFT JOIN LATERAL (
    SELECT basic_salary, status AS contract_status, termination_reason
    FROM contracts c_sub
    WHERE c_sub.employee_id = e.employee_id
    ORDER BY CASE WHEN c_sub.status = 'ACTIVE' THEN 0
                  WHEN c_sub.status = 'TERMINATED' THEN 1 ELSE 2 END,
             c_sub.start_date DESC
    LIMIT 1
) c ON TRUE
WHERE e.join_date <= :p_end`
    },
    reports_main_subform: {
      title: 'Main-Subform (Master-Detail) trên ReportsPage.tsx',
      file: 'frontend-web/src/pages/ReportsPage.tsx',
      lines: '3.364 dòng • 4 Tabs + Drill-down Subform',
      lang: 'TypeScript',
      docId: 'ReportsPage.tsx',
      highlight: ['selectedStoreId', 'selectedDeptId', 'Main-Subform', 'drill-down'],
      code: `// Màn hình Báo cáo Quản trị (ReportsPage.tsx) tổ chức theo mô hình Main-Subform:
// - Main Table (Master): Tổng hợp KPI theo Chi nhánh / Phòng ban / Quý (Q1..Q4)
// - Click vào 1 dòng chi nhánh/phòng ban -> cập nhật state selectedRow
// - Subform (Detail): Hiển thị ngay danh sách nhân viên chi tiết thuộc đơn vị đó
//   kèm bộ lọc nâng cao (AdvancedSearchModal) và nút Xuất Excel đa sheet (api.getBlob)`
    },
    excel_multisheet: {
      title: 'create_multisheet_excel() — Xuất Excel chuyên nghiệp nhiều sheet',
      file: 'backend/app/core/excel_exporter.py',
      lines: 'L239–L270',
      lang: 'Python',
      docId: 'excel_exporter.py',
      highlight: ['def create_multisheet_excel', 'Workbook()', 'freeze_panes', 'BytesIO'],
      code: `def create_multisheet_excel(sheets: List[Dict[str, Any]], company_name: Optional[str] = None) -> io.BytesIO:
    """
    Generate professional multi-sheet Excel file with TechZone branding.
    Includes freeze panes, auto-fit column widths, zebra striping, and safe padding.
    """
    from openpyxl import Workbook
    wb = Workbook()
    # Mỗi phần tử trong sheets -> 1 worksheet riêng (VD: Tổng quan KPI, Theo Chi nhánh, Chi tiết NV)
    # Kẻ viền, tô màu zebra striping, auto-fit độ rộng cột, đóng băng hàng tiêu đề (freeze_panes)
    # Lưu ra io.BytesIO trong RAM -> trả StreamingResponse về client qua api.getBlob()`
    },
    advanced_search_modal: {
      title: 'Bộ lọc nâng cao (AND / OR / NOT & Toán tử so sánh)',
      file: 'frontend-web/src/components/common/AdvancedSearchModal.tsx',
      lines: 'L16–L145',
      lang: 'TypeScript',
      docId: 'AdvancedSearchModal.tsx',
      highlight: ['RelationalOperator', "'='", "'!='", "'>='", "'<='", "'AND'", "'OR'", "'NOT'"],
      code: `export type RelationalOperator =
  | '=' | '!=' | '>' | '<' | '>=' | '<=' | 'contains' | 'not_contains';

export interface SearchCondition {
  field: string;
  operator: RelationalOperator;
  value: string;
  logic: 'AND' | 'OR';
  negate?: boolean; // Toán tử phủ định NOT
}
// Đánh giá tổ hợp điều kiện trên danh sách dữ liệu:
// match = evalSingle(item, cond); if (cond.negate) match = !match;
// Kết hợp các mệnh đề theo logic AND / OR`
    },

    // -------------------- THÔNG: ZONE 6 (FINAL DEFENSE) --------------------
    store_filter_sql: {
      title: 'Chống SQL Injection & Khóa store_id cho STORE_MANAGER',
      file: 'backend/app/api/v1/endpoints/reports.py',
      lines: 'L102–L118',
      lang: 'Python',
      docId: 'reports.py',
      highlight: ['filter_store_id = user_store_id', 'params["store_id"]', 'AND e.store_id = :store_id'],
      code: `# 1. Khóa cứng chi nhánh từ JWT/DB (bỏ qua store_id giả mạo trên query param của Postman)
if "STORE_MANAGER" in user_roles and not any(r in user_roles for r in ("DIRECTOR", "HR_MANAGER")):
    if not user_store_id:
        raise HTTPException(403, "Tài khoản chưa được gán cửa hàng.")
    filter_store_id = user_store_id

# 2. Chuỗi emp_store_filter là hằng số nội bộ tĩnh; GIÁ TRỊ luôn đi qua bind parameter :store_id
emp_store_filter = ""
if filter_store_id:
    params["store_id"] = filter_store_id
    emp_store_filter = " AND e.store_id = :store_id"`
    },
    vietnamese_number: {
      title: 'vietnamese_number.py — Đọc số tiền thành chữ Tiếng Việt',
      file: 'backend/app/core/vietnamese_number.py',
      lines: 'L6–L42',
      lang: 'Python',
      docId: 'vietnamese_number.py',
      highlight: ['def _read_three_digits', 'mốt', 'lăm', 'mươi'],
      code: `def _read_three_digits(n: int, show_zero_hundred: bool = False) -> str:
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
    ...
# Dùng để in dòng "Bằng chữ: Một tỷ hai trăm triệu đồng chẵn./." trên Phiếu lương & Hợp đồng PDF`
    },
    headcount_trend_cte: {
      title: 'get_headcount_trend — 1 Câu SQL CTE (generate_series + FILTER)',
      file: 'backend/app/api/v1/endpoints/reports.py',
      lines: 'L1239–L1285 (Commit fc218b4)',
      lang: 'SQL',
      docId: 'reports.py',
      highlight: ['generate_series', 'count(*) FILTER', 'LEFT JOIN employees e ON true'],
      code: `WITH bounds AS (
  SELECT date_trunc('month', CURRENT_DATE)::date AS max_m,
         (date_trunc('month', CURRENT_DATE) - ((:months - 1) || ' months')::interval)::date AS min_m
),
months AS (
  SELECT generate_series(min_m, max_m, interval '1 month')::date AS month_start,
         (generate_series(min_m, max_m, interval '1 month')::date + interval '1 month - 1 day')::date AS month_end
  FROM bounds
)
SELECT to_char(m.month_start, 'YYYY-MM') AS period,
       count(*) FILTER (WHERE e.join_date >= m.month_start AND e.join_date <= m.month_end) AS hired,
       count(*) FILTER (WHERE e.termination_date >= m.month_start AND e.termination_date <= m.month_end) AS resigned,
       count(*) FILTER (WHERE e.join_date <= m.month_end AND (e.termination_date IS NULL OR e.termination_date >= m.month_start)) AS active_total
FROM months m LEFT JOIN employees e ON true
GROUP BY m.month_start ORDER BY m.month_start;`
    },
    branch_dashboard_stats: {
      title: 'GET /branch-dashboard-stats — Scope riêng cho STORE_MANAGER',
      file: 'backend/app/api/v1/endpoints/reports.py',
      lines: 'L36–L88 (Commit fc218b4)',
      lang: 'Python',
      docId: 'reports.py',
      highlight: ['get_branch_dashboard_stats', 'require_strict_roles(["STORE_MANAGER"])', 'branch_only=True'],
      code: `@router.get("/dashboard-stats")
async def get_dashboard_stats(
    period: Optional[str] = Query(None), store_id: Optional[int] = Query(None),
    current_user: dict = Depends(require_strict_roles(["DIRECTOR", "HR_MANAGER"])),
    db: AsyncSession = Depends(get_db),
):
    return await _dashboard_stats(period, store_id, current_user, db, branch_only=False)

@router.get("/branch-dashboard-stats")
async def get_branch_dashboard_stats(
    period: Optional[str] = Query(None),
    current_user: dict = Depends(require_strict_roles(["STORE_MANAGER"])),
    db: AsyncSession = Depends(get_db),
):
    return await _dashboard_stats(period, None, current_user, db, branch_only=True)`
    },
    reports_scope_lazyload: {
      title: 'ReportsPage.tsx — Lazy-load theo Tab qua scope & cache RAM',
      file: 'frontend-web/src/pages/ReportsPage.tsx',
      lines: 'L661–L794 (Commit fc218b4)',
      lang: 'TypeScript',
      docId: 'ReportsPage.tsx',
      highlight: ['scope', 'key in scope.values', 'activeTab'],
      code: `const scope = useMemo(() => ({ values: {} as Partial<ReportsData> }), [period, selectedStoreId, user?.user_id])
// Chỉ fetch endpoint thuộc activeTab hiện tại, bỏ qua nếu key đã tải trong scope.values!
const load = async <K extends keyof ReportsData>(key: K, fetchData: () => Promise<ReportsData[K]>, fallback: ReportsData[K]) => {
  if (key in scope.values) return
  const value = await fetchData().catch(() => fallback)
  if (!live) return
  scope.values[key] = value
  setLoaded({ scope, values: { ...scope.values } })
}`
    },
    excel_protect_meta: {
      title: 'excel_exporter.py — Bảo vệ cột Readonly & Sheet _TZ_META',
      file: 'backend/app/core/excel_exporter.py',
      lines: 'L46–L230 (Commit 944d3c4)',
      lang: 'Python',
      docId: 'excel_exporter.py',
      highlight: ['editable_keys', 'protect_readonly', '_TZ_META', 'veryHidden'],
      code: `def create_styled_excel(..., sheet_name="Báo cáo", editable_keys=None, protect_readonly=False, meta=None):
    # Cột trong editable_keys được mở khóa Protection(locked=False) & tô màu EDITABLE_HEADER_FILL
    if protect_readonly:
        ws.protection.sheet = True  # Khóa các cột chỉ đọc chống sửa nhầm trước khi Import
    if meta:
        meta_ws = wb.create_sheet(title="_TZ_META")
        meta_ws.sheet_state = "veryHidden"  # Ẩn sâu khỏi thanh sheet tab Excel`
    },
    config_ai_validator: {
      title: 'config.py — LLM_TEMPERATURE & validate_ai_model',
      file: 'backend/app/core/config.py',
      lines: 'L91–L147 (Commit 6f1e241)',
      lang: 'Python',
      docId: 'config.py',
      highlight: ['LLM_TEMPERATURE', 'validate_ai_model', 'normalize_ai_model'],
      code: `LLM_TEMPERATURE: float = 0.0

@field_validator("LLM_MODEL", "EMBEDDING_MODEL", mode="before")
@classmethod
def validate_ai_model(cls, value: Optional[str]) -> Optional[str]:
    return normalize_ai_model(value)`
    },

    // -------------------- HẢI / BẢO / KIÊN KEY LIVE FUNCTIONS --------------------
    bao_lock_payroll: {
      title: 'lock_payroll_period(db, period) — Advisory Lock chống tính trùng',
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      lines: 'L32–L48',
      lang: 'Python',
      docId: 'bao_payroll_lock',
      highlight: ['pg_advisory_xact_lock', 'hashtext'],
      code: `async def lock_payroll_period(db: AsyncSession, period: str) -> None:
    """Khóa mức transaction theo kỳ lương (YYYY-MM) chống 2 HR chốt lương song song."""
    await db.execute(
        text("SELECT pg_advisory_xact_lock(hashtext('payroll_period:' || :period))"),
        {"period": period}
    )`
    },
    bao_ot_gate: {
      title: 'ensure_payroll_ot_procedure_is_approval_gated(db)',
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      lines: 'L54–L76',
      lang: 'Python',
      docId: 'bao_payroll_lock',
      highlight: ['ensure_payroll_ot_procedure_is_approval_gated', 'pronargs=3', 'overtime_approvals'],
      code: `async def ensure_payroll_ot_procedure_is_approval_gated(db):
    """Fail closed before payroll writes if the installed procedure pays raw attendance OT."""
    # Đọc mã nguồn thực tế của sp_generate_monthly_payroll (prokind='p', pronargs=3) từ pg_proc
    # Đảm bảo SP chỉ trả tiền OT từ bảng overtime_approvals đã được duyệt, KHÔNG trả OT thô từ attendances!`
    },
    hai_pg_dump: {
      title: 'GET /api/v1/admin/backup — pg_dump an toàn trong thread riêng',
      file: 'backend/app/api/v1/endpoints/admin.py',
      lines: 'L45–L64',
      lang: 'Python',
      docId: 'hai_admin',
      highlight: ['asyncio.to_thread', 'timeout=300', 'result.returncode != 0', 'record_audit_log'],
      code: `cmd = pg_dump_command(settings.SYNC_DATABASE_URL)
try:
    # Chạy trong thread: không chặn FastAPI event loop & tương thích Windows
    result = await asyncio.to_thread(subprocess.run, cmd, capture_output=True, timeout=300)
except subprocess.TimeoutExpired:
    raise HTTPException(504, "Sao lưu quá thời gian cho phép (5 phút).")
if result.returncode != 0:
    # stderr có thể chứa host/user DB: chỉ ghi log server, không trả cho client.
    print(f"[BACKUP_ERROR] {result.stderr.decode(errors='replace')[-2000:]}")
    raise HTTPException(500, "Sao lưu thất bại. Kiểm tra log máy chủ.")
await record_audit_log(db=db, user_id=current_user["user_id"], action="DATABASE_BACKUP", ...)`
    },
    kien_session_metrics: {
      title: 'session_metrics(att, now) — Giới hạn phiên 24h & chống OT ảo',
      file: 'backend/app/core/attendance.py',
      lines: 'L59–L84',
      lang: 'Python',
      docId: 'kien_attendance',
      highlight: ['MAX_SESSION_HOURS', 'capped = elapsed > MAX_SESSION_HOURS', 'overtime = 0 if capped', 'late = (att[\'late_minutes\'] or 0) > 15'],
      code: `def session_metrics(att, now):
    start = local_time(att['check_in_time'])
    if now < start:
        raise HTTPException(409, 'Thời gian check-out không được trước check-in.')
    elapsed = max(0, (now - start).total_seconds()) / 3600
    capped = elapsed > MAX_SESSION_HOURS  # Giới hạn 24 giờ
    hours = round(min(elapsed, MAX_SESSION_HOURS), 2)
    # Lượt quên check-out (bị giới hạn 24h) không phải tăng ca: không ghi giờ OT ảo.
    overtime = 0 if capped else round(max(0, hours - float(att['work_hours'])), 2)
    late = (att['late_minutes'] or 0) > 15`
    },
    kien_subtract_intervals: {
      title: 'subtract_intervals(source, exclusions) — Đại số khoảng thời gian OT',
      file: 'backend/app/core/ot_reconciliation.py',
      lines: 'L59–L74',
      lang: 'Python',
      docId: 'kien_ot_recon',
      highlight: ['def subtract_intervals', 'union_intervals(source)', 'union_intervals(exclusions)'],
      code: `def subtract_intervals(source: list[Interval], exclusions: list[Interval]) -> list[Interval]:
    """Trừ các khoảng ca làm việc thường ra khỏi tập khoảng quẹt thẻ thực tế để không tính trùng giờ hành chính vào OT."""
    remaining: list[Interval] = []
    for start, end in union_intervals(source):
        cursor = start
        for blocked_start, blocked_end in union_intervals(exclusions):
            if blocked_end <= cursor or blocked_start >= end:
                continue
            if blocked_start > cursor:
                remaining.append((cursor, min(blocked_start, end)))
            cursor = max(cursor, blocked_end)
            if cursor >= end:
                break
        if cursor < end:
            remaining.append((cursor, end))
    return remaining`
    },
    hai_work_history: {
      title: 'GET /employees/{id}/work-history & CTE list_employee_page',
      file: 'backend/app/api/v1/endpoints/employees.py',
      lines: 'L277–L301 & L408–L442 (Commit a0a7986)',
      lang: 'Python',
      docId: 'hai_catalog',
      highlight: ['WITH matching AS MATERIALIZED', 'work-history', 'SENSITIVE_SEARCH_ROLES', 'CASE WHEN :show_decision'],
      code: `@router.get("/{employee_id}/work-history")
async def get_employee_work_history(employee_id: int, current_user=Depends(get_current_user), db=Depends(get_db)):
    where, params, user_roles = _employee_list_scope(current_user, None, None, None, None, None)
    params.update(employee_id=employee_id, show_decision=bool(SENSITIVE_SEARCH_ROLES.intersection(user_roles)))
    # SELECT h.history_id, h.effective_date,
    #        CASE WHEN :show_decision THEN h.decision_number END AS decision_number,
    #        CASE WHEN :show_decision THEN h.reason END AS reason ...
    # FROM employees e LEFT JOIN position_histories h ...`
    },
    hai_ai_models: {
      title: 'ai_chatbot_models.py — Multi-Provider LLM & 1024-dim Embeddings',
      file: 'backend/app/core/ai_chatbot_models.py',
      lines: 'L5–L81 (Commit 6f1e241)',
      lang: 'Python',
      docId: 'hai_ai_graph',
      highlight: ['POLICY_VECTOR_DIMENSIONS = 1024', 'def get_llm', 'json_mode', 'def get_embeddings'],
      code: `POLICY_VECTOR_DIMENSIONS = 1024

def get_llm(temperature: float | None = None, *, json_mode: bool = False):
    provider, model = settings.LLM_MODEL.split("/", 1)
    # Hỗ trợ linh hoạt: gemini/*, cohere/* (CohereJsonChat), mistral/* + json_mode!

def get_embeddings():
    provider, model = settings.EMBEDDING_MODEL.split("/", 1)
    # Chuẩn vector 1024 chiều đồng bộ trên bảng policy_embeddings (pgvector)`
    },
    bao_annual_salary: {
      title: 'GET /payrolls/employee/{id}/annual — Chỉ cộng CONFIRMED/PAID',
      file: 'backend/app/api/v1/endpoints/payrolls.py',
      lines: 'L880–L920 (Commit 9feaa5d)',
      lang: 'Python',
      docId: 'bao_payroll_flow',
      highlight: ['monthly_list', 'CONFIRMED/PAID', 'net_salary_in_words', 'currency_to_vietnamese_words'],
      code: `# Commit 9feaa5d: Bỏ đọc view v_annual_salary_summary (vốn gồm cả DRAFT)
# Luôn tổng hợp trực tiếp từ danh sách phiếu lương CONFIRMED/PAID cho MỌI vai trò:
row_dict = {
    "total_paid_months": len(monthly_list),
    "total_gross_income_year": sum(float(m.get("gross_income") or 0) for m in monthly_list),
    "total_net_salary_year": sum(float(m.get("net_salary") or 0) for m in monthly_list),
}
row_dict["net_salary_in_words"] = currency_to_vietnamese_words(float(row_dict["total_net_salary_year"] or 0))`
    },
    bao_payslip_hover: {
      title: 'PayslipHoverItem.tsx — Ghim mở giải trình & Escape',
      file: 'frontend-web/src/components/common/PayslipHoverItem.tsx',
      lines: 'L9–L55 (Commit 9feaa5d)',
      lang: 'TypeScript',
      docId: 'bao_payroll_flow',
      highlight: ['LATE_GRACE_MINUTES = 15', 'isPinned', "e.key === 'Escape'"],
      code: `const LATE_GRACE_MINUTES = 15
export function PayslipHoverItem({ label, tooltipTitle, tooltipLines, children }: PayslipHoverItemProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [isPinned, setIsPinned] = useState(false)
  useEffect(() => {
    if (!isPinned) return
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsPinned(false) }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isPinned])`
    },
    kien_attendance_calendar: {
      title: 'attendance_calendar.py — Phân loại 9 trạng thái ngày & issues',
      file: 'backend/app/core/attendance_calendar.py',
      lines: 'L14–L90 (Commit a0a7986)',
      lang: 'Python',
      docId: 'kien_operations',
      highlight: ['def calendar_day', "status = 'REVIEW'", "status = 'GRACE'", 'issues'],
      code: `def calendar_day(schedules, sessions, leaves, now):
    # Kiểm tra thiếu giờ vào/ra, ca đã kết thúc chưa quẹt, vừa có phép vừa đi làm, needs_hr_review, is_excluded
    if issues: status = 'REVIEW'
    elif leaves: status = 'LEAVE'
    elif absent: status = 'ABSENT'
    elif open_shift or any(s['schedule_id'] not in covered and s['ends_at'] > now for s in schedules): status = 'PENDING'
    elif late or early: status = 'LATE_EARLY' if late and early else 'LATE' if late else 'EARLY'
    elif any(s.get('is_grace_late') for s in worked): status = 'GRACE'
    else: status = 'NORMAL' if worked else 'REVIEW'`
    },
    kien_roster_filter: {
      title: 'operations.py — Lọc Roster Theo Ngày Vào/Nghỉ & 1-Query Metadata',
      file: 'backend/app/api/v1/endpoints/operations.py',
      lines: 'L823–L856 (Commits a0a7986 & 5f3e1bd)',
      lang: 'SQL',
      docId: 'kien_operations',
      highlight: ['e.join_date <= :end', 'e.resignation_date >= :start', 'ARRAY(SELECT row_to_json'],
      code: `SELECT e.employee_id, e.employee_code, e.full_name AS employee_name, d.department_name, s.store_name
FROM employees e LEFT JOIN departments d USING(department_id) LEFT JOIN stores s USING(store_id)
WHERE e.join_date <= :end
  AND (e.resignation_date >= :start OR (
      e.resignation_date IS NULL AND (e.employment_status IN ('ACTIVE','PROBATION','ON_LEAVE') OR EXISTS (...))
  ))
-- Kết hợp gộp people + late_policy + standard_working_days_info trong 1 query ARRAY(SELECT row_to_json(...))!`
    },
    supabase_views_triggers: {
      title: 'Supabase LIVE — 7 Views, 14 Triggers & 134 FKs (Kiểm kê 06/12)',
      file: 'Supabase PostgreSQL public schema',
      lines: '60 Tables • 7 Views • 14 Triggers • 26 Functions • 2 SPs',
      lang: 'SQL',
      docId: 'db_erd',
      highlight: ['v_user_active_permissions', 'v_attendance_photo_proof_monitor', 'v_overtime_verified_current', 'trg_public_holidays_protect_closed_period'],
      code: `-- 7 LIVE Views trên Supabase:
-- 1. v_user_active_permissions (JOIN 6 bảng RBAC)   2. v_attendance_photo_proof_monitor (GPS/Ảnh/Thiết bị)
-- 3. v_payroll_period_working_days (generate_series) 4. v_overtime_verified_current (VERIFIED + MD5 match)
-- 5. v_hr_demographics_report   6. v_monthly_hr_status_report   7. v_annual_salary_summary
-- 14 LIVE Triggers: khóa kỳ lương đã chốt (trg_public_holidays/overrides_protect_closed_period),
-- khóa 10 cột HĐ (trg_contracts_protect_terms), append-only OT events (ERRCODE 55000), sync OT & updated_at!
-- Lưu ý rà soát DB lủng (vandap.html #2): dọn bảng sao lưu migration payroll_period_overrides_bak_20261123 (không PK)!`
    },
    hai_employee_status_cache: {
      title: 'employee_status.py & ai_chatbot_cache.py — Đồng bộ trạng thái & Cache 2 tầng',
      file: 'backend/app/core/employee_status.py & ai_chatbot_cache.py',
      lines: 'plan_status() & PolicyResponseCache',
      lang: 'Python',
      docId: 'hai_resignations',
      highlight: ['THAI_SAN', 'revive_left=False', 'sha256', 'user_role'],
      code: `# 1. employee_status.py: Chỉ THAI_SAN mới đổi ON_LEAVE; today là giờ VN (vì DB là UTC); job tự động revive_left=False
def plan_status(row, revive_left=False): ...

# 2. ai_chatbot_cache.py: Redis (nếu có) -> fallback In-Memory LRU (1000 mục, TTL 3600s)
key_raw = f"{settings.LLM_MODEL}:{settings.EMBEDDING_MODEL}:{user_role.upper()}:{q_clean}"
digest = hashlib.sha256(key_raw.encode("utf-8")).hexdigest()[:16]`
    },
    kien_fixed_schedule_otcap: {
      title: 'fixed_schedules.py (90 ngày) & ot_cap.py (Trần OT 40h từ 3 nguồn)',
      file: 'backend/app/api/v1/endpoints/fixed_schedules.py & core/ot_cap.py',
      lines: 'HORIZON_DAYS=90 • committed_ot_hours()',
      lang: 'Python',
      docId: 'kien_schedule',
      highlight: ['HORIZON_DAYS', 'materialize', 'ledger', 'OT_MONTHLY_CAP_EXCEEDED'],
      code: `# 1. fixed_schedules.py: mặc định weekdays='1,2,3,4,5,6', sinh lịch 90 ngày (HORIZON_DAYS)
count = await materialize(db, row, user)  # Trùng lịch -> HTTP 409 hủy lưu quy tắc!

# 2. ot_cap.py: cộng đủ 3 nguồn (ledger + planned + pending) so với MAX_MONTHLY_OT_HOURS (40h)
return round(float(ledger or 0) + float(planned or 0) + float(pending or 0), 2)
# Vượt trần -> HTTP 409 {"code": "OT_MONTHLY_CAP_EXCEEDED"}`
    },
    bao_closed_period_triggers: {
      title: 'DB Triggers & Functions Bảo Vệ Kỳ Lương Đã Chốt (Supabase LIVE)',
      file: 'Supabase PostgreSQL public schema',
      lines: 'trg_public_holidays / trg_overrides_protect_closed_period',
      lang: 'SQL',
      docId: 'bao_fixed_shift',
      highlight: ['trg_public_holidays_protect_closed_period', 'trg_overrides_protect_closed_period', 'fn_payroll_employee_eligible'],
      code: `-- 2 Trigger tầng DB chặn sửa ngày lễ & ghi đè công chuẩn thuộc kỳ lương đã CONFIRMED/PAID:
--   trg_public_holidays_protect_closed_period -> fn_protect_holidays_on_closed_periods()
--   trg_overrides_protect_closed_period       -> fn_protect_overrides_on_closed_periods()
-- Kết hợp View v_payroll_period_working_days + fn_payroll_employee_eligible() + fn_payroll_contract()`
    }
  };

  // Explicit 1-to-1 precision map for Wild question IDs
  const BY_QID = {
    // Thông Zone 1
    w1_2: 'pool_config',
    w1_3: 'main_config',
    w1_4: 'pool_config',
    w1_5: 'release_connection',
    w1_6: 'api_client',
    // Thông Zone 2
    w2_1: 'db_scale_live',
    w2_2: 'db_users_employees_1to1',
    w2_3: 'db_stored_procedures',
    w2_4: 'db_audit_logs_fk',
    w2_5: 'db_rbac_4tables',
    w2_6: 'db_payrolls_unique',
    // Thông Zone 3
    w3_1: 'api_get_blob',
    w3_2: 'revoke_public_api',
    w3_3: 'bcrypt_jwt',
    w3_4: 'staff_scope',
    w3_5: 'require_strict_roles',
    w3_6: 'refresh_user',
    // Thông Zone 4
    w4_1: 'reset_password',
    w4_2: 'linkable_employees',
    w4_3: 'change_password_lock',
    w4_4: 'smart_delete',
    w4_5: 'update_user_guards',
    w4_6: 'audit_logs_pagination',
    // Thông Zone 5
    w5_1: 'tcow_payroll_fund',
    w5_2: 'lateral_join_reports',
    w5_3: 'reports_main_subform',
    w5_4: 'tcow_payroll_fund',
    w5_5: 'excel_multisheet',
    w5_6: 'advanced_search_modal',
    // Thông Zone 6
    w6_2: 'bao_lock_payroll',
    w6_3: 'vietnamese_number',
    w6_4: 'store_filter_sql',
    // Hải / Bảo / Kiên targeted highlights
    w1_7: 'config_ai_validator',
    w3_7: 'branch_dashboard_stats',
    w4_7: 'overlay_mousedown_ref',
    w4_8: 'audit_logs_pagination',
    w5_7: 'headcount_trend_cte',
    w5_8: 'reports_scope_lazyload',
    w6_7: 'excel_protect_meta',
    hw1_6: 'hai_work_history',
    hw1_7: 'hai_work_history',
    hw6_6: 'hai_ai_models',
    bw1_1: 'bao_lock_payroll',
    bw1_4: 'bao_ot_gate',
    bw3_6: 'excel_protect_meta',
    bw4_6: 'bao_annual_salary',
    bw4_7: 'bao_payslip_hover',
    hw5_1: 'hai_pg_dump',
    hw5_2: 'hai_pg_dump',
    hw6_2: 'release_connection',
    kw3_2: 'kien_session_metrics',
    kw4_6: 'kien_attendance_calendar',
    kw4_7: 'kien_roster_filter',
    kw4_8: 'kien_roster_filter',
    kw5_1: 'kien_subtract_intervals',
    w2_7: 'supabase_views_triggers',
    hw1_8: 'hai_catalog',
    hw4_7: 'hai_employee_status_cache',
    hw6_7: 'hai_employee_status_cache',
    hw6_8: 'supabase_views_triggers',
    bw2_6: 'bao_closed_period_triggers',
    bw2_7: 'bao_closed_period_triggers',
    kw1_6: 'supabase_views_triggers',
    kw2_6: 'kien_fixed_schedule_otcap',
    kw5_6: 'kien_fixed_schedule_otcap',
    kw5_7: 'supabase_views_triggers',
    kw5_5: 'kien_subtract_intervals'
  };

  // Symbol/Regex rules covering Boss encounters, Classroom Mock Exam questions & cross-member questions
  const SYMBOL_RULES = [
    { re: /release_connection/i, key: 'release_connection' },
    { re: /pool_size|max_overflow|session pooler|kết nối supabase.*database\.py/i, key: 'pool_config' },
    { re: /get_db\(\)|database\.py.*get_db/i, key: 'get_db' },
    { re: /main\.py|config\.py|ClientIPMiddleware/i, key: 'main_config' },
    { re: /\?token=|getBlob|tải báo cáo excel/i, key: 'api_get_blob' },
    { re: /ApiClient|api\.ts/i, key: 'api_client' },
    { re: /20261106|revoke_public_api|REVOKE ALL/i, key: 'revoke_public_api' },
    { re: /require_strict_roles/i, key: 'require_strict_roles' },
    { re: /staff_scope|ADMIN bypass|ADMIN gọi vào \/api\/v1\/reports/i, key: 'staff_scope' },
    { re: /refreshUser|AuthContext/i, key: 'refresh_user' },
    { re: /Bcrypt|salt|security\.py|verify_password|HS256|JWT/i, key: 'bcrypt_jwt' },
    { re: /429|5 lần.*5 phút|rate.?limit|brute.?force/i, key: 'login_rate_limit' },
    { re: /reset.?password|đặt lại mật khẩu/i, key: 'reset_password' },
    { re: /linkable-employees/i, key: 'linkable_employees' },
    { re: /change-password|đổi mật khẩu/i, key: 'change_password_lock' },
    { re: /Smart Delete|Soft Delete|Hard Delete|4 bảng.*tham chiếu|đếm tổng tham chiếu/i, key: 'smart_delete' },
    { re: /chốt chặn tự bảo vệ|PUT \/api\/v1\/users/i, key: 'update_user_guards' },
    { re: /POST \/api\/v1\/users|Thêm tài khoản/i, key: 'create_user' },
    { re: /audit_logs\.py|Nhật ký kiểm toán.*quá tải/i, key: 'audit_logs_pagination' },
    { re: /audit_logs.*user_id|bảo toàn lịch sử kiểm toán|ON DELETE SET NULL/i, key: 'db_audit_logs_fk' },
    { re: /resignations\.py.*tài khoản|thôi việc.*tài khoản đăng nhập/i, key: 'resignation_autolock' },
    { re: /overlayMouseDownTargetRef/i, key: 'overlay_mousedown_ref' },
    { re: /LEFT JOIN LATERAL|monthly-status.*demographics/i, key: 'lateral_join_reports' },
    { re: /TCOW|23\.5%|payroll-fund|Tổng Chi Phí Nhân Sự/i, key: 'tcow_payroll_fund' },
    { re: /Main-Subform|Master-Detail|ReportsPage\.tsx/i, key: 'reports_main_subform' },
    { re: /create_multisheet_excel|excel_exporter\.py/i, key: 'excel_multisheet' },
    { re: /AdvancedSearchModal|evalConditions|AND\/OR\/NOT/i, key: 'advanced_search_modal' },
    { re: /emp_store_filter|SQL Injection|STORE_MANAGER.*Postman|store_id=2/i, key: 'store_filter_sql' },
    { re: /vietnamese_number/i, key: 'vietnamese_number' },
    { re: /employee_sales.*total_revenue|Generated Column/i, key: 'db_generated_sales' },
    { re: /UNIQUE\s*\(employee_id,\s*salary_period\)/i, key: 'db_payrolls_unique' },
    { re: /users.*employees.*1-1|employee_id.*UNIQUE/i, key: 'db_users_employees_1to1' },
    { re: /4 bảng roles, permissions|tách quan hệ phân quyền/i, key: 'db_rbac_4tables' },
    { re: /lock_payroll_period|ngăn 2 HR bấm|advisory/i, key: 'bao_lock_payroll' },
    { re: /ensure_payroll_ot_procedure/i, key: 'bao_ot_gate' },
    { re: /pg_dump|asyncio\.to_thread|admin\.py/i, key: 'hai_pg_dump' },
    { re: /session_metrics|quên check-out suốt 30/i, key: 'kien_session_metrics' },
    { re: /subtract_intervals|ot_reconciliation\.py/i, key: 'kien_subtract_intervals' },
    { re: /Stored Procedures|sp_generate_monthly_payroll|sp_calculate_monthly_commission/i, key: 'db_stored_procedures' },
    { re: /headcount-trend|generate_series/i, key: 'headcount_trend_cte' },
    { re: /branch-dashboard-stats/i, key: 'branch_dashboard_stats' },
    { re: /lazy-load theo tab|scope\.values/i, key: 'reports_scope_lazyload' },
    { re: /protect_readonly|editable_keys|_TZ_META/i, key: 'excel_protect_meta' },
    { re: /validate_ai_model|LLM_TEMPERATURE/i, key: 'config_ai_validator' },
    { re: /work-history|position_histories|list_employee_page/i, key: 'hai_work_history' },
    { re: /ai_chatbot_models|POLICY_VECTOR_DIMENSIONS/i, key: 'hai_ai_models' },
    { re: /v_annual_salary_summary|get_annual_salary/i, key: 'bao_annual_salary' },
    { re: /PayslipHoverItem|ManualAdjustmentRow|isPinned/i, key: 'bao_payslip_hover' },
    { re: /attendance_calendar|calendar_day|monthly_calendar/i, key: 'kien_attendance_calendar' },
    { re: /5f3e1bd|resignation_date >= :start|lọc roster/i, key: 'kien_roster_filter' },
    { re: /v_user_active_permissions|v_attendance_photo_proof_monitor|v_overtime_verified_current|payroll_period_overrides_bak_20261123/i, key: 'supabase_views_triggers' },
    { re: /employee_status\.py|PolicyResponseCache|ai_chatbot_cache/i, key: 'hai_employee_status_cache' },
    { re: /fixed_schedules\.py|HORIZON_DAYS|ot_cap\.py|OT_MONTHLY_CAP_EXCEEDED|committed_ot_hours/i, key: 'kien_fixed_schedule_otcap' },
    { re: /trg_public_holidays_protect_closed_period|trg_overrides_protect_closed_period|fn_payroll_employee_eligible/i, key: 'bao_closed_period_triggers' },
    { re: /deps\.py và reports\.py|tầng nào/i, key: 'three_tier_deps_reports' }
  ];

  function detectLangFromDoc(doc) {
    const p = ((doc.path || '') + ' ' + (doc.id || '')).toLowerCase();
    if (/\.tsx?|\.js/.test(p)) return 'TypeScript';
    if (/\.sql|db_erd|migration/.test(p)) return 'SQL';
    return 'Python';
  }

  const DOC_KEYWORD_RULES = [
    { re: /20261201|split_vietnamese_names|department_positions|salary-band/i, docId: 'hai_catalog' },
    { re: /fn_contract_effective_terms|chồng chéo ngày|contracts|hợp đồng/i, docId: 'hai_contracts' },
    { re: /AUTO_ROLE_CODES|apply_request|20261203|20261204|promotion_requests|phụ lục hợp đồng|contract_amendments/i, docId: 'hai_promotions' },
    { re: /resignation|thôi việc/i, docId: 'hai_resignations' },
    { re: /fn_attendance_payable_hours|20261122|20261123|public_holidays|fn_employee_holiday_paid_days|ngày lễ/i, docId: 'bao_fixed_shift' },
    { re: /20261205|PROJECT_ALLOWANCE|phụ cấp dự án|Excel cũ|_TZ_META|import\/preview|import\/revert/i, docId: 'bao_import_tier' },
    { re: /9feaa5d|annual_salary|CONFIRMED\/PAID|ensure_fresh_payroll|unconfirm|reopen-period/i, docId: 'bao_payroll_flow' },
    { re: /ensure_leave_payroll_open|đơn nghỉ phép|leave_requests|leaves\.py/i, docId: 'bao_leaves' },
    { re: /sp_generate_monthly_payroll|khóa kỳ lương/i, docId: 'bao_payroll_lock' },
    { re: /schedule_rules|Điều 105|BLLĐ 2019|xếp ca/i, docId: 'kien_schedule' },
    { re: /chấm công ngược|MANUAL_SUPPLEMENT|CLOSED_AT_SHIFT_END|TIME_ADJUSTED/i, docId: 'kien_operations' },
    { re: /overtime_reconciliation_events|overtime_reconciliations|20261107/i, docId: 'kien_ot_recon' },
    { re: /giả GPS|chụp ảnh màn hình|điểm danh di động|geofence|mobile_attendance/i, docId: 'kien_geofence' },
    { re: /hoa hồng bán lẻ|overtime_approvals|sp_calculate_monthly_commission/i, docId: 'kien_commission' }
  ];

  function findBestCourseDoc(text, course) {
    if (!course || !Array.isArray(course.docs)) return null;
    const t = text.toLowerCase();

    for (const kr of DOC_KEYWORD_RULES) {
      if (kr.re.test(text)) {
        const hit = course.docs.find(d => d.id === kr.docId && d.code && d.code.trim());
        if (hit) {
          return {
            title: hit.title,
            file: hit.path || hit.id,
            lines: hit.tag || 'LIVE CODE',
            lang: detectLangFromDoc(hit),
            docId: hit.id,
            highlight: [],
            code: hit.code
          };
        }
      }
    }

    let best = null, bestScore = 0;

    for (const d of course.docs) {
      if (!d.code || !d.code.trim()) continue;
      let score = 0;
      const idLow = (d.id || '').toLowerCase();
      const pathLow = (d.path || '').toLowerCase();
      const titleLow = (d.title || '').toLowerCase();

      if (idLow && idLow.length > 3 && t.includes(idLow)) score += 12;
      // Match filenames mentioned in path (e.g., catalog.py, contracts.py, payrolls.py, attendance.py)
      const fileTokens = (pathLow.match(/[a-z0-9_]+\.(?:py|tsx|ts|sql)/g) || []);
      for (const ft of fileTokens) {
        if (t.includes(ft)) score += 15;
        else if (t.includes(ft.replace(/\.(py|tsx|ts|sql)$/, ''))) score += 6;
      }
      // Match function/table/identifier tokens from question text directly against doc.code
      const qIdents = (text.match(/[A-Za-z_][A-Za-z0-9_]{3,}/g) || []).filter(w =>
        !/^(trong|theo|hàm|câu|bảng|nào|của|cho|khi|với|trên|được|nhân|viên|thế|sao|những|tính|lương|hiện|tại|live|code|api|sql|file|gói|chọn|boss)$/i.test(w)
      );
      const codeLow = d.code.toLowerCase();
      for (const idt of new Set(qIdents)) {
        if (codeLow.includes(idt.toLowerCase())) score += 4;
        if (titleLow.includes(idt.toLowerCase())) score += 3;
      }
      if (score > bestScore) { bestScore = score; best = d; }
    }
    if (best && bestScore >= 4) {
      return {
        title: best.title,
        file: best.path || best.id,
        lines: best.tag || 'LIVE CODE',
        lang: detectLangFromDoc(best),
        docId: best.id,
        highlight: [],
        code: best.code
      };
    }
    return null;
  }

  function resolveCodePreview(qObj, course) {
    if (!qObj || qObj.noPreview) return null;
    if (qObj.id && NON_CODE_QIDS.has(qObj.id)) return null;

    // 1. Explicit question ID match
    if (qObj.id && BY_QID[qObj.id] && SNIPPETS[BY_QID[qObj.id]]) {
      return SNIPPETS[BY_QID[qObj.id]];
    }

    // 2. Symbol/regex match across question prompt + topic
    const text = [qObj.q || '', qObj.topic || '', qObj.hint || ''].join(' ');
    for (const rule of SYMBOL_RULES) {
      if (rule.re.test(text) && SNIPPETS[rule.key]) {
        return SNIPPETS[rule.key];
      }
    }

    // 3. Fallback to best matching live doc in the active course (covers Hải, Bảo, Kiên & all other docs!)
    const fromDoc = findBestCourseDoc(text, course);
    if (fromDoc) return fromDoc;

    // 4. Last fallback: if question has its own code (cloze/typing) and no external doc matched, no need to duplicate
    return null;
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function formatPreviewCodeLines(code, highlightTerms, maskTokens) {
    const rawLines = String(code || '').split('\n');
    const hl = (highlightTerms || []).filter(Boolean).map(x => x.toLowerCase());
    const masks = (maskTokens || []).filter(t => t && String(t).trim().length >= 2)
      .sort((a, b) => String(b).length - String(a).length);

    return rawLines.map((line, idx) => {
      let safe = escHtml(line);
      if (masks.length) {
        for (const tok of masks) {
          const escTok = escHtml(tok);
          try {
            safe = safe.replace(new RegExp(escapeRegExp(escTok), 'gi'), '<span class="cp-mask" title="Đáp án đang ẩn — hoàn thành câu hỏi để xem đầy đủ">████</span>');
          } catch {}
        }
      }
      const lineLow = line.toLowerCase();
      const isHl = hl.some(term => lineLow.includes(term));
      return `<div class="cp-line${isHl ? ' cp-hl' : ''}"><span class="cp-ln">${idx + 1}</span><span class="cp-tx">${safe || ' '}</span></div>`;
    }).join('');
  }

  function ensurePreviewModalExists() {
    if (document.getElementById('modal-code-preview-zoom')) return;
    const el = document.createElement('div');
    el.id = 'modal-code-preview-zoom';
    el.className = 'modal-bg';
    el.style.zIndex = '1200';
    el.innerHTML = `
      <div class="modal-card" style="width:min(1160px,96vw);max-height:94vh;">
        <div class="modal-hd" style="background:#0f172a;color:#fde047;">
          <span id="cpz-title" style="font-size:0.95rem;">👁️ Preview Code</span>
          <button class="c-btn sm white" id="cpz-close">✕ Đóng</button>
        </div>
        <div class="modal-bd" style="background:#0b1220;padding:12px;">
          <div id="cpz-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;font-size:0.78rem;color:#93c5fd;font-weight:700;"></div>
          <div id="cpz-code" class="cp-code-body" style="max-height:76vh;font-size:0.86rem;"></div>
        </div>
      </div>`;
    document.body.appendChild(el);
    el.addEventListener('click', (e) => { if (e.target === el) el.classList.remove('open'); });
    document.getElementById('cpz-close').addEventListener('click', () => el.classList.remove('open'));
  }

  function openCodePreviewZoom(preview, maskTokens) {
    ensurePreviewModalExists();
    document.getElementById('cpz-title').textContent = `👁️ ${preview.title}`;
    document.getElementById('cpz-meta').innerHTML = `
      <span>📄 ${escHtml(preview.file)} ${preview.lines ? `(${escHtml(preview.lines)})` : ''}</span>
      <span style="display:flex;gap:6px;align-items:center;">
        ${maskTokens && maskTokens.length ? '<span style="background:#7c2d12;color:#fed7aa;padding:2px 8px;border-radius:999px;font-size:0.72rem;">🔒 Đã che từ khóa đáp án</span>' : ''}
        <span style="background:#1e3a8a;color:#e0f2fe;padding:2px 8px;border-radius:999px;font-size:0.72rem;">${escHtml(preview.lang || 'Code')}</span>
      </span>`;
    document.getElementById('cpz-code').innerHTML = formatPreviewCodeLines(preview.code, preview.highlight, maskTokens);
    document.getElementById('modal-code-preview-zoom').classList.add('open');
  }

  /**
   * Mounts a compact "👁️ Preview Code" toggle button + collapsible live code drawer into hostEl.
   * Safe for quiz, cloze, typing, and oral exam questions.
   */
  function mountCodePreviewControl(hostEl, qObj, course, opts) {
    if (!hostEl) return;
    hostEl.innerHTML = '';
    const preview = resolveCodePreview(qObj, course);
    if (!preview) return;

    const options = opts || {};
    const isMasked = Boolean(options.maskTokens && options.maskTokens.length);
    const shortTitle = preview.title.length > 42 ? preview.title.slice(0, 40) + '…' : preview.title;
    const btnLabelClosed = isMasked
      ? `👁️ Preview Ngữ Cảnh (${shortTitle})`
      : `👁️ Preview Code (${shortTitle})`;
    const btnLabelOpen = `🙈 Ẩn Preview Code`;

    const wrap = document.createElement('div');
    wrap.className = 'cp-wrap';
    wrap.innerHTML = `
      <div class="cp-bar">
        <button type="button" class="cp-toggle-btn">${escHtml(btnLabelClosed)}</button>
        <span class="cp-file-chip">📄 ${escHtml(preview.file)}${preview.lines ? ' · ' + escHtml(preview.lines) : ''}</span>
      </div>
      <div class="cp-drawer" style="display:none;">
        <div class="cp-drawer-hd">
          <span class="cp-drawer-path">📄 <strong>${escHtml(preview.file)}</strong> ${preview.lines ? `<span style="opacity:.8;">(${escHtml(preview.lines)})</span>` : ''}</span>
          <div style="display:flex;gap:5px;align-items:center;">
            ${isMasked ? '<span class="cp-badge-mask">🔒 Che từ khóa</span>' : ''}
            <span class="cp-badge-lang">${escHtml(preview.lang || 'Code')}</span>
            <button type="button" class="cp-mini-btn cp-tall-btn" title="Làm ô code cao hơn">↕ Cao hơn</button>
            <button type="button" class="cp-mini-btn cp-zoom-btn" title="Phóng to ô code toàn màn hình">⛶ Phóng to ô code</button>
          </div>
        </div>
        <div class="cp-code-body">${formatPreviewCodeLines(preview.code, preview.highlight, isMasked ? options.maskTokens : null)}</div>
      </div>`;

    const toggleBtn = wrap.querySelector('.cp-toggle-btn');
    const drawer = wrap.querySelector('.cp-drawer');
    const codeBody = wrap.querySelector('.cp-code-body');
    const tallBtn = wrap.querySelector('.cp-tall-btn');
    const zoomBtn = wrap.querySelector('.cp-zoom-btn');

    let isOpen = false;
    let isTall = false;
    toggleBtn.addEventListener('click', () => {
      isOpen = !isOpen;
      drawer.style.display = isOpen ? 'block' : 'none';
      toggleBtn.textContent = isOpen ? btnLabelOpen : btnLabelClosed;
      toggleBtn.classList.toggle('active', isOpen);
    });
    if (tallBtn && codeBody) {
      tallBtn.addEventListener('click', () => {
        isTall = !isTall;
        codeBody.style.maxHeight = isTall ? '62vh' : '235px';
        tallBtn.textContent = isTall ? '↕ Thu gọn' : '↕ Cao hơn';
      });
    }
    zoomBtn.addEventListener('click', () => {
      openCodePreviewZoom(preview, isMasked ? options.maskTokens : null);
    });

    hostEl.appendChild(wrap);
  }

  window.CODE_PREVIEW_SNIPPETS = SNIPPETS;
  window.resolveCodePreview = resolveCodePreview;
  window.mountCodePreviewControl = mountCodePreviewControl;
  window.openCodePreviewZoom = openCodePreviewZoom;
})();
