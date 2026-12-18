// frontend/src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Bot, Code2, Layers, MessageCircle, Sparkles, Workflow, Zap, Briefcase } from 'lucide-react';
import { api, Post, Guide } from '@/lib/api';
import FeaturedProjects from '@/components/FeaturedProjects';

const pillars = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: 'Lập trình full-stack',
    desc: 'Python, C#, TypeScript. Web với Next.js + FastAPI + PostgreSQL, backend .NET và tool đa luồng cho web, Android, iOS.',
    tags: ['Python', 'C# / .NET', 'Next.js', 'FastAPI'],
  },
  {
    icon: <Workflow className="w-6 h-6" />,
    title: 'AI Automation',
    desc: 'Workflow n8n / Make nối LLM với Google Sheet, Gmail, Facebook, YouTube, Telegram; self-host n8n và Supabase trên VPS.',
    tags: ['n8n', 'Make', 'Claude / OpenAI API'],
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: 'AI Agent & Chatbot',
    desc: 'Chatbot tra cứu nội bộ, chăm sóc khách hàng trên Fanpage, Zalo, Telegram, Larksuite; nghiên cứu Hermes Agent, OpenClaw, Claude.',
    tags: ['Hermes Agent', 'OpenClaw', 'Claude'],
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'Low-code & chuyển đổi số',
    desc: 'WordPress, Ladipage, GPM Login, Supabase — chọn công cụ vừa đủ để làm nhanh khi không cần viết lại từ đầu.',
    tags: ['WordPress', 'Ladipage', 'GPM'],
  },
];

const contacts = [
  { label: 'Facebook', value: 'thang.leminh', href: 'https://www.facebook.com/thang.leminh.77920/' },
  { label: 'Zalo', value: 'Nhắn trực tiếp', href: 'https://zalo.me/0389236260' },
  { label: 'YouTube', value: '@minhthangAI', href: 'https://www.youtube.com/@minhthangAI' },
  { label: 'Nhóm Zalo cộng đồng', value: 'Trao đổi về AI & automation', href: 'https://zalo.me/g/tqdteq297' },
];

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [postsData, guidesData] = await Promise.all([api.getPosts(), api.getGuides()]);
        setPosts(postsData.slice(0, 2));
        setGuides(guidesData.slice(0, 2));
      } catch (err) {
        console.error('Loi tai du lieu:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-0">
      {/* ============================================ */}
      {/* 1. HERO */}
      {/* ============================================ */}
      <section className="hero-surface relative overflow-hidden border-b border-slate-200/60">
        <div className="absolute inset-0 pointer-events-none opacity-60 [background-image:linear-gradient(to_right,rgba(37,99,235,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] [background-size:44px_44px] sm:[background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        <div className="blob w-72 h-72 sm:w-[28rem] sm:h-[28rem] bg-blue-300/50 -top-24 -right-24" />
        <div className="blob w-64 h-64 sm:w-96 sm:h-96 bg-cyan-200/50 bottom-0 -left-24" />

        <div className="container-x relative z-10 grid items-center gap-10 md:gap-8 lg:gap-12 py-10 sm:py-14 md:grid-cols-[1.35fr_1fr] lg:grid-cols-[1.5fr_1fr] lg:min-h-[calc(100svh-4.5rem)] lg:py-16">
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-5 sm:gap-6 animate-fade-in-up">
            <div className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>Developer · AI Automation · AI Agent</span>
            </div>

            <h1 className="font-extrabold leading-[1.08] tracking-tight text-[2.1rem] sm:text-5xl md:text-[2.75rem] lg:text-[3.4rem] xl:text-[4rem]">
              <span className="block">Xin chào, tôi là</span>
              <span className="block text-gradient pb-1">Lê Minh Thắng</span>
              <span className="mt-1 block text-slate-400 text-xl sm:text-2xl md:text-[1.6rem] lg:text-3xl font-bold">(ThangDz)</span>
            </h1>

            <p className="text-slate-500 text-[0.95rem] sm:text-base lg:text-lg max-w-xl leading-relaxed">
              Lập trình viên, hiện là <strong className="text-slate-800">Leader AI Automation &amp; Chuyển đổi số tại PLT C&amp;P</strong>. Đây là trang
              thông tin cá nhân, nơi tôi chia sẻ các dự án đã làm, kinh nghiệm và những gì tôi học được về AI, automation và lập trình.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link href="/portfolio" className="glow-btn w-full sm:w-auto !py-3.5 !px-7">
                <Briefcase className="w-4 h-4" />
                <span>Xem Portfolio</span>
              </Link>
              <Link href="/gioi-thieu" className="secondary-btn w-full sm:w-auto !py-3.5 !px-7">
                <span>Tìm hiểu về tôi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-2 w-full max-w-xl">
              {[
                { value: '4+ năm', label: 'Lập trình tool automation' },
                { value: '10+', label: 'Tool đa luồng tự viết' },
                { value: '20+', label: 'Công cụ AI đã dùng thật' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white bg-white/80 backdrop-blur px-2 py-3 sm:px-4 sm:py-4 text-center md:text-left shadow-[0_8px_24px_rgba(37,99,235,0.08)]">
                  <span className="block text-xl sm:text-2xl lg:text-3xl font-extrabold text-gradient leading-none">{stat.value}</span>
                  <span className="block text-[11px] sm:text-xs text-slate-500 font-medium mt-1.5 leading-snug">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end animate-fade-in-up-delay-1">
            <div className="relative w-[240px] sm:w-[300px] md:w-full md:max-w-[320px] lg:max-w-[380px] xl:max-w-[420px]">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-300/20 to-indigo-500/20 blur-xl" />
              <div className="absolute -inset-1.5 rounded-[1.75rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-600 opacity-90" />
              <img
                src="/chandung.png"
                alt="Lê Minh Thắng (ThangDz)"
                className="relative w-full h-auto object-contain rounded-[1.5rem] bg-white"
              />

              <div className="absolute -left-4 sm:-left-8 top-8 sm:top-10 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-xl shadow-blue-900/10 border border-slate-100 animate-float">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-800 leading-tight">Hỏi chatbot AI</p>
                  <p className="text-[10px] text-slate-400 leading-tight">về kinh nghiệm của tôi</p>
                </div>
              </div>
              <div className="absolute -right-3 sm:-right-6 bottom-10 sm:bottom-14 flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 shadow-xl shadow-blue-900/10 border border-slate-100 animate-float [animation-delay:1.5s]">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Zap className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-slate-800 leading-tight">Tự động hóa</p>
                  <p className="text-[10px] text-slate-400 leading-tight">n8n · AI Agent · API</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 2. TÔI LÀM GÌ */}
      {/* ============================================ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10 md:gap-14">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
            <h2 className="section-title">
              Những việc <span className="text-gradient">tôi làm</span>
            </h2>
            <p className="section-lead">
              Bốn mảng tôi làm hằng ngày trong công việc và các dự án cá nhân.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {pillars.map((item) => (
              <div key={item.title} className="glass-panel card-lift p-6 sm:p-8 flex flex-col gap-4 group">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {item.tags.map((t) => (
                    <span key={t} className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 3. DỰ ÁN TIÊU BIỂU */}
      {/* ============================================ */}
      <FeaturedProjects className="bg-blue-50/45" />

      {/* ============================================ */}
      {/* 4. BÀI VIẾT & HƯỚNG DẪN */}
      {/* ============================================ */}
      <section className="section bg-white">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold">Tin tức công nghệ</h2>
              <Link href="/tin-tuc" className="text-blue-500 text-sm font-semibold hover:text-blue-700 transition-colors">Xem tất cả</Link>
            </div>
            <div className="flex flex-col gap-4">
              {!loading && posts.length === 0 && <EmptyState text="Chưa có bài viết mới." href="/tin-tuc" cta="Đến trang tin tức" />}
              {posts.map((post) => (
                <div key={post.id} className="glass-panel card-lift p-5 sm:p-6 flex flex-col gap-3">
                  <span className="text-xs text-blue-500 font-semibold uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
                    <Link href={`/tin-tuc/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{post.summary}</p>
                  <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
                    <span>Lê Minh Thắng</span>
                    <span>{new Date(post.created_at).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold">Hướng dẫn lập trình</h2>
              <Link href="/huong-dan" className="text-blue-500 text-sm font-semibold hover:text-blue-700 transition-colors">Xem tất cả</Link>
            </div>
            <div className="flex flex-col gap-4">
              {!loading && guides.length === 0 && <EmptyState text="Chưa có bài hướng dẫn mới." href="/huong-dan" cta="Đến trang hướng dẫn" />}
              {guides.map((guide) => (
                <div key={guide.id} className="glass-panel card-lift overflow-hidden flex flex-col">
                  {guide.thumbnail_url && (
                    <Link href={`/huong-dan/${guide.slug}`} className="block aspect-[16/9] overflow-hidden bg-blue-50/50">
                      <img
                        src={guide.thumbnail_url}
                        alt={guide.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none';
                        }}
                      />
                    </Link>
                  )}
                  <div className="flex flex-col gap-3 p-5 sm:p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-blue-500 font-semibold uppercase tracking-wider">{guide.category}</span>
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100">{guide.level}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
                      <Link href={`/huong-dan/${guide.slug}`}>{guide.title}</Link>
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{guide.summary}</p>
                    <div className="flex justify-between items-center text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Bài chia sẻ miễn phí</span>
                      </span>
                      <span>{new Date(guide.created_at).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* 5. LIÊN HỆ */}
      {/* ============================================ */}
      <section id="lien-he" className="section bg-gradient-to-b from-blue-50/50 to-white scroll-mt-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-[0_24px_80px_rgba(37,99,235,0.10)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600" />
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
              <div className="flex flex-col gap-4 p-6 sm:p-10">
                <span className="eyebrow">
                  <Sparkles className="w-3.5 h-3.5" />
                  Kết nối
                </span>
                <h2 className="section-title">
                  Kết nối với <span className="text-gradient">tôi</span>
                </h2>
                <p className="section-lead">
                  Muốn trao đổi về lập trình, AI hay automation, hoặc chỉ muốn làm quen? Nhắn cho tôi qua các kênh bên cạnh. Bạn cũng có thể hỏi
                  chatbot AI ở góc phải màn hình về kinh nghiệm và dự án của tôi.
                </p>
                <Link href="/portfolio" className="secondary-btn w-full sm:w-fit mt-2">
                  Xem Portfolio <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <ul className="flex flex-col divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/60 p-2 sm:p-4 lg:border-l lg:border-t-0">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-white"
                    >
                      <span className="flex flex-col">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{c.label}</span>
                        <span className="mt-0.5 font-semibold text-slate-800 group-hover:text-blue-700">{c.value}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-blue-600" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function EmptyState({ text, href, cta }: { text: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
        <Sparkles className="h-5 w-5" />
      </div>
      <p className="text-sm text-slate-500">{text}</p>
      <Link href={href} className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1">
        {cta} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
