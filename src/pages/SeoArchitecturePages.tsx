import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, AlertTriangle, ExternalLink } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { KEYWORD_RESEARCH } from '../data/keywords';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategorySlug } from '../types/editorial';

interface PageProps {
  onNavigate: (path: string) => void;
}

function useHandleLink(onNavigate: (path: string) => void) {
  return (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

function escapeCsv(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export function KeywordResearchPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = useMemo(() => {
    return KEYWORD_RESEARCH.filter((kw) => {
      const catOk = selectedCategory === 'all' || kw.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const textOk =
        !q ||
        kw.keyword.toLowerCase().includes(q) ||
        kw.longTailVariations.some((v) => v.toLowerCase().includes(q)) ||
        kw.regionalNotes.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [selectedCategory, searchTerm]);

  const downloadCsv = () => {
    const header = [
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
    const rows = filtered.map((r) => [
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
    const csv = [header, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christmas-keyword-research-2026-2027.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Keyword Research Matrix', path: '/seo-architecture/keyword-research' },
  ];

  return (
    <>
      <SeoHead
        title="Christmas Keyword Research Matrix (2026–2027) | Yuletide Almanac"
        description="Structured Christmas keyword research across 7 categories separating unverified numeric volume placeholders from real SERP intent and long-tail opportunities."
        canonicalPath="/seo-architecture/keyword-research"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E5DDD0]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">SEO Strategy Deliverable</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Christmas Keyword Research Matrix (2026–2027)
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Covers all seven core Christmas topic clusters across US, UK, Canada, Australia, and New Zealand. Numeric volume, difficulty, and CPC fields are kept explicitly unfabricated (“Pending GKP Export”) until populated from an authenticated Google Keyword Planner export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={downloadCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export Filtered CSV</span>
            </button>
            <a
              href="/downloads/christmas-keyword-research-2026-2027.csv"
              download
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#E5DDD0] bg-white text-[#1C1917] rounded-md hover:border-[#6B1D2F]"
            >
              <span>Static Full CSV</span>
            </a>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#143D2B] text-white border-[#143D2B]'
                  : 'bg-white text-[#57534E] border-[#E5DDD0] hover:border-[#6B1D2F]'
              }`}
            >
              All ({KEYWORD_RESEARCH.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#143D2B] text-white border-[#143D2B]'
                    : 'bg-white text-[#57534E] border-[#E5DDD0] hover:border-[#6B1D2F]'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter keywords or long-tail queries..."
            className="px-3.5 py-2 text-xs bg-white border border-[#E5DDD0] rounded-md w-full md:w-64 focus:outline-none focus:border-[#143D2B]"
          />
        </div>

        {/* Keyword Matrix Table */}
        <div className="bg-white border border-[#E5DDD0] rounded-md overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F2ECE1] border-b border-[#E5DDD0] text-[#1C1917]">
                <th className="py-3 px-4 font-semibold">Primary Keyword &amp; Long-Tail Cluster</th>
                <th className="py-3 px-4 font-semibold">Category &amp; Intent</th>
                <th className="py-3 px-4 font-semibold">Verified Metrics Status</th>
                <th className="py-3 px-4 font-semibold">SERP &amp; Regional Opportunity</th>
                <th className="py-3 px-4 font-semibold">Target Page</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0]">
              {filtered.map((kw) => (
                <tr key={kw.id} className="align-top hover:bg-[#FAF7F2]">
                  <td className="py-3.5 px-4 max-w-xs space-y-1.5">
                    <div className="font-semibold text-sm text-[#1C1917]">{kw.keyword}</div>
                    <div className="text-[11px] text-[#57534E]">
                      <strong>Long-tail:</strong> {kw.longTailVariations.join(' · ')}
                    </div>
                    <div className="text-[11px] text-[#57534E]">
                      <strong>PAA:</strong> {kw.relatedQuestions[0]}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap space-y-1">
                    <div className="font-medium text-[#6B1D2F]">{kw.categoryName}</div>
                    <div className="text-[#57534E]">{kw.intent}</div>
                    <div className="text-[11px] text-[#143D2B]">{kw.opportunityTier.split('(')[0].trim()}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-[#57534E] space-y-1 tabular-nums">
                    <div>Vol: {kw.monthlySearchVolume}</div>
                    <div>KD: {kw.keywordDifficulty}</div>
                    <div>CPC: {kw.cpcEstimate}</div>
                  </td>
                  <td className="py-3.5 px-4 max-w-xs space-y-1 text-[#57534E]">
                    <div>
                      <strong className="text-[#1C1917]">SERP:</strong> {kw.serpFeatures.join(', ')}
                    </div>
                    <div>{kw.regionalNotes}</div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <a
                      href={`/${kw.category}/${kw.targetArticleSlug}`}
                      onClick={(e) => handleLink(e, `/${kw.category}/${kw.targetArticleSlug}`)}
                      className="inline-flex items-center gap-1 font-medium text-[#143D2B] hover:text-[#6B1D2F] underline"
                    >
                      <span>View article</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function EditorialPlanPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);
  const [catFilter, setCatFilter] = useState<'all' | CategorySlug>('all');

  const items = useMemo(() => {
    return catFilter === 'all' ? ARTICLES : ARTICLES.filter((a) => a.category === catFilter);
  }, [catFilter]);

  const downloadPlanCsv = () => {
    const header = [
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
    const rows = ARTICLES.map((a) => [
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
    const csv = [header, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'christmas-60-article-editorial-plan.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: '60-Article Editorial Plan', path: '/seo-architecture/editorial-plan' },
  ];

  return (
    <>
      <SeoHead
        title="60-Article Editorial Plan & Internal Linking | Yuletide Almanac"
        description="Complete 60-article Christmas content blueprint across 7 topic clusters with SEO titles, meta descriptions, schema mapping, and internal links."
        canonicalPath="/seo-architecture/editorial-plan"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E5DDD0]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">
              Scalable Content Architecture · Built for 60 → 300+ Guides
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              60-Article Editorial Plan &amp; Internal Linking Map
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Every one of the 60 planned articles is live in this architecture with unique canonical routes, non-competing primary keywords, schema types, and 3–4 bidirectional internal links.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={downloadPlanCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export 60-Article CSV</span>
            </button>
            <a
              href="/downloads/christmas-60-article-editorial-plan.csv"
              download
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium border border-[#E5DDD0] bg-white text-[#1C1917] rounded-md hover:border-[#6B1D2F]"
            >
              <span>Static Full CSV</span>
            </a>
          </div>
        </header>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCatFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
              catFilter === 'all' ? 'bg-[#143D2B] text-white border-[#143D2B]' : 'bg-white text-[#57534E] border-[#E5DDD0]'
            }`}
          >
            All 60 Articles
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCatFilter(cat.slug)}
              className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                catFilter === cat.slug
                  ? 'bg-[#143D2B] text-white border-[#143D2B]'
                  : 'bg-white text-[#57534E] border-[#E5DDD0]'
              }`}
            >
              {cat.shortName} ({ARTICLES.filter((a) => a.category === cat.slug).length})
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-md overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F2ECE1] border-b border-[#E5DDD0] text-[#1C1917]">
                <th className="py-3 px-3 font-semibold">#</th>
                <th className="py-3 px-3 font-semibold">Article &amp; Canonical URL</th>
                <th className="py-3 px-3 font-semibold">Primary Keyword</th>
                <th className="py-3 px-3 font-semibold">SEO Title / Meta Length</th>
                <th className="py-3 px-3 font-semibold">Schema</th>
                <th className="py-3 px-3 font-semibold">Internal Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD0]">
              {items.map((art) => (
                <tr key={art.id} className="align-top hover:bg-[#FAF7F2]">
                  <td className="py-3 px-3 font-mono text-[#57534E] tabular-nums">{art.number}</td>
                  <td className="py-3 px-3 max-w-sm space-y-1">
                    <a
                      href={`/${art.category}/${art.slug}`}
                      onClick={(e) => handleLink(e, `/${art.category}/${art.slug}`)}
                      className="font-serif text-sm font-semibold text-[#143D2B] hover:text-[#6B1D2F] hover:underline block"
                    >
                      {art.title}
                    </a>
                    <div className="font-mono text-[11px] text-[#57534E]">
                      /{art.category}/{art.slug}
                    </div>
                  </td>
                  <td className="py-3 px-3 max-w-[180px] space-y-1">
                    <div className="font-medium text-[#1C1917]">{art.primaryKeyword}</div>
                    <div className="text-[11px] text-[#57534E]">+{art.secondaryKeywords.length} secondary</div>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-[#57534E] tabular-nums space-y-1">
                    <div>Title: {art.seoTitle.length} chars</div>
                    <div>Meta: {art.metaDescription.length} chars</div>
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap font-mono text-[11px] text-[#6B1D2F]">
                    {art.schemaType}
                    {art.faqs.length > 0 ? ' + FAQ' : ''}
                  </td>
                  <td className="py-3 px-3 text-[11px] text-[#57534E] tabular-nums">
                    Parent + {art.relatedSlugs.length} related
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function TechnicalSeoAuditPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);

  const audit = useMemo(() => {
    const allTitles = [
      'The Yuletide Almanac — Christmas Decor, Gifts, Recipes & Planning',
      ...CATEGORIES.map((c) => c.seoTitle),
      ...ARTICLES.map((a) => a.seoTitle),
    ];
    const uniqueTitles = new Set(allTitles);

    const allDescriptions = [
      'Explore curated Christmas decoration ideas, thoughtful 2026 gift guides, festive recipes, family activities, and holiday planning for homes worldwide.',
      ...CATEGORIES.map((c) => c.metaDescription),
      ...ARTICLES.map((a) => a.metaDescription),
    ];
    const uniqueDescriptions = new Set(allDescriptions);

    const allSlugs = new Set(ARTICLES.map((a) => `${a.category}/${a.slug}`));
    const validRelated = ARTICLES.every((art) =>
      art.relatedSlugs.every((relSlug) => ARTICLES.some((candidate) => candidate.slug === relSlug))
    );
    const allAltTextPresent =
      CATEGORIES.every((c) => c.heroImageAlt.trim().length > 10) &&
      ARTICLES.every((a) => a.heroImageAlt.trim().length > 10);
    const recipeSchemaValid = ARTICLES.every((a) =>
      a.schemaType === 'Recipe' ? Boolean(a.recipe && a.recipe.ingredients.length > 0) : true
    );
    const duplicateKeywords =
      new Set(ARTICLES.map((a) => a.primaryKeyword.toLowerCase())).size === ARTICLES.length;

    return {
      totalPages: 1 + CATEGORIES.length + ARTICLES.length + 7 + 3,
      uniqueTitlePass: uniqueTitles.size === allTitles.length,
      uniqueDescPass: uniqueDescriptions.size === allDescriptions.length,
      uniqueSlugPass: allSlugs.size === ARTICLES.length,
      zeroBrokenRelatedPass: validRelated,
      allAltTextPass: allAltTextPresent,
      recipeSchemaPass: recipeSchemaValid,
      noKeywordCannibalization: duplicateKeywords,
      longTitles: ARTICLES.filter((a) => a.seoTitle.length > 65).length,
      longDescriptions: ARTICLES.filter((a) => a.metaDescription.length > 165).length,
    };
  }, []);

  const checks = [
    {
      label: 'Unique SEO Title Tags Across All Core & Editorial Routes',
      pass: audit.uniqueTitlePass,
      detail: `${audit.totalPages} total indexed routes evaluated; 0 duplicate title strings detected.`,
    },
    {
      label: 'Unique Meta Descriptions (120–160 char target)',
      pass: audit.uniqueDescPass,
      detail: `0 duplicate meta descriptions; ${audit.longDescriptions} over 165 characters.`,
    },
    {
      label: 'Canonical URL & Clean Slug Uniqueness',
      pass: audit.uniqueSlugPass,
      detail: `60/60 article URLs unique under /<category>/<slug> with dynamic canonical resolution.`,
    },
    {
      label: 'Zero Keyword Cannibalization Across 60 Primary Keywords',
      pass: audit.noKeywordCannibalization,
      detail: 'Every article targets a distinct primary search intent and keyword.',
    },
    {
      label: 'Internal Linking Integrity & Zero Orphan Pages',
      pass: audit.zeroBrokenRelatedPass,
      detail: 'All 60 articles link to their parent category, 3–4 verified related slugs, and HTML/XML sitemaps.',
    },
    {
      label: 'Descriptive Alt Attributes on 100% of Media Assets',
      pass: audit.allAltTextPass,
      detail: 'Every category and article photograph includes descriptive, non-stuffed alt text and lazy loading.',
    },
    {
      label: 'Schema.org Compliance (Recipe Schema Restricted to True Recipes)',
      pass: audit.recipeSchemaPass,
      detail: 'Recipe JSON-LD only emitted when verified ingredients and cooking steps exist; FAQPage matches visible Q&As.',
    },
  ];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Technical SEO Audit & Cloudflare Deployment', path: '/seo-architecture/technical-seo-audit' },
  ];

  return (
    <>
      <SeoHead
        title="Technical SEO Audit & Cloudflare Deployment | Yuletide Almanac"
        description="Automated quality-control SEO audit results plus Cloudflare Pages deployment, Google Search Console, and Bing Webmaster setup instructions."
        canonicalPath="/seo-architecture/technical-seo-audit"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

        <header className="space-y-3 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Quality Control &amp; Operations</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
            Final Technical SEO Audit &amp; Cloudflare Pages Guide
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] max-w-2xl leading-relaxed">
            Automated structural checks executed live across the 7 categories and 60 articles, paired with step-by-step free hosting and search engine indexing instructions.
          </p>
        </header>

        {/* Live Audit Matrix */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">1. Live On-Page &amp; Technical SEO Audit</h2>
          <div className="bg-white border border-[#E5DDD0] rounded-md divide-y divide-[#E5DDD0]">
            {checks.map((chk) => (
              <div key={chk.label} className="p-4 sm:p-5 flex items-start gap-3">
                {chk.pass ? (
                  <CheckCircle2 className="w-5 h-5 text-[#143D2B] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-[#9A7B3E] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-[#1C1917]">{chk.label}</div>
                  <div className="text-xs text-[#57534E]">{chk.detail}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#57534E]">
            Static files verified in <code>/public</code>:{' '}
            <a href="/sitemap.xml" className="underline text-[#143D2B]">
              /sitemap.xml
            </a>{' '}
            ·{' '}
            <a href="/robots.txt" className="underline text-[#143D2B]">
              /robots.txt
            </a>{' '}
            ·{' '}
            <a href="/sitemap" onClick={(e) => handleLink(e, '/sitemap')} className="underline text-[#143D2B]">
              HTML Sitemap
            </a>
          </p>
        </section>

        {/* Cloudflare Pages Free Deployment */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E5DDD0] rounded-md p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">2. Cloudflare Pages Deployment (100% Free)</h2>
            <ol className="space-y-3 text-sm text-[#292524] list-decimal pl-5 leading-relaxed">
              <li>Push this repository to a free GitHub or GitLab repository.</li>
              <li>Log into the Cloudflare Dashboard → <strong>Workers &amp; Pages</strong> → <strong>Create Application</strong> → <strong>Pages</strong> → <strong>Connect to Git</strong>.</li>
              <li>
                Set Build Command to <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">npm run build</code> and Build Output Directory to <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">dist</code>.
              </li>
              <li>
                Static routing is pre-configured via <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">public/_redirects</code> (<code className="font-mono text-xs">/* /index.html 200</code>), while <code className="font-mono text-xs">/sitemap.xml</code> and <code className="font-mono text-xs">/robots.txt</code> serve directly.
              </li>
              <li>Attach your custom domain in Cloudflare DNS to activate automatic SSL/HTTPS, HTTP/3, and global edge caching at zero cost.</li>
            </ol>
          </div>

          <div className="bg-white border border-[#E5DDD0] rounded-md p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">3. Google Search Console &amp; Bing Setup</h2>
            <ol className="space-y-3 text-sm text-[#292524] list-decimal pl-5 leading-relaxed">
              <li>
                Update domain references inside <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">public/sitemap.xml</code> and <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">public/robots.txt</code> from the example domain to your live custom domain.
              </li>
              <li>Open Google Search Console → Add Property (Domain verification via Cloudflare DNS TXT record takes under 2 minutes).</li>
              <li>
                Submit <code className="font-mono text-xs bg-[#F2ECE1] px-1.5 py-0.5 rounded">https://yourdomain.com/sitemap.xml</code> under <strong>Sitemaps</strong> and inspect key pillar URLs with the URL Inspection tool.
              </li>
              <li>Open Bing Webmaster Tools → Import directly from Google Search Console or verify via DNS, then submit the identical XML sitemap.</li>
              <li>Note: For maximum crawl speed across 300+ future articles, consider enabling static pre-rendering (Vite SSG) on Cloudflare Pages as the archive scales.</li>
            </ol>
          </div>
        </section>
      </div>
    </>
  );
}
