// frontend/src/app/gioi-thieu/page.tsx
import { Award, BookOpen, Code2, Compass, Dumbbell, HeartPulse, Shield, Sparkles, Trophy } from 'lucide-react';
import FeaturedProjects from '@/components/FeaturedProjects';

export default function About() {
  const skills = [
    { category: 'Frontend', items: ['React.js', 'Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit / Zustand'] },
    { category: 'Backend & DB', items: ['Python', 'FastAPI', 'Flask', 'SQLAlchemy / SQLModel', 'PostgreSQL', 'Redis'] },
    { category: 'DevOps & Tooling', items: ['VPS Ubuntu', 'Nginx', 'Systemd / PM2', 'Git / GitHub Actions', 'Alembic Migrations'] },
  ];

  const lifestyleItems = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: 'Năng lượng tích cực',
      desc: 'Tôi luôn cố gắng giữ tinh thần chủ động, vui vẻ và rõ ràng khi làm việc, để mỗi dự án không chỉ hoàn thành đúng kỹ thuật mà còn tạo cảm giác dễ chịu khi đồng hành.',
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: 'Thói quen đọc sách',
      desc: 'Đọc sách giúp tôi mở rộng góc nhìn, rèn tư duy hệ thống và liên tục làm mới cách giải quyết vấn đề trong công việc lẫn cuộc sống.',
    },
    {
      icon: <Dumbbell className="w-5 h-5" />,
      title: 'Thể thao đều đặn',
      desc: 'Tôi rèn luyện qua đá bóng và chạy bộ để giữ sức bền, kỷ luật và sự tập trung. Với tôi, một cơ thể khỏe giúp tinh thần sáng và làm việc bền bỉ hơn.',
    },
  ];

  const runningImages = [
    '492539693_3100736353423727_1207853018803394069_n.jpg',
    '493889492_3100740943423268_1017841550547756751_n.jpg',
    '506448169_3159677220862973_2413872430618737386_n.jpg',
    '506494737_3159677304196298_8668121122159422932_n.jpg',
    '508137120_3159677454196283_3228775944067444408_n.jpg',
    '508404891_3159677107529651_2623917127002484205_n.jpg',
    '508592205_3159298277567534_8945137757611736092_n.jpg',
    '606021950_3365055273658499_3260152019478319128_n.jpg',
    '607208635_3365055263658500_6672698559440493402_n.jpg',
    '608086762_3365055396991820_7511833585096603670_n.jpg',
    '608130161_3365055226991837_1885960655600047845_n.jpg',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-12 sm:gap-16 py-8 sm:py-12">
      {/* Introduction Header */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-3 flex flex-col gap-6 text-center lg:text-left">
          <span className="eyebrow mx-auto lg:mx-0">
            <HeartPulse className="w-4 h-4" />
            <span>Con người phía sau công nghệ</span>
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">Giới Thiệu Bản Thân</h1>
          <p className="text-gradient font-bold text-lg">Lê Minh Thắng (ThangDz) — Full-stack Developer & Technical Mentor</p>
          <p className="text-slate-600 leading-relaxed text-base md:text-lg">
            Tôi là một nhà phát triển phần mềm Full-stack đam mê thiết kế hệ thống tối giản, tối ưu tốc độ ứng dụng và xây dựng các giải pháp AI/Web App thực tế. Ngoài kỹ năng chuyên môn, tôi cũng là người sống tích cực, thích đọc sách và duy trì thể thao đều đặn qua đá bóng, chạy bộ để giữ tinh thần bền bỉ trong công việc.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div className="glass-panel p-3 grid grid-cols-2 gap-3">
            {runningImages.slice(0, 4).map((image, index) => (
              <img
                key={image}
                src={`/running/${image}`}
                alt={`Khoảnh khắc chạy bộ của Lê Minh Thắng ${index + 1}`}
                className={`h-40 w-full object-cover rounded-xl ${index === 0 ? 'row-span-2 h-full min-h-72' : ''}`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            ))}
          </div>
        </div>
      </section>

      <FeaturedProjects compact className="-mx-6 rounded-3xl bg-blue-50/45" />

      {/* Story section */}
      <section className="glass-panel p-8 flex flex-col gap-6">
        <div className="flex items-center gap-3 text-blue-500">
          <Compass className="w-6 h-6" />
          <h2 className="text-2xl font-bold text-slate-900">Câu chuyện thương hiệu</h2>
        </div>
        <div className="text-slate-600 text-sm leading-relaxed flex flex-col gap-4">
          <p>
            Bắt đầu từ một lập trình viên tự học, tôi thấu hiểu những rào cản và khó khăn khi tiếp cận công nghệ mới hay cấu hình hạ tầng phức tạp. Đó là động lực để tôi xây dựng thương hiệu cá nhân <strong className="text-slate-900">ThangDz.Com</strong>.
          </p>
          <p>
            Mục tiêu của tôi là cung cấp các <strong className="text-slate-900">giải pháp phần mềm trực quan, trực tiếp và tối giản hóa</strong>, không lạm dụng công nghệ cồng kềnh khi không cần thiết, để giúp khách hàng tiết kiệm chi phí vận hành và đưa sản phẩm ra thị trường nhanh hơn.
          </p>
          <p>
            Tôi tin rằng năng lượng cá nhân cũng quan trọng như năng lực kỹ thuật. Việc đọc sách, đá bóng và chạy bộ giúp tôi giữ nhịp sống cân bằng, rèn kỷ luật, sức bền và sự tập trung khi đồng hành cùng khách hàng trong những dự án dài hơi.
          </p>
        </div>
      </section>

      {/* Lifestyle */}
      <section className="flex flex-col gap-8">
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Không chỉ là <span className="text-gradient">code</span></h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Tôi muốn mỗi sản phẩm mình làm ra mang theo tinh thần rõ ràng, tích cực và bền bỉ. Những thói quen cá nhân dưới đây là cách tôi nuôi dưỡng tinh thần đó mỗi ngày.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {lifestyleItems.map((item) => (
            <div key={item.title} className="glass-panel p-6 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Running gallery */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">
              <Trophy className="w-4 h-4" />
              <span>Chạy bộ & rèn luyện</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Những khoảnh khắc trên đường chạy</h2>
          </div>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-xl">
            Chạy bộ giúp tôi học cách kiên trì từng bước nhỏ, giữ nhịp đều và không bỏ cuộc giữa chặng. Đó cũng là tinh thần tôi mang vào công việc: bền bỉ, rõ mục tiêu và luôn tiến lên.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {runningImages.map((image, index) => (
            <figure
              key={image}
              className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50 ${
                index === 0 || index === 7 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={`/running/${image}`}
                alt={`Ảnh chạy bộ và thể thao của Lê Minh Thắng ${index + 1}`}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                  index === 0 || index === 7 ? 'h-72 md:h-full' : 'h-44 md:h-52'
                }`}
                loading={index < 3 ? 'eager' : 'lazy'}
              />
            </figure>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="flex flex-col gap-8">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
          <Code2 className="w-6 h-6 text-indigo-500" />
          <span>Kỹ năng & Chuyên môn</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="glass-panel p-6">
              <h3 className="text-slate-900 font-bold mb-4 border-b border-slate-100 pb-2 text-base">{skill.category}</h3>
              <ul className="flex flex-col gap-2">
                {skill.items.map((item, idx) => (
                  <li key={idx} className="text-slate-400 text-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 flex gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg h-12 w-12 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-slate-900 font-bold text-lg mb-1">Chất lượng cao</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Mỗi dòng code đều được chăm chút, tối ưu hóa hiệu năng tối đa và tuân thủ các nguyên tắc thiết kế sạch (Clean Code).
            </p>
          </div>
        </div>

        <div className="glass-panel p-6 flex gap-4">
          <div className="p-3 bg-blue-600/10 text-blue-600 rounded-lg h-12 w-12 flex items-center justify-center shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-slate-900 font-bold text-lg mb-1">Trực tiếp & Uy tín</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Luôn minh bạch trong giao tiếp, hỗ trợ kỹ thuật tận tình và cam kết mang lại giải pháp thực tế nhất cho khách hàng.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
