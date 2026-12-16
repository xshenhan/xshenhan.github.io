#!/usr/bin/env bash
# Zero-dependency installer for public skills hosted on https://xshan.site/_skills
#
# Usage:
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides --agents
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides --codex
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides --all
set -euo pipefail

BASE_URL="${SKILLS_BASE_URL:-https://xshan.site/_skills/dist}"
SKILL_NAME=""
TARGETS=()

while [ $# -gt 0 ]; do
  case "$1" in
    --claude) TARGETS+=("$HOME/.claude/skills"); shift ;;
    --codex)  TARGETS+=("$HOME/.codex/skills"); shift ;;
    --agents) TARGETS+=("$HOME/.agents/skills"); shift ;;
    --all)
      TARGETS+=("$HOME/.claude/skills" "$HOME/.codex/skills" "$HOME/.agents/skills")
      shift
      ;;
    --target)
      TARGETS+=("${2:?missing path after --target}")
      shift 2
      ;;
    -h|--help)
      sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      if [ -z "$SKILL_NAME" ]; then
        SKILL_NAME="$1"
      else
        TARGETS+=("$1")
      fi
      shift
      ;;
  esac
done

SKILL_NAME="${SKILL_NAME:-slides}"
if [ "${#TARGETS[@]}" -eq 0 ]; then
  TARGETS=("$HOME/.claude/skills")
fi

case "$SKILL_NAME" in
  slides) ;;
  *)
    echo "error: public skill '$SKILL_NAME' not found. Available public skills: slides" >&2
    exit 1
    ;;
esac

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

ARCHIVE="$TMP_DIR/$SKILL_NAME.tar.gz"
echo "Downloading $SKILL_NAME from $BASE_URL/$SKILL_NAME.tar.gz ..."
curl -fsSL "$BASE_URL/$SKILL_NAME.tar.gz" -o "$ARCHIVE"
tar -xzf "$ARCHIVE" -C "$TMP_DIR"

for target in "${TARGETS[@]}"; do
  mkdir -p "$target"
  dest="$target/$SKILL_NAME"
  rm -rf "$dest"
  cp -R "$TMP_DIR/$SKILL_NAME" "$dest"
  echo "Installed $SKILL_NAME -> $dest"
done
