# 🚀 部署指南

## 快速部署到 GitHub Pages

### 1. 生成图标

```bash
# 在浏览器中打开图标生成器
open scripts/generate-icons.html

# 或者直接双击文件
# 生成并下载两个图标：
# - icon-192.png
# - icon-512.png

# 将图标保存到 src/assets/images/ 目录
```

### 2. 推送到 GitHub

```bash
# 创建 gh-pages 分支
git checkout -b gh-pages

# 推送到 GitHub
git push origin gh-pages
```

### 3. 配置 GitHub Pages

1. 进入仓库设置：`Settings` > `Pages`
2. 选择源：
   - **Branch**: `gh-pages`
   - **Folder**: `/ (root)`
3. 点击 `Save`
4. 等待 1-2 分钟，访问 `https://yourusername.github.io/daily-dark-quotes/`

### 4. 本地测试

```bash
# 安装依赖
npm install

# 启动本地服务器
npm run serve

# 访问 http://localhost:8080
```

### 5. PWA 测试清单

#### 基础功能
- [ ] 打开应用，显示当天语录
- [ ] 收藏按钮工作正常
- [ ] 分享功能生成卡片
- [ ] 日历页面显示红点
- [ ] 收藏页面显示列表

#### PWA 功能
- [ ] 可安装到桌面（出现"添加到主屏幕"提示）
- [ ] 安装后独立窗口运行
- [ ] 离线后仍可查看内容
- [ ] Service Worker 缓存生效
- [ ] 图标正确显示

#### 兼容性测试
- [ ] Chrome Desktop
- [ ] Chrome Android（安装测试）
- [ ] Safari iOS（安装测试）
- [ ] Firefox Desktop

### 6. 性能检查

使用 Lighthouse：
```
Chrome DevTools > Lighthouse > Generate Report
```

目标分数：
- Performance: > 90
- PWA: 100
- Accessibility: > 90
- Best Practices: > 90

### 7. 常见问题

#### Q: 图标不显示
A: 确保图标文件已放置在 `src/assets/images/` 目录

#### Q: Service Worker 不工作
A: 需要 HTTPS 或 localhost，file:// 协议不支持

#### Q: 离线功能失效
A: 检查 Console 是否有错误，清除缓存重试

#### Q: 无法安装到桌面
A: 检查 Manifest 是否正确引用，确保满足 PWA 安装条件

---

## 📱 安装 PWA

### iOS (iPhone/iPad)
1. 在 Safari 中打开应用
2. 点击"分享"按钮
3. 选择"添加到主屏幕"
4. 点击"添加"

### Android (Chrome)
1. 在 Chrome 中打开应用
2. 等待安装提示横幅
3. 点击"安装"或"添加到主屏幕"
4. 或通过菜单 > "安装应用"

### Desktop
1. 在 Chrome/Edge 中打开应用
2. 点击地址栏右侧的安装图标
3. 点击"安装"

---

## 🎯 成功指标

发布后 1 个月内：
- DAU > 100
- 7 日留存 > 40%
- 收藏率 > 20%
- Lighthouse PWA 得分 = 100

---

**准备好上线了！** 🎉
