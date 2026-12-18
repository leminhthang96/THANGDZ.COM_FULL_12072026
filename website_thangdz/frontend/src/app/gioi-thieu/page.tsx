// frontend/src/app/gioi-thieu/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Dumbbell, Footprints } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Giới thiệu | Lê Minh Thắng (ThangDz)',
  description:
    'Lê Minh Thắng (ThangDz): từ cử nhân Học viện Tài chính đến lập trình viên tool automation và Leader AI Automation. Câu chuyện, cách làm việc và những thói quen ngoài giờ code.',
};

const runningImages = [
  '606021950_3365055273658499_3260152019478319128_n.jpg',
  '492539693_3100736353423727_1207853018803394069_n.jpg',
  '506448169_3159677220862973_2413872430618737386_n.jpg',
  '493889492_3100740943423268_1017841550547756751_n.jpg',
  '506494737_3159677304196298_8668121122159422932_n.jpg',
  '508137120_3159677454196283_3228775944067444408_n.jpg',
  '508404891_3159677107529651_2623917127002484205_n.jpg',
  '508592205_3159298277567534_8945137757611736092_n.jpg',
  '607208635_3365055263658500_6672698559440493402_n.jpg',
  '608086762_3365055396991820_7511833585096603670_n.jpg',
  '608130161_3365055226991837_1885960655600047845_n.jpg',
];

const journey = [
  { year: '2014 – 2018', title: 'Học viện Tài chính', desc: 'Cử nhân hệ chính quy. Nền tảng về tài chính giúp tôi nhìn bài toán theo góc độ vận hành và chi phí.' },
  { year: 'Sau khi ra trường', title: 'Bán hàng online & marketing', desc: 'Chạy Facebook Ads, bán trên Shopee, Lazada, TikTok. Làm tay nhiều việc lặp lại, và bắt đầu muốn tự động hóa chúng.' },
  { year: '2022 – 2026', title: 'Lập trình viên tool automation', desc: 'Tự học Python, C#, học Fullstack ở MindX, Backend .NET ở T3H. Viết tool đa luồng, chatbot và workflow cho nhiều dự án.' },
  { year: '2026 – nay', title: 'Leader AI Automation & Chuyển đổi số', desc: 'Tại PLT C&P: vibe coding ứng dụng nội bộ, dựng workflow n8n và AI agent cho các tác vụ vận hành.' },
];

const principles = [
  { no: '01', title: 'Chạy được trước', desc: 'Làm ra bản chạy được thật sớm, đưa vào dùng, rồi mới tối ưu. Bản demo đẹp mà không ai dùng thì chưa xong.' },
  { no: '02', title: 'Gọn và vừa đủ', desc: 'Chọn công cụ vừa với bài toán: viết code khi cần kiểm soát, dùng low-code khi cần nhanh. Không lạm dụng công nghệ cồng kềnh.' },
  { no: '03', title: 'Học bằng cách làm', desc: 'Công cụ AI thay đổi hằng tháng. Tôi tự cài, tự chạy, gặp lỗi rồi ghi lại, và chia sẻ thành hướng dẫn miễn phí.' },
];

const habits: { icon: ReactNode; title: string; desc: string }[] = [
  { icon: <Footprints className="h-5 w-5" />, title: 'Chạy bộ', desc: 'Từng chạy 21 km trong khoảng 2 giờ 20 phút. Chạy dạy tôi giữ nhịp đều và không bỏ cuộc giữa chặng.' },
  { icon: <Dumbbell className="h-5 w-5" />, title: 'Đá bóng', desc: 'Thể thao đồng đội giúp tôi giữ sức bền, kỷ luật và tinh thần làm việc nhóm.' },
  { icon: <BookOpen className="h-5 w-5" />, title: 'Đọc sách', desc: 'Đọc để mở rộng góc nhìn và rèn tư duy hệ thống, trong công việc lẫn cuộc sống.' },
];

function Label({ no, children }: { no: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
      <span className="text-blue-700">{no} /</span>
      {children}
    </p>
  );
}

const h2 = 'text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-slate-900 sm:text-[2.25rem] lg:text-[2.5rem]';

export default function About() {
  return (
    <div className="bg-[#F8FAFC] text-slate-600">
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(#EEF2F7_1px,transparent_1px),linear-gradient(90deg,#EEF2F7_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(180deg,black,transparent_70%)]"
        />
        <div className="container-x relative grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-20">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Giới thiệu</p>
            <h1 className="text-[2.4rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-slate-900 sm:text-[3.5rem] lg:text-[4rem]">
              Xin chào, tôi là Thắng.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Tôi học Tài chính, từng bán hàng online, rồi rẽ sang lập trình vì muốn máy làm thay những việc lặp đi lặp lại. Giờ tôi viết tool, dựng workflow và
              AI agent, đồng thời chia sẻ lại những gì học được cho cộng đồng.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700"
              >
                Xem Portfolio <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/huong-dan"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-50"
              >
                Hướng dẫn miễn phí
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <img
              src={`/running/${runningImages[0]}`}
              alt="Lê Minh Thắng chạy bộ"
              className="row-span-2 h-full min-h-[18rem] w-full rounded-2xl border border-slate-200 object-cover"
            />
            <img src={`/running/${runningImages[1]}`} alt="Lê Minh Thắng trên đường chạy" className="aspect-square w-full rounded-2xl border border-slate-200 object-cover" />
            <img src={`/running/${runningImages[2]}`} alt="Lê Minh Thắng tại giải chạy" className="aspect-square w-full rounded-2xl border border-slate-200 object-cover" />
          </div>
        </div>
      </section>

      {/* ============================== HÀNH TRÌNH ============================== */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
            <Label no="01">Câu chuyện</Label>
            <h2 className={h2}>Từ Tài chính đến AI Automation</h2>
            <p className="text-base leading-relaxed text-slate-500">
              Tôi không bắt đầu từ ngành công nghệ. Chính những năm làm tay nhiều việc lặp lại khiến tôi muốn học code, và đến giờ vẫn là động lực lớn nhất.
            </p>
          </div>
          <ol className="relative flex flex-col gap-4 before:absolute before:bottom-4 before:left-[0.69rem] before:top-4 before:w-px before:bg-slate-200">
            {journey.map((j, i) => (
              <li key={j.title} className="relative flex gap-5">
                <span
                  className={`relative z-10 mt-6 h-[1.4rem] w-[1.4rem] shrink-0 rounded-full border-4 ${
                    i === journey.length - 1 ? 'border-blue-100 bg-blue-600' : 'border-[#F8FAFC] bg-slate-300'
                  }`}
                />
                <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <p className="text-xs font-bold tabular-nums tracking-wide text-slate-400">{j.year}</p>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">{j.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{j.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================== CÁCH TÔI LÀM VIỆC ============================== */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10">
          <div className="flex max-w-2xl flex-col gap-4">
            <Label no="02">Cách tôi làm việc</Label>
            <h2 className={h2}>Ba điều tôi luôn giữ</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.no} className="flex flex-col gap-3 bg-white p-6 sm:p-8">
                <span className="text-sm font-bold tabular-nums text-blue-700">{p.no}</span>
                <h3 className="text-xl font-extrabold tracking-[-0.015em] text-slate-900">{p.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== NGOÀI GIỜ CODE ============================== */}
      <section className="section">
        <div className="container-x flex flex-col gap-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
              <Label no="03">Ngoài giờ code</Label>
              <h2 className={h2}>Không chỉ là code</h2>
              <p className="text-base leading-relaxed text-slate-500">
                Năng lượng cá nhân quan trọng không kém năng lực kỹ thuật. Đây là cách tôi giữ nhịp sống cân bằng cho những dự án dài hơi.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {habits.map((h) => (
              <div key={h.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">{h.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-900">{h.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {runningImages.slice(3).map((image, index) => (
              <figure
                key={image}
                className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : index === 5 ? 'md:col-span-2' : ''
                }`}
              >
                <img
                  src={`/running/${image}`}
                  alt={`Khoảnh khắc chạy bộ của Lê Minh Thắng ${index + 1}`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    index === 0 ? 'h-56 md:h-full' : 'h-44 md:h-52'
                  }`}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== CTA ============================== */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="grid gap-px overflow-hidden rounded-3xl bg-blue-400/40 md:grid-cols-3">
            {[
              { href: '/portfolio', title: 'Portfolio', desc: 'Kinh nghiệm, dự án và chứng chỉ' },
              { href: '/huong-dan', title: 'Hướng dẫn miễn phí', desc: 'Hướng dẫn n8n, Claude, AI agent' },
              { href: 'https://zalo.me/g/tqdteq297', title: 'Nhóm Zalo cộng đồng', desc: 'Cùng học, cùng hỏi đáp', external: true },
            ].map((c) => {
              const inner = (
                <>
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-bold text-white">{c.title}</span>
                    <span className="text-sm text-blue-100">{c.desc}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-blue-200 transition-colors group-hover:text-white" />
                </>
              );
              const cls = 'group flex items-center justify-between gap-4 bg-blue-600 p-6 transition-colors hover:bg-blue-700 sm:p-8';
              return c.external ? (
                <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={c.title} href={c.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
