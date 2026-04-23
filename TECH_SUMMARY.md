# 技术快速参考

## 技术栈
- **前端**：Vanilla JavaScript (ES2022)
- **CSS**：原生 CSS + Design Tokens
- **PWA**：Service Worker + Manifest
- **存储**：localStorage
- **部署**：GitHub Pages

## 核心算法
```javascript
// 计算当天语录索引
function getQuoteIndex(date) {
  const BASE_DATE = new Date('2026-01-01');
  const daysDiff = Math.floor((date - BASE_DATE) / (1000 * 60 * 60 * 24));
  return ((daysDiff % 100) + 100) % 100;
}
```

## 项目结构
```
src/
├── index.html          # 入口
├── styles/             # 样式
├── scripts/            # 代码
│   ├── pages/          # 页面逻辑
│   ├── components/     # 组件
│   └── utils/          # 工具
├── data/
│   └── quotes.json     # 100句数据
└── assets/             # 图标、图片
```

## PWA 关键文件
- `manifest.json` - PWA 配置
- `sw.js` - Service Worker（离线缓存）
- `design-tokens.css` - Design Tokens

## 性能目标
- 首屏 < 1秒
- 离线可用
- 可安装到桌面

---

**详细规格**：见 SPEC.md
