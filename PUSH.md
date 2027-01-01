# 一键推到 GitHub（在本机执行）

> 说明：当前环境没有安装 Git，所以仓库尚未真正初始化。
> 下面步骤在「装有 Git 的电脑」上执行即可（Windows 可装 Git 或用 GitHub Desktop）。

## 方式 A：命令行（推荐）

```powershell
# 进入工程根目录（就是 DEPLOY.md 所在目录）
cd <工程根目录>

# 初始化并提交
git init
git add .
git commit -m "init: 端点效应授课稿静态站点"

# 在 GitHub 网页新建一个空仓库（不要勾 README/.gitignore），例如：
#   https://github.com/<你的用户名>/endpoint-effect-lesson

# 关联并推送
git remote add origin https://github.com/<你的用户名>/endpoint-effect-lesson.git
git branch -M main
git push -u origin main
```

## 方式 B：GitHub Desktop

1. 打开 GitHub Desktop → `File > New repository from directory`。
2. 选择本目录，填好仓库名 → `Create`。
3. 写好第一条 commit message → `Publish repository`（需登录 GitHub 账号）。
4. 勾选 `Publish to GitHub`，完成。

## 之后：启用 GitHub Pages（可选在线预览）

仓库页 → `Settings > Pages > Source = Deploy from a branch`，
分支选 `main`、目录选 `/ (root)`。
因为入口页在 `site/index.html`，最简单是把 `site/` 内容复制到仓库根目录，
或新建 `docs/` 目录放一份，然后 Pages 选 `/docs`。
几分钟后访问 `https://<用户名>.github.io/<仓库名>/`。
