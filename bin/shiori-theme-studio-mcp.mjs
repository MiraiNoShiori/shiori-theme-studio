#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseArg(prefix, fallback) {
  const found = process.argv.find((a) => a.startsWith(prefix));
  if (!found) return fallback;
  const val = found.slice(prefix.length).trim();
  if (!val || val.includes('${PLUGIN_')) return fallback;
  return val;
}

const PLUGIN_ROOT = path.resolve(parseArg('--plugin_root=', path.resolve(__dirname, '..')));
const THEMES_DIR = path.join(PLUGIN_ROOT, 'themes');
const ASSETS_DIR = path.join(PLUGIN_ROOT, 'assets');
const UI_HTML_PATH =
  process.env.SHIORI_STUDIO_HTML || path.join(PLUGIN_ROOT, 'ui', 'studio.html');
const PANEL_URI = 'ui://shiori-theme/studio.html';

const MAX_THEMES = 32;
const MAX_THEME_BYTES = 64 * 1024;
const MAX_RASTER_BYTES = 4 * 1024 * 1024;
const MAX_SVG_BYTES = 512 * 1024;

const RESERVED_LABELS = new Set([
  'Default',
  'Catppuccin',
  'Everforest',
  'Gruvbox Material',
  'Default Light',
  'Legacy Light',
  'One Light',
  'Solarized Light',
  'Default Dark',
  'Legacy Dark',
  'Dracula',
  'Monokai',
  'Nord',
  'One Dark Pro',
  'Solarized Dark',
  'Tokyo Night',
  'Vesper',
]);

const MIME_BY_EXT = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const CORE_SEED_KEYS = [
  'background',
  'foreground',
  'primary',
  'primaryForeground',
  'codeForeground',
];

const EXTRA_SEED_KEYS = [
  'sidebar',
  'card',
  'homeGlow',
  'border',
  'cardBorder',
  'link',
  'success',
  'warning',
  'error',
  'sidebarStrong',
  'cardStrong',
  'borderStrong',
  'cardBorderStrong',
];

const SYNTAX_KEYS = [
  'comment',
  'punctuation',
  'property',
  'deleted',
  'inserted',
  'tag',
  'constant',
  'number',
  'string',
  'attrName',
  'builtin',
  'operator',
  'variable',
  'attrValue',
  'keyword',
  'function',
  'className',
  'regex',
];

function ensureDirs() {
  fs.mkdirSync(THEMES_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

function isInsideDir(baseDir, targetPath) {
  const rel = path.relative(path.resolve(baseDir), path.resolve(targetPath));
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function sanitizeId(raw) {
  const slug = String(raw || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || `custom-${Date.now().toString(36)}`;
}

function sanitizeAssetName(raw, fallbackExt = '.webp') {
  const base = path.basename(String(raw || '').trim());
  const parsed = path.parse(base);
  let ext = (parsed.ext || fallbackExt).toLowerCase();
  if (!MIME_BY_EXT[ext]) ext = fallbackExt;
  const stem = parsed.name
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${stem || `wp-${Date.now().toString(36)}`}${ext}`;
}

function isOpaqueHex(val) {
  return typeof val === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val.trim());
}

function isHexOrAlphaHex(val) {
  return (
    typeof val === 'string' &&
    /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(val.trim())
  );
}

function atomicWrite(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmp, content);
  fs.renameSync(tmp, filePath);
}

function listThemes() {
  ensureDirs();
  const files = fs
    .readdirSync(THEMES_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.toLowerCase().endsWith('.json'))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  const themes = [];
  for (const file of files) {
    const full = path.join(THEMES_DIR, file);
    try {
      const raw = fs.readFileSync(full, 'utf8');
      const parsed = JSON.parse(raw);
      const id = String(parsed.id || file.replace(/\.json$/i, ''));
      themes.push({
        file,
        id,
        label: String(parsed.label || id),
        mode: String(parsed.mode || 'dark').toLowerCase() === 'light' ? 'light' : 'dark',
        seeds: parsed.seeds && typeof parsed.seeds === 'object' ? parsed.seeds : {},
        syntax: parsed.syntax && typeof parsed.syntax === 'object' ? parsed.syntax : {},
        wallpapers:
          parsed.wallpapers && typeof parsed.wallpapers === 'object'
            ? parsed.wallpapers
            : {},
      });
    } catch {
      // skip malformed files
    }
  }
  return themes;
}

function listAssets() {
  ensureDirs();
  const files = fs
    .readdirSync(ASSETS_DIR, { withFileTypes: true })
    .filter((d) => d.isFile())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  const assets = [];
  for (const name of files) {
    if (name.toLowerCase() === 'logo.svg') continue;
    const ext = path.extname(name).toLowerCase();
    if (!MIME_BY_EXT[ext]) continue;
    const full = path.join(ASSETS_DIR, name);
    const stat = fs.statSync(full);
    assets.push({
      name,
      relPath: `assets/${name}`,
      ext,
      mime: MIME_BY_EXT[ext],
      size: stat.size,
      mtimeMs: stat.mtimeMs,
    });
  }
  return assets;
}

function buildSnapshot(notice = '', activeThemeId = '') {
  const themes = listThemes();
  const assets = listAssets();
  let pluginMeta = { name: 'shiori-theme', displayName: 'Shiori Themes', version: '2.0.0' };
  try {
    pluginMeta = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, 'plugin.json'), 'utf8'));
  } catch {
    // ignore
  }
  return {
    generatedAt: new Date().toISOString(),
    pluginRoot: PLUGIN_ROOT,
    plugin: {
      name: pluginMeta.name || 'shiori-theme',
      displayName: pluginMeta.displayName || 'Shiori Themes',
      version: pluginMeta.version || '2.0.0',
    },
    limits: {
      maxThemes: MAX_THEMES,
      maxRasterBytes: MAX_RASTER_BYTES,
      maxSvgBytes: MAX_SVG_BYTES,
    },
    reservedLabels: Array.from(RESERVED_LABELS),
    activeThemeId: activeThemeId || (themes[0] ? themes[0].id : ''),
    themes,
    assets,
    notice,
  };
}

function validateAndNormalizeTheme(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('主题参数无效');
  }
  const id = sanitizeId(input.id);
  const label = String(input.label || id).trim().slice(0, 60);
  if (!label) throw new Error('主题名称不能为空');
  if (RESERVED_LABELS.has(label)) {
    throw new Error(`"${label}" 是 Antigravity 内置保留名称，请换一个名称`);
  }
  const mode = String(input.mode || 'light').toLowerCase() === 'dark' ? 'dark' : 'light';

  const rawSeeds = input.seeds && typeof input.seeds === 'object' ? input.seeds : {};
  const seeds = {};
  for (const key of CORE_SEED_KEYS) {
    if (isOpaqueHex(rawSeeds[key])) {
      seeds[key] = rawSeeds[key].trim().toLowerCase();
    }
  }
  if (!seeds.background || !seeds.foreground || !seeds.primary) {
    throw new Error('核心颜色 background / foreground / primary 必须为有效的 #rrggbb 颜色值');
  }
  for (const key of EXTRA_SEED_KEYS) {
    if (isHexOrAlphaHex(rawSeeds[key])) {
      seeds[key] = rawSeeds[key].trim().toLowerCase();
    }
  }

  const rawSyntax = input.syntax && typeof input.syntax === 'object' ? input.syntax : {};
  const syntax = {};
  for (const key of SYNTAX_KEYS) {
    if (isOpaqueHex(rawSyntax[key])) {
      syntax[key] = rawSyntax[key].trim().toLowerCase();
    }
  }

  const rawWp = input.wallpapers && typeof input.wallpapers === 'object' ? input.wallpapers : {};
  const wallpapers = {};
  for (const slot of ['home', 'chat', 'chatColumn']) {
    const entry = rawWp[slot];
    if (!entry || typeof entry !== 'object' || !entry.src) continue;
    const rel = String(entry.src).replace(/\\/g, '/').replace(/^\/+/, '');
    const abs = path.resolve(PLUGIN_ROOT, rel);
    if (!isInsideDir(PLUGIN_ROOT, abs) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
      throw new Error(`壁纸文件不存在或路径非法: ${rel}`);
    }
    const opNum = Number(entry.opacity);
    const opacity = Number.isFinite(opNum) && opNum > 0 && opNum <= 1 ? Math.round(opNum * 100) / 100 : 1;
    const rendering = entry.rendering === 'pixelated' ? 'pixelated' : 'auto';
    wallpapers[slot] = { src: rel, rendering, opacity };
  }

  const themeObj = { id, label, mode, seeds, syntax, wallpapers };
  const jsonText = JSON.stringify(themeObj, null, 2) + '\n';
  if (Buffer.byteLength(jsonText, 'utf8') > MAX_THEME_BYTES) {
    throw new Error('主题 JSON 超过 64 KiB 上限');
  }
  return { themeObj, jsonText };
}

function readUiHtml() {
  if (!fs.existsSync(UI_HTML_PATH)) {
    return '<!doctype html><html><body><p>Theme Studio UI not built yet.</p></body></html>';
  }
  return fs.readFileSync(UI_HTML_PATH, 'utf8');
}

const TOOLS = [
  {
    name: 'open_shiori_theme_studio',
    title: 'Shiori Theme Studio',
    description:
      '打开 Shiori 主题与壁纸自定义工作台，支持可视化上传/切换 Home 与 Chat 壁纸、调节透明度、自定义调色盘、实时 WCAG 对比度检测与批量换色。',
    inputSchema: {
      type: 'object',
      properties: {
        themeId: {
          type: 'string',
          description: '可选：默认打开并选中的主题 ID',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: { resourceUri: PANEL_URI },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: 'Theme Studio', hideFloatingComposer: true },
          { type: 'global', title: 'Theme Studio' },
        ],
      },
    },
  },
  {
    name: 'shiori_theme_studio_action',
    title: 'Shiori Theme Studio Action',
    description: 'App-only action endpoint for Shiori Theme Studio.',
    inputSchema: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: [
            'list',
            'get_asset_preview',
            'upload_asset',
            'import_local_file',
            'delete_asset',
            'save_theme',
            'duplicate_theme',
            'delete_theme',
            'batch_apply_palette',
          ],
        },
        filename: { type: 'string' },
        localPath: { type: 'string' },
        dataBase64: { type: 'string' },
        mimeType: { type: 'string' },
        themeId: { type: 'string' },
        targetIds: { type: 'array', items: { type: 'string' } },
        theme: { type: 'object' },
        palette: { type: 'object' },
        mode: { type: 'string' },
        homeOpacity: { type: 'number' },
        chatOpacity: { type: 'number' },
      },
      required: ['action'],
      additionalProperties: true,
    },
    _meta: {
      ui: { visibility: ['app'] },
    },
  },
];

function handleToolCall(name, args = {}) {
  if (name === 'open_shiori_theme_studio') {
    const snap = buildSnapshot('', typeof args.themeId === 'string' ? args.themeId : '');
    return {
      content: [
        {
          type: 'text',
          text: `已打开 Shiori Theme Studio（当前共 ${snap.themes.length}/${MAX_THEMES} 套主题、${snap.assets.length} 张壁纸素材）。`,
        },
      ],
      structuredContent: snap,
    };
  }

  if (name === 'shiori_theme_studio_action') {
    const action = String(args.action || '');

    if (action === 'list') {
      const snap = buildSnapshot('', typeof args.themeId === 'string' ? args.themeId : '');
      return { content: [{ type: 'text', text: 'ok' }], structuredContent: snap };
    }

    if (action === 'get_asset_preview') {
      const fname = path.basename(String(args.filename || ''));
      const abs = path.join(ASSETS_DIR, fname);
      if (!fname || !isInsideDir(ASSETS_DIR, abs) || !fs.existsSync(abs)) {
        throw new Error(`找不到素材: ${fname}`);
      }
      const ext = path.extname(fname).toLowerCase();
      const mime = MIME_BY_EXT[ext];
      if (!mime) throw new Error(`不支持的图片格式: ${ext}`);
      const buf = fs.readFileSync(abs);
      const dataUrl = `data:${mime};base64,${buf.toString('base64')}`;
      return {
        content: [{ type: 'text', text: fname }],
        structuredContent: { filename: fname, relPath: `assets/${fname}`, size: buf.length, dataUrl },
      };
    }

    if (action === 'upload_asset') {
      const mime = String(args.mimeType || 'image/webp').toLowerCase();
      const extMap = {
        'image/webp': '.webp',
        'image/png': '.png',
        'image/jpeg': '.jpg',
        'image/jpg': '.jpg',
        'image/svg+xml': '.svg',
      };
      const fallbackExt = extMap[mime] || '.webp';
      const safeName = sanitizeAssetName(args.filename || `custom-${Date.now()}${fallbackExt}`, fallbackExt);
      const ext = path.extname(safeName).toLowerCase();
      const b64 = String(args.dataBase64 || '').replace(/^data:[^;]+;base64,/, '').trim();
      if (!b64) throw new Error('图片数据为空');
      const buf = Buffer.from(b64, 'base64');
      const limit = ext === '.svg' ? MAX_SVG_BYTES : MAX_RASTER_BYTES;
      if (buf.length === 0 || buf.length > limit) {
        throw new Error(
          `图片大小 ${(buf.length / 1024 / 1024).toFixed(2)} MiB 超出上限（${ext === '.svg' ? '512 KiB' : '4 MiB'}）`
        );
      }
      if (ext === '.svg') {
        const text = buf.toString('utf8');
        if (!text.includes('<svg') || /<!DOCTYPE/i.test(text)) {
          throw new Error('SVG 格式无效或包含不允许的 DTD 声明');
        }
      }
      ensureDirs();
      const target = path.join(ASSETS_DIR, safeName);
      if (!isInsideDir(ASSETS_DIR, target)) throw new Error('目标路径非法');
      atomicWrite(target, buf);
      const snap = buildSnapshot(`已上传壁纸 ${safeName}（${(buf.length / 1024).toFixed(1)} KiB）`, args.themeId || '');
      snap.uploadedAsset = { name: safeName, relPath: `assets/${safeName}`, size: buf.length };
      return {
        content: [{ type: 'text', text: snap.notice }],
        structuredContent: snap,
      };
    }

    if (action === 'import_local_file') {
      const srcPath = String(args.localPath || '').trim().replace(/^["']|["']$/g, '');
      if (!srcPath || !fs.existsSync(srcPath) || !fs.statSync(srcPath).isFile()) {
        throw new Error('找不到该本地图片路径，请检查路径是否正确');
      }
      const ext = path.extname(srcPath).toLowerCase();
      if (!MIME_BY_EXT[ext]) {
        throw new Error(`不支持的图片格式 ${ext}，请使用 .webp / .png / .jpg / .jpeg / .svg`);
      }
      const buf = fs.readFileSync(srcPath);
      const limit = ext === '.svg' ? MAX_SVG_BYTES : MAX_RASTER_BYTES;
      if (buf.length > limit) {
        throw new Error(
          `原图 ${(buf.length / 1024 / 1024).toFixed(2)} MiB 超过 4 MiB 上限；请改用上方「选择 / 拖入本地图片」，面板会自动无损感压缩为 2K WebP (< 1 MiB)！`
        );
      }
      const safeName = sanitizeAssetName(path.basename(srcPath), ext);
      ensureDirs();
      const target = path.join(ASSETS_DIR, safeName);
      atomicWrite(target, buf);
      const snap = buildSnapshot(`已导入壁纸 ${safeName}（${(buf.length / 1024).toFixed(1)} KiB）`, args.themeId || '');
      snap.uploadedAsset = { name: safeName, relPath: `assets/${safeName}`, size: buf.length };
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    if (action === 'delete_asset') {
      const fname = path.basename(String(args.filename || ''));
      if (!fname || fname.toLowerCase() === 'logo.svg') {
        throw new Error('无法删除插件图标');
      }
      const abs = path.join(ASSETS_DIR, fname);
      if (!isInsideDir(ASSETS_DIR, abs) || !fs.existsSync(abs)) {
        throw new Error(`找不到素材: ${fname}`);
      }
      const rel = `assets/${fname}`;
      const themes = listThemes();
      const usedBy = themes
        .filter((t) => Object.values(t.wallpapers || {}).some((w) => w && w.src === rel))
        .map((t) => t.label);
      if (usedBy.length > 0) {
        throw new Error(`该壁纸正在被 ${usedBy.slice(0, 3).join('、')} 使用，请先更换它们的壁纸后再删除`);
      }
      fs.unlinkSync(abs);
      const snap = buildSnapshot(`已删除闲置壁纸 ${fname}`, args.themeId || '');
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    if (action === 'save_theme') {
      const { themeObj, jsonText } = validateAndNormalizeTheme(args.theme);
      const target = path.join(THEMES_DIR, `${themeObj.id}.json`);
      if (!isInsideDir(THEMES_DIR, target)) throw new Error('主题路径非法');
      const existing = listThemes();
      const isNew = !fs.existsSync(target);
      if (isNew && existing.length >= MAX_THEMES) {
        throw new Error(`单个插件最多支持 ${MAX_THEMES} 套主题，请先删除一套旧主题再新建`);
      }
      atomicWrite(target, jsonText);
      const snap = buildSnapshot(`已保存主题「${themeObj.label}」（${themeObj.mode === 'light' ? '浅色' : '深色'}）`, themeObj.id);
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    if (action === 'duplicate_theme') {
      const existing = listThemes();
      if (existing.length >= MAX_THEMES) {
        throw new Error(`已达 ${MAX_THEMES} 套主题上限，请先删除一套再复制`);
      }
      const src = existing.find((t) => t.id === args.themeId);
      if (!src) throw new Error('找不到要复制的主题');
      const newId = sanitizeId(`${src.id}-copy-${Date.now().toString(36).slice(-4)}`);
      const clone = {
        id: newId,
        label: `${src.label} Custom`.slice(0, 60),
        mode: src.mode,
        seeds: { ...src.seeds },
        syntax: { ...src.syntax },
        wallpapers: JSON.parse(JSON.stringify(src.wallpapers || {})),
      };
      const { jsonText } = validateAndNormalizeTheme(clone);
      atomicWrite(path.join(THEMES_DIR, `${newId}.json`), jsonText);
      const snap = buildSnapshot(`已复制出新主题「${clone.label}」`, newId);
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    if (action === 'delete_theme') {
      const existing = listThemes();
      if (existing.length <= 1) {
        throw new Error('至少需要保留 1 套主题');
      }
      const targetItem = existing.find((t) => t.id === args.themeId);
      if (!targetItem) throw new Error('找不到要删除的主题');
      const targetPath = path.join(THEMES_DIR, targetItem.file);
      if (!isInsideDir(THEMES_DIR, targetPath)) throw new Error('路径非法');
      fs.unlinkSync(targetPath);
      const next = existing.find((t) => t.id !== targetItem.id);
      const snap = buildSnapshot(`已删除主题「${targetItem.label}」`, next ? next.id : '');
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    if (action === 'batch_apply_palette') {
      const targetIds = Array.isArray(args.targetIds) ? args.targetIds.map(String) : [];
      if (targetIds.length === 0) throw new Error('请至少选择 1 套目标主题');
      const palette = args.palette && typeof args.palette === 'object' ? args.palette : {};
      const seeds = palette.seeds && typeof palette.seeds === 'object' ? palette.seeds : null;
      const syntax = palette.syntax && typeof palette.syntax === 'object' ? palette.syntax : null;
      if (!seeds) throw new Error('缺少调色板数据');
      const mode = String(args.mode || 'light').toLowerCase() === 'dark' ? 'dark' : 'light';
      const homeOp = Number(args.homeOpacity);
      const chatOp = Number(args.chatOpacity);

      const existing = listThemes();
      let updated = 0;
      for (const item of existing) {
        if (!targetIds.includes(item.id)) continue;
        const nextWp = JSON.parse(JSON.stringify(item.wallpapers || {}));
        if (nextWp.home && Number.isFinite(homeOp) && homeOp > 0 && homeOp <= 1) {
          nextWp.home.opacity = Math.round(homeOp * 100) / 100;
        }
        if (nextWp.chat && Number.isFinite(chatOp) && chatOp > 0 && chatOp <= 1) {
          nextWp.chat.opacity = Math.round(chatOp * 100) / 100;
        }
        const merged = {
          id: item.id,
          label: item.label,
          mode,
          seeds: { ...seeds },
          syntax: syntax ? { ...syntax } : { ...item.syntax },
          wallpapers: nextWp,
        };
        const { jsonText } = validateAndNormalizeTheme(merged);
        atomicWrite(path.join(THEMES_DIR, item.file), jsonText);
        updated += 1;
      }
      const snap = buildSnapshot(`已将当前配色与透明度批量应用到 ${updated} 套主题`, args.themeId || '');
      return { content: [{ type: 'text', text: snap.notice }], structuredContent: snap };
    }

    throw new Error(`不支持的操作: ${action}`);
  }

  throw { code: -32601, message: `Unknown tool: ${name}` };
}

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function handleMessage(req) {
  if (!req || typeof req !== 'object') return;
  const { id, method, params } = req;
  if (id === undefined || id === null) return;

  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: (params && params.protocolVersion) || '2025-03-26',
          capabilities: {
            tools: { listChanged: false },
            resources: { listChanged: false },
          },
          serverInfo: {
            name: 'shiori-theme-studio',
            version: '2.0.0',
          },
        },
      });
      return;
    }

    if (method === 'ping') {
      send({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      return;
    }

    if (method === 'tools/call') {
      const res = handleToolCall(params?.name, params?.arguments || {});
      send({ jsonrpc: '2.0', id, result: res });
      return;
    }

    if (method === 'resources/list') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: PANEL_URI,
              name: 'Shiori Theme Studio',
              description: '可视化自定义 Antigravity 壁纸与调色盘的工作台',
              mimeType: 'text/html;profile=mcp-app',
              _meta: { ui: { prefersBorder: false } },
            },
          ],
        },
      });
      return;
    }

    if (method === 'resources/read') {
      if (params?.uri === PANEL_URI) {
        send({
          jsonrpc: '2.0',
          id,
          result: {
            contents: [
              {
                uri: PANEL_URI,
                mimeType: 'text/html;profile=mcp-app',
                text: readUiHtml(),
                _meta: { ui: { prefersBorder: false } },
              },
            ],
          },
        });
        return;
      }
      send({
        jsonrpc: '2.0',
        id,
        error: { code: -32002, message: `Resource not found: ${params?.uri}` },
      });
      return;
    }

    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    const code = err && typeof err.code === 'number' ? err.code : -32000;
    const message = err && err.message ? String(err.message) : String(err);
    send({ jsonrpc: '2.0', id, error: { code, message } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleMessage(JSON.parse(trimmed));
  } catch (err) {
    process.stderr.write(`[shiori-theme-studio] parse error: ${err}\n`);
  }
});
