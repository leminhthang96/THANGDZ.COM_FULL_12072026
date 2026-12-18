// frontend/src/app/hoi-dap/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hỏi đáp | Lê Minh Thắng (ThangDz)',
  description: 'Những câu hỏi thường gặp về ThangDz.com: hướng dẫn và tài liệu miễn phí, cách học AI & automation, nhóm Zalo cộng đồng và chatbot AI.',
};

type Faq = { q: string; a: ReactNode; text: string };
type Group = { title: string; items: Faq[] };

const link = (href: string, label: string, external = false) =>
  external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline-offset-4 hover:underline">
      {label}
    </a>
  ) : (
    <Link href={href} className="font-semibold text-blue-700 underline-offset-4 hover:underline">
      {label}
    </Link>
  );

const groups: Group[] = [
  {
    title: 'Về trang web',
    items: [
      {
        q: 'ThangDz.com là trang gì?',
        text: 'Đây là trang thông tin cá nhân của Lê Minh Thắng (ThangDz): giới thiệu bản thân, dự án đã làm, và nơi chia sẻ hướng dẫn, tài liệu miễn phí về AI, automation và lập trình.',
        a: (
          <>
            Đây là trang thông tin cá nhân của tôi, Lê Minh Thắng (ThangDz). Ở đây có {link('/gioi-thieu', 'giới thiệu bản thân')},{' '}
            {link('/portfolio', 'portfolio')} với các dự án đã làm, và các bài chia sẻ miễn phí về AI, automation và lập trình.
          </>
        ),
      },
      {
        q: 'Hướng dẫn và tài liệu trên web có mất phí không?',
        text: 'Không. Toàn bộ hướng dẫn và tài liệu đều miễn phí. Website không bán hàng, không bán khóa học và không cung cấp dịch vụ.',
        a: (
          <>
            Không. Toàn bộ bài trong {link('/huong-dan', 'Hướng dẫn miễn phí')} và {link('/kho-tai-lieu', 'Kho tài liệu')} đều miễn phí. Website không bán
            hàng, không bán khóa học và không cung cấp dịch vụ.
          </>
        ),
      },
      {
        q: 'Tôi có cần tạo tài khoản để đọc bài không?',
        text: 'Không cần. Bạn có thể đọc mọi bài hướng dẫn và tài liệu mà không cần đăng nhập.',
        a: 'Không cần. Bạn có thể đọc mọi bài hướng dẫn và tài liệu mà không cần đăng nhập.',
      },
    ],
  },
  {
    title: 'Học AI & automation',
    items: [
      {
        q: 'Tôi mới bắt đầu, nên học gì trước?',
        text: 'Nên bắt đầu với n8n để hiểu cách tự động hóa một quy trình, sau đó thử vibe coding cùng Claude để tự làm tool nhỏ. Khi đã quen, chuyển sang AI agent như OpenClaw hoặc Hermes Agent.',
        a: (
          <>
            Tôi gợi ý bắt đầu với {link('/huong-dan?chu-de=n8n', 'n8n')} để hiểu cách tự động hóa một quy trình, sau đó thử{' '}
            {link('/huong-dan?chu-de=vibe-coding', 'vibe coding')} cùng {link('/huong-dan?chu-de=claude', 'Claude')} để tự làm tool nhỏ. Khi đã quen,
            chuyển sang AI agent như {link('/huong-dan?chu-de=openclaw', 'OpenClaw')} hoặc{' '}
            {link('/huong-dan?chu-de=hermes-agent', 'Hermes Agent')}.
          </>
        ),
      },
      {
        q: 'Không biết lập trình có học được không?',
        text: 'Được. Phần lớn hướng dẫn viết từng bước, dùng công cụ low-code như n8n và trợ lý AI như Claude, nên người chưa biết code vẫn làm theo được.',
        a: 'Được. Phần lớn hướng dẫn được viết từng bước, dùng công cụ low-code như n8n và trợ lý AI như Claude, nên người chưa biết code vẫn làm theo được. Biết thêm chút lập trình sẽ giúp bạn đi xa hơn.',
      },
      {
        q: 'Làm theo hướng dẫn mà bị lỗi thì hỏi ở đâu?',
        text: 'Bạn vào nhóm Zalo cộng đồng để hỏi, kèm ảnh chụp lỗi và bước đang làm. Mọi người trong nhóm và tôi sẽ cùng xem.',
        a: (
          <>
            Bạn vào {link('https://zalo.me/g/tqdteq297', 'nhóm Zalo cộng đồng', true)} để hỏi, kèm ảnh chụp lỗi và bước đang làm. Mọi người trong
            nhóm và tôi sẽ cùng xem.
          </>
        ),
      },
    ],
  },
  {
    title: 'Kho tài liệu',
    items: [
      {
        q: 'Tôi có được dùng lại prompt, workflow, skill không?',
        text: 'Có. Bạn cứ dùng và chỉnh sửa cho công việc của mình. Nếu chia sẻ lại cho người khác, ghi nguồn ThangDz.com là tôi rất cảm ơn.',
        a: 'Có. Bạn cứ dùng và chỉnh sửa cho công việc của mình. Nếu chia sẻ lại cho người khác, ghi nguồn ThangDz.com là tôi rất cảm ơn.',
      },
      {
        q: 'Workflow n8n trong kho dùng như thế nào?',
        text: 'Mỗi bài workflow có file hoặc đoạn JSON. Bạn mở n8n, chọn Import from File hoặc dán JSON vào, rồi điền lại thông tin đăng nhập (credential) của bạn trước khi chạy.',
        a: 'Mỗi bài workflow có file hoặc đoạn JSON. Bạn mở n8n, chọn Import from File hoặc dán JSON vào, rồi điền lại thông tin đăng nhập (credential) của bạn trước khi chạy.',
      },
    ],
  },
  {
    title: 'Kết nối',
    items: [
      {
        q: 'Chatbot AI trên web trả lời được gì?',
        text: 'Chatbot trả lời các câu hỏi về kinh nghiệm, dự án và kỹ năng của tôi. Đây là AI nên đôi khi có thể trả lời chưa chính xác; nếu cần chắc chắn, bạn nhắn trực tiếp cho tôi.',
        a: 'Chatbot ở góc phải màn hình trả lời các câu hỏi về kinh nghiệm, dự án và kỹ năng của tôi. Đây là AI nên đôi khi có thể trả lời chưa chính xác; nếu cần chắc chắn, bạn nhắn trực tiếp cho tôi.',
      },
      {
        q: 'Bao lâu thì có bài mới? Theo dõi ở đâu?',
        text: 'Không cố định, tôi viết khi có gì đáng chia sẻ. Bạn theo dõi kênh YouTube @minhthangAI hoặc nhóm Zalo cộng đồng để nhận tin sớm nhất.',
        a: (
          <>
            Không cố định, tôi viết khi có gì đáng chia sẻ. Bạn theo dõi kênh {link('https://www.youtube.com/@minhthangAI', 'YouTube @minhthangAI', true)}{' '}
            hoặc {link('https://zalo.me/g/tqdteq297', 'nhóm Zalo cộng đồng', true)} để nhận tin sớm nhất.
          </>
        ),
      },
      {
        q: 'Tôi muốn gợi ý chủ đề cho bài tiếp theo?',
        text: 'Rất hoan nghênh. Bạn nhắn cho tôi qua Facebook, Zalo hoặc gửi trong nhóm Zalo cộng đồng.',
        a: (
          <>
            Rất hoan nghênh. Bạn nhắn cho tôi qua {link('https://www.facebook.com/thang.leminh.77920/', 'Facebook', true)},{' '}
            {link('https://zalo.me/0389236260', 'Zalo', true)} hoặc gửi trong nhóm Zalo cộng đồng.
          </>
        ),
      },
    ],
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: groups.flatMap((g) =>
    g.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.text } })),
  ),
};

export default function FaqPage() {
  const offset = (gi: number) => groups.slice(0, gi).reduce((sum, g) => sum + g.items.length, 0);
  return (
    <div className="bg-[#F8FAFC]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-200 bg-white">
        <div className="container-x flex flex-col gap-5 py-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Hỏi đáp</p>
          <h1 className="max-w-3xl text-[2rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900 sm:text-5xl">
            Câu hỏi thường gặp
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Về trang web, cách học AI &amp; automation, kho tài liệu và cách kết nối với tôi. Không thấy câu bạn cần? Hỏi chatbot AI ở góc phải màn hình.
          </p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-10 sm:py-14 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <nav aria-label="Nhóm câu hỏi" className="hidden lg:block">
          <ul className="sticky top-28 flex flex-col gap-1 border-l border-slate-200">
            {groups.map((g, i) => (
              <li key={g.title}>
                <a href={`#nhom-${i + 1}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm font-semibold text-slate-500 hover:border-blue-600 hover:text-blue-700">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-12">
          {groups.map((g, gi) => (
            <section key={g.title} id={`nhom-${gi + 1}`} className="scroll-mt-28">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-slate-500">{g.title}</h2>
              <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {g.items.map((f, fi) => {
                  const n = offset(gi) + fi + 1;
                  return (
                    <details key={f.q} className="group" open={n === 1}>
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 sm:px-7 [&::-webkit-details-marker]:hidden">
                        <span className="flex gap-4">
                          <span className="mt-0.5 text-xs font-bold tabular-nums text-slate-400">{String(n).padStart(2, '0')}</span>
                          <span className="font-bold leading-snug text-slate-900 group-open:text-blue-700">{f.q}</span>
                        </span>
                        <Plus className="mt-0.5 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-45" />
                      </summary>
                      <div className="px-5 pb-6 pl-[3.25rem] text-[0.95rem] leading-relaxed text-slate-600 sm:px-7 sm:pl-[3.75rem]">{f.a}</div>
                    </details>
                  );
                })}
              </div>
            </section>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-500 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-lg font-bold">Vẫn còn thắc mắc?</p>
              <p className="mt-1 text-sm text-blue-100">Vào nhóm Zalo cộng đồng để hỏi trực tiếp, miễn phí.</p>
            </div>
            <a
              href="https://zalo.me/g/tqdteq297"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              Vào nhóm Zalo <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
