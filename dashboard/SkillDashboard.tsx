import { useEffect, useMemo, useState } from 'react';
import { DashboardHeader } from './components/DashboardHeader';
import { DashboardSidebar } from './components/DashboardSidebar';
import { DocumentViewer } from './components/DocumentViewer';
import { SkillCardsOverview } from './components/SkillCardsOverview';
import {
  KitResponse,
  Lang,
  PersonalSkillMap,
  PersonalSkillState,
  ValidationResult,
  ViewMode,
} from './types';

const STORAGE_KEY = 'portable-ai-governance-dashboard-state';

function loadPersonalState(): PersonalSkillMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PersonalSkillMap) : {};
  } catch {
    return {};
  }
}

export function SkillDashboard() {
  const [lang, setLang] = useState<Lang>('vi');
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [kit, setKit] = useState<KitResponse | null>(null);
  const [activePath, setActivePath] = useState<string>('README.vi.md');
  const [content, setContent] = useState<string>('');
  const [loadingFile, setLoadingFile] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [validating, setValidating] = useState<boolean>(false);
  const [personalMap, setPersonalMap] = useState<PersonalSkillMap>(() => loadPersonalState());

  useEffect(() => {
    fetch('/api/kit')
      .then((r) => r.json())
      .then((data: KitResponse) => setKit(data))
      .catch(() => setKit(null));
    runValidator();
  }, []);

  useEffect(() => {
    if (viewMode !== 'reader') return;
    setLoadingFile(true);
    fetch(`/api/file?path=${encodeURIComponent(activePath)}`)
      .then((r) => r.json())
      .then((data: { content?: string; error?: string }) => {
        setContent(data.content ?? `Error: ${data.error || 'Unable to load file'}`);
      })
      .catch(() => setContent('Error: Unable to load file'))
      .finally(() => setLoadingFile(false));
  }, [activePath, viewMode]);

  const runValidator = () => {
    setValidating(true);
    fetch('/api/validate')
      .then((r) => r.json())
      .then((res: ValidationResult) => setValidation(res))
      .catch(() =>
        setValidation({
          status: 'FAIL',
          skillsChecked: 0,
          mdFilesChecked: 0,
          linksChecked: 0,
          errorCount: 1,
          errors: ['Failed to reach validator endpoint'],
        })
      )
      .finally(() => setValidating(false));
  };

  const handleUpdatePersonal = (skillId: string, patch: Partial<PersonalSkillState>) => {
    setPersonalMap((prev) => {
      const current = prev[skillId] ?? { pinned: false, status: 'active', note: '' };
      const next = { ...prev, [skillId]: { ...current, ...patch } };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleOpenFile = (path: string) => {
    setActivePath(path);
    setViewMode('reader');
    setSidebarOpen(false);
  };

  const handleSelectDashboard = () => {
    setViewMode('dashboard');
    setSidebarOpen(false);
  };

  const handleChangeLang = (next: Lang) => {
    setLang(next);
    if (activePath === 'README.md' && next === 'vi') setActivePath('README.vi.md');
    if (activePath === 'README.vi.md' && next === 'en') setActivePath('README.md');
  };

  const filePathSet = useMemo(() => new Set((kit?.files ?? []).map((f) => f.path)), [kit]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <DashboardHeader
        version={kit?.version ?? '1.0.0'}
        lang={lang}
        viewMode={viewMode}
        searchQuery={searchQuery}
        sidebarOpen={sidebarOpen}
        validating={validating}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onChangeLang={handleChangeLang}
        onChangeView={setViewMode}
        onSearchChange={setSearchQuery}
        onRunValidator={runValidator}
      />

      <div className="flex-1 max-w-[1440px] w-full mx-auto flex relative">
        <DashboardSidebar
          kit={kit}
          lang={lang}
          viewMode={viewMode}
          activePath={activePath}
          searchQuery={searchQuery}
          sidebarOpen={sidebarOpen}
          personalMap={personalMap}
          onSearchChange={setSearchQuery}
          onSelectDashboard={handleSelectDashboard}
          onSelectFile={handleOpenFile}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6">
          {viewMode === 'dashboard' ? (
            <SkillCardsOverview
              skills={kit?.skills ?? []}
              totalFiles={kit?.files.length ?? 0}
              lang={lang}
              searchQuery={searchQuery}
              validation={validation}
              personalMap={personalMap}
              onUpdatePersonal={handleUpdatePersonal}
              onOpenFile={handleOpenFile}
            />
          ) : (
            <DocumentViewer
              lang={lang}
              activePath={activePath}
              content={content}
              loading={loadingFile}
              filePathSet={filePathSet}
              onBackToDashboard={handleSelectDashboard}
              onOpenFile={handleOpenFile}
            />
          )}
        </main>
      </div>
    </div>
  );
}
