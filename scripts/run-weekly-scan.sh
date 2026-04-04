#!/usr/bin/env bash
# Standalone cron runner — triggers the weekly process scan via Claude Code CLI.
# Cron entry (add with `crontab -e`):
#   0 9 * * 1 /home/user/homegymconfig/scripts/run-weekly-scan.sh
#
# Requires: `claude` CLI on PATH, ANTHROPIC_API_KEY set in environment.

set -euo pipefail

LOG_DIR="$HOME/.claude-scan-logs"
mkdir -p "$LOG_DIR"
LOG_FILE="$LOG_DIR/scan-$(date +%Y-%m-%d).log"

echo "[$(date)] Starting weekly process scan" | tee -a "$LOG_FILE"

claude --print \
  --command weekly-process-scanner \
  2>&1 | tee -a "$LOG_FILE"

echo "[$(date)] Scan complete. Log saved to $LOG_FILE"
