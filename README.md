# 每日黑暗语录 (Daily Dark Quotes)

> 每天用一句揭露人性黑暗的世界名句，保持清醒

## ✨ 特性

- 🌙 **每日一语**：每天自动刷新一句黑暗警句
- 🔴 **红色警示**：醒目的红色文字，黑色背景
- 📅 **日历视图**：查看所有历史警句
- ❤️ **收藏功能**：收藏触动人心的警句
- 📤 **分享卡片**：生成精美分享图片
- 📱 **PWA 应用**：可安装到手机桌面
- 🌐 **离线可用**：无需网络也能使用

## 🚀 快速开始

### 安装

```bash
# 克隆仓库
git clone <repository-url>

# 进入目录
cd daily-dark-quotes

# 安装依赖（可选）
npm install
```

### 本地运行

```bash
# 使用 HTTP 服务器
npm run serve

# 或者用 Python
python -m http.server 8080

# 访问 http://localhost:8080
```

### 安装 PWA

1. 在手机浏览器中打开应用
2. 点击浏览器菜单中的"添加到主屏幕"
3. 确认安装

## 📁 项目结构

```
daily-dark-quotes/
├── src/
│   ├── index.html          # 入口页面
│   ├── styles/             # 样式文件
│   ├── scripts/            # JavaScript 代码
│   ├── data/               # 数据文件
│   └── assets/             # 图标和图片
├── public/                 # PWA 配置
│   ├── manifest.json
│   └── sw.js
├── tests/                  # 测试文件
└── package.json
```

## 🧪 运行测试

```bash
# 单元测试
npm test

# Lint 代码
npm run lint

# 格式化代码
npm run format
```

## 📦 部署

```bash
# 部署到 GitHub Pages
npm run deploy
```

## 🎨 技术栈

- **前端**：Vanilla JavaScript (ES2022)
- **CSS**：原生 CSS + Design Tokens
- **PWA**：Service Worker + Web App Manifest
- **存储**：localStorage
- **部署**：GitHub Pages

## 📝 开发

详见开发文档：
- [产品需求文档](../01-product/PRD.md)
- [设计规格](../02-design/DESIGN.md)
- [技术规格](SPEC.md)
- [开发任务](TODO.md)

## 🤝 贡献

欢迎贡献！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License

## 👨‍💻 作者

Daily Dark Quotes Team

---

**保持清醒，看清世界。**
