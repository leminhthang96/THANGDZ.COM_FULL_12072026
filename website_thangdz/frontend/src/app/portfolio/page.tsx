// frontend/src/app/portfolio/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Lora } from 'next/font/google';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Play } from 'lucide-react';

const serif = Lora({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Portfolio | Lê Minh Thắng — Developer & AI Automation',
  description:
    'Lê Minh Thắng (ThangDz): developer Python, C#, Next.js và AI Automation với n8n. Dự án thực tế, kinh nghiệm, chứng chỉ MindX, T3H và AI in Action (VinUni & Vingroup).',
};

const YOUTUBE_ID = 's-F03IyzzNs';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const numbers = [
  { value: '4 năm', label: 'viết tool automation bằng Python, C#' },
  { value: '20+', label: 'tool đã dùng trong công việc thật' },
  { value: '10+', label: 'tool đa luồng tôi tự viết và đã bán' },
  { value: '~800tr', label: 'doanh thu tháng cao nhất khi tự kinh doanh' },
];

const whatIDo = [
  {
    no: '01',
    title: 'Viết code thật, không chỉ kéo thả',
    desc: 'Python, C#, JavaScript, Next.js, FastAPI. Tôi dùng Claude Code, Codex, Antigravity để làm nhanh hơn, nhưng vẫn tự đọc, sửa và chịu trách nhiệm từng dòng code.',
  },
  {
    no: '02',
    title: 'Nối AI vào quy trình đang chạy',
    desc: 'Workflow n8n, chatbot và AI Agent (Hermes Agent, OpenClaw, Claude) gắn vào Fanpage, Zalo, Telegram, Larksuite, Google Sheet — chỗ mà đội của bạn đang làm việc hằng ngày.',
  },
  {
    no: '03',
    title: 'Làm đến khi chạy được trên server',
    desc: 'Tự self-host n8n, Supabase, deploy lên VPS, viết script cập nhật. Với việc cần nhanh, tôi dùng WordPress, Ladipage, GPM thay vì code lại từ đầu.',
  },
];

type CaseStudy = {
  id: string;
  label: string;
  status: string;
  title: string;
  context: string;
  problem: string;
  solution: string;
  result: string;
  flow: string[];
  stack: string[];
  images: string[];
  link?: { href: string; text: string };
};

const caseStudies: CaseStudy[] = [
  {
    id: 'thangdz',
    label: 'Full-stack · Vibe coding',
    status: 'Đang vận hành',
    title: 'thangdz.com — website, backend và trang quản trị riêng',
    context: 'Dự án cá nhân, tự làm từ đầu đến khi chạy trên VPS.',
    problem: 'Cần một nơi giới thiệu dịch vụ, nhận đặt lịch tư vấn, đăng bài và có chatbot trả lời khách — mà vẫn tự quản lý được nội dung.',
    solution:
      'Frontend Next.js + Tailwind, backend FastAPI + PostgreSQL (SQLAlchemy, Alembic, JWT). Trang quản trị là một app Next.js riêng. Chatbot trên web gọi sang webhook n8n. Bản cập nhật được đóng gói thành file zip; trang admin bấm “Cập nhật” là server tự tải về, giải nén và chạy script.',
    result: 'Chính là website bạn đang xem. Tôi cập nhật giao diện và tính năng hằng tuần mà không cần SSH vào server.',
    flow: ['Next.js', 'FastAPI', 'PostgreSQL', 'n8n chatbot', 'Updater 1 chạm'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'n8n', 'VPS'],
    images: [],
    link: { href: '/', text: 'Về trang chủ' },
  },
  {
    id: 'tool-video',
    label: 'Python · Automation · AI video',
    status: 'Đã bàn giao',
    title: 'Tool tạo video AI cho thuê bằng license key',
    context: 'Làm tại PLT C&P cho mô hình cho thuê tool AI video.',
    problem: 'Tạo video AI hàng loạt bằng tay rất chậm, khó giữ nhân vật đồng nhất giữa các cảnh và không kiểm soát được ai đang dùng tool.',
    solution:
      'Tool có 2 chế độ: clone cấu trúc ý tưởng từ video YouTube hoặc tự viết prompt. Tool tách kịch bản thành nhiều cảnh, tạo ảnh tham chiếu, rồi mở nhiều profile GPM Login chạy song song. Quyền dùng quản lý bằng license key.',
    result: 'Chạy tối đa 10 profile cùng lúc, sinh video nhiều cảnh liên tiếp với nhân vật đồng nhất.',
    flow: ['Ý tưởng / link YouTube', 'Tách cảnh', 'Ảnh tham chiếu', '10 profile GPM', 'Video hoàn chỉnh'],
    stack: ['Python', 'GPM Login', 'Veo 3', 'Đa luồng', 'License key'],
    images: [
      '/projects/tool-tao-video-ai-license/Screenshot 2026-07-27 143107.jpg',
      '/projects/tool-tao-video-ai-license/1780469536648_4963380632694993418_g2995491990555634809_de9b3c71a45ecb0c979912fb4300ee7a.jpg',
      '/projects/tool-tao-video-ai-license/1780911881050_2006139903069641532_g2995491990555634809_b544e937c709a26a1c434e02003ff12c.jpg',
    ],
    link: { href: '/giai-phap/cho-thue-tool-tao-video-ai', text: 'Xem trang sản phẩm' },
  },
  {
    id: 'nguoi-thu-5',
    label: 'Landing page · AI video',
    status: 'Đã chạy chiến dịch',
    title: 'Landing page “Bạn là người thứ 5”',
    context: 'Chiến dịch của Betagen với Khoai Lang Thang và Quang Hùng MasterD, hợp tác cùng WIN WIN.',
    problem: 'Chiến dịch cần một trải nghiệm để khán giả tự tham gia và chia sẻ, không chỉ xem quảng cáo.',
    solution: 'Người xem tải ảnh chân dung lên landing page, hệ thống tạo video mới đưa họ vào làm người thứ 5 cùng 4 nhân vật trong video gốc.',
    result: 'Mỗi người nhận một video riêng có mặt mình — lý do tự nhiên để họ đăng lại lên mạng xã hội.',
    flow: ['Tải ảnh lên', 'AI xử lý khuôn mặt', 'Ghép vào video gốc', 'Trả video cá nhân'],
    stack: ['Landing page', 'AI video', 'Upload ảnh'],
    images: [
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113224.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113245.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113419.jpg',
    ],
  },
  {
    id: 'guhappy',
    label: 'Chatbot · Thanh toán tự động',
    status: 'Đang vận hành',
    title: 'Chatbot bán tài nguyên số cho GuHappy',
    context: 'Hệ thống bán hàng của chính tôi.',
    problem: 'Đơn đến cả ngày lẫn đêm, mỗi đơn phải tự gửi QR, ngồi chờ tiền về rồi mới giao code — rất dễ sót và chậm.',
    solution: 'Bot nhận yêu cầu mua, gửi QR thanh toán, đọc email biến động số dư từ Gmail để đối chiếu, khớp tiền là tự giao code / tài khoản cho khách.',
    result: 'Toàn bộ luồng hỏi mua → thanh toán → giao hàng chạy không cần người, kể cả giờ cao điểm.',
    flow: ['Khách hỏi mua', 'Gửi QR', 'Đọc Gmail ngân hàng', 'Khớp tiền', 'Giao code'],
    stack: ['Chatbot', 'Gmail', 'QR thanh toán', 'Giao hàng số'],
    images: [
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 110959.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111014.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111617.jpg',
    ],
  },
  {
    id: 'gwr',
    label: 'Chatbot AI · CSKH',
    status: 'Đã bàn giao',
    title: 'Chatbot chăm sóc khách hàng & hỗ trợ sale cho GWR',
    context: 'Dự án cho khách hàng doanh nghiệp.',
    problem: 'Fanpage nhiều tin nhắn, sale trả lời không kịp; khi sale vào thì bot và người trả lời chồng lên nhau.',
    solution: 'Bot AI tư vấn và chốt đơn trên Fanpage, tự dừng khi nhân viên sale nhảy vào hội thoại. Thêm một bot nội bộ để sale tra tồn kho và thông tin sản phẩm.',
    result: 'Bot lo phần đầu phễu, sale tiếp quản đúng lúc và có sẵn dữ liệu để trả lời nhanh.',
    flow: ['Khách nhắn Fanpage', 'AI tư vấn', 'Sale tham gia', 'Bot tự dừng', 'Tra tồn kho nội bộ'],
    stack: ['Facebook Page', 'Chatbot AI', 'Sale handoff', 'Bot nội bộ'],
    images: [
      '/projects/chatbot-GWR/1784617351400_4963380632694993418_g2995491990555634809_5d9e7412378892c1c2ea1146df8bb30b.jpg',
      '/projects/chatbot-GWR/1784617356164_4963380632694993418_g2995491990555634809_247ff050fcf13ae75280e28c7bd643df.jpg',
    ],
  },
];

const moreWork: { group: string; items: { title: string; tags: string[] }[] }[] = [
  {
    group: 'Chatbot & AI Agent',
    items: [
      { title: 'Chatbot tra cứu nội bộ trên Larksuite, Zalo, Telegram', tags: ['n8n', 'LLM'] },
      { title: 'Chatbot AI chạy theo kịch bản bán hàng', tags: ['AI Agent'] },
      { title: 'Bot Telegram tự động mua bán code giảm giá', tags: ['Telegram'] },
      { title: 'Thử nghiệm Hermes Agent, OpenClaw cho tác vụ tự động', tags: ['AI Agent'] },
    ],
  },
  {
    group: 'Workflow n8n',
    items: [
      { title: 'Hệ thống content AI: viết bài → duyệt → tự đăng', tags: ['n8n', 'AI'] },
      { title: 'Tạo video AI bằng Sora 2 và đăng Reels Facebook', tags: ['n8n', 'Sora 2'] },
      { title: 'Đăng bài nhiều ảnh lên Page từ Google Sheet, Drive', tags: ['n8n', 'Google'] },
      { title: 'Form đánh giá → lọc → Google Sheet → gửi email', tags: ['n8n', 'Sheets'] },
    ],
  },
  {
    group: 'Tool automation',
    items: [
      { title: 'Automation web với Playwright, Selenium, Request API', tags: ['Python'] },
      { title: 'Automation Android (uiautomator2) và iPhone (AutoTouch)', tags: ['Python'] },
      { title: 'Crawl dữ liệu với Scrapy, BeautifulSoup', tags: ['Python'] },
      { title: 'Tool đa luồng chạy trên GPM, GoLogin, GemLogin', tags: ['C#', 'Python'] },
    ],
  },
  {
    group: 'Web & landing page',
    items: [
      { title: 'Website plttechhub.com cho PLT C&P', tags: ['Vibe coding'] },
      { title: 'Website WordPress theo yêu cầu khách hàng', tags: ['WordPress'] },
      { title: 'Landing page bán hàng và chạy quảng cáo', tags: ['Ladipage'] },
      { title: 'Website cá nhân thangdz.com', tags: ['Next.js', 'FastAPI'] },
    ],
  },
];

const toolkit: { title: string; daily: string[]; also: string[] }[] = [
  { title: 'Ngôn ngữ & framework', daily: ['Python', 'C#', 'JavaScript', 'Next.js'], also: ['React', 'TypeScript', 'FastAPI', 'HTML/CSS', 'SQL'] },
  { title: 'AI coding', daily: ['Claude Code', 'Codex', 'Antigravity'], also: ['Copilot', 'Cursor', 'ChatGPT', 'Gemini'] },
  { title: 'Automation & Agent', daily: ['n8n', 'Playwright'], also: ['Make', 'Selenium', 'Hermes Agent', 'OpenClaw', 'uiautomator2'] },
  { title: 'Hạ tầng', daily: ['VPS', 'Termius', 'WinSCP'], also: ['Docker', 'Supabase', 'PostgreSQL', 'MySQL', 'SQL Server'] },
  { title: 'Low-code', daily: ['WordPress', 'GPM', 'Ladipage'], also: ['GenLogin', 'GoLogin'] },
  { title: 'Nội dung', daily: ['CapCut', 'Veo 3'], also: ['Camtasia', 'Canva', 'Grok'] },
];

const experience = [
  {
    period: '02/2026 – 12/2026',
    role: 'Leader AI Automation & Chuyển đổi số',
    company: 'Công ty Cổ phần PLT C&P',
    current: true,
    points: [
      'Vibe coding web và ứng dụng với Claude Code, Codex, Antigravity.',
      'Workflow n8n cho chatbot AI, tạo ảnh/video AI, tự đăng YouTube, Facebook, Telegram.',
      'Nghiên cứu, tích hợp Hermes Agent, OpenClaw, Claude; dùng WordPress, GPM, Ladipage khi cần nhanh.',
      'Self-host n8n, Supabase; tự deploy web và landing page lên VPS.',
    ],
  },
  {
    period: '06/2022 – 02/2026',
    role: 'Lập trình tool automation',
    company: 'Làm tự do',
    points: [
      'Viết tool đa luồng cho web, Android, iOS bằng Python và C#; đã thương mại hoá hơn 10 tool.',
      'Kết hợp n8n, Make với Python và API AI để tự động hoá content.',
    ],
  },
  {
    period: '04/2019 – 05/2025',
    role: 'Chủ hộ kinh doanh TMĐT',
    company: 'GuHappy',
    points: [
      'Bán hàng trên Facebook, Zalo, Shopee, Lazada, TikTok; tự viết tool phục vụ bán hàng.',
      'Có thương hiệu máy xông tinh dầu riêng đã đăng ký sở hữu trí tuệ.',
    ],
  },
  {
    period: '07/2018 – 04/2019',
    role: 'Chuyên viên Marketing',
    company: 'Edumall',
    points: ['Viết khoảng 20 bài content/tuần, làm landing page, chạy quảng cáo. Ngày cao điểm mang về 50 triệu doanh thu.'],
  },
  {
    period: '01/2018 – 06/2018',
    role: 'Nhân viên quảng cáo Facebook',
    company: 'CIVI',
    points: ['Lên kế hoạch bán hàng, làm landing page chuyển đổi; khoảng 150 đơn/ngày.'],
  },
];

const credentials = [
  {
    title: 'AI in Action — Đào tạo Nhân tài AI thực chiến',
    org: 'VinUniversity × Tập đoàn Vingroup',
    date: '2026',
    pending: true,
    note: 'Đã hoàn thành chương trình, đang chờ nhận chứng chỉ.',
    images: [
      { src: '/portfolio/ai-in-action-le-khai-giang.jpg', alt: 'Lễ khai giảng chương trình AI in Action' },
      { src: '/portfolio/ai-in-action-hoc-vien.jpg', alt: 'Lê Minh Thắng tại chương trình AI in Action' },
      { src: '/portfolio/ai-in-action-the-hoc-vien.jpg', alt: 'Thẻ học viên AI in Action - VinUniversity' },
    ],
  },
  {
    title: 'Backend .NET',
    org: 'Viện Công nghệ Thông tin T3H',
    date: '10/2025',
    note: 'Khóa 3 tháng, xếp loại Khá.',
    images: [{ src: '/portfolio/chung-chi-t3h-backend-dotnet.jpg', alt: 'Chứng nhận Backend .NET - T3H' }],
  },
  {
    title: 'Code Intensive — Lập trình Fullstack',
    org: 'MindX Technology School',
    date: '11/2023',
    note: 'Chứng chỉ hoàn thành khóa Fullstack.',
    images: [{ src: '/portfolio/chung-chi-mindx-fullstack.jpg', alt: 'Chứng chỉ Code Intensive - MindX' }],
  },
];

const contacts = [
  { label: 'Zalo', value: 'Nhắn trực tiếp', href: 'https://zalo.me/0389236260' },
  { label: 'Facebook', value: 'thang.leminh', href: 'https://www.facebook.com/thang.leminh.77920/' },
  { label: 'YouTube', value: '@minhthangAI', href: 'https://www.youtube.com/@minhthangAI' },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const PAPER = 'bg-[#F6F3EC]';
const CARD = 'bg-[#FCFBF8] border border-[#E6E0D4]';

function Eyebrow({ no, children }: { no?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A6F5E]">
      {no && <span className="text-[#1D4ED8]">{no} /</span>}
      {children}
    </p>
  );
}

function SerifTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-[family-name:var(--font-serif)] text-[2rem] font-semibold leading-[1.12] tracking-[-0.01em] text-[#16202B] sm:text-[2.6rem] lg:text-[3rem] ${className}`}>
      {children}
    </h2>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-[#E2DBCD] bg-white px-2 py-0.5 text-xs font-medium text-[#4B5563]">{children}</span>;
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="rounded-xl border border-dashed border-[#D9D1C1] bg-[#F6F3EC] p-3 sm:p-4">
      <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A8F7D]">Luồng xử lý</p>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="rounded-lg border border-[#E2DBCD] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1F2937] shadow-[0_1px_0_rgba(0,0,0,0.03)]">
              <span className="mr-1.5 text-[#1D4ED8]">{i + 1}</span>
              {s}
            </span>
            {i < steps.length - 1 && <span className="text-[#B8AE9C]">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function PortfolioPage() {
  const [featured, ...cases] = caseStudies;

  return (
    <div className={`${serif.variable} ${PAPER} text-[#2B3440]`}>
      {/* ============================== HERO ============================== */}
      <section className="border-b border-[#E6E0D4]">
        <div className="container-x grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-24">
          <div className="flex flex-col gap-6">
            <p className="flex items-center gap-3 text-sm text-[#7A6F5E]">
              <span className="h-px w-8 bg-[#B8AE9C]" />
              Xin chào, tôi là
            </p>
            <h1 className="font-[family-name:var(--font-serif)] text-[3rem] font-semibold leading-[0.98] tracking-[-0.02em] text-[#16202B] sm:text-[4.2rem] lg:text-[5.4rem]">
              Lê Minh
              <br />
              <span className="text-[#1D4ED8]">Thắng</span>
              <span className="text-[#C8892B]">.</span>
            </h1>
            <div>
              <p className="text-lg font-semibold text-[#16202B] sm:text-xl">Developer &amp; AI Automation Builder</p>
              <p className="mt-1 text-[#6B7280]">Python · C# · Next.js · n8n · Vibe coding</p>
            </div>
            <p className="max-w-xl text-[1.02rem] leading-relaxed text-[#4B5563] sm:text-lg">
              Tôi viết tool, chatbot và workflow giúp doanh nghiệp bớt việc tay. Trước khi code, tôi đã nhiều năm tự kinh doanh online — nên tôi làm
              automation theo cách người bán hàng cần, không phải cho đẹp demo.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#du-an"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#16202B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Xem dự án <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#lien-he"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CFC6B5] px-6 py-3.5 text-sm font-semibold text-[#16202B] transition-colors hover:border-[#16202B]"
              >
                Liên hệ với tôi
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> Hà Nội · làm việc từ xa
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Nhận dự án automation &amp; web
              </span>
            </div>
          </div>

          {/* Portrait card */}
          <figure className={`${CARD} mx-auto w-full max-w-[340px] rounded-2xl p-3 shadow-[0_20px_50px_-24px_rgba(22,32,43,0.35)] md:max-w-none`}>
            <div className="overflow-hidden rounded-xl bg-[#ECE7DC]">
              <img src="/chandung.png" alt="Lê Minh Thắng" className="aspect-[4/5] w-full object-cover object-top" />
            </div>
            <figcaption className="flex items-end justify-between gap-3 px-1 pb-1 pt-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#16202B]">Lê Minh Thắng</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#9A8F7D]">Developer · AI Automation</p>
              </div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A8F7D]">Hà Nội · GMT+7</p>
            </figcaption>
          </figure>
        </div>

        {/* Numbers */}
        <div className="border-t border-[#E6E0D4]">
          <div className="container-x grid grid-cols-2 lg:grid-cols-4">
            {numbers.map((n, i) => (
              <div
                key={n.label}
                className={`py-6 sm:py-8 ${i % 2 === 1 ? 'pl-5 border-l border-[#E6E0D4]' : 'pr-5'} ${
                  i >= 2 ? 'border-t border-[#E6E0D4] lg:border-t-0' : ''
                } lg:px-6 lg:first:pl-0 ${i > 0 ? 'lg:border-l lg:border-[#E6E0D4]' : ''}`}
              >
                <p className="font-[family-name:var(--font-serif)] text-3xl font-semibold text-[#16202B] sm:text-4xl">{n.value}</p>
                <p className="mt-1.5 text-sm leading-snug text-[#6B7280]">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WHAT I DO ============================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="lg:w-[34%] lg:shrink-0">
            <Eyebrow>Tôi làm gì</Eyebrow>
            <SerifTitle className="mt-4">Code, AI và quy trình — nối lại với nhau.</SerifTitle>
          </div>
          <div className="grid flex-1 gap-4 sm:gap-5">
            {whatIDo.map((w) => (
              <div key={w.no} className={`${CARD} grid gap-2 rounded-2xl p-5 sm:grid-cols-[3rem_1fr] sm:gap-4 sm:p-6`}>
                <span className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[#1D4ED8]">{w.no}</span>
                <div>
                  <h3 className="text-lg font-bold text-[#16202B]">{w.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[#4B5563]">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WORK ============================== */}
      <section id="du-an" className="scroll-mt-20 border-t border-[#E6E0D4] bg-[#FCFBF8] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10 sm:gap-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow no="01">Dự án chọn lọc</Eyebrow>
              <SerifTitle className="mt-4">
                Dự án thật.
                <br />
                Kết quả rõ ràng.
              </SerifTitle>
            </div>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-[#6B7280]">
              Mỗi dự án ghi rõ vấn đề, cách tôi làm và kết quả. Ảnh chụp lấy từ sản phẩm thật.
            </p>
          </div>

          {/* Video demo */}
          <div className="grid gap-6 overflow-hidden rounded-3xl bg-[#16202B] p-4 text-white sm:p-6 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-10 lg:p-8">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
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
            <div className="flex flex-col gap-4 px-1 pb-2 lg:pb-0">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                <Play className="h-3 w-3 fill-current" /> Video demo · Tiếng Việt
              </p>
              <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold leading-snug sm:text-3xl">
                Tôi tự quay lại các dự án đã làm.
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-white/70">
                Màn hình thật, thao tác thật: chatbot, tool tạo video AI, landing page chiến dịch và các workflow tự động hoá.
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Mở trên YouTube <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Featured: this website */}
          <article className={`${CARD} grid gap-6 rounded-3xl p-5 sm:p-8 lg:grid-cols-[1fr_1fr] lg:gap-10`}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">{featured.label}</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">{featured.status}</span>
              </div>
              <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold leading-snug text-[#16202B] sm:text-[2rem]">
                {featured.title}
              </h3>
              <p className="text-sm italic text-[#7A6F5E]">{featured.context}</p>
              <p className="text-[0.95rem] leading-relaxed text-[#4B5563]">{featured.solution}</p>
              <p className="border-l-2 border-[#1D4ED8] pl-4 text-[0.95rem] font-medium leading-relaxed text-[#16202B]">{featured.result}</p>
            </div>
            <div className="flex flex-col gap-4">
              {/* Architecture sketch */}
              <div className="rounded-2xl border border-[#E2DBCD] bg-[#F6F3EC] p-4 sm:p-5">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A8F7D]">Kiến trúc</p>
                <div className="grid gap-3 text-xs font-semibold text-[#1F2937] sm:text-[0.8rem]">
                  <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">Website Next.js</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#1D4ED8]/30 bg-blue-50 px-2 py-2.5 text-center text-[#1D4ED8]">API FastAPI</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">PostgreSQL</span>
                  </div>
                  <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">Chatbot trên web</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#C8892B]/40 bg-amber-50 px-2 py-2.5 text-center text-[#9A5B0B]">Webhook n8n</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">LLM</span>
                  </div>
                  <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">Trang admin</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">Gói update .zip</span>
                    <span className="text-[#B8AE9C]">→</span>
                    <span className="rounded-lg border border-[#E2DBCD] bg-white px-2 py-2.5 text-center">VPS tự cập nhật</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {featured.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          </article>

          {/* Case studies */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {cases.map((c, idx) => (
              <article key={c.id} className={`${CARD} overflow-hidden rounded-3xl`}>
                <div className={`grid lg:grid-cols-2 ${idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  {/* Images */}
                  <div className="border-b border-[#E6E0D4] bg-[#EFEBE2] p-3 sm:p-4 lg:border-b-0">
                    <div className="grid gap-2 sm:gap-3">
                      <a href={c.images[0]} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-[#E2DBCD] bg-white">
                        <img src={c.images[0]} alt={`${c.title} - ảnh chính`} loading="lazy" className="aspect-[16/10] w-full object-contain" />
                      </a>
                      {c.images.length > 1 && (
                        <div className={`grid gap-2 sm:gap-3 ${c.images.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                          {c.images.slice(1, 3).map((img, i) => (
                            <a key={img} href={img} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-[#E2DBCD] bg-white">
                              <img src={img} alt={`${c.title} - ảnh ${i + 2}`} loading="lazy" className="aspect-[16/10] w-full object-contain" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-4 p-5 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">{c.label}</span>
                      <span className="rounded-full bg-[#F1EDE4] px-2 py-0.5 text-[11px] font-semibold text-[#6B5E48]">{c.status}</span>
                    </div>
                    <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold leading-snug text-[#16202B] sm:text-[1.75rem]">{c.title}</h3>
                    <p className="text-sm italic text-[#7A6F5E]">{c.context}</p>

                    <dl className="grid gap-3 text-[0.93rem] leading-relaxed">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A8F7D]">Vấn đề</dt>
                        <dd className="mt-1 text-[#4B5563]">{c.problem}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A8F7D]">Cách tôi làm</dt>
                        <dd className="mt-1 text-[#4B5563]">{c.solution}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A8F7D]">Kết quả</dt>
                        <dd className="mt-1 font-medium text-[#16202B]">{c.result}</dd>
                      </div>
                    </dl>

                    <Flow steps={c.flow} />

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {c.stack.map((s) => (
                          <Tag key={s}>{s}</Tag>
                        ))}
                      </div>
                      {c.link && (
                        <Link href={c.link.href} className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline">
                          {c.link.text} <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* More work */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-[#16202B] sm:text-3xl">Những việc khác tôi đã làm</h3>
              <p className="text-sm text-[#6B7280]">Rút từ công việc tại PLT C&amp;P, GuHappy và các dự án tự do.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {moreWork.map((g) => (
                <div key={g.group} className="rounded-2xl border border-[#E6E0D4] bg-white/60 p-5">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">{g.group}</p>
                  <ul className="flex flex-col divide-y divide-[#EEE8DD]">
                    {g.items.map((it) => (
                      <li key={it.title} className="py-2.5 first:pt-0 last:pb-0">
                        <p className="text-sm leading-snug text-[#1F2937]">{it.title}</p>
                        <p className="mt-1 text-[11px] text-[#9A8F7D]">{it.tags.join(' · ')}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== TOOLKIT ============================== */}
      <section className="border-t border-[#E6E0D4] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10">
          <div className="max-w-2xl">
            <Eyebrow no="02">Bộ công cụ</Eyebrow>
            <SerifTitle className="mt-4">Những thứ tôi dùng hằng ngày.</SerifTitle>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#6B7280]">
              Chữ đậm là công cụ tôi dùng gần như mỗi ngày. Phần còn lại là những thứ tôi đã làm việc cùng trong dự án.
            </p>
          </div>
          <div className="grid border-t border-[#E6E0D4] sm:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((t, i) => (
              <div
                key={t.title}
                className={`border-b border-[#E6E0D4] py-5 sm:px-5 ${i % 2 === 1 ? 'sm:border-l' : ''} lg:border-l-0 ${
                  i % 3 !== 0 ? 'lg:border-l' : ''
                } ${i % 3 === 0 ? 'lg:pl-0' : ''} ${i % 2 === 0 ? 'sm:pl-0' : ''}`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A8F7D]">{t.title}</p>
                <p className="mt-2.5 leading-relaxed">
                  {t.daily.map((d) => (
                    <span key={d} className="mr-3 inline-block font-semibold text-[#16202B]">
                      {d}
                    </span>
                  ))}
                  {t.also.map((d) => (
                    <span key={d} className="mr-3 inline-block text-[#6B7280]">
                      {d}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <p className="text-sm text-[#6B7280]">Tiếng Anh: TOEIC 600 — đọc tài liệu kỹ thuật thường xuyên, từng làm việc nhiều với thị trường Mỹ, Canada.</p>
        </div>
      </section>

      {/* ============================== EXPERIENCE ============================== */}
      <section id="kinh-nghiem" className="scroll-mt-20 border-t border-[#E6E0D4] bg-[#FCFBF8] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="lg:w-[34%] lg:shrink-0">
            <Eyebrow no="03">Kinh nghiệm</Eyebrow>
            <SerifTitle className="mt-4">Từ bán hàng online đến dẫn dắt AI Automation.</SerifTitle>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#6B7280]">
              Tôi tốt nghiệp Tài chính – Ngân hàng, đi làm marketing, tự kinh doanh, rồi tự học code để giải quyết chính những việc lặp đi lặp lại của mình.
            </p>
          </div>
          <ol className="flex-1 border-t border-[#E6E0D4]">
            {experience.map((e) => (
              <li key={e.period} className="grid gap-2 border-b border-[#E6E0D4] py-6 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#7A6F5E] sm:items-start">
                  {e.current && <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 sm:mt-1.5" />}
                  {e.period}
                </p>
                <div>
                  <h3 className="text-lg font-bold text-[#16202B]">{e.role}</h3>
                  <p className="text-[0.95rem] text-[#1D4ED8]">{e.company}</p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.93rem] leading-relaxed text-[#4B5563]">
                        <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-[#B8AE9C]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================== EDUCATION ============================== */}
      <section id="hoc-van" className="scroll-mt-20 border-t border-[#E6E0D4] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10">
          <div className="max-w-2xl">
            <Eyebrow no="04">Học vấn &amp; chứng chỉ</Eyebrow>
            <SerifTitle className="mt-4">Vẫn đang học, mỗi năm một khóa.</SerifTitle>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* AI in Action spans full width */}
            {credentials.map((c, idx) => (
              <article key={c.title} className={`${CARD} flex flex-col overflow-hidden rounded-3xl ${idx === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.5fr]' : ''}`}>
                <div className="flex flex-col gap-3 p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#7A6F5E]">{c.date}</span>
                    {c.pending ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                        <Clock3 className="h-3 w-3" /> Chờ nhận chứng chỉ
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">Đã có chứng chỉ</span>
                    )}
                  </div>
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold leading-snug text-[#16202B] sm:text-2xl">{c.title}</h3>
                  <p className="font-medium text-[#1D4ED8]">{c.org}</p>
                  <p className="text-[0.93rem] text-[#4B5563]">{c.note}</p>
                </div>
                <div className={`mt-auto bg-[#EFEBE2] p-3 sm:p-4 ${idx === 0 ? 'grid grid-cols-2 gap-2 sm:gap-3' : ''}`}>
                  {c.images.map((img, i) => (
                    <a
                      key={img.src}
                      href={img.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block overflow-hidden rounded-xl border border-[#E2DBCD] bg-white ${idx === 0 && i === 0 ? 'col-span-2' : ''}`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className={`w-full transition-transform duration-500 hover:scale-[1.02] ${
                          idx === 0 ? (i === 0 ? 'aspect-[16/8] object-cover' : 'aspect-[4/3] object-cover') : 'aspect-[4/3] object-contain'
                        }`}
                      />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-1 border-t border-[#E6E0D4] pt-6 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#16202B]">Học viện Tài chính</h3>
              <p className="text-[0.95rem] text-[#4B5563]">Cử nhân Tài chính – Ngân hàng, hệ chính quy</p>
            </div>
            <p className="text-sm font-semibold text-[#7A6F5E]">2014 – 2018</p>
          </div>
        </div>
      </section>

      {/* ============================== ABOUT ============================== */}
      <section className="border-t border-[#E6E0D4] bg-[#FCFBF8] py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/running/606021950_3365055273658499_3260152019478319128_n.jpg"
              alt="Lê Minh Thắng chạy bộ"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
            <img
              src="/portfolio/ai-in-action-hoc-vien.jpg"
              alt="Lê Minh Thắng tại AI in Action"
              loading="lazy"
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <Eyebrow no="05">Người đứng sau</Eyebrow>
            <SerifTitle>
              Một người bán hàng
              <br />
              <span className="italic text-[#1D4ED8]">học code để bớt việc.</span>
            </SerifTitle>
            <div className="flex flex-col gap-4 text-[1rem] leading-relaxed text-[#4B5563]">
              <p>
                Tôi bắt đầu từ chạy quảng cáo và bán hàng online. Đơn nhiều thì việc tay cũng nhiều, nên tôi tự học Python, C# để viết tool cho chính mình —
                rồi bán lại những tool đó cho người khác.
              </p>
              <p>
                Bây giờ tôi dùng AI để code nhanh hơn và dựng chatbot, workflow cho doanh nghiệp. Cách nghĩ vẫn như cũ: việc nào lặp lại thì tự động
                hoá, và phải chạy được ngoài đời thật chứ không chỉ trong bản demo.
              </p>
              <p>
                Ngoài giờ làm, tôi chạy bộ (21 km trong khoảng 2 giờ 20 phút), đá bóng và đọc sách.{' '}
                <Link href="/gioi-thieu" className="font-semibold text-[#1D4ED8] underline decoration-[#1D4ED8]/30 underline-offset-4 hover:decoration-[#1D4ED8]">
                  Đọc thêm về tôi
                </Link>
              </p>
            </div>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[
                ['Chạy được trước', 'Làm bản chạy thật sớm, rồi mới tối ưu.'],
                ['Tự động cái lặp lại', 'Làm tay 3 lần là đáng viết tool.'],
                ['Bàn giao được', 'Người khác vận hành được mà không cần tôi.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-[#E6E0D4] bg-white/70 p-4">
                  <p className="text-sm font-bold text-[#16202B]">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== CONTACT ============================== */}
      <section id="lien-he" className="scroll-mt-20 bg-[#16202B] py-16 text-white sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">06 / Liên hệ</p>
            <h2 className="font-[family-name:var(--font-serif)] text-[2.2rem] font-semibold leading-[1.1] sm:text-5xl lg:text-[3.6rem]">
              Bạn đang muốn tự động hoá
              <span className="italic text-[#93B4FF]"> việc gì?</span>
            </h2>
            <p className="max-w-xl text-white/70">
              Kể tôi nghe quy trình hiện tại và chỗ đang tốn thời gian nhất. Tôi sẽ nói thẳng phần nào nên làm bằng AI, phần nào không cần.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#dat-lich-meet"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#16202B] transition-colors hover:bg-[#DCE6FF]"
              >
                Đặt lịch trao đổi <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">{c.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[#93B4FF]">
                    {c.value} <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
