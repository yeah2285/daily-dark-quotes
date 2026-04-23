# 每日黑暗语录 - 开发任务清单 (TODO.md)

## 📋 开发任务列表

基于 TDD（测试驱动开发）流程，按照优先级排序。

---

## Phase 1: 基础设施 (Foundation)

### 1.1 项目初始化 ⏳
- [ ] 创建项目目录结构
- [ ] 初始化 git 仓库
- [ ] 创建 package.json
- [ ] 配置 ESLint 和 Prettier
- [ ] 创建 README.md

### 1.2 Design Tokens ✅
- [ ] 复制 design-tokens.css 到 `src/styles/`
- [ ] 创建 reset.css（CSS Reset）
- [ ] 创建 main.css（主样式文件）

### 1.3 HTML 骨架
- [ ] 创建 index.html
- [ ] 添加 meta 标签（viewport, theme-color）
- [ ] 添加 CSP meta 标签
- [ ] 引入 CSS 和 JS 文件

---

## Phase 2: 核心数据 (Data Layer)

### 2.1 语录数据 ⏳
- [ ] 准备 100 句黑暗语录 JSON 文件
- [ ] 验证 JSON 格式和字段完整性
- [ ] 添加到 `src/data/quotes.json`

### 2.2 存储层 (Storage) ⏳
**测试先写：**
- [ ] 测试：loadQuotes() 从 JSON 加载数据
- [ ] 测试：saveFavorite() 保存收藏
- [ ] 测试：removeFavorite() 取消收藏
- [ ] 测试：getFavorites() 获取收藏列表
- [ ] 测试：markDateAsViewed() 标记已查看
- [ ] 测试：getViewedDates() 获取已查看日期

**实现：**
- [ ] 实现 storage.js
- [ ] 实现 localStorage 封装
- [ ] 实现数据验证逻辑

### 2.3 核心算法 (Quotes) ⏳
**测试先写：**
- [ ] 测试：getQuoteIndex() 返回正确索引
- [ ] 测试：getQuoteForDate() 返回正确语录
- [ ] 测试：100 天后循环到第 1 句
- [ ] 测试：基准日期返回第 1 句

**实现：**
- [ ] 实现 getQuoteIndex() 算法
- [ ] 实现 getQuoteForDate() 函数
- [ ] 实现 formatDate() 格式化函数
- [ ] 实现 formatDateChinese() 中文格式化

---

## Phase 3: 路由和状态 (Router & State)

### 3.1 路由管理 ⏳
**测试先写：**
- [ ] 测试：路由初始化显示默认页面
- [ ] 测试：hashchange 触发页面切换
- [ ] 测试：navigate() 方法正确导航

**实现：**
- [ ] 创建 router.js
- [ ] 实现 Router 类
- [ ] 实现 hash 路由监听
- [ ] 实现页面切换逻辑

### 3.2 状态管理 ⏳
**测试先写：**
- [ ] 测试：setState() 更新状态
- [ ] 测试：subscribe() 订阅状态变化
- [ ] 测试：getState() 获取当前状态

**实现：**
- [ ] 创建 app.js（AppState 类）
- [ ] 实现状态管理器
- [ ] 实现订阅/发布模式

---

## Phase 4: 组件开发 (Components)

### 4.1 底部导航 (BottomNav) ⏳
**测试先写：**
- [ ] 测试：组件正确渲染
- [ ] 测试：点击切换页面
- [ ] 测试：激活状态高亮

**实现：**
- [ ] 创建 bottom-nav.js
- [ ] 实现 BottomNav 类
- [ ] 添加点击事件委托
- [ ] 实现激活状态切换
- [ ] 添加 ARIA 标签

### 4.2 顶部栏 (Header) ⏳
**测试先写：**
- [ ] 测试：显示正确日期
- [ ] 测试：收藏按钮点击
- [ ] 测试：分享按钮点击

**实现：**
- [ ] 创建 header.js
- [ ] 实现 Header 类
- [ ] 实现日期显示
- [ ] 实现收藏/分享按钮

### 4.3 Toast 提示 ⏳
**测试先写：**
- [ ] 测试：show() 显示提示
- [ ] 测试：自动消失
- [ ] 测试：多次调用队列

**实现：**
- [ ] 创建 toast.js
- [ ] 实现 Toast 类
- [ ] 实现动画效果
- [ ] 添加 ARIA live region

---

## Phase 5: 页面开发 (Pages)

### 5.1 今天页面 (Today) ⏳
**测试先写：**
- [ ] 测试：显示当天语录
- [ ] 测试：午夜后自动刷新
- [ ] 测试：收藏功能
- [ ] 测试：分享功能

**实现：**
- [ ] 创建 today.js
- [ ] 实现页面布局
- [ ] 加载当天语录
- [ ] 实现收藏切换
- [ ] 实现分享功能
- [ ] 添加下拉刷新

### 5.2 日历页面 (Calendar) ⏳
**测试先写：**
- [ ] 测试：显示当月日历
- [ ] 测试：切换月份
- [ ] 测试：红点标记已查看
- [ ] 测试：点击日期显示语录

**实现：**
- [ ] 创建 calendar.js
- [ ] 实现日历网格布局
- [ ] 实现月份切换
- [ ] 实现日期点击
- [ ] 实现语录弹窗
- [ ] 实现红点标记逻辑

### 5.3 收藏页面 (Favorites) ⏳
**测试先写：**
- [ ] 测试：显示收藏列表
- [ ] 测试：空状态显示
- [ ] 测试：取消收藏
- [ ] 测试：点击跳转到日历

**实现：**
- [ ] 创建 favorites.js
- [ ] 实现卡片列表
- [ ] 实现空状态
- [ ] 实现取消收藏
- [ ] 实现点击查看详情

---

## Phase 6: PWA 功能 (PWA)

### 6.1 Manifest 配置 ⏳
- [ ] 创建 manifest.json
- [ ] 配置应用名称、图标
- [ ] 配置主题色
- [ ] 配置 shortcuts
- [ ] 在 HTML 中引入

### 6.2 Service Worker ⏳
**测试先写：**
- [ ] 测试：安装事件触发
- [ ] 测试：缓存关键资源
- [ ] 测试：离线时返回缓存
- [ ] 测试：更新缓存策略

**实现：**
- [ ] 创建 sw.js
- [ ] 实现缓存策略
- [ ] 实现网络拦截
- [ ] 实现缓存更新
- [ ] 在 app.js 中注册

### 6.3 图标资源 ⏳
- [ ] 准备 192×192 图标
- [ ] 准备 512×512 图标
- [ ] 准备 maskable icon
- [ ] 生成 favicon.ico

---

## Phase 7: 分享功能 (Share)

### 7.1 Canvas 卡片生成 ⏳
**测试先写：**
- [ ] 测试：生成卡片图片
- [ ] 测试：文字自动换行
- [ ] 测试：长语录处理
- [ ] 测试：导出 PNG 格式

**实现：**
- [ ] 创建 canvas.js
- [ ] 实现画布绘制逻辑
- [ ] 实现文字换行算法
- [ ] 实现渐变背景
- [ ] 实现品牌信息绘制

### 7.2 分享 API ⏳
**测试先写：**
- [ ] 测试：原生分享 API 调用
- [ ] 测试：降级到下载
- [ ] 测试：取消分享处理

**实现：**
- [ ] 创建 share.js
- [ ] 实现原生分享
- [ ] 实现降级方案
- [ ] 实现图片下载

---

## Phase 8: 测试和优化 (Test & Optimize)

### 8.1 单元测试 ⏳
- [ ] 测试核心算法覆盖率 100%
- [ ] 测试存储层覆盖率 100%
- [ ] 测试路由覆盖率 > 80%
- [ ] 测试组件覆盖率 > 80%

### 8.2 集成测试 ⏳
- [ ] 测试完整用户流程
- [ ] 测试 PWA 安装流程
- [ ] 测试离线功能
- [ ] 测试分享流程

### 8.3 性能优化 ⏳
- [ ] Lighthouse 性能评分 > 90
- [ ] 首屏加载 < 1秒
- [ ] 优化图片资源
- [ ] 优化 CSS 关键路径

### 8.4 兼容性测试 ⏳
- [ ] iOS Safari 测试
- [ ] Android Chrome 测试
- [ ] Desktop Chrome 测试
- [ ] Desktop Safari 测试

---

## Phase 9: 部署 (Deployment)

### 9.1 GitHub Pages ⏳
- [ ] 创建 gh-pages 分支
- [ ] 配置 GitHub Pages
- [ ] 推送代码
- [ ] 验证部署成功

### 9.2 域名配置（可选）⏳
- [ ] 购买域名
- [ ] 配置 DNS
- [ ] 配置 CNAME
- [ ] 配置 HTTPS

---

## Phase 10: 文档和收尾 (Documentation)

### 10.1 用户文档 ⏳
- [ ] 更新 README.md
- [ ] 添加使用说明
- [ ] 添加 FAQ
- [ ] 添加截图

### 10.2 开发文档 ⏳
- [ ] 更新开发指南
- [ ] 添加贡献指南
- [ ] 添加 LICENSE

---

## 🎯 里程碑

| 里程碑 | 目标 | 预计完成 |
|--------|------|----------|
| **M1: 核心功能** | 今天页面 + 收藏 + 分享 | Phase 1-5 |
| **M2: PWA 完成** | 离线可用 + 可安装 | Phase 6 |
| **M3: 测试完成** | 单元测试 + 集成测试 | Phase 8 |
| **M4: 上线** | 部署到 GitHub Pages | Phase 9 |

---

## 📊 进度追踪

- **总任务数**：~100
- **已完成**：0
- **进行中**：0
- **待开始**：~100

---

## 🚀 快速开始

```bash
# 1. 创建项目
mkdir daily-dark-quotes
cd daily-dark-quotes

# 2. 初始化 git
git init

# 3. 创建 package.json
npm init -y

# 4. 创建目录结构
mkdir -p src/{styles,scripts/{pages,components,utils},data,assets/{icons,images}}
mkdir -p tests/{unit,integration}

# 5. 开始开发（从 Phase 2.1 开始）
```

---

**最后更新**：2026-04-23
**开发模式**：TDD（测试驱动开发）
