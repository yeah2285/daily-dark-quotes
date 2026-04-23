/**
 * Toast Component
 * 提示消息组件
 */

class Toast {
  constructor() {
    this.element = null;
    this.currentTimeout = null;
    this.queue = [];
    this.isShowing = false;
    this.init();
  }

  /**
   * 初始化组件
   */
  init() {
    // 获取或创建 Toast 元素
    this.element = document.getElementById('toast');

    if (!this.element) {
      this.element = document.createElement('div');
      this.element.id = 'toast';
      this.element.className = 'toast';
      this.element.setAttribute('role', 'status');
      this.element.setAttribute('aria-live', 'polite');
      document.body.appendChild(this.element);
    }
  }

  /**
   * 显示提示消息
   * @param {string} message 消息内容
   * @param {number} duration 显示时长（毫秒）
   */
  show(message, duration = 2000) {
    // 添加到队列
    this.queue.push({ message, duration });

    // 如果当前没有显示，立即显示
    if (!this.isShowing) {
      this.showNext();
    }
  }

  /**
   * 显示下一条消息
   */
  showNext() {
    if (this.queue.length === 0) {
      this.isShowing = false;
      return;
    }

    this.isShowing = true;
    const { message, duration } = this.queue.shift();

    // 设置消息内容
    this.element.textContent = message;

    // 强制重排以触发动画
    requestAnimationFrame(() => {
      this.element.classList.add('show');
    });

    // 清除之前的定时器
    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
    }

    // 设置自动消失
    this.currentTimeout = setTimeout(() => {
      this.hide();
    }, duration);
  }

  /**
   * 隐藏提示
   */
  hide() {
    this.element.classList.remove('show');

    // 等待动画结束后显示下一条
    setTimeout(() => {
      this.element.textContent = '';
      this.showNext();
    }, 200);
  }

  /**
   * 显示成功消息
   * @param {string} message 消息内容
   */
  success(message) {
    this.show(`✓ ${message}`);
  }

  /**
   * 显示错误消息
   * @param {string} message 消息内容
   */
  error(message) {
    this.show(`✗ ${message}`);
  }

  /**
   * 显示信息消息
   * @param {string} message 消息内容
   */
  info(message) {
    this.show(`ℹ ${message}`);
  }

  /**
   * 清空队列
   */
  clearQueue() {
    this.queue = [];
    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
    }
  }
}

// 创建全局实例
const toast = new Toast();

// 导出
window.toast = toast;
