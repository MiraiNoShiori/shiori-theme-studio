import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';

interface WallpaperSlot {
  src: string;
  rendering: 'auto' | 'pixelated';
  opacity: number;
}

interface ThemeRecord {
  file?: string;
  id: string;
  label: string;
  mode: 'dark' | 'light';
  seeds: Record<string, string>;
  syntax: Record<string, string>;
  wallpapers: {
    home?: WallpaperSlot;
    chat?: WallpaperSlot;
  };
}

interface AssetItem {
  name: string;
  relPath: string;
  ext: string;
  mime: string;
  size: number;
}

interface Snapshot {
  plugin: { name: string; displayName: string; version: string };
  limits: { maxThemes: number; maxRasterBytes: number; maxSvgBytes: number };
  reservedLabels: string[];
  activeThemeId: string;
  themes: ThemeRecord[];
  assets: AssetItem[];
  notice?: string;
  uploadedAsset?: { name: string; relPath: string; size: number };
}

interface PalettePreset {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  swatches: [string, string, string];
  seeds: Record<string, string>;
  syntax: Record<string, string>;
}

const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'strawberry-milk',
    name: '草莓樱花',
    mode: 'light',
    swatches: ['#fce0ea', '#f7cde0', '#cf3b75'],
    seeds: {
      background: '#fce0ea',
      foreground: '#4a1f32',
      primary: '#cf3b75',
      primaryForeground: '#ffffff',
      codeForeground: '#ad2b61',
      sidebar: '#f7cde0',
      card: '#ffeef4',
      homeGlow: '#ff80b059',
      border: '#d94f8630',
      cardBorder: '#de548c45',
      link: '#4754b3',
      success: '#247356',
      warning: '#9e5312',
      error: '#c42b52',
      sidebarStrong: '#f2bdd5',
      cardStrong: '#fff5f8',
      borderStrong: '#cf3b754d',
      cardBorderStrong: '#cf3b7566',
    },
    syntax: {
      comment: '#874a66',
      punctuation: '#7d4560',
      property: '#4754b3',
      deleted: '#c42b52',
      inserted: '#247356',
      tag: '#cf3b75',
      constant: '#9e5312',
      number: '#ad4824',
      string: '#247356',
      attrName: '#9e5312',
      builtin: '#7e44a8',
      operator: '#ad2b61',
      variable: '#4a1f32',
      attrValue: '#247356',
      keyword: '#cf3b75',
      function: '#4754b3',
      className: '#9e5312',
      regex: '#1f6c75',
    },
  },
  {
    id: 'peach-candy',
    name: '甜桃奶霜',
    mode: 'light',
    swatches: ['#ffe5df', '#ffd2c8', '#d44860'],
    seeds: {
      background: '#ffe5df',
      foreground: '#472226',
      primary: '#c93f59',
      primaryForeground: '#ffffff',
      codeForeground: '#a8334e',
      sidebar: '#fcd3cb',
      card: '#fff3f0',
      homeGlow: '#ff968559',
      border: '#d65c5c2e',
      cardBorder: '#db636342',
      link: '#395ea3',
      success: '#267355',
      warning: '#995312',
      error: '#bf2e47',
      sidebarStrong: '#f7c3b8',
      cardStrong: '#fff8f6',
      borderStrong: '#c93f594a',
      cardBorderStrong: '#c93f5966',
    },
    syntax: {
      comment: '#875056',
      punctuation: '#7d4a50',
      property: '#395ea3',
      deleted: '#bf2e47',
      inserted: '#267355',
      tag: '#c93f59',
      constant: '#995312',
      number: '#ad4b1f',
      string: '#267355',
      attrName: '#995312',
      builtin: '#7c45a3',
      operator: '#a8334e',
      variable: '#472226',
      attrValue: '#267355',
      keyword: '#c93f59',
      function: '#395ea3',
      className: '#995312',
      regex: '#1f6c73',
    },
  },
  {
    id: 'porcelain-sakura',
    name: '淡樱瓷白',
    mode: 'light',
    swatches: ['#fdf1f5', '#fae6ed', '#be4670'],
    seeds: {
      background: '#fdf1f5',
      foreground: '#3a212b',
      primary: '#be4670',
      primaryForeground: '#ffffff',
      codeForeground: '#993459',
      sidebar: '#fae6ed',
      card: '#fff8fa',
      homeGlow: '#f59ebc45',
      border: '#8f456222',
      cardBorder: '#c95b8433',
      link: '#355e9c',
      success: '#287254',
      warning: '#945812',
      error: '#ba324b',
      sidebarStrong: '#f5dce5',
      cardStrong: '#ffffff',
      borderStrong: '#8f45623d',
      cardBorderStrong: '#be467054',
    },
    syntax: {
      comment: '#7d5968',
      punctuation: '#6e4e5c',
      property: '#355e9c',
      deleted: '#ba324b',
      inserted: '#287254',
      tag: '#be4670',
      constant: '#945812',
      number: '#a14e22',
      string: '#287254',
      attrName: '#945812',
      builtin: '#72499e',
      operator: '#993459',
      variable: '#3a212b',
      attrValue: '#287254',
      keyword: '#be4670',
      function: '#355e9c',
      className: '#945812',
      regex: '#216d73',
    },
  },
  {
    id: 'lavender-dream',
    name: '薰衣草紫',
    mode: 'light',
    swatches: ['#f1e7fc', '#e5d4f7', '#7b48bf'],
    seeds: {
      background: '#f1e7fc',
      foreground: '#2c1e42',
      primary: '#7743bd',
      primaryForeground: '#ffffff',
      codeForeground: '#993875',
      sidebar: '#e5d5f7',
      card: '#f9f4ff',
      homeGlow: '#b88cff52',
      border: '#7b48bf29',
      cardBorder: '#7b48bf3d',
      link: '#355da6',
      success: '#247358',
      warning: '#965612',
      error: '#bd3152',
      sidebarStrong: '#dac4f2',
      cardStrong: '#fcf9ff',
      borderStrong: '#7743bd47',
      cardBorderStrong: '#7743bd63',
    },
    syntax: {
      comment: '#6a5387',
      punctuation: '#614d7a',
      property: '#355da6',
      deleted: '#bd3152',
      inserted: '#247358',
      tag: '#7743bd',
      constant: '#965612',
      number: '#a34c24',
      string: '#247358',
      attrName: '#965612',
      builtin: '#993875',
      operator: '#7743bd',
      variable: '#2c1e42',
      attrValue: '#247358',
      keyword: '#7743bd',
      function: '#355da6',
      className: '#965612',
      regex: '#1f6c75',
    },
  },
  {
    id: 'mint-sky',
    name: '晴空薄荷',
    mode: 'light',
    swatches: ['#e4f5f7', '#d2ecf0', '#1d6f8a'],
    seeds: {
      background: '#e4f5f7',
      foreground: '#1a2f38',
      primary: '#1b6c87',
      primaryForeground: '#ffffff',
      codeForeground: '#216e54',
      sidebar: '#d2ecf0',
      card: '#f3fbfc',
      homeGlow: '#6cd0e04d',
      border: '#1d6f8a26',
      cardBorder: '#1d6f8a3b',
      link: '#2a5ca8',
      success: '#1f7354',
      warning: '#945812',
      error: '#ba344e',
      sidebarStrong: '#c2e3e8',
      cardStrong: '#f8fdfe',
      borderStrong: '#1b6c8745',
      cardBorderStrong: '#1b6c8761',
    },
    syntax: {
      comment: '#4c6d78',
      punctuation: '#47636e',
      property: '#2a5ca8',
      deleted: '#ba344e',
      inserted: '#1f7354',
      tag: '#1b6c87',
      constant: '#945812',
      number: '#a14e22',
      string: '#1f7354',
      attrName: '#945812',
      builtin: '#6b4ba3',
      operator: '#1b6c87',
      variable: '#1a2f38',
      attrValue: '#1f7354',
      keyword: '#1b6c87',
      function: '#2a5ca8',
      className: '#945812',
      regex: '#1b6c87',
    },
  },
  {
    id: 'sakura-night',
    name: '雪夜樱靛',
    mode: 'dark',
    swatches: ['#111520', '#181d2b', '#f0a3b8'],
    seeds: {
      background: '#111520',
      foreground: '#ece7eb',
      primary: '#f0a3b8',
      primaryForeground: '#19121a',
      codeForeground: '#f5c98a',
      sidebar: '#0d1019',
      card: '#181d2b',
      homeGlow: '#f0a3b82b',
      border: '#d9c5d21f',
      cardBorder: '#f0a3b830',
      link: '#9ecbff',
      success: '#8fd4b2',
      warning: '#f4c47a',
      error: '#f28b96',
      sidebarStrong: '#0a0d14',
      cardStrong: '#1c2233',
      borderStrong: '#e4d1dd38',
      cardBorderStrong: '#f0a3b84d',
    },
    syntax: {
      comment: '#8c96b0',
      punctuation: '#b8b4c4',
      property: '#9ecbff',
      deleted: '#f28b96',
      inserted: '#8fd4b2',
      tag: '#f0a3b8',
      constant: '#f5c98a',
      number: '#f4b982',
      string: '#9fd8b8',
      attrName: '#f5c98a',
      builtin: '#cbb2f7',
      operator: '#d9a9b8',
      variable: '#ece7eb',
      attrValue: '#9fd8b8',
      keyword: '#f0a3b8',
      function: '#9ecbff',
      className: '#f5c98a',
      regex: '#8ad4d4',
    },
  },
  {
    id: 'blue-hour',
    name: '蓝调星夜',
    mode: 'dark',
    swatches: ['#101424', '#171d31', '#d99ce8'],
    seeds: {
      background: '#101424',
      foreground: '#eae9f2',
      primary: '#d99ce8',
      primaryForeground: '#181224',
      codeForeground: '#f5c78e',
      sidebar: '#0c0f1c',
      card: '#171d31',
      homeGlow: '#c490e42b',
      border: '#c8c4e61f',
      cardBorder: '#d99ce830',
      link: '#8fc8ff',
      success: '#87d4b8',
      warning: '#f4c37d',
      error: '#f2889b',
      sidebarStrong: '#090b16',
      cardStrong: '#1c233b',
      borderStrong: '#d5d1f038',
      cardBorderStrong: '#d99ce84d',
    },
    syntax: {
      comment: '#8c95b8',
      punctuation: '#b3b6cc',
      property: '#8fc8ff',
      deleted: '#f2889b',
      inserted: '#87d4b8',
      tag: '#f0a3c2',
      constant: '#f5c78e',
      number: '#f2b880',
      string: '#94d9bd',
      attrName: '#f5c78e',
      builtin: '#d99ce8',
      operator: '#c9a8e0',
      variable: '#eae9f2',
      attrValue: '#94d9bd',
      keyword: '#d99ce8',
      function: '#8fc8ff',
      className: '#f5c78e',
      regex: '#82d4dc',
    },
  },
  {
    id: 'midnight-lamp',
    name: '暖灯深夜',
    mode: 'dark',
    swatches: ['#14141b', '#1c1c26', '#f2b279'],
    seeds: {
      background: '#14141b',
      foreground: '#efeae6',
      primary: '#f2b279',
      primaryForeground: '#1c1410',
      codeForeground: '#f0adc0',
      sidebar: '#101016',
      card: '#1c1c26',
      homeGlow: '#f2b2792b',
      border: '#e6d8cc1c',
      cardBorder: '#f2b27930',
      link: '#98c6f8',
      success: '#93d4a8',
      warning: '#f2c272',
      error: '#f08a92',
      sidebarStrong: '#0c0c11',
      cardStrong: '#22222e',
      borderStrong: '#efe2d636',
      cardBorderStrong: '#f2b2794d',
    },
    syntax: {
      comment: '#9492a6',
      punctuation: '#bdb8c4',
      property: '#98c6f8',
      deleted: '#f08a92',
      inserted: '#93d4a8',
      tag: '#f0adc0',
      constant: '#f2b279',
      number: '#f2c272',
      string: '#a4d9b4',
      attrName: '#f2b279',
      builtin: '#cbb4f2',
      operator: '#dfb39d',
      variable: '#efeae6',
      attrValue: '#a4d9b4',
      keyword: '#f0adc0',
      function: '#98c6f8',
      className: '#f2b279',
      regex: '#8ad4cf',
    },
  },
];

// Color math utilities
function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || '#ffffff').replace('#', '').slice(0, 6);
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toH = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toH(r)}${toH(g)}${toH(b)}`;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4; break;
    }
    h *= 60;
  }
  return [h, s * 100, l * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  s = clamp(s, 0, 100) / 100;
  l = clamp(l, 0, 100) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

function relLum(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(h1: string, h2: string): number {
  const l1 = relLum(h1), l2 = relLum(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function stripAlpha(hex: string, fallback = '#ffffff'): string {
  if (!hex || !hex.startsWith('#')) return fallback;
  if (hex.length === 4) {
    return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`.toLowerCase();
  }
  return hex.slice(0, 7).toLowerCase();
}

function deriveHarmoniousPalette(accentHex: string, mode: 'light' | 'dark', richness: number) {
  const [h, s] = rgbToHsl(...hexToRgb(accentHex));
  const sat = clamp(Math.max(s, 35), 35, 92);
  const rFactor = clamp(richness, 0, 100) / 100; // 0 = airy subtle, 1 = rich sweet tint

  if (mode === 'light') {
    const bgL = 97.5 - rFactor * 6.5; // 97.5% -> 91.0%
    const bgS = 25 + rFactor * 62;    // 25% -> 87%
    const background = hslToHex(h, bgS, bgL);
    const sidebar = hslToHex(h, Math.min(bgS + 8, 92), bgL - 4.2);
    const card = hslToHex(h, Math.max(bgS - 6, 18), Math.min(bgL + 3.2, 99));
    const foreground = hslToHex(h, 40, 19);
    let primaryL = 47;
    let primary = hslToHex(h, clamp(sat, 55, 82), primaryL);
    while (contrastRatio('#ffffff', primary) < 4.7 && primaryL > 26) {
      primaryL -= 2;
      primary = hslToHex(h, clamp(sat, 55, 82), primaryL);
    }
    const codeForeground = hslToHex((h + 350) % 360, clamp(sat, 50, 78), Math.min(primaryL - 4, 42));
    const link = hslToHex((h + 215) % 360, 52, 44);
    const comment = hslToHex(h, 28, 41);
    const glowBase = hslToHex(h, Math.min(sat + 12, 95), 74);

    return {
      seeds: {
        background,
        foreground,
        primary,
        primaryForeground: '#ffffff',
        codeForeground,
        sidebar,
        card,
        homeGlow: `${glowBase}55`,
        border: `${primary}2b`,
        cardBorder: `${primary}40`,
        link,
        success: '#247356',
        warning: '#9a5412',
        error: '#c22d4f',
        sidebarStrong: hslToHex(h, Math.min(bgS + 10, 94), bgL - 7.0),
        cardStrong: hslToHex(h, Math.max(bgS - 12, 12), Math.min(bgL + 4.5, 99.5)),
        borderStrong: `${primary}4a`,
        cardBorderStrong: `${primary}66`,
      },
      syntax: {
        comment,
        punctuation: hslToHex(h, 24, 38),
        property: link,
        deleted: '#c22d4f',
        inserted: '#247356',
        tag: primary,
        constant: '#9a5412',
        number: '#a84b20',
        string: '#247356',
        attrName: '#9a5412',
        builtin: hslToHex((h + 270) % 360, 48, 44),
        operator: codeForeground,
        variable: foreground,
        attrValue: '#247356',
        keyword: primary,
        function: link,
        className: '#9a5412',
        regex: '#1f6c75',
      },
    };
  }

  // Dark mode derivation
  const bgL = 8.5 + rFactor * 4.5;
  const bgS = 22 + rFactor * 24;
  const background = hslToHex(h, bgS, bgL);
  const sidebar = hslToHex(h, bgS + 4, Math.max(bgL - 2.4, 5.5));
  const card = hslToHex(h, bgS + 2, bgL + 4.5);
  const foreground = hslToHex(h, 18, 93);
  const primary = hslToHex(h, clamp(sat, 58, 86), 77);
  const primaryForeground = hslToHex(h, 35, 11);
  const codeForeground = hslToHex((h + 45) % 360, 75, 76);
  const link = hslToHex((h + 205) % 360, 82, 78);
  const comment = hslToHex(h, 20, 62);
  return {
    seeds: {
      background,
      foreground,
      primary,
      primaryForeground,
      codeForeground,
      sidebar,
      card,
      homeGlow: `${primary}2b`,
      border: '#e0d6e61f',
      cardBorder: `${primary}30`,
      link,
      success: '#8fd4b2',
      warning: '#f4c47a',
      error: '#f28b96',
      sidebarStrong: hslToHex(h, bgS + 4, Math.max(bgL - 3.6, 4.5)),
      cardStrong: hslToHex(h, bgS + 3, bgL + 7),
      borderStrong: '#e6dce938',
      cardBorderStrong: `${primary}4f`,
    },
    syntax: {
      comment,
      punctuation: '#b8b4c4',
      property: link,
      deleted: '#f28b96',
      inserted: '#8fd4b2',
      tag: primary,
      constant: codeForeground,
      number: '#f4b982',
      string: '#9fd8b8',
      attrName: codeForeground,
      builtin: '#cbb2f7',
      operator: primary,
      variable: foreground,
      attrValue: '#9fd8b8',
      keyword: primary,
      function: link,
      className: '#f4c47a',
      regex: '#8ad4d4',
    },
  };
}

// Client-side Canvas compressor -> crisp <= 2560x1440 WebP (< 3.5 MiB)
async function compressImageForUpload(file: File): Promise<{ filename: string; dataBase64: string; mimeType: string }> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.svg') || file.type === 'image/svg+xml') {
    if (file.size > 512 * 1024) throw new Error('SVG 文件超过 512 KiB 上限');
    const text = await file.text();
    const b64 = btoa(unescape(encodeURIComponent(text)));
    return { filename: file.name, dataBase64: b64, mimeType: 'image/svg+xml' };
  }

  // If already a small WebP/PNG/JPG <= 1.2 MiB, upload directly to preserve animated WebP or exact quality
  if (file.size <= 1.2 * 1024 * 1024 && /\.(webp|png|jpe?g)$/i.test(lower)) {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('读取图片失败'));
      reader.readAsDataURL(file);
    });
    return {
      filename: file.name,
      dataBase64: dataUrl.replace(/^data:[^;]+;base64,/, ''),
      mimeType: file.type || 'image/webp',
    };
  }

  // Resize & encode via Canvas to WebP
  const bitmap = await createImageBitmap(file);
  const maxW = 2560;
  const maxH = 1440;
  let w = bitmap.width;
  let h = bitmap.height;
  const scale = Math.min(1, maxW / w, maxH / h);
  w = Math.max(1, Math.round(w * scale));
  h = Math.max(1, Math.round(h * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('浏览器 Canvas 初始化失败');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();

  let quality = 0.90;
  let dataUrl = canvas.toDataURL('image/webp', quality);
  while (dataUrl.length * 0.75 > 3.5 * 1024 * 1024 && quality > 0.6) {
    quality -= 0.08;
    dataUrl = canvas.toDataURL('image/webp', quality);
  }
  const stem = file.name.replace(/\.[^.]+$/, '');
  return {
    filename: `${stem}.webp`,
    dataBase64: dataUrl.replace(/^data:[^;]+;base64,/, ''),
    mimeType: 'image/webp',
  };
}

// App State
const app = new App({ name: 'Shiori Theme Studio', version: '2.0.0' }, {});
let connected = false;
let snapshot: Snapshot | null = null;
let draft: ThemeRecord | null = null;
let dirty = false;
let previewTab: 'home' | 'chat' = 'home';
let syncWallpapers = true;
let uploadTarget: 'both' | 'home' | 'chat' = 'both';
let galleryQuery = '';
let smartTint = '#cf3b75';
let smartRichness = 72;
let batchScope: 'aurorayouth' | 'light' | 'all' = 'aurorayouth';
let busy = false;
let localImportPath = '';

const BLANK_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3C/svg%3E";

// Thumbnail cache with bounded concurrency (max 4 in flight)
const previewCache = new Map<string, string>();
const previewInFlight = new Set<string>();
const previewQueue: string[] = [];
let activeFetches = 0;

function showToast(msg: string) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  window.clearTimeout((el as any)._tid);
  (el as any)._tid = window.setTimeout(() => el.classList.remove('show'), 2800);
}

function escapeHtml(s: string): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cloneTheme(t: ThemeRecord): ThemeRecord {
  return JSON.parse(JSON.stringify(t));
}

function ensureDraft(preferId?: string) {
  if (!snapshot || snapshot.themes.length === 0) return;
  const pick =
    snapshot.themes.find((t) => t.id === (preferId || draft?.id || snapshot!.activeThemeId)) ||
    snapshot.themes[0];
  draft = cloneTheme(pick);
  dirty = false;
  smartTint = stripAlpha(draft.seeds.primary || '#cf3b75', '#cf3b75');
  const homeSrc = draft.wallpapers.home?.src || '';
  const chatSrc = draft.wallpapers.chat?.src || '';
  syncWallpapers = Boolean(homeSrc && chatSrc && homeSrc === chatSrc);
  if (homeSrc) requestAssetPreview(homeSrc.replace(/^assets\//, ''));
  if (chatSrc) requestAssetPreview(chatSrc.replace(/^assets\//, ''));
}

function requestAssetPreview(filename: string) {
  if (!filename || previewCache.has(filename) || previewInFlight.has(filename)) return;
  if (!connected) return;
  previewInFlight.add(filename);
  previewQueue.push(filename);
  drainPreviewQueue();
}

function drainPreviewQueue() {
  while (activeFetches < 4 && previewQueue.length > 0) {
    const fname = previewQueue.shift()!;
    activeFetches += 1;
    app
      .callServerTool({
        name: 'shiori_theme_studio_action',
        arguments: { action: 'get_asset_preview', filename: fname },
      })
      .then((res) => {
        const sc = (res as any)?.structuredContent;
        if (sc?.dataUrl) {
          previewCache.set(fname, sc.dataUrl);
          updatePreviewImagesOnly(fname, sc.dataUrl);
        }
      })
      .catch(() => {
        // ignore thumbnail error
      })
      .finally(() => {
        activeFetches -= 1;
        previewInFlight.delete(fname);
        drainPreviewQueue();
      });
  }
}

function updatePreviewImagesOnly(fname: string, dataUrl: string) {
  document.querySelectorAll<HTMLImageElement>(`img[data-asset="${CSS.escape(fname)}"]`).forEach((img) => {
    img.src = dataUrl;
  });
}

async function callAction(args: Record<string, unknown>, preferThemeId?: string) {
  if (!connected) {
    showToast('当前为本地离线预览模式');
    return null;
  }
  busy = true;
  render();
  try {
    const res = await app.callServerTool({
      name: 'shiori_theme_studio_action',
      arguments: args,
    });
    if ((res as any)?.isError) {
      const txt = (res as any)?.content?.[0]?.text || '操作失败';
      throw new Error(txt);
    }
    const sc = (res as any)?.structuredContent as Snapshot | undefined;
    if (sc && Array.isArray(sc.themes)) {
      snapshot = sc;
      if (preferThemeId !== undefined) {
        ensureDraft(preferThemeId || sc.activeThemeId);
      } else if (args.action === 'save_theme' || args.action === 'duplicate_theme' || args.action === 'delete_theme' || args.action === 'batch_apply_palette') {
        ensureDraft(sc.activeThemeId);
      }
      if (sc.notice) showToast(sc.notice);
    }
    return sc || null;
  } catch (err: any) {
    showToast(err?.message ? `失败：${err.message}` : '操作失败');
    return null;
  } finally {
    busy = false;
    render();
  }
}

function renderMiniPreview(d: ThemeRecord): string {
  const s = d.seeds;
  const bg = stripAlpha(s.background || '#fce0ea');
  const sb = stripAlpha(s.sidebar || bg);
  const card = stripAlpha(s.card || '#ffffff');
  const fg = stripAlpha(s.foreground || '#3a212b');
  const primary = stripAlpha(s.primary || '#cf3b75');
  const primaryFg = stripAlpha(s.primaryForeground || '#ffffff');
  const codeFg = stripAlpha(s.codeForeground || primary);
  const border = s.border || 'rgba(128,128,128,0.22)';
  const cardBorder = s.cardBorder || border;
  const glow = s.homeGlow || `${primary}35`;
  const syn = d.syntax || {};

  const homeSrc = d.wallpapers.home?.src?.replace(/^assets\//, '') || '';
  const chatSrc = d.wallpapers.chat?.src?.replace(/^assets\//, '') || '';
  const homeUrl = homeSrc ? previewCache.get(homeSrc) || BLANK_IMG : BLANK_IMG;
  const chatUrl = chatSrc ? previewCache.get(chatSrc) || BLANK_IMG : BLANK_IMG;
  const homeOp = d.wallpapers.home?.opacity ?? 0.92;
  const chatOp = d.wallpapers.chat?.opacity ?? 0.18;

  if (homeSrc) requestAssetPreview(homeSrc);
  if (chatSrc) requestAssetPreview(chatSrc);

  const mainContent =
    previewTab === 'home'
      ? `
        ${homeSrc ? `<img class="pv-wp home-mask" data-asset="${escapeHtml(homeSrc)}" src="${homeUrl}" style="opacity:${homeOp}" alt="" />` : ''}
        <div class="pv-glow" style="background:radial-gradient(80% 90% at 50% 0%, ${glow}, transparent 75%)"></div>
        <div class="pv-home-center">
          <div class="pv-greeting" style="background:${card}cc;color:${fg};border:1px solid ${cardBorder}">
            晚上好，欢迎回到 Antigravity
          </div>
          <div class="pv-composer" style="background:${card};color:${fg};border-color:${cardBorder}">
            <span style="opacity:0.65">给 Shiori 发一条消息...</span>
            <span class="pv-send" style="background:${primary};color:${primaryFg}">发送</span>
          </div>
        </div>
      `
      : `
        ${chatSrc ? `<img class="pv-wp" data-asset="${escapeHtml(chatSrc)}" src="${chatUrl}" style="opacity:${chatOp}" alt="" />` : ''}
        <div class="pv-chat-body">
          <div class="pv-user-msg" style="background:${card};color:${fg};border-color:${cardBorder}">
            帮我把壁纸调粉嫩一点 ✨
          </div>
          <div class="pv-assistant-msg" style="color:${fg}">
            <div>
              已更新 <span class="pv-inline-code" style="color:${codeFg}">shiori-theme</span> 的配色与壁纸透明度：
            </div>
            <div class="pv-code-block" style="border-color:${border}">
              <span style="color:${syn.comment || fg}">// WCAG AA verified palette</span><br/>
              <span style="color:${syn.keyword || primary}">const</span> <span style="color:${syn.variable || fg}">theme</span> = <span style="color:${syn.string || codeFg}">"${escapeHtml(d.label)}"</span>;
            </div>
          </div>
        </div>
        <div class="pv-composer" style="background:${card};color:${fg};border-color:${cardBorder};position:relative;z-index:2;max-width:100%">
          <span style="opacity:0.6">输入下一条指令...</span>
          <span class="pv-send" style="background:${primary};color:${primaryFg}">发送</span>
        </div>
      `;

  return `
    <div class="preview-frame" style="background:${bg};color:${fg}">
      <div class="pv-sidebar" style="background:${sb};border-right-color:${border}">
        <div class="pv-dots">
          <span style="background:#ff5f57"></span>
          <span style="background:#febc2e"></span>
          <span style="background:#28c840"></span>
        </div>
        <div class="pv-nav-pill" style="background:${primary};color:${primaryFg};font-weight:650">新对话</div>
        <div class="pv-nav-pill" style="background:${card};color:${fg};opacity:0.88">主题工坊</div>
        <div class="pv-nav-pill" style="color:${fg};opacity:0.65">栞 4K 管线</div>
      </div>
      <div class="pv-main" style="background:${bg}">
        ${mainContent}
      </div>
    </div>
  `;
}

function renderWcagStrip(d: ThemeRecord): string {
  const s = d.seeds;
  const bg = stripAlpha(s.background || '#ffffff');
  const sb = stripAlpha(s.sidebar || bg);
  const fg = stripAlpha(s.foreground || '#000000');
  const p = stripAlpha(s.primary || '#cf3b75');
  const pfg = stripAlpha(s.primaryForeground || '#ffffff');
  const code = stripAlpha(s.codeForeground || p);
  const items = [
    { name: '正文/背景', r: contrastRatio(fg, bg), min: 4.5 },
    { name: '正文/侧栏', r: contrastRatio(fg, sb), min: 4.5 },
    { name: '按钮对比', r: contrastRatio(pfg, p), min: 4.5 },
    { name: '代码/背景', r: contrastRatio(code, bg), min: 3.0 },
  ];
  return items
    .map((it) => {
      const ok = it.r >= it.min;
      return `<span class="wcag-pill ${ok ? 'pass' : 'warn'}">${ok ? '✓' : '!'} ${it.name} ${it.r.toFixed(1)}:1</span>`;
    })
    .join('');
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;

  if (!snapshot || !draft) {
    root.innerHTML = `
      <div class="panel" style="text-align:center;padding:36px 16px">
        <div style="font-size:15px;font-weight:700">Shiori Theme Studio</div>
        <div class="panel-hint">正在加载本地主题与壁纸库...</div>
      </div>
    `;
    return;
  }

  const d = draft;
  const homeEnabled = Boolean(d.wallpapers.home?.src);
  const chatEnabled = Boolean(d.wallpapers.chat?.src);
  const homeOp = Math.round((d.wallpapers.home?.opacity ?? 0.92) * 100);
  const chatOp = Math.round((d.wallpapers.chat?.opacity ?? 0.18) * 100);
  const activeHomeFile = d.wallpapers.home?.src?.replace(/^assets\//, '') || '';
  const activeChatFile = d.wallpapers.chat?.src?.replace(/^assets\//, '') || '';

  const filteredAssets = snapshot.assets.filter((a) =>
    !galleryQuery.trim() || a.name.toLowerCase().includes(galleryQuery.trim().toLowerCase())
  );

  // Trigger preview fetches for visible gallery items
  filteredAssets.slice(0, 32).forEach((a) => requestAssetPreview(a.name));

  const colorFields: Array<{ key: string; label: string; isAlpha?: boolean }> = [
    { key: 'background', label: '主背景' },
    { key: 'sidebar', label: '侧边栏' },
    { key: 'card', label: '卡片 / 输入框' },
    { key: 'primary', label: '主按钮 / 强调色' },
    { key: 'foreground', label: '正文文字' },
    { key: 'primaryForeground', label: '按钮文字' },
    { key: 'codeForeground', label: '行内代码色' },
    { key: 'link', label: '链接高亮色' },
  ];

  root.innerHTML = `
    <header class="topbar">
      <div class="brand">
        <div class="brand-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 2.5c2 3 2 5 0 6.5-2-1.5-2-3.5 0-6.5zm0 19c-2-3-2-5 0-6.5 2 1.5 2 3.5 0 6.5zm9.5-9.5c-3 2-5 2-6.5 0 1.5-2 3.5-2 6.5 0zm-19 0c3-2 5-2 6.5 0-1.5 2-3.5 2-6.5 0z"/>
          </svg>
        </div>
        <div>
          <h1 class="brand-title">
            Shiori Theme Studio
            <span class="badge">${snapshot.themes.length}/${snapshot.limits.maxThemes} 套</span>
            <span id="dirtyBadge" class="badge dirty" style="${dirty ? '' : 'display:none'}">未保存</span>
          </h1>
          <p class="brand-sub">自定义 Antigravity 壁纸、透明度与专属调色盘</p>
        </div>
      </div>

      <div class="topbar-controls">
        <select id="themeSelect" class="select theme-select" title="选择要编辑的主题">
          ${snapshot.themes
            .map(
              (t) =>
                `<option value="${escapeHtml(t.id)}" ${t.id === d.id ? 'selected' : ''}>${t.mode === 'light' ? '☀' : '🌙'} ${escapeHtml(t.label)}</option>`
            )
            .join('')}
        </select>
        <button id="btnNew" class="btn" ${busy ? 'disabled' : ''}>+ 新建</button>
        <button id="btnDup" class="btn" ${busy ? 'disabled' : ''}>复制</button>
        <button id="btnDel" class="btn btn-danger" ${busy || snapshot.themes.length <= 1 ? 'disabled' : ''}>删除</button>
        <button id="btnSave" class="btn btn-primary" ${busy ? 'disabled' : ''}>保存主题</button>
      </div>
    </header>

    <main class="workspace-grid">
      <!-- Left column: Live preview + basic metadata + wallpaper controls -->
      <div class="stack sticky-col">
        <section class="panel">
          <div class="panel-head">
            <h2 class="panel-title">实时效果预览</h2>
            <div class="seg">
              <button data-pvtab="home" class="${previewTab === 'home' ? 'active' : ''}">Home 首页</button>
              <button data-pvtab="chat" class="${previewTab === 'chat' ? 'active' : ''}">Chat 对话</button>
            </div>
          </div>
          <div id="livePreviewMount">${renderMiniPreview(d)}</div>
          <div id="wcagMount" class="wcag-strip">${renderWcagStrip(d)}</div>
          <div class="form-row">
            <div class="field">
              <label for="inpLabel">主题名称（预设列表中显示）</label>
              <input id="inpLabel" class="input" value="${escapeHtml(d.label)}" maxlength="60" />
            </div>
            <div class="field">
              <label>明暗模式</label>
              <div class="seg" style="width:100%;display:grid;grid-template-columns:1fr 1fr">
                <button data-mode="light" class="${d.mode === 'light' ? 'active' : ''}">☀ 浅色 Light</button>
                <button data-mode="dark" class="${d.mode === 'dark' ? 'active' : ''}">🌙 深色 Dark</button>
              </div>
            </div>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <h2 class="panel-title">自定义壁纸与透明度</h2>
            <label class="check-line">
              <input id="chkSyncWp" type="checkbox" ${syncWallpapers ? 'checked' : ''} />
              Home 与 Chat 同图
            </label>
          </div>

          <div id="dropzone" class="dropzone">
            <div class="dropzone-title">点击选择或拖入任意本地图片（自动压缩为 2K 高清 WebP）</div>
            <div class="dropzone-sub">支持 PNG / JPG / WebP / SVG，4K/8K 原图会自动压缩至 ≤ 4 MiB 并存入插件素材库</div>
            <input id="fileInput" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden />
          </div>

          <div class="form-row" style="align-items:center">
            <div class="field" style="flex:1">
              <label>上传或点选壁纸库时套用到</label>
              <div class="seg" style="display:grid;grid-template-columns:repeat(3,1fr)">
                <button data-uptarget="both" class="${uploadTarget === 'both' ? 'active' : ''}">Home + Chat</button>
                <button data-uptarget="home" class="${uploadTarget === 'home' ? 'active' : ''}">仅 Home</button>
                <button data-uptarget="chat" class="${uploadTarget === 'chat' ? 'active' : ''}">仅 Chat</button>
              </div>
            </div>
          </div>

          <div class="slider-row">
            <div class="slider-head">
              <label class="check-line">
                <input id="chkHomeWp" type="checkbox" ${homeEnabled ? 'checked' : ''} />
                <strong>Home 首页壁纸</strong>
                <span class="panel-hint">${escapeHtml(activeHomeFile || '未设置')}</span>
              </label>
              <span class="slider-val" id="valHomeOp">${homeOp}%</span>
            </div>
            <input id="rngHomeOp" type="range" min="10" max="100" step="1" value="${homeOp}" ${homeEnabled ? '' : 'disabled'} />
          </div>

          <div class="slider-row">
            <div class="slider-head">
              <label class="check-line">
                <input id="chkChatWp" type="checkbox" ${chatEnabled ? 'checked' : ''} />
                <strong>Chat 对话壁纸</strong>
                <span class="panel-hint">${escapeHtml(activeChatFile || '未设置')}</span>
              </label>
              <span class="slider-val" id="valChatOp">${chatOp}%</span>
            </div>
            <input id="rngChatOp" type="range" min="5" max="60" step="1" value="${chatOp}" ${chatEnabled ? '' : 'disabled'} />
          </div>

          <div style="display:flex;gap:6px;align-items:center">
            <input id="inpLocalPath" class="input" style="flex:1" placeholder="或直接粘贴本地图片路径（≤ 4 MiB），如 E:\\Pictures\\bg.webp" value="${escapeHtml(localImportPath)}" />
            <button id="btnImportPath" class="btn" ${busy ? 'disabled' : ''}>导入路径</button>
          </div>
        </section>
      </div>

      <!-- Right column: Color Studio + Asset Gallery + Batch Sync -->
      <div class="stack">
        <section class="panel">
          <div class="panel-head">
            <h2 class="panel-title">调色盘工作室</h2>
            <span class="panel-hint">点色板一键切换，或自由精调</span>
          </div>

          <div class="preset-grid">
            ${PALETTE_PRESETS.map(
              (p) => `
              <button class="preset-chip" data-preset="${p.id}">
                <span class="preset-swatch">
                  <span style="background:${p.swatches[0]}"></span>
                  <span style="background:${p.swatches[1]}"></span>
                  <span style="background:${p.swatches[2]}"></span>
                </span>
                <span>${p.name}</span>
              </button>
            `
            ).join('')}
          </div>

          <div class="smart-gen">
            <label style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600">
              主氛围色
              <input id="inpSmartTint" class="color-input" type="color" value="${escapeHtml(smartTint)}" />
            </label>
            <label style="flex:1;min-width:120px;display:flex;flex-direction:column;gap:2px;font-size:11px;color:var(--host-fg-2)">
              <span>浓淡 / 粉嫩度：<strong id="valRichness" style="color:var(--accent)">${smartRichness}%</strong></span>
              <input id="rngRichness" type="range" min="0" max="100" step="2" value="${smartRichness}" />
            </label>
            <button id="btnSmartDerive" class="btn btn-primary btn-sm">智能生成整套配色</button>
          </div>

          <div class="color-grid">
            ${colorFields
              .map((cf) => {
                const val = stripAlpha(d.seeds[cf.key] || '#ffffff');
                return `
                  <div class="color-card">
                    <div class="color-meta">
                      <span class="color-name">${cf.label}</span>
                      <span class="color-hex" data-hex-for="${cf.key}">${val}</span>
                    </div>
                    <input class="color-input" type="color" data-seed="${cf.key}" value="${val}" />
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="batch-bar">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span style="font-size:12px;font-weight:600">批量套用当前配色到：</span>
              <select id="selBatchScope" class="select" style="height:28px;font-size:11.5px">
                <option value="aurorayouth" ${batchScope === 'aurorayouth' ? 'selected' : ''}>全部 21 套 AuroraYouth</option>
                <option value="light" ${batchScope === 'light' ? 'selected' : ''}>所有浅色主题</option>
                <option value="all" ${batchScope === 'all' ? 'selected' : ''}>插件内全部 ${snapshot.themes.length} 套</option>
              </select>
            </div>
            <button id="btnBatchApply" class="btn btn-sm" ${busy ? 'disabled' : ''}>一键批量换色</button>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <h2 class="panel-title">插件壁纸库（${snapshot.assets.length} 张）</h2>
            <input id="inpGallerySearch" class="input" style="height:27px;width:150px;font-size:11.5px" placeholder="筛选文件名..." value="${escapeHtml(galleryQuery)}" />
          </div>

          <div class="gallery-grid">
            ${filteredAssets
              .map((a) => {
                const isSel = a.name === activeHomeFile || a.name === activeChatFile;
                const cached = previewCache.get(a.name) || BLANK_IMG;
                const kb = (a.size / 1024).toFixed(0);
                return `
                  <div class="asset-card ${isSel ? 'selected' : ''}" data-pick-asset="${escapeHtml(a.name)}" title="${escapeHtml(a.name)} (${kb} KiB)">
                    <img class="asset-thumb" data-asset="${escapeHtml(a.name)}" src="${cached}" alt="" />
                    <div class="asset-foot">
                      <span class="asset-name">${escapeHtml(a.name.replace(/\.[^.]+$/, ''))}</span>
                      <button class="asset-del" data-del-asset="${escapeHtml(a.name)}" title="删除闲置壁纸">✕</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <div class="tip-banner">
          <strong>如何让修改后的皮肤立即生效：</strong>点击顶部 <strong>保存主题</strong> 后，插件文件会自动热刷新；打开 <strong>Settings → Appearance → Preset</strong> 选择刚保存的主题即可应用（若修改的是正在使用的当前主题，切一下别的预设再切回来就会立即刷新颜色与壁纸）。
        </div>
      </div>
    </main>
  `;

  bindEvents();
}

function syncLivePreview() {
  if (!draft) return;
  const pv = document.getElementById('livePreviewMount');
  if (pv) pv.innerHTML = renderMiniPreview(draft);
  const wcag = document.getElementById('wcagMount');
  if (wcag) wcag.innerHTML = renderWcagStrip(draft);
  const db = document.getElementById('dirtyBadge');
  if (db) db.style.display = dirty ? '' : 'none';
  const vHome = document.getElementById('valHomeOp');
  if (vHome && draft.wallpapers.home) vHome.textContent = `${Math.round(draft.wallpapers.home.opacity * 100)}%`;
  const vChat = document.getElementById('valChatOp');
  if (vChat && draft.wallpapers.chat) vChat.textContent = `${Math.round(draft.wallpapers.chat.opacity * 100)}%`;
  const vRich = document.getElementById('valRichness');
  if (vRich) vRich.textContent = `${smartRichness}%`;
  document.querySelectorAll<HTMLInputElement>('[data-seed]').forEach((inp) => {
    const k = inp.dataset.seed!;
    const v = stripAlpha(draft!.seeds[k] || '#ffffff');
    if (document.activeElement !== inp) inp.value = v;
    const hexEl = document.querySelector(`[data-hex-for="${k}"]`);
    if (hexEl) hexEl.textContent = v;
  });
}

function applyAssetToDraft(relPath: string) {
  if (!draft) return;
  const homeOp = draft.wallpapers.home?.opacity ?? 0.92;
  const chatOp = draft.wallpapers.chat?.opacity ?? 0.18;
  if (syncWallpapers || uploadTarget === 'both') {
    draft.wallpapers.home = { src: relPath, rendering: 'auto', opacity: homeOp };
    draft.wallpapers.chat = { src: relPath, rendering: 'auto', opacity: chatOp };
  } else if (uploadTarget === 'home') {
    draft.wallpapers.home = { src: relPath, rendering: 'auto', opacity: homeOp };
  } else {
    draft.wallpapers.chat = { src: relPath, rendering: 'auto', opacity: chatOp };
  }
  dirty = true;
  render();
}

function bindEvents() {
  const themeSelect = document.getElementById('themeSelect') as HTMLSelectElement | null;
  themeSelect?.addEventListener('change', () => {
    ensureDraft(themeSelect.value);
    render();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-pvtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      previewTab = btn.dataset.pvtab === 'chat' ? 'chat' : 'home';
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!draft) return;
      const nextMode = btn.dataset.mode === 'dark' ? 'dark' : 'light';
      if (draft.mode !== nextMode) {
        draft.mode = nextMode;
        const derived = deriveHarmoniousPalette(smartTint, nextMode, smartRichness);
        draft.seeds = derived.seeds;
        draft.syntax = derived.syntax;
        dirty = true;
        render();
      }
    });
  });

  const inpLabel = document.getElementById('inpLabel') as HTMLInputElement | null;
  inpLabel?.addEventListener('input', () => {
    if (!draft) return;
    draft.label = inpLabel.value;
    dirty = true;
    syncLivePreview();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!draft) return;
      const preset = PALETTE_PRESETS.find((p) => p.id === btn.dataset.preset);
      if (!preset) return;
      draft.mode = preset.mode;
      draft.seeds = { ...preset.seeds };
      draft.syntax = { ...preset.syntax };
      smartTint = stripAlpha(preset.seeds.primary, '#cf3b75');
      dirty = true;
      showToast(`已套用「${preset.name}」色板（记得点击保存）`);
      render();
    });
  });

  const inpSmartTint = document.getElementById('inpSmartTint') as HTMLInputElement | null;
  inpSmartTint?.addEventListener('input', () => {
    smartTint = inpSmartTint.value;
    if (!draft) return;
    const derived = deriveHarmoniousPalette(smartTint, draft.mode, smartRichness);
    draft.seeds = derived.seeds;
    draft.syntax = derived.syntax;
    dirty = true;
    syncLivePreview();
  });

  const rngRichness = document.getElementById('rngRichness') as HTMLInputElement | null;
  rngRichness?.addEventListener('input', () => {
    smartRichness = Number(rngRichness.value);
    if (!draft) return;
    const derived = deriveHarmoniousPalette(smartTint, draft.mode, smartRichness);
    draft.seeds = derived.seeds;
    draft.syntax = derived.syntax;
    dirty = true;
    syncLivePreview();
  });

  document.getElementById('btnSmartDerive')?.addEventListener('click', () => {
    if (!draft) return;
    const derived = deriveHarmoniousPalette(smartTint, draft.mode, smartRichness);
    draft.seeds = derived.seeds;
    draft.syntax = derived.syntax;
    dirty = true;
    showToast('已按主氛围色生成整套 WCAG 达标配色');
    render();
  });

  document.querySelectorAll<HTMLInputElement>('[data-seed]').forEach((inp) => {
    inp.addEventListener('input', () => {
      if (!draft) return;
      const k = inp.dataset.seed!;
      draft.seeds[k] = inp.value.toLowerCase();
      if (k === 'primary') {
        smartTint = inp.value.toLowerCase();
        draft.seeds.homeGlow = `${inp.value.toLowerCase()}4d`;
        draft.seeds.cardBorder = `${inp.value.toLowerCase()}40`;
        draft.seeds.cardBorderStrong = `${inp.value.toLowerCase()}66`;
      }
      if (k === 'sidebar') draft.seeds.sidebarStrong = inp.value.toLowerCase();
      if (k === 'card') draft.seeds.cardStrong = inp.value.toLowerCase();
      dirty = true;
      syncLivePreview();
    });
  });

  const chkSyncWp = document.getElementById('chkSyncWp') as HTMLInputElement | null;
  chkSyncWp?.addEventListener('change', () => {
    syncWallpapers = chkSyncWp.checked;
    if (syncWallpapers && draft?.wallpapers.home?.src) {
      draft.wallpapers.chat = {
        src: draft.wallpapers.home.src,
        rendering: 'auto',
        opacity: draft.wallpapers.chat?.opacity ?? 0.18,
      };
      dirty = true;
    }
    render();
  });

  document.querySelectorAll<HTMLButtonElement>('[data-uptarget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uploadTarget = (btn.dataset.uptarget as any) || 'both';
      if (uploadTarget !== 'both') syncWallpapers = false;
      render();
    });
  });

  const chkHomeWp = document.getElementById('chkHomeWp') as HTMLInputElement | null;
  chkHomeWp?.addEventListener('change', () => {
    if (!draft) return;
    if (!chkHomeWp.checked) {
      delete draft.wallpapers.home;
    } else {
      const fallback = draft.wallpapers.chat?.src || snapshot?.assets[0]?.relPath || '';
      if (fallback) draft.wallpapers.home = { src: fallback, rendering: 'auto', opacity: 0.92 };
    }
    dirty = true;
    render();
  });

  const chkChatWp = document.getElementById('chkChatWp') as HTMLInputElement | null;
  chkChatWp?.addEventListener('change', () => {
    if (!draft) return;
    if (!chkChatWp.checked) {
      delete draft.wallpapers.chat;
    } else {
      const fallback = draft.wallpapers.home?.src || snapshot?.assets[0]?.relPath || '';
      if (fallback) draft.wallpapers.chat = { src: fallback, rendering: 'auto', opacity: 0.18 };
    }
    dirty = true;
    render();
  });

  const rngHomeOp = document.getElementById('rngHomeOp') as HTMLInputElement | null;
  rngHomeOp?.addEventListener('input', () => {
    if (!draft?.wallpapers.home) return;
    draft.wallpapers.home.opacity = Number(rngHomeOp.value) / 100;
    dirty = true;
    syncLivePreview();
  });

  const rngChatOp = document.getElementById('rngChatOp') as HTMLInputElement | null;
  rngChatOp?.addEventListener('input', () => {
    if (!draft?.wallpapers.chat) return;
    draft.wallpapers.chat.opacity = Number(rngChatOp.value) / 100;
    dirty = true;
    syncLivePreview();
  });

  // File upload + drag-and-drop
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('fileInput') as HTMLInputElement | null;
  const handleFile = async (file: File) => {
    try {
      showToast(`正在优化压缩 ${file.name}...`);
      const payload = await compressImageForUpload(file);
      const res = await callAction({
        action: 'upload_asset',
        filename: payload.filename,
        dataBase64: payload.dataBase64,
        mimeType: payload.mimeType,
        themeId: draft?.id || '',
      });
      if (res?.uploadedAsset?.relPath) {
        previewCache.set(
          res.uploadedAsset.name,
          `data:${payload.mimeType};base64,${payload.dataBase64}`
        );
        applyAssetToDraft(res.uploadedAsset.relPath);
      }
    } catch (err: any) {
      showToast(err?.message || '上传图片失败');
    }
  };

  dropzone?.addEventListener('click', () => fileInput?.click());
  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer?.files?.[0];
    if (file) void handleFile(file);
  });
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) void handleFile(file);
  });

  const inpLocalPath = document.getElementById('inpLocalPath') as HTMLInputElement | null;
  inpLocalPath?.addEventListener('input', () => {
    localImportPath = inpLocalPath.value;
  });
  document.getElementById('btnImportPath')?.addEventListener('click', async () => {
    if (!localImportPath.trim()) {
      showToast('请先粘贴本地图片路径');
      return;
    }
    const res = await callAction({
      action: 'import_local_file',
      localPath: localImportPath.trim(),
      themeId: draft?.id || '',
    });
    if (res?.uploadedAsset?.relPath) {
      localImportPath = '';
      requestAssetPreview(res.uploadedAsset.name);
      applyAssetToDraft(res.uploadedAsset.relPath);
    }
  });

  const inpSearch = document.getElementById('inpGallerySearch') as HTMLInputElement | null;
  inpSearch?.addEventListener('input', () => {
    galleryQuery = inpSearch.value;
    render();
    const again = document.getElementById('inpGallerySearch') as HTMLInputElement | null;
    again?.focus();
    again?.setSelectionRange(galleryQuery.length, galleryQuery.length);
  });

  document.querySelectorAll<HTMLElement>('[data-pick-asset]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if ((e.target as HTMLElement)?.closest('[data-del-asset]')) return;
      const fname = card.dataset.pickAsset;
      if (!fname) return;
      applyAssetToDraft(`assets/${fname}`);
      showToast(`已选中壁纸 ${fname}（点击顶部保存主题生效）`);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-del-asset]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const fname = btn.dataset.delAsset;
      if (!fname) return;
      await callAction({ action: 'delete_asset', filename: fname, themeId: draft?.id || '' });
    });
  });

  // Topbar CRUD buttons
  document.getElementById('btnSave')?.addEventListener('click', async () => {
    if (!draft) return;
    await callAction({ action: 'save_theme', theme: draft }, draft.id);
  });

  document.getElementById('btnNew')?.addEventListener('click', () => {
    if (!snapshot) return;
    if (snapshot.themes.length >= snapshot.limits.maxThemes) {
      showToast(`已达到 ${snapshot.limits.maxThemes} 套主题上限，请先删除一套`);
      return;
    }
    const preset = PALETTE_PRESETS[0];
    const slug = `shiori-custom-${Date.now().toString(36).slice(-4)}`;
    const firstAsset = snapshot.assets[0]?.relPath;
    draft = {
      id: slug,
      label: `My Theme ${snapshot.themes.length + 1}`,
      mode: 'light',
      seeds: { ...preset.seeds },
      syntax: { ...preset.syntax },
      wallpapers: firstAsset
        ? {
            home: { src: firstAsset, rendering: 'auto', opacity: 0.92 },
            chat: { src: firstAsset, rendering: 'auto', opacity: 0.18 },
          }
        : {},
    };
    dirty = true;
    showToast('已创建新主题草稿，调好壁纸和颜色后点「保存主题」');
    render();
  });

  document.getElementById('btnDup')?.addEventListener('click', async () => {
    if (!draft) return;
    await callAction({ action: 'duplicate_theme', themeId: draft.id });
  });

  document.getElementById('btnDel')?.addEventListener('click', async () => {
    if (!draft) return;
    await callAction({ action: 'delete_theme', themeId: draft.id });
  });

  const selBatchScope = document.getElementById('selBatchScope') as HTMLSelectElement | null;
  selBatchScope?.addEventListener('change', () => {
    batchScope = (selBatchScope.value as any) || 'aurorayouth';
  });

  document.getElementById('btnBatchApply')?.addEventListener('click', async () => {
    if (!snapshot || !draft) return;
    let ids: string[] = [];
    if (batchScope === 'aurorayouth') {
      ids = snapshot.themes.filter((t) => t.id.startsWith('shiori-ay-')).map((t) => t.id);
    } else if (batchScope === 'light') {
      ids = snapshot.themes.filter((t) => t.mode === 'light').map((t) => t.id);
    } else {
      ids = snapshot.themes.map((t) => t.id);
    }
    if (ids.length === 0) {
      showToast('没有匹配的目标主题');
      return;
    }
    await callAction({
      action: 'batch_apply_palette',
      themeId: draft.id,
      targetIds: ids,
      mode: draft.mode,
      palette: { seeds: draft.seeds, syntax: draft.syntax },
      homeOpacity: draft.wallpapers.home?.opacity ?? 0.92,
      chatOpacity: draft.wallpapers.chat?.opacity ?? 0.18,
    });
  });
}

// Keyboard shortcut Ctrl+S -> Save theme
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (draft && !busy) {
      void callAction({ action: 'save_theme', theme: draft }, draft.id);
    }
  }
});

// Wire MCP Apps SDK lifecycle BEFORE connecting
app.ontoolinput = () => {
  render();
};

app.ontoolresult = (result) => {
  const sc = (result as any)?.structuredContent as Snapshot | undefined;
  if (sc && Array.isArray(sc.themes)) {
    snapshot = sc;
    ensureDraft(sc.activeThemeId);
    render();
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
};

async function boot() {
  render();
  try {
    if (window.parent === window) throw new Error('standalone');
    await app.connect();
    connected = true;
    const ctx = app.getHostContext();
    if (ctx?.theme) {
      applyDocumentTheme(ctx.theme);
      document.documentElement.dataset.theme = ctx.theme;
    }
    if (ctx?.styles?.variables) {
      applyHostStyleVariables(ctx.styles.variables);
    }
    // If launched via sidebar/pane without pre-populated toolresult yet, pull list eagerly
    if (!snapshot) {
      await callAction({ action: 'list' });
    }
  } catch {
    // Fallback mock state when opened directly in a standalone browser for visual testing
    snapshot = {
      plugin: { name: 'shiori-theme', displayName: 'Shiori Themes', version: '2.0.0' },
      limits: { maxThemes: 32, maxRasterBytes: 4 * 1024 * 1024, maxSvgBytes: 512 * 1024 },
      reservedLabels: ['Default'],
      activeThemeId: 'shiori-ay-aurora-starlight',
      themes: [
        {
          id: 'shiori-ay-aurora-starlight',
          label: 'Shiori · Aurora Starlight',
          mode: 'light',
          seeds: { ...PALETTE_PRESETS[0].seeds },
          syntax: { ...PALETTE_PRESETS[0].syntax },
          wallpapers: {
            home: { src: 'assets/ay-aurora-starlight.webp', rendering: 'auto', opacity: 0.92 },
            chat: { src: 'assets/ay-aurora-starlight.webp', rendering: 'auto', opacity: 0.18 },
          },
        },
      ],
      assets: [
        { name: 'ay-aurora-starlight.webp', relPath: 'assets/ay-aurora-starlight.webp', ext: '.webp', mime: 'image/webp', size: 398000 },
      ],
    };
    ensureDraft(snapshot.activeThemeId);
    render();
  }
}

void boot();
