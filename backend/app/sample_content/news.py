# -*- coding: utf-8 -*-
"""Bài Tin tức mẫu."""

POSTS = [
    {
        "category": "Tin AI",
        "title": "Meta ra mắt Muse Spark: model AI mới thay thế Llama trong Meta AI",
        "slug": "meta-ra-mat-muse-spark",
        "summary": "Muse Spark là model đầu tiên của Meta Superintelligence Labs, chạy trong Meta AI trên WhatsApp, Messenger, Instagram. Điều gì đáng chú ý?",
        "content": """Tháng 4/2026, Meta giới thiệu **Muse Spark**, model đầu tiên của **Meta Superintelligence Labs**, phòng thí nghiệm AI mới mà Meta lập ra để bắt kịp các đối thủ như OpenAI và Anthropic.

## Những điểm chính

- Muse Spark trở thành model đứng sau trợ lý **Meta AI**, thay cho dòng **Llama** trước đây.
- Đây là model **đa phương thức** (hiểu cả chữ và hình ảnh), có chế độ trả lời nhanh và chế độ suy nghĩ kỹ.
- Có mặt trong **WhatsApp, Messenger, Instagram, Facebook, Threads** và kính thông minh của Meta.
- Người dùng cần tài khoản Meta để sử dụng.

## Sau đó thì sao?

Trong năm 2026, Meta tiếp tục ra các bản cập nhật cho Muse Spark, mở **API trả phí** cho nhà phát triển và giới thiệu thêm các model khác trong họ Muse (cho hình ảnh, video, lập trình).

## Mình nghĩ gì?

Với người dùng Việt Nam, điểm mạnh lớn nhất của Muse là **có sẵn trong Messenger và WhatsApp**, nơi mọi người nhắn tin mỗi ngày. Không cần cài thêm ứng dụng, không cần học cách dùng.

Với dân làm automation, việc Meta mở API nghĩa là có thêm một lựa chọn model để so sánh chi phí và chất lượng trong n8n hay các agent tự host.

👉 Xem thêm các bài hướng dẫn trong mục **Hướng dẫn miễn phí → Muse**.
""",
    },
    {
        "category": "Tin AI",
        "title": "Làn sóng trợ lý AI tự host: OpenClaw và Hermes Agent",
        "slug": "lan-song-tro-ly-ai-tu-host-openclaw-hermes",
        "summary": "Ngày càng nhiều người tự chạy trợ lý AI trên máy riêng và nhắn tin qua Telegram. Vì sao xu hướng này bùng nổ và nên bắt đầu từ đâu?",
        "content": """Năm 2026 chứng kiến sự bùng nổ của các **trợ lý AI tự host**: phần mềm mã nguồn mở bạn cài trên laptop, mini PC hay VPS, rồi trò chuyện với nó qua Telegram, WhatsApp, Discord như nhắn tin với một người trợ lý thật.

## Hai cái tên nổi bật

- **OpenClaw**: trợ lý cá nhân với một Gateway chạy nền, kết nối nhiều kênh nhắn tin, cộng đồng rất đông.
- **Hermes Agent** của Nous Research: nhấn mạnh vào **trí nhớ dài hạn** và **tự tạo kỹ năng** sau mỗi việc phức tạp. Hermes còn có lệnh chuyển cấu hình từ OpenClaw sang.

## Vì sao mọi người thích?

1. **Dữ liệu nằm trên máy mình**, không phụ thuộc hoàn toàn vào một nền tảng.
2. **Tự chọn model**: dùng model mạnh cho việc khó, model rẻ cho việc vặt.
3. **Chạy 24/7**, nhắc việc, tóm tắt tin, xử lý file, ngay trong ứng dụng nhắn tin quen thuộc.

## Nhưng cũng cần tỉnh táo

- Agent có quyền đọc file, chạy lệnh thì **rủi ro bảo mật** cũng cao hơn.
- Chi phí API có thể tăng nhanh nếu để agent chạy tác vụ định kỳ dày đặc.
- Cần chút kiến thức terminal để cài đặt và bảo trì.

## Bắt đầu từ đâu?

Mình đã viết sẵn hướng dẫn cài đặt, kết nối Telegram và các lưu ý bảo mật trong mục **Hướng dẫn miễn phí → OpenClaw** và **Hermes Agent**. Nếu mới bắt đầu, hãy thử trên một máy hoặc VPS riêng trước.
""",
    },
    {
        "category": "Cập nhật",
        "title": "thangdz.com ra mắt mục Hướng dẫn miễn phí và Kho tài liệu",
        "slug": "thangdz-ra-mat-huong-dan-mien-phi-va-kho-tai-lieu",
        "summary": "Website có thêm hai mục mới: hướng dẫn miễn phí theo chủ đề (n8n, Claude, OpenClaw...) và kho prompt, workflow, skill dùng ngay.",
        "content": """Chào mọi người, mình là Thắng. Từ hôm nay, thangdz.com có thêm hai mục mới mà mình ấp ủ khá lâu.

## Hướng dẫn miễn phí

Các bài hướng dẫn từng bước, chia theo chủ đề:

- **n8n**: tự host, làm workflow, ghép AI Agent.
- **Vibe coding**: quy trình làm sản phẩm cùng AI, mẫu prompt, checklist an toàn.
- **Claude**: dùng Claude hiệu quả, Claude Code, gọi Claude API.
- **OpenClaw** và **Hermes Agent**: trợ lý AI tự host, kết nối Telegram.
- **Muse**: dùng Muse Spark của Meta cho công việc hằng ngày.

## Kho tài liệu

Những thứ mình dùng hằng ngày, chia sẻ lại để bạn lấy về dùng luôn:

- **Prompt**: viết nội dung, lập trình, system prompt chatbot.
- **Workflow**: các luồng n8n đang chạy thực tế.
- **Skill**: skill cho Claude để làm việc lặp lại theo đúng cách của bạn.

## Tại sao miễn phí?

Mình học được rất nhiều từ cộng đồng, nên muốn chia sẻ lại. Nếu bạn thấy bài nào hữu ích, hoặc muốn mình viết về chủ đề nào, hãy nhắn cho mình qua Zalo hoặc Facebook ở mục **Liên hệ**.

Mình sẽ cập nhật bài mới đều đặn. Hẹn gặp bạn ở các bài hướng dẫn!
""",
    },
]
