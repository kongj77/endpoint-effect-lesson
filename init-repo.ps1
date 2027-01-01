# 一键初始化本地 Git 仓库并提交（在装有 Git 的机器上运行）
# 用法：在本目录下执行  pwsh -File init-repo.ps1 <你的GitHub用户名> <仓库名>
$ErrorActionPreference='Stop'
if($args.Count -lt 1){ Write-Host "用法：pwsh -File init-repo.ps1 <用户名> [仓库名]"; exit 1 }
$user = $args[0]
$repo = if($args.Count -ge 2){ $args[1] } else { 'endpoint-effect-lesson' }

git init
git add .
git commit -m "init: 端点效应授课稿静态站点"
if($null -eq (git remote 2>$null)){
  git remote add origin "https://github.com/${user}/${repo}.git"
}
git branch -M main
Write-Host ""
Write-Host "下一步：git push -u origin main" -ForegroundColor Cyan
Write-Host "请先在 GitHub 网页创建空仓库 ${user}/${repo}（不要勾 README/.gitignore）"
