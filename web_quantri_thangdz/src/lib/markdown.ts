// Bộ đọc Markdown gọn nhẹ cho bài viết / hướng dẫn.
// Hỗ trợ: tiêu đề #..####, đoạn văn, danh sách (- / 1.), trích dẫn (>),
// khối code ```lang, bảng | a | b |, ảnh ![alt](url), đường kẻ ---.
// Video: ![mô tả](/duong-dan.mp4) đứng riêng một dòng. Nút tải file: [Tải ...](/file.zip) đứng riêng một dòng.
// Bản sao y hệt nằm ở website_thangdz/frontend/src/lib/markdown.ts — sửa thì sửa cả hai.

export type MdBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; text: string }
  | { type: 'quote'; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; start: number; items: string[] }
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; alt: string }
  | { type: 'download'; href: string; text: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'hr' };

export type MdInline =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'em'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string };

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif|svg)(\?.*)?$/i;
const VIDEO_EXT = /\.(mp4|webm)(\?.*)?$/i;
const FILE_EXT = /\.(zip|rar|7z|pdf|docx?|xlsx?|pptx?|json|csv|txt)(\?.*)?$/i;

/** Ảnh tải lên từ admin cũ từng lưu link localhost:8000 — đổi về đường dẫn công khai. */
export function normalizeMediaUrl(url: string): string {
  return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1):8000\/uploads\//i, '/api/uploads/');
}

export function isSafeUrl(url: string): boolean {
  return /^(https?:\/\/|\/(?!\/))/i.test(url);
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

export function parseMarkdown(content: string): MdBlock[] {
  const lines = (content || '').replace(/\r\n?/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    // Khối code ```lang
    const fence = line.match(/^```\s*([\w+#.-]*)\s*$/);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        body.push(lines[i]);
        i++;
      }
      i++; // bỏ dòng ``` đóng
      blocks.push({ type: 'code', lang: fence[1] || '', text: body.join('\n') });
      continue;
    }

    // Đường kẻ
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Tiêu đề
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1].length as 1 | 2 | 3 | 4, text: heading[2].trim() });
      i++;
      continue;
    }

    // Ảnh đứng riêng một dòng
    const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/);
    if (img && isSafeUrl(normalizeMediaUrl(img[2]))) {
      const src = normalizeMediaUrl(img[2]);
      blocks.push({ type: VIDEO_EXT.test(src) ? 'video' : 'image', alt: img[1], src });
      i++;
      continue;
    }
    if (/^https?:\/\/\S+$/i.test(line) && IMAGE_EXT.test(line)) {
      blocks.push({ type: 'image', alt: '', src: normalizeMediaUrl(line) });
      i++;
      continue;
    }

    // Nút tải file: link tới file đứng riêng một dòng
    const file = line.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (file && FILE_EXT.test(file[2]) && isSafeUrl(normalizeMediaUrl(file[2]))) {
      blocks.push({ type: 'download', text: file[1], href: normalizeMediaUrl(file[2]) });
      i++;
      continue;
    }

    // Bảng
    if (line.startsWith('|') && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = splitRow(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', head, rows });
      continue;
    }

    // Trích dẫn
    if (line.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quote.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'quote', lines: quote.filter((q, idx) => q || idx < quote.length - 1) });
      continue;
    }

    // Danh sách gạch đầu dòng
    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Danh sách đánh số
    const ol = line.match(/^(\d+)[.)]\s+/);
    if (ol) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', start: Number(ol[1]) || 1, items });
      continue;
    }

    blocks.push({ type: 'paragraph', text: line });
    i++;
  }

  return blocks;
}

const INLINE_RE =
  /(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<]+[^\s<.,;:!?)]|\*[^*\s][^*]*\*)/g;

export function parseInline(text: string): MdInline[] {
  const out: MdInline[] = [];
  for (const part of text.split(INLINE_RE)) {
    if (!part) continue;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      out.push({ type: 'code', text: part.slice(1, -1) });
    } else if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      out.push({ type: 'strong', text: part.slice(2, -2) });
    } else if (/^\[[^\]]+\]\([^)\s]+\)$/.test(part)) {
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)!;
      const href = normalizeMediaUrl(m[2]);
      out.push(isSafeUrl(href) ? { type: 'link', text: m[1], href } : { type: 'text', text: m[1] });
    } else if (/^https?:\/\//.test(part)) {
      out.push({ type: 'link', text: part, href: part });
    } else if (
      part.length > 2 &&
      part.startsWith('*') && part.endsWith('*')
    ) {
      out.push({ type: 'em', text: part.slice(1, -1) });
    } else {
      out.push({ type: 'text', text: part });
    }
  }
  return out;
}

/** Ước tính thời gian đọc (phút), ~220 từ/phút. */
export function readingMinutes(content: string): number {
  const words = (content || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
