export interface KitFile {
  path: string;
  category: 'docs' | 'rules' | 'skills' | 'scripts' | 'github' | 'community';
  skill?: string;
  name: string;
  size: number;
}

export interface SkillMeta {
  id: string;
  name: string;
  description: string;
  templates: string[];
  commands: string[];
  lineCount: number;
  updatedAt: string;
}

export interface KitResponse {
  version: string;
  skills: SkillMeta[];
  files: KitFile[];
}

export interface ValidationResult {
  status: 'PASS' | 'FAIL';
  skillsChecked: number;
  mdFilesChecked: number;
  linksChecked: number;
  forbiddenHits?: number;
  secretHits?: number;
  ciWorkflowValid?: boolean;
  errorCount: number;
  errors: string[];
}

export type Lang = 'en' | 'vi';
export type ViewMode = 'dashboard' | 'reader';
export type TargetPlatform = 'agents' | 'claude' | 'cursor';
export type OsType = 'unix' | 'win';

export interface PersonalSkillState {
  pinned: boolean;
  status: 'active' | 'review' | 'paused';
  note: string;
}

export type PersonalSkillMap = Record<string, PersonalSkillState>;
