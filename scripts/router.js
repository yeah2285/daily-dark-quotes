/**
 * Router
 * 基于 Hash 的路由管理器
 */

class Router {
  constructor() {
    this.routes = {
      '/': 'today',
      '#/': 'today',
      '#/today': 'today',
      '#/calendar': 'calendar',
      '#/favorites': 'favorites',
    };

    this.currentRoute = 'today';
    this.init();
  }

  /**
   * 初始化路由
   */
  init() {
    // 监听 hash 变化
    window.addEventListener('hashchange', () => {
      this.handleRoute();
    });

    // 监听页面加载
    window.addEventListener('load', () => {
      this.handleRoute();
    });

    // 设置底部导航点击事件
    this.setupBottomNav();

    // 初始路由
    this.handleRoute();
  }

  /**
   * 设置底部导航点击事件
   */
  setupBottomNav() {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const route = item.getAttribute('data-route');
        this.navigate(route);
      });
    });
  }

  /**
   * 处理路由变化
   */
  handleRoute() {
    const hash = window.location.hash || '#/';
    const route = this.routes[hash] || 'today';

    if (route !== this.currentRoute) {
      this.currentRoute = route;
      this.renderPage(route);
      this.updateBottomNav(route);
    }
  }

  /**
   * 导航到指定路由
   * @param {string} route 路由名称
   */
  navigate(route) {
    const hash = route === 'today' ? '#/' : `#${route}`;
    window.location.hash = hash;
  }

  /**
   * 渲染页面
   * @param {string} route 路由名称
   */
  renderPage(route) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // 显示当前页面
    const pageElement = document.querySelector(`[data-page="${route}"]`);
    if (pageElement) {
      pageElement.classList.add('active');
    } else {
      console.error(`Page not found: ${route}`);
    }

    // 触发页面加载事件
    window.dispatchEvent(new CustomEvent('pagechange', { detail: { route } }));
  }

  /**
   * 更新底部导航状态
   * @param {string} route 路由名称
   */
  updateBottomNav(route) {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const itemRoute = item.getAttribute('data-route');
      const isActive = itemRoute === route;

      // 更新 aria-current
      item.setAttribute('aria-current', isActive ? 'page' : 'false');

      // 更新图标颜色
      const icon = item.querySelector('.nav-icon');
      if (icon) {
        icon.style.color = isActive
          ? 'var(--color-accent-red-primary)'
          : 'var(--color-text-tertiary)';
      }
    });
  }

  /**
   * 获取当前路由
   * @returns {string} 当前路由名称
   */
  getCurrentRoute() {
    return this.currentRoute;
  }
}

// 创建全局路由实例
const router = new Router();

// 导出
window.router = router;
