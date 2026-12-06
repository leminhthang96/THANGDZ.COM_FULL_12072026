// frontend/src/app/portfolio/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  Calendar,
  CheckCircle2,
  Clock3,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers3,
  MapPin,
  PlayCircle,
  Rocket,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import FeaturedProjects from '@/components/FeaturedProjects';

export const metadata: Metadata = {
  title: 'Portfolio | Lê Minh Thắng (ThangDz) — AI Automation & Vibe Coding',
  description:
    'Portfolio của Lê Minh Thắng (ThangDz): kinh nghiệm AI Automation, n8n, vibe coding, tool tự động hóa, dự án tiêu biểu, học vấn và chứng chỉ MindX, T3H, AI in Action (VinUni & Vingroup).',
};

const YOUTUBE_ID = 's-F03IyzzNs';

const heroStats = [
  { value: '4+', label: 'năm phát triển Automation' },
  { value: '20+', label: 'tool & dự án thực tế' },
  { value: '8', label: 'năm kinh doanh online' },
  { value: '3', label: 'chứng chỉ công nghệ' },
];

const capabilities: { icon: ReactNode; title: string; desc: string; tags: string[] }[] = [
  {
    icon: <Workflow className="h-6 w-6" />,
    title: 'AI Automation & n8n',
    desc: 'Thiết kế workflow n8n cho chatbot AI, tạo ảnh/video AI, tự động đăng bài lên YouTube, Facebook, Telegram và kết nối dữ liệu nội bộ.',
    tags: ['n8n', 'Make', 'AI Agents', 'API'],
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: 'Vibe Coding Web & App',
    desc: 'Dùng Claude Code, Codex, Antigravity để dựng website, web app, landing page và công cụ nội bộ nhanh, đúng nhu cầu.',
    tags: ['Claude Code', 'Codex', 'Next.js', 'React'],
  },
  {
    icon: <Bot className="h-6 w-6" />,
    title: 'Chatbot & AI Agent',
    desc: 'Chatbot AI cho Fanpage, Telegram, Zalo, Larksuite: tra cứu nội bộ, chăm sóc khách hàng và chốt đơn theo kịch bản.',
    tags: ['Hermes Agent', 'OpenClaw', 'Claude', 'GPT'],
  },
  {
    icon: <Wrench className="h-6 w-6" />,
    title: 'Tool tự động hóa & Low-code',
    desc: 'Tool đa luồng bằng Python/C# cho web, Android, iOS; kết hợp WordPress, Ladipage, GPM để triển khai nhanh.',
    tags: ['Python', 'C#', 'Playwright', 'WordPress'],
  },
];

type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  achievements?: string[];
  tags?: string[];
};

const experiences: Experience[] = [
  {
    company: 'Công ty Cổ phần PLT C&P',
    role: 'Leader AI Automation & Chuyển đổi số',
    period: '02/2026 – 12/2026',
    current: true,
    summary:
      'Dẫn dắt mảng AI Automation: làm web, tool và workflow n8n cho công ty và khách hàng, chủ yếu bằng vibe coding và các công cụ low-code.',
    bullets: [
      'Vibe coding website và ứng dụng với Claude Code, Codex, Antigravity.',
      'Xây workflow n8n cho chatbot AI, tạo video/ảnh AI, tự động đăng bài lên YouTube, Facebook, Telegram.',
      'Nghiên cứu và tích hợp các công cụ AI Agent như Hermes Agent, OpenClaw, Claude.',
      'Dùng công cụ low-code: WordPress, GPM, Ladipage khi dự án cần triển khai nhanh.',
      'Tự self-host n8n, Supabase; deploy website, landing page lên VPS qua Termius, WinSCP.',
    ],
    achievements: [
      'Nhiều chatbot AI cho Fanpage, Telegram, Larksuite, Zalo phục vụ tra cứu nội bộ và chốt đơn.',
      'Landing page tạo video AI “người thứ 5” cho chiến dịch có Khoai Lang Thang và Quang Hùng MasterD.',
      'Xây dựng website plttechhub.com cho công ty.',
      'Tool tạo video AI tự động, chạy đa luồng với GPM.',
    ],
    tags: ['Vibe Coding', 'n8n', 'Hermes Agent', 'Claude', 'OpenClaw', 'WordPress', 'GPM', 'Ladipage'],
  },
  {
    company: 'Lập trình tool Automation (tự do)',
    role: 'Developer Python · C# · n8n',
    period: '06/2022 – 02/2026',
    summary: 'Viết và thương mại hóa các tool tự động hóa phục vụ kinh doanh online, bán tool và tài nguyên số.',
    bullets: [
      'Automation web với Playwright, Selenium, Request API; Android với uiautomator2; iOS với AutoTouch.',
      'Tool đa luồng kết hợp trình duyệt anti-detect (GPM, GoLogin, GemLogin), proxy, nhận OTP qua SMS/email.',
      'Crawl dữ liệu bằng Scrapy, BeautifulSoup, Playwright; làm việc với MySQL, PostgreSQL, SQL Server.',
      'Workflow n8n/Make kết hợp Python và API AI: hệ thống content AI, duyệt rồi tự đăng bài.',
    ],
    achievements: [
      'Hơn 10 tool đa luồng đã ứng dụng và tạo thu nhập thực tế.',
      'Chatbot Telegram tự động bán code giảm giá; AI Agent và chatbot theo kịch bản.',
      'Tự động tạo video AI bằng Sora 2 và đăng lên Reels Facebook.',
    ],
    tags: ['Python', 'C#', 'Playwright', 'Selenium', 'n8n', 'Make'],
  },
  {
    company: 'GuHappy — Kinh doanh TMĐT & dịch vụ MMO',
    role: 'Chủ hộ kinh doanh',
    period: '04/2019 – 05/2025',
    summary: 'Bán hàng trên Facebook, Zalo, Shopee, Lazada, TikTok và tự xây công cụ phục vụ thương mại điện tử.',
    bullets: [
      'Viết content, chạy quảng cáo đa nền tảng.',
      'Xây tool tạo tài khoản, bán hàng, mua hàng, áp mã giảm giá, lấy OTP.',
    ],
    achievements: [
      'Có thời điểm doanh thu xấp xỉ 800 triệu/tháng khi vận hành cá nhân.',
      'Có thương hiệu máy xông tinh dầu riêng đã đăng ký sở hữu trí tuệ.',
    ],
    tags: ['E-commerce', 'Ads', 'Automation'],
  },
  {
    company: 'Công ty Edumall',
    role: 'Chuyên viên Marketing',
    period: '07/2018 – 04/2019',
    summary: 'Content marketing cho khóa học chứng khoán, kinh doanh, bất động sản; làm landing page và chạy quảng cáo Facebook.',
    bullets: ['Viết khoảng 20 bài content/tuần.', 'Chỉnh sửa ảnh, video cho bài đăng quảng cáo.'],
    achievements: ['Ngày cao điểm mang về 50 triệu doanh thu với hơn 200 người đăng ký khóa học.'],
    tags: ['Content', 'Landing page', 'Facebook Ads'],
  },
  {
    company: 'Công ty CIVI',
    role: 'Nhân viên chạy quảng cáo Facebook',
    period: '01/2018 – 06/2018',
    summary: 'Lập kế hoạch bán hàng thực phẩm chức năng trên Facebook, làm landing page chuyển đổi và vận hành tài khoản quảng cáo.',
    bullets: [],
    achievements: ['Khoảng 150 đơn/ngày, giá trị mỗi đơn khoảng 1,5 triệu.'],
    tags: ['Facebook Ads', 'Landing page'],
  },
];

const skillGroups: { title: string; items: string[] }[] = [
  { title: 'AI & Vibe Coding', items: ['Claude Code', 'Codex', 'Antigravity', 'Copilot', 'Cursor', 'ChatGPT', 'Gemini', 'Grok', 'Veo 3'] },
  { title: 'Automation & Agent', items: ['n8n', 'Make', 'Hermes Agent', 'OpenClaw', 'AI Agents', 'Chatbot AI', 'Request API'] },
  { title: 'Lập trình', items: ['Python', 'C#', 'JavaScript', 'React.js', 'Next.js', 'HTML/CSS', 'SQL', 'Playwright', 'Selenium'] },
  { title: 'Low-code', items: ['WordPress', 'Ladipage', 'GPM', 'GenLogin', 'Supabase'] },
  { title: 'Hạ tầng & Deploy', items: ['VPS', 'Docker', 'Self-host', 'Termius', 'WinSCP', 'Database'] },
  { title: 'Marketing & Nội dung', items: ['Facebook Ads', 'Content', 'CapCut', 'Camtasia', 'Canva'] },
];

type Credential = {
  title: string;
  org: string;
  date: string;
  status: 'done' | 'pending';
  statusLabel: string;
  desc: string;
  images: { src: string; alt: string }[];
  meta?: string;
};

const credentials: Credential[] = [
  {
    title: 'AI in Action — Đào tạo Nhân tài AI thực chiến',
    org: 'VinUniversity & Tập đoàn Vingroup',
    date: '2026',
    status: 'pending',
    statusLabel: 'Đã hoàn thành · Đang chờ nhận chứng chỉ',
    desc: 'Chương trình đào tạo nhân tài AI thực chiến do Vingroup và VinUniversity tổ chức.',
    images: [
      { src: '/portfolio/ai-in-action-le-khai-giang.jpg', alt: 'Lễ khai giảng chương trình AI in Action của Vingroup và VinUniversity' },
      { src: '/portfolio/ai-in-action-hoc-vien.jpg', alt: 'Lê Minh Thắng tại chương trình AI in Action' },
      { src: '/portfolio/ai-in-action-the-hoc-vien.jpg', alt: 'Thẻ học viên AI in Action - VinUniversity' },
    ],
  },
  {
    title: 'Backend .NET',
    org: 'Viện Công nghệ Thông tin T3H',
    date: '10/2025',
    status: 'done',
    statusLabel: 'Đã cấp chứng chỉ',
    desc: 'Hoàn thành khóa đào tạo Backend .NET (3 tháng).',
    meta: 'Xếp loại: Khá',
    images: [{ src: '/portfolio/chung-chi-t3h-backend-dotnet.jpg', alt: 'Chứng nhận hoàn thành khóa Backend .NET - T3H' }],
  },
  {
    title: 'Code Intensive — Lập trình Fullstack',
    org: 'MindX Technology School',
    date: '11/2023',
    status: 'done',
    statusLabel: 'Đã cấp chứng chỉ',
    desc: 'Hoàn thành khóa Code Intensive về lập trình Fullstack.',
    images: [{ src: '/portfolio/chung-chi-mindx-fullstack.jpg', alt: 'Certificate of completion Code Intensive - MindX' }],
  },
];

function SectionHeader({ eyebrow, icon, title, lead }: { eyebrow: string; icon: ReactNode; title: ReactNode; lead?: string }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      <span className="eyebrow">
        {icon}
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <div className="flex flex-col">
      {/* ============ HERO ============ */}
      <section className="hero-surface relative overflow-hidden border-b border-slate-200/60">
        <div className="blob -right-24 -top-24 h-72 w-72 bg-blue-300/50 sm:h-[28rem] sm:w-[28rem]" />
        <div className="blob -left-24 bottom-0 h-64 w-64 bg-cyan-200/50 sm:h-96 sm:w-96" />

        <div className="container-x relative z-10 grid items-center gap-10 py-10 sm:py-14 md:grid-cols-[1.4fr_1fr] lg:py-20">
          <div className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Portfolio · Sẵn sàng cho dự án mới
            </span>

            <h1 className="text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block text-slate-500 text-xl font-bold sm:text-2xl">Xin chào, tôi là</span>{" "}
              <span className="mt-1 block text-gradient pb-1">Lê Minh Thắng</span>
            </h1>

            <p className="text-lg font-bold text-slate-800 sm:text-xl">
              Leader AI Automation · Vibe Coding · n8n
            </p>

            <p className="max-w-xl text-[0.95rem] leading-relaxed text-slate-500 sm:text-base lg:text-lg">
              Hơn 4 năm xây dựng tool tự động hóa và 8 năm kinh doanh online. Tôi kết hợp tư duy kinh doanh với AI, n8n và vibe coding để làm ra
              chatbot, workflow, website và công cụ giúp doanh nghiệp tiết kiệm thời gian và bán hàng tốt hơn.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-500 md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-500" /> Hà Nội · Remote
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BriefcaseBusiness className="h-4 w-4 text-blue-500" /> PLT C&amp;P (02/2026 – 12/2026)
              </span>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href="#du-an" className="glow-btn w-full !px-7 !py-3.5 sm:w-auto">
                Xem dự án <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#video" className="secondary-btn w-full !px-7 !py-3.5 sm:w-auto">
                <PlayCircle className="h-4 w-4" /> Xem video giới thiệu
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-[240px] sm:w-[300px] md:w-full md:max-w-[340px]">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-300/20 to-indigo-500/20 blur-xl" />
            <div className="absolute -inset-1.5 rounded-[1.75rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-600" />
            <img src="/chandung.png" alt="Lê Minh Thắng (ThangDz)" className="relative w-full rounded-[1.5rem] bg-white object-contain" />
          </div>
        </div>

        <div className="container-x relative z-10 pb-10 sm:pb-14">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white bg-white/85 px-4 py-4 text-center shadow-[0_8px_24px_rgba(37,99,235,0.08)] sm:py-5">
                <p className="text-2xl font-extrabold text-gradient sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ VIDEO ============ */}
      <section id="video" className="section scroll-mt-20 bg-white">
        <div className="container-x flex flex-col gap-8 sm:gap-10">
          <SectionHeader
            eyebrow="Video"
            icon={<PlayCircle className="h-4 w-4" />}
            title={
              <>
                Tôi kể về các <span className="text-gradient">dự án đã làm</span>
              </>
            }
            lead="Video tổng hợp các dự án tôi đã triển khai: chatbot AI, tool tạo video AI, landing page chiến dịch và workflow tự động hóa."
          />
          <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl shadow-blue-900/10 sm:rounded-3xl">
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?rel=0`}
                title="Lê Minh Thắng giới thiệu các dự án đã làm"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Xem trên YouTube <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* ============ CAPABILITIES ============ */}
      <section className="section bg-gradient-to-b from-blue-50/60 to-white">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeader
            eyebrow="Năng lực"
            icon={<Sparkles className="h-4 w-4" />}
            title={
              <>
                Tôi có thể <span className="text-gradient">làm gì</span> cho bạn
              </>
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {capabilities.map((c) => (
              <div key={c.title} className="glass-panel card-lift flex flex-col gap-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">{c.icon}</div>
                <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{c.desc}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section id="kinh-nghiem" className="section scroll-mt-20 bg-white">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeader
            eyebrow="Kinh nghiệm"
            icon={<BriefcaseBusiness className="h-4 w-4" />}
            title={
              <>
                Hành trình <span className="text-gradient">làm việc</span>
              </>
            }
            lead="Từ marketing, kinh doanh online đến lập trình tool và dẫn dắt mảng AI Automation."
          />

          <ol className="relative mx-auto flex w-full max-w-4xl flex-col gap-6 border-l-2 border-blue-100 pl-6 sm:gap-8 sm:pl-10">
            {experiences.map((exp) => (
              <li key={exp.company} className="relative">
                <span
                  className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-white sm:-left-[49px] ${
                    exp.current ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}
                />
                <article className="glass-panel flex flex-col gap-4 p-5 sm:p-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">{exp.role}</h3>
                      <p className="mt-0.5 font-semibold text-blue-700">{exp.company}</p>
                    </div>
                    <span
                      className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                        exp.current ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">{exp.summary}</p>

                  {exp.bullets.length > 0 && (
                    <ul className="flex flex-col gap-2">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-slate-600">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.achievements && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                        <Award className="h-4 w-4" /> Thành tựu
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {exp.achievements.map((a) => (
                          <li key={a} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.tags && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((t) => (
                        <span key={t} className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <div id="du-an" className="scroll-mt-20">
        <FeaturedProjects className="bg-blue-50/45" />
      </div>

      {/* ============ SKILLS ============ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeader
            eyebrow="Kỹ năng"
            icon={<Layers3 className="h-4 w-4" />}
            title={
              <>
                Công cụ & <span className="text-gradient">công nghệ</span>
              </>
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {skillGroups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 sm:p-6">
                <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-slate-800">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500">
            Ngoại ngữ: TOEIC 600 — đọc hiểu tốt tài liệu tiếng Anh nhờ thường xuyên làm việc với thị trường US, Canada.
          </p>
        </div>
      </section>

      {/* ============ EDUCATION & CERTIFICATES ============ */}
      <section id="hoc-van" className="section scroll-mt-20 bg-gradient-to-b from-blue-50/60 to-white">
        <div className="container-x flex flex-col gap-10 md:gap-12">
          <SectionHeader
            eyebrow="Học vấn & Chứng chỉ"
            icon={<GraduationCap className="h-4 w-4" />}
            title={
              <>
                Không ngừng <span className="text-gradient">học hỏi</span>
              </>
            }
            lead="Nền tảng Tài chính – Ngân hàng, bổ sung liên tục bằng các chương trình lập trình và AI thực chiến."
          />

          <div className="flex flex-col gap-6">
            {credentials.map((cr, idx) => (
              <article
                key={cr.title}
                className={`glass-panel grid grid-cols-1 gap-6 overflow-hidden p-5 sm:p-7 ${
                  cr.images.length > 1 ? 'lg:grid-cols-[1fr_1.4fr]' : 'md:grid-cols-[1fr_1fr]'
                } ${idx % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
              >
                <div className="flex flex-col justify-center gap-4">
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                      cr.status === 'done'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-amber-200 bg-amber-50 text-amber-700'
                    }`}
                  >
                    {cr.status === 'done' ? <BadgeCheck className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
                    {cr.statusLabel}
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{cr.title}</h3>
                    <p className="mt-1 font-semibold text-blue-700">{cr.org}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">{cr.desc}</p>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1">
                      <Calendar className="h-3.5 w-3.5" /> {cr.date}
                    </span>
                    {cr.meta && <span className="rounded-full bg-slate-100 px-3 py-1">{cr.meta}</span>}
                  </div>
                </div>

                <div className={`grid gap-3 ${cr.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {cr.images.map((img, i) => (
                    <a
                      key={img.src}
                      href={img.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${
                        cr.images.length > 1 && i === 0 ? 'col-span-2' : ''
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={`w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          cr.images.length > 1 ? 'aspect-[4/3] object-cover' : 'max-h-[420px] object-contain'
                        } ${cr.images.length > 1 && i === 0 ? 'aspect-[16/9]' : ''}`}
                      />
                    </a>
                  ))}
                </div>
              </article>
            ))}

            {/* University */}
            <article className="glass-panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">Học viện Tài chính</h3>
                  <p className="mt-0.5 font-semibold text-blue-700">Ngành Tài chính – Ngân hàng</p>
                  <p className="mt-1 text-sm text-slate-500">Tốt nghiệp chính quy niên khóa 2014 – 2018</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-600">
                <Calendar className="h-3.5 w-3.5" /> 08/2014 – 06/2018
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* ============ BEYOND WORK + CTA ============ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {[
              { title: 'Chạy bộ', desc: 'Hoàn thành 21km trong khoảng 2 giờ 20 phút.' },
              { title: 'Bóng đá', desc: 'Giữ sức bền, tinh thần đồng đội và kỷ luật.' },
              { title: 'Đọc sách', desc: 'Mở rộng góc nhìn và rèn tư duy hệ thống.' },
            ].map((h) => (
              <div key={h.title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 text-center sm:text-left">
                <h3 className="font-bold text-slate-900">{h.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{h.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 px-6 py-10 text-center text-white sm:px-12 sm:py-14">
            <div className="blob -right-10 -top-10 h-56 w-56 bg-cyan-300/40" />
            <div className="relative flex flex-col items-center gap-5">
              <Rocket className="h-10 w-10 text-cyan-200" />
              <h2 className="section-title text-white">Bạn có bài toán cần tự động hóa?</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-blue-50/90 sm:text-base">
                Chatbot, workflow n8n, website hay tool nội bộ — hãy kể tôi nghe, tôi sẽ đề xuất hướng triển khai thực tế nhất.
              </p>
              <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <Link
                  href="/#dat-lich-meet"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-blue-700 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <Calendar className="h-4 w-4" /> Đặt lịch tư vấn
                </Link>
                <Link
                  href="/gioi-thieu"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Giới thiệu bản thân <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
