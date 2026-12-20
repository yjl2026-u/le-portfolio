#!/bin/bash
# LE作品集 · Mac 一键扫描素材（双击运行）
cd "$(dirname "$0")"

echo "============================================"
echo "  LE作品集 · 一键扫描摄影 / 海报 / 视频"
echo "============================================"
echo

PYCMD=""
if command -v python3 >/dev/null 2>&1; then PYCMD="python3"; fi
if [ -z "$PYCMD" ] && command -v python >/dev/null 2>&1; then PYCMD="python"; fi

if [ -z "$PYCMD" ]; then
  echo "[错误] 没有检测到 Python。"
  echo "请先到 https://www.python.org/downloads/ 下载安装，"
  echo "安装后重新双击本文件。"
  echo
  read -n 1 -s -r -p "按任意键关闭..."
  exit 1
fi

echo "使用命令: $PYCMD"
echo "正在扫描 assets/photos、assets/posters 和 assets/videos ..."
echo
"$PYCMD" tools/scan_assets.py

echo
echo "扫描完成！请回到浏览器刷新页面查看作品。"
echo "（如果网站已部署，记得把新生成的 data.auto.js 一起上传）"
echo
read -n 1 -s -r -p "按任意键关闭..."
