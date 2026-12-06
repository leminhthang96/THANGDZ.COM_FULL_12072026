import type { ReactNode } from 'react';
import { Bot, BriefcaseBusiness, Clapperboard, KeyRound, Layers3, ScanLine, Sparkles, UsersRound } from 'lucide-react';

type FeaturedProject = {
  title: string;
  client: string;
  category: string;
  summary: string;
  value: string;
  images: string[];
  icon: ReactNode;
  tags: string[];
};

const featuredProjects: FeaturedProject[] = [
  {
    title: 'Tool tạo video AI cho thuê bằng License Key',
    client: 'Nền tảng cho thuê tool AI Video',
    category: 'AI Video Automation',
    summary:
      'Tool hỗ trợ tạo video theo 2 hướng: clone cấu trúc ý tưởng từ YouTube hoặc tự viết prompt để sinh nhiều cảnh liên tiếp. Hệ thống tự tạo hình tham chiếu, mở đa luồng qua GPM Login và vận hành tối đa 10 profile song song.',
    value:
      'Phù hợp cho mô hình cho thuê tool AI, quản lý quyền dùng bằng license key và mở rộng pipeline tạo video đồng nhất với KOL AI.',
    images: [
      '/projects/tool-tao-video-ai-license/Screenshot 2026-07-27 143107.jpg',
      '/projects/tool-tao-video-ai-license/1780469536648_4963380632694993418_g2995491990555634809_de9b3c71a45ecb0c979912fb4300ee7a.jpg',
      '/projects/tool-tao-video-ai-license/1780911881050_2006139903069641532_g2995491990555634809_b544e937c709a26a1c434e02003ff12c.jpg',
      '/projects/tool-tao-video-ai-license/1780975143890_4963380632694993418_g2995491990555634809_96be8f3dc30339a22ef3a20c80da67bf.jpg',
    ],
    icon: <KeyRound className="w-5 h-5" />,
    tags: ['Veo 3', 'GPM Login', 'Đa luồng', 'License Key'],
  },
  {
    title: 'Landing page tạo video AI người thứ 5',
    client: 'Hợp tác cùng WIN WIN',
    category: 'AI Campaign Landing Page',
    summary:
      'Landing page được thiết kế cho chiến dịch có Khoai Lang Thang và Quang Hùng MasterD. Khách hàng tải ảnh cá nhân lên, hệ thống tạo video mới để họ trở thành người thứ 5 cùng 4 nhân vật trong video gốc.',
    value:
      'Tạo trải nghiệm cá nhân hóa có tính lan truyền, giúp chiến dịch truyền thông có điểm chạm tương tác rõ ràng hơn.',
    images: [
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113224.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113245.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113257.jpg',
      '/projects/landing-page-video-ai-winwin/Screenshot 2026-07-27 113419.jpg',
    ],
    icon: <Clapperboard className="w-5 h-5" />,
    tags: ['Upload ảnh', 'AI Video', 'Landing page', 'Campaign'],
  },
  {
    title: 'Chatbot mua bán tài nguyên MMO',
    client: 'GuHappy',
    category: 'Commerce Chatbot',
    summary:
      'Chatbot tự động bán tài nguyên MMO như code giảm giá, tài khoản, nguyên liệu và mã code. Bot gửi QR thanh toán, kiểm tra biến động số dư từ Gmail và tự giao tài nguyên sau khi thanh toán khớp.',
    value:
      'Tự động hóa luồng hỏi mua, thanh toán và giao hàng số, giúp giảm thao tác thủ công trong các khung giờ có nhiều đơn.',
    images: [
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 110959.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111014.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111033.jpg',
      '/projects/chatbot-guhappy-mmo/Screenshot 2026-07-27 111617.jpg',
    ],
    icon: <ScanLine className="w-5 h-5" />,
    tags: ['QR tự động', 'Gmail banking', 'Giao code', 'MMO'],
  },
  {
    title: 'Chatbot chăm sóc khách hàng & hỗ trợ sale',
    client: 'GWR',
    category: 'Customer Service AI',
    summary:
      'Chatbot chăm sóc khách hàng và chốt đơn trên Fanpage, tự dừng khi nhân viên sale tham gia để tránh chồng hội thoại. Song song đó là bot nội bộ giúp sale tra cứu tồn kho và thông tin sản phẩm.',
    value:
      'Kết nối AI với đội sale thật: bot xử lý đầu phễu, nhân viên tiếp quản đúng lúc và có dữ liệu nội bộ để tư vấn nhanh hơn.',
    images: [
      '/projects/chatbot-GWR/1784617351400_4963380632694993418_g2995491990555634809_5d9e7412378892c1c2ea1146df8bb30b.jpg',
      '/projects/chatbot-GWR/1784617356164_4963380632694993418_g2995491990555634809_247ff050fcf13ae75280e28c7bd643df.jpg',
    ],
    icon: <Bot className="w-5 h-5" />,
    tags: ['Fanpage', 'Sale handoff', 'Tra cứu tồn kho', 'CSKH'],
  },
];

const projectStats = [
  { value: '20+', label: 'dự án đã triển khai' },
  { value: '4', label: 'ví dụ chọn lọc' },
  { value: 'AI + Web', label: 'sản phẩm thực tế' },
  { value: 'Automation', label: 'quy trình vận hành' },
];

function ProjectVisual({ project }: { project: FeaturedProject }) {
  const [primaryImage, ...supportImages] = project.images;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 sm:p-3">
      <div className="grid gap-2 sm:gap-3 sm:grid-cols-4">
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white sm:col-span-3">
          <img
            src={primaryImage}
            alt={`${project.title} - hình ảnh chính`}
            className="aspect-[16/9] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 sm:col-span-1 sm:grid-cols-1">
          {supportImages.slice(0, 2).map((image, index) => (
            <div key={image} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
              <img
                src={image}
                alt={`${project.title} - hình ảnh ${index + 2}`}
                className="aspect-[16/9] h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:aspect-auto"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  return (
    <article className="group flex h-full flex-col gap-4 sm:gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm shadow-slate-200/70 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/70">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            {project.icon}
          </div>
          <div className="min-w-0">
            <p className="text-[0.7rem] font-extrabold uppercase tracking-wider text-blue-600">{project.category}</p>
            <h3 className="mt-1 text-lg sm:text-xl lg:text-2xl font-extrabold leading-snug text-slate-950">{project.title}</h3>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
          #{String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
        <UsersRound className="h-4 w-4 text-slate-400" />
        <span>{project.client}</span>
      </p>

      <p className="text-sm sm:text-[0.95rem] leading-relaxed text-slate-600">{project.summary}</p>

      <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-sm leading-relaxed text-slate-700">
        <strong className="text-slate-950">Giá trị triển khai:</strong> {project.value}
      </div>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            {tag}
          </span>
        ))}
      </div>

      <ProjectVisual project={project} />

      <div className="mt-auto flex flex-wrap gap-2 items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          Case chọn lọc
        </span>
        <span className="inline-flex items-center gap-1.5 text-slate-500">
          <BriefcaseBusiness className="h-3.5 w-3.5" />
          Đã triển khai thực tế
        </span>
      </div>
    </article>
  );
}

export default function FeaturedProjects({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <section className={`${compact ? 'py-6' : 'section'} ${className}`}>
      <div className="container-x flex flex-col gap-6 sm:gap-10">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/70 sm:p-8 md:p-10">
          <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="flex max-w-3xl flex-col gap-4">
              <span className="eyebrow">
                <Layers3 className="h-4 w-4" />
                <span>Case study chọn lọc</span>
              </span>
              <h2 className="section-title text-slate-950">
                Một vài dự án tiêu biểu từ hơn <span className="text-gradient">20 dự án đã triển khai</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-500 md:text-base">
                Đây là các ví dụ đại diện cho nhiều dạng bài toán tôi đã xử lý: AI video, landing page chiến dịch, chatbot thương mại và tự động hóa vận hành. Với yêu cầu lớn hơn, giải pháp có thể mở rộng theo quy mô, dữ liệu và quy trình riêng của từng khách hàng.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {projectStats.map((stat) => (
                <div key={stat.value} className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50/50 px-4 py-3.5 sm:px-5 sm:py-4">
                  <p className="text-lg font-extrabold text-gradient sm:text-xl md:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500 md:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
