#!/usr/bin/env bash
# Instalira humanizer i claude-seo globalno u ~/.claude (za sve projekte).
# Pokreni jednom:  bash install-skills-globalno.sh
set -euo pipefail

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"

echo "==> humanizer"
git clone --depth 1 https://github.com/blader/humanizer.git "$TMP/humanizer" -q
mkdir -p "$HOME/.claude/skills/humanizer"
cp "$TMP/humanizer/SKILL.md" "$HOME/.claude/skills/humanizer/"
cp "$TMP/humanizer/LICENSE" "$HOME/.claude/skills/humanizer/" 2>/dev/null || true
[ -d "$TMP/humanizer/scripts" ] && cp -r "$TMP/humanizer/scripts" "$HOME/.claude/skills/humanizer/"
[ -d "$TMP/humanizer/agents" ]  && cp -r "$TMP/humanizer/agents"  "$HOME/.claude/skills/humanizer/"

echo "==> claude-seo (zvanicni instaler, cilja ~/.claude)"
curl -fsSL https://raw.githubusercontent.com/AgriciDaniel/claude-seo/main/install.sh | bash

echo
echo "Gotovo. Skilovi:"; ls "$HOME/.claude/skills" | wc -l
echo "Agenti:";          ls "$HOME/.claude/agents" | wc -l
