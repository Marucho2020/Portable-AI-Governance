#!/usr/bin/env bash
set -euo pipefail

TARGET="agents"
DEST=""

for arg in "$@"; do
  case "$arg" in
    --target=*) TARGET="${arg#*=}" ;;
    --dest=*) DEST="${arg#*=}" ;;
    -h|--help)
      echo "Usage: ./scripts/install.sh --target=agents|claude|cursor --dest=/path/to/project"
      exit 0
      ;;
    *)
      echo "Unknown option: $arg" >&2
      exit 1
      ;;
  esac
done

if [[ -z "$DEST" || ! -d "$DEST" ]]; then
  echo "Error: --dest must point to an existing project directory." >&2
  exit 1
fi

case "$TARGET" in
  agents) SUBDIR=".agents" ;;
  claude) SUBDIR=".claude" ;;
  cursor) SUBDIR=".cursor" ;;
  *)
    echo "Error: --target must be 'agents', 'claude', or 'cursor'." >&2
    exit 1
    ;;
esac

KIT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_ROOT="$DEST/$SUBDIR"

mkdir -p "$TARGET_ROOT/rules" "$TARGET_ROOT/skills"
cp "$KIT_ROOT/AI_PROJECT_GOVERNANCE.md" "$TARGET_ROOT/"
cp "$KIT_ROOT/INVOCATION_GUIDE.md" "$TARGET_ROOT/"
cp "$KIT_ROOT/rules/OPERATIONAL_GOVERNANCE_RULES.md" "$TARGET_ROOT/rules/"

for skill_dir in "$KIT_ROOT/skills"/*/; do
  skill_name="$(basename "$skill_dir")"
  mkdir -p "$TARGET_ROOT/skills/$skill_name"
  cp -R "$skill_dir"* "$TARGET_ROOT/skills/$skill_name/"
done

echo "[OK] Installed Multi-AI Governance & Advisor Kit into: $TARGET_ROOT"
echo "     Existing project skills outside these 3 skill folders were preserved."
