// frontend/src/app/huong-dan/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api, Guide } from '@/lib/api';
import { Calendar, ArrowLeft, BookOpen, Clock, Loader2 } from 'lucide-react';
import PostContent from '@/components/PostContent';
import { isResource } from '@/lib/topics';
import { normalizeMediaUrl } from '@/lib/markdown';

export default function GuideDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const [guide, setGuide] = useState<Guide | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGuide() {
      try {
        const data = await api.getGuide(slug);
        setGuide(data);
      } catch (err: any) {
        setError(err.message || 'Không tìm thấy hướng dẫn.');
      } finally {
        setLoading(false);
      }
    }
    if (slug) fetchGuide();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (error || !guide) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-24 text-center flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-rose-400">{error || 'Không tìm thấy hướng dẫn.'}</h1>
        <Link href="/huong-dan" className="secondary-btn justify-center">
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Hướng dẫn</span>
        </Link>
      </div>
    );
  }

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20';
      case 'intermediate':
        return 'text-blue-600 bg-blue-600/10 border-blue-200';
      case 'advanced':
        return 'text-rose-300 bg-rose-500/10 border-rose-500/20';
      default:
        return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8">
      {/* Back link */}
      <div>
        <Link
          href={isResource(guide.category) ? '/kho-tai-lieu' : '/huong-dan'}
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isResource(guide.category) ? 'Quay lại Kho tài liệu' : 'Quay lại tất cả hướng dẫn'}</span>
        </Link>
      </div>

      {/* Guide Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs text-indigo-500 font-bold uppercase tracking-widest px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full">
            {guide.category}
          </span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getLevelBadge(guide.level)}`}>
            {guide.level.toUpperCase()}
          </span>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
          {guide.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>Tài liệu thực hành</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>Cập nhật: {new Date(guide.created_at).toLocaleDateString('vi-VN')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>Lê Minh Thắng</span>
          </div>
        </div>
      </div>

      {guide.thumbnail_url && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
          <img
            src={normalizeMediaUrl(guide.thumbnail_url)}
            alt={guide.title}
            className="max-h-[520px] w-full object-cover"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Summary Box */}
      {guide.summary && (
        <div className="glass-panel p-6 border-l-4 border-blue-500 bg-white text-slate-600 font-medium italic text-base leading-relaxed">
          {guide.summary}
        </div>
      )}

      {/* Content */}
      <article className="prose prose max-w-none text-sm leading-relaxed">
        <PostContent content={guide.content} />
      </article>
    </div>
  );
}
