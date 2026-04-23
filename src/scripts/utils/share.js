/**
 * Share Utility
 * 分享功能工具
 */

/**
 * 分享语录
 * @param {Object} quote 语录对象
 * @param {Date} date 日期对象
 */
async function shareQuote(quote, date) {
  try {
    // 生成分享卡片
    const imageData = await window.canvasUtils.generateShareCard(quote, date);

    // 转换为 Blob
    const blob = await window.canvasUtils.dataUrlToBlob(imageData);
    const file = new File([blob], 'dark-quote.png', { type: 'image/png' });

    // 检查是否支持原生分享
    if (navigator.share && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          title: '每日黑暗语录',
          text: quote.text,
          files: [file],
        });
        window.toast.success('分享成功');
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
          window.toast.error('分享失败');
        }
      }
    } else {
      // 降级：下载图片
      fallbackDownload(imageData);
    }
  } catch (error) {
    console.error('Error sharing quote:', error);
    window.toast.error('分享失败');
  }
}

/**
 * 降级方案：下载图片
 * @param {string} imageData 图片 Data URL
 */
function fallbackDownload(imageData) {
  try {
    const filename = `dark-quote-${Date.now()}.png`;
    window.canvasUtils.downloadImage(imageData, filename);
    window.toast.show('图片已保存');
  } catch (error) {
    console.error('Error downloading image:', error);
    window.toast.error('保存失败');
  }
}

/**
 * 复制文本到剪贴板
 * @param {string} text 要复制的文本
 */
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      window.toast.success('已复制到剪贴板');
    } else {
      // 降级方案
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      window.toast.success('已复制到剪贴板');
    }
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    window.toast.error('复制失败');
  }
}

/**
 * 分享文本（语录内容）
 * @param {Object} quote 语录对象
 */
async function shareText(quote) {
  const text = `${quote.text}\n—— ${quote.author}《${quote.source}》`;

  // 检查是否支持原生分享
  if (navigator.share) {
    try {
      await navigator.share({
        title: '每日黑暗语录',
        text: text,
      });
      window.toast.success('分享成功');
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
        // 降级到复制文本
        await copyToClipboard(text);
      }
    }
  } else {
    // 降级到复制文本
    await copyToClipboard(text);
  }
}

/**
 * 检查是否支持原生分享
 * @returns {boolean} 是否支持
 */
function canShare() {
  return navigator.share !== undefined;
}

/**
 * 检查是否支持文件分享
 * @param {File} file 文件对象
 * @returns {boolean} 是否支持
 */
function canShareFile(file) {
  return navigator.canShare && navigator.canShare({ files: [file] });
}

// 导出所有函数
window.shareUtils = {
  shareQuote,
  shareText,
  copyToClipboard,
  canShare,
  canShareFile,
};
