# 端点效应「保姆级讲解」授课稿

高三一轮 / 培优专题 · 导数恒成立（建议 2 课时）

> 内容整理自视频《高考常客！端点效应「保姆级讲解」》（UP 主：一数，BV1rw4m1e7tC，23 分钟）。
> 例题题面经核对为高考真题 / 模拟题原文，全部解答由本讲义独立重写并验算，图像为矢量绘制。

## 这是什么

一份**零依赖纯静态**的教学讲义工程：
- 浏览器直接打开 `site/index.html` 即可看（公式用 MathJax 3 渲染，需联网；离线时数学记号仍可见为 LaTeX 源码）。
- `Ctrl + P` → 「另存为 PDF」可还原出原来的打印版。
- 公式在 HTML 内联，图在 `site/js/figures.js` 用 SVG 动态生成——改动都在源码里，方便协作 / diff / 版本管理。

## 目录结构

```
端点效应-授课稿/
├─ site/
│  ├─ index.html      # 主讲义（6 大节 + 5 张矢量图）
│  ├─ css/style.css   # 版式与配色
│  └─ js/figures.js   # 5 张 SVG 图（端点原理/逐层求导/例1/例2/作业）
├─ README.md          # 本文件
├─ DEPLOY.md          # GitHub 接入与 Pages 发布说明
├─ PUSH.md            # 一行命令推送到 GitHub 的步骤
├─ init-repo.ps1      # 一键 git init + commit + remote（需本机装 Git）
└─ .gitignore
```

## 快速开始

```powershell
# 本地预览
双击 site\index.html  # 或
python -m http.server 8000   # 然后访问 http://localhost:8000/site

# 导出 PDF
浏览器打开 site/index.html -> Ctrl+P -> 另存为 PDF
```

## 接入 GitHub

见 [PUSH.md](./PUSH.md) 与 [DEPLOY.md](./DEPLOY.md)。
简言之：本机执行 `git init && git add . && git commit`，再 `git remote add origin <你的仓库> && git push -u origin main`。
想在线预览就开 GitHub Pages（指向 `site/` 或复制一份到仓库根 / `docs/`）。

## 内容大纲

1. 教学目标与题型定位（含三类典型设问框架表）
2. 端点效应：原理与操作步骤（结论、四步法、易错点、图 1-2）
3. 例 1：2024 全国甲卷（理）21 题（必要条件 + 变换主元 + 图 3）
4. 例 2：2024 广东模拟（端点取必要 + 充分性 + 图 4）
5. 方法对比总结表 + 板书口诀
6. 随堂练习：2008 全国Ⅱ卷 22 题（含完全平方化简技巧 + 图 5）
