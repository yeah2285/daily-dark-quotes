/**
 * Date Utility
 * 日期处理和格式化工具
 */

/**
 * 格式化日期为 YYYY-MM-DD
 * @param {Date} date 日期对象
 * @returns {string} 格式化的日期字符串
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 格式化日期为中文显示
 * @param {Date} date 日期对象
 * @returns {string} 中文格式的日期 "2024年4月23日 周二"
 */
function formatDateChinese(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekday = weekdays[date.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
}

/**
 * 格式化日期为月年显示
 * @param {Date} date 日期对象
 * @returns {string} "2024年4月"
 */
function formatMonthYear(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return `${year}年${month}月`;
}

/**
 * 解析日期字符串
 * @param {string} dateStr 日期字符串 (YYYY-MM-DD)
 * @returns {Date} 日期对象
 */
function parseDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * 获取月份的第一天
 * @param {Date} date 日期对象
 * @returns {Date} 月份的第一天
 */
function getFirstDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/**
 * 获取月份的最后一天
 * @param {Date} date 日期对象
 * @returns {Date} 月份的最后一天
 */
function getLastDayOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

/**
 * 获取月份的天数
 * @param {Date} date 日期对象
 * @returns {number} 月份的天数
 */
function getDaysInMonth(date) {
  return getLastDayOfMonth(date).getDate();
}

/**
 * 添加天数
 * @param {Date} date 日期对象
 * @param {number} days 要添加的天数
 * @returns {Date} 新的日期对象
 */
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * 添加月份
 * @param {Date} date 日期对象
 * @param {number} months 要添加的月数
 * @returns {Date} 新的日期对象
 */
function addMonths(date, months) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

/**
 * 减去月份
 * @param {Date} date 日期对象
 * @param {number} months 要减去的月数
 * @returns {Date} 新的日期对象
 */
function subtractMonths(date, months) {
  return addMonths(date, -months);
}

/**
 * 比较两个日期是否是同一天
 * @param {Date} date1 日期对象1
 * @param {Date} date2 日期对象2
 * @returns {boolean} 是否是同一天
 */
function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * 检查日期是否是今天
 * @param {Date} date 日期对象
 * @returns {boolean} 是否是今天
 */
function isToday(date) {
  return isSameDay(date, new Date());
}

/**
 * 检查日期是否在未来
 * @param {Date} date 日期对象
 * @returns {boolean} 是否在未来
 */
function isFuture(date) {
  return date > new Date();
}

/**
 * 计算两个日期之间的天数差
 * @param {Date} date1 日期对象1
 * @param {Date} date2 日期对象2
 * @returns {number} 天数差（绝对值）
 */
function daysBetween(date1, date2) {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const diffTime = Math.abs(date2 - date1);
  return Math.floor(diffTime / millisecondsPerDay);
}

// 导出所有函数
window.dateUtils = {
  formatDate,
  formatDateChinese,
  formatMonthYear,
  parseDate,
  getFirstDayOfMonth,
  getLastDayOfMonth,
  getDaysInMonth,
  addDays,
  addMonths,
  subtractMonths,
  isSameDay,
  isToday,
  isFuture,
  daysBetween,
};
