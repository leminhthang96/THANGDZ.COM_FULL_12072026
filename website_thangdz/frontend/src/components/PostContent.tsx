'use client';

import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { parseInline, parseMarkdown, type MdBlock } from '@/lib/markdown';

function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((node, i) => {
        switch (node.type) {
          case 'strong':
            return <strong key={i} className="font-bold text-slate-900">{node.text}</strong>;
          case 'em':
            return <em key={i}>{node.text}</em>;
          case 'code':
            return (
              <code key={i} className="rounded-md bg-blue-50 px-1.5 py-0.5 font-mono text-[0.88em] text-blue-700">
                {node.text}
              </code>
            );
          case 'link': {
            const external = /^https?:\/\//.test(node.href);
            return (
              <a
                key={i}
                href={node.href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="font-medium text-blue-600 underline decoration-blue-300 underline-offset-4 hover:text-blue-800"
              >
                {node.text}
              </a>
            );
          }
          default:
            return <span key={i}>{node.text}</span>;
        }
      })}
    </>
  );
}

function CodeBlock({ lang, text }: { lang: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* trình duyệt chặn clipboard thì thôi */
    }
  };
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">{lang || 'code'}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Đã chép' : 'Sao chép'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-100 sm:text-sm">
        <code className="font-mono">{text}</code>
      </pre>
    </div>
  );
}

function Block({ block }: { block: MdBlock }) {
  switch (block.type) {
    case 'heading': {
      if (block.level <= 2) {
        return (
          <h2 className="mt-6 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-slate-900 md:text-[1.75rem]">
            <Inline text={block.text} />
          </h2>
        );
      }
      if (block.level === 3) {
        return (
          <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900">
            <Inline text={block.text} />
          </h3>
        );
      }
      return (
        <h4 className="mt-2 text-lg font-bold text-slate-900">
          <Inline text={block.text} />
        </h4>
      );
    }
    case 'paragraph':
      return (
        <p className="text-slate-600">
          <Inline text={block.text} />
        </p>
      );
    case 'code':
      return <CodeBlock lang={block.lang} text={block.text} />;
    case 'quote':
      return (
        <blockquote className="rounded-r-xl border-l-4 border-blue-500 bg-blue-50/70 px-5 py-4 text-slate-700">
          {block.lines.map((l, i) => (
            <p key={i} className={l ? '' : 'h-2'}>
              <Inline text={l} />
            </p>
          ))}
        </blockquote>
      );
    case 'ul':
      return (
        <ul className="flex flex-col gap-2 text-slate-600">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-blue-500" />
              <span className="flex-1">
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="flex flex-col gap-2 text-slate-600">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="min-w-6 flex-none font-bold text-blue-600">{block.start + i}.</span>
              <span className="flex-1">
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case 'image':
      return (
        <figure className="flex flex-col items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt || 'Ảnh minh hoạ'}
            loading="lazy"
            className="max-h-[600px] max-w-full rounded-xl border border-slate-200 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {block.alt && <figcaption className="text-center text-sm text-slate-500">{block.alt}</figcaption>}
        </figure>
      );
    case 'video':
      return (
        <figure className="flex flex-col items-center gap-2">
          <video
            src={`${block.src}#t=0.001`}
            controls
            playsInline
            preload="metadata"
            aria-label={block.alt || 'Video minh hoạ'}
            className="max-h-[640px] max-w-full rounded-2xl border border-slate-200 bg-slate-100 shadow-lg"
          />
          {block.alt && <figcaption className="text-center text-sm text-slate-500">{block.alt}</figcaption>}
        </figure>
      );
    case 'download':
      return (
        <a
          href={block.href}
          download
          className="flex items-center justify-center gap-2.5 self-start rounded-xl bg-blue-600 px-6 py-3.5 text-base font-bold leading-snug text-white shadow-md transition-colors hover:bg-blue-700"
        >
          <Download className="h-5 w-5 flex-none" />
          {block.text}
        </a>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[480px] border-collapse text-left text-[0.95rem]">
            <thead className="bg-slate-50">
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-slate-100 last:border-0">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top text-slate-600">
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'hr':
      return <hr className="my-2 border-slate-200" />;
  }
}

export default function PostContent({ content }: { content: string }) {
  const blocks = parseMarkdown(content);
  return (
    <div className="flex flex-col gap-5 text-base leading-8 md:text-[1.07rem] md:leading-[1.9]">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}
