#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
LE作品集 · 素材自动扫描脚本
============================================================
作用：
  扫描 assets/photos、assets/posters、assets/videos 与 assets/planning 文件夹，自动生成 data.auto.js，
  网页会把生成的作品与 data.js 里手写的作品合并显示。

分类规则（零配置文件夹分类）：
  - 摄影 / 海报 / 视频 / 策划直接放在 assets/photos、assets/posters、assets/videos、assets/planning 根目录
      -> 默认分类：摄影 / 海报 / 视频 / 策划
  - 在其下新建子文件夹，子文件夹名就是分类名，例如：
      assets/videos/旅行/海边.mp4      -> 分类「旅行」
      assets/videos/短片/片头.mp4      -> 分类「短片」
      assets/photos/人像/1.jpg         -> 分类「人像」
      assets/posters/活动/主视觉.png   -> 分类「活动」
      assets/planning/活动/方案.pdf    -> 分类「活动」

用法：
  1. 把摄影 / 海报 / 视频放进对应文件夹（可建子文件夹）
  2. 在本项目根目录运行：  python3 tools/scan_assets.py
  3. 刷新浏览器查看；已部署则把新生成的 data.auto.js 一并上传

说明：
  - 只扫描图片 / 视频文件，.txt 说明文件会被自动忽略
  - 不会修改 data.js，手写作品请继续写在 data.js 中
  - 重复运行会覆盖 data.auto.js
"""

import os
import json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTO_DIR = os.path.join(ROOT, "assets", "photos")
POSTER_DIR = os.path.join(ROOT, "assets", "posters")
VIDEO_DIR = os.path.join(ROOT, "assets", "videos")
PLANNING_DIR = os.path.join(ROOT, "assets", "planning")
OUT = os.path.join(ROOT, "data.auto.js")

PHOTO_EXT = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif"}
VIDEO_EXT = {".mp4", ".webm", ".mov", ".m4v", ".ogv", ".ogg"}
DOCUMENT_EXT = {".pdf", ".doc", ".docx", ".ppt", ".pptx", ".xls", ".xlsx", ".txt", ".md"}


def title_from_name(name):
    """文件名转标题：去掉扩展名，把 _ - 替换为空格。"""
    base = os.path.splitext(name)[0]
    for ch in ("_", "-"):
        base = base.replace(ch, " ")
    return base.strip() or name


def scan_dir(dir_path, kind, default_cat):
    items = []
    if not os.path.isdir(dir_path):
        return items
    for dirpath, dirnames, filenames in os.walk(dir_path):
        # 跳过隐藏文件夹（如 .git）
        dirnames[:] = [d for d in dirnames if not d.startswith(".")]
        for fn in filenames:
            if fn.startswith("."):
                continue
            ext = os.path.splitext(fn)[1].lower()
            if kind in ("photo", "poster") and ext not in PHOTO_EXT:
                continue
            if kind == "video" and ext not in VIDEO_EXT:
                continue
            if kind == "planning" and ext not in PHOTO_EXT and ext not in DOCUMENT_EXT:
                continue

            full = os.path.join(dirpath, fn)
            rel_to_root = os.path.relpath(full, ROOT).replace(os.sep, "/")
            rel_to_base = os.path.relpath(full, dir_path)
            parts = rel_to_base.split(os.sep)
            # 一级子文件夹名作为分类；直接放在根目录则用默认分类
            category = parts[0] if len(parts) > 1 else default_cat

            item = {
                "type": kind,
                "title": title_from_name(fn),
                "src": rel_to_root,
                "category": category,
            }
            if kind == "video":
                item["duration"] = ""  # 时长可选，留空即可，需要时手动填写
            if kind == "planning" and ext in DOCUMENT_EXT:
                item["file"] = rel_to_root
            items.append(item)
    return items


def main():
    photos = scan_dir(PHOTO_DIR, "photo", "摄影")
    posters = scan_dir(POSTER_DIR, "poster", "海报")
    videos = scan_dir(VIDEO_DIR, "video", "视频")
    planning = scan_dir(PLANNING_DIR, "planning", "策划")
    works = photos + posters + videos + planning

    lines = [
        "// 本文件由 tools/scan_assets.py 自动生成，可随时重新运行覆盖。",
        "// 手动作品请写在 data.js 的 works 中；本文件的作品会与 data.js 合并显示。",
        "window.AUTO_WORKS = " + json.dumps(works, ensure_ascii=False, indent=2) + ";",
    ]
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    print("已扫描摄影 %d 张、海报 %d 张、视频 %d 个、策划 %d 个，共 %d 条 -> %s"
          % (len(photos), len(posters), len(videos), len(planning), len(works), os.path.relpath(OUT, ROOT)))
    if not works:
        print("提示：assets/photos、assets/posters、assets/videos、assets/planning 目前没有文件，放入素材后再运行本脚本。")
    print("刷新浏览器即可看到作品；若已部署，请把 data.auto.js 一并上传。")


if __name__ == "__main__":
    main()
