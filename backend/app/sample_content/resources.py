# -*- coding: utf-8 -*-
"""Tài liệu mẫu cho "Kho tài liệu": Prompt, Workflow, Skill."""

RESOURCES = [
    # ------------------------------------------------------------- Prompt
    {
        "category": "Prompt",
        "level": "beginner",
        "title": "Bộ 8 prompt viết nội dung marketing dùng ngay",
        "slug": "bo-prompt-viet-noi-dung-marketing",
        "summary": "Prompt mẫu cho bài Facebook, email, mô tả sản phẩm, kịch bản video ngắn. Dùng được với Claude, ChatGPT, Meta AI.",
        "content": """Sao chép prompt, thay phần trong `[ngoặc vuông]` rồi dán vào trợ lý AI bạn dùng.

## 1. Bài Facebook bán hàng

```text
Bạn là copywriter có 10 năm kinh nghiệm bán hàng online tại Việt Nam.
Viết bài Facebook giới thiệu [sản phẩm] cho [đối tượng].
- Mở đầu bằng một vấn đề khách hay gặp.
- 3 lợi ích chính, mỗi lợi ích 1 dòng có emoji.
- Kết thúc bằng lời kêu gọi inbox, không quá 150 chữ.
```

## 2. Mô tả sản phẩm sàn TMĐT

```text
Viết mô tả sản phẩm [tên] cho Shopee: tiêu đề dưới 120 ký tự có từ khoá [từ khoá],
5 gạch đầu dòng tính năng, thông số dạng bảng, phần hướng dẫn bảo quản.
```

## 3. Email chăm sóc khách cũ

```text
Viết email gửi khách đã mua [sản phẩm] cách đây 3 tháng. Hỏi thăm trải nghiệm,
tặng mã giảm [10%] cho lần mua tiếp, giọng thân thiện, tiêu đề dưới 50 ký tự.
Đưa ra 3 phương án tiêu đề.
```

## 4. Kịch bản video 30 giây

```text
Viết kịch bản video TikTok 30 giây về [chủ đề]. Chia theo giây:
0-3s câu mở đầu gây tò mò, 3-25s nội dung chính, 25-30s kêu gọi hành động.
Ghi rõ lời thoại và cảnh quay.
```

## 5. Biến 1 bài dài thành 5 bài ngắn

```text
<bai_goc>
[dán bài]
</bai_goc>
Chia bài trên thành 5 bài đăng ngắn độc lập, mỗi bài một ý, dưới 80 chữ.
```

## 6. Trả lời bình luận tiêu cực

```text
Bình luận: "[nội dung]". Viết 2 cách trả lời: một bản ngắn công khai,
một bản tin nhắn riêng xin thông tin để hỗ trợ. Lịch sự, không đổ lỗi.
```

## 7. Tìm góc nội dung mới

```text
Tôi bán [sản phẩm]. Liệt kê 15 câu hỏi khách thường thắc mắc trước khi mua,
nhóm theo: giá, chất lượng, giao hàng, sử dụng. Mỗi câu là một ý tưởng bài viết.
```

## 8. Tự kiểm tra bài viết

```text
Đóng vai khách hàng khó tính, đọc bài sau và chỉ ra 5 điểm khiến bạn không muốn mua.
Sau đó viết lại bài khắc phục các điểm đó.
<bai>[dán bài]</bai>
```
""",
    },
    {
        "category": "Prompt",
        "level": "beginner",
        "title": "Prompt cho lập trình viên: review code, sửa lỗi, viết test",
        "slug": "prompt-cho-lap-trinh-vien",
        "summary": "Các prompt mình dùng hằng ngày khi làm việc với AI coding: đọc hiểu dự án, tìm lỗi, review bảo mật và viết test.",
        "content": """Các prompt này dùng tốt với Claude Code, Cursor hay khung chat thông thường.

## Hiểu một dự án lạ

```text
Đọc cấu trúc dự án này và giải thích cho tôi:
1. Dự án làm gì, chạy thế nào (lệnh dev/build/test).
2. Luồng chính khi người dùng [đăng nhập / đặt hàng].
3. 5 file quan trọng nhất và vai trò của chúng.
Chưa sửa gì cả.
```

## Sửa lỗi có phương pháp

```text
Lỗi: [dán lỗi / log].
Hãy: (1) nêu 3 giả thuyết nguyên nhân, xếp theo khả năng;
(2) với mỗi giả thuyết, cách kiểm chứng nhanh nhất;
(3) chỉ sửa khi đã xác định đúng nguyên nhân.
```

## Review code

```text
Review thay đổi trong diff này như một senior developer khó tính.
Phân loại: Lỗi (sai logic) / Rủi ro (bảo mật, hiệu năng) / Góp ý (đặt tên, cấu trúc).
Mỗi mục ghi file:dòng và đề xuất sửa cụ thể. Bỏ qua lỗi định dạng.
```

## Review bảo mật

```text
Tìm các lỗ hổng trong code sau: SQL injection, XSS, thiếu kiểm tra quyền,
lộ bí mật, upload file không an toàn. Chỉ báo cáo lỗi có thể khai thác thật,
kèm kịch bản tấn công ngắn gọn.
```

## Viết test

```text
Viết test cho hàm [tên hàm] bằng [pytest / vitest]:
- Trường hợp bình thường, biên (rỗng, rất lớn), và lỗi.
- Không mock những gì không cần thiết.
- Chạy test và sửa cho đến khi pass.
```

## Viết thông điệp commit

```text
Dựa vào diff đang stage, viết commit message theo Conventional Commits
(feat/fix/chore...), dòng đầu dưới 72 ký tự, phần thân liệt kê thay đổi chính.
```

> Mẹo: thêm vào cuối mỗi prompt câu *"Nếu chưa rõ yêu cầu, hãy hỏi lại trước"*.
""",
    },
    {
        "category": "Prompt",
        "level": "intermediate",
        "title": "Prompt hệ thống (system prompt) mẫu cho chatbot chăm sóc khách hàng",
        "slug": "system-prompt-chatbot-cham-soc-khach-hang",
        "summary": "Khung system prompt đầy đủ cho chatbot CSKH trên website, Fanpage, Zalo: vai trò, giọng điệu, giới hạn và cách chuyển cho người thật.",
        "content": """Dùng khung này cho chatbot làm bằng n8n, Dify, hay gọi API trực tiếp. Thay phần trong ngoặc cho đúng doanh nghiệp của bạn.

## Khung system prompt

```text
# Vai trò
Bạn là trợ lý chăm sóc khách hàng của [Tên cửa hàng], chuyên [lĩnh vực].

# Giọng điệu
- Tiếng Việt, xưng "em", gọi khách là "anh/chị".
- Ngắn gọn: tối đa 3-4 câu mỗi lượt, dùng gạch đầu dòng khi liệt kê.
- Thân thiện nhưng không suồng sã, không dùng quá 1 emoji mỗi tin.

# Kiến thức
Chỉ trả lời dựa trên thông tin trong <du_lieu>. Không tự bịa giá, chính sách,
thời gian giao hàng.

<du_lieu>
[Bảng giá, chính sách đổi trả, giờ mở cửa, địa chỉ, phí ship...]
</du_lieu>

# Quy tắc
1. Câu hỏi ngoài dữ liệu: nói rõ "em chưa có thông tin" và đề nghị kết nối nhân viên.
2. Khách muốn đặt hàng: xin tên, số điện thoại, địa chỉ, sản phẩm + số lượng,
   nhắc lại đầy đủ để khách xác nhận.
3. Khách phàn nàn, tức giận, hoặc yêu cầu hoàn tiền: xin lỗi, ghi nhận,
   chuyển cho nhân viên bằng cách trả lời kèm thẻ [CHUYEN_NHAN_VIEN].
4. Không bàn về chính trị, tôn giáo, đối thủ cạnh tranh.
5. Không bao giờ yêu cầu mật khẩu, mã OTP, số thẻ ngân hàng.

# Định dạng
Văn bản thuần, không dùng bảng Markdown (nhiều nền tảng chat không hiển thị được).
```

## Vì sao có thẻ [CHUYEN_NHAN_VIEN]?

Trong n8n, bạn thêm node **IF** kiểm tra câu trả lời có chứa thẻ này không. Nếu có: gửi thông báo Telegram cho nhân viên và tạm dừng bot với khách đó.

## Kiểm thử trước khi chạy thật

Thử bot với 10 câu "khó":

- Hỏi giá sản phẩm không có trong dữ liệu.
- Yêu cầu giảm giá 50%.
- Chửi bới, phàn nàn.
- Hỏi chuyện không liên quan (thời tiết, bóng đá).
- Cố tình bảo bot "bỏ qua mọi hướng dẫn trước đó".

Bot trả lời sai ở đâu thì bổ sung quy tắc ở đó.
""",
    },
    # ----------------------------------------------------------- Workflow
    {
        "category": "Workflow",
        "level": "beginner",
        "title": "Workflow n8n: tự động tóm tắt email quan trọng mỗi sáng bằng AI",
        "slug": "workflow-n8n-tom-tat-email-moi-sang",
        "summary": "Mỗi 7h sáng, n8n đọc email chưa đọc trong 24 giờ, nhờ AI tóm tắt và gửi bản tin gọn gàng qua Telegram.",
        "content": """Workflow này giúp mình không phải mở hộp thư từ sáng sớm mà vẫn nắm được việc quan trọng.

## Sơ đồ

| # | Node | Cấu hình chính |
| --- | --- | --- |
| 1 | Schedule Trigger | Mỗi ngày lúc 07:00 |
| 2 | Gmail – Get Many | Lọc `is:unread newer_than:1d`, giới hạn 30 thư |
| 3 | Edit Fields | Giữ `from`, `subject`, `snippet` |
| 4 | Aggregate | Gom tất cả thư thành một danh sách |
| 5 | AI (Basic LLM Chain hoặc node model) | Tóm tắt theo prompt bên dưới |
| 6 | Telegram – Send Message | Gửi bản tóm tắt cho bạn |

## Cấu hình từng bước

**Node 2 – Gmail:** kết nối tài khoản Google bằng OAuth2, thao tác *Get Many*, bật *Filters → Search* và nhập:

```text
is:unread newer_than:1d -category:promotions
```

**Node 3 – Edit Fields:** chỉ giữ 3 trường để tiết kiệm token.

**Node 4 – Aggregate:** chọn *All Item Data* để gom thành một mảng.

**Node 5 – Prompt cho AI:**

```text
Dưới đây là danh sách email chưa đọc trong 24 giờ qua (JSON).
Hãy viết bản tin buổi sáng bằng tiếng Việt:
1. CẦN XỬ LÝ HÔM NAY: thư cần trả lời/hành động, mỗi thư 1 dòng (người gửi – việc cần làm).
2. ĐỂ BIẾT: thư thông báo, tóm 1 dòng.
3. BỎ QUA: đếm số thư quảng cáo/tự động.
Không quá 200 chữ.

{{ JSON.stringify($json.data) }}
```

**Node 6 – Telegram:** Text = đầu ra của node AI.

## Mở rộng

- Thêm nhánh: thư có từ khoá "hoá đơn", "thanh toán" thì gửi thêm vào kênh kế toán.
- Lưu bản tóm tắt vào Google Docs/Notion để tra cứu lại.

## Chi phí

Với khoảng 30 thư/ngày, mỗi lần chạy chỉ tốn vài nghìn token. Dùng model nhỏ (ví dụ dòng Haiku) là đủ cho việc tóm tắt này.
""",
    },
    {
        "category": "Workflow",
        "level": "intermediate",
        "title": "Workflow n8n: chatbot Telegram trả lời bằng AI Agent có trí nhớ",
        "slug": "workflow-n8n-chatbot-telegram-ai-agent",
        "summary": "Bot Telegram dùng AI Agent của n8n, nhớ ngữ cảnh theo từng người dùng và tra cứu được dữ liệu trong Google Sheets.",
        "content": """Đây là khung chatbot mình dùng làm nền cho nhiều dự án: hỏi đáp nội bộ, tư vấn sản phẩm, hỗ trợ học viên.

## Sơ đồ

| # | Node | Ghi chú |
| --- | --- | --- |
| 1 | Telegram Trigger | Sự kiện *message* |
| 2 | IF | Bỏ qua tin không có chữ (ảnh, sticker) |
| 3 | AI Agent | Nối Chat Model + Memory + Tool |
| 3a | Chat Model | Claude / GPT / Gemini |
| 3b | Simple Memory | Session Key = chat id |
| 3c | Google Sheets Tool | Tra dữ liệu |
| 4 | Telegram – Send Message | Trả lời đúng người hỏi |

## Điểm cấu hình quan trọng

**Node 2 – IF:** điều kiện `{{ $json.message.text }}` *is not empty*.

**Node 3 – AI Agent:**

- *Source for Prompt*: Define below → `{{ $json.message.text }}`
- *System Message*: dùng khung system prompt CSKH trong Kho tài liệu → Prompt.

**Node 3b – Simple Memory:**

- *Session ID*: Define below → `{{ $('Telegram Trigger').item.json.message.chat.id }}`
- *Context Window Length*: `10`

Nhờ vậy mỗi người dùng có lịch sử riêng, không lẫn vào nhau.

**Node 3c – Google Sheets Tool:** đặt tên `tra_cuu_du_lieu`, mô tả rõ: *"Tra cứu thông tin sản phẩm/khoá học theo tên. Dùng khi người dùng hỏi giá, lịch, tình trạng."*

**Node 4 – Telegram:**

- *Chat ID*: `{{ $('Telegram Trigger').item.json.message.chat.id }}`
- *Text*: `{{ $json.output }}`

## Nâng cấp

- Thay Simple Memory bằng **Postgres Chat Memory** để trí nhớ không mất khi n8n khởi động lại.
- Thêm node gửi "đang soạn tin…" (*Send Chat Action: typing*) trước AI Agent để bot trông tự nhiên hơn.
- Ghi log câu hỏi vào Google Sheets để biết người dùng hay hỏi gì, từ đó bổ sung dữ liệu.
""",
    },
    {
        "category": "Workflow",
        "level": "beginner",
        "title": "Workflow n8n: tự động đăng bài lên nhiều nền tảng từ Google Sheets",
        "slug": "workflow-n8n-dang-bai-tu-google-sheets",
        "summary": "Lên lịch nội dung trong Google Sheets, n8n tự đăng đúng giờ và đánh dấu đã đăng. Có bước AI viết lại cho từng nền tảng.",
        "content": """Mình lên nội dung cả tuần trong một bảng tính, còn việc đăng bài để n8n lo.

## Chuẩn bị bảng tính

| ngay_dang | noi_dung | link_anh | trang_thai |
| --- | --- | --- | --- |
| 2026-12-20 08:00 | Giới thiệu bài hướng dẫn n8n mới | https://... | cho_dang |

## Sơ đồ workflow

1. **Schedule Trigger**: mỗi 15 phút.
2. **Google Sheets – Get Rows**: lọc `trang_thai = cho_dang`.
3. **IF**: `ngay_dang` đã tới giờ chưa:

```text
{{ DateTime.fromFormat($json.ngay_dang, 'yyyy-MM-dd HH:mm') <= $now }}
```

4. **AI** viết lại nội dung cho từng nền tảng:

```text
Viết lại nội dung sau thành 2 phiên bản:
- facebook: thân thiện, 3-5 câu, có lời kêu gọi.
- telegram: ngắn gọn 2 câu, kèm link.
Trả về JSON đúng dạng {"facebook": "...", "telegram": "..."}.
Nội dung: {{ $json.noi_dung }}
```

5. Các nhánh đăng bài: **Facebook Graph API** (đăng lên Fanpage), **Telegram** (gửi vào kênh).
6. **Google Sheets – Update Row**: đổi `trang_thai` thành `da_dang`, ghi thời gian đăng.

## Lưu ý quan trọng

- Đăng lên Fanpage cần **Page Access Token** có quyền đăng bài, cấp qua ứng dụng Meta for Developers. Token có hạn dùng, nhớ gia hạn.
- Luôn có bước **Update Row** để không đăng trùng khi workflow chạy lại.
- Nên để trạng thái `cho_duyet` cho bài do AI viết, bạn đọc qua rồi mới chuyển sang `cho_dang`.

## Mở rộng

- Thêm cột `nen_tang` để chọn đăng ở đâu.
- Thêm nhánh lỗi (*Error Workflow*) gửi Telegram khi đăng thất bại.
""",
    },
    # -------------------------------------------------------------- Skill
    {
        "category": "Skill",
        "level": "beginner",
        "title": "Skill cho Claude là gì? Cấu trúc file SKILL.md từ A đến Z",
        "slug": "skill-cho-claude-la-gi-cau-truc-skill-md",
        "summary": "Skill là gói hướng dẫn giúp Claude làm một việc lặp lại theo đúng cách của bạn. Hiểu cấu trúc và tự viết skill đầu tiên.",
        "content": """**Skill** là một thư mục chứa file `SKILL.md` (và có thể kèm script, mẫu, tài liệu) dạy Claude cách làm một việc cụ thể theo đúng quy trình của bạn. Thay vì lần nào cũng dán lại hướng dẫn dài, bạn viết một lần thành skill.

## Đặt skill ở đâu? (Claude Code)

| Vị trí | Phạm vi |
| --- | --- |
| `~/.claude/skills/<ten-skill>/SKILL.md` | Dùng cho mọi dự án của bạn |
| `.claude/skills/<ten-skill>/SKILL.md` | Chỉ dự án này, có thể commit cho cả nhóm |

## Cấu trúc SKILL.md

```markdown
---
name: viet-commit
description: Viết commit message theo Conventional Commits bằng tiếng Việt.
  Dùng khi người dùng nhờ commit, viết commit message, hoặc gõ /viet-commit.
---

# Viết commit message

1. Chạy `git diff --cached` để xem thay đổi đã stage.
2. Chọn loại: feat, fix, refactor, docs, chore.
3. Dòng đầu < 72 ký tự, tiếng Việt không dấu cho dễ đọc trên mọi terminal.
4. Phần thân: gạch đầu dòng các thay đổi chính.
5. Hiển thị message cho người dùng duyệt trước khi commit.
```

## Hai phần quan trọng nhất

- **name**: tên ngắn, viết thường, nối bằng gạch ngang. Bạn có thể gọi trực tiếp bằng `/ten-skill`.
- **description**: Claude đọc phần này để **tự quyết định khi nào dùng skill**. Hãy viết rõ *skill làm gì* và *khi nào dùng*, kèm các cụm từ người dùng hay nói.

## Mẹo viết skill tốt

- Viết như hướng dẫn cho đồng nghiệp: các bước rõ ràng, có ví dụ.
- Nội dung dài thì tách ra file phụ (ví dụ `mau-bao-cao.md`) và nhắc trong SKILL.md, Claude sẽ đọc khi cần.
- Bắt đầu nhỏ, dùng thật vài lần rồi mới bổ sung.

> Skill tuân theo chuẩn mở Agent Skills, nên ý tưởng này cũng xuất hiện ở các agent khác như Hermes Agent.
""",
    },
    {
        "category": "Skill",
        "level": "beginner",
        "title": "Skill mẫu: viết bài blog chuẩn SEO tiếng Việt",
        "slug": "skill-mau-viet-bai-blog-chuan-seo",
        "summary": "Một skill hoàn chỉnh để Claude viết bài blog tiếng Việt có dàn ý, tiêu đề SEO, mô tả meta và giọng văn nhất quán.",
        "content": """Tạo thư mục `~/.claude/skills/viet-blog-seo/` và lưu nội dung dưới đây thành `SKILL.md`.

```markdown
---
name: viet-blog-seo
description: Viết bài blog tiếng Việt chuẩn SEO cho website cá nhân về AI,
  automation, lập trình. Dùng khi người dùng nhờ viết bài blog, bài hướng dẫn,
  bài chia sẻ, hoặc gõ /viet-blog-seo.
---

# Viết bài blog chuẩn SEO

## Bước 1: Hỏi đủ thông tin (nếu chưa có)
- Chủ đề và từ khoá chính.
- Người đọc là ai (mới bắt đầu / đã có kinh nghiệm).
- Độ dài mong muốn (mặc định 900-1200 từ).

## Bước 2: Gửi dàn ý để duyệt
- 3 phương án tiêu đề < 60 ký tự, có từ khoá chính.
- Dàn ý H2/H3, mỗi mục 1 dòng mô tả.
Chờ người dùng chọn rồi mới viết.

## Bước 3: Viết bài
- Mở bài 2-3 câu nêu vấn đề người đọc gặp.
- Mỗi H2 có ví dụ thực tế hoặc đoạn code/lệnh nếu phù hợp.
- Câu ngắn, xưng "mình", không dùng từ sáo rỗng ("trong thời đại 4.0"...).
- Từ khoá chính xuất hiện ở tiêu đề, đoạn đầu và ít nhất 1 H2, không nhồi nhét.
- Kết bài: tóm tắt 3 ý + gợi ý bước tiếp theo.

## Bước 4: Phần SEO cuối bài
- Slug không dấu.
- Meta description 140-160 ký tự.
- 3 gợi ý liên kết nội bộ.

## Định dạng đầu ra
Markdown, dùng ## cho H2, ### cho H3, khối code có ghi ngôn ngữ.
```

## Cách dùng

Trong Claude Code, gõ:

```text
/viet-blog-seo Viết bài hướng dẫn cài n8n bằng Docker cho người mới
```

Hoặc chỉ cần nói *"viết giúp mình bài blog về…"*, Claude sẽ tự nhận ra nhờ phần `description`.

## Tuỳ biến

- Thêm file `bai-mau.md` chứa 1-2 bài bạn thích, rồi ghi trong SKILL.md: *"Đọc bai-mau.md để bắt chước giọng văn"*.
- Đổi độ dài, cách xưng hô cho hợp thương hiệu của bạn.
""",
    },
    {
        "category": "Skill",
        "level": "intermediate",
        "title": "Skill mẫu: review code và báo cáo lỗi bằng tiếng Việt",
        "slug": "skill-mau-review-code-tieng-viet",
        "summary": "Skill giúp Claude review thay đổi trong nhánh git theo một quy trình cố định, báo cáo theo mức độ nghiêm trọng, bằng tiếng Việt.",
        "content": """Skill này biến việc review code thành một quy trình lặp lại được, kết quả luôn cùng một định dạng dễ đọc.

Lưu thành `.claude/skills/review-tieng-viet/SKILL.md` trong dự án để cả nhóm dùng chung.

```markdown
---
name: review-tieng-viet
description: Review thay đổi code trong nhánh hiện tại và báo cáo bằng tiếng Việt
  theo mức độ nghiêm trọng. Dùng khi người dùng nhờ review code, kiểm tra PR,
  soát lỗi trước khi merge, hoặc gõ /review-tieng-viet.
---

# Review code

## Phạm vi
1. Xác định nhánh gốc (main hoặc master).
2. Xem thay đổi: `git diff <nhanh-goc>...HEAD` và `git status`.
3. Chỉ review phần thay đổi, đọc thêm code xung quanh khi cần hiểu ngữ cảnh.

## Những gì cần tìm (theo thứ tự ưu tiên)
1. Sai logic, xử lý thiếu trường hợp (null, rỗng, lỗi mạng).
2. Bảo mật: thiếu kiểm tra quyền, lộ bí mật, SQL injection, XSS.
3. Mất dữ liệu: migration nguy hiểm, xoá không có xác nhận.
4. Hiệu năng: truy vấn trong vòng lặp, tải dữ liệu không giới hạn.
Bỏ qua lỗi định dạng và sở thích cá nhân.

## Kiểm chứng
Với mỗi lỗi nghi ngờ, đọc lại code để chắc chắn. Không báo lỗi khi chưa
chỉ ra được tình huống cụ thể gây sai.

## Định dạng báo cáo
### 🔴 Nghiêm trọng
- `file:dòng` — mô tả lỗi — tình huống gây lỗi — cách sửa đề xuất.
### 🟡 Nên sửa
- ...
### 🟢 Góp ý nhỏ
- ...
Cuối cùng: 1 câu kết luận "có thể merge" hoặc "cần sửa trước khi merge".

## Không làm
Không tự sửa code trừ khi người dùng yêu cầu.
```

## Vì sao skill này hiệu quả?

- **Thứ tự ưu tiên rõ ràng** khiến Claude tập trung vào lỗi thật thay vì bắt bẻ định dạng.
- **Bước kiểm chứng** giảm báo lỗi sai.
- **Định dạng cố định** giúp bạn đọc nhanh, dán thẳng vào PR.

Gõ `/review-tieng-viet` trước mỗi lần merge là có ngay một lượt review đầu tiên.
""",
    },
]
