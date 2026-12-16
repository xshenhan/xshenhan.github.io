#!/usr/bin/env bash
# Zero-dependency installer for public skills hosted on https://xshan.site/_skills
#
# Usage:
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- paper-writing-hxs
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- all --agents
#   curl -fsSL https://xshan.site/_skills/install.sh | bash -s -- slides --all
set -euo pipefail

BASE_URL="${SKILLS_BASE_URL:-https://xshan.site/_skills/dist}"
PUBLIC_SKILLS=(slides paper-writing-hxs)
SELECTED=()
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
    all)
      SELECTED=("${PUBLIC_SKILLS[@]}")
      shift
      ;;
    -h|--help)
      sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      SELECTED+=("$1")
      shift
      ;;
  esac
done

if [ "${#SELECTED[@]}" -eq 0 ]; then
  SELECTED=("${PUBLIC_SKILLS[@]}")
fi
if [ "${#TARGETS[@]}" -eq 0 ]; then
  TARGETS=("$HOME/.claude/skills")
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

for skill in "${SELECTED[@]}"; do
  case "$skill" in
    slides|paper-writing-hxs) ;;
    *)
      echo "error: public skill '$skill' not found. Available: ${PUBLIC_SKILLS[*]}" >&2
      exit 1
      ;;
  esac

  ARCHIVE="$TMP_DIR/$skill.tar.gz"
  echo "Downloading $skill from $BASE_URL/$skill.tar.gz ..."
  curl -fsSL "$BASE_URL/$skill.tar.gz" -o "$ARCHIVE"
  tar -xzf "$ARCHIVE" -C "$TMP_DIR"

  for target in "${TARGETS[@]}"; do
    mkdir -p "$target"
    dest="$target/$skill"
    rm -rf "$dest"
    cp -R "$TMP_DIR/$skill" "$dest"
    echo "Installed $skill -> $dest"
  done
done
