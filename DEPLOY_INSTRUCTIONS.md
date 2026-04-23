# 🚀 GitHub Pages 部署指南

## 当前状态

✅ 代码已完成
✅ 图标已生成 (SVG 格式)
✅ 路径已更新为 GitHub Pages 格式
⏳ 等待推送到 GitHub

---

## 部署步骤

### 第一步：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 仓库名称：**daily-dark-quotes**
3. 设置为 **Public**（公开）
4. **不要**勾选 "Add a README file"
5. 点击 "Create repository"

### 第二步：推送代码到 GitHub

在项目目录运行：

```bash
cd "D:\Claude Code\Design\projects\daily-dark-quotes\03-development"

# 推送 gh-pages 分支
git push -u origin gh-pages

# 同时推送 master 分支（作为备份）
git checkout master
git push -u origin master
```

### 第三步：配置 GitHub Pages

1. 进入仓库设置：https://github.com/yeah2285/daily-dark-quotes/settings/pages
2. **Source** 选择：
   - Branch: **gh-pages**
   - Folder: **/ (root)**
3. 点击 **Save**
4. 等待 1-2 分钟

### 第四步：访问你的 PWA

部署成功后，访问：
**https://yeah2285.github.io/daily-dark-quotes/**

---

## 📱 在手机上安装

### iOS (iPhone/iPad)
1. 在 Safari 中打开上面的网址
2. 点击底部的"分享"按钮
3. 向下滚动，选择"添加到主屏幕"
4. 点击"添加"

### Android (Chrome)
1. 在 Chrome 中打开上面的网址
2. 等待出现"安装应用"提示
3. 点击"安装"或"添加到主屏幕"
4. 或通过浏览器菜单 > "安装应用"

### Desktop
1. 在 Chrome/Edge 中打开网址
2. 点击地址栏右侧的安装图标（⊞ 或 +）
3. 点击"安装"

---

## 🎯 验证清单

部署后，请测试：

### 基础功能
- [ ] 打开应用，显示当天语录
- [ ] 收藏按钮工作正常
- [ ] 分享功能生成卡片
- [ ] 日历页面显示红点
- [ ] 收藏页面显示列表

### PWA 功能
- [ ] 可安装到桌面
- [ ] 安装后独立窗口运行
- [ ] 离线后仍可查看内容
- [ ] 图标正确显示

### 性能检查
使用 Chrome DevTools > Lighthouse 运行测试：
- Performance: > 90
- PWA: 100
- Accessibility: > 90
- Best Practices: > 90

---

## 📊 项目信息

- **GitHub 用户名**: yeah2285
- **仓库名称**: daily-dark-quotes
- **部署 URL**: https://yeah2285.github.io/daily-dark-quotes/
- **分支**: gh-pages

---

## 🔧 故障排查

### 图标不显示
- SVG 图标已生成，位于 `src/assets/images/`
- 现代浏览器都支持 SVG 格式

### Service Worker 不工作
- 需要 HTTPS 或 localhost
- file:// 协议不支持 Service Worker

### 离线功能失效
- 检查 Console 是否有错误
- 清除缓存重试 (Ctrl+Shift+Delete)

### 无法安装到桌面
- 确保 Manifest 正确引用
- 检查是否满足 PWA 安装条件

---

## 📝 下一步（可选）

1. 使用在线工具将 SVG 转换为 PNG（更好的兼容性）：
   - https://cloudconvert.com/svg-to-png

2. 生成应用截图：
   - 在手机上打开应用
   - 截图保存为 `screenshot-wide.png` 和 `screenshot-narrow.png`
   - 放在 `03-development/` 目录下

3. 优化图标：
   - 使用 Figma/Sketch 重新设计
   - 或使用 AI 工具生成更精美的图标

---

**准备好了吗？开始部署吧！** 🎉
