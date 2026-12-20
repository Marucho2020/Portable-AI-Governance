import { Check, CheckCircle2, Copy, Terminal, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Lang, OsType, TargetPlatform, ValidationResult } from '../types';

interface InstallerAndValidatorProps {
  lang: Lang;
  validation: ValidationResult | null;
}

export function InstallerAndValidator({ lang, validation }: InstallerAndValidatorProps) {
  const isVi = lang === 'vi';
  const [target, setTarget] = useState<TargetPlatform>('agents');
  const [os, setOs] = useState<OsType>('unix');
  const [copied, setCopied] = useState(false);

  const installCommand = useMemo(() => {
    if (os === 'win') {
      return `.\\scripts\\install.ps1 -Target ${target} -Dest "C:\\path\\to\\your-project"`;
    }
    const dest = isVi ? '/duong-dan/toi/du-an' : '/path/to/your-project';
    return `./scripts/install.sh --target=${target} --dest=${dest}`;
  }, [os, target, isVi]);

  const handleCopy = () => {
    navigator.clipboard.writeText(installCommand).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* Installer */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Terminal className="w-4 h-4 text-slate-600" />
            <span>{isVi ? 'Cài Nhanh 1 Lệnh' : 'One-Command Installer'}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex rounded-md border border-slate-200 text-xs overflow-hidden">
              {(['agents', 'claude', 'cursor'] as TargetPlatform[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setTarget(p)}
                  className={`px-2 py-1 font-mono transition ${
                    target === p
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex rounded-md border border-slate-200 text-xs overflow-hidden">
              <button
                type="button"
                onClick={() => setOs('unix')}
                className={`px-2 py-1 ${
                  os === 'unix'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                macOS/Linux
              </button>
              <button
                type="button"
                onClick={() => setOs('win')}
                className={`px-2 py-1 ${
                  os === 'win'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                PowerShell
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 text-slate-100 rounded-lg px-3 py-2.5 font-mono text-xs overflow-x-auto">
          <code className="flex-1 whitespace-nowrap">{installCommand}</code>
          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 p-1 rounded hover:bg-slate-800 text-slate-300"
            aria-label="Copy install command"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </section>

      {/* Validator Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            {validation?.status === 'PASS' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{isVi ? 'Kết Quả Tự Kiểm Định Repo' : 'Repository Self-Check'}</span>
          </div>
          <span
            className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${
              validation?.status === 'PASS'
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {validation?.status ?? '...'}
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-slate-900">
              {validation?.skillsChecked ?? '-'}
            </div>
            <div className="text-[10px] text-slate-500">Skills</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-slate-900">
              {validation?.mdFilesChecked ?? '-'}
            </div>
            <div className="text-[10px] text-slate-500">Markdown</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-slate-900">
              {validation?.linksChecked ?? '-'}
            </div>
            <div className="text-[10px] text-slate-500">{isVi ? 'Liên kết' : 'Links'}</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-emerald-700">
              {validation?.forbiddenHits ?? 0}
            </div>
            <div className="text-[10px] text-slate-500">{isVi ? 'Từ khóa cũ' : 'Legacy Hits'}</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-emerald-700">
              {validation?.secretHits ?? 0}
            </div>
            <div className="text-[10px] text-slate-500">Secrets</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
            <div className="text-sm font-bold text-emerald-700">
              {validation?.ciWorkflowValid ? 'OK' : '-'}
            </div>
            <div className="text-[10px] text-slate-500">CI YAML</div>
          </div>
        </div>
        {validation && validation.errors.length > 0 && (
          <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2 font-mono space-y-1">
            {validation.errors.map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
