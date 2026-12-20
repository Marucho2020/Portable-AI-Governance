import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname);

const ALLOWED_EXTENSIONS = new Set(['.md', '.sh', '.ps1', '.mjs', '.yml', '.yaml']);
const IGNORED_DIRS = new Set(['.git', 'node_modules', 'dist', 'src', 'dashboard']);

interface KitFile {
  path: string;
  category: 'docs' | 'rules' | 'skills' | 'scripts' | 'github' | 'community';
  skill?: string;
  name: string;
  size: number;
}

function categorize(relPath: string): { category: KitFile['category']; skill?: string } {
  if (relPath.startsWith('skills/')) {
    const parts = relPath.split('/');
    return { category: 'skills', skill: parts[1] };
  }
  if (relPath.startsWith('rules/')) return { category: 'rules' };
  if (relPath.startsWith('scripts/')) return { category: 'scripts' };
  if (relPath.startsWith('.github/')) return { category: 'github' };
  if (
    ['LICENSE', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'CHANGELOG.md'].includes(
      relPath
    )
  ) {
    return { category: 'community' };
  }
  return { category: 'docs' };
}

function collectFiles(dir: string, acc: KitFile[] = []): KitFile[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, acc);
      continue;
    }
    const rel = path.relative(ROOT, full).replace(/\\/g, '/');
    const ext = path.extname(entry.name);
    if (entry.name === 'LICENSE' || ALLOWED_EXTENSIONS.has(ext)) {
      const { category, skill } = categorize(rel);
      acc.push({
        path: rel,
        category,
        skill,
        name: entry.name,
        size: fs.statSync(full).size,
      });
    }
  }
  return acc;
}

function parseSkillMeta(skillFolder: string) {
  const skillMdPath = path.join(ROOT, 'skills', skillFolder, 'SKILL.md');
  let description = '';
  let name = skillFolder;
  let lineCount = 0;
  let updatedAt = '';
  const commands: string[] = [];

  if (fs.existsSync(skillMdPath)) {
    const stat = fs.statSync(skillMdPath);
    updatedAt = stat.mtime.toISOString();
    const txt = fs.readFileSync(skillMdPath, 'utf8');
    lineCount = txt.split(/\r?\n/).length;
    const fmMatch = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (fmMatch) {
      const n = fmMatch[1].match(/^name:\s*(.+)$/m);
      const d = fmMatch[1].match(/^description:\s*(.+)$/m);
      if (n) name = n[1].trim();
      if (d) description = d[1].trim();
    }
    // Extract slash sub-commands like `/skill-name command`
    const cmdRe = new RegExp(`/${skillFolder}\\s+([a-z][a-z0-9-]*)`, 'g');
    const seen = new Set<string>();
    let m: RegExpExecArray | null;
    while ((m = cmdRe.exec(txt)) !== null) {
      if (!seen.has(m[1])) {
        seen.add(m[1]);
        commands.push(m[1]);
      }
    }
  }
  const templatesDir = path.join(ROOT, 'skills', skillFolder, 'templates');
  const templates = fs.existsSync(templatesDir)
    ? fs
        .readdirSync(templatesDir)
        .filter((f) => f.endsWith('.md'))
        .sort()
    : [];
  return { id: skillFolder, name, description, templates, commands, lineCount, updatedAt };
}

async function createServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/kit', (_req, res) => {
    try {
      const files = collectFiles(ROOT).sort((a, b) => a.path.localeCompare(b.path));
      const skillsDir = path.join(ROOT, 'skills');
      const skills = fs.existsSync(skillsDir)
        ? fs
            .readdirSync(skillsDir, { withFileTypes: true })
            .filter((d) => d.isDirectory())
            .map((d) => parseSkillMeta(d.name))
            .sort((a, b) => a.id.localeCompare(b.id))
        : [];
      res.json({ version: '1.0.0', skills, files });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  });

  app.get('/api/file', (req, res) => {
    const requested = String(req.query.path || '').replace(/\\/g, '/');
    if (!requested || requested.includes('..') || path.isAbsolute(requested)) {
      return res.status(400).json({ error: 'Invalid file path' });
    }
    const allowedFiles = new Set(collectFiles(ROOT).map((f) => f.path));
    if (!allowedFiles.has(requested)) {
      return res.status(404).json({ error: 'File not found in kit' });
    }
    const full = path.resolve(ROOT, requested);
    if (!full.startsWith(ROOT + path.sep)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    const content = fs.readFileSync(full, 'utf8');
    res.json({ path: requested, content });
  });

  app.get('/api/validate', async (_req, res) => {
    try {
      const { stdout } = await execFileAsync('node', ['scripts/validate.mjs'], { cwd: ROOT });
      res.json(JSON.parse(stdout));
    } catch (err) {
      const e = err as { stdout?: string; message?: string };
      if (e.stdout) {
        try {
          return res.status(200).json(JSON.parse(e.stdout));
        } catch {
          // fall through
        }
      }
      res.status(500).json({ status: 'FAIL', errorCount: 1, errors: [e.message || 'Validator failed'] });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: 3000, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('Multi-AI Governance & Advisor Kit running on http://0.0.0.0:3000');
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
