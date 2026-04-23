@echo off
REM GitHub Pages 部署脚本
REM 使用前请先在 GitHub 上创建仓库

echo ========================================
echo  每日黑暗语录 PWA - 部署脚本
echo ========================================
echo.

echo [1/3] 推送 gh-pages 分支...
git push -u origin gh-pages
if %errorlevel% neq 0 (
    echo.
    echo ❌ 推送失败！
    echo.
    echo 可能的原因：
    echo 1. GitHub 仓库尚未创建
    echo 2. 认证信息未配置
    echo.
    echo 请先访问 GitHub 创建仓库：
    echo https://github.com/new
    echo.
    echo 仓库名称：daily-dark-quotes
    echo 设置为 Public（公开）
    echo.
    pause
    exit /b 1
)

echo.
echo [2/3] 推送 master 分支...
git checkout master
git push -u origin master

echo.
echo [3/3] 切换回 gh-pages 分支...
git checkout gh-pages

echo.
echo ========================================
echo  ✅ 部署成功！
echo ========================================
echo.
echo 下一步：
echo 1. 访问 https://github.com/yeah2285/daily-dark-quotes/settings/pages
echo 2. Source 选择 Branch: gh-pages, Folder: / (root)
echo 3. 点击 Save
echo 4. 等待 1-2 分钟
echo 5. 访问 https://yeah2285.github.io/daily-dark-quotes/
echo.
pause
