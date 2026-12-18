'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, ExternalLink, Trash2, Upload } from 'lucide-react';
import { api } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { formatBytes, uploadImage, type MediaItem } from '@/components/shared/MediaPicker';

export default function MediaPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(0);
  const [over, setOver] = useState(false);
  const [query, setQuery] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.listMedia();
      setItems(res?.data || []);
    } catch {
      showToast('Không tải được thư viện ảnh', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  const upload = async (files: File[]) => {
    const images = files.filter((f) => f.type.startsWith('image/'));
    if (!images.length) return;
    setUploading(images.length);
    let ok = 0;
    for (const f of images) {
      try {
        await uploadImage(f);
        ok++;
      } catch (e) {
        showToast(e instanceof Error ? e.message : `Lỗi tải ${f.name}`, 'error');
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (ok) showToast(`Đã tải lên ${ok} ảnh`, 'success');
    load();
  };

  const toAbsolute = (url: string) => (url.startsWith('/') ? `${window.location.origin}${url}` : url);

  const copy = async (item: MediaItem) => {
    try {
      await navigator.clipboard.writeText(toAbsolute(item.url));
      showToast('Đã chép link ảnh', 'success');
    } catch {
      showToast('Trình duyệt không cho chép, hãy mở ảnh rồi chép link', 'error');
    }
  };

  const remove = async (item: MediaItem) => {
    if (!window.confirm(`Xoá vĩnh viễn ảnh "${item.filename}"?\nBài viết nào đang dùng ảnh này sẽ bị mất ảnh.`)) return;
    try {
      await api.deleteMedia(item.filename);
      setItems((prev) => prev.filter((i) => i.filename !== item.filename));
      showToast('Đã xoá ảnh', 'success');
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Xoá thất bại', 'error');
    }
  };

  const shown = items.filter((i) => i.filename.toLowerCase().includes(query.trim().toLowerCase()));
  const totalSize = items.reduce((s, i) => s + i.size, 0);

  return (
    <div className="main-content">
      <div className="page-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">Thư viện Media</h1>
          <p className="page-description">
            {items.length} ảnh · {formatBytes(totalSize)} — dùng cho ảnh đại diện và ảnh trong bài viết
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => fileRef.current?.click()} disabled={uploading > 0}>
          {uploading > 0 ? <span className="spinner spinner-sm" /> : <Upload size={16} />}
          {uploading > 0 ? `Đang tải ${uploading} ảnh…` : 'Tải ảnh lên'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            upload(Array.from(e.target.files || []));
            e.target.value = '';
          }}
        />
      </div>

      <div
        className={`media-dropzone ${over ? 'is-over' : ''}`}
        style={{ marginBottom: '1.25rem' }}
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          upload(Array.from(e.dataTransfer.files || []));
        }}
      >
        Kéo thả ảnh vào đây hoặc bấm để chọn (jpg, png, webp, gif, avif · tối đa 15MB/ảnh)
      </div>

      <div style={{ marginBottom: '1rem', maxWidth: 360 }}>
        <input className="input" placeholder="Tìm theo tên file…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center' }}>
          <span className="spinner" />
        </div>
      ) : shown.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', padding: '2rem 0' }}>Chưa có ảnh nào.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {shown.map((item) => (
            <div key={item.filename} className="media-card">
              <div className="media-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.url} alt={item.filename} loading="lazy" />
              </div>
              <div className="media-card-info">
                <span className="media-card-name" title={item.filename}>{item.filename}</span>
                <span className="media-card-meta">
                  {formatBytes(item.size)} · {new Date(item.modified_at).toLocaleDateString('vi-VN')}
                </span>
                <div className="media-card-actions">
                  <button className="btn btn-secondary" onClick={() => copy(item)} title="Chép link ảnh">
                    <Copy size={13} /> Chép link
                  </button>
                  <a className="btn btn-ghost" href={item.url} target="_blank" rel="noopener noreferrer" title="Mở ảnh">
                    <ExternalLink size={13} />
                  </a>
                  <button className="btn btn-ghost" onClick={() => remove(item)} title="Xoá ảnh" style={{ color: 'var(--color-error)' }}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
