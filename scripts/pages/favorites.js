/**
 * Favorites Page
 * 收藏页面逻辑
 */

(function() {
  'use strict';

  // 页面元素
  let elements = {};
  let favoritesList = [];

  /**
   * 初始化页面
   */
  async function init() {
    // 获取页面元素
    elements = {
      list: document.getElementById('favorites-list'),
      count: document.getElementById('favorites-count'),
      modalBackdrop: document.getElementById('modal-backdrop'),
      modalContent: document.getElementById('modal-content'),
      modalClose: document.getElementById('modal-close'),
    };

    // 绑定事件
    bindEvents();

    // 监听页面显示
    window.addEventListener('pagechange', handlePageChange);

    // 监听收藏变化
    window.addEventListener('favoritechange', handleFavoriteChange);

    // 初始加载
    if (window.router.getCurrentRoute() === 'favorites') {
      await loadFavorites();
    }
  }

  /**
   * 绑定事件
   */
  function bindEvents() {
    // 关闭弹窗
    if (elements.modalClose) {
      elements.modalClose.addEventListener('click', closeModal);
    }

    if (elements.modalBackdrop) {
      elements.modalBackdrop.addEventListener('click', (e) => {
        if (e.target === elements.modalBackdrop) {
          closeModal();
        }
      });
    }
  }

  /**
   * 处理页面变化
   */
  async function handlePageChange(e) {
    if (e.detail.route === 'favorites') {
      await loadFavorites();
    }
  }

  /**
   * 处理收藏变化
   */
  async function handleFavoriteChange() {
    if (window.router.getCurrentRoute() === 'favorites') {
      await loadFavorites();
    }
  }

  /**
   * 加载收藏列表
   */
  async function loadFavorites() {
    try {
      // 获取收藏 ID 列表
      const favoriteIds = await window.storage.getFavorites();

      // 更新计数
      elements.count.textContent = `(${favoriteIds.length})`;

      // 如果没有收藏，显示空状态
      if (favoriteIds.length === 0) {
        renderEmptyState();
        return;
      }

      // 获取语录详情
      const quotes = await window.quotes.getQuotesByIds(favoriteIds);

      // 按 ID 降序排序（最新的在前）
      quotes.sort((a, b) => b.id - a.id);

      favoritesList = quotes;
      renderFavorites(quotes);

    } catch (error) {
      console.error('Error loading favorites:', error);
      window.toast.error('加载失败');
    }
  }

  /**
   * 渲染收藏列表
   */
  function renderFavorites(quotes) {
    elements.list.innerHTML = '';

    quotes.forEach(quote => {
      const card = createQuoteCard(quote);
      elements.list.appendChild(card);
    });
  }

  /**
   * 创建语录卡片
   */
  function createQuoteCard(quote) {
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = `
      <p class="quote-card-text">${escapeHtml(quote.text)}</p>
      <div class="quote-card-meta">
        <span class="quote-card-author">—— ${escapeHtml(quote.author)}</span>
        <button class="quote-card-favorite" aria-label="取消收藏">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
    `;

    // 点击卡片查看详情
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.quote-card-favorite')) {
        showModal(quote);
      }
    });

    // 取消收藏按钮
    const favoriteBtn = card.querySelector('.quote-card-favorite');
    favoriteBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await removeFavorite(quote.id, card);
    });

    return card;
  }

  /**
   * 渲染空状态
   */
  function renderEmptyState() {
    elements.list.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">💔</div>
        <p class="empty-state-text">还没有收藏任何语录</p>
        <p style="font-size: 12px; color: var(--color-text-tertiary); margin-top: 8px;">
          点击语录旁的收藏按钮添加
        </p>
      </div>
    `;
  }

  /**
   * 取消收藏
   */
  async function removeFavorite(quoteId, cardElement) {
    try {
      const isFavorited = await window.appState.toggleFavorite(quoteId);

      if (!isFavorited) {
        // 动画移除卡片
        cardElement.style.transform = 'translateX(100%)';
        cardElement.style.opacity = '0';

        setTimeout(() => {
          cardElement.remove();
          // 检查是否为空
          if (elements.list.children.length === 0) {
            renderEmptyState();
          }
        }, 200);

        window.toast.show('已取消收藏');
      }
    } catch (error) {
      console.error('Error removing favorite:', error);
      window.toast.error('操作失败');
    }
  }

  /**
   * 显示弹窗
   */
  function showModal(quote) {
    elements.modalContent.innerHTML = `
      <div style="text-align: center; padding: 20px;">
        <p style="font-size: 24px; font-weight: 600; line-height: 1.8; color: var(--color-accent-red-primary); margin-bottom: 24px;">
          ${escapeHtml(quote.text)}
        </p>
        <p style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">
          —— ${escapeHtml(quote.author)}
        </p>
        <p style="font-size: 12px; color: var(--color-text-tertiary); margin-bottom: 24px;">
          《${escapeHtml(quote.source)}》
        </p>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button class="modal-favorite-btn" style="padding: 12px 24px; background: var(--color-base-dark); border: 1px solid var(--color-border-default); border-radius: 8px; color: var(--color-text-primary); cursor: pointer;">
            取消收藏
          </button>
          <button class="modal-share-btn" style="padding: 12px 24px; background: var(--color-accent-red-dark); border: none; border-radius: 8px; color: white; cursor: pointer;">
            分享
          </button>
        </div>
      </div>
    `;

    // 绑定弹窗内按钮事件
    const favoriteBtn = elements.modalContent.querySelector('.modal-favorite-btn');
    const shareBtn = elements.modalContent.querySelector('.modal-share-btn');

    favoriteBtn.addEventListener('click', async () => {
      await window.appState.toggleFavorite(quote.id);
      closeModal();
      await loadFavorites();
    });

    shareBtn.addEventListener('click', async () => {
      // 计算该语录的显示日期
      const quoteIndex = window.quotes.getQuoteIndex() - 1;
      const quoteDate = window.quotes.getQuoteDate(quote.id - 1);
      await window.shareUtils.shareQuote(quote, quoteDate);
    });

    // 显示弹窗
    elements.modalBackdrop.classList.add('show');
  }

  /**
   * 关闭弹窗
   */
  function closeModal() {
    elements.modalBackdrop.classList.remove('show');
  }

  /**
   * 转义 HTML
   */
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // 页面加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
