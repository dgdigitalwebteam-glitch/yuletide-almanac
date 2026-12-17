import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES } from '../src/data/categories';
import { ARTICLES } from '../src/data/articles';
import { KEYWORD_RESEARCH } from '../src/data/keywords';

const BASE_URL = 'https://yuletidealmanac.com';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeCsv(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

// 1. Generate XML Sitemap
const staticTrustRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: '2026-12-02' },
  { path: '/about', priority: '0.5', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/contact', priority: '0.5', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/editorial-policy', priority: '0.5', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/disclaimer', priority: '0.3', changefreq: 'yearly', lastmod: '2026-11-15' },
  { path: '/sitemap', priority: '0.6', changefreq: 'weekly', lastmod: '2026-12-02' },
  { path: '/seo-architecture/keyword-research', priority: '0.4', changefreq: 'monthly', lastmod: '2026-12-02' },
  { path: '/seo-architecture/editorial-plan', priority: '0.4', changefreq: 'monthly', lastmod: '2026-12-02' },
  { path: '/seo-architecture/technical-seo-audit', priority: '0.4', changefreq: 'monthly', lastmod: '2026-12-02' },
];

const categoryRoutes = CATEGORIES.map((c) => ({
  path: `/${c.slug}`,
  priority: '0.9',
  changefreq: 'weekly',
  lastmod: '2026-12-02',
}));

const articleRoutes = ARTICLES.map((a) => ({
  path: `/${a.category}/${a.slug}`,
  priority: a.isFlagship ? '0.85' : '0.8',
  changefreq: 'monthly',
  lastmod: a.updatedDate,
}));

const allUrls = [...staticTrustRoutes, ...categoryRoutes, ...articleRoutes];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(`${BASE_URL}${entry.path === '/' ? '' : entry.path}`)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const publicDir = path.resolve(process.cwd(), 'public');
const downloadsDir = path.join(publicDir, 'downloads');
fs.mkdirSync(downloadsDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. Generate Keyword Research CSV
const kwHeader = [
  'ID',
  'Category',
  'Primary Keyword',
  'Search Intent',
  'Qualitative Opportunity Tier',
  'Monthly Search Volume (Unverified)',
  'Keyword Difficulty (Unverified)',
  'CPC (Unverified)',
  'SERP Features',
  'Regional Demand Notes (US/UK/CA/AU/NZ)',
  'Long-Tail Variations',
  'Related Questions',
  'Target Article URL',
];
const kwRows = KEYWORD_RESEARCH.map((r) => [
  r.id,
  r.categoryName,
  r.keyword,
  r.intent,
  r.opportunityTier,
  r.monthlySearchVolume,
  r.keywordDifficulty,
  r.cpcEstimate,
  r.serpFeatures.join(' | '),
  r.regionalNotes,
  r.longTailVariations.join(' | '),
  r.relatedQuestions.join(' | '),
  `/${r.category}/${r.targetArticleSlug}`,
]);
const kwCsv = [kwHeader, ...kwRows].map((row) => row.map(escapeCsv).join(',')).join('\n');
fs.writeFileSync(path.join(downloadsDir, 'christmas-keyword-research-2026-2027.csv'), kwCsv, 'utf8');

// 3. Generate 60-Article Editorial Plan CSV
const planHeader = [
  'Number',
  'Category',
  'URL Path',
  'H1 Title',
  'Primary Keyword',
  'Secondary Keywords',
  'SEO Title',
  'SEO Title Length',
  'Meta Description',
  'Meta Description Length',
  'Schema Type',
  'Related Internal Links',
];
const planRows = ARTICLES.map((a) => [
  String(a.number),
  a.category,
  `/${a.category}/${a.slug}`,
  a.title,
  a.primaryKeyword,
  a.secondaryKeywords.join(' | '),
  a.seoTitle,
  String(a.seoTitle.length),
  a.metaDescription,
  String(a.metaDescription.length),
  a.schemaType,
  a.relatedSlugs.join(' | '),
]);
const planCsv = [planHeader, ...planRows].map((row) => row.map(escapeCsv).join(',')).join('\n');
fs.writeFileSync(path.join(downloadsDir, 'christmas-60-article-editorial-plan.csv'), planCsv, 'utf8');

// 4. Audit checks
const titles = [
  'The Yuletide Almanac — Christmas Decor, Gifts, Recipes & Planning',
  ...CATEGORIES.map((c) => c.seoTitle),
  ...ARTICLES.map((a) => a.seoTitle),
];
const descriptions = [
  'Explore curated Christmas decoration ideas, thoughtful 2026 gift guides, festive recipes, family activities, and holiday planning for homes worldwide.',
  ...CATEGORIES.map((c) => c.metaDescription),
  ...ARTICLES.map((a) => a.metaDescription),
];

const uniqueTitles = new Set(titles).size === titles.length;
const uniqueDescs = new Set(descriptions).size === descriptions.length;
const uniqueKeywords = new Set(ARTICLES.map((a) => a.primaryKeyword.toLowerCase())).size === ARTICLES.length;
const brokenRelated = ARTICLES.flatMap((a) =>
  a.relatedSlugs.filter((s) => !ARTICLES.some((cand) => cand.slug === s))
);

console.log(
  JSON.stringify(
    {
      sitemapUrlsGenerated: allUrls.length,
      articlesCount: ARTICLES.length,
      categoriesCount: CATEGORIES.length,
      keywordClustersCount: KEYWORD_RESEARCH.length,
      uniqueTitles,
      uniqueDescs,
      uniqueKeywords,
      brokenRelatedCount: brokenRelated.length,
    },
    null,
    2
  )
);
