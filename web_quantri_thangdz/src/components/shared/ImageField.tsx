'use client';

import { useRef, useState } from 'react';
import { FolderOpen, ImagePlus, Trash2 } from 'lucide-react';
import MediaPicker, { uploadImage } from './MediaPicker';

interface Props {
  label?: string;
  value: string;
  onChange: (url: string) => void;
}

/** Ô "Ảnh đại diện" kiểu WordPress: tải lên, chọn từ thư viện hoặc dán link. */
export default function ImageField({ label = 'Ảnh đại diện (thumbnail)', value, onChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tải ảnh thất bại.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="form-group">
      <label className="label">{label}</label>
      <div className="image-field">
        <div className="image-field-preview">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Ảnh đại diện" />
          ) : (
            <span>Chưa có ảnh</span>
          )}
        </div>
        <div className="image-field-side">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()} disabled={uploading}>
              {uploading ? <span className="spinner spinner-sm" /> : <ImagePlus size={16} />} Tải ảnh lên
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setPickerOpen(true)}>
              <FolderOpen size={16} /> Chọn từ thư viện
            </button>
            {value && (
              <button type="button" className="btn btn-ghost" onClick={() => onChange('')}>
                <Trash2 size={16} /> Bỏ ảnh
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <input
            type="text"
            className="input"
            placeholder="Hoặc dán link ảnh: https://..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {error && <p className="form-error">{error}</p>}
        </div>
      </div>
      <MediaPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(item) => {
          onChange(item.url);
          setPickerOpen(false);
        }}
        title="Chọn ảnh đại diện"
      />
    </div>
  );
}
