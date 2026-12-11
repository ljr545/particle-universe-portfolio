import type { ModuleId } from './portfolio';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates a self-contained, crisp SVG data URI cover so placeholder works
 * render richly offline with zero external dependencies or broken images.
 */
export function createPlaceholderCover(opts: {
  seed: string;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  secondaryColor: string;
  theme: ModuleId;
}): string {
  const h = hashSeed(opts.seed);
  const cx = 240 + (h % 360);
  const cy = 140 + ((h >> 4) % 200);
  const rot = (h % 40) - 20;
  const safeTitle = escapeXml(opts.title);
  const safeSub = escapeXml(opts.subtitle);
  const safeBadge = escapeXml(opts.badge);

  const isLight = opts.theme === 'visual' || opts.theme === 'strategy';
  const bgStart =
    opts.theme === 'visual'
      ? '#eef2fc'
      : opts.theme === 'strategy'
        ? '#f2f6ee'
        : opts.theme === 'motion'
          ? '#0b0e17'
          : '#08111f';
  const bgEnd =
    opts.theme === 'visual'
      ? '#dbe4f8'
      : opts.theme === 'strategy'
        ? '#e1ecd8'
        : opts.theme === 'motion'
          ? '#171c2b'
          : '#0f1f36';
  const inkMain = isLight ? '#141a29' : '#f4f7ff';
  const inkMuted = isLight ? 'rgba(20, 26, 41, 0.62)' : 'rgba(226, 236, 255, 0.68)';
  const gridStroke = isLight ? 'rgba(20, 26, 41, 0.07)' : 'rgba(226, 236, 255, 0.08)';

  let motif = '';
  if (opts.theme === 'visual') {
    motif = `
      <circle cx="${cx}" cy="${cy}" r="148" fill="${opts.accentColor}" opacity="0.22" />
      <circle cx="${cx + 95}" cy="${cy + 58}" r="102" fill="${opts.secondaryColor}" opacity="0.28" />
      <rect x="440" y="96" width="230" height="310" rx="18" fill="none" stroke="${opts.accentColor}" stroke-width="2" transform="rotate(${rot} 555 251)" opacity="0.6" />
      <line x1="88" y1="360" x2="712" y2="360" stroke="${inkMain}" stroke-opacity="0.16" />
    `;
  } else if (opts.theme === 'motion') {
    motif = `
      <ellipse cx="${cx}" cy="${cy}" rx="230" ry="118" fill="${opts.accentColor}" opacity="0.22" />
      <rect x="74" y="68" width="652" height="364" rx="12" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
      <circle cx="400" cy="240" r="54" fill="rgba(255,255,255,0.1)" stroke="${opts.accentColor}" stroke-width="2" />
      <polygon points="388,218 426,240 388,262" fill="${opts.accentColor}" />
      <line x1="112" y1="398" x2="688" y2="398" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-linecap="round" />
      <line x1="112" y1="398" x2="360" y2="398" stroke="${opts.accentColor}" stroke-width="3" stroke-linecap="round" />
    `;
  } else if (opts.theme === 'code') {
    motif = `
      <circle cx="${cx}" cy="${cy}" r="165" fill="${opts.accentColor}" opacity="0.16" />
      <circle cx="${cx - 90}" cy="${cy + 70}" r="115" fill="${opts.secondaryColor}" opacity="0.16" />
      <g stroke="${opts.accentColor}" stroke-opacity="0.4" fill="none" stroke-width="1.5">
        <ellipse cx="480" cy="230" rx="190" ry="64" transform="rotate(-18 480 230)" />
        <ellipse cx="480" cy="230" rx="140" ry="48" transform="rotate(24 480 230)" stroke="${opts.secondaryColor}" />
        <circle cx="480" cy="230" r="14" fill="${opts.accentColor}" />
      </g>
    `;
  } else {
    motif = `
      <rect x="460" y="72" width="260" height="356" rx="22" fill="${opts.accentColor}" opacity="0.12" />
      <circle cx="590" cy="192" r="78" fill="${opts.secondaryColor}" opacity="0.22" />
      <rect x="498" y="302" width="184" height="16" rx="8" fill="${opts.accentColor}" opacity="0.34" />
      <rect x="498" y="334" width="132" height="12" rx="6" fill="${opts.accentColor}" opacity="0.22" />
      <rect x="498" y="362" width="156" height="12" rx="6" fill="${opts.accentColor}" opacity="0.18" />
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bgStart}" />
      <stop offset="100%" stop-color="${bgEnd}" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${gridStroke}" stroke-width="1" />
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#bg)" />
  <rect width="800" height="500" fill="url(#grid)" />
  ${motif}
  <g font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif">
    <rect x="60" y="54" width="164" height="34" rx="17" fill="${opts.accentColor}" fill-opacity="0.16" stroke="${opts.accentColor}" stroke-opacity="0.45" />
    <text x="142" y="76" text-anchor="middle" font-size="14" font-weight="600" fill="${opts.accentColor}" letter-spacing="1.5">${safeBadge}</text>
    <text x="60" y="396" font-size="34" font-weight="700" fill="${inkMain}">${safeTitle}</text>
    <text x="60" y="434" font-size="18" fill="${inkMuted}">${safeSub}</text>
  </g>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export interface PolaroidCanvasOptions {
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  image: HTMLImageElement | null;
}

/**
 * Draws a crisp 512x620 framed Polaroid texture on an offscreen canvas
 * for 3D floating cards inside the particle starfield.
 */
export function createPolaroidCanvas(opts: PolaroidCanvasOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 620;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Soft matte off-white frame so UnrealBloomPass makes the gold bezel shimmer without blooming text
  ctx.fillStyle = '#dfe5f0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle frame border
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  // Artwork viewport
  const padX = 28;
  const padTop = 28;
  const imgW = canvas.width - padX * 2;
  const imgH = 446;

  ctx.save();
  ctx.beginPath();
  ctx.rect(padX, padTop, imgW, imgH);
  ctx.clip();

  if (opts.image && opts.image.naturalWidth > 0 && opts.image.naturalHeight > 0) {
    const scale = Math.max(imgW / opts.image.naturalWidth, imgH / opts.image.naturalHeight);
    const drawW = opts.image.naturalWidth * scale;
    const drawH = opts.image.naturalHeight * scale;
    const drawX = padX + (imgW - drawW) * 0.5;
    const drawY = padTop + (imgH - drawH) * 0.5;
    ctx.drawImage(opts.image, drawX, drawY, drawW, drawH);
  } else {
    const grad = ctx.createLinearGradient(padX, padTop, padX + imgW, padTop + imgH);
    grad.addColorStop(0, '#0f172a');
    grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad;
    ctx.fillRect(padX, padTop, imgW, imgH);
  }
  ctx.restore();

  // Bottom Polaroid caption strip
  ctx.fillStyle = opts.accentColor;
  ctx.beginPath();
  ctx.arc(padX + 10, 518, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "600 18px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = '#475569';
  ctx.fillText(opts.badge, padX + 26, 524);

  ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = '#0f172a';
  const clippedTitle = opts.title.length > 16 ? `${opts.title.slice(0, 15)}…` : opts.title;
  ctx.fillText(clippedTitle, padX, 566);

  ctx.font = "400 17px -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = '#64748b';
  const clippedSub = opts.subtitle.length > 26 ? `${opts.subtitle.slice(0, 25)}…` : opts.subtitle;
  ctx.fillText(clippedSub, padX, 595);

  return canvas;
}
