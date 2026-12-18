# -*- coding: utf-8 -*-
"""Bài hướng dẫn mẫu: n8n, Vibe coding, Claude."""

GUIDES = [
    # ------------------------------------------------------------------ n8n
    {
        "category": "n8n",
        "level": "beginner",
        "title": "Cài n8n trên VPS bằng Docker trong 15 phút",
        "slug": "cai-n8n-tren-vps-bang-docker",
        "summary": "Tự host n8n trên VPS Ubuntu bằng Docker Compose, có tên miền riêng, HTTPS và dữ liệu không mất khi khởi động lại.",
        "content": """Tự host n8n giúp bạn chạy không giới hạn workflow, dữ liệu nằm trên máy của mình và chi phí chỉ bằng tiền VPS. Bài này dùng Ubuntu 22.04/24.04, VPS 2 GB RAM là đủ để bắt đầu.

## 1. Chuẩn bị

- Một VPS Ubuntu có quyền `sudo`.
- Một tên miền phụ, ví dụ `n8n.tenmien.com`, đã trỏ bản ghi A về IP của VPS.
- Mở cổng 80 và 443 trên tường lửa.

## 2. Cài Docker

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
# đăng xuất rồi đăng nhập lại để nhận quyền docker
docker --version
```

## 3. Tạo file docker-compose.yml

```bash
mkdir -p ~/n8n && cd ~/n8n
nano docker-compose.yml
```

Dán nội dung sau (đổi tên miền và múi giờ cho đúng):

```yaml
services:
  n8n:
    image: docker.n8n.io/n8nio/n8n
    restart: always
    ports:
      - "127.0.0.1:5678:5678"
    environment:
      - N8N_HOST=n8n.tenmien.com
      - N8N_PROTOCOL=https
      - WEBHOOK_URL=https://n8n.tenmien.com/
      - GENERIC_TIMEZONE=Asia/Ho_Chi_Minh
      - TZ=Asia/Ho_Chi_Minh
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:
```

> Cổng chỉ mở cho `127.0.0.1`, người ngoài không gọi thẳng vào n8n được mà phải đi qua Nginx có HTTPS.

```bash
docker compose up -d
docker compose logs -f n8n
```

## 4. Nginx + HTTPS

```bash
sudo apt install -y nginx certbot python3-certbot-nginx
sudo nano /etc/nginx/sites-available/n8n
```

```nginx
server {
    server_name n8n.tenmien.com;
    location / {
        proxy_pass http://127.0.0.1:5678;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_buffering off;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/n8n /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d n8n.tenmien.com
```

Mở `https://n8n.tenmien.com`, tạo tài khoản chủ (owner) là xong.

## 5. Cập nhật và sao lưu

```bash
cd ~/n8n
docker compose pull && docker compose up -d
```

Dữ liệu nằm trong volume `n8n_data`. Thỉnh thoảng hãy **Export** các workflow quan trọng ra file JSON để cất riêng.

## Lỗi hay gặp

- **Webhook trả về link localhost**: kiểm tra lại biến `WEBHOOK_URL`.
- **Trang trắng / lỗi kết nối**: thiếu hai dòng `Upgrade` và `Connection` trong cấu hình Nginx.
- **Giờ chạy lịch bị lệch**: đặt `GENERIC_TIMEZONE=Asia/Ho_Chi_Minh`.
""",
    },
    {
        "category": "n8n",
        "level": "beginner",
        "title": "Workflow n8n đầu tiên: form liên hệ → Google Sheets → báo Telegram",
        "slug": "workflow-n8n-dau-tien-form-google-sheets-telegram",
        "summary": "Làm từ đầu một workflow thật: nhận dữ liệu qua Webhook, lưu vào Google Sheets và nhắn tin báo về Telegram.",
        "content": """Đây là workflow mình hay dùng nhất để làm quen n8n, vì nó có đủ ba phần: **nhận dữ liệu – xử lý – gửi đi**.

## Sơ đồ

| Bước | Node | Việc làm |
| --- | --- | --- |
| 1 | Webhook | Nhận dữ liệu form (tên, SĐT, lời nhắn) |
| 2 | Edit Fields (Set) | Làm sạch, thêm thời gian |
| 3 | Google Sheets | Thêm một dòng mới |
| 4 | Telegram | Nhắn tin báo có người liên hệ |

## Bước 1: Webhook

1. Tạo workflow mới, thêm node **Webhook**.
2. HTTP Method: `POST`. Path: `lien-he`.
3. Bấm **Listen for test event**, rồi gửi thử dữ liệu:

```bash
curl -X POST https://n8n.tenmien.com/webhook-test/lien-he \\
  -H "Content-Type: application/json" \\
  -d '{"name":"An","phone":"0900000000","message":"Mình cần tư vấn"}'
```

> Link có chữ `webhook-test` chỉ chạy khi bạn đang bấm nghe thử. Sau khi **Activate** workflow, dùng link `webhook` (không có chữ test).

## Bước 2: Edit Fields

Thêm các trường:

- `name` = `{{ $json.body.name.trim() }}`
- `phone` = `{{ $json.body.phone }}`
- `message` = `{{ $json.body.message }}`
- `created_at` = `{{ $now.toFormat('dd/MM/yyyy HH:mm') }}`

## Bước 3: Google Sheets

1. Tạo bảng tính có hàng tiêu đề: `name | phone | message | created_at`.
2. Thêm node **Google Sheets** → thao tác **Append Row**.
3. Kết nối tài khoản Google (Credentials → OAuth2), chọn file và sheet.
4. Chọn **Map Automatically** để n8n tự khớp theo tên cột.

## Bước 4: Telegram

1. Nhắn `@BotFather` → `/newbot` để lấy **Bot Token**.
2. Nhắn một câu bất kỳ cho bot, rồi lấy `chat_id` của bạn (có thể dùng bot `@userinfobot`).
3. Node **Telegram** → **Send Message**, Text:

```text
📩 Liên hệ mới
Tên: {{ $json.name }}
SĐT: {{ $json.phone }}
Lời nhắn: {{ $json.message }}
Lúc: {{ $json.created_at }}
```

## Bước 5: Bật chạy thật

Bấm **Save** → bật **Active**. Trên website, form chỉ cần `POST` JSON tới link production là xong.

## Mẹo

- Thêm node **IF** kiểm tra số điện thoại hợp lệ trước khi lưu, tránh spam.
- Thêm node **Respond to Webhook** để trả về `{"ok": true}` cho website.
""",
    },
    {
        "category": "n8n",
        "level": "intermediate",
        "title": "Dùng AI Agent trong n8n: chatbot biết tra Google Sheets",
        "slug": "ai-agent-trong-n8n-chatbot-tra-google-sheets",
        "summary": "Ghép node AI Agent với Chat Model, Memory và Tool để tạo chatbot trả lời dựa trên dữ liệu thật của bạn.",
        "content": """Node **AI Agent** trong n8n cho phép mô hình AI tự quyết định khi nào cần gọi công cụ (tool), ví dụ tra bảng giá trong Google Sheets rồi mới trả lời.

## Các mảnh ghép

- **Chat Trigger**: khung chat để thử, hoặc thay bằng Telegram Trigger.
- **AI Agent**: bộ não điều phối.
- **Chat Model**: Anthropic (Claude), OpenAI, Gemini… tuỳ bạn có key nào.
- **Memory**: *Simple Memory* để nhớ vài lượt hội thoại gần nhất.
- **Tool**: *Google Sheets Tool* để đọc dữ liệu.

## Các bước

1. Thêm **When chat message received** (Chat Trigger).
2. Thêm **AI Agent**, nối vào trigger.
3. Ở cổng *Chat Model*, chọn model và tạo Credential bằng API key.
4. Ở cổng *Memory*, chọn **Simple Memory**, Context Window Length: `10`.
5. Ở cổng *Tool*, thêm **Google Sheets Tool**, thao tác *Get Row(s)*, trỏ tới sheet dữ liệu.
6. Đặt tên và mô tả tool rõ ràng, ví dụ: `tra_bang_gia` – "Tra bảng giá sản phẩm theo tên".

## System prompt gợi ý

```text
Bạn là trợ lý tư vấn của cửa hàng.
- Luôn trả lời bằng tiếng Việt, ngắn gọn, thân thiện.
- Khi khách hỏi giá hoặc tình trạng hàng, BẮT BUỘC dùng tool tra_bang_gia.
- Nếu không tìm thấy dữ liệu, nói rõ là chưa có thông tin, không tự bịa.
- Không hứa hẹn giảm giá hay chính sách ngoài dữ liệu.
```

## Kiểm thử

Bấm **Chat** ở góc dưới, hỏi: *"Áo thun trắng size M còn không, giá bao nhiêu?"*. Mở tab **Logs** của node AI Agent để xem nó đã gọi tool hay chưa.

## Kinh nghiệm thực tế

- **Mô tả tool quan trọng như prompt.** Agent dựa vào mô tả để biết lúc nào nên gọi tool.
- **Giới hạn dữ liệu trả về** (lọc theo cột, giới hạn số dòng) để tiết kiệm token.
- **Đặt ngân sách**: theo dõi chi phí API hằng ngày, đặt hạn mức ở trang quản lý của nhà cung cấp.
- Khi chuyển sang Telegram, dùng `chat.id` làm *Session Key* của Memory để mỗi người có lịch sử riêng.
""",
    },
    # --------------------------------------------------------- Vibe coding
    {
        "category": "Vibe coding",
        "level": "beginner",
        "title": "Vibe coding là gì? Quy trình 5 bước để làm ra sản phẩm chạy được",
        "slug": "vibe-coding-la-gi-quy-trinh-5-buoc",
        "summary": "Vibe coding là để AI viết phần lớn code, còn bạn giữ vai trò định hướng và kiểm tra. Đây là quy trình mình dùng để không bị lạc.",
        "content": """**Vibe coding** là cách làm phần mềm mà bạn mô tả bằng lời, AI (Claude Code, Cursor, Codex…) viết phần lớn code, còn bạn tập trung vào *muốn gì* và *kiểm tra kết quả*.

Nghe thì dễ, nhưng nếu chỉ "chat cho vui" thì rất nhanh bạn sẽ có một đống code chạy lúc được lúc không. Đây là quy trình 5 bước mình dùng.

## Bước 1: Viết mục tiêu trong 5 dòng

- Ai dùng?
- Họ cần làm việc gì?
- Màn hình chính có gì?
- Dữ liệu lưu ở đâu?
- Thế nào là "xong"?

## Bước 2: Chọn công nghệ quen thuộc với AI

Chọn stack phổ biến để AI viết chuẩn hơn, ví dụ: **Next.js + Tailwind** cho web, **FastAPI + PostgreSQL** cho backend, **Supabase** nếu muốn nhanh.

## Bước 3: Chia nhỏ, mỗi lần một tính năng

Đừng bảo AI "làm cả ứng dụng". Hãy làm theo lát cắt:

1. Trang danh sách (dữ liệu giả).
2. Form thêm mới.
3. Lưu vào database thật.
4. Đăng nhập.

Mỗi lát cắt xong là **chạy thử ngay** và **commit git**.

## Bước 4: Luôn đọc diff trước khi chấp nhận

Bạn không cần hiểu từng dòng, nhưng phải trả lời được:

- File nào bị sửa? Có đụng vào thứ không liên quan không?
- Có xoá dữ liệu, đổi cấu hình, lộ khoá bí mật không?

## Bước 5: Có cách quay lại

```bash
git add -A
git commit -m "feat: form them khach hang"
# khi AI làm hỏng
git restore .
```

> Quy tắc vàng: **không bao giờ để AI làm việc trên code chưa commit.**

## Khi nào nên tự viết?

- Logic tiền bạc, phân quyền, bảo mật: đọc kỹ từng dòng.
- Thuật toán cốt lõi của sản phẩm: hiểu rõ trước khi đưa lên production.

Vibe coding giúp bạn đi nhanh gấp nhiều lần, nhưng người chịu trách nhiệm cuối cùng vẫn là bạn.
""",
    },
    {
        "category": "Vibe coding",
        "level": "beginner",
        "title": "Mẫu prompt mô tả tính năng để AI code đúng ngay lần đầu",
        "slug": "mau-prompt-mo-ta-tinh-nang-cho-ai-code",
        "summary": "Một khung prompt 6 phần giúp AI hiểu đúng yêu cầu, giảm hẳn số lần phải sửa đi sửa lại.",
        "content": """Phần lớn lỗi khi vibe coding không nằm ở AI mà ở **đề bài mơ hồ**. Đây là khung prompt mình dùng cho mọi tính năng.

## Khung 6 phần

```text
## Bối cảnh
Dự án: <tên>, stack: <Next.js/FastAPI/...>. Thư mục liên quan: <đường dẫn>.

## Mục tiêu
<Một câu: người dùng làm được gì sau khi xong>

## Yêu cầu chi tiết
- ...
- ...

## Không được làm
- Không đổi cấu trúc database đang có.
- Không cài thêm thư viện nếu chưa hỏi.

## Tiêu chí hoàn thành
- [ ] Chạy `npm run build` không lỗi.
- [ ] Trên điện thoại 375px không bị tràn ngang.

## Cách làm
Đọc code liên quan trước, đề xuất kế hoạch ngắn, chờ tôi đồng ý rồi mới sửa.
```

## Ví dụ thật

```text
## Bối cảnh
Website Next.js, trang /tin-tuc đang hiện danh sách bài viết.

## Mục tiêu
Người đọc lọc được bài theo chủ đề.

## Yêu cầu chi tiết
- Thêm hàng nút chủ đề phía trên danh sách, lấy từ trường category.
- Bấm nút thì lọc ngay, cập nhật URL ?chu-de=...
- Có nút "Tất cả".

## Không được làm
- Không sửa API backend.

## Tiêu chí hoàn thành
- [ ] Tải lại trang vẫn giữ bộ lọc theo URL.
- [ ] Build không lỗi.
```

## Vì sao hiệu quả?

- **Không được làm** chặn AI "tiện tay" sửa lung tung.
- **Tiêu chí hoàn thành** cho AI biết khi nào dừng và tự kiểm tra.
- **Cách làm** (lên kế hoạch trước) giúp bạn phát hiện hiểu sai trước khi tốn thời gian.

> Mẹo: lưu khung này thành file `prompt-tinh-nang.md` trong dự án để dùng lại.
""",
    },
    {
        "category": "Vibe coding",
        "level": "intermediate",
        "title": "Checklist an toàn trước khi đưa app vibe coding lên mạng",
        "slug": "checklist-an-toan-app-vibe-coding",
        "summary": "10 điểm cần kiểm tra để app do AI viết không lộ khoá API, không mất dữ liệu và không bị khai thác dễ dàng.",
        "content": """AI viết code rất nhanh, nhưng cũng rất hay để lại "cửa sau" do vô tình. Trước khi deploy, mình luôn đi qua checklist này.

## Bí mật và cấu hình

1. **Không có khoá API trong code.** Tìm nhanh:

```bash
git grep -nE "sk-|api_key|secret|password" -- ':!*.lock'
```

2. File `.env` nằm trong `.gitignore`. Nếu lỡ commit, **đổi khoá ngay**, xoá khỏi lịch sử là chưa đủ.
3. Khoá dùng ở trình duyệt (frontend) chỉ là khoá công khai. Mọi lệnh gọi AI có tính phí phải đi qua backend.

## Dữ liệu

4. Mọi API ghi/xoá dữ liệu đều **kiểm tra đăng nhập và quyền**.
5. Dùng truy vấn có tham số (ORM), không nối chuỗi SQL từ dữ liệu người dùng.
6. Có sao lưu database tự động, và đã **thử khôi phục** ít nhất một lần.

## Đầu vào

7. Upload file: giới hạn định dạng, dung lượng, đổi tên file ngẫu nhiên.
8. Form công khai có giới hạn tần suất (rate limit) hoặc captcha để chống spam.

## Vận hành

9. Bật HTTPS. Tắt chế độ debug, ẩn trang tài liệu API nếu không cần.
10. Đặt hạn mức chi tiêu ở nhà cung cấp AI để tránh hoá đơn bất ngờ.

## Nhờ AI tự kiểm tra

Sau khi xong, mình hay nhờ chính AI rà lại với prompt:

```text
Hãy đóng vai người kiểm thử bảo mật. Rà toàn bộ thay đổi trong nhánh này,
liệt kê các rủi ro: lộ bí mật, thiếu kiểm tra quyền, SQL injection, XSS,
upload không an toàn. Với mỗi rủi ro, chỉ rõ file:dòng và cách sửa.
Chưa sửa gì cả, chỉ báo cáo.
```

> Checklist không thay được kiến thức bảo mật, nhưng chặn được phần lớn lỗi ngớ ngẩn.
""",
    },
    # ------------------------------------------------------------- Claude
    {
        "category": "Claude",
        "level": "beginner",
        "title": "Dùng Claude hiệu quả: Projects, file đính kèm và cách viết prompt",
        "slug": "dung-claude-hieu-qua-projects-va-prompt",
        "summary": "Những thói quen giúp câu trả lời của Claude sát nhu cầu hơn: cho đủ bối cảnh, dùng Projects và yêu cầu định dạng rõ ràng.",
        "content": """Claude (claude.ai) mạnh nhất khi bạn cho nó **đủ bối cảnh**. Dưới đây là cách mình dùng hằng ngày.

## 1. Cho bối cảnh như giao việc cho đồng nghiệp mới

Thay vì *"Viết bài về n8n"*, hãy viết:

```text
Tôi là developer, viết blog cho người mới học automation.
Hãy viết bài 800 từ giới thiệu n8n:
- Giọng văn gần gũi, xưng "mình".
- Có 1 ví dụ thực tế cho cửa hàng online.
- Kết bài gợi ý bước tiếp theo.
Trả về Markdown, có tiêu đề H2.
```

## 2. Dùng thẻ để tách dữ liệu và yêu cầu

Khi dán tài liệu dài, bọc nó trong thẻ để Claude không nhầm:

```text
<tai_lieu>
...dán nội dung...
</tai_lieu>

Tóm tắt tài liệu trên thành 5 ý, mỗi ý 1 câu.
```

## 3. Projects: không phải lặp lại bối cảnh

Tạo một **Project** cho từng việc lớn (ví dụ "Blog cá nhân"):

- **Instructions**: giọng văn, đối tượng đọc, quy tắc trình bày.
- **Files**: tài liệu tham khảo, bài mẫu bạn thích.

Mọi cuộc trò chuyện trong Project đều dùng chung các thứ này.

## 4. Đính kèm file và ảnh

Claude đọc được PDF, ảnh chụp màn hình, bảng tính. Mẹo hay: chụp màn hình lỗi rồi hỏi *"Lỗi này là gì, sửa thế nào?"*.

## 5. Yêu cầu Claude hỏi lại

Thêm câu cuối: *"Nếu thiếu thông tin, hãy hỏi tôi trước khi làm."* Bạn sẽ bất ngờ vì chất lượng tăng rõ.

## 6. Lặp lại thay vì làm lại

Không ưng? Đừng mở chat mới. Hãy nói cụ thể: *"Đoạn 2 dài quá, rút còn 3 câu, giữ nguyên phần còn lại."*
""",
    },
    {
        "category": "Claude",
        "level": "beginner",
        "title": "Cài và dùng Claude Code: trợ lý lập trình ngay trong terminal",
        "slug": "cai-va-dung-claude-code",
        "summary": "Hướng dẫn cài Claude Code trên Windows/macOS/Linux, các lệnh cơ bản và cách làm việc an toàn với dự án thật.",
        "content": """**Claude Code** là trợ lý lập trình chạy trong terminal (và có cả bản trong VS Code, JetBrains, ứng dụng desktop). Nó đọc được dự án, sửa file, chạy lệnh và commit giúp bạn.

## Cài đặt

macOS / Linux / WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Hoặc qua npm (cần Node.js):

```bash
npm install -g @anthropic-ai/claude-code
```

Lần đầu chạy, đăng nhập bằng tài khoản Claude (gói Pro/Max) hoặc tài khoản Console.

## Bắt đầu với một dự án

```bash
cd duong-dan/du-an
claude
```

Gõ `/init` để Claude đọc dự án và tạo file **CLAUDE.md**, nơi ghi cách chạy, quy ước code. Bạn nên tự bổ sung thêm vào file này, ví dụ: *"Luôn trả lời bằng tiếng Việt"*, *"Chạy npm run build trước khi báo xong"*.

## Lệnh hay dùng

| Lệnh | Tác dụng |
| --- | --- |
| `/init` | Tạo CLAUDE.md cho dự án |
| `/clear` | Xoá ngữ cảnh, bắt đầu việc mới |
| `/compact` | Tóm gọn hội thoại dài |
| `Shift + Tab` | Chuyển chế độ (ví dụ Plan mode – lên kế hoạch trước khi sửa) |
| `Esc` | Dừng Claude giữa chừng |

## Quy trình mình dùng

1. Commit sạch trước khi bắt đầu.
2. Bật **Plan mode**, mô tả việc cần làm, đọc kế hoạch.
3. Đồng ý thì cho Claude sửa, xem diff từng bước.
4. Yêu cầu chạy build/test.
5. Commit với thông điệp rõ ràng.

## Lưu ý quyền hạn

Claude Code sẽ hỏi trước khi chạy lệnh hoặc sửa file. Đừng bấm cho phép tất cả khi chưa hiểu lệnh đó làm gì, nhất là lệnh xoá, `git push` hay lệnh động tới server.
""",
    },
    {
        "category": "Claude",
        "level": "intermediate",
        "title": "Gọi Claude API bằng Python trong 10 dòng code",
        "slug": "goi-claude-api-bang-python",
        "summary": "Cài thư viện anthropic, xác thực, gửi tin nhắn đầu tiên và xử lý lỗi cơ bản để đưa Claude vào ứng dụng của bạn.",
        "content": """Khi muốn đưa Claude vào website, bot hay tool nội bộ, bạn dùng **Claude API**. Bài này dùng Python và thư viện chính thức `anthropic`.

## 1. Cài thư viện

```bash
pip install anthropic
```

## 2. Xác thực

Trên máy cá nhân, cách gọn nhất là đăng nhập bằng trình duyệt qua CLI `ant`:

```bash
ant auth login
```

Trên server (VPS, n8n, backend), tạo **API key** trong Claude Console rồi đặt biến môi trường:

```bash
export ANTHROPIC_API_KEY="khoa-cua-ban"
```

> Không bao giờ dán API key trực tiếp vào code hay đẩy lên GitHub.

## 3. Gửi tin nhắn đầu tiên

```python
import anthropic

client = anthropic.Anthropic()  # tự đọc thông tin xác thực từ môi trường

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=16000,
    system="Bạn là trợ lý trả lời bằng tiếng Việt, ngắn gọn.",
    messages=[{"role": "user", "content": "Giải thích webhook trong 3 câu."}],
)

for block in response.content:
    if block.type == "text":
        print(block.text)
```

## 4. Chọn model

- `claude-opus-5-5`: mặc định, thông minh, hợp hầu hết việc.
- `claude-sonnet-5-5`: nhanh, rẻ hơn, hợp việc hằng ngày số lượng lớn.
- `claude-haiku-5-5`: rẻ nhất, hợp phân loại, trích xuất đơn giản.

## 5. Hội thoại nhiều lượt

API không tự nhớ, bạn gửi lại lịch sử mỗi lần:

```python
messages = [
    {"role": "user", "content": "Tên tôi là Thắng."},
    {"role": "assistant", "content": "Chào Thắng!"},
    {"role": "user", "content": "Tôi tên gì?"},
]
```

## 6. Xử lý lỗi

```python
try:
    response = client.messages.create(...)
except anthropic.RateLimitError:
    print("Gọi quá nhanh, thử lại sau.")
except anthropic.APIStatusError as e:
    print("Lỗi API:", e.status_code)
except anthropic.APIConnectionError:
    print("Không kết nối được tới API.")
```

## Mẹo tiết kiệm

- Đặt `max_tokens` vừa đủ cho từng việc.
- Theo dõi `response.usage` để biết mỗi lần gọi tốn bao nhiêu token.
- Đặt hạn mức chi tiêu trong Console.
""",
    },
]
