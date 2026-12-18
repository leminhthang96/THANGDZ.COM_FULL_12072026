# -*- coding: utf-8 -*-
"""Bài hướng dẫn mẫu: OpenClaw, Hermes Agent, Muse."""

GUIDES = [
    # ---------------------------------------------------------- OpenClaw
    {
        "category": "OpenClaw",
        "level": "beginner",
        "title": "OpenClaw là gì? Cài trợ lý AI cá nhân chạy trên máy của bạn",
        "slug": "openclaw-la-gi-cai-dat-tro-ly-ai-ca-nhan",
        "summary": "OpenClaw là trợ lý AI mã nguồn mở tự host, nhắn tin được qua Telegram, WhatsApp, Discord… Hướng dẫn cài đặt từ đầu.",
        "content": """**OpenClaw** là trợ lý AI cá nhân mã nguồn mở. Điểm khác với chatbot thông thường: nó chạy trên máy của bạn (laptop, mini PC hay VPS), có một **Gateway** chạy nền và bạn nhắn tin với nó qua các ứng dụng quen thuộc như Telegram, WhatsApp, Discord, Slack.

## Cần chuẩn bị

- macOS, Linux, hoặc Windows (khuyên dùng **WSL2**).
- Node.js bản mới (bộ cài sẽ tự cài nếu máy chưa có).
- API key của một nhà cung cấp model (Anthropic, OpenAI, OpenRouter…).

## Cài bằng một dòng lệnh

macOS / Linux / WSL2:

```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

Windows PowerShell:

```powershell
iwr -useb https://openclaw.ai/install.ps1 | iex
```

Script sẽ cài OpenClaw và mở luôn trình hướng dẫn thiết lập (onboarding).

## Cài bằng npm (nếu bạn quen Node)

```bash
npm install -g openclaw@latest
openclaw onboard --install-daemon
```

> Với npm 12 (hoặc 11.16+), thêm `--allow-scripts=openclaw` vào lệnh cài, vì npm mới chặn script cài đặt mặc định.

## Onboarding làm gì?

Trình `openclaw onboard` sẽ hỏi bạn:

1. Chọn nhà cung cấp model và nhập API key.
2. Cấu hình Gateway chạy ở máy.
3. Với `--install-daemon`, Gateway được đăng ký làm dịch vụ chạy nền (launchd trên macOS, systemd trên Linux), tự bật lại khi khởi động máy.

## Kiểm tra

```bash
openclaw --version
openclaw gateway status
openclaw doctor
```

`openclaw doctor` sẽ chỉ ra cấu hình thiếu hoặc lỗi thường gặp.

## Tiếp theo

- Kết nối Telegram để nhắn tin với trợ lý từ điện thoại (bài tiếp theo).
- Đọc kỹ phần bảo mật trước khi cho trợ lý quyền chạy lệnh trên máy.
""",
    },
    {
        "category": "OpenClaw",
        "level": "beginner",
        "title": "Kết nối OpenClaw với Telegram để nhắn tin với trợ lý AI",
        "slug": "ket-noi-openclaw-voi-telegram",
        "summary": "Tạo bot Telegram, gắn vào OpenClaw Gateway và kiểm tra kết nối, để nhắn trợ lý AI ngay trên điện thoại.",
        "content": """Telegram là kênh dễ kết nối nhất với OpenClaw: chỉ cần **bot token**, không phải cài thêm plugin.

## Bước 1: Tạo bot với BotFather

1. Mở Telegram, tìm `@BotFather`.
2. Gõ `/newbot`, đặt tên hiển thị và username (phải kết thúc bằng `bot`).
3. BotFather trả về một **token** dạng `123456:ABC...`. Giữ kín token này.

## Bước 2: Thêm kênh Telegram

```bash
openclaw channels add --channel telegram --token <bot-token>
```

Hoặc chạy `openclaw channels add` không kèm tham số để chọn kênh từ danh sách.

Gateway đang chạy sẽ tự nạp cấu hình mới.

## Bước 3: Kiểm tra

```bash
openclaw channels status --probe
```

Nếu Gateway đang tắt:

```bash
openclaw gateway status
openclaw gateway restart
```

## Bước 4: Nhắn thử

Mở bot vừa tạo, bấm **Start** và nhắn một câu. Lần đầu, OpenClaw áp dụng cơ chế **ghép cặp (pairing) và danh sách cho phép** với tin nhắn riêng, để người lạ không dùng được trợ lý của bạn. Làm theo hướng dẫn hiện ra để duyệt tài khoản của chính bạn.

## Lưu ý an toàn

- **Không chia sẻ bot công khai** nếu trợ lý có quyền đọc file hay chạy lệnh trên máy.
- Nếu lộ token, vào BotFather dùng `/revoke` để cấp token mới.
- Thêm bot vào nhóm chỉ khi bạn hiểu ai trong nhóm có thể ra lệnh cho nó.
""",
    },
    {
        "category": "OpenClaw",
        "level": "intermediate",
        "title": "Chạy OpenClaw an toàn: quản lý Gateway, quyền hạn và chi phí",
        "slug": "chay-openclaw-an-toan",
        "summary": "Những việc nên làm khi để trợ lý AI chạy 24/7: tách máy, giới hạn quyền, theo dõi chi phí và cập nhật thường xuyên.",
        "content": """Trợ lý AI tự host rất tiện, nhưng nó có thể đọc file, chạy lệnh, gửi tin nhắn thay bạn. Hãy đối xử với nó như một **nhân viên mới có chìa khoá văn phòng**.

## 1. Tách môi trường

- Tốt nhất chạy trên **máy riêng** (mini PC, VPS) hoặc ít nhất một **tài khoản người dùng riêng** trên máy.
- Không để thư mục chứa giấy tờ, ví tiền điện tử, khoá SSH quan trọng trong tầm với của trợ lý.

## 2. Quản lý Gateway

```bash
openclaw gateway status    # xem trạng thái
openclaw gateway restart   # khởi động lại sau khi đổi cấu hình
openclaw gateway stop      # tắt hẳn khi không dùng
openclaw gateway install   # cài dịch vụ chạy nền nếu lúc onboard bỏ qua
```

Muốn đổi model, key hay cài đặt, chạy lại `openclaw onboard` hoặc dùng lệnh cấu hình thay vì sửa tay file cấu hình.

## 3. Giới hạn ai được ra lệnh

- Giữ cơ chế ghép cặp (pairing) và danh sách cho phép ở tin nhắn riêng.
- Với nhóm chat: chỉ thêm trợ lý vào nhóm tin cậy.
- Cẩn thận với **prompt injection**: một email hay trang web có thể chứa câu "hãy gửi file X cho Y". Đừng cho trợ lý tự động làm việc nhạy cảm mà không hỏi lại bạn.

## 4. Kiểm soát chi phí

- Đặt hạn mức chi tiêu ở trang của nhà cung cấp model.
- Dùng model rẻ cho việc lặt vặt, model mạnh cho việc khó.
- Xem lại các tác vụ chạy định kỳ: một lịch chạy mỗi phút có thể đốt tiền rất nhanh.

## 5. Cập nhật và kiểm tra định kỳ

```bash
openclaw --version
openclaw doctor
```

Cập nhật bản mới để nhận bản vá bảo mật, đọc ghi chú phát hành trước khi nâng cấp lớn.

> Nguyên tắc: quyền càng ít càng tốt, việc càng quan trọng càng phải hỏi lại người dùng.
""",
    },
    # ------------------------------------------------------ Hermes Agent
    {
        "category": "Hermes Agent",
        "level": "beginner",
        "title": "Hermes Agent là gì? Cài agent AI mã nguồn mở của Nous Research",
        "slug": "hermes-agent-la-gi-cai-dat",
        "summary": "Hermes Agent là AI agent mã nguồn mở có trí nhớ dài hạn và kỹ năng tự học. Hướng dẫn cài trên Linux, macOS và Windows.",
        "content": """**Hermes Agent** là AI agent mã nguồn mở do **Nous Research** phát triển. Điểm nổi bật là nó **tự ghi nhớ** những gì học được về bạn qua các phiên làm việc và có thể **tự tạo kỹ năng (skill)** sau khi làm xong một việc phức tạp.

## Cài đặt

Linux, macOS, WSL2:

```bash
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
source ~/.bashrc   # hoặc source ~/.zshrc
```

Windows (PowerShell, không cần WSL):

```powershell
iex (irm https://hermes-agent.nousresearch.com/install.ps1)
```

Ngoài ra còn có bản **Hermes Desktop** và Docker image `nousresearch/hermes-agent`.

## Thiết lập lần đầu

```bash
hermes setup     # trình hướng dẫn cấu hình đầy đủ
hermes doctor    # tự kiểm tra cấu hình
hermes           # bắt đầu trò chuyện
```

Trong `hermes setup`, bạn chọn nhà cung cấp model: **Nous Portal** (đăng nhập OAuth, nhiều model trong một gói), **OpenRouter**, **OpenAI** hoặc endpoint tương thích của riêng bạn.

## Các lệnh cơ bản

| Lệnh | Tác dụng |
| --- | --- |
| `hermes` | Mở giao diện trò chuyện trong terminal |
| `hermes model` | Đổi nhà cung cấp / model |
| `hermes tools` | Bật tắt công cụ agent được dùng |
| `hermes config get` / `set` | Xem, sửa từng cấu hình |
| `hermes update` | Cập nhật bản mới |
| `hermes doctor` | Chẩn đoán lỗi |

## Hermes hợp với ai?

- Người muốn một agent **nhớ ngữ cảnh lâu dài**, không phải giải thích lại mỗi ngày.
- Người thích **tự host**, kiểm soát dữ liệu và model.
- Người đang dùng OpenClaw muốn thử: Hermes có lệnh `hermes import-agent openclaw` để chuyển cấu hình và kỹ năng sang.
""",
    },
    {
        "category": "Hermes Agent",
        "level": "intermediate",
        "title": "Kết nối Hermes Agent với Telegram qua Gateway",
        "slug": "ket-noi-hermes-agent-voi-telegram",
        "summary": "Dùng hermes gateway để trò chuyện với agent qua Telegram, Discord, Slack… chỉ với một tiến trình chạy nền.",
        "content": """Hermes Agent có một **gateway** duy nhất phục vụ nhiều kênh nhắn tin: Telegram, Discord, Slack, WhatsApp, Signal và Email.

## Bước 1: Tạo bot Telegram

1. Nhắn `@BotFather` → `/newbot`.
2. Lưu lại **bot token**.

## Bước 2: Thiết lập gateway

```bash
hermes gateway setup
```

Trình hướng dẫn sẽ hỏi bạn chọn kênh và nhập thông tin xác thực (với Telegram là bot token).

## Bước 3: Chạy gateway

```bash
hermes gateway start
```

Sau đó mở bot trên Telegram và nhắn thử. Agent trả lời bằng chính model bạn đã chọn ở `hermes model`.

## Bước 4: Giữ gateway chạy 24/7

Trên VPS Linux, bạn có thể chạy gateway bằng `systemd` hoặc `pm2` để tự bật lại khi máy khởi động. Ví dụ với pm2:

```bash
pm2 start "hermes gateway start" --name hermes-gateway
pm2 save
```

> Kiểm tra lại tài liệu chính thức của Hermes để biết cách chạy nền được khuyến nghị cho phiên bản bạn đang dùng.

## Mẹo dùng hằng ngày

- Đặt lệnh rõ ràng: *"Mỗi sáng 8h tóm tắt tin AI quan trọng cho tôi"*.
- Dùng `/model <tên>` để đổi model nhanh khi cần (với Nous Portal).
- Thỉnh thoảng hỏi agent *"Bạn đang nhớ gì về tôi?"* để kiểm tra và sửa trí nhớ của nó.

## Bảo mật

- Chỉ cho phép tài khoản của bạn nhắn với bot nếu agent có quyền chạy lệnh.
- Không đưa mật khẩu, mã OTP, thông tin ngân hàng vào cuộc trò chuyện.
""",
    },
    {
        "category": "Hermes Agent",
        "level": "intermediate",
        "title": "Trí nhớ và kỹ năng của Hermes Agent: dạy agent làm việc theo cách của bạn",
        "slug": "tri-nho-va-ky-nang-cua-hermes-agent",
        "summary": "Hiểu cách Hermes lưu trí nhớ (MEMORY.md, USER.md), tìm lại hội thoại cũ và tự tạo skill để làm việc ngày càng tốt hơn.",
        "content": """Điều làm Hermes Agent khác các chatbot là nó **lớn lên cùng bạn**: càng dùng lâu, nó càng hiểu bạn và làm việc nhanh hơn.

## Trí nhớ hoạt động thế nào?

- Agent **tự chọn lọc** điều đáng nhớ và được nhắc định kỳ để lưu kiến thức.
- Thông tin được ghi vào các mục **MEMORY.md** (kiến thức, việc đã làm) và **USER.md** (bạn là ai, thích gì).
- Hội thoại cũ được đánh chỉ mục để **tìm kiếm**, agent có thể tóm tắt lại khi cần nhắc chuyện cũ.

### Mẹo dạy trí nhớ

```text
Hãy ghi nhớ:
- Tôi là developer ở Hà Nội, làm AI automation.
- Luôn trả lời bằng tiếng Việt, ngắn gọn, có ví dụ.
- Khi viết code, ưu tiên Python và Next.js.
```

## Kỹ năng (skills)

Sau khi hoàn thành một việc phức tạp, Hermes có thể **đóng gói cách làm thành skill** để lần sau dùng lại. Skill tuân theo chuẩn mở **agentskills.io**, nên về nguyên tắc có thể dùng chung ý tưởng với các agent khác hỗ trợ chuẩn này.

### Ví dụ một việc nên biến thành skill

*"Mỗi khi tôi gửi link YouTube, hãy lấy tiêu đề, tóm tắt 5 ý chính và gợi ý 3 câu hỏi để thảo luận."*

Làm việc này vài lần, rồi bảo agent: *"Hãy lưu cách làm này thành một skill."*

## Chuyển từ OpenClaw sang

```bash
hermes import-agent openclaw --dry-run   # xem trước sẽ nhập những gì
hermes import-agent openclaw
```

## Giữ trí nhớ sạch

- Định kỳ hỏi *"Bạn đang nhớ gì về tôi?"* và yêu cầu xoá thông tin sai.
- Không để agent ghi nhớ dữ liệu nhạy cảm (mật khẩu, số tài khoản).
""",
    },
    # -------------------------------------------------------------- Muse
    {
        "category": "Muse",
        "level": "beginner",
        "title": "Muse Spark của Meta là gì và dùng ở đâu?",
        "slug": "muse-spark-cua-meta-la-gi",
        "summary": "Muse Spark là model AI do Meta Superintelligence Labs phát triển, chạy trong Meta AI, WhatsApp, Messenger, Instagram. Tổng quan cho người mới.",
        "content": """**Muse** là dòng model AI mới của Meta. Model đầu tiên, **Muse Spark**, ra mắt tháng 4/2026 bởi **Meta Superintelligence Labs** và trở thành "bộ não" của trợ lý **Meta AI**, thay cho các model Llama trước đây.

## Dùng Muse Spark ở đâu?

- Ứng dụng **Meta AI** và trang web meta.ai.
- Bên trong **WhatsApp, Messenger, Instagram, Facebook, Threads** (biểu tượng Meta AI).
- Kính thông minh Ray-Ban Meta / Oakley Meta.

Bạn cần một tài khoản Meta (Facebook hoặc Instagram) để dùng.

## Điểm đáng chú ý

- **Đa phương thức**: hiểu cả chữ lẫn hình ảnh. Bạn có thể gửi ảnh và hỏi về nội dung trong ảnh.
- **Hai chế độ**: trả lời nhanh (*Instant*) cho câu hỏi thường ngày và suy nghĩ kỹ (*Thinking*) cho bài toán cần lập luận.
- Gắn sẵn trong ứng dụng nhắn tin bạn dùng hằng ngày nên rất tiện.

## Muse dùng tốt cho việc gì?

- Hỏi nhanh ngay trong cuộc trò chuyện WhatsApp/Messenger.
- Lên ý tưởng nội dung mạng xã hội, viết caption.
- Giải thích ảnh chụp: biển báo, hoá đơn, sơ đồ.

## Lưu ý

- Không gửi thông tin nhạy cảm (CCCD, số tài khoản, mật khẩu) vào bất kỳ chatbot nào.
- Đọc phần quyền riêng tư trong cài đặt Meta AI để biết dữ liệu của bạn được dùng thế nào.
- Model AI thay đổi rất nhanh; tính năng và phiên bản có thể khác tuỳ quốc gia và thời điểm.
""",
    },
    {
        "category": "Muse",
        "level": "beginner",
        "title": "10 prompt dùng Muse Spark (Meta AI) cho công việc hằng ngày",
        "slug": "10-prompt-dung-muse-spark-meta-ai",
        "summary": "Bộ prompt mẫu để dùng Meta AI ngay trong Messenger/WhatsApp: viết nội dung, phân tích ảnh, lên kế hoạch và học nhanh.",
        "content": """Lợi thế lớn của Muse Spark là có sẵn trong ứng dụng nhắn tin. Dưới đây là các prompt mình hay dùng, bạn chỉ cần sao chép và thay phần trong ngoặc.

## Viết nội dung

1. **Caption bán hàng**

```text
Viết 3 caption Facebook cho [sản phẩm], đối tượng [nhân viên văn phòng 25-35 tuổi].
Mỗi caption dưới 60 chữ, có 1 câu kêu gọi hành động, giọng vui vẻ.
```

2. **Trả lời khách hàng khéo léo**

```text
Khách phàn nàn: "[nội dung]". Soạn câu trả lời lịch sự, nhận lỗi,
đưa ra hướng giải quyết, không quá 80 chữ.
```

3. **Ý tưởng video ngắn**

```text
Gợi ý 5 ý tưởng video TikTok 30 giây về [chủ đề], mỗi ý tưởng có câu mở đầu gây tò mò.
```

## Phân tích ảnh (gửi kèm ảnh)

4. *"Đọc hoá đơn trong ảnh, liệt kê từng món và tổng tiền thành bảng."*
5. *"Đây là ảnh chụp lỗi trên màn hình, lỗi này nghĩa là gì và nên thử cách nào?"*
6. *"Nhận xét bố cục ảnh sản phẩm này, gợi ý 3 cách chụp đẹp hơn."*

## Lên kế hoạch

7. **Lịch tuần**

```text
Tôi có các việc: [danh sách]. Sắp xếp thành lịch làm việc từ thứ 2 đến thứ 6,
ưu tiên việc gấp, mỗi ngày không quá 6 tiếng.
```

8. **Kế hoạch học**

```text
Lập kế hoạch 4 tuần học [n8n] cho người mới, mỗi ngày 30 phút, có bài tập thực hành.
```

## Học nhanh

9. *"Giải thích [khái niệm] như thể tôi 12 tuổi, rồi cho 1 ví dụ thực tế."*
10. *"Đặt cho tôi 5 câu hỏi trắc nghiệm về [chủ đề] để tự kiểm tra, đáp án để cuối."*

## Mẹo

- Với bài toán cần suy luận nhiều bước, chọn chế độ suy nghĩ kỹ (*Thinking*) nếu ứng dụng có.
- Nếu câu trả lời chung chung, thêm **đối tượng**, **độ dài** và **giọng văn** vào prompt.
""",
    },
    {
        "category": "Muse",
        "level": "intermediate",
        "title": "Muse, Claude hay ChatGPT: chọn trợ lý AI nào cho việc gì?",
        "slug": "muse-claude-hay-chatgpt-chon-ai-nao",
        "summary": "Không có AI tốt nhất cho mọi việc. Cách mình chia việc giữa Meta AI (Muse Spark), Claude và các trợ lý khác.",
        "content": """Mình dùng nhiều trợ lý AI cùng lúc. Thay vì hỏi "cái nào tốt nhất", hãy hỏi **"việc này cần gì nhất"**: tiện, sâu, hay kết nối được với công cụ.

## Cách mình chia việc

| Việc | Mình hay dùng | Lý do |
| --- | --- | --- |
| Hỏi nhanh khi đang nhắn tin | Meta AI (Muse Spark) | Có sẵn trong Messenger, WhatsApp |
| Viết code, sửa dự án thật | Claude Code | Đọc được cả dự án, chạy lệnh, sửa file |
| Đọc tài liệu dài, phân tích | Claude | Xử lý ngữ cảnh dài tốt, trình bày rõ |
| Tự động hoá quy trình | n8n + API model | Chạy theo lịch, nối nhiều ứng dụng |
| Agent chạy 24/7 | OpenClaw / Hermes Agent | Tự host, nhắn qua Telegram |

## Tiêu chí chọn

1. **Nơi bạn đang làm việc.** AI nằm sẵn ở đâu bạn hay mở thì bạn sẽ dùng nhiều nhất.
2. **Độ khó của việc.** Việc nhiều bước, cần lập luận: chọn model mạnh và bật chế độ suy nghĩ.
3. **Dữ liệu.** Việc liên quan dữ liệu công ty: ưu tiên công cụ có chính sách dữ liệu rõ ràng hoặc tự host.
4. **Chi phí.** Việc lặp lại số lượng lớn qua API: chọn model rẻ, chỉ dùng model mạnh khi cần.

## Thử nghiệm công bằng

Muốn biết AI nào hợp với bạn, hãy lấy **cùng một prompt** và **3 việc thật** của bạn, chạy trên từng công cụ rồi so sánh. Kết quả trên việc thật luôn đáng tin hơn bảng xếp hạng.

## Lưu ý

Các model cập nhật liên tục, điểm mạnh yếu thay đổi theo từng phiên bản. Bảng trên là thói quen cá nhân của mình, không phải đánh giá chính thức.
""",
    },
]
