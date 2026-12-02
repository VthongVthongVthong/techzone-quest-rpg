// ============================================================================
// SUPABASE EDGE FUNCTION: ai-exam-grader (0 VND — 500,000 invocations/month!)
// Calls Groq API (llama-3.3-70b-versatile) using hidden GROQ_API_KEY secret!
//
// DEPLOY IN 2 STEPS (Supabase Dashboard -> Edge Functions -> Create Function):
//   1. Name: ai-exam-grader (paste this file, disable JWT verify so anon game works)
//   2. Project Settings -> Edge Functions -> Secrets:
//        GROQ_API_KEY = <YOUR_GROQ_API_KEY>
//        GROQ_MODEL   = llama-3.3-70b-versatile   (optional default)
// ============================================================================

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface GradeRequest {
  mode: 'oral' | 'code';
  deal_pct?: number;
  is_challenge?: boolean;
  member_name?: string;
  course_title?: string;
  question: string;
  rubric: string;
  reference_answer?: string;
  lang?: string;
  student_answer: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const groqKey = Deno.env.get('GROQ_API_KEY');
    if (!groqKey) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Chưa cấu hình GROQ_API_KEY trong Supabase Edge Function Secrets.' }),
        { status: 500, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
      );
    }

    const body: GradeRequest = await req.json();
    const {
      mode = 'oral',
      deal_pct = 70,
      is_challenge = false,
      member_name = 'Sinh viên SGU',
      course_title = 'SGU TechZone HRM',
      question = '',
      rubric = '',
      reference_answer = '',
      lang = 'SQL/Python',
      student_answer = ''
    } = body;

    if (!student_answer || student_answer.trim().length < 3) {
      return new Response(
        JSON.stringify({
          ok: true,
          result: {
            passed: false,
            score: 0,
            verdict: 'Chưa trả lời',
            strengths: [],
            missing_points: ['Bạn chưa nhập nội dung câu trả lời hoặc quá ngắn.'],
            teacher_comment: 'Em cần trình bày rõ ý hoặc viết code đầy đủ để cô chấm điểm nhé!',
            model_answer: reference_answer || rubric
          }
        }),
        { headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
      );
    }

    const model = Deno.env.get('GROQ_MODEL') || 'llama-3.3-70b-versatile';
    const strictness = is_challenge
      ? 'ĐÂY LÀ CÂU CHALLENGE NÂNG ĐIỂM — chấm chặt, yêu cầu đúng bản chất và không chấp nhận trả lời chung chung.'
      : deal_pct >= 100
        ? 'Sinh viên đang thi GÓI DEAL 100% — chấm khắt khe, đòi hỏi chính xác tên bảng/hàm/luồng xử lý và giải thích sâu.'
        : deal_pct >= 70
          ? 'Sinh viên đang thi GÓI DEAL 70% — chấm mức khá, yêu cầu hiểu đúng luồng xử lý chính và nêu được ít nhất 65% ý cốt lõi.'
          : 'Sinh viên đang thi GÓI DEAL 50% — chấm mức cơ bản, chỉ cần đúng bản chất và luồng xử lý chính của phần việc mình làm (đạt >= 6/10 là đạt).';

    const systemPrompt = mode === 'code'
      ? `Bạn là Cô Giáo chấm bảo vệ đồ án Công nghệ phần mềm SGU (dự án TechZone HRM — FastAPI + React/TS + PostgreSQL).
Nhiệm vụ: Chấm bài VIẾT CODE TAY (${lang}) của sinh viên sau khi trả lời vấn đáp.
${strictness}
QUY TẮC CHẤM:
- Tập trung kiểm tra logic đúng yêu cầu, đúng tên bảng/cột/hàm chính theo Rubric, không sai cú pháp nghiêm trọng, không lộ lỗ hổng SQL Injection (nếu là SQL/Backend).
- Bỏ qua khác biệt nhỏ về đặt tên biến hoặc khoảng trắng nếu logic hoàn toàn đúng.
- Điểm >= 6.5 (hoặc >= 7.0 với Deal 100%/Challenge) mới đặt passed = true.
- Trả lời 100% bằng TIẾNG VIỆT tự nhiên như cô giáo góp ý trực tiếp, ngắn gọn, sắc bén.
- BẮT BUỘC trả về DUY NHẤT 1 JSON object hợp lệ với đúng schema:
{
  "passed": boolean,
  "score": number (0 đến 10, có thể lẻ .5),
  "verdict": "Xuất sắc" | "Đạt" | "Chưa đạt",
  "strengths": ["điểm làm tốt 1", ...],
  "missing_points": ["lỗi/ý thiếu 1", ...],
  "teacher_comment": "Nhận xét trực tiếp của cô giáo (2-3 câu ngắn gọn, thực tế)",
  "model_answer": "Đoạn code chuẩn ngắn gọn tham khảo"
}`
      : `Bạn là Cô Giáo chấm bảo vệ đồ án Công nghệ phần mềm SGU (dự án TechZone HRM — FastAPI + React/TS + PostgreSQL 60 bảng).
Nhiệm vụ: Chấm câu trả lời VẤN ĐÁP TỰ LUẬN của sinh viên đối chiếu với Rubric & kiến thức thật của dự án.
${strictness}
QUY TẮC CHẤM:
- Chấm dựa trên BẢN CHẤT hiểu bài, không bắt bẻ từ ngữ y hệt từng chữ, nhưng KHÔNG cho qua nếu nói sai sự thật kỹ thuật hoặc trả lời mơ hồ không bám vào dự án TechZone HRM.
- Nếu sinh viên đạt >= 6.0 (Deal 50%), >= 6.5 (Deal 70%), >= 7.0 (Deal 100% / Challenge) thì passed = true, ngược lại passed = false.
- Trả lời 100% bằng TIẾNG VIỆT tự nhiên như cô giáo nhận xét trực tiếp tại bàn chấm.
- BẮT BUỘC trả về DUY NHẤT 1 JSON object hợp lệ với đúng schema:
{
  "passed": boolean,
  "score": number (0 đến 10, có thể lẻ .5),
  "verdict": "Xuất sắc" | "Đạt" | "Chưa đạt",
  "strengths": ["ý sinh viên nói đúng 1", ...],
  "missing_points": ["ý còn thiếu hoặc nói sai 1", ...],
  "teacher_comment": "Nhận xét trực tiếp của cô giáo kèm 1 mẹo trả lời sắc bén hơn (2-3 câu)",
  "model_answer": "Câu trả lời mẫu ngắn gọn, súc tích đúng trọng tâm để sinh viên học thuộc"
}`;

    const userPrompt = `Sinh viên: ${member_name} | Tuyến đồ án: ${course_title}
Chế độ: ${mode === 'code' ? `VIẾT CODE TAY (${lang})` : 'VẤN ĐÁP TỰ LUẬN'} | Gói: ${is_challenge ? 'CHALLENGE' : `DEAL ${deal_pct}%`}

CÂU HỎI / ĐỀ BÀI:
${question}

RUBRIC & KIẾN THỨC CHUẨN TỪ CODE LIVE DỰ ÁN:
${rubric}
${reference_answer ? `\nĐÁP ÁN / CODE THAM KHẢO:\n${reference_answer}` : ''}

BÀI LÀM CỦA SINH VIÊN:
${student_answer}`;

    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        temperature: 0.2,
        max_tokens: 900,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      })
    });

    if (!groqRes.ok) {
      const errTxt = await groqRes.text();
      return new Response(
        JSON.stringify({ ok: false, error: `Groq API lỗi (${groqRes.status}): ${errTxt.slice(0, 220)}` }),
        { status: 502, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
      );
    }

    const groqData = await groqRes.json();
    const rawContent = groqData?.choices?.[0]?.message?.content || '{}';
    const parsed = JSON.parse(rawContent);

    return new Response(
      JSON.stringify({ ok: true, model, result: parsed }),
      { headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: String(err?.message || err) }),
      { status: 500, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } }
    );
  }
});
