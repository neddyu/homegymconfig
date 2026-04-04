#!/usr/bin/env bash
# Runs on every Claude Code session start.
# If it's Monday and the weekly scan hasn't run yet today, print a reminder.

MARKER_FILE="$HOME/.claude-weekly-scan-last-run"
TODAY=$(date +%Y-%m-%d)
DAY_OF_WEEK="${FORCE_DAY_OF_WEEK:-$(date +%u)}"  # 1=Monday ... 7=Sunday; override with FORCE_DAY_OF_WEEK for testing

if [[ "$DAY_OF_WEEK" == "1" ]]; then
  LAST_RUN=$(cat "$MARKER_FILE" 2>/dev/null || echo "never")
  if [[ "$LAST_RUN" != "$TODAY" ]]; then
    echo ""
    echo "╔══════════════════════════════════════════════════════╗"
    echo "║  📋  Weekly Process Scanner — It's Monday!           ║"
    echo "║                                                      ║"
    echo "║  Run /weekly-process-scanner to scan Linear,        ║"
    echo "║  Notion, Slack, Gmail & Cowork sessions and find    ║"
    echo "║  processes that should become skills.               ║"
    echo "║                                                      ║"
    echo "║  (This reminder won't show again today.)            ║"
    echo "╚══════════════════════════════════════════════════════╝"
    echo ""
    echo "$TODAY" > "$MARKER_FILE"
  fi
fi
