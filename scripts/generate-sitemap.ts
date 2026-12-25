import fs from 'node:fs';
import path from 'node:path';
import { ARTICLES } from '../src/data/articles';
import { CATEGORIES } from '../src/data/categories';
import { DEFAULT_SITE_URL } from '../src/config/site';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
  image?: {
    loc: string;
    title: string;
    caption?: string;
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const baseUrl = DEFAULT_SITE_URL.replace(/\/+$/, '');
const publishedArticles = ARTICLES.filter((a) => a.status === 'published');

const latestArticleDate = publishedArticles.reduce(
  (latest, article) => (article.updatedAt > latest ? article.updatedAt : latest),
  '2026-12-01'
);

const entries: SitemapEntry[] = [
  {
    loc: `${baseUrl}/`,
    lastmod: latestArticleDate,
    changefreq: 'weekly',
    priority: '1.0',
  },
  ...CATEGORIES.map((category) => {
    const categoryArticles = publishedArticles.filter((a) => a.category === category.slug);
    const categoryLatest =
      categoryArticles.reduce(
        (latest, article) => (article.updatedAt > latest ? article.updatedAt : latest),
        ''
      ) || latestArticleDate;
    return {
      loc: `${baseUrl}${category.path}`,
      lastmod: categoryLatest,
      changefreq: 'weekly' as const,
      priority: category.slug === 'tutorials' ? '0.8' : '0.9',
    };
  }),
  {
    loc: `${baseUrl}/about`,
    lastmod: '2026-12-01',
    changefreq: 'monthly',
    priority: '0.5',
  },
  {
    loc: `${baseUrl}/contact`,
    lastmod: '2026-12-01',
    changefreq: 'monthly',
    priority: '0.5',
  },
  {
    loc: `${baseUrl}/privacy-policy`,
    lastmod: '2026-12-20',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    loc: `${baseUrl}/disclaimer`,
    lastmod: '2026-12-20',
    changefreq: 'yearly',
    priority: '0.3',
  },
  ...publishedArticles.map((article) => ({
    loc: `${baseUrl}/article/${article.slug}`,
    lastmod: article.updatedAt,
    changefreq: 'monthly' as const,
    priority: article.featured ? '0.9' : '0.8',
    ...(article.media.type === 'image'
      ? {
          image: {
            loc: `${baseUrl}${article.media.src}`,
            title: article.title,
            caption: article.media.caption,
          },
        }
      : {}),
  })),
];

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries.flatMap((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(entry.loc)}</loc>`,
      `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
    ];
    if (entry.image) {
      lines.push('    <image:image>');
      lines.push(`      <image:loc>${escapeXml(entry.image.loc)}</image:loc>`);
      lines.push(`      <image:title>${escapeXml(entry.image.title)}</image:title>`);
      if (entry.image.caption) {
        lines.push(`      <image:caption>${escapeXml(entry.image.caption)}</image:caption>`);
      }
      lines.push('    </image:image>');
    }
    lines.push('  </url>');
    return lines;
  }),
  '</urlset>',
  '',
];

const outputPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, xmlLines.join('\n'), 'utf8');
console.log(`Generated sitemap with ${entries.length} URLs at ${outputPath}`);
