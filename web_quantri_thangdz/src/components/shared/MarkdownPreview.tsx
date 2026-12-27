'use client';

import { parseInline, parseMarkdown, type MdBlock } from '@/lib/markdown';

/** Hiển thị trước nội dung Markdown gần giống trên website (nền sáng). */

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((n, i) => {
        if (n.type === 'strong') return <strong key={i}>{n.text}</strong>;
        if (n.type === 'em') return <em key={i}>{n.text}</em>;
        if (n.type === 'code') return <code key={i} className="md-code-inline">{n.text}</code>;
        if (n.type === 'link')
          return (
            <a key={i} href={n.href} target="_blank" rel="noopener noreferrer">
              {n.text}
            </a>
          );
        return <span key={i}>{n.text}</span>;
      })}
    </>
  );
}

function Block({ b }: { b: MdBlock }) {
  switch (b.type) {
    case 'heading':
      if (b.level <= 2) return <h2><Inline text={b.text} /></h2>;
      if (b.level === 3) return <h3><Inline text={b.text} /></h3>;
      return <h4><Inline text={b.text} /></h4>;
    case 'paragraph':
      return <p><Inline text={b.text} /></p>;
    case 'code':
      return (
        <pre className="md-pre">
          <span className="md-pre-lang">{b.lang || 'code'}</span>
          <code>{b.text}</code>
        </pre>
      );
    case 'quote':
      return (
        <blockquote>
          {b.lines.map((l, i) => (
            <p key={i}><Inline text={l} /></p>
          ))}
        </blockquote>
      );
    case 'ul':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}><Inline text={it} /></li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol start={b.start}>
          {b.items.map((it, i) => (
            <li key={i}><Inline text={it} /></li>
          ))}
        </ol>
      );
    case 'image':
      return (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.src} alt={b.alt} />
          {b.alt && <figcaption>{b.alt}</figcaption>}
        </figure>
      );
    case 'video':
      return (
        <figure>
          <video src={`${b.src}#t=0.001`} controls playsInline preload="metadata" />
          {b.alt && <figcaption>{b.alt}</figcaption>}
        </figure>
      );
    case 'download':
      return (
        <p>
          <a href={b.href} download className="md-download">{b.text}</a>
        </p>
      );
    case 'table':
      return (
        <div className="md-table-wrap">
          <table>
            <thead>
              <tr>{b.head.map((h, i) => <th key={i}><Inline text={h} /></th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => <td key={ci}><Inline text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'hr':
      return <hr />;
  }
}

export default function MarkdownPreview({ content }: { content: string }) {
  const blocks = parseMarkdown(content);
  if (!blocks.length) {
    return <div className="md-preview md-preview-empty">Chưa có nội dung để xem trước.</div>;
  }
  return (
    <div className="md-preview">
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}
