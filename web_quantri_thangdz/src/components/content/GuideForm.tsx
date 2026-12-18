'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink, Save, Send, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { SECTIONS, kindOfCategory, normalizeCategory, type GuideKind } from '@/lib/sections';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import MarkdownEditor from '@/components/shared/MarkdownEditor';
import ImageField from '@/components/shared/ImageField';

const LEVELS = [
  { value: 'beginner', label: 'Sơ cấp' },
  { value: 'intermediate', label: 'Trung cấp' },
  { value: 'advanced', label: 'Nâng cao' },
];

const STATUS_LABEL: Record<string, string> = {
  draft: 'Nháp (chưa hiện trên website)',
  published: 'Đã xuất bản',
  archived: 'Đã ẩn (lưu trữ)',
};

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

type FormState = {
  title: string;
  slug: string;
  summary: string;
  category: string;
  level: string;
  status: string;
  content: string;
  thumbnail_url: string;
};

/** Form thêm / sửa bài cho "Hướng dẫn miễn phí" hoặc "Kho tài liệu" (bố cục kiểu WordPress). */
export default function GuideForm({ kind, id }: { kind: GuideKind; id?: number }) {
  const section = SECTIONS[kind];
  const isEdit = id !== undefined;
  const router = useRouter();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<FormState>({
    title: '',
    slug: '',
    summary: '',
    category: section.categories[0],
    level: 'beginner',
    status: 'draft',
    content: '',
    thumbnail_url: '',
  });

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'title' && !slugTouched) next.slug = generateSlug(value);
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const load = useCallback(async () => {
    if (!isEdit) return;
    try {
      const d = await api.getGuide(id!);
      setForm({
        title: d.title ?? '',
        slug: d.slug ?? '',
        summary: d.summary ?? '',
        category: d.category ?? '',
        level: d.level ?? 'beginner',
        status: d.status ?? 'draft',
        content: d.content ?? '',
        thumbnail_url: d.thumbnail_url ?? '',
      });
      // Bài thuộc mục kia (vd mở nhầm đường dẫn) thì chuyển sang đúng mục.
      const realKind = kindOfCategory(d.category);
      if (realKind !== kind) router.replace(`${SECTIONS[realKind].base}/${id}/edit`);
    } catch {
      showToast(`Không thể tải ${section.itemName}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [id, isEdit, kind, router, section.itemName, showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Hãy nhập tiêu đề';
    if (!form.slug.trim()) e.slug = 'Hãy nhập đường dẫn (slug)';
    if (!form.content.trim()) e.content = 'Nội dung đang trống';
    if (!form.category.trim()) e.category = 'Hãy chọn danh mục';
    setErrors(e);
    if (Object.keys(e).length) window.scrollTo({ top: 0, behavior: 'smooth' });
    return Object.keys(e).length === 0;
  };

  const save = async (status: string) => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        status,
        category: form.category.trim(),
        summary: form.summary || null,
        thumbnail_url: form.thumbnail_url || null,
      };
      if (isEdit) {
        await api.updateGuide(id!, payload);
        setForm((p) => ({ ...p, status }));
        showToast(status === 'published' ? 'Đã cập nhật và xuất bản' : 'Đã lưu', 'success');
      } else {
        const created = await api.createGuide(payload);
        showToast(status === 'published' ? 'Đã xuất bản bài mới' : 'Đã lưu nháp', 'success');
        const newId = created?.id ?? created?.data?.id;
        router.push(newId ? `${section.base}/${newId}/edit` : section.base);
      }
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Lưu thất bại', 'error');
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!isEdit) return;
    if (!confirm(`Xoá ${section.itemName} "${form.title}"? Không thể hoàn tác.`)) return;
    try {
      await api.deleteGuide(id!);
      showToast(`Đã xoá ${section.itemName}`, 'success');
      router.push(section.base);
    } catch {
      showToast('Xoá thất bại', 'error');
    }
  };

  if (loading) return <LoadingSpinner />;

  const categoryKnown = section.categories.some((c) => normalizeCategory(c) === normalizeCategory(form.category));
  const categoryOptions = categoryKnown || !form.category ? section.categories : [...section.categories, form.category];

  return (
    <div className="main-content">
      <button className="btn btn-ghost" onClick={() => router.push(section.base)} style={{ marginBottom: '0.75rem', padding: '0.5rem 0' }}>
        <ArrowLeft size={16} /> {section.label}
      </button>

      <div className="page-header" style={{ marginBottom: '1.25rem' }}>
        <div>
          <h1 className="page-title">{isEdit ? `Sửa ${section.itemName}` : `Thêm ${section.itemName} mới`}</h1>
          <p className="page-description">{section.description}</p>
        </div>
      </div>

      <div className="editor-layout">
        {/* Cột chính */}
        <div className="editor-main">
          <div className="card editor-card">
            <input
              className={`input editor-title-input ${errors.title ? 'input-error' : ''}`}
              placeholder="Nhập tiêu đề bài viết"
              value={form.title}
              onChange={(e) => setField('title', e.target.value)}
            />
            {errors.title && <p className="form-error">{errors.title}</p>}

            <div className="editor-slug">
              <span>Đường dẫn: {section.publicPath}/</span>
              <input
                className={`input ${errors.slug ? 'input-error' : ''}`}
                value={form.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setField('slug', generateSlug(e.target.value));
                }}
                placeholder="tu-dong-tao-tu-tieu-de"
              />
            </div>
            {isEdit && form.status === 'published' && (
              <p className="editor-hint">Bài đã xuất bản: đổi đường dẫn sẽ làm link cũ (đã chia sẻ) không mở được.</p>
            )}

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="label">Tóm tắt (hiện ở thẻ bài và kết quả Google)</label>
              <textarea
                className="input"
                rows={2}
                placeholder="1-2 câu giới thiệu nội dung bài"
                value={form.summary}
                onChange={(e) => setField('summary', e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="label">Nội dung</label>
              <MarkdownEditor
                id="content"
                name="content"
                placeholder="Viết nội dung ở đây. Dùng thanh công cụ để chèn tiêu đề, ảnh, khối lệnh..."
                value={form.content}
                onChange={(v) => setField('content', v)}
              />
              {errors.content && <p className="form-error">{errors.content}</p>}
            </div>
          </div>
        </div>

        {/* Cột phải */}
        <aside className="editor-side">
          <div className="card side-box">
            <h3 className="side-box-title">Đăng bài</h3>
            <p className="side-box-meta">
              Trạng thái: <strong>{STATUS_LABEL[form.status] ?? form.status}</strong>
            </p>
            <div className="side-box-actions">
              <button className="btn btn-secondary" onClick={() => save('draft')} disabled={saving}>
                <Save size={15} /> {form.status === 'published' ? 'Chuyển về nháp' : 'Lưu nháp'}
              </button>
              <button className="btn btn-primary" onClick={() => save('published')} disabled={saving}>
                {saving ? <span className="spinner spinner-sm" /> : <Send size={15} />}
                {form.status === 'published' ? 'Cập nhật' : 'Xuất bản'}
              </button>
            </div>
            {isEdit && form.status === 'published' && (
              <a className="btn btn-ghost side-box-link" href={`${section.publicPath}/${form.slug}`} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={14} /> Xem trên website
              </a>
            )}
            {isEdit && form.status === 'published' && (
              <button className="btn btn-ghost side-box-link" onClick={() => save('archived')} disabled={saving}>
                Ẩn khỏi website (lưu trữ)
              </button>
            )}
            {isEdit && (
              <button className="btn btn-ghost side-box-link" onClick={remove} style={{ color: 'var(--color-error)' }}>
                <Trash2 size={14} /> Xoá bài này
              </button>
            )}
          </div>

          <div className="card side-box">
            <h3 className="side-box-title">Danh mục</h3>
            <div className="category-radio-list">
              {categoryOptions.map((c) => (
                <label key={c} className={`category-radio ${form.category === c ? 'is-active' : ''}`}>
                  <input type="radio" name="category" value={c} checked={form.category === c} onChange={() => setField('category', c)} />
                  {c}
                </label>
              ))}
            </div>
            {errors.category && <p className="form-error">{errors.category}</p>}
          </div>

          <div className="card side-box">
            <h3 className="side-box-title">Cấp độ</h3>
            <select className="select" value={form.level} onChange={(e) => setField('level', e.target.value)} style={{ width: '100%' }}>
              {LEVELS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div className="card side-box">
            <ImageField value={form.thumbnail_url} onChange={(url) => setField('thumbnail_url', url)} />
          </div>
        </aside>
      </div>
    </div>
  );
}
