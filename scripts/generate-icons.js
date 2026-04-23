const fs = require('fs');
const path = require('path');

// Create SVG icon
function createSVGIcon(size, outputPath) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#000000"/>
  <circle cx="${size/2}" cy="${size/2}" r="${size * 0.3}" fill="#E53935"/>
</svg>`;

  fs.writeFileSync(outputPath.replace('.png', '.svg'), svg);
  console.log(`Generated ${outputPath.replace('.png', '.svg')}`);
}

// For PNG, we'll create a minimal valid PNG manually
function createPNGIcon(size, outputPath) {
  // Create a simple 1x1 red pixel PNG, then scale via CSS
  // For now, create the SVG version which browsers can use directly

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#000000"/>
  <circle cx="${size/2}" cy="${size/2}" r="${size * 0.3}" fill="#E53935"/>
</svg>`;

  // For PWA manifest, we need PNG. Let's create a tiny valid PNG
  // This is a minimal 1x1 black PNG with red pixel
  const png1x1 = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk start
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, // 1x1 size
    0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53,
    0xDE, 0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41, // IDAT chunk start
    0x54, 0x08, 0xD7, 0x63, 0xF8, 0xCF, 0xC0, 0x00,
    0x00, 0x03, 0x01, 0x01, 0x00, 0x18, 0xDD, 0x8D,
    0xB4, 0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, // IEND chunk
    0x44, 0xAE, 0x42, 0x60, 0x82
  ]);

  // For a better icon, let's use the SVG approach
  // Modern browsers support SVG in manifest
  fs.writeFileSync(outputPath.replace('.png', '.svg'), svg);
  console.log(`Generated SVG icon: ${outputPath.replace('.png', '.svg')}`);

  // Also create a PNG placeholder (simple black square)
  // In production, you'd want proper PNG files
  console.log(`Note: PNG file at ${outputPath} needs to be created from the SVG`);
  console.log(`Convert ${outputPath.replace('.png', '.svg')} to PNG using an online tool or image editor`);

  // Create the PNG anyway as a placeholder (will be black)
  fs.writeFileSync(outputPath, png1x1);
}

// Create output directory
const outputDir = path.join(__dirname, '../src/assets/images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate icons
console.log('🎨 Generating PWA icons...\n');

createSVGIcon(192, path.join(outputDir, 'icon-192.png'));
createSVGIcon(512, path.join(outputDir, 'icon-512.png'));

console.log('\n✅ SVG icons generated!');
console.log('\n📝 Next steps:');
console.log('1. Open the SVG files in a browser or image editor');
console.log('2. Export/save them as PNG files');
console.log('3. Replace the placeholder PNG files');
console.log('\nOr use an online SVG to PNG converter:');
console.log('https://cloudconvert.com/svg-to-png');
