// frontend/src/app/giai-phap/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { api, Service } from '@/lib/api';
import PostContent from '@/components/PostContent';
import { CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function ServiceDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchService() {
      try {
        const data = await api.getService(slug);
        setService(data);
      } catch (err: any) {
        setError(err.message || 'Không tìm thấy dịch vụ/giải pháp.');
      } finally {
        setLoading(false);
      }
    }
    if (slug) fetchService();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-24 text-center flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-rose-400">{error || 'Không tìm thấy giải pháp.'}</h1>
        <Link href="/giai-phap" className="secondary-btn justify-center">
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Dịch vụ</span>
        </Link>
      </div>
    );
  }

  // Chia danh sach uu diem/quyen loi (gia dinh tu description)
  const benefits = [
    'Bàn giao toàn bộ mã nguồn sạch, cấu trúc modul hóa dễ bảo trì.',
    'Tối ưu hóa SEO On-page cơ bản cho mọi giao diện bài viết.',
    'Hỗ trợ kỹ thuật 1-1 trực tiếp qua Zalo/Meet thời hạn 3 tháng.',
    'Tài liệu hướng dẫn triển khai VPS chi tiết (PM2, systemd, Nginx).'
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8">
      {/* Back link */}
      <div>
        <Link href="/giai-phap" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-500 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại tất cả dịch vụ</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-4">
        {/* Main Content Column */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs text-indigo-500 font-bold uppercase tracking-widest">{service.service_type}</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">{service.name}</h1>
          </div>

          <div className="glass-panel p-6 leading-relaxed text-slate-600 text-sm flex flex-col gap-6">
            <h3 className="text-slate-900 font-bold text-base border-b border-slate-100 pb-2">Mô tả chi tiết dịch vụ</h3>
            <PostContent content={service.description || service.short_description || ''} />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-slate-900 font-bold text-lg">Bạn sẽ nhận được gì?</h3>
            <div className="grid grid-cols-1 gap-3">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6"><div className="glass-panel p-6 border-blue-200 sticky top-28 flex flex-col gap-4"><h2 className="text-lg font-bold text-slate-900">Tư vấn giải pháp</h2><p className="text-sm text-slate-600">Trao đổi về nhu cầu của bạn để tìm giải pháp phù hợp.</p><Link href="/#dat-lich-meet" className="glow-btn justify-center w-full py-3 text-sm">Đăng ký tư vấn</Link></div></div>
      </div>
    </div>
  );
}
