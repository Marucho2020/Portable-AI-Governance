#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const errors = [];
let mdFilesChecked = 0;
let linksChecked = 0;
let skillsChecked = 0;

const SECRET_PATTERNS = [
  /AIza[0-9A-Za-z\-_]{35}/,
  /sk-[A-Za-z0-9]{20,}/,
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
];

const FORBIDDEN_KEYWORDS = [
  /\bMuMobile\b/i,
  /\bTakumi\b/i,
  /\bGameServer\b/i,
  /\b5\.Main\b/i,
  /iOS Parity/i,
  /Manager\/portable-ai-governance/i,
  /_drafts_to_sanitize/i,
];

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else results.push(full);
  }
  return results;
}

// 1. Validate required root files
const requiredRootFiles = [
  'README.md',
  'README.vi.md',
  'LICENSE',
  'CONTRIBUTING.md',
  'CODE_OF_CONDUCT.md',
  'SECURITY.md',
  'CHANGELOG.md',
  'AI_PROJECT_GOVERNANCE.md',
  'INVOCATION_GUIDE.md',
  'VALIDATION_REPORT.md',
  'rules/OPERATIONAL_GOVERNANCE_RULES.md',
  'scripts/install.sh',
  'scripts/install.ps1',
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/workflows/validate-skills.yml',
];

for (const rel of requiredRootFiles) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size < 50) {
    errors.push(`Missing or empty required file: ${rel}`);
  }
}

// 1b. Validate CI workflow basic structure
const ciWorkflowPath = path.join(ROOT, '.github', 'workflows', 'validate-skills.yml');
let ciWorkflowValid = false;
if (fs.existsSync(ciWorkflowPath)) {
  const yml = fs.readFileSync(ciWorkflowPath, 'utf8');
  ciWorkflowValid =
    /^name:/m.test(yml) &&
    /^on:/m.test(yml) &&
    /^jobs:/m.test(yml) &&
    /node scripts\/validate\.mjs/.test(yml);
  if (!ciWorkflowValid) {
    errors.push('Invalid CI workflow in .github/workflows/validate-skills.yml');
  }
}

// 2. Validate every skill folder under skills/
const skillsDir = path.join(ROOT, 'skills');
if (!fs.existsSync(skillsDir)) {
  errors.push('Missing skills/ directory');
} else {
  const skillFolders = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  if (skillFolders.length === 0) {
    errors.push('No skill directories found under skills/');
  }

  for (const folder of skillFolders) {
    skillsChecked++;
    const skillMd = path.join(skillsDir, folder, 'SKILL.md');
    const readmeMd = path.join(skillsDir, folder, 'README.md');

    if (!fs.existsSync(skillMd)) {
      errors.push(`Missing SKILL.md in skills/${folder}`);
      continue;
    }
    if (!fs.existsSync(readmeMd)) {
      errors.push(`Missing README.md in skills/${folder}`);
    }

    const txt = fs.readFileSync(skillMd, 'utf8');
    const fmMatch = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      errors.push(`Missing YAML frontmatter in skills/${folder}/SKILL.md`);
      continue;
    }
    const nameMatch = fmMatch[1].match(/^name:\s*(.+)$/m);
    const descMatch = fmMatch[1].match(/^description:\s*(.+)$/m);
    if (!nameMatch || nameMatch[1].trim() !== folder) {
      errors.push(`Frontmatter "name" mismatch in skills/${folder}/SKILL.md`);
    }
    if (!descMatch || descMatch[1].trim().length < 25) {
      errors.push(`Frontmatter "description" missing or too short in skills/${folder}/SKILL.md`);
    }
  }
}

// 3. Validate all Markdown relative links, secret patterns, and legacy keyword leaks
const allFiles = walk(ROOT);
let forbiddenHits = 0;
let secretHits = 0;

for (const file of allFiles) {
  const rel = path.relative(ROOT, file);
  // Skip binary/non-text assets if any
  if (/\.(png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot|pdf)$/i.test(file)) continue;
  const content = fs.readFileSync(file, 'utf8');

  if (rel !== path.join('scripts', 'validate.mjs')) {
    for (const pattern of SECRET_PATTERNS) {
      if (pattern.test(content)) {
        secretHits++;
        errors.push(`Possible secret detected in ${rel}`);
      }
    }
    for (const pattern of FORBIDDEN_KEYWORDS) {
      if (pattern.test(content)) {
        forbiddenHits++;
        errors.push(`Forbidden legacy keyword (${pattern.source}) detected in ${rel}`);
      }
    }
  }

  if (file.endsWith('.md')) {
    mdFilesChecked++;
    const linkRe = /\]\(([^)]+)\)/g;
    let m;
    while ((m = linkRe.exec(content)) !== null) {
      const target = m[1].trim();
      if (/^(https?:|mailto:|#)/.test(target) || target === '...') continue;
      const clean = target.split('#')[0];
      if (!clean) continue;
      const resolved = path.resolve(path.dirname(file), clean);
      linksChecked++;
      if (!fs.existsSync(resolved)) {
        errors.push(`Broken Markdown link in ${rel}: (${target})`);
      }
    }
  }
}

console.log(
  JSON.stringify(
    {
      status: errors.length === 0 ? 'PASS' : 'FAIL',
      skillsChecked,
      mdFilesChecked,
      linksChecked,
      forbiddenHits,
      secretHits,
      ciWorkflowValid,
      errorCount: errors.length,
      errors,
    },
    null,
    2
  )
);

if (errors.length > 0) {
  process.exit(1);
}
