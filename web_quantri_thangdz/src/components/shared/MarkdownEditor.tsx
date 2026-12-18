'use client';

import { useRef, useState } from 'react';
import {
  Bold,
  Code,
  Columns2,
  Eye,
  FileCode2,
  FolderOpen,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link,
  List,
  ListOrdered,
  Minus,
  PenLine,
  Quote,
  Table,
} from 'lucide-react';
import MarkdownPreview from './MarkdownPreview';
import MediaPicker, { uploadImage } from './MediaPicker';

interface MarkdownEditorProps {
  id: string;
  name: string;
  value: string;
  rows?: number;
  placeholder?: string;
  onChange: (value: string) => void;
}

type Mode = 'write' | 'split' | 'preview';

/**
 * Trình soạn bài kiểu WordPress (Markdown): thanh công cụ tiếng Việt,
 * xem trước trực tiếp, chèn ảnh bằng nút / dán (Ctrl+V) / kéo thả, chọn ảnh từ thư viện.
 */
export default function MarkdownEditor({
  id,
  name,
  value,
  rows = 18,
  placeholder,
  onChange,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(0);
  const [mode, setMode] = useState<Mode>('split');
  const [dragOver, setDragOver] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState('');
  // Giữ giá trị mới nhất để các thao tác bất đồng bộ (upload) không ghi đè chữ vừa gõ.
  const valueRef = useRef(value);
  valueRef.current = value;

  const focusAt = (pos: number) => {
    requestAnimationFrame(() => {
      const ta = textareaRef.current;
      if (!ta) return;
      ta.focus();
      ta.setSelectionRange(pos, pos);
    });
  };

  const selection = () => {
    const ta = textareaRef.current;
    const len = valueRef.current.length;
    return { start: ta?.selectionStart ?? len, end: ta?.selectionEnd ?? len };
  };

  const wrapSelection = (before: string, after = before, fallback = 'chữ') => {
    const v = valueRef.current;
    const { start, end } = selection();
    const selected = v.slice(start, end) || fallback;
    const insertion = `${before}${selected}${after}`;
    onChange(v.slice(0, start) + insertion + v.slice(end));
    focusAt(start + insertion.length);
  };

  /** Chèn một khối riêng (tự thêm dòng trống trước/sau). */
  const insertBlock = (text: string, at?: number) => {
    const v = valueRef.current;
    const { start, end } = at !== undefined ? { start: at, end: at } : selection();
    const before = v.slice(0, start);
    const after = v.slice(end);
    const lead = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : '';
    const trail = after && !after.startsWith('\n') ? '\n\n' : '\n';
    const insertion = `${lead}${text}${trail}`;
    onChange(before + insertion + after);
    focusAt(start + insertion.length);
  };

  const prefixLines = (prefix: string, fallback: string, numbered = false) => {
    const v = valueRef.current;
    const { start, end } = selection();
    const selected = v.slice(start, end);
    const lines = (selected || fallback)
      .split(/\r?\n/)
      .map((line, i) => `${numbered ? `${i + 1}. ` : prefix}${line || fallback}`)
      .join('\n');
    const before = v.slice(0, start);
    const lead = before && !before.endsWith('\n') ? '\n' : '';
    const insertion = `${lead}${lines}`;
    onChange(before + insertion + v.slice(end));
    focusAt(start + insertion.length);
  };

  const uploadFiles = async (files: File[]) => {
    const images = files.filter((f) => f.type.startsWith('image/'));
    if (!images.length) return;
    setError('');
    const at = selection().start;
    setUploading((n) => n + images.length);
    const parts: string[] = [];
    for (const file of images) {
      try {
        const url = await uploadImage(file);
        const alt = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        parts.push(`![${alt}](${url})`);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Tải ảnh thất bại.');
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (parts.length) insertBlock(parts.join('\n\n'), Math.min(at, valueRef.current.length));
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const files = Array.from(e.clipboardData.files || []);
    if (files.some((f) => f.type.startsWith('image/'))) {
      e.preventDefault();
      uploadFiles(files);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    const files = Array.from(e.dataTransfer.files || []);
    setDragOver(false);
    if (files.length) {
      e.preventDefault();
      uploadFiles(files);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'b') {
      e.preventDefault();
      wrapSelection('**', '**', 'chữ đậm');
    } else if (mod && e.key.toLowerCase() === 'i') {
      e.preventDefault();
      wrapSelection('*', '*', 'chữ nghiêng');
    } else if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      wrapSelection('[', '](https://)', 'chữ hiển thị');
    } else if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      wrapSelection('  ', '', '');
    }
  };

  const tools = [
    { label: 'Tiêu đề lớn (H2)', icon: Heading2, action: () => prefixLines('## ', 'Tiêu đề') },
    { label: 'Tiêu đề nhỏ (H3)', icon: Heading3, action: () => prefixLines('### ', 'Tiêu đề nhỏ') },
    { label: 'In đậm (Ctrl+B)', icon: Bold, action: () => wrapSelection('**', '**', 'chữ đậm') },
    { label: 'In nghiêng (Ctrl+I)', icon: Italic, action: () => wrapSelection('*', '*', 'chữ nghiêng') },
    { label: 'Danh sách chấm', icon: List, action: () => prefixLines('- ', 'Ý chính') },
    { label: 'Danh sách số', icon: ListOrdered, action: () => prefixLines('', 'Bước', true) },
    { label: 'Trích dẫn / lưu ý', icon: Quote, action: () => prefixLines('> ', 'Lưu ý') },
    { label: 'Code trong dòng', icon: Code, action: () => wrapSelection('`', '`', 'lệnh') },
    { label: 'Khối code / lệnh', icon: FileCode2, action: () => insertBlock('```bash\nlệnh ở đây\n```') },
    {
      label: 'Bảng',
      icon: Table,
      action: () => insertBlock('| Cột 1 | Cột 2 |\n| --- | --- |\n| Nội dung | Nội dung |'),
    },
    { label: 'Chèn link (Ctrl+K)', icon: Link, action: () => wrapSelection('[', '](https://)', 'chữ hiển thị') },
    { label: 'Đường kẻ ngang', icon: Minus, action: () => insertBlock('---') },
  ];

  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div
      className={`markdown-editor ${dragOver ? 'is-dragover' : ''}`}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes('Files')) {
          e.preventDefault();
          setDragOver(true);
        }
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <div className="markdown-toolbar">
        <div className="markdown-toolbar-group">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button key={tool.label} type="button" className="markdown-tool-btn" title={tool.label} onClick={tool.action}>
                <Icon size={16} />
              </button>
            );
          })}
          <span className="markdown-toolbar-sep" />
          <button
            type="button"
            className="markdown-tool-btn markdown-tool-wide"
            title="Tải ảnh từ máy tính"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading > 0}
          >
            {uploading > 0 ? <span className="spinner spinner-sm" /> : <ImagePlus size={16} />}
            <span>Ảnh</span>
          </button>
          <button
            type="button"
            className="markdown-tool-btn markdown-tool-wide"
            title="Chọn ảnh từ thư viện Media"
            onClick={() => setPickerOpen(true)}
          >
            <FolderOpen size={16} />
            <span>Thư viện</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => {
              uploadFiles(Array.from(e.target.files || []));
              e.target.value = '';
            }}
          />
        </div>
        <div className="markdown-mode-switch" role="tablist">
          {([
            ['write', PenLine, 'Soạn'],
            ['split', Columns2, 'Song song'],
            ['preview', Eye, 'Xem trước'],
          ] as const).map(([m, Icon, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={`markdown-mode-btn ${mode === m ? 'is-active' : ''}`}
              onClick={() => setMode(m)}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className={`markdown-body mode-${mode}`}>
        {mode !== 'preview' && (
          <textarea
            ref={textareaRef}
            id={id}
            name={name}
            className="input markdown-textarea"
            rows={rows}
            placeholder={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onPaste={handlePaste}
            onKeyDown={handleKeyDown}
          />
        )}
        {mode !== 'write' && (
          <div className="markdown-preview-pane">
            <MarkdownPreview content={value} />
          </div>
        )}
      </div>

      <div className="markdown-statusbar">
        <span>
          {uploading > 0 ? `Đang tải ${uploading} ảnh lên…` : 'Mẹo: dán ảnh (Ctrl+V) hoặc kéo thả ảnh vào khung để chèn.'}
        </span>
        <span>
          {words.toLocaleString('vi-VN')} từ · ~{Math.max(1, Math.round(words / 220))} phút đọc
        </span>
      </div>
      {error && <p className="form-error" style={{ padding: '0 0.75rem 0.5rem' }}>{error}</p>}

      <MediaPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(item) => {
          setPickerOpen(false);
          insertBlock(`![${item.filename.replace(/\.[^.]+$/, '')}](${item.url})`);
        }}
        title="Chèn ảnh vào bài"
      />
    </div>
  );
}
