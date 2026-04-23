/**
 * Canvas Utility
 * Canvas 绘图工具（分享卡片生成）
 */

/**
 * 生成分享卡片
 * @param {Object} quote 语录对象
 * @param {Date} date 日期对象
 * @returns {Promise<string>} 图片 Data URL
 */
async function generateShareCard(quote, date) {
  return new Promise((resolve, reject) => {
    try {
      // 创建画布
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // 设置画布尺寸（1080×1920，适合分享）
      canvas.width = 1080;
      canvas.height = 1920;

      // 绘制背景（黑色渐变）
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(1, '#0A0A0A');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 绘制警句文字
      ctx.fillStyle = '#E53935';
      ctx.font = '600 48px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // 自动换行
      const maxWidth = 900;
      const lineHeight = 86;
      const lines = wrapText(ctx, quote.text, maxWidth);

      // 计算垂直位置（居中）
      let y = (canvas.height - lines.length * lineHeight) / 2;
      lines.forEach(line => {
        ctx.fillText(line, canvas.width / 2, y);
        y += lineHeight;
      });

      // 绘制作者
      y += 80;
      ctx.fillStyle = '#B0B0B0';
      ctx.font = '500 32px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif';
      ctx.fillText(`—— ${quote.author}`, canvas.width / 2, y);

      // 绘制来源
      y += 60;
      ctx.fillStyle = '#666666';
      ctx.font = '400 28px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif';
      ctx.fillText(`《${quote.source}》`, canvas.width / 2, y);

      // 绘制日期
      ctx.fillStyle = '#666666';
      ctx.font = '400 24px monospace';
      const dateStr = window.dateUtils.formatDate(date);
      ctx.fillText(dateStr, canvas.width / 2, canvas.height - 120);

      // 绘制品牌
      ctx.fillStyle = '#E53935';
      ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif';
      ctx.fillText('每日黑暗语录', canvas.width / 2, canvas.height - 80);

      // 转换为图片
      const dataUrl = canvas.toDataURL('image/png');
      resolve(dataUrl);
    } catch (error) {
      console.error('Error generating share card:', error);
      reject(error);
    }
  });
}

/**
 * 文字自动换行
 * @param {CanvasRenderingContext2D} ctx Canvas 上下文
 * @param {string} text 文本内容
 * @param {number} maxWidth 最大宽度
 * @returns {Array<string>} 文本行数组
 */
function wrapText(ctx, text, maxWidth) {
  const characters = text.split('');
  const lines = [];
  let currentLine = characters[0];

  for (let i = 1; i < characters.length; i++) {
    const char = characters[i];
    const width = ctx.measureText(currentLine + char).width;

    if (width < maxWidth) {
      currentLine += char;
    } else {
      lines.push(currentLine);
      currentLine = char;
    }
  }

  lines.push(currentLine);
  return lines;
}

/**
 * 下载图片
 * @param {string} dataUrl 图片 Data URL
 * @param {string} filename 文件名
 */
function downloadImage(dataUrl, filename) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  link.click();
}

/**
 * 将 Data URL 转换为 Blob
 * @param {string} dataUrl Data URL
 * @returns {Promise<Blob>} Blob 对象
 */
async function dataUrlToBlob(dataUrl) {
  const response = await fetch(dataUrl);
  return response.blob();
}

// 导出所有函数
window.canvasUtils = {
  generateShareCard,
  wrapText,
  downloadImage,
  dataUrlToBlob,
};
