import sharp from 'sharp';
import fs from 'fs';

// 1200×630 social card, composed from the hero photograph and typography.
const W = 1200;
const H = 630;

const overlay = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#071a2b" stop-opacity="0.62"/>
      <stop offset="42%" stop-color="#071a2b" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#071a2b" stop-opacity="0.93"/>
    </linearGradient>
    <linearGradient id="side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#071a2b" stop-opacity="0.82"/>
      <stop offset="62%" stop-color="#071a2b" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>
  <rect width="${W}" height="${H}" fill="url(#side)"/>

  <!-- hairline rules -->
  <rect x="72" y="96" width="40" height="2" fill="#c68b4b"/>
  <text x="124" y="103" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="4" fill="#e8c69b">ANAHEIM · CALIFORNIA</text>

  <text x="72" y="252" font-family="Georgia, 'Times New Roman', serif" font-size="98" fill="#fbf8f3">Disneyland Hotel</text>
  <text x="72" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="52" font-style="italic" fill="#d9a870">an independent guest guide</text>

  <text x="72" y="424" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#cfdfe6">Three themed towers · two Monorail waterslides</text>
  <text x="72" y="460" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#cfdfe6">a fifteen-minute walk to the castle</text>

  <rect x="72" y="510" width="1" height="0" fill="none"/>
  <text x="72" y="556" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="1.2" fill="#a3c2d1">1150 Magic Way · (714) 778-6600 · 4.6 ★</text>

  <rect x="72" y="576" width="${W - 144}" height="1" fill="#fbf8f3" opacity="0.18"/>
  <text x="72" y="606" font-family="Helvetica, Arial, sans-serif" font-size="14" letter-spacing="2.4" fill="#6b98b1">A KERIFEM DIGITAL VENTURES PROPOSAL</text>
</svg>`;

await sharp('src/assets/media/resort-evening.webp')
  .resize(W, H, { fit: 'cover', position: 'centre' })
  .composite([{ input: Buffer.from(overlay), top: 0, left: 0 }])
  .png({ quality: 88, compressionLevel: 9 })
  .toFile('public/og-image.png');

fs.copyFileSync('public/og-image.png', 'public/twitter-image.png');
console.log('social card built', fs.statSync('public/og-image.png').size, 'bytes');
