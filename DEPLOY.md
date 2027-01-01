# GitHub 接入说明

本目录是一个零依赖纯静态工程：`site/index.html` 浏览器直接打开即可，`Ctrl+P` 可打印回 PDF。
下面给出「从本地工程 → GitHub 仓库 → GitHub Pages 在线链接」的最短路径。

## 一、初始化仓库（本地）

```powershell
# 1. 进入工程根目录
cd <本目录>

# 2. 初始化 Git（若还没有 .git）
git init
git add .
git commit -m "init: 端点效应授课稿静态站点"

# 3. 在 GitHub 上新建一个空仓库（不要勾选 README / .gitignore）
#    例如 https://github.com/<你的用户名>/endpoint-effect-lesson

# 4. 关联远程并推送
git remote add origin https://github.com/<你的用户名>/endpoint-effect-lesson.git
git branch -M main
git push -u origin main
```

> 中文路径不影响仓库，但分支名、远程地址请用 ASCII。
> 若公司 / 个人网络需要代理，`git` 会读取 `https_proxy`。

## 二、启用 GitHub Pages（可选，得到在线链接）

1. 仓库页面 → `Settings` → `Pages`。
2. `Source` 选 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`。
   - 因为我们把入口页放在仓库根目录下的 `site/`，更简单的方式是：
     把 `site/index.html` 复制 / 软链到仓库根（或直接把 Pages 目录指向 `site` 不可行，Pages 只能选 root 或 `/docs`）。
   - **推荐**：把整个 `site/` 内容提到仓库根目录，或者新建 `docs/` 存放 `site/` 的内容，然后 Pages 选 `/docs`。
3. 保存后几分钟即可访问：`https://<用户名>.github.io/<仓库名>/`（或 `/docs/`）。

## 三、协作与版本

- 讲义改动建议以 PR 形式提交，方便 `git log` / diff 追溯。
- 公式在 `site/index.html` 内联（KaTeX 离线片段），改公式直接编辑 HTML。
- 图在 `site/js/figures.js`，用 SVG 动态生成，改坐标 / 配色都在 JS 里。

## 四、（可选）GitHub Actions 自动导出 PDF

若希望 push 后自动用 headless Chromium 导出 PDF 并作为 release 附件，可加一个
`.github/workflows/export-pdf.yml`。需要时再补。
