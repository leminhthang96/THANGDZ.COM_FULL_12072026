'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, ExternalLink, Filter, Library, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import type { Guide, PaginatedResponse } from '@/types/index';
import { api } from '@/lib/api';
import { debounce, formatDateShort, getStatusColor, getStatusLabel } from '@/lib/utils';
import { useToast } from '@/contexts/ToastContext';
import { SECTIONS, type GuideKind } from '@/lib/sections';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import Pagination from '@/components/shared/Pagination';
import EmptyState from '@/components/shared/EmptyState';

const LEVEL_BADGE: Record<string, string> = {
  beginner: 'badge-success',
  intermediate: 'badge-warning',
  advanced: 'badge-error',
};

const LEVEL_LABEL: Record<string, string> = {
  beginner: 'Sơ cấp',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao',
};

/** Danh sách bài cho "Hướng dẫn miễn phí" hoặc "Kho tài liệu". */
export default function GuideList({ kind }: { kind: GuideKind }) {
  const section = SECTIONS[kind];
  const router = useRouter();
  const { showToast } = useToast();

  const [items, setItems] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [busyId, setBusyId] = useState<number | null>(null);
  const limit = 20;

  const debouncedSetSearch = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearch(value);
        setPage(1);
      }, 300),
    []
  );

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page, limit, kind };
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter !== 'all') params.status = statusFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;
      const res: PaginatedResponse<Guide> = await api.getGuides(params);
      setItems(res.data);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.total_pages);
    } catch {
      showToast(`Không thể tải danh sách ${section.itemName}`, 'error');
    } finally {
      setLoading(false);
    }
  }, [page, kind, debouncedSearch, statusFilter, categoryFilter, showToast, section.itemName]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const run = async (id: number, action: () => Promise<unknown>, ok: string, fail: string) => {
    if (busyId) return;
    setBusyId(id);
    try {
      await action();
      showToast(ok, 'success');
      fetchItems();
    } catch {
      showToast(fail, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = (g: Guide) => {
    if (!confirm(`Xoá ${section.itemName} "${g.title}"? Không thể hoàn tác.`)) return;
    run(g.id, () => api.deleteGuide(g.id), `Đã xoá ${section.itemName}`, 'Xoá thất bại');
  };

  const editHref = (id: number) => `${section.base}/${id}/edit`;
  const Icon = kind === 'resources' ? Library : BookOpen;

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">{section.label}</h1>
          <p className="page-description">{section.description}</p>
        </div>
        <button className="btn btn-primary" onClick={() => router.push(`${section.base}/create`)}>
          <Plus size={16} /> Thêm {section.itemName} mới
        </button>
      </div>

      {/* Lọc nhanh theo danh mục */}
      <div className="category-chips">
        {['all', ...section.categories].map((c) => (
          <button
            key={c}
            type="button"
            className={`category-chip ${categoryFilter === c ? 'is-active' : ''}`}
            onClick={() => {
              setCategoryFilter(c);
              setPage(1);
            }}
          >
            {c === 'all' ? 'Tất cả' : c}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              className="input"
              placeholder="Tìm theo tiêu đề hoặc tóm tắt..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                debouncedSetSearch(e.target.value);
              }}
              style={{ paddingLeft: '2.5rem', width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={14} style={{ color: 'var(--text-muted)' }} />
            <select
              className="select"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              style={{ minWidth: 160 }}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="draft">Nháp</option>
              <option value="published">Đã xuất bản</option>
              <option value="archived">Lưu trữ</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <LoadingSpinner />
        ) : items.length === 0 ? (
          <EmptyState
            title={`Chưa có ${section.itemName} nào`}
            description={`Bấm "Thêm ${section.itemName} mới" để viết bài đầu tiên, hoặc đổi bộ lọc.`}
            icon={<Icon size={40} />}
          />
        ) : (
          <>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Tiêu đề</th>
                    <th>Danh mục</th>
                    <th>Cấp độ</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th style={{ textAlign: 'right' }}>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((g) => (
                    <tr key={g.id} style={{ cursor: 'pointer' }} onClick={() => router.push(editHref(g.id))}>
                      <td style={{ fontWeight: 500, maxWidth: 360 }}>
                        <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {g.title}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-muted">{g.category ?? '—'}</span>
                      </td>
                      <td>
                        <span className={`badge ${LEVEL_BADGE[g.level] ?? 'badge-muted'}`}>{LEVEL_LABEL[g.level] ?? g.level}</span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusColor(g.status)}`}>{getStatusLabel(g.status)}</span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{formatDateShort(g.created_at)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }} onClick={(e) => e.stopPropagation()}>
                          <button className="btn btn-sm btn-ghost" onClick={() => router.push(editHref(g.id))} title="Sửa">
                            <Pencil size={14} />
                          </button>
                          {g.status === 'published' && (
                            <a
                              className="btn btn-sm btn-ghost"
                              href={`${section.publicPath}/${g.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Xem trên website"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                          {g.status !== 'published' ? (
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={() => run(g.id, () => api.publishGuide(g.id), 'Đã xuất bản', 'Xuất bản thất bại')}
                              disabled={busyId === g.id}
                            >
                              {busyId === g.id ? <span className="spinner spinner-sm" /> : 'Xuất bản'}
                            </button>
                          ) : (
                            <button
                              className="btn btn-sm btn-ghost"
                              onClick={() => run(g.id, () => api.archiveGuide(g.id), 'Đã ẩn bài (lưu trữ)', 'Lưu trữ thất bại')}
                              disabled={busyId === g.id}
                              title="Ẩn khỏi website nhưng không xoá"
                            >
                              {busyId === g.id ? <span className="spinner spinner-sm" /> : 'Ẩn bài'}
                            </button>
                          )}
                          <button
                            className="btn btn-sm btn-ghost"
                            onClick={() => handleDelete(g)}
                            disabled={busyId === g.id}
                            title="Xoá"
                            style={{ color: 'var(--color-error)' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Tổng: {total} {section.itemName}
              </span>
              {totalPages > 1 && (
                <Pagination page={page} totalPages={totalPages} total={total} limit={limit} onPageChange={setPage} />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
