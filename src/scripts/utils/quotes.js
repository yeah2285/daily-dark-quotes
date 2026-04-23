/**
 * Quotes Utility
 * 语录核心算法
 */

// 基准日期：2026-01-01
const BASE_DATE = new Date('2026-01-01T00:00:00.000Z');

// 总语录数
const TOTAL_QUOTES = 100;

/**
 * 计算当天语录索引
 * @param {Date} date 目标日期
 * @returns {number} 语录索引（0-99）
 */
function getQuoteIndex(date = new Date()) {
  // 计算天数差
  const daysDiff = Math.floor((date - BASE_DATE) / (1000 * 60 * 60 * 24));

  // 取模运算，确保结果在 0-99 之间
  const index = ((daysDiff % TOTAL_QUOTES) + TOTAL_QUOTES) % TOTAL_QUOTES;

  return index;
}

/**
 * 获取指定日期的语录
 * @param {Date} date 目标日期
 * @returns {Promise<Object>} 语录对象
 */
async function getQuoteForDate(date = new Date()) {
  try {
    // 加载语录数据
    const quotes = await window.storage.loadQuotes();

    // 获取索引
    const index = getQuoteIndex(date);

    // 获取语录
    const quote = quotes[index];

    // 检查是否已收藏
    const isFavorited = await window.storage.isFavorited(quote.id);

    // 标记日期为已查看
    await window.storage.markDateAsViewed(window.dateUtils.formatDate(date));

    return {
      ...quote,
      displayDate: window.dateUtils.formatDateChinese(date),
      isFavorited,
    };
  } catch (error) {
    console.error('Error getting quote for date:', error);
    throw error;
  }
}

/**
 * 获取今天的语录
 * @returns {Promise<Object>} 今天的语录对象
 */
async function getTodayQuote() {
  return getQuoteForDate(new Date());
}

/**
 * 根据 ID 获取语录
 * @param {number} id 语录 ID
 * @returns {Promise<Object>} 语录对象
 */
async function getQuoteById(id) {
  try {
    const quotes = await window.storage.loadQuotes();
    const quote = quotes.find(q => q.id === id);

    if (!quote) {
      throw new Error(`Quote with ID ${id} not found`);
    }

    const isFavorited = await window.storage.isFavorited(quote.id);

    return {
      ...quote,
      isFavorited,
    };
  } catch (error) {
    console.error('Error getting quote by ID:', error);
    throw error;
  }
}

/**
 * 获取多个语录（用于收藏列表）
 * @param {Array<number>} ids 语录 ID 数组
 * @returns {Promise<Array>} 语录对象数组
 */
async function getQuotesByIds(ids) {
  try {
    const quotes = await window.storage.loadQuotes();
    return quotes.filter(q => ids.includes(q.id));
  } catch (error) {
    console.error('Error getting quotes by IDs:', error);
    return [];
  }
}

/**
 * 切换收藏状态
 * @param {number} quoteId 语录 ID
 * @returns {Promise<boolean>} 新的收藏状态
 */
async function toggleFavorite(quoteId) {
  try {
    const isFav = await window.storage.isFavorited(quoteId);

    if (isFav) {
      await window.storage.removeFavorite(quoteId);
      return false;
    } else {
      await window.storage.saveFavorite(quoteId);
      return true;
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return false;
  }
}

/**
 * 验证语录 ID
 * @param {number} id 语录 ID
 * @returns {boolean} 是否有效
 */
function isValidQuoteId(id) {
  const num = parseInt(id);
  return !isNaN(num) && num >= 1 && num <= TOTAL_QUOTES;
}

/**
 * 获取语录总数
 * @returns {number} 总数
 */
function getTotalQuotes() {
  return TOTAL_QUOTES;
}

/**
 * 计算语录的显示日期
 * @param {number} quoteIndex 语录索引
 * @param {Date} startDate 开始日期
 * @returns {Date} 显示日期
 */
function getQuoteDate(quoteIndex, startDate = new Date()) {
  // 计算从开始日期到该语录索引的天数差
  const currentIndex = getQuoteIndex(startDate);
  const indexDiff = quoteIndex - currentIndex;

  // 计算目标日期
  const targetDate = new Date(startDate);
  targetDate.setDate(targetDate.getDate() + indexDiff);

  return targetDate;
}

/**
 * 获取月份的所有语录
 * @param {Date} date 月份日期
 * @returns {Promise<Array>} 该月的语录映射 { date: quote }
 */
async function getQuotesForMonth(date) {
  try {
    const quotesMap = {};
    const firstDay = window.dateUtils.getFirstDayOfMonth(date);
    const lastDay = window.dateUtils.getLastDayOfMonth(date);

    // 遍历月份的每一天
    for (let d = new Date(firstDay); d <= lastDay; d.setDate(d.getDate() + 1)) {
      const quote = await getQuoteForDate(new Date(d));
      quotesMap[window.dateUtils.formatDate(new Date(d))] = quote;
    }

    return quotesMap;
  } catch (error) {
    console.error('Error getting quotes for month:', error);
    return {};
  }
}

// 导出所有函数
window.quotes = {
  getQuoteIndex,
  getQuoteForDate,
  getTodayQuote,
  getQuoteById,
  getQuotesByIds,
  toggleFavorite,
  isValidQuoteId,
  getTotalQuotes,
  getQuoteDate,
  getQuotesForMonth,
};
