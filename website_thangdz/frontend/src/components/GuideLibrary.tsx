// frontend/src/components/GuideLibrary.tsx
// Danh sách bài cho 2 trang: "Hướng dẫn miễn phí" (/huong-dan) và "Kho tài liệu" (/kho-tai-lieu).
'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Search } from 'lucide-react';
import { api, Guide } from '@/lib/api';
import { findTopic, guideTopics, isResource, matchesTopic, resourceTypes, Topic } from '@/lib/topics';
import { normalizeMediaUrl } from '@/lib/markdown';

type Kind = 'guides' | 'resources';

const CONFIG: Record<Kind, { basePath: string; param: string; topics: Topic[]; eyebrow: string; title: string; lead: string; empty: string; cta: string }> = {
  guides: {
    basePath: '/huong-dan',
    param: 'chu-de',
    topics: guideTopics,
    eyebrow: 'Miễn phí · Cho cộng đồng',
    title: 'Hướng dẫn miễn phí',
    lead: 'Những gì tôi tự học và áp dụng thật với n8n, vibe coding, Claude, OpenClaw, Hermes Agent… viết lại thành hướng dẫn từng bước để ai cũng làm theo được.',
    empty: 'Chủ đề này chưa có bài. Tôi đang viết, bạn quay lại sau nhé.',
    cta: 'Đọc hướng dẫn',
  },
  resources: {
    basePath: '/kho-tai-lieu',
    param: 'loai',
    topics: resourceTypes,
    eyebrow: 'Miễn phí · Dùng ngay',
    title: 'Kho tài liệu',
    lead: 'Prompt, workflow và skill tôi đang dùng trong công việc. Lấy về, chỉnh lại cho phù hợp và dùng thoải mái.',
    empty: 'Mục này chưa có tài liệu. Tôi sẽ cập nhật sớm.',
    cta: 'Xem tài liệu',
  },
};

const LEVEL_LABEL: Record<string, string> = {
  beginner: 'Cơ bản',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao',
};

export default function GuideLibrary({ kind }: { kind: Kind }) {
  const cfg = CONFIG[kind];
  const searchParams = useSearchParams();
  const active = findTopic(cfg.topics, searchParams.get(cfg.param));

  const [items, setItems] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    api
      .getGuides()
      .then((data: Guide[]) => {
        if (cancelled) return;
        setItems(data.filter((g) => (kind === 'resources' ? isResource(g.category) : !isResource(g.category))));
      })
      .catch(() => !cancelled && setError('Không tải được dữ liệu. Bạn thử tải lại trang sau ít phút nhé.'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [kind]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const t of cfg.topics) map[t.slug] = items.filter((g) => matchesTopic(g.category, t)).length;
    return map;
  }, [items, cfg.topics]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((g) => !active || matchesTopic(g.category, active))
      .filter((g) => !q || `${g.title} ${g.summary ?? ''} ${g.category ?? ''}`.toLowerCase().includes(q));
  }, [items, active, query]);

  const chip = (isOn: boolean) =>
    `inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      isOn ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
    }`;

  return (
    <div className="bg-[#F8FAFC]">
      {/* Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-x flex flex-col gap-5 py-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">{cfg.eyebrow}</p>
          <h1 className="max-w-3xl text-[2rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-slate-900 sm:text-5xl">
            {active ? (
              <>
                {cfg.title}: <span className="text-blue-700">{active.name}</span>
              </>
            ) : (
              cfg.title
            )}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">{active ? active.desc + '.' : cfg.lead}</p>

          {/* Filters */}
          <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <Link href={cfg.basePath} scroll={false} className={chip(!active)}>
              Tất cả
              <span className={`text-xs ${!active ? 'text-white/60' : 'text-slate-400'}`}>{items.length}</span>
            </Link>
            {cfg.topics.map((t) => (
              <Link key={t.slug} href={`${cfg.basePath}?${cfg.param}=${t.slug}`} scroll={false} className={chip(active?.slug === t.slug)}>
                {t.name}
                <span className={`text-xs ${active?.slug === t.slug ? 'text-white/60' : 'text-slate-400'}`}>{counts[t.slug] ?? 0}</span>
              </Link>
            ))}
          </div>

          <label className="relative mt-1 block w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo tên bài..."
              className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </label>
        </div>
      </section>

      {/* List */}
      <section className="container-x py-10 sm:py-14">
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white" />
            ))}
          </div>
        ) : error ? (
          <p className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-600">{error}</p>
        ) : visible.length === 0 ? (
          <div className="mx-auto flex max-w-lg flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-sm text-slate-500">{query ? 'Không tìm thấy bài phù hợp.' : cfg.empty}</p>
            {active && (
              <Link href={cfg.basePath} className="text-sm font-semibold text-blue-700 hover:underline">
                Xem tất cả
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((g) => (
              <GuideCard key={g.id} guide={g} cta={cfg.cta} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function GuideCard({ guide, cta }: { guide: Guide; cta: string }) {
  const href = `/huong-dan/${guide.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
      {guide.thumbnail_url && (
        <Link href={href} className="block aspect-[16/9] overflow-hidden border-b border-slate-100 bg-slate-50">
          <img
            src={normalizeMediaUrl(guide.thumbnail_url)}
            alt={guide.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={(e) => {
              e.currentTarget.parentElement!.style.display = 'none';
            }}
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-bold uppercase tracking-[0.12em] text-blue-700">{guide.category || 'Hướng dẫn'}</span>
          {guide.level && <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-500">{LEVEL_LABEL[guide.level] ?? guide.level}</span>}
        </div>
        <h3 className="text-lg font-bold leading-snug text-slate-900">
          <Link href={href} className="hover:text-blue-700">
            {guide.title}
          </Link>
        </h3>
        {guide.summary && <p className="line-clamp-3 text-sm leading-relaxed text-slate-500">{guide.summary}</p>}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
          <span>{new Date(guide.published_at || guide.created_at).toLocaleDateString('vi-VN')}</span>
          <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 group-hover:text-blue-800">
            {cta}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
