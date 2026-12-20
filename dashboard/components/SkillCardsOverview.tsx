import {
  BookOpen,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Pin,
  PinOff,
  StickyNote,
} from 'lucide-react';
import { useState } from 'react';
import {
  Lang,
  PersonalSkillMap,
  PersonalSkillState,
  SkillMeta,
  ValidationResult,
} from '../types';
import { InstallerAndValidator } from './InstallerAndValidator';

interface SkillCardsOverviewProps {
  skills: SkillMeta[];
  totalFiles: number;
  lang: Lang;
  searchQuery: string;
  validation: ValidationResult | null;
  personalMap: PersonalSkillMap;
  onUpdatePersonal: (skillId: string, patch: Partial<PersonalSkillState>) => void;
  onOpenFile: (path: string) => void;
}

type StatusFilter = 'all' | 'pinned' | 'active' | 'review' | 'paused';

const STATUS_STYLE: Record<PersonalSkillState['status'], string> = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  review: 'bg-amber-50 text-amber-700 border-amber-200',
  paused: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function SkillCardsOverview({
  skills,
  totalFiles,
  lang,
  searchQuery,
  validation,
  personalMap,
  onUpdatePersonal,
  onOpenFile,
}: SkillCardsOverviewProps) {
  const isVi = lang === 'vi';
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);

  const getPersonal = (id: string): PersonalSkillState =>
    personalMap[id] ?? { pinned: false, status: 'active', note: '' };

  const totalTemplates = skills.reduce((sum, s) => sum + s.templates.length, 0);
  const totalCommands = skills.reduce((sum, s) => sum + s.commands.length, 0);
  const pinnedCount = skills.filter((s) => getPersonal(s.id).pinned).length;

  const q = searchQuery.trim().toLowerCase();
  const filteredSkills = skills
    .filter((skill) => {
      const p = getPersonal(skill.id);
      if (filter === 'pinned' && !p.pinned) return false;
      if (filter === 'active' && p.status !== 'active') return false;
      if (filter === 'review' && p.status !== 'review') return false;
      if (filter === 'paused' && p.status !== 'paused') return false;
      if (!q) return true;
      return (
        skill.id.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        skill.commands.some((c) => c.toLowerCase().includes(q)) ||
        skill.templates.some((t) => t.toLowerCase().includes(q)) ||
        p.note.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => Number(getPersonal(b.id).pinned) - Number(getPersonal(a.id).pinned));

  const copyInvokePrompt = (skillId: string) => {
    const cmd = isVi
      ? `Áp dụng skill \`${skillId}\` theo file \`skills/${skillId}/SKILL.md\`.`
      : `Follow the \`${skillId}\` skill defined in \`skills/${skillId}/SKILL.md\`.`;
    navigator.clipboard.writeText(cmd).then(() => {
      setCopiedId(skillId);
      setTimeout(() => setCopiedId(null), 1500);
    });
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            {isVi ? 'Tổng số Skill' : 'Total Skills'}
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{skills.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {isVi ? `${pinnedCount} đã ghim` : `${pinnedCount} pinned`}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            {isVi ? 'Lệnh con (Commands)' : 'Sub-Commands'}
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{totalCommands}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {isVi ? 'Slash & Natural Language' : 'Slash & Natural Language'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            {isVi ? 'Templates sẵn dùng' : 'Ready Templates'}
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{totalTemplates}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {isVi ? 'Mở & copy nhanh 1 click' : 'One-click preview & copy'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500 font-medium">
            {isVi ? 'Tệp trong bộ Kit' : 'Kit Files Indexed'}
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{totalFiles}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            {isVi ? 'Dashboard tách riêng ở dashboard/' : 'Isolated in dashboard/'}
          </div>
        </div>
      </div>

      {/* Installer + Validator */}
      <InstallerAndValidator lang={lang} validation={validation} />

      {/* Filter Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-base font-bold text-slate-900">
          {isVi ? 'Danh sách & Quản lý Skills' : 'Skills Library & Manager'}
        </h2>
        <div className="flex items-center gap-1.5 flex-wrap text-xs font-medium">
          {(
            [
              { id: 'all', vi: 'Tất cả', en: 'All' },
              { id: 'pinned', vi: 'Đã ghim', en: 'Pinned' },
              { id: 'active', vi: 'Đang dùng', en: 'Active' },
              { id: 'review', vi: 'Cần rà soát', en: 'Review' },
              { id: 'paused', vi: 'Tạm dừng', en: 'Paused' },
            ] as { id: StatusFilter; vi: string; en: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-2.5 py-1 rounded-md border transition ${
                filter === item.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isVi ? item.vi : item.en}
            </button>
          ))}
        </div>
      </div>

      {/* Skill Cards */}
      {filteredSkills.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
          {isVi ? 'Không tìm thấy skill phù hợp bộ lọc.' : 'No skills match your current filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSkills.map((skill) => {
            const p = getPersonal(skill.id);
            const isEditingNote = editingNoteId === skill.id;
            return (
              <div
                key={skill.id}
                className={`bg-white border rounded-xl p-5 flex flex-col gap-4 transition ${
                  p.pinned ? 'border-amber-300 shadow-xs' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-mono text-sm font-bold text-slate-900 truncate">
                        {skill.id}
                      </h3>
                      <div className="text-[11px] text-slate-400">
                        {skill.lineCount} {isVi ? 'dòng' : 'lines'} · {skill.templates.length}{' '}
                        templates
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <select
                      aria-label={`Status for ${skill.id}`}
                      value={p.status}
                      onChange={(e) =>
                        onUpdatePersonal(skill.id, {
                          status: e.target.value as PersonalSkillState['status'],
                        })
                      }
                      className={`text-[11px] font-medium px-2 py-0.5 rounded border cursor-pointer focus:outline-none ${STATUS_STYLE[p.status]}`}
                    >
                      <option value="active">{isVi ? 'Đang dùng' : 'Active'}</option>
                      <option value="review">{isVi ? 'Cần rà soát' : 'Review'}</option>
                      <option value="paused">{isVi ? 'Tạm dừng' : 'Paused'}</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => onUpdatePersonal(skill.id, { pinned: !p.pinned })}
                      className={`p-1 rounded-md transition ${
                        p.pinned
                          ? 'text-amber-500 bg-amber-50 hover:bg-amber-100'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                      }`}
                      title={p.pinned ? (isVi ? 'Bỏ ghim' : 'Unpin') : isVi ? 'Ghim' : 'Pin'}
                    >
                      {p.pinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {skill.description}
                </p>

                {/* Commands */}
                {skill.commands.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                      {isVi ? 'Lệnh hỗ trợ' : 'Commands'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.commands.map((cmd) => (
                        <span
                          key={cmd}
                          className="text-[11px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                        >
                          {cmd}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Templates */}
                {skill.templates.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                      {isVi ? 'Đọc nhanh Template' : 'Quick Templates'}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.templates.slice(0, 4).map((tpl) => (
                        <button
                          key={tpl}
                          type="button"
                          onClick={() => onOpenFile(`skills/${skill.id}/templates/${tpl}`)}
                          className="inline-flex items-center gap-1 text-[11px] bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-600 border border-slate-200 hover:border-blue-200 px-2 py-0.5 rounded transition max-w-full"
                        >
                          <FileText className="w-3 h-3 shrink-0" />
                          <span className="truncate">{tpl.replace(/\.template\.md$|\.md$/, '')}</span>
                        </button>
                      ))}
                      {skill.templates.length > 4 && (
                        <button
                          type="button"
                          onClick={() => onOpenFile(`skills/${skill.id}/README.md`)}
                          className="text-[11px] text-blue-600 hover:underline px-1.5 py-0.5"
                        >
                          +{skill.templates.length - 4}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Personal Note */}
                <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                      <StickyNote className="w-3 h-3" />
                      {isVi ? 'Ghi chú cá nhân' : 'Personal Note'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingNoteId(isEditingNote ? null : skill.id)}
                      className="text-[11px] text-blue-600 hover:underline"
                    >
                      {isEditingNote ? (isVi ? 'Xong' : 'Done') : isVi ? 'Sửa' : 'Edit'}
                    </button>
                  </div>
                  {isEditingNote ? (
                    <textarea
                      rows={2}
                      value={p.note}
                      onChange={(e) => onUpdatePersonal(skill.id, { note: e.target.value })}
                      placeholder={
                        isVi
                          ? 'Ghi chú riêng của bạn (chỉ lưu trên trình duyệt)...'
                          : 'Your personal note (saved in browser localStorage)...'
                      }
                      className="w-full text-xs bg-white border border-slate-200 rounded p-1.5 focus:outline-none focus:border-blue-500 resize-none"
                    />
                  ) : (
                    <p className="text-xs text-slate-600 italic truncate">
                      {p.note ||
                        (isVi
                          ? 'Chưa có ghi chú riêng.'
                          : 'No personal note yet.')}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-auto pt-2 flex items-center gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenFile(`skills/${skill.id}/SKILL.md`)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-white hover:bg-blue-600 transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isVi ? 'Đọc SKILL.md' : 'Read SKILL.md'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenFile(`skills/${skill.id}/README.md`)}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
                  >
                    README
                  </button>
                  <button
                    type="button"
                    onClick={() => copyInvokePrompt(skill.id)}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
                    title={isVi ? 'Copy câu lệnh gọi skill' : 'Copy invoke prompt'}
                  >
                    {copiedId === skill.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Read Docs Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          {isVi ? 'Đọc nhanh tài liệu quản trị chính' : 'Quick Access Governance Docs'}
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            'AI_PROJECT_GOVERNANCE.md',
            'INVOCATION_GUIDE.md',
            'rules/OPERATIONAL_GOVERNANCE_RULES.md',
            'VALIDATION_REPORT.md',
            isVi ? 'README.vi.md' : 'README.md',
          ].map((docPath) => (
            <button
              key={docPath}
              type="button"
              onClick={() => onOpenFile(docPath)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition"
            >
              <FileText className="w-3.5 h-3.5 opacity-70" />
              <span>{docPath}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
