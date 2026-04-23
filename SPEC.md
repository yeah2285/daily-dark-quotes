# 每日黑暗语录 - 技术规格文档 (SPEC.md)

## 一、技术栈

### 1.1 核心技术选择

| 层级 | 技术选型 | 版本 | 理由 |
|------|----------|------|------|
| **前端框架** | Vanilla JavaScript | ES2022 | 轻量、无构建步骤、快速加载 |
| **CSS** | 原生 CSS + CSS Variables | - | 直接使用 design-tokens.css |
| **HTML** | HTML5 | - | 语义化标签，PWA 支持 |
| **PWA** | Service Worker + Web App Manifest | - | 离线支持、可安装 |
| **存储** | localStorage + IndexedDB | - | 数据持久化 |
| **部署** | GitHub Pages | - | 免费、HTTPS、稳定 |

**为什么不用框架？**
- PWA 需要极致的加载速度（< 1秒首屏）
- 功能简单，状态管理复杂度低
- 无需服务端渲染
- 减少依赖和构建复杂度
- 更好的 PWA 离线缓存控制

### 1.2 开发工具

```json
{
  "devDependencies": {
    "prettier": "^3.0.0",
    "eslint": "^8.0.0"
  }
}
```

---

## 二、项目结构

```
daily-dark-quotes/
├── src/
│   ├── index.html              # 入口页面
│   ├── styles/
│   │   ├── design-tokens.css   # Design Tokens（从 design-doc 复制）
│   │   ├── reset.css           # CSS Reset
│   │   └── main.css            # 主样式
│   ├── scripts/
│   │   ├── app.js              # 应用入口
│   │   ├── router.js           # 路由管理
│   │   ├── storage.js          # 数据存储层
│   │   ├── quotes.js           # 语录数据和算法
│   │   ├── pages/
│   │   │   ├── today.js        # 今天页面
│   │   │   ├── calendar.js     # 日历页面
│   │   │   └── favorites.js    # 收藏页面
│   │   ├── components/
│   │   │   ├── bottom-nav.js   # 底部导航
│   │   │   ├── header.js       # 顶部栏
│   │   │   └── toast.js        # 提示组件
│   │   └── utils/
│   │       ├── date.js         # 日期工具
│   │       ├── share.js        # 分享功能
│   │       └── canvas.js       # 分享卡片生成
│   ├── data/
│   │   └── quotes.json         # 100句语录数据
│   └── assets/
│       ├── icons/
│       │   ├── today.svg
│       │   ├── calendar.svg
│       │   ├── favorites.svg
│       │   ├── heart.svg
│       │   ├── heart-filled.svg
│       │   └── share.svg
│       └── images/
│           ├── icon-192.png    # PWA 图标
│           ├── icon-512.png
│           └── splash-icon.png
├── public/
│   ├── manifest.json           # PWA Manifest
│   ├── sw.js                   # Service Worker
│   └── robots.txt
├── tests/
│   ├── unit/
│   │   ├── quotes.test.js
│   │   ├── storage.test.js
│   │   └── date.test.js
│   └── e2e/
│       └── user-flow.test.js
├── package.json
├── .eslintrc.json
└── README.md
```

---

## 三、数据模型

### 3.1 语录数据 (quotes.json)

```json
{
  "version": "1.0.0",
  "quotes": [
    {
      "id": 1,
      "text": "人是可以被训练的动物，只要你给他足够的奖励和惩罚。",
      "author": "B.F. 斯金纳",
      "source": "行为心理学"
    },
    {
      "id": 2,
      "text": "权力不会腐蚀任何人，它只是让懦夫暴露出自己的本性。",
      "author": "埃里克·霍弗",
      "source": "狂热分子"
    }
    // ... 共100句
  ],
  "metadata": {
    "total": 100,
    "lastUpdated": "2026-04-23"
  }
}
```

### 3.2 本地存储数据结构

#### localStorage 结构

```javascript
// 用户数据
{
  "user": {
    "installedAt": "2026-04-23T00:00:00.000Z",
    "lastOpened": "2026-04-23T08:30:00.000Z",
    "favorites": [1, 5, 23, 45],  // 收藏的语录ID
    "viewedDates": {              // 已查看的日期
      "2026-04-23": true,
      "2026-04-22": true
    }
  }
}
```

#### IndexedDB 结构（可选，用于大量数据）

```javascript
// 数据库：DailyDarkQuotesDB
// ObjectStore: viewedQuotes
{
  key: "2026-04-23",
  value: {
    date: "2026-04-23",
    quoteId: 1,
    viewedAt: "2026-04-23T08:30:00.000Z",
    favorited: true
  }
}
```

---

## 四、核心算法

### 4.1 计算当天语录索引

```javascript
/**
 * 根据日期计算应该显示的语录索引
 * @param {Date} date - 目标日期
 * @param {number} totalQuotes - 总语录数（默认100）
 * @returns {number} 语录索引（0-99）
 */
function getQuoteIndex(date = new Date(), totalQuotes = 100) {
  // 基准日期：2026-01-01
  const BASE_DATE = new Date('2026-01-01T00:00:00.000Z');

  // 计算天数差
  const daysDiff = Math.floor((date - BASE_DATE) / (1000 * 60 * 60 * 24));

  // 取模运算，确保结果在 0-99 之间
  const index = ((daysDiff % totalQuotes) + totalQuotes) % totalQuotes;

  return index;
}
```

### 4.2 获取当天语录

```javascript
/**
 * 获取指定日期的语录
 * @param {Date} date - 目标日期
 * @returns {Object} 语录对象
 */
async function getQuoteForDate(date) {
  const quotes = await loadQuotes(); // 从 JSON 加载
  const index = getQuoteIndex(date);
  const quote = quotes[index];

  // 标记为已查看
  await markDateAsViewed(formatDate(date));

  return {
    ...quote,
    displayDate: formatDate(date),
    isFavorited: await checkIsFavorited(quote.id)
  };
}
```

### 4.3 日期格式化

```javascript
/**
 * 格式化日期为 YYYY-MM-DD
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 格式化日期为中文显示
 * @param {Date} date
 * @returns {string} "2024年4月23日"
 */
function formatDateChinese(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekday = weekdays[date.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
}
```

---

## 五、状态管理

### 5.1 简单状态机

```javascript
// app.js
class AppState {
  constructor() {
    this.state = {
      currentPage: 'today',  // today | calendar | favorites
      currentDate: new Date(),
      todayQuote: null,
      favorites: [],
      viewedDates: {},
      isLoading: false
    };
    this.listeners = [];
  }

  // 订阅状态变化
  subscribe(listener) {
    this.listeners.push(listener);
  }

  // 更新状态
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(listener => listener(this.state));
  }

  // 获取状态
  getState() {
    return this.state;
  }
}

const appState = new AppState();
export default appState;
```

### 5.2 路由管理

```javascript
// router.js
class Router {
  constructor() {
    this.routes = {
      '/': 'today',
      '/calendar': 'calendar',
      '/favorites': 'favorites'
    };
    this.init();
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute(); // 初始路由
  }

  handleRoute() {
    const hash = window.location.hash || '#/';
    const route = this.routes[hash.slice(1)] || 'today';
    appState.setState({ currentPage: route });
    this.renderPage(route);
  }

  navigate(route) {
    window.location.hash = route;
  }

  renderPage(route) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // 显示当前页面
    const pageElement = document.querySelector(`[data-page="${route}"]`);
    if (pageElement) {
      pageElement.classList.add('active');
    }

    // 更新底部导航
    this.updateBottomNav(route);
  }

  updateBottomNav(route) {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const isActive = item.dataset.route === route;
      item.setAttribute('aria-current', isActive ? 'page' : 'false');
      item.querySelector('.nav-icon').style.color =
        isActive ? 'var(--color-accent-red-primary)' : 'var(--color-text-tertiary)';
    });
  }
}
```

---

## 六、组件设计

### 6.1 底部导航组件

```javascript
// components/bottom-nav.js
class BottomNav {
  constructor() {
    this.render();
  }

  render() {
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.setAttribute('aria-label', '底部导航');
    nav.innerHTML = `
      <button class="bottom-nav-item" data-route="today" aria-label="今天">
        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24">
          <use href="#icon-today"></use>
        </svg>
        <span class="nav-label">今天</span>
      </button>
      <button class="bottom-nav-item" data-route="calendar" aria-label="日历">
        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24">
          <use href="#icon-calendar"></use>
        </svg>
        <span class="nav-label">日历</span>
      </button>
      <button class="bottom-nav-item" data-route="favorites" aria-label="收藏">
        <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24">
          <use href="#icon-favorites"></use>
        </svg>
        <span class="nav-label">收藏</span>
      </button>
    `;

    // 事件委托
    nav.addEventListener('click', (e) => {
      const item = e.target.closest('.bottom-nav-item');
      if (item) {
        const route = item.dataset.route;
        router.navigate(route);
      }
    });

    return nav;
  }
}
```

### 6.2 Toast 提示组件

```javascript
// components/toast.js
class Toast {
  show(message, duration = 2000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    document.body.appendChild(toast);

    // 强制重排以触发动画
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 200);
    }, duration);
  }
}

const toast = new Toast();
export default toast;
```

---

## 七、PWA 配置

### 7.1 Manifest (public/manifest.json)

```json
{
  "name": "每日黑暗语录",
  "short_name": "黑暗语录",
  "description": "每天用一句揭露人性黑暗的世界名句，保持清醒",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#000000",
  "orientation": "portrait",
  "scope": "/",
  "icons": [
    {
      "src": "/src/assets/images/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/src/assets/images/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/src/assets/images/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "categories": ["productivity", "lifestyle"],
  "shortcuts": [
    {
      "name": "今日警句",
      "short_name": "今天",
      "description": "查看今天的黑暗语录",
      "url": "/#today",
      "icons": [
        {
          "src": "/src/assets/images/icon-192.png",
          "sizes": "192x192"
        }
      ]
    },
    {
      "name": "收藏",
      "short_name": "收藏",
      "description": "查看收藏的语录",
      "url": "/#favorites",
      "icons": [
        {
          "src": "/src/assets/images/icon-192.png",
          "sizes": "192x192"
        }
      ]
    }
  ]
}
```

### 7.2 Service Worker (public/sw.js)

```javascript
const CACHE_NAME = 'daily-dark-quotes-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/styles/design-tokens.css',
  '/src/styles/reset.css',
  '/src/styles/main.css',
  '/src/scripts/app.js',
  '/src/data/quotes.json',
  '/src/assets/icons/today.svg',
  '/src/assets/icons/calendar.svg',
  '/src/assets/icons/favorites.svg',
  '/src/assets/icons/heart.svg',
  '/src/assets/icons/share.svg'
];

// 安装事件
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// 激活事件
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// 拦截请求
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 缓存命中，返回缓存
        if (response) {
          return response;
        }

        // 未命中，发起网络请求
        return fetch(event.request).then(
          (response) => {
            // 检查是否是有效响应
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // 克隆响应
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});
```

### 7.3 Service Worker 注册

```javascript
// app.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('ServiceWorker registration successful');
      })
      .catch((error) => {
        console.log('ServiceWorker registration failed:', error);
      });
  });
}
```

---

## 八、分享功能实现

### 8.1 生成分享卡片

```javascript
// utils/canvas.js
async function generateShareCard(quote, date) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  // 设置画布尺寸（1080×1920，2倍图用于高清屏）
  canvas.width = 1080;
  canvas.height = 1920;

  // 背景（黑色渐变）
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#000000');
  gradient.addColorStop(1, '#0A0A0A');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 绘制警句文字
  ctx.fillStyle = '#E53935';
  ctx.font = '600 48px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 自动换行
  const maxWidth = 900;
  const lineHeight = 86;
  const lines = wrapText(ctx, quote.text, maxWidth);

  let y = (canvas.height - lines.length * lineHeight) / 2;
  lines.forEach(line => {
    ctx.fillText(line, canvas.width / 2, y);
    y += lineHeight;
  });

  // 绘制作者
  y += 60;
  ctx.fillStyle = '#B0B0B0';
  ctx.font = '500 32px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(`—— ${quote.author}`, canvas.width / 2, y);

  // 绘制来源
  y += 50;
  ctx.fillStyle = '#666666';
  ctx.font = '400 28px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(`《${quote.source}》`, canvas.width / 2, y);

  // 绘制日期
  ctx.fillStyle = '#666666';
  ctx.font = '400 24px monospace';
  ctx.fillText(formatDate(date), canvas.width / 2, canvas.height - 120);

  // 绘制品牌
  ctx.fillStyle = '#E53935';
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('每日黑暗语录', canvas.width / 2, canvas.height - 80);

  // 转换为图片
  return canvas.toDataURL('image/png');
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split('');
  const lines = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const width = ctx.measureText(currentLine + word).width;
    if (width < maxWidth) {
      currentLine += word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  lines.push(currentLine);
  return lines;
}
```

### 8.2 调用分享 API

```javascript
// utils/share.js
async function shareQuote(quote, date) {
  // 生成分享卡片
  const imageData = await generateShareCard(quote, date);

  // 转换为 Blob
  const response = await fetch(imageData);
  const blob = await response.blob();
  const file = new File([blob], 'dark-quote.png', { type: 'image/png' });

  // 检查是否支持原生分享
  if (navigator.share && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: '每日黑暗语录',
        text: quote.text,
        files: [file]
      });
      toast.show('分享成功');
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
        toast.show('分享失败');
      }
    }
  } else {
    // 降级：下载图片
    downloadImage(imageData, 'dark-quote.png');
    toast.show('图片已保存');
  }
}

function downloadImage(dataUrl, filename) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}
```

---

## 九、性能优化

### 9.1 加载性能

**首屏优化策略：**
1. 内联关键 CSS（design-tokens 的部分变量）
2. 延迟加载非关键资源
3. 语录数据预加载到 localStorage
4. 使用 Intersection Observer 懒加载

```javascript
// 预加载语录数据
async function preloadQuotes() {
  const cached = localStorage.getItem('quotes-cache');
  const cachedVersion = localStorage.getItem('quotes-version');

  if (cached && cachedVersion === QUOTES_VERSION) {
    return JSON.parse(cached);
  }

  const response = await fetch('/src/data/quotes.json');
  const data = await response.json();

  // 缓存到 localStorage
  localStorage.setItem('quotes-cache', JSON.stringify(data));
  localStorage.setItem('quotes-version', QUOTES_VERSION);

  return data;
}
```

### 9.2 渲染性能

**优化策略：**
1. 使用 CSS transforms 和 opacity（GPU 加速）
2. 避免强制同步布局
3. 使用 requestAnimationFrame
4. 虚拟滚动（如果收藏列表很长）

```javascript
// 优化的动画示例
function animatePageTransition(fromPage, toPage) {
  requestAnimationFrame(() => {
    fromPage.style.opacity = '0';
    fromPage.style.transform = 'translateX(-100%)';

    toPage.style.opacity = '1';
    toPage.style.transform = 'translateX(0)';
  });
}
```

### 9.3 缓存策略

**Service Worker 缓存策略：**
- HTML: Network First（总是获取最新）
- CSS/JS: Cache First（长期缓存）
- 图片: Cache First（长期缓存）
- quotes.json: Cache First（版本更新时清理）

---

## 十、测试策略

### 10.1 单元测试

```javascript
// tests/unit/quotes.test.js
describe('getQuoteIndex', () => {
  it('should return index 0 for base date', () => {
    const date = new Date('2026-01-01');
    const index = getQuoteIndex(date);
    expect(index).toBe(0);
  });

  it('should return index 1 for next day', () => {
    const date = new Date('2026-01-02');
    const index = getQuoteIndex(date);
    expect(index).toBe(1);
  });

  it('should cycle after 100 days', () => {
    const date = new Date('2026-04-10'); // +99 days
    const index = getQuoteIndex(date);
    expect(index).toBe(99);
  });

  it('should return to 0 after 100 days', () => {
    const date = new Date('2026-04-11'); // +100 days
    const index = getQuoteIndex(date);
    expect(index).toBe(0);
  });
});
```

### 10.2 集成测试

```javascript
// tests/integration/storage.test.js
describe('Storage Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should save and load favorites', async () => {
    await saveFavorite(1);
    const favorites = await getFavorites();
    expect(favorites).toContain(1);
  });

  it('should remove favorite', async () => {
    await saveFavorite(1);
    await removeFavorite(1);
    const favorites = await getFavorites();
    expect(favorites).not.toContain(1);
  });
});
```

### 10.3 E2E 测试（手动测试清单）

**功能测试清单：**
- [ ] 打开应用，显示当天语录
- [ ] 点击收藏，图标变实心
- [ ] 点击分享，生成卡片图
- [ ] 切换到日历页面，查看历史
- [ ] 点击日期，显示该日语录
- [ ] 切换到收藏页面，查看收藏列表
- [ ] 离线后仍可正常使用
- [ ] 安装到桌面，点击图标打开
- [ ] 午夜后自动刷新语录

**兼容性测试：**
- [ ] iOS Safari
- [ ] Android Chrome
- [ ] Desktop Chrome
- [ ] Desktop Safari

---

## 十一、部署方案

### 11.1 GitHub Pages 配置

**仓库结构：**
```
gh-pages分支
├── index.html
├── manifest.json
├── sw.js
├── src/
└── public/
```

**部署步骤：**
1. 创建 `gh-pages` 分支
2. 推送代码到 GitHub
3. 在仓库设置中启用 GitHub Pages
4. 选择 `gh-pages` 分支作为发布源
5. 等待部署完成（约 1-2 分钟）

**自动化部署（可选）：**
```bash
# 使用 gh-pages 包
npm install --save-dev gh-pages

# package.json
{
  "scripts": {
    "deploy": "gh-pages -d dist -b gh-pages"
  }
}
```

### 11.2 域名配置（可选）

```yaml
# CNAME 文件
dark-quotes.yourdomain.com
```

---

## 十二、监控和错误处理

### 12.1 错误边界

```javascript
// app.js
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  // 发送到错误追踪服务（可选）
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});
```

### 12.2 用户反馈

```javascript
// 简单的错误提示
function handleError(message) {
  toast.show(message || '出错了，请稍后重试');
}
```

---

## 十三、安全性

### 13.1 内容安全策略 (CSP)

```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https:;
  font-src 'self';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
">
```

### 13.2 数据验证

```javascript
// 验证语录 ID
function validateQuoteId(id) {
  const num = parseInt(id);
  return !isNaN(num) && num >= 1 && num <= 100;
}

// 验证日期格式
function validateDate(dateStr) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}
```

---

## 十四、可访问性 (A11y)

### 14.1 ARIA 标签

```html
<!-- 底部导航 -->
<nav aria-label="底部导航">
  <button aria-label="今天" aria-current="page">
  <button aria-label="日历">
  <button aria-label="收藏">
</nav>

<!-- 语录卡片 -->
<article role="article" aria-label="今日警句">
  <p aria-label="警句内容">...</p>
  <p aria-label="作者">—— 作者名</p>
</article>
```

### 14.2 键盘导航

```javascript
// 键盘快捷键
document.addEventListener('keydown', (e) => {
  if (e.key === '1') router.navigate('today');
  if (e.key === '2') router.navigate('calendar');
  if (e.key === '3') router.navigate('favorites');
  if (e.key === 'f' && e.ctrlKey) {
    e.preventDefault();
    toggleFavorite();
  }
});
```

---

## 十五、未来扩展

### 15.1 数据同步（Phase 2）

```javascript
// 使用 localStorage events 跨标签页同步
window.addEventListener('storage', (e) => {
  if (e.key === 'user') {
    // 重新加载用户数据
    loadUserData();
  }
});
```

### 15.2 导出功能

```javascript
// 导出收藏集为 JSON
function exportFavorites() {
  const userData = localStorage.getItem('user');
  const data = JSON.parse(userData);
  const json = JSON.stringify(data.favorites, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'favorites.json';
  link.click();
}
```

---

## 十六、开发检查清单

### 16.1 开发前
- [ ] 阅读完整 PRD 和 DESIGN.md
- [ ] 准备 100 句语录数据
- [ ] 准备所有图标资源
- [ ] 设置本地开发环境

### 16.2 开发中
- [ ] 实现核心算法（getQuoteIndex）
- [ ] 实现存储层（localStorage）
- [ ] 实现路由管理
- [ ] 实现三个页面
- [ ] 实现 PWA 配置
- [ ] 实现分享功能
- [ ] 编写单元测试

### 16.3 开发后
- [ ] 测试所有功能
- [ ] 测试 PWA 安装
- [ ] 测试离线功能
- [ ] 测试多设备兼容性
- [ ] 性能优化
- [ ] 部署到 GitHub Pages

---

## 十七、参考资料

- [PWA 最佳实践](https://web.dev/pwa/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

---

**文档版本**：v1.0
**技术架构**：Vanilla JS + PWA
**开发者**：Claude (Agent Mode)
**最后更新**：2026-04-23
