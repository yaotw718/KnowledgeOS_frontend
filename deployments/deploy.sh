#!/usr/bin/env bash
# 本地执行：构建前端并发布静态产物到服务器。
# 用法：SERVER_HOST=47.107.58.92 SERVER_USER=deploy ./deployments/deploy.sh
set -euo pipefail

: "${SERVER_HOST:?请设置 SERVER_HOST，例如 SERVER_HOST=47.107.58.92}"
SERVER_USER="${SERVER_USER:-deploy}"
WEB_ROOT="/var/www/knowledgeos"

cd "$(dirname "$0")/.."

echo "==> 构建（vue-tsc 类型检查 + vite build）"
pnpm --filter @knowledgeos/web build

echo "==> 上传到 $SERVER_HOST:$WEB_ROOT"
# 先清掉上次残留，避免新旧文件混在同一个目录里。
ssh "$SERVER_USER@$SERVER_HOST" "rm -rf /tmp/knowledgeos-dist"
scp -r apps/web/dist/. "$SERVER_USER@$SERVER_HOST:/tmp/knowledgeos-dist"

echo "==> 切换产物目录"
# 先传到临时目录再整体替换，避免上传中途失败导致站点半新半旧。
ssh "$SERVER_USER@$SERVER_HOST" bash -s <<REMOTE
set -euo pipefail
sudo rm -rf "$WEB_ROOT.new"
sudo mv /tmp/knowledgeos-dist "$WEB_ROOT.new"
sudo chown -R www-data:www-data "$WEB_ROOT.new"
sudo rm -rf "$WEB_ROOT.prev"
sudo mv "$WEB_ROOT" "$WEB_ROOT.prev" 2>/dev/null || true
sudo mv "$WEB_ROOT.new" "$WEB_ROOT"
sudo nginx -t && sudo systemctl reload nginx
echo "==> 前端已更新"
REMOTE
