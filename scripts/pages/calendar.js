/**
 * Calendar Page
 * 日历页面逻辑
 */

(function() {
  'use strict';

  // 页面元素
  let elements = {};
  let currentMonth = new Date();

  /**
   * 初始化页面
   */
  async function init() {
    // 获取页面元素
    elements = {
      monthTitle: document.getElementById('month-title'),
      prevMonthBtn: document.getElementById('prev-month'),
      nextMonthBtn: document.getElementById('next-month'),
      calendarGrid: document.getElementById('calendar-grid'),
      modalBackdrop: document.getElementById('modal-backdrop'),
      modalContent: document.getElementById('modal-content'),
      modalClose: document.getElementById('modal-close'),
    };

    // 绑定事件
    bindEvents();

    // 监听页面显示
    window.addEventListener('pagechange', handlePageChange);

    // 初始加载
    if (window.router.getCurrentRoute() === 'calendar') {
      await renderCalendar();
    }
  }

  /**
   * 绑定事件
   */
  function bindEvents() {
    // 月份切换
    elements.prevMonthBtn.addEventListener('click', () => {
      currentMonth = window.dateUtils.subtractMonths(currentMonth, 1);
      renderCalendar();
    });

    elements.nextMonthBtn.addEventListener('click', () => {
      currentMonth = window.dateUtils.addMonths(currentMonth, 1);
      renderCalendar();
    });

    // 关闭弹窗
    elements.modalClose.addEventListener('click', closeModal);
    elements.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === elements.modalBackdrop) {
        closeModal();
      }
    });
  }

  /**
   * 处理页面变化
   */
  async function handlePageChange(e) {
    if (e.detail.route === 'calendar') {
      currentMonth = new Date();
      await renderCalendar();
    }
  }

  /**
   * 渲染日历
   */
  async function renderCalendar() {
    try {
      // 更新月份标题
      elements.monthTitle.textContent = window.dateUtils.formatMonthYear(currentMonth);

      // 获取月份信息
      const firstDay = window.dateUtils.getFirstDayOfMonth(currentMonth);
      const lastDay = window.dateUtils.getLastDayOfMonth(currentMonth);
      const daysInMonth = window.dateUtils.getDaysInMonth(currentMonth);

      // 获取已查看的日期
      const viewedDates = await window.storage.getViewedDates();

      // 清空网格
      elements.calendarGrid.innerHTML = '';

      // 填充空白（月初）
      const firstDayOfWeek = firstDay.getDay();
      for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-day empty';
        emptyCell.style.visibility = 'hidden';
        elements.calendarGrid.appendChild(emptyCell);
      }

      // 填充日期
      const today = new Date();
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        const dateStr = window.dateUtils.formatDate(date);
        const isToday = window.dateUtils.isSameDay(date, today);
        const isViewed = !!viewedDates[dateStr];
        const isFuture = window.dateUtils.isFuture(date);

        const dayCell = createDayCell(day, dateStr, isToday, isViewed, isFuture);
        elements.calendarGrid.appendChild(dayCell);
      }

    } catch (error) {
      console.error('Error rendering calendar:', error);
      window.toast.error('加载失败');
    }
  }

  /**
   * 创建日期单元格
   */
  function createDayCell(day, dateStr, isToday, isViewed, isFuture) {
    const cell = document.createElement('button');
    cell.className = 'calendar-day';
    cell.textContent = day;

    if (isToday) {
      cell.classList.add('today');
    }

    if (isViewed) {
      cell.classList.add('viewed');
    }

    if (isFuture) {
      cell.classList.add('future');
      cell.disabled = true;
    } else {
      cell.addEventListener('click', () => handleDateClick(dateStr));
    }

    // 添加红点（已查看的日期）
    if (isViewed) {
      const dot = document.createElement('div');
      dot.className = 'calendar-day-dot';
      cell.appendChild(dot);
    }

    return cell;
  }

  /**
   * 处理日期点击
   */
  async function handleDateClick(dateStr) {
    try {
      const date = window.dateUtils.parseDate(dateStr);
      const quote = await window.quotes.getQuoteForDate(date);

      // 显示弹窗
      showModal(quote, date);
    } catch (error) {
      console.error('Error loading quote for date:', error);
      window.toast.error('加载失败');
    }
  }

  /**
   * 显示弹窗
   */
  function showModal(quote, date) {
    const dateStr = window.dateUtils.formatDateChinese(date);

    elements.modalContent.innerHTML = `
      <div style="text-align: center; padding: 20px;">
        <p style="font-size: 12px; color: var(--color-text-tertiary); margin-bottom: 16px;">${dateStr}</p>
        <p style="font-size: 24px; font-weight: 600; line-height: 1.8; color: var(--color-accent-red-primary); margin-bottom: 24px;">
          ${quote.text}
        </p>
        <p style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">
          —— ${quote.author}
        </p>
        <p style="font-size: 12px; color: var(--color-text-tertiary); margin-bottom: 24px;">
          《${quote.source}》
        </p>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button class="modal-favorite-btn" style="padding: 12px 24px; background: var(--color-base-dark); border: 1px solid var(--color-border-default); border-radius: 8px; color: var(--color-text-primary); cursor: pointer;">
            ${quote.isFavorited ? '♥ 已收藏' : '♡ 收藏'}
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
      const isFavorited = await window.appState.toggleFavorite(quote.id);
      favoriteBtn.textContent = isFavorited ? '♥ 已收藏' : '♡ 收藏';
    });

    shareBtn.addEventListener('click', async () => {
      await window.shareUtils.shareQuote(quote, date);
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

  // 页面加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
