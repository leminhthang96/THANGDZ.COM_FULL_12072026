'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ImagePlus, X } from 'lucide-react';
import { api } from '@/lib/api';

export interface MediaItem {
  filename: string;
  url: string;
  size: number;
  modified_at: string;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

/** Tải một ảnh lên và trả về URL công khai. */
export async function uploadImage(file: File): Promise<string> {
  const res = await api.uploadMedia(file);
  const url = res?.data?.url || res?.url;
  if (!url) throw new Error('Không nhận được đường dẫn ảnh.');
  return url as string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (item: MediaItem) => void;
  title?: string;
}

/** Hộp chọn ảnh từ thư viện Media (giống "Thêm media" của WordPress). */
export default function MediaPicker({ open, onClose, onSelect, title = 'Chọn ảnh từ thư viện' }: Props) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.listMedia();
      setItems(res?.data || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không tải được thư viện.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      setSelected(null);
      load();
    }
  }, [open, load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError('');
    try {
      for (const f of files) await uploadImage(f);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tải ảnh thất bại.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (!open) return null;
  const current = items.find((i) => i.filename === selected);

  return (
    <div className="media-modal-backdrop" onClick={onClose}>
      <div className="media-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="media-modal-head">
          <h3>{title}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()} disabled={uploading}>
              {uploading ? <span className="spinner spinner-sm" /> : <ImagePlus size={16} />} Tải ảnh lên
            </button>
            <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={handleUpload} />
            <button type="button" className="btn btn-ghost" onClick={onClose} aria-label="Đóng">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="media-modal-body">
          {error && <p className="form-error" style={{ marginBottom: '0.75rem' }}>{error}</p>}
          {loading ? (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <span className="spinner" />
            </div>
          ) : items.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', padding: '2rem', textAlign: 'center' }}>
              Thư viện chưa có ảnh nào. Bấm &quot;Tải ảnh lên&quot; để thêm.
            </p>
          ) : (
            <div className="media-grid">
              {items.map((it) => (
                <button
                  type="button"
                  key={it.filename}
                  className={`media-tile ${selected === it.filename ? 'is-selected' : ''}`}
                  onClick={() => setSelected(it.filename)}
                  onDoubleClick={() => onSelect(it)}
                  title={it.filename}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.url} alt={it.filename} loading="lazy" />
                  {selected === it.filename && (
                    <span className="media-tile-check">
                      <Check size={14} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="media-modal-foot">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            {current ? `${current.filename} · ${formatBytes(current.size)}` : 'Bấm chọn một ảnh (nhấp đúp để chèn nhanh).'}
          </span>
          <button type="button" className="btn btn-primary" disabled={!current} onClick={() => current && onSelect(current)}>
            Dùng ảnh này
          </button>
        </div>
      </div>
    </div>
  );
}
