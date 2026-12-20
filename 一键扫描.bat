@echo off
title LE作品集 - 一键扫描素材
cd /d "%~dp0"

echo ============================================
echo   LE作品集 · 一键扫描摄影 / 海报 / 视频
echo ============================================
echo.

rem 优先使用 python，其次 python3
set "PYCMD="
where python >nul 2>nul && set "PYCMD=python"
if not defined PYCMD (
  where python3 >nul 2>nul && set "PYCMD=python3"
)

if not defined PYCMD (
  echo [错误] 没有检测到 Python。
  echo.
  echo 请先到 https://www.python.org/downloads/ 下载安装，
  echo 安装时务必勾选最下方的 "Add python.exe to PATH"，
  echo 安装完成后关闭本窗口，重新双击本文件。
  echo.
  pause
  exit /b 1
)

echo 使用命令: %PYCMD%
echo 正在扫描 assets\photos、assets\posters 和 assets\videos ...
echo.
%PYCMD% tools\scan_assets.py

echo.
echo 扫描完成！请回到浏览器刷新页面查看作品。
echo （如果网站已部署，记得把新生成的 data.auto.js 一起上传）
echo.
pause
