# Contributing to Multi-AI Governance & Advisor Kit

Thank you for contributing! This project exists to help software teams coordinate multiple AI agents reliably across IDEs, models, and providers without vendor lock-in or context bloat.

## Core Design Principles (Please Follow Before Opening a PR)

1. **Anti-Bloat Discipline:** Do **not** add redundant micro-skills that overlap existing triggers. If a rule belongs under Change Control, Quality Gate, Security, Handover, ADR, or Context Routing, add it to `rules/OPERATIONAL_GOVERNANCE_RULES.md` instead of creating a separate skill.
2. **Vendor & Project Neutrality:** Never hardcode a specific private project, proprietary framework, or single AI vendor. Every skill must support both **Slash Commands** and **Natural-Language equivalents**.
3. **Standard Agent Skills Format:** Any new skill under `skills/<kebab-case-name>/` must contain:
   - `SKILL.md` with valid YAML frontmatter (`name` matching folder name + clear `description` stating both positive and negative scope) and explicit Trigger, Invocation, Input, Output, Stop Conditions, and Forbidden Actions sections.
   - `README.md` (concise English + optional translation summary).
   - `templates/` containing copy-ready Markdown templates with zero secrets.
4. **Honest Platform Claims:** Never claim OS-level locks or cross-tool agent auto-detection when a rule is behavioral/policy-based.
5. **Zero Secrets:** Never commit API keys, passwords, tokens, private URLs, or personal emails.

## Local Validation Checklist (Required Before PR)

Run the built-in zero-dependency validator:

```bash
node scripts/validate.mjs
```

Your PR must pass with:
- `0` YAML frontmatter errors
- `0` broken relative Markdown links
- `0` detected secret patterns

## How to Submit a Contribution

1. Fork this repository and create a descriptive branch (`feat/add-cursor-installer`, `docs/improve-advisor-template`, `fix/broken-link`).
2. Make focused, well-documented changes.
3. Run `node scripts/validate.mjs` and confirm it exits `0`.
4. Open a Pull Request using the PR template and link any relevant issue.
