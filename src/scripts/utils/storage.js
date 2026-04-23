/**
 * Storage Utility
 * localStorage 封装层
 */

const STORAGE_KEYS = {
  QUOTES_CACHE: 'quotes-cache',
  QUOTES_VERSION: 'quotes-version',
  USER_DATA: 'user',
  CURRENT_QUOTE: 'current-quote',
};

const QUOTES_VERSION = '1.0.0';

/**
 * 加载语录数据
 * @returns {Promise<Array>} 语录数组
 */
async function loadQuotes() {
  try {
    // 检查缓存
    const cached = localStorage.getItem(STORAGE_KEYS.QUOTES_CACHE);
    const cachedVersion = localStorage.getItem(STORAGE_KEYS.QUOTES_VERSION);

    if (cached && cachedVersion === QUOTES_VERSION) {
      return JSON.parse(cached).quotes;
    }

    // 从 JSON 文件加载
    const response = await fetch('/daily-dark-quotes/src/data/quotes.json');
    if (!response.ok) {
      throw new Error('Failed to load quotes');
    }

    const data = await response.json();

    // 缓存到 localStorage
    localStorage.setItem(STORAGE_KEYS.QUOTES_CACHE, JSON.stringify(data));
    localStorage.setItem(STORAGE_KEYS.QUOTES_VERSION, QUOTES_VERSION);

    return data.quotes;
  } catch (error) {
    console.error('Error loading quotes:', error);
    throw error;
  }
}

/**
 * 获取用户数据
 * @returns {Object} 用户数据
 */
function getUserData() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!data) {
      // 初始化用户数据
      const initialData = {
        installedAt: new Date().toISOString(),
        lastOpened: new Date().toISOString(),
        favorites: [],
        viewedDates: {},
      };
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(data);
  } catch (error) {
    console.error('Error getting user data:', error);
    return {
      installedAt: new Date().toISOString(),
      lastOpened: new Date().toISOString(),
      favorites: [],
      viewedDates: {},
    };
  }
}

/**
 * 保存用户数据
 * @param {Object} data 用户数据
 */
function saveUserData(data) {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
}

/**
 * 更新最后打开时间
 */
function updateLastOpened() {
  const userData = getUserData();
  userData.lastOpened = new Date().toISOString();
  saveUserData(userData);
}

/**
 * 保存收藏
 * @param {number} quoteId 语录 ID
 */
async function saveFavorite(quoteId) {
  try {
    const userData = getUserData();
    if (!userData.favorites.includes(quoteId)) {
      userData.favorites.push(quoteId);
      saveUserData(userData);
    }
    return true;
  } catch (error) {
    console.error('Error saving favorite:', error);
    return false;
  }
}

/**
 * 移除收藏
 * @param {number} quoteId 语录 ID
 */
async function removeFavorite(quoteId) {
  try {
    const userData = getUserData();
    userData.favorites = userData.favorites.filter(id => id !== quoteId);
    saveUserData(userData);
    return true;
  } catch (error) {
    console.error('Error removing favorite:', error);
    return false;
  }
}

/**
 * 获取收藏列表
 * @returns {Promise<Array>} 语录 ID 数组
 */
async function getFavorites() {
  try {
    const userData = getUserData();
    return userData.favorites || [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
}

/**
 * 检查是否已收藏
 * @param {number} quoteId 语录 ID
 * @returns {Promise<boolean>} 是否已收藏
 */
async function isFavorited(quoteId) {
  try {
    const favorites = await getFavorites();
    return favorites.includes(quoteId);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
}

/**
 * 标记日期为已查看
 * @param {string} dateStr 日期字符串 (YYYY-MM-DD)
 */
async function markDateAsViewed(dateStr) {
  try {
    const userData = getUserData();
    userData.viewedDates[dateStr] = true;
    saveUserData(userData);
    return true;
  } catch (error) {
    console.error('Error marking date as viewed:', error);
    return false;
  }
}

/**
 * 获取已查看的日期列表
 * @returns {Promise<Object>} 已查看日期对象
 */
async function getViewedDates() {
  try {
    const userData = getUserData();
    return userData.viewedDates || {};
  } catch (error) {
    console.error('Error getting viewed dates:', error);
    return {};
  }
}

/**
 * 检查日期是否已查看
 * @param {string} dateStr 日期字符串 (YYYY-MM-DD)
 * @returns {Promise<boolean>} 是否已查看
 */
async function isDateViewed(dateStr) {
  try {
    const viewedDates = await getViewedDates();
    return !!viewedDates[dateStr];
  } catch (error) {
    console.error('Error checking if date viewed:', error);
    return false;
  }
}

/**
 * 清除所有数据（用于测试或重置）
 */
function clearAllData() {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
}

/**
 * 导出用户数据（用于备份）
 * @returns {string} JSON 字符串
 */
function exportUserData() {
  try {
    const userData = getUserData();
    return JSON.stringify(userData, null, 2);
  } catch (error) {
    console.error('Error exporting user data:', error);
    return '{}';
  }
}

/**
 * 导入用户数据（用于恢复）
 * @param {string} jsonData JSON 字符串
 */
function importUserData(jsonData) {
  try {
    const data = JSON.parse(jsonData);
    saveUserData(data);
    return true;
  } catch (error) {
    console.error('Error importing user data:', error);
    return false;
  }
}

// 导出所有函数
window.storage = {
  loadQuotes,
  getUserData,
  saveUserData,
  updateLastOpened,
  saveFavorite,
  removeFavorite,
  getFavorites,
  isFavorited,
  markDateAsViewed,
  getViewedDates,
  isDateViewed,
  clearAllData,
  exportUserData,
  importUserData,
};
