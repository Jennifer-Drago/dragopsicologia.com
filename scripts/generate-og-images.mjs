#!/usr/bin/env node
// Renders one 1200x630 Open Graph image per page with satori + sharp.
// The homepage card mirrors components/HeroSection.vue (cream base, petrol
// Cormorant title with italic accent, mandarin CTA, blob-framed portrait,
// turquoise backdrop and dashed outline). Inner pages reuse the same visual
// language with their own title.
//
// Images are generated locally and committed (like flipthecoin.app) because
// sharp's native/WASM binaries are not a good fit for the Cloudflare Workers
// build. Re-run after changing content or the template:
//   pnpm og

import satori from 'satori';
import sharp from 'sharp';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const PUBLIC_DIR = resolve(ROOT, 'public');
const ASSETS_DIR = resolve(ROOT, 'assets/img');
const OUT_DIR = resolve(PUBLIC_DIR, 'img/og');

const COLORS = {
  cream: '#FFF7F0',
  ink: '#293D49',
  petrol: '#286778',
  turquoise: '#38B8B0',
  mandarin: '#FFAA55',
  pink: '#F2B5C4',
  inkLine: 'rgba(41, 61, 73, 0.28)',
};

const CONTACT = {
  phone: '634 58 67 24',
  email: 'contacto@dragopsicologia.com',
};

// ── Minimal frontmatter parser ─────────────────────────────────────────────
// Handles the flat `key: value` fields plus nested `hero:` blocks used by the
// page frontmatter (enough for title/accent/subtitle/cta, no YAML dependency).
function parseFrontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const lines = m[1].split('\n');
  let index = 0;

  function parseBlock(indent) {
    const out = {};
    while (index < lines.length) {
      const line = lines[index];
      if (!line.trim()) {
        index++;
        continue;
      }
      const match = line.match(/^(\s*)([\w-]+):(?:\s*(.*))?$/);
      if (!match) {
        index++;
        continue;
      }
      const lineIndent = match[1].length;
      if (lineIndent < indent) break;
      if (lineIndent > indent) {
        index++;
        continue;
      }
      const key = match[2];
      let value = (match[3] ?? '').trim();
      index++;
      if (/^[|>][+-]?$/.test(value)) {
        const folded = value.startsWith('>');
        const blockLines = [];
        let blockIndent = null;
        while (index < lines.length) {
          const nextLine = lines[index];
          if (!nextLine.trim()) {
            blockLines.push('');
            index++;
            continue;
          }
          const nextIndent = nextLine.match(/^(\s*)/)[1].length;
          if (nextIndent <= lineIndent) break;
          if (blockIndent === null) blockIndent = nextIndent;
          blockLines.push(nextLine.slice(Math.min(blockIndent, nextIndent)));
          index++;
        }
        while (blockLines.length && blockLines[blockLines.length - 1] === '') {
          blockLines.pop();
        }
        out[key] = blockLines.join(folded ? ' ' : '\n');
      } else if (value === '') {
        let next = index;
        while (next < lines.length && !lines[next].trim()) next++;
        const nextIndent = lines[next]?.match(/^(\s+)/)?.[1].length ?? 0;
        if (next < lines.length && nextIndent > indent) {
          out[key] = parseBlock(nextIndent);
        } else {
          out[key] = '';
        }
      } else {
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        out[key] = value;
      }
    }
    return out;
  }

  return parseBlock(0);
}

async function readFrontmatter(relPath) {
  const md = await readFile(resolve(ROOT, relPath), 'utf8');
  return parseFrontmatter(md);
}

// ── Fonts (same families as nuxt.config.ts @nuxt/fonts) ───────────────────
async function loadFont(pkg, file) {
  return readFile(
    resolve(ROOT, 'node_modules/@fontsource', pkg, 'files', file)
  );
}

const [manrope400, manrope500, manrope600, manrope700, cormorant500, cormorant400Italic] =
  await Promise.all([
    loadFont('manrope', 'manrope-latin-400-normal.woff2'),
    loadFont('manrope', 'manrope-latin-500-normal.woff2'),
    loadFont('manrope', 'manrope-latin-600-normal.woff2'),
    loadFont('manrope', 'manrope-latin-700-normal.woff2'),
    loadFont('cormorant-garamond', 'cormorant-garamond-latin-500-normal.woff2'),
    loadFont('cormorant-garamond', 'cormorant-garamond-latin-400-italic.woff2'),
  ]);

const fonts = [
  { name: 'Manrope', data: manrope400, weight: 400, style: 'normal' },
  { name: 'Manrope', data: manrope500, weight: 500, style: 'normal' },
  { name: 'Manrope', data: manrope600, weight: 600, style: 'normal' },
  { name: 'Manrope', data: manrope700, weight: 700, style: 'normal' },
  {
    name: 'Cormorant Garamond',
    data: cormorant500,
    weight: 500,
    style: 'normal',
  },
  {
    name: 'Cormorant Garamond',
    data: cormorant400Italic,
    weight: 400,
    style: 'italic',
  },
];

// ── Organic blobs (copied from components/OrganicBlob.vue) ────────────────
const BLOBS = {
  1: {
    viewBox: [192.3, 180.7, 708.5, 568.2],
    d: 'M839.5 607Q714 714 607 737.5T394.5 736q-105.5-25-134-130.5T198 332q-34-168 134-149.5t269 67Q702 298 833.5 399t6 208Z',
  },
  2: {
    viewBox: [210.8, 183.6, 720.7, 644.5],
    d: 'M841 602Q704 704 602 771.5T343.5 826Q187 813 215 656.5T249.5 378Q256 256 378 233t290.5-46.5q168.5-23.5 239 145T841 602Z',
  },
  3: {
    viewBox: [61.4, 77.8, 802.6, 752.7],
    d: 'M829 624q-33 124-152 165t-243.5 41.5q-124.5.5-264-79.5t-99-236.5Q111 358 188 225.5T420.5 80Q576 67 721 130t143 216.5Q862 500 829 624Z',
  },
};

function blobMarkup({
  variant,
  x,
  y,
  width,
  height,
  fill = 'none',
  stroke = 'none',
  strokeWidth = 0,
  dash = '',
  opacity = 1,
  rotate = 0,
}) {
  const blob = BLOBS[variant];
  const [vx, vy, vw, vh] = blob.viewBox;
  const sx = width / vw;
  const sy = height / vh;
  const cx = x + width / 2;
  const cy = y + height / 2;
  const scaledStroke = strokeWidth ? strokeWidth / sx : 0;
  const dashAttr = dash
    ? `stroke-dasharray="${dash
        .split(/[ ,]+/)
        .map((n) => Number(n) / sx)
        .join(' ')}"`
    : '';
  return `<g opacity="${opacity}" transform="rotate(${rotate} ${cx} ${cy}) translate(${x} ${y}) scale(${sx} ${sy}) translate(${-vx} ${-vy})">
    <path d="${blob.d}" fill="${fill}" stroke="${stroke}" stroke-width="${scaledStroke}" ${dashAttr} stroke-linecap="round" />
  </g>`;
}

// ── Portrait blob mask (same clip path as components/HeroSection.vue) ─────
const sourcePhotoPath =
  'M835,650 Q858,800 712.5,841.5 Q567,883 451,834.5 Q335,786 270.5,696.5 Q206,607 194,495.5 Q182,384 270,319.5 Q358,255 465,173.5 Q572,92 691.5,165.5 Q811,239 811.5,369.5 Q812,500 835,650 Z';
const rotatedBounds = {
  minX: 161.8626,
  minY: 139.364,
  width: 645.5774,
  height: 729.9865,
};

const photoPathNormalized = (() => {
  const tokens = sourcePhotoPath.match(/[a-zA-Z]|-?\d*\.?\d+/g) ?? [];
  let isX = true;
  return tokens
    .map((token) => {
      if (/^[a-zA-Z]$/.test(token)) {
        isX = true;
        return token;
      }
      const rotated = 1000 - Number(token);
      const normalized = isX
        ? (rotated - rotatedBounds.minX) / rotatedBounds.width
        : (rotated - rotatedBounds.minY) / rotatedBounds.height;
      isX = !isX;
      return String(Number(normalized.toFixed(4)));
    })
    .join(' ');
})();

function photoPathScaled(width, height) {
  let isX = true;
  return photoPathNormalized
    .split(' ')
    .map((token) => {
      if (/^[a-zA-Z]$/.test(token)) {
        isX = true;
        return token;
      }
      const value = Number(token) * (isX ? width : height);
      isX = !isX;
      return String(Number(value.toFixed(2)));
    })
    .join(' ');
}

// ── Card geometry ─────────────────────────────────────────────────────────
const CARD = { width: 1200, height: 630 };
const PHOTO = { x: 753, y: 96, width: 386, height: 436 };

async function renderPhoto() {
  const source = await readFile(
    resolve(ASSETS_DIR, '62ed56cc3da29eeedcfded2a_profilePicture.jpg')
  );
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO.width}" height="${PHOTO.height}" viewBox="0 0 ${PHOTO.width} ${PHOTO.height}"><path d="${photoPathScaled(PHOTO.width, PHOTO.height)}" fill="#fff"/></svg>`;
  const png = await sharp(source)
    .resize(PHOTO.width, PHOTO.height, { fit: 'cover', position: 'centre' })
    .ensureAlpha()
    .composite([{ input: Buffer.from(mask), blend: 'dest-in' }])
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

async function renderDecor() {
  const shadowPath = photoPathScaled(PHOTO.width, PHOTO.height);
  const backgroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD.width}" height="${CARD.height}" viewBox="0 0 ${CARD.width} ${CARD.height}">
    <defs>
      <filter id="photo-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
    </defs>
    <rect width="${CARD.width}" height="${CARD.height}" fill="${COLORS.cream}" />
    ${blobMarkup({
      variant: 2,
      x: 676,
      y: 76,
      width: 524,
      height: 468,
      fill: COLORS.turquoise,
      rotate: -4,
    })}
    ${blobMarkup({
      variant: 1,
      x: 720,
      y: 116,
      width: 452,
      height: 362,
      stroke: COLORS.inkLine,
      strokeWidth: 4.5,
      dash: '12 13',
      rotate: 4,
    })}
    <g filter="url(#photo-shadow)" transform="translate(${PHOTO.x + 4} ${PHOTO.y + 20})" opacity="0.28">
      <path d="${shadowPath}" fill="${COLORS.ink}" />
    </g>
  </svg>`;

  const foregroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD.width}" height="${CARD.height}" viewBox="0 0 ${CARD.width} ${CARD.height}">
    ${blobMarkup({
      variant: 1,
      x: 728,
      y: 456,
      width: 100,
      height: 80,
      fill: COLORS.pink,
    })}
    ${blobMarkup({
      variant: 3,
      x: 1064,
      y: 54,
      width: 78,
      height: 73,
      fill: COLORS.mandarin,
    })}
  </svg>`;

  const [background, foreground] = await Promise.all([
    sharp(Buffer.from(backgroundSvg)).png().toBuffer(),
    sharp(Buffer.from(foregroundSvg)).png().toBuffer(),
  ]);
  return {
    background: `data:image/png;base64,${background.toString('base64')}`,
    foreground: `data:image/png;base64,${foreground.toString('base64')}`,
  };
}

// ── Satori card ───────────────────────────────────────────────────────────
const h = (type, style, children) => ({
  type,
  props: { style, ...(children === undefined ? {} : { children }) },
});

const img = (props, style) => ({ type: 'img', props: { ...props, style } });

function brandRow() {
  return h(
    'div',
    {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontFamily: 'Manrope',
      fontSize: '18px',
      fontWeight: 700,
      letterSpacing: '2.4px',
      color: COLORS.petrol,
    },
    [
      h('div', {
        width: '10px',
        height: '10px',
        borderRadius: '999px',
        backgroundColor: COLORS.turquoise,
      }),
      h('div', {}, 'DRAGO PSICOLOGÍA'),
    ]
  );
}

function contactRow() {
  return h(
    'div',
    {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      fontFamily: 'Manrope',
      fontSize: '20px',
      fontWeight: 600,
      color: COLORS.petrol,
    },
    [
      h('div', { textDecoration: 'underline' }, CONTACT.phone),
      h('div', { color: COLORS.turquoise }, '·'),
      h('div', { textDecoration: 'underline' }, CONTACT.email),
    ]
  );
}

function titleStyle(fontSize) {
  return {
    fontFamily: 'Cormorant Garamond',
    fontWeight: 500,
    fontSize: `${fontSize}px`,
    lineHeight: 1.04,
    letterSpacing: '-0.015em',
    color: COLORS.petrol,
  };
}

function titleFontSize(title) {
  if (title.length <= 12) return 104;
  if (title.length <= 20) return 88;
  if (title.length <= 28) return 74;
  if (title.length <= 40) return 62;
  if (title.length <= 55) return 54;
  if (title.length <= 70) return 48;
  return 42;
}

function splitTitleFontSize(title1, title2) {
  const longest = Math.max(title1.length, title2.length);
  if (longest <= 12) return 96;
  if (longest <= 18) return 86;
  if (longest <= 26) return 74;
  if (longest <= 34) return 62;
  return 56;
}

function titleBlock({ title1, title2, title }) {
  if (title1) {
    const size = splitTitleFontSize(title1, title2 || '');
    return h('div', { display: 'flex', flexDirection: 'column', width: '540px' }, [
      h('div', { ...titleStyle(size), fontWeight: 500 }, title1),
      title2 &&
        h(
          'div',
          {
            ...titleStyle(size),
            fontWeight: 400,
            fontStyle: 'italic',
          },
          title2
        ),
    ]);
  }
  return h(
    'div',
    {
      display: 'flex',
      width: '590px',
      ...titleStyle(titleFontSize(title)),
    },
    title
  );
}

function card({
  home,
  title1,
  title2,
  title,
  subtitle,
  cta,
  decor,
  photo,
}) {
  const content = home
    ? h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        },
        [
          titleBlock({ title1, title2 }),
          subtitle &&
            h(
              'div',
              {
                display: 'flex',
                maxWidth: '540px',
                marginTop: '18px',
                color: COLORS.ink,
                fontFamily: 'Manrope',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.5,
              },
              subtitle
            ),
          cta &&
            h(
              'div',
              {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '26px',
                padding: '20px 34px',
                borderRadius: '16px',
                backgroundColor: COLORS.mandarin,
                color: COLORS.ink,
                fontFamily: 'Manrope',
                fontSize: '22px',
                fontWeight: 700,
                lineHeight: 1,
              },
              cta
            ),
        ]
      )
    : titleBlock({ title1, title2, title });

  return h(
    'div',
    {
      width: `${CARD.width}px`,
      height: `${CARD.height}px`,
      position: 'relative',
      display: 'flex',
      backgroundColor: COLORS.cream,
      fontFamily: 'Manrope',
    },
    [
      img(
        {
          src: decor.background,
          width: CARD.width,
          height: CARD.height,
        },
        {
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: `${CARD.width}px`,
          height: `${CARD.height}px`,
        }
      ),
      img(
        {
          src: photo,
          width: PHOTO.width,
          height: PHOTO.height,
        },
        {
          position: 'absolute',
          top: `${PHOTO.y}px`,
          left: `${PHOTO.x}px`,
          width: `${PHOTO.width}px`,
          height: `${PHOTO.height}px`,
        }
      ),
      img(
        {
          src: decor.foreground,
          width: CARD.width,
          height: CARD.height,
        },
        {
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: `${CARD.width}px`,
          height: `${CARD.height}px`,
        }
      ),
      h(
        'div',
        {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: `${CARD.width}px`,
          height: `${CARD.height}px`,
          padding: '52px 80px 46px',
          boxSizing: 'border-box',
        },
        [brandRow(), content, contactRow()]
      ),
    ]
  );
}

async function renderCard(def, decor, photo) {
  const svg = await satori(card({ ...def, decor, photo }), {
    width: CARD.width,
    height: CARD.height,
    fonts,
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  const outPath = resolve(OUT_DIR, def.out);
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, png);
  console.log(`✔ ${outPath}`);
}

// ── Page definitions (mirrors /pages) ──────────────────────────────────────
async function buildPages() {
  const pages = [];

  const home = await readFrontmatter('content/index.md');
  const hero = home.hero || {};
  pages.push({
    out: 'home.png',
    home: true,
    title1: hero.title || 'Psicología online para',
    title2: hero.accent || 'mujeres en procesos de cambio vital',
    subtitle: (hero.subtitle || '').split(/\n\s*\n/)[0] || '',
    cta: hero.cta?.label || '',
  });

  const innerPages = [
    { out: 'mujeres-y-cambio-vital.png', content: 'content/mujeres-y-cambio-vital.md' },
    { out: 'terapia-online.png', content: 'content/terapia-online.md' },
    {
      out: 'relaciones-y-no-monogamias.png',
      content: 'content/relaciones-y-no-monogamias.md',
    },
    { out: 'sobremi.png', content: 'content/sobremi.md' },
    { out: 'contacto.png', content: 'content/contacto.md' },
    {
      out: 'servicios/psicologa-feminista.png',
      content: 'content/servicios/psicologa-feminista.md',
    },
    { out: 'aviso-legal.png', content: 'content/aviso-legal.md' },
    { out: 'politica-de-cookies.png', content: 'content/politica-de-cookies.md' },
    {
      out: 'politica-de-privacidad.png',
      content: 'content/politica-de-privacidad.md',
    },
  ];

  for (const page of innerPages) {
    const fm = await readFrontmatter(page.content);
    const hero = fm.hero || {};
    if (hero.title && hero.accent) {
      pages.push({
        out: page.out,
        title1: hero.title,
        title2: hero.accent,
      });
      continue;
    }
    const pageTitle = hero.title || fm.metaTitle || fm.title;
    if (!pageTitle) {
      console.warn(`⚠ skipping ${page.content} — no title in frontmatter`);
      continue;
    }
    pages.push({ out: page.out, title: pageTitle });
  }

  return pages;
}

const pages = await buildPages();
await rm(OUT_DIR, { recursive: true, force: true });
const [photo, decor] = await Promise.all([renderPhoto(), renderDecor()]);
for (const page of pages) {
  await renderCard(page, decor, photo);
}
console.log(`Generated ${pages.length} OG images in public/img/og/`);
