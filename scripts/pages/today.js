/**
 * Today Page
 * 今天页面逻辑
 */

(function() {
  'use strict';

  // 页面元素
  let elements = {};

  /**
   * 初始化页面
   */
  async function init() {
    // 获取页面元素
    elements = {
      date: document.getElementById('header-date'),
      quoteText: document.getElementById('today-quote-text'),
      quoteAuthor: document.getElementById('today-quote-author'),
      quoteSource: document.getElementById('today-quote-source'),
      favoriteBtn: document.getElementById('favorite-button'),
      shareBtn: document.getElementById('share-button'),
    };

    // 绑定事件
    bindEvents();

    // 监听页面显示
    window.addEventListener('pagechange', handlePageChange);

    // 监听收藏变化
    window.addEventListener('favoritechange', handleFavoriteChange);

    // 初始加载
    if (window.router.getCurrentRoute() === 'today') {
      await loadQuote();
    }
  }

  /**
   * 绑定事件
   */
  function bindEvents() {
    // 收藏按钮
    elements.favoriteBtn.addEventListener('click', handleFavorite);

    // 分享按钮
    elements.shareBtn.addEventListener('click', handleShare);

    // 下拉刷新
    let startY = 0;
    let pulling = false;

    document.addEventListener('touchstart', (e) => {
      if (window.router.getCurrentRoute() === 'today' && window.scrollY === 0) {
        startY = e.touches[0].clientY;
        pulling = true;
      }
    });

    document.addEventListener('touchmove', (e) => {
      if (pulling && window.router.getCurrentRoute() === 'today') {
        const currentY = e.touches[0].clientY;
        const diff = currentY - startY;

        if (diff > 100) {
          pulling = false;
          loadQuote();
        }
      }
    });

    document.addEventListener('touchend', () => {
      pulling = false;
    });
  }

  /**
   * 处理页面变化
   */
  async function handlePageChange(e) {
    if (e.detail.route === 'today') {
      await loadQuote();
    }
  }

  /**
   * 加载语录
   */
  async function loadQuote() {
    try {
      window.toast.show('加载中...', 1000);

      const quote = await window.quotes.getTodayQuote();

      // 更新 UI
      elements.quoteText.textContent = quote.text;
      elements.quoteAuthor.textContent = `—— ${quote.author}`;
      elements.quoteSource.textContent = `《${quote.source}》`;
      elements.date.textContent = window.dateUtils.formatDateChinese(new Date());

      // 更新收藏按钮状态
      updateFavoriteButton(quote.isFavorited);

    } catch (error) {
      console.error('Error loading quote:', error);
      window.toast.error('加载失败');
    }
  }

  /**
   * 更新收藏按钮状态
   */
  function updateFavoriteButton(isFavorited) {
    if (isFavorited) {
      elements.favoriteBtn.classList.add('favorited');
      elements.favoriteBtn.setAttribute('aria-label', '取消收藏');
      // 使用实心心形
      elements.favoriteBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      `;
    } else {
      elements.favoriteBtn.classList.remove('favorited');
      elements.favoriteBtn.setAttribute('aria-label', '收藏');
      // 使用空心心形
      elements.favoriteBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      `;
    }
  }

  /**
   * 处理收藏点击
   */
  async function handleFavorite() {
    try {
      // 获取当前语录 ID
      const currentQuote = window.appState.getState().todayQuote;
      if (!currentQuote) return;

      const quoteId = currentQuote.id;
      const isFavorited = await window.appState.toggleFavorite(quoteId);

      updateFavoriteButton(isFavorited);

      if (isFavorited) {
        window.toast.success('已收藏');
      } else {
        window.toast.show('已取消收藏');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      window.toast.error('操作失败');
    }
  }

  /**
   * 处理分享点击
   */
  async function handleShare() {
    try {
      const currentQuote = window.appState.getState().todayQuote;
      if (!currentQuote) return;

      await window.shareUtils.shareQuote(currentQuote, new Date());
    } catch (error) {
      console.error('Error sharing:', error);
      window.toast.error('分享失败');
    }
  }

  /**
   * 处理收藏变化事件
   */
  function handleFavoriteChange(e) {
    if (e.detail.quoteId === elements.favoriteBtn.dataset.quoteId) {
      updateFavoriteButton(e.detail.isFavorited);
    }
  }

  // 页面加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
