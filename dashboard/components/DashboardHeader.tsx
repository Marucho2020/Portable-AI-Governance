import { BookOpen, LayoutGrid, Menu, Play, Search, ShieldCheck, X } from 'lucide-react';
import { Lang, ViewMode } from '../types';

interface DashboardHeaderProps {
  version: string;
  lang: Lang;
  viewMode: ViewMode;
  searchQuery: string;
  sidebarOpen: boolean;
  validating: boolean;
  onToggleSidebar: () => void;
  onChangeLang: (lang: Lang) => void;
  onChangeView: (view: ViewMode) => void;
  onSearchChange: (query: string) => void;
  onRunValidator: () => void;
}

export function DashboardHeader({
  version,
  lang,
  viewMode,
  searchQuery,
  sidebarOpen,
  validating,
  onToggleSidebar,
  onChangeLang,
  onChangeView,
  onSearchChange,
  onRunValidator,
}: DashboardHeaderProps) {
  const isVi = lang === 'vi';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand & Mobile Drawer */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
            aria-label="Toggle navigation"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => onChangeView('dashboard')}
            className="flex items-center gap-2.5 min-w-0 text-left group"
          >
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {isVi ? 'Quản Lý Skill Cá Nhân' : 'Skill Dashboard'}
                </span>
                <span className="hidden md:inline-block text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                  v{version}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                {isVi ? 'Multi-AI Governance & Advisor Kit' : 'Multi-AI Governance & Advisor Kit'}
              </p>
            </div>
          </button>
        </div>

        {/* Center: Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-2 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={
              isVi ? 'Tìm nhanh skill, template, tài liệu...' : 'Search skills, templates, docs...'
            }
            className="w-full pl-9 pr-8 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right: Mode switch, Lang, Validator */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex rounded-lg border border-slate-200 overflow-hidden text-xs font-medium bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => onChangeView('dashboard')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                viewMode === 'dashboard'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isVi ? 'Bảng Skill' : 'Dashboard'}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeView('reader')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                viewMode === 'reader'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isVi ? 'Đọc Nhanh' : 'Reader'}</span>
            </button>
          </div>

          <div className="flex rounded-md border border-slate-200 overflow-hidden text-xs font-medium">
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              className={`px-2 py-1.5 ${
                lang === 'vi' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2 py-1.5 ${
                lang === 'en' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onRunValidator}
            disabled={validating}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 transition"
          >
            <Play className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {validating
                ? isVi
                  ? 'Đang kiểm...'
                  : 'Checking...'
                : isVi
                  ? 'Kiểm định'
                  : 'Validate'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
