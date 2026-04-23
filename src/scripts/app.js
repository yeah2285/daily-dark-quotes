/**
 * App State
 * 应用状态管理器
 */

class AppState {
  constructor() {
    this.state = {
      currentPage: 'today',
      currentDate: new Date(),
      todayQuote: null,
      favorites: [],
      viewedDates: {},
      isLoading: false,
      error: null,
    };

    this.listeners = [];
    this.init();
  }

  /**
   * 初始化状态
   */
  async init() {
    try {
      // 更新最后打开时间
      window.storage.updateLastOpened();

      // 加载用户数据
      const userData = window.storage.getUserData();
      this.state.favorites = userData.favorites || [];
      this.state.viewedDates = userData.viewedDates || {};

      // 加载今天的语录
      await this.loadTodayQuote();

      // 监听路由变化
      window.addEventListener('pagechange', (e) => {
        this.setState({ currentPage: e.detail.route });
      });

      // 监听收藏变化
      window.addEventListener('favoritechange', async () => {
        await this.loadFavorites();
      });

    } catch (error) {
      console.error('Error initializing app state:', error);
      this.setState({ error: error.message });
    }
  }

  /**
   * 订阅状态变化
   * @param {Function} listener 监听器函数
   * @returns {Function} 取消订阅函数
   */
  subscribe(listener) {
    this.listeners.push(listener);

    // 返回取消订阅函数
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * 更新状态
   * @param {Object} newState 新状态
   */
  setState(newState) {
    const prevState = { ...this.state };
    this.state = { ...this.state, ...newState };

    // 通知所有监听器
    this.listeners.forEach(listener => {
      listener(this.state, prevState);
    });
  }

  /**
   * 获取状态
   * @returns {Object} 当前状态
   */
  getState() {
    return { ...this.state };
  }

  /**
   * 加载今天的语录
   */
  async loadTodayQuote() {
    try {
      this.setState({ isLoading: true, error: null });

      const quote = await window.quotes.getTodayQuote();
      this.setState({
        todayQuote: quote,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error loading today quote:', error);
      this.setState({
        error: error.message,
        isLoading: false,
      });
    }
  }

  /**
   * 加载收藏列表
   */
  async loadFavorites() {
    try {
      const favorites = await window.storage.getFavorites();
      this.setState({ favorites });
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }

  /**
   * 切换收藏状态
   * @param {number} quoteId 语录 ID
   */
  async toggleFavorite(quoteId) {
    try {
      const isFavorited = await window.quotes.toggleFavorite(quoteId);
      await this.loadFavorites();

      // 更新当前语录的收藏状态
      if (this.state.todayQuote && this.state.todayQuote.id === quoteId) {
        this.setState({
          todayQuote: {
            ...this.state.todayQuote,
            isFavorited: isFavorited,
          },
        });
      }

      // 触发收藏变化事件
      window.dispatchEvent(new CustomEvent('favoritechange', {
        detail: { quoteId, isFavorited }
      }));

      return isFavorited;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return false;
    }
  }

  /**
   * 标记日期为已查看
   * @param {string} dateStr 日期字符串
   */
  async markDateViewed(dateStr) {
    try {
      await window.storage.markDateAsViewed(dateStr);
      const viewedDates = await window.storage.getViewedDates();
      this.setState({ viewedDates });
    } catch (error) {
      console.error('Error marking date as viewed:', error);
    }
  }

  /**
   * 设置当前日期
   * @param {Date} date 日期对象
   */
  setCurrentDate(date) {
    this.setState({ currentDate: date });
  }

  /**
   * 清除错误
   */
  clearError() {
    this.setState({ error: null });
  }

  /**
   * 重置应用状态
   */
  reset() {
    this.state = {
      currentPage: 'today',
      currentDate: new Date(),
      todayQuote: null,
      favorites: [],
      viewedDates: {},
      isLoading: false,
      error: null,
    };

    // 重新初始化
    this.init();
  }
}

// 创建全局状态实例
const appState = new AppState();

// 导出
window.appState = appState;
