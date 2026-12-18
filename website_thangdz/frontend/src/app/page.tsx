// frontend/src/app/page.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Layers,
  MessageCircle,
  MessageSquareText,
  Puzzle,
  Workflow,
} from 'lucide-react';
import { api, Guide, Post } from '@/lib/api';
import { guideTopics, isResource, matchesTopic, resourceTypes } from '@/lib/topics';
import { featuredProjects } from '@/components/FeaturedProjects';
import { GuideCard } from '@/components/GuideLibrary';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const stack = ['n8n', 'Claude Code', 'Python', 'Next.js', 'FastAPI', 'OpenClaw', 'Hermes Agent', 'Supabase'];

const stats = [
  { value: '4+ năm', label: 'Lập trình tool automation' },
  { value: '10+', label: 'Tool đa luồng tự viết' },
  { value: '20+', label: 'Công cụ AI đã dùng thật' },
  { value: `${guideTopics.length}`, label: 'Chủ đề hướng dẫn miễn phí' },
];

const pillars = [
  {
    icon: <Code2 className="h-5 w-5" />,
    title: 'Lập trình full-stack',
    desc: 'Python, C#, TypeScript. Web với Next.js + FastAPI + PostgreSQL, backend .NET và tool đa luồng cho web, Android, iOS.',
  },
  {
    icon: <Workflow className="h-5 w-5" />,
    title: 'AI Automation',
    desc: 'Workflow n8n / Make nối LLM với Google Sheet, Gmail, Facebook, YouTube, Telegram; self-host n8n và Supabase trên VPS.',
  },
  {
    icon: <Bot className="h-5 w-5" />,
    title: 'AI Agent & Chatbot',
    desc: 'Chatbot tra cứu nội bộ, chăm sóc khách hàng trên Fanpage, Zalo, Telegram, Larksuite; dựng agent với Claude, OpenClaw, Hermes.',
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: 'Low-code & chuyển đổi số',
    desc: 'WordPress, Ladipage, GPM Login, Supabase: chọn công cụ vừa đủ để làm nhanh khi không cần viết lại từ đầu.',
  },
];

const resourceIcons: Record<string, ReactNode> = {
  prompt: <MessageSquareText className="h-5 w-5" />,
  workflow: <Workflow className="h-5 w-5" />,
  skill: <Puzzle className="h-5 w-5" />,
};

const contacts = [
  { label: 'Facebook', value: 'thang.leminh', href: 'https://www.facebook.com/thang.leminh.77920/' },
  { label: 'Zalo', value: 'Nhắn trực tiếp', href: 'https://zalo.me/0389236260' },
  { label: 'YouTube', value: '@minhthangAI', href: 'https://www.youtube.com/@minhthangAI' },
  { label: 'Nhóm Zalo cộng đồng', value: 'Trao đổi về AI & automation', href: 'https://zalo.me/g/tqdteq297' },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function SectionHead({
  no,
  label,
  title,
  lead,
  link,
  dark = false,
}: {
  no: string;
  label: string;
  title: ReactNode;
  lead?: string;
  link?: { href: string; text: string };
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] ${dark ? 'text-blue-100' : 'text-slate-500'}`}>
          <span className={dark ? 'text-white' : 'text-blue-700'}>{no} /</span>
          {label}
        </p>
        <h2 className={`text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[2.25rem] lg:text-[2.5rem] ${dark ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h2>
        {lead && <p className={`text-base leading-relaxed ${dark ? 'text-blue-100' : 'text-slate-500'}`}>{lead}</p>}
      </div>
      {link && (
        <Link
          href={link.href}
          className={`group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold ${dark ? 'text-white hover:text-blue-100' : 'text-slate-900 hover:text-blue-700'}`}
        >
          {link.text}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700';
const btnSecondary =
  'inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-50';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.allSettled([api.getPosts(), api.getGuides()]).then(([p, g]) => {
      if (p.status === 'fulfilled') setPosts(p.value);
      if (g.status === 'fulfilled') setGuides(g.value);
      setLoaded(true);
    });
  }, []);

  const freeGuides = useMemo(() => guides.filter((g) => !isResource(g.category)), [guides]);
  const resources = useMemo(() => guides.filter((g) => isResource(g.category)), [guides]);
  const countLabel = (n: number) => (!loaded ? '' : n > 0 ? `${n} bài` : 'Sắp có');

  return (
    <div className="bg-[#F8FAFC] text-slate-600">
      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(#EEF2F7_1px,transparent_1px),linear-gradient(90deg,#EEF2F7_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(180deg,black,transparent_70%)]"
        />
        <div className="container-x relative grid items-center gap-10 pb-12 pt-10 sm:pt-14 md:grid-cols-[1.25fr_1fr] md:gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:pb-16 lg:pt-16">
          <div className="flex flex-col gap-6">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Leader AI Automation &amp; Chuyển đổi số tại PLT C&amp;P
            </p>

            <h1 className="flex flex-col gap-2">
              <span className="text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-slate-900 sm:text-6xl md:text-[3.25rem] lg:text-[4.4rem]">
                Lê Minh Thắng
              </span>
              <span className="text-lg font-bold tracking-[-0.01em] text-slate-400 sm:text-2xl lg:text-[1.75rem]">
                Developer · AI Automation · AI Agent
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Tôi viết tool, dựng workflow và AI agent để công việc chạy tự động. Ở đây tôi chia sẻ dự án đã làm và viết{' '}
              <strong className="font-semibold text-slate-900">hướng dẫn miễn phí</strong> về n8n, vibe coding, Claude, OpenClaw cho cộng đồng.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/portfolio" className={btnPrimary}>
                Xem Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/huong-dan" className={btnSecondary}>
                Hướng dẫn miễn phí
              </Link>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Công cụ dùng hằng ngày</p>
              <ul className="flex flex-wrap gap-2">
                {stack.map((s) => (
                  <li key={s} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[320px] md:mx-0 md:max-w-[350px] md:justify-self-end lg:max-w-[400px]">
            <div aria-hidden className="absolute -right-3 -top-3 h-full w-full rounded-[1.75rem] border border-slate-200 bg-slate-50" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-[#BFC2CD] shadow-[0_30px_60px_-30px_rgba(15,23,42,0.45)]">
              <img
                src="/chandung-vest.jpg"
                alt="Lê Minh Thắng (ThangDz)"
                width={1000}
                height={1250}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3 backdrop-blur">
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">Lê Minh Thắng</span>
                  <span className="text-xs text-slate-500">Hỏi chatbot AI để biết thêm về tôi</span>
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <MessageCircle className="h-4 w-4" />
                </span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Stats */}
        <div className="relative border-t border-slate-200">
          <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1 py-6 sm:py-8 ${i % 2 === 1 ? 'border-l border-slate-200 pl-5 sm:pl-8' : 'pr-5'} ${
                  i >= 2 ? 'border-t border-slate-200 lg:border-t-0' : ''
                } ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}
              >
                <dt className="order-2 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</dt>
                <dd className="order-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 01 HỌC MIỄN PHÍ                                               */}
      {/* ============================================================ */}
      <section className="section">
        <div className="container-x flex flex-col gap-10">
          <SectionHead
            no="01"
            label="Hướng dẫn miễn phí"
            title="Học AI & automation từ việc làm thật"
            lead="Mỗi chủ đề là những gì tôi đã tự cài, tự chạy và gặp lỗi, viết lại thành hướng dẫn từng bước. Miễn phí cho tất cả mọi người."
            link={{ href: '/huong-dan', text: 'Tất cả hướng dẫn' }}
          />

          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {guideTopics.map((t, i) => {
              const n = freeGuides.filter((g) => matchesTopic(g.category, t)).length;
              return (
                <Link
                  key={t.slug}
                  href={`/huong-dan?chu-de=${t.slug}`}
                  className="group flex flex-col gap-3 bg-white p-6 transition-colors hover:bg-blue-50/40 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tabular-nums text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                    <ArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-blue-700" />
                  </div>
                  <h3 className="text-xl font-extrabold tracking-[-0.015em] text-slate-900 group-hover:text-blue-700">{t.name}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{t.desc}</p>
                  <p className="mt-auto pt-2 text-xs font-semibold text-slate-400">{countLabel(n)}</p>
                </Link>
              );
            })}
          </div>

          {freeGuides.length > 0 && (
            <div className="flex flex-col gap-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">Bài mới nhất</h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {freeGuides.slice(0, 3).map((g) => (
                  <GuideCard key={g.id} guide={g} cta="Đọc hướng dẫn" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 02 KHO TÀI LIỆU                                               */}
      {/* ============================================================ */}
      <section className="section relative overflow-hidden bg-gradient-to-br from-[#1E40AF] via-[#1D4ED8] to-[#2563EB]">
        <div className="container-x flex flex-col gap-10">
          <SectionHead
            dark
            no="02"
            label="Kho tài liệu"
            title="Prompt, workflow, skill: lấy về dùng ngay"
            lead="Những thứ tôi đang dùng trong công việc hằng ngày, chia sẻ lại để bạn đỡ phải bắt đầu từ con số 0."
            link={{ href: '/kho-tai-lieu', text: 'Mở kho tài liệu' }}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {resourceTypes.map((t) => {
              const n = resources.filter((g) => matchesTopic(g.category, t)).length;
              return (
                <Link
                  key={t.slug}
                  href={`/kho-tai-lieu?loai=${t.slug}`}
                  className="group flex flex-col gap-4 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur transition-colors hover:border-white/40 hover:bg-white/15 sm:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700">{resourceIcons[t.slug]}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-xl font-extrabold text-white">{t.name}</h3>
                    <p className="text-sm leading-relaxed text-blue-100">{t.desc}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2 text-xs font-semibold">
                    <span className="text-blue-200">{countLabel(n)}</span>
                    <span className="inline-flex items-center gap-1 text-white group-hover:underline">
                      Xem <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 03 NHỮNG VIỆC TÔI LÀM                                         */}
      {/* ============================================================ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-10">
          <SectionHead
            no="03"
            label="Những việc tôi làm"
            title="Viết code, nối AI vào quy trình thật"
            link={{ href: '/gioi-thieu', text: 'Tìm hiểu về tôi' }}
          />
          <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* Ảnh chân dung trên nền xanh */}
            <div className="relative mx-auto flex w-full max-w-[420px] items-end overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 px-6 pt-10 lg:max-w-none">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
              <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-sky-300/20" />
              <div className="absolute left-5 top-5 z-10 flex flex-col gap-1 text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">Lê Minh Thắng</span>
                <span className="text-sm font-bold">Developer · AI Automation</span>
              </div>
              <img
                src="/chandung-somi.webp"
                alt="Lê Minh Thắng mặc áo sơ mi xanh"
                width={696}
                height={897}
                loading="lazy"
                className="relative mx-auto mt-6 h-auto w-[78%] max-w-[340px] drop-shadow-2xl"
              />
              <div className="absolute bottom-5 right-5 z-10 rounded-2xl bg-white/95 px-4 py-3 shadow-lg">
                <div className="text-2xl font-extrabold leading-none text-blue-700">4+</div>
                <div className="mt-1 text-[11px] font-medium text-slate-500">năm làm automation</div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/10 sm:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">{p.icon}</span>
                  <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 04 DỰ ÁN                                                       */}
      {/* ============================================================ */}
      <section className="section">
        <div className="container-x flex flex-col gap-10">
          <SectionHead
            no="04"
            label="Dự án"
            title="Một vài dự án tôi đã làm"
            lead="Tool AI video, landing page chiến dịch và chatbot đã chạy thực tế. Chi tiết từng dự án có trong Portfolio."
            link={{ href: '/portfolio#du-an', text: 'Xem chi tiết trong Portfolio' }}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.map((p) => (
              <Link
                key={p.title}
                href="/portfolio#du-an"
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-slate-100 bg-slate-50">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-700">{p.category}</p>
                  <h3 className="font-bold leading-snug text-slate-900">{p.title}</h3>
                  <p className="mt-auto pt-1 text-xs text-slate-500">{p.client}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 05 TIN TỨC                                                     */}
      {/* ============================================================ */}
      <section className="section bg-white">
        <div className="container-x flex flex-col gap-8">
          <SectionHead no="05" label="Tin tức" title="Ghi chép & tin công nghệ" link={{ href: '/tin-tuc', text: 'Tất cả bài viết' }} />
          {loaded && posts.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 px-6 py-10 text-center text-sm text-slate-500">Chưa có bài viết mới.</p>
          ) : (
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {posts.slice(0, 4).map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/tin-tuc/${post.slug}`}
                    className="group grid gap-2 py-5 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-6 sm:py-6"
                  >
                    <span className="text-xs font-semibold tabular-nums text-slate-400">
                      {new Date(post.published_at || post.created_at).toLocaleDateString('vi-VN')}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-700">{post.title}</span>
                      {post.summary && <span className="line-clamp-1 text-sm text-slate-500">{post.summary}</span>}
                    </span>
                    <ArrowUpRight className="hidden h-5 w-5 text-slate-300 group-hover:text-blue-700 sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 06 KẾT NỐI                                                     */}
      {/* ============================================================ */}
      <section id="lien-he" className="section scroll-mt-20">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-6 p-6 sm:p-10">
              <SectionHead
                no="06"
                label="Kết nối"
                title="Cùng trao đổi về AI & automation"
                lead="Muốn hỏi về lập trình, AI hay automation, hoặc chỉ muốn làm quen? Nhắn cho tôi, hoặc vào nhóm Zalo cộng đồng để cùng học."
              />
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                      <span className="flex flex-col">
                        <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{c.label}</span>
                        <span className="mt-0.5 font-semibold text-slate-900 group-hover:text-blue-700">{c.value}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-slate-300 transition-colors group-hover:text-blue-700" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 border-t border-slate-200 bg-slate-50 p-8 text-center lg:border-l lg:border-t-0">
              <img
                src="/contact/zalo-community-qr.jpg"
                alt="Mã QR nhóm Zalo cộng đồng ThangDz"
                className="w-48 rounded-2xl border border-slate-200 bg-white p-2 sm:w-56"
              />
              <div className="flex flex-col gap-1">
                <p className="font-bold text-slate-900">Nhóm Zalo cộng đồng</p>
                <p className="text-sm text-slate-500">Quét mã để vào nhóm trao đổi miễn phí</p>
              </div>
              <a
                href="https://zalo.me/g/tqdteq297"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
              >
                Hoặc mở link nhóm <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
