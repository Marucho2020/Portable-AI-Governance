import { ArrowLeft, Check, Copy, FileText, ListTree } from 'lucide-react';
import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Lang } from '../types';

interface DocumentViewerProps {
  lang: Lang;
  activePath: string;
  content: string;
  loading: boolean;
  filePathSet: Set<string>;
  onBackToDashboard: () => void;
  onOpenFile: (path: string) => void;
}

interface HeadingItem {
  id: string;
  level: number;
  text: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function resolveRelativeLink(currentPath: string, href: string): string | null {
  if (/^(https?:|mailto:|#)/.test(href)) return null;
  const clean = href.split('#')[0];
  if (!clean) return null;
  const baseParts = currentPath.split('/').slice(0, -1);
  for (const seg of clean.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') baseParts.pop();
    else baseParts.push(seg);
  }
  return baseParts.join('/');
}

export function DocumentViewer({
  lang,
  activePath,
  content,
  loading,
  filePathSet,
  onBackToDashboard,
  onOpenFile,
}: DocumentViewerProps) {
  const isVi = lang === 'vi';
  const [copied, setCopied] = useState(false);
  const isMarkdown = activePath.endsWith('.md');

  const headings = useMemo<HeadingItem[]>(() => {
    if (!isMarkdown) return [];
    const lines = content.split(/\r?\n/);
    const out: HeadingItem[] = [];
    let inFence = false;
    for (const line of lines) {
      if (line.trim().startsWith('```')) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      const m = line.match(/^(#{1,3})\s+(.+)$/);
      if (m) {
        const text = m[2].replace(/`/g, '').trim();
        out.push({ id: slugify(text), level: m[1].length, text });
      }
    }
    return out;
  }, [content, isMarkdown]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="flex gap-5 items-start">
      <article className="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex-wrap">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBackToDashboard}
              className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isVi ? 'Bảng Skill' : 'Dashboard'}</span>
            </button>
            <div className="flex items-center gap-1.5 min-w-0 font-mono text-xs text-slate-600">
              <FileText className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{activePath}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isVi ? 'Đã Copy' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{isVi ? 'Copy Raw' : 'Copy Raw'}</span>
              </>
            )}
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 overflow-x-auto">
          {loading ? (
            <div className="text-sm text-slate-400">{isVi ? 'Đang tải...' : 'Loading...'}</div>
          ) : isMarkdown ? (
            <div className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => {
                    const text = String(children);
                    return <h1 id={slugify(text)}>{children}</h1>;
                  },
                  h2: ({ children }) => {
                    const text = String(children);
                    return <h2 id={slugify(text)}>{children}</h2>;
                  },
                  h3: ({ children }) => {
                    const text = String(children);
                    return <h3 id={slugify(text)}>{children}</h3>;
                  },
                  a: ({ href, children }) => {
                    const resolved = href ? resolveRelativeLink(activePath, href) : null;
                    if (resolved && filePathSet.has(resolved)) {
                      return (
                        <button
                          type="button"
                          onClick={() => onOpenFile(resolved)}
                          className="text-blue-600 underline underline-offset-2 hover:text-blue-800 cursor-pointer"
                        >
                          {children}
                        </button>
                      );
                    }
                    return (
                      <a href={href} target="_blank" rel="noreferrer">
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          ) : (
            <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-xs font-mono leading-relaxed overflow-x-auto">
              <code>{content}</code>
            </pre>
          )}
        </div>
      </article>

      {/* Right Outline TOC */}
      {headings.length > 1 && (
        <aside className="hidden xl:block w-60 shrink-0 sticky top-20 bg-white border border-slate-200 rounded-xl p-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            <ListTree className="w-3.5 h-3.5" />
            <span>{isVi ? 'Mục lục nhanh' : 'On this page'}</span>
          </div>
          <ul className="space-y-1 text-xs">
            {headings.map((h, i) => (
              <li key={`${h.id}-${i}`} className={h.level === 3 ? 'pl-3' : h.level === 2 ? 'pl-1' : ''}>
                <a
                  href={`#${h.id}`}
                  className="block py-1 text-slate-600 hover:text-blue-700 truncate transition"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
