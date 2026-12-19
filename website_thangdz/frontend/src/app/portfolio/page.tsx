// frontend/src/app/portfolio/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock3, MapPin, Play } from 'lucide-react';

const mono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Portfolio | Lê Minh Thắng — Developer, AI Automation & AI Agent',
  description:
    'Lê Minh Thắng (ThangDz): lập trình viên Python, C#, Next.js, FastAPI; xây AI Agent, workflow n8n và giải pháp chuyển đổi số cho doanh nghiệp. Dự án thực tế, kinh nghiệm và chứng chỉ MindX, T3H, AI in Action (VinUni & Vingroup).',
};

const YOUTUBE_ID = 's-F03IyzzNs';

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */
// ink #0F172A · body #475569 · muted #64748B · line #E2E8F0
// accent blue #2563EB / #1D4ED8 / #3B82F6 · surface #F8FAFC · deep blue #1E3A8A

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const numbers = [
  { value: '4+ năm', label: 'lập trình tool automation bằng Python, C#' },
  { value: '10+', label: 'tool đa luồng tự viết và đã thương mại hoá' },
  { value: '20+', label: 'công cụ AI, automation dùng trong dự án thật' },
  { value: '3', label: 'chương trình đào tạo lập trình & AI đã hoàn thành' },
];

const pillars = [
  {
    no: '01',
    title: 'Lập trình full-stack',
    desc: 'Python, C#, JavaScript/TypeScript. Web với Next.js + FastAPI + PostgreSQL, backend .NET, tool đa luồng cho web, Android, iOS. Dùng Claude Code, Codex, Antigravity để code nhanh hơn — nhưng vẫn tự đọc, sửa và chịu trách nhiệm từng dòng.',
    tags: ['Python', 'C# / .NET', 'Next.js', 'FastAPI', 'PostgreSQL'],
  },
  {
    no: '02',
    title: 'AI Automation',
    desc: 'Workflow n8n / Make nối LLM với Google Sheet, Gmail, Facebook, YouTube, Telegram. Tự động tạo nội dung, ảnh, video AI và đăng đa kênh; self-host n8n trên VPS để doanh nghiệp tự làm chủ dữ liệu.',
    tags: ['n8n', 'Make', 'OpenAI / Claude API', 'Webhook', 'Self-host'],
  },
  {
    no: '03',
    title: 'AI Agent & Chatbot',
    desc: 'Chatbot AI tư vấn, chốt đơn, tra cứu nội bộ trên Fanpage, Zalo, Telegram, Larksuite. Nghiên cứu và triển khai Hermes Agent, OpenClaw, Claude cho các tác vụ nhiều bước có dùng công cụ.',
    tags: ['Hermes Agent', 'OpenClaw', 'Claude', 'RAG', 'Handoff người thật'],
  },
  {
    no: '04',
    title: 'Chuyển đổi số bằng low-code',
    desc: 'Việc cần nhanh thì không code lại từ đầu: WordPress, Ladipage cho web và landing page, GPM Login cho vận hành đa tài khoản, Supabase cho dữ liệu. Chọn công cụ vừa đủ để doanh nghiệp dùng được ngay.',
    tags: ['WordPress', 'Ladipage', 'GPM', 'Supabase', 'Larksuite'],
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
    title: 'thangdz.com — website, API và trang quản trị riêng',
    context: 'Dự án cá nhân, tự làm từ thiết kế dữ liệu đến khi chạy trên VPS.',
    problem: 'Cần một hệ thống giới thiệu dịch vụ, nhận đặt lịch, đăng bài, có chatbot AI trả lời khách và tự cập nhật được mà không phải SSH vào server.',
    solution:
      'Frontend Next.js + Tailwind, backend FastAPI + PostgreSQL (SQLAlchemy, Alembic, JWT). Trang quản trị là một app Next.js riêng. Chatbot gọi sang webhook n8n để xử lý bằng LLM. Bản phát hành đóng gói thành file zip; trang admin bấm “Cập nhật” là server tự tải, giải nén và chạy script.',
    result: 'Chính là website bạn đang xem — cập nhật tính năng hằng tuần bằng một nút bấm.',
    flow: ['Next.js', 'FastAPI', 'PostgreSQL', 'n8n + LLM', 'Updater 1 chạm'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL', 'n8n', 'VPS'],
    images: [],
    link: { href: '/', text: 'Về trang chủ' },
  },
  {
    id: 'tool-video',
    label: 'Python · Đa luồng · AI video',
    status: 'Đã bàn giao',
    title: 'Tool tạo video AI hàng loạt, cấp quyền bằng license key',
    context: 'Dự án làm tại PLT C&P.',
    problem: 'Tạo video AI bằng tay rất chậm, khó giữ nhân vật đồng nhất giữa các cảnh và không kiểm soát được ai đang dùng tool.',
    solution:
      'Hai chế độ: clone cấu trúc ý tưởng từ video YouTube hoặc tự viết prompt. Tool tách kịch bản thành nhiều cảnh, tạo ảnh tham chiếu nhân vật, rồi điều khiển nhiều profile GPM Login chạy song song. Quyền dùng quản lý bằng license key.',
    result: 'Chạy tối đa 10 profile cùng lúc, sinh video nhiều cảnh liên tiếp với nhân vật đồng nhất.',
    flow: ['Ý tưởng / link YouTube', 'Tách cảnh', 'Ảnh tham chiếu', '10 luồng GPM', 'Video hoàn chỉnh'],
    stack: ['Python', 'Multithreading', 'GPM Login', 'Veo 3', 'License key'],
    images: [
      '/projects/tool-tao-video-ai-license/Screenshot 2026-07-27 143107.jpg',
      '/projects/tool-tao-video-ai-license/1780469536648_4963380632694993418_g2995491990555634809_de9b3c71a45ecb0c979912fb4300ee7a.jpg',
      '/projects/tool-tao-video-ai-license/1780911881050_2006139903069641532_g2995491990555634809_b544e937c709a26a1c434e02003ff12c.jpg',
    ],
  },
  {
    id: 'gwr',
    label: 'AI Agent · CSKH',
    status: 'Đã bàn giao',
    title: 'AI Agent chăm sóc khách hàng & hỗ trợ sale cho GWR',
    context: 'Dự án chuyển đổi số cho khách hàng doanh nghiệp.',
    problem: 'Fanpage nhiều tin nhắn, sale trả lời không kịp; khi sale vào thì bot và người trả lời chồng lên nhau.',
    solution: 'Agent AI tư vấn và chốt đơn trên Fanpage, tự dừng khi nhân viên sale nhảy vào hội thoại. Thêm một bot nội bộ để sale tra tồn kho và thông tin sản phẩm.',
    result: 'Bot lo phần đầu phễu, sale tiếp quản đúng lúc và có sẵn dữ liệu để trả lời nhanh.',
    flow: ['Khách nhắn Fanpage', 'AI tư vấn', 'Sale tham gia', 'Bot tự dừng', 'Tra tồn kho nội bộ'],
    stack: ['Facebook Graph API', 'LLM', 'n8n', 'Human handoff', 'Bot nội bộ'],
    images: [
      '/projects/chatbot-GWR/1784617351400_4963380632694993418_g2995491990555634809_5d9e7412378892c1c2ea1146df8bb30b.jpg',
      '/projects/chatbot-GWR/1784617356164_4963380632694993418_g2995491990555634809_247ff050fcf13ae75280e28c7bd643df.jpg',
    ],
  },
  {
    id: 'guhappy',
    label: 'Chatbot · Thanh toán tự động',
    status: 'Đang vận hành',
    title: 'Chatbot tự động thanh toán & giao hàng số',
    context: 'Hệ thống cho cửa hàng tài nguyên số GuHappy.',
    problem: 'Mỗi đơn phải tự gửi QR, chờ tiền về rồi mới giao code — đơn đến cả đêm nên dễ sót và chậm.',
    solution: 'Bot nhận yêu cầu, gửi QR thanh toán, đọc email biến động số dư từ Gmail để đối chiếu; khớp tiền là tự giao code / tài khoản cho khách.',
    result: 'Toàn bộ luồng hỏi mua → thanh toán → giao hàng chạy 24/7 không cần người.',
    flow: ['Khách hỏi mua', 'Gửi QR', 'Đọc Gmail ngân hàng', 'Khớp tiền', 'Giao code'],
    stack: ['Chatbot', 'Gmail API', 'QR thanh toán', 'Đối soát tự động'],
    images: [
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 110959.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111014.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111617.jpg',
    ],
  },
  {
    id: 'nguoi-thu-5',
    label: 'Landing page · AI video',
    status: 'Đã chạy chiến dịch',
    title: 'Landing page AI “Bạn là người thứ 5”',
    context: 'Chiến dịch của Betagen với Khoai Lang Thang và Quang Hùng MasterD, hợp tác cùng WIN WIN.',
    problem: 'Chiến dịch cần một trải nghiệm để khán giả tự tham gia và chia sẻ, không chỉ xem quảng cáo.',
    solution: 'Người xem tải ảnh chân dung lên, hệ thống AI tạo video mới đưa họ vào làm người thứ 5 cùng 4 nhân vật trong video gốc.',
    result: 'Mỗi người nhận một video riêng có mặt mình — lý do tự nhiên để họ đăng lại lên mạng xã hội.',
    flow: ['Tải ảnh lên', 'AI xử lý khuôn mặt', 'Ghép vào video gốc', 'Trả video cá nhân'],
    stack: ['Landing page', 'AI video', 'Xử lý ảnh'],
    images: [
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113224.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113245.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113419.jpg',
    ],
  },
];

const moreWork: { group: string; items: { title: string; tags: string[] }[] }[] = [
  {
    group: 'AI Agent & Chatbot',
    items: [
      { title: 'Chatbot tra cứu nội bộ trên Larksuite, Zalo, Telegram', tags: ['n8n', 'LLM'] },
      { title: 'Chatbot AI chạy theo kịch bản tư vấn', tags: ['AI Agent'] },
      { title: 'Bot Telegram tự động xử lý giao dịch code', tags: ['Telegram API'] },
      { title: 'Triển khai Hermes Agent, OpenClaw cho tác vụ nhiều bước', tags: ['AI Agent'] },
    ],
  },
  {
    group: 'Workflow n8n',
    items: [
      { title: 'Hệ thống content AI: viết bài → duyệt → tự đăng', tags: ['n8n', 'LLM'] },
      { title: 'Tạo video AI bằng Sora 2 và đăng Reels Facebook', tags: ['n8n', 'Sora 2'] },
      { title: 'Đăng bài nhiều ảnh lên Page từ Google Sheet, Drive', tags: ['n8n', 'Google API'] },
      { title: 'Form đánh giá → lọc → Google Sheet → gửi email', tags: ['n8n', 'Sheets'] },
    ],
  },
  {
    group: 'Lập trình tool',
    items: [
      { title: 'Automation web với Playwright, Selenium, Request API', tags: ['Python'] },
      { title: 'Automation Android (uiautomator2) và iPhone (AutoTouch)', tags: ['Python'] },
      { title: 'Crawl dữ liệu với Scrapy, BeautifulSoup', tags: ['Python'] },
      { title: 'Tool đa luồng chạy trên GPM, GoLogin, GemLogin', tags: ['C#', 'Python'] },
    ],
  },
  {
    group: 'Web & low-code',
    items: [
      { title: 'Website plttechhub.com cho PLT C&P', tags: ['Vibe coding'] },
      { title: 'Website WordPress theo yêu cầu doanh nghiệp', tags: ['WordPress'] },
      { title: 'Landing page chiến dịch, thu lead', tags: ['Ladipage'] },
      { title: 'Self-host n8n, Supabase và deploy lên VPS', tags: ['DevOps'] },
    ],
  },
];

const toolkit: { title: string; daily: string[]; also: string[] }[] = [
  { title: 'Ngôn ngữ & framework', daily: ['Python', 'C#', 'TypeScript', 'Next.js', 'FastAPI'], also: ['React', '.NET', 'HTML/CSS', 'SQL'] },
  { title: 'AI coding', daily: ['Claude Code', 'Codex', 'Antigravity'], also: ['Cursor', 'Copilot', 'ChatGPT', 'Gemini'] },
  { title: 'AI Automation & Agent', daily: ['n8n', 'Claude', 'Hermes Agent', 'OpenClaw'], also: ['Make', 'OpenAI API', 'Sora 2', 'Veo 3'] },
  { title: 'Automation & scraping', daily: ['Playwright', 'Request API'], also: ['Selenium', 'Scrapy', 'uiautomator2', 'AutoTouch'] },
  { title: 'Hạ tầng & dữ liệu', daily: ['VPS', 'PostgreSQL', 'Supabase'], also: ['Docker', 'MySQL', 'SQL Server', 'Termius', 'WinSCP'] },
  { title: 'Low-code', daily: ['WordPress', 'Ladipage', 'GPM Login'], also: ['GoLogin', 'GenLogin', 'Larksuite'] },
];

type Experience = {
  period: string;
  role: string;
  company: string;
  current?: boolean;
  result?: string;
  subRoles?: { period: string; title: string }[];
  points?: string[];
  groups?: { title: string; points: string[] }[];
  tags?: string[];
};

const experience: Experience[] = [
  {
    period: '02/2026 – 12/2026',
    role: 'Leader AI Automation & Chuyển đổi số',
    company: 'Công ty Cổ phần PLT C&P',
    current: true,
    result:
      'Nhiều chatbot AI trên Fanpage, Zalo, Telegram, Larksuite; tool video AI chạy 10 luồng GPM; landing page AI “Bạn là người thứ 5” cho chiến dịch Betagen.',
    points: [
      'Vibe coding web và ứng dụng nội bộ với Claude Code, Codex, Antigravity; dựng website plttechhub.com.',
      'Xây workflow n8n cho chatbot AI, tạo ảnh/video AI, tự đăng bài YouTube, Facebook, Telegram.',
      'Nghiên cứu, triển khai AI Agent (Hermes Agent, OpenClaw, Claude) cho tác vụ vận hành.',
      'Chuyển đổi số nhanh bằng WordPress, Ladipage, GPM; self-host n8n, Supabase, deploy lên VPS.',
    ],
    tags: ['n8n', 'Claude Code', 'Hermes Agent', 'OpenClaw', 'Supabase', 'VPS'],
  },
  {
    period: '06/2022 – 02/2026',
    role: 'Lập trình viên tool automation',
    company: 'Freelance',
    result: 'Hơn 10 tool đa luồng đã thương mại hoá, có thu nhập từ bán tool.',
    points: [
      'Tool đa luồng cho web (Playwright, Selenium, Request API), Android (uiautomator2), iPhone (AutoTouch).',
      'Crawl dữ liệu với Scrapy, BeautifulSoup; làm việc với MySQL, PostgreSQL, SQL Server.',
      'Kết hợp n8n, Make với Python và API AI để tự động hoá sản xuất nội dung.',
      'Chatbot bán hàng, bot Telegram, đối soát thanh toán tự động cho cửa hàng online.',
    ],
    tags: ['Python', 'C#', 'Playwright', 'Selenium', 'Scrapy', 'Make'],
  },
  {
    period: '01/2018 – 05/2025',
    role: 'Marketing, Quảng cáo & Thương mại điện tử',
    company: 'GuHappy · Edumall · CIVI',
    subRoles: [
      { period: '04/2019 – 05/2025', title: 'Chủ hộ kinh doanh TMĐT — GuHappy' },
      { period: '07/2018 – 04/2019', title: 'Chuyên viên Marketing — Edumall' },
      { period: '01/2018 – 06/2018', title: 'Nhân viên quảng cáo Facebook — CIVI' },
    ],
    result:
      'Tự vận hành trọn vòng bán hàng online: từ tạo tài khoản quảng cáo, làm nội dung, chạy ads đến bán và chăm sóc đơn trên các sàn.',
    groups: [
      {
        title: 'Chạy quảng cáo Facebook & TikTok',
        points: [
          'Chuyên chạy Facebook Ads và TikTok Ads cho nhiều ngành hàng: đồ gia dụng, mỹ phẩm, thực phẩm chức năng, khoá học, quán ăn.',
          'Lên chiến dịch, chọn tệp khách hàng, test nhiều mẫu quảng cáo rồi giữ lại mẫu hiệu quả để tối ưu chi phí trên mỗi đơn.',
          'Tạo và quản lý tài khoản quảng cáo, Business Manager (BM), fanpage; phân quyền và theo dõi ngân sách.',
        ],
      },
      {
        title: 'Vận hành sàn thương mại điện tử',
        points: [
          'Bán hàng trên Shopee, Lazada, TikTok Shop (đồ gia dụng, mỹ phẩm, thực phẩm chức năng): đăng sản phẩm, viết tiêu đề và mô tả, làm ảnh sản phẩm.',
          'Chạy chương trình khuyến mãi, mã giảm giá; xử lý đơn hàng, đóng gói, theo dõi vận chuyển và chăm sóc khách.',
          'Bán thêm qua Facebook, Zalo và landing page bán hàng.',
        ],
      },
      {
        title: 'Xây kênh & sản xuất nội dung',
        points: [
          'Xây kênh TikTok, YouTube; lên ý tưởng và kịch bản video ngắn.',
          'Viết content để chạy quảng cáo: tiêu đề, nội dung bài đăng, kịch bản video bán hàng.',
          'Edit video, chỉnh sửa hình ảnh cho quảng cáo và kênh bằng CapCut, Camtasia, Canva.',
        ],
      },
    ],
    tags: ['Facebook Ads', 'TikTok Ads', 'Business Manager', 'Shopee', 'Lazada', 'TikTok Shop', 'YouTube', 'CapCut', 'Camtasia', 'Canva'],
  },
];

type Credential = {
  title: string;
  org: string;
  date: string;
  status: 'done' | 'pending';
  program: string;
  result: string;
  learned: string[];
  images: { src: string; alt: string }[];
};

const credentials: Credential[] = [
  {
    title: 'AI in Action — Đào tạo Nhân tài AI thực chiến',
    org: 'VinUniversity × Tập đoàn Vingroup',
    date: '2026',
    status: 'pending',
    program: 'Chương trình đào tạo AI thực chiến',
    result: 'Đã hoàn thành, đang chờ nhận chứng chỉ',
    learned: ['Ứng dụng LLM & AI Agent', 'Xây sản phẩm AI theo bài toán thật', 'Lab và hackathon theo nhóm'],
    images: [
      { src: '/portfolio/ai-in-action-le-khai-giang.jpg', alt: 'Lễ khai giảng chương trình AI in Action' },
      { src: '/portfolio/ai-in-action-hoc-vien.jpg', alt: 'Lê Minh Thắng tại chương trình AI in Action' },
      { src: '/portfolio/ai-in-action-the-hoc-vien.jpg', alt: 'Thẻ học viên AI in Action - VinUniversity' },
    ],
  },
  {
    title: 'Backend Developer .NET',
    org: 'Viện Công nghệ Thông tin T3H',
    date: '10/2025',
    status: 'done',
    program: 'Khóa đào tạo Backend .NET · 3 tháng',
    result: 'Xếp loại Khá',
    learned: ['C# / ASP.NET Core', 'Thiết kế REST API', 'SQL Server & Entity Framework'],
    images: [{ src: '/portfolio/chung-chi-t3h-backend-dotnet.jpg', alt: 'Chứng nhận Backend .NET - T3H' }],
  },
  {
    title: 'Code Intensive — Lập trình Fullstack',
    org: 'MindX Technology School',
    date: '11/2023',
    status: 'done',
    program: 'Khóa Fullstack Web Development',
    result: 'Hoàn thành, có chứng chỉ',
    learned: ['HTML, CSS, JavaScript', 'React', 'Node.js & cơ sở dữ liệu'],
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

const CARD = 'bg-white border border-[#E2E8F0]';
const MONO = 'font-[family-name:var(--font-mono)]';

function Eyebrow({ no, children, dark = false }: { no?: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`${MONO} flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] ${dark ? 'text-blue-100' : 'text-[#64748B]'}`}>
      {no && <span className={dark ? 'text-[#93C5FD]' : 'text-[#1D4ED8]'}>{no} /</span>}
      {children}
    </p>
  );
}

function Title({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[2.3rem] lg:text-[2.6rem] ${className}`}>
      {children}
    </h2>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className={`${MONO} rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#334155]`}>{children}</span>
  );
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:p-4">
      <p className={`${MONO} mb-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#94A3B8]`}>Luồng xử lý</p>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E293B]">
              <span className={`${MONO} mr-1.5 text-[#1D4ED8]`}>{i + 1}</span>
              {s}
            </span>
            {i < steps.length - 1 && <span className="text-[#CBD5E1]">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-[#E2E8F0] py-3 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <dt className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] sm:pt-0.5`}>{label}</dt>
      <dd className="text-[0.95rem] leading-relaxed text-[#1E293B]">{children}</dd>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function PortfolioPage() {
  const [featured, ...cases] = caseStudies;

  return (
    <div className={`${mono.variable} bg-[#F8FAFC] text-[#475569]`}>
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(#E2E8F0_1px,transparent_1px),linear-gradient(90deg,#E2E8F0_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(180deg,black,transparent_75%)]"
        />
        <div className="container-x relative grid items-center gap-10 py-12 sm:py-16 md:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-24">
          <div className="flex flex-col gap-6">
            <p className={`${MONO} inline-flex w-fit items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
              Developer · AI Automation · AI Agent
            </p>
            <h1 className="text-[2.9rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0F172A] sm:text-[4rem] lg:text-[4.8rem]">
              Lê Minh Thắng
            </h1>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-[#475569] sm:text-lg">
              Tôi lập trình web app, tool automation và xây <strong className="font-semibold text-[#0F172A]">AI Agent</strong>,{' '}
              <strong className="font-semibold text-[#0F172A]">workflow n8n</strong> giúp doanh nghiệp chuyển đổi số — viết code khi cần kiểm soát, dùng
              low-code khi cần nhanh.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Python', 'C#', 'Next.js', 'FastAPI', 'n8n', 'Claude', 'Hermes Agent', 'OpenClaw'].map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#du-an"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8]"
              >
                Xem dự án <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#lien-he"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
              >
                Liên hệ với tôi
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> Hà Nội · làm việc từ xa
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Đang làm tại PLT C&amp;P
              </span>
            </div>
          </div>

          <figure className={`${CARD} mx-auto w-full max-w-[340px] rounded-2xl p-3 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)] md:mx-0 md:max-w-[380px] md:justify-self-end lg:max-w-[420px]`}>
            <div className="overflow-hidden rounded-xl bg-[#BFC2CD]">
              <img
                src="/chandung-vest.jpg"
                alt="Lê Minh Thắng"
                width={1000}
                height={1250}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-1 pb-1 pt-3">
              <div>
                <p className="text-sm font-bold text-[#0F172A]">Lê Minh Thắng</p>
                <p className={`${MONO} mt-0.5 text-[11px] text-[#64748B]`}>Leader AI Automation · PLT C&amp;P</p>
              </div>
              <span className={`${MONO} rounded-md bg-[#EFF6FF] px-2 py-1 text-[10px] font-semibold text-[#1D4ED8]`}>GMT+7</span>
            </figcaption>
          </figure>
        </div>

        {/* Numbers */}
        <div className="relative border-t border-[#E2E8F0]">
          <div className="container-x grid grid-cols-2 lg:grid-cols-4">
            {numbers.map((n, i) => (
              <div
                key={n.label}
                className={`py-6 sm:py-8 ${i % 2 === 1 ? 'border-l border-[#E2E8F0] pl-5' : 'pr-5'} ${
                  i >= 2 ? 'border-t border-[#E2E8F0] lg:border-t-0' : ''
                } lg:px-6 lg:first:pl-0 ${i > 0 ? 'lg:border-l lg:border-[#E2E8F0]' : ''}`}
              >
                <p className="text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">{n.value}</p>
                <p className="mt-1.5 text-sm leading-snug text-[#64748B]">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== CAPABILITIES ============================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Năng lực chính</Eyebrow>
              <Title className="mt-4">Lập trình, AI Automation và AI Agent — cho bài toán thật của doanh nghiệp.</Title>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {pillars.map((p) => (
              <div key={p.no} className={`${CARD} flex flex-col gap-3 rounded-2xl p-5 sm:p-7`}>
                <div className="flex items-center justify-between">
                  <span className={`${MONO} text-sm font-semibold text-[#1D4ED8]`}>{p.no}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">{p.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[#475569]">{p.desc}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WORK ============================== */}
      <section id="du-an" className="scroll-mt-20 border-t border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10 sm:gap-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Eyebrow no="01">Dự án chọn lọc</Eyebrow>
              <Title className="mt-4">Dự án đã chạy thật.</Title>
            </div>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-[#64748B]">
              Mỗi dự án ghi rõ vấn đề, cách tôi làm, luồng xử lý và kết quả. Ảnh chụp lấy từ sản phẩm thật.
            </p>
          </div>

          {/* Video demo */}
          <div className="grid gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB] p-4 text-white sm:p-6 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-10 lg:p-8">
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
              <p className={`${MONO} inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#93C5FD]`}>
                <Play className="h-3 w-3 fill-current" /> Video demo
              </p>
              <h3 className="text-2xl font-bold leading-snug tracking-[-0.02em] sm:text-3xl">Demo các dự án tôi đã làm.</h3>
              <p className="text-[0.95rem] leading-relaxed text-blue-50/90">
                Màn hình thật, thao tác thật: AI Agent, chatbot, tool tạo video AI và các workflow tự động hoá.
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
          <article className="grid gap-6 rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 lg:grid-cols-2 lg:gap-10">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]`}>{featured.label}</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">{featured.status}</span>
              </div>
              <h3 className="text-2xl font-bold leading-snug tracking-[-0.02em] text-[#0F172A] sm:text-[1.85rem]">{featured.title}</h3>
              <p className="text-sm text-[#64748B]">{featured.context}</p>
              <p className="text-[0.95rem] leading-relaxed text-[#475569]">{featured.solution}</p>
              <p className="border-l-2 border-[#3B82F6] pl-4 text-[0.95rem] font-medium leading-relaxed text-[#0F172A]">{featured.result}</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#1E40AF] to-[#2563EB] p-4 sm:p-5">
                <p className={`${MONO} mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-100/70`}>Kiến trúc hệ thống</p>
                <div className={`${MONO} grid gap-3 text-[11px] font-medium text-white/85 sm:text-xs`}>
                  {[
                    ['Website Next.js', 'API FastAPI', 'PostgreSQL'],
                    ['Chatbot web', 'Webhook n8n', 'LLM'],
                    ['Trang admin', 'Gói update .zip', 'VPS tự cập nhật'],
                  ].map((row) => (
                    <div key={row[0]} className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
                      {row.map((cell, i) => (
                        <span key={cell} className="contents">
                          <span
                            className={`rounded-lg border px-2 py-2.5 text-center ${
                              i === 1 ? 'border-white/50 bg-white/20 text-white' : 'border-white/20 bg-white/10'
                            }`}
                          >
                            {cell}
                          </span>
                          {i < row.length - 1 && <span className="text-white/60">→</span>}
                        </span>
                      ))}
                    </div>
                  ))}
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
                  <div className="border-b border-[#E2E8F0] bg-[#F1F5F9] p-3 sm:p-4 lg:border-b-0">
                    <div className="grid gap-2 sm:gap-3">
                      <a href={c.images[0]} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                        <img src={c.images[0]} alt={`${c.title} - ảnh chính`} loading="lazy" className="aspect-[16/10] w-full object-contain" />
                      </a>
                      {c.images.length > 1 && (
                        <div className={`grid gap-2 sm:gap-3 ${c.images.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                          {c.images.slice(1, 3).map((img, i) => (
                            <a key={img} href={img} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
                              <img src={img} alt={`${c.title} - ảnh ${i + 2}`} loading="lazy" className="aspect-[16/10] w-full object-contain" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 p-5 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]`}>{c.label}</span>
                      <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">{c.status}</span>
                    </div>
                    <h3 className="text-2xl font-bold leading-snug tracking-[-0.02em] text-[#0F172A] sm:text-[1.7rem]">{c.title}</h3>
                    <p className="text-sm text-[#64748B]">{c.context}</p>

                    <dl className="grid gap-3 text-[0.93rem] leading-relaxed">
                      {[
                        ['Vấn đề', c.problem],
                        ['Cách tôi làm', c.solution],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]`}>{k}</dt>
                          <dd className="mt-1 text-[#475569]">{v}</dd>
                        </div>
                      ))}
                      <div>
                        <dt className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]`}>Kết quả</dt>
                        <dd className="mt-1 font-medium text-[#0F172A]">{c.result}</dd>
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
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-3xl">Những việc khác tôi đã làm</h3>
              <p className="text-sm text-[#64748B]">Từ công việc tại PLT C&amp;P và các dự án freelance.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {moreWork.map((g) => (
                <div key={g.group} className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <p className={`${MONO} mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]`}>{g.group}</p>
                  <ul className="flex flex-col divide-y divide-[#E2E8F0]">
                    {g.items.map((it) => (
                      <li key={it.title} className="py-2.5 first:pt-0 last:pb-0">
                        <p className="text-sm leading-snug text-[#1E293B]">{it.title}</p>
                        <p className={`${MONO} mt-1 text-[10.5px] text-[#94A3B8]`}>{it.tags.join(' · ')}</p>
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
      <section className="border-t border-[#E2E8F0] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10">
          <div className="max-w-2xl">
            <Eyebrow no="02">Tech stack</Eyebrow>
            <Title className="mt-4">Công cụ tôi dùng để làm việc.</Title>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#64748B]">
              Chữ đậm là công cụ dùng gần như mỗi ngày; phần còn lại đã dùng trong dự án.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toolkit.map((t) => (
              <div key={t.title} className={`${CARD} rounded-2xl p-5`}>
                <p className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]`}>{t.title}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {t.daily.map((d) => (
                    <span key={d} className="rounded-md bg-[#2563EB] px-2 py-1 text-xs font-semibold text-white">
                      {d}
                    </span>
                  ))}
                  {t.also.map((d) => (
                    <span key={d} className="rounded-md border border-[#E2E8F0] px-2 py-1 text-xs text-[#475569]">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="grid gap-3 text-sm text-[#64748B] sm:grid-cols-2">
            <p className={`${CARD} rounded-xl px-4 py-3`}>
              <span className="font-semibold text-[#0F172A]">Kỹ năng bổ trợ:</span> Facebook Ads và thương mại điện tử (Shopee, Lazada, TikTok Shop).
            </p>
            <p className={`${CARD} rounded-xl px-4 py-3`}>
              <span className="font-semibold text-[#0F172A]">Tiếng Anh:</span> TOEIC 600 — đọc tài liệu kỹ thuật hằng ngày.
            </p>
          </div>
        </div>
      </section>

      {/* ============================== EXPERIENCE ============================== */}
      <section id="kinh-nghiem" className="scroll-mt-20 border-t border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:w-[32%] lg:shrink-0 lg:self-start">
            <Eyebrow no="03">Kinh nghiệm</Eyebrow>
            <Title className="mt-4">Từ viết tool automation đến dẫn dắt AI cho doanh nghiệp.</Title>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-[#64748B]">
              Hơn 4 năm lập trình tool và tự động hoá, hiện phụ trách AI Automation &amp; chuyển đổi số tại PLT C&amp;P.
              Từ 2018 đã làm marketing, quảng cáo và bán hàng online.
            </p>
            {/* Ảnh chân dung sơ mi xanh */}
            <div className="relative mx-auto mt-8 flex w-full max-w-[380px] items-end overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 px-6 pt-10 lg:max-w-none">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
              <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-sky-300/20" />
              <div className="absolute left-5 top-5 z-10 flex flex-col gap-1 text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">Lê Minh Thắng</span>
                <span className="text-sm font-bold">Leader AI Automation</span>
              </div>
              <img
                src="/chandung-somi.webp"
                alt="Lê Minh Thắng mặc áo sơ mi xanh"
                width={696}
                height={897}
                loading="lazy"
                className="relative mx-auto mt-6 h-auto w-[82%] max-w-[330px] drop-shadow-2xl"
              />
            </div>
            <div className="mx-auto mt-4 grid w-full max-w-[380px] grid-cols-3 gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-3 py-4 text-center lg:max-w-none">
              <div>
                <div className="text-xl font-extrabold leading-none text-blue-700">4+</div>
                <div className="mt-1 text-[10.5px] font-medium leading-tight text-slate-500">năm lập trình tool</div>
              </div>
              <div className="border-x border-slate-200">
                <div className="text-xl font-extrabold leading-none text-blue-700">10+</div>
                <div className="mt-1 text-[10.5px] font-medium leading-tight text-slate-500">tool đã thương mại hoá</div>
              </div>
              <div>
                <div className="text-xl font-extrabold leading-none text-blue-700">20+</div>
                <div className="mt-1 text-[10.5px] font-medium leading-tight text-slate-500">công cụ AI đã dùng</div>
              </div>
            </div>
          </div>
          <ol className="flex-1 border-t border-[#E2E8F0]">
            {experience.map((e) => (
              <li key={e.period} className="grid gap-2 border-b border-[#E2E8F0] py-6 sm:grid-cols-[10.5rem_1fr] sm:gap-6">
                <p className={`${MONO} flex items-center gap-2 text-[13px] font-semibold text-[#64748B] sm:items-start`}>
                  {e.current && <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500 sm:mt-1.5" />}
                  {e.period}
                </p>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{e.role}</h3>
                  <p className="text-[0.95rem] font-medium text-[#1D4ED8]">{e.company}</p>
                  {e.subRoles && (
                    <ul className="mt-3 flex flex-col gap-1 rounded-xl bg-[#F8FAFC] px-4 py-3">
                      {e.subRoles.map((r) => (
                        <li key={r.period} className="flex flex-col text-[0.9rem] sm:flex-row sm:gap-3">
                          <span className={`${MONO} shrink-0 text-[12px] font-semibold text-[#64748B] sm:w-[9.5rem] sm:pt-0.5`}>{r.period}</span>
                          <span className="font-medium text-[#334155]">{r.title}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.result && (
                    <p className="mt-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-[0.92rem] leading-relaxed text-[#1E3A8A]">
                      <span className="font-bold">Kết quả: </span>
                      {e.result}
                    </p>
                  )}
                  {e.points && (
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-[0.93rem] leading-relaxed text-[#475569]">
                          <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.groups && (
                    <div className="mt-4 flex flex-col gap-4">
                      {e.groups.map((g) => (
                        <div key={g.title}>
                          <h4 className="text-[0.95rem] font-bold text-[#0F172A]">{g.title}</h4>
                          <ul className="mt-1.5 flex flex-col gap-1.5">
                            {g.points.map((p) => (
                              <li key={p} className="flex gap-2.5 text-[0.93rem] leading-relaxed text-[#475569]">
                                <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]" />
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  {e.tags && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {e.tags.map((t) => (
                        <span key={t} className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-[12px] font-medium text-[#475569]">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================== CREDENTIALS ============================== */}
      <section id="hoc-van" className="scroll-mt-20 border-t border-[#E2E8F0] py-16 sm:py-20 lg:py-24">
        <div className="container-x flex flex-col gap-10">
          <div className="max-w-2xl">
            <Eyebrow no="04">Chứng chỉ &amp; đào tạo</Eyebrow>
            <Title className="mt-4">Chứng chỉ lập trình và AI.</Title>
          </div>

          <div className="flex flex-col gap-6 sm:gap-8">
            {credentials.map((c, idx) => (
              <article key={c.title} className={`${CARD} overflow-hidden rounded-3xl`}>
                <div className="grid lg:grid-cols-[1fr_1.15fr]">
                  {/* Info */}
                  <div className="flex flex-col gap-4 p-5 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`${MONO} text-sm font-semibold text-[#1D4ED8]`}>{String(idx + 1).padStart(2, '0')}</span>
                      {c.status === 'pending' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                          <Clock3 className="h-3.5 w-3.5" /> Chờ nhận chứng chỉ
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <BadgeCheck className="h-3.5 w-3.5" /> Đã có chứng chỉ
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold leading-snug tracking-[-0.02em] text-[#0F172A] sm:text-[1.7rem]">{c.title}</h3>
                    <dl className="mt-1">
                      <Field label="Đơn vị">{c.org}</Field>
                      <Field label="Thời gian">{c.date}</Field>
                      <Field label="Chương trình">{c.program}</Field>
                      <Field label="Kết quả">
                        <span className="font-semibold">{c.result}</span>
                      </Field>
                      <Field label="Nội dung">
                        <span className="flex flex-wrap gap-1.5">
                          {c.learned.map((l) => (
                            <Tag key={l}>{l}</Tag>
                          ))}
                        </span>
                      </Field>
                    </dl>
                  </div>

                  {/* Images */}
                  <div className="border-t border-[#E2E8F0] bg-[#F1F5F9] p-3 sm:p-5 lg:border-l lg:border-t-0">
                    {c.images.length === 1 ? (
                      <a href={c.images[0].src} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-center">
                        <img
                          src={c.images[0].src}
                          alt={c.images[0].alt}
                          loading="lazy"
                          className="max-h-[420px] w-full rounded-xl border border-[#E2E8F0] bg-white object-contain shadow-sm"
                        />
                      </a>
                    ) : (
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {c.images.map((img, i) => (
                          <a
                            key={img.src}
                            href={img.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block overflow-hidden rounded-xl border border-[#E2E8F0] bg-white ${i === 0 ? 'col-span-2' : ''}`}
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className={`w-full object-cover ${i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}
                            />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className={`${CARD} flex flex-col gap-1 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8`}>
            <div>
              <h3 className="text-base font-bold text-[#0F172A]">Học viện Tài chính</h3>
              <p className="text-sm text-[#64748B]">Cử nhân hệ chính quy</p>
            </div>
            <p className={`${MONO} text-[13px] font-semibold text-[#64748B]`}>2014 – 2018</p>
          </div>
        </div>
      </section>

      {/* ============================== ABOUT ============================== */}
      <section className="border-t border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24">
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
            <Eyebrow no="05">Cách tôi làm việc</Eyebrow>
            <Title>
              Viết code để doanh nghiệp <span className="text-[#1D4ED8]">bớt việc tay.</span>
            </Title>
            <div className="flex flex-col gap-4 text-[1rem] leading-relaxed text-[#475569]">
              <p>
                Tôi tự học lập trình từ Python, C#, rồi học bài bản Fullstack ở MindX, Backend .NET ở T3H và AI thực chiến ở VinUni. Việc tôi thích nhất là
                biến một quy trình làm tay thành hệ thống tự chạy.
              </p>
              <p>
                Bây giờ tôi dùng AI để code nhanh hơn, và xây AI Agent, workflow n8n gắn vào đúng công cụ doanh nghiệp đang dùng. Tiêu chí của tôi: chạy
                được ngoài đời thật, không chỉ trong bản demo.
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
                ['Bàn giao được', 'Có tài liệu, người khác vận hành được.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="text-sm font-bold text-[#0F172A]">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== CONTACT ============================== */}
      <section id="lien-he" className="scroll-mt-20 bg-gradient-to-br from-[#1E3A8A] via-[#1D4ED8] to-[#2563EB] py-16 text-white sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <div className="flex flex-col gap-5">
            <Eyebrow no="06" dark>
              Liên hệ
            </Eyebrow>
            <h2 className="text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]">
              Muốn trao đổi về <span className="text-[#BFDBFE]">AI &amp; automation?</span>
            </h2>
            <p className="max-w-xl text-blue-50/90">
              Tôi luôn vui khi được kết nối với người cùng quan tâm đến lập trình, AI Agent và tự động hoá. Nhắn cho tôi qua các kênh bên cạnh.
            </p>
          </div>
          <ul className="flex flex-col divide-y divide-white/20 border-y border-white/20">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  <span className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-100/80`}>{c.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[#BFDBFE]">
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
