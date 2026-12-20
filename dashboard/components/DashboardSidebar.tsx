import { FileCode2, FileText, FolderGit2, LayoutGrid, Pin, Search } from 'lucide-react';
import { KitFile, KitResponse, Lang, PersonalSkillMap, ViewMode } from '../types';

interface DashboardSidebarProps {
  kit: KitResponse | null;
  lang: Lang;
  viewMode: ViewMode;
  activePath: string;
  searchQuery: string;
  sidebarOpen: boolean;
  personalMap: PersonalSkillMap;
  onSearchChange: (q: string) => void;
  onSelectDashboard: () => void;
  onSelectFile: (path: string) => void;
}

export function DashboardSidebar({
  kit,
  lang,
  viewMode,
  activePath,
  searchQuery,
  sidebarOpen,
  personalMap,
  onSearchChange,
  onSelectDashboard,
  onSelectFile,
}: DashboardSidebarProps) {
  const isVi = lang === 'vi';
  const q = searchQuery.trim().toLowerCase();

  const matchesQuery = (f: KitFile) =>
    !q || f.path.toLowerCase().includes(q) || f.name.toLowerCase().includes(q);

  const files = kit?.files ?? [];
  const docs = files.filter((f) => f.category === 'docs' && matchesQuery(f));
  const rules = files.filter((f) => f.category === 'rules' && matchesQuery(f));
  const automation = files.filter(
    (f) => (f.category === 'scripts' || f.category === 'github') && matchesQuery(f)
  );
  const community = files.filter((f) => f.category === 'community' && matchesQuery(f));

  const skills = (kit?.skills ?? []).map((skill) => ({
    skill,
    files: files.filter((f) => f.category === 'skills' && f.skill === skill.id && matchesQuery(f)),
  }));

  const visibleSkills = skills.filter(
    (entry) =>
      !q ||
      entry.skill.id.toLowerCase().includes(q) ||
      entry.skill.description.toLowerCase().includes(q) ||
      entry.files.length > 0
  );

  return (
    <aside
      className={`${
        sidebarOpen ? 'fixed inset-y-16 left-0 z-20 w-72 shadow-xl' : 'hidden'
      } lg:block lg:static lg:w-72 lg:shadow-none bg-white border-r border-slate-200 overflow-y-auto shrink-0`}
    >
      <nav className="p-4 space-y-5 text-sm">
        {/* Mobile search */}
        <div className="md:hidden relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isVi ? 'Tìm nhanh...' : 'Search...'}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Overview Button */}
        <div>
          <button
            type="button"
            onClick={onSelectDashboard}
            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left font-medium transition ${
              viewMode === 'dashboard'
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <LayoutGrid className="w-4 h-4 shrink-0" />
            <span>{isVi ? 'Tổng quan Skills' : 'Skills Overview'}</span>
            <span
              className={`ml-auto text-[11px] font-mono px-1.5 py-0.5 rounded ${
                viewMode === 'dashboard' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {kit?.skills.length ?? 0}
            </span>
          </button>
        </div>

        {/* Skills */}
        {visibleSkills.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {isVi ? '3 Skill Cốt Lõi' : 'Core Skills'}
            </div>
            <div className="space-y-3">
              {visibleSkills.map(({ skill, files: skillFiles }) => {
                const pinned = personalMap[skill.id]?.pinned;
                return (
                  <div key={skill.id} className="space-y-0.5">
                    <button
                      type="button"
                      onClick={() => onSelectFile(`skills/${skill.id}/SKILL.md`)}
                      className="w-full flex items-center gap-1.5 px-2 py-1 text-xs font-semibold text-slate-800 hover:text-blue-700 text-left"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="truncate font-mono">{skill.id}</span>
                      {pinned && <Pin className="w-3 h-3 text-amber-500 ml-auto shrink-0" />}
                    </button>
                    <ul className="pl-3 space-y-0.5">
                      {skillFiles.map((file) => (
                        <li key={file.path}>
                          <button
                            type="button"
                            onClick={() => onSelectFile(file.path)}
                            className={`w-full flex items-center gap-2 px-2 py-1 rounded-md text-left text-xs truncate transition ${
                              viewMode === 'reader' && activePath === file.path
                                ? 'bg-blue-50 text-blue-700 font-medium'
                                : 'text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            <FileText className="w-3 h-3 shrink-0 opacity-60" />
                            <span className="truncate">
                              {file.path.includes('/templates/')
                                ? `templates/${file.name}`
                                : file.name}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Overview Docs */}
        {docs.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {isVi ? 'Tài liệu gốc' : 'Core Docs'}
            </div>
            <ul className="space-y-0.5">
              {docs.map((file) => (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.path)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs truncate ${
                      viewMode === 'reader' && activePath === file.path
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{file.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Rules */}
        {rules.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {isVi ? 'Quy tắc vận hành' : 'Governance Rules'}
            </div>
            <ul className="space-y-0.5">
              {rules.map((file) => (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.path)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs truncate ${
                      viewMode === 'reader' && activePath === file.path
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{file.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Scripts & CI */}
        {automation.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {isVi ? 'Script Cài & CI' : 'Installers & CI'}
            </div>
            <ul className="space-y-0.5">
              {automation.map((file) => (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.path)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs truncate ${
                      viewMode === 'reader' && activePath === file.path
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{file.path}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Community */}
        {community.length > 0 && (
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-2">
              {isVi ? 'Chuẩn Cộng Đồng' : 'Community Files'}
            </div>
            <ul className="space-y-0.5">
              {community.map((file) => (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.path)}
                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs truncate ${
                      viewMode === 'reader' && activePath === file.path
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{file.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </aside>
  );
}
