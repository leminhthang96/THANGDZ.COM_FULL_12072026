// frontend/src/app/giai-phap/page.tsx
'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api, Service } from '@/lib/api';
import { solutionCategories } from '@/lib/navigation';
import { Code, BookOpen, Layers, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function Solutions() {
  return (
    <Suspense fallback={<SolutionsSkeleton />}>
      <SolutionsContent />
    </Suspense>
  );
}

function SolutionsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="glass-panel h-96 animate-pulse bg-slate-100" />
        ))}
      </div>
    </div>
  );
}

function SolutionsContent() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get('danh-muc');
  const category = solutionCategories.find((c) => c.slug === categorySlug) ?? null;

  const activeTabRef = useRef<HTMLAnchorElement>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        const data = await api.getServices();
        setServices(data);
      } catch (err) {
        setError(err instanceof Error && err.message ? err.message : 'Lỗi khi tải danh sách giải pháp.');
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  // Keep the selected category tab visible in the horizontal scroller on mobile
  useEffect(() => {
    activeTabRef.current?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [categorySlug]);

  const visibleServices = category ? services.filter((s) => s.service_type === category.slug) : services;

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'course':
        return <BookOpen className="w-6 h-6 text-indigo-500" />;
      case 'service':
        return <Code className="w-6 h-6 text-blue-500" />;
      default:
        return <Layers className="w-6 h-6 text-emerald-500" />;
    }
  };

  const categoryName = (type: string) => solutionCategories.find((c) => c.slug === type)?.name ?? type;

  const tabClass = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${
      active
        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/25'
        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-200 hover:text-blue-700'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8 sm:gap-10 py-8 sm:py-12">
      <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
        <span className="eyebrow">
          <Sparkles className="w-4 h-4" />
          {category ? 'Danh mục giải pháp' : 'Giải pháp & Dịch vụ'}
        </span>
        <h1 className="section-title text-slate-900">{category ? category.name : 'Giải Pháp & Dịch Vụ'}</h1>
        <p className="section-lead">
          {category
            ? category.desc
            : 'Tư vấn doanh nghiệp, mentoring cá nhân cùng các tool, template, workflow và prompt chất lượng cao để dự án của bạn đi nhanh hơn.'}
        </p>
      </div>

      {/* Category tabs */}
      <nav aria-label="Danh mục giải pháp" className="-mx-4 sm:mx-0">
        <div className="flex gap-2 overflow-x-auto px-4 pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Link href="/giai-phap" scroll={false} ref={!category ? activeTabRef : undefined} className={tabClass(!category)}>
            Tất cả
          </Link>
          {solutionCategories.map((c) => (
            <Link key={c.slug} href={`/giai-phap?danh-muc=${c.slug}`} scroll={false}
              ref={category?.slug === c.slug ? activeTabRef : undefined}
              className={tabClass(category?.slug === c.slug)}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </nav>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel h-96 animate-pulse bg-slate-100" />
          ))}
        </div>
      ) : error ? (
        <div className="glass-panel p-8 text-center text-rose-500 max-w-md mx-auto">{error}</div>
      ) : visibleServices.length === 0 ? (
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
            <Layers className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">
            {category ? `Mục “${category.name}” đang được cập nhật` : 'Danh sách giải pháp đang được cập nhật'}
          </h2>
          <p className="text-sm leading-relaxed text-slate-500">
            Bạn có nhu cầu cụ thể? Đặt lịch tư vấn để tôi gợi ý giải pháp phù hợp nhất.
          </p>
          <Link href="/#dat-lich-meet" className="glow-btn text-sm">
            Liên hệ tư vấn <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleServices.map((service) => (
            <div key={service.id} className="glass-panel card-lift p-6 flex flex-col justify-between sm:min-h-[380px]">
              <div className="flex flex-col gap-4">
                <div className="p-3 bg-slate-50 border border-slate-100 w-12 h-12 rounded-xl flex items-center justify-center">
                  {getServiceIcon(service.service_type)}
                </div>

                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  {categoryName(service.service_type)}
                </span>

                <h3 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                  <Link href={`/giai-phap/${service.slug}`}>{service.name}</Link>
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed line-clamp-4">{service.short_description}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col gap-4">
                <Link href={`/giai-phap/${service.slug}`} className="glow-btn w-full py-3 text-sm">
                  Chi tiết giải pháp
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Trust banner */}
      <section className="glass-panel p-6 flex flex-col md:flex-row items-center justify-around gap-6 mt-4 sm:mt-8 text-center md:text-left">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-10 h-10 text-blue-500 shrink-0" />
          <div>
            <h4 className="text-slate-900 font-bold">Tư vấn theo nhu cầu</h4>
            <p className="text-xs text-slate-500 mt-0.5">Trao đổi trực tiếp để tìm giải pháp phù hợp.</p>
          </div>
        </div>
        <div className="w-px h-12 bg-slate-100 hidden md:block" />
        <div className="flex items-center gap-3">
          <Layers className="w-10 h-10 text-indigo-500 shrink-0" />
          <div>
            <h4 className="text-slate-900 font-bold">Bàn giao Đầy đủ</h4>
            <p className="text-xs text-slate-500 mt-0.5">Bàn giao toàn bộ mã nguồn sạch cùng hướng dẫn vận hành VPS.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
