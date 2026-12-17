import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, IMAGES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { LiveChristmasCountdown } from '../components/PlanningInteractiveWidgets';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leadArticle = ARTICLES.find((a) => a.slug === 'timeless-christmas-decoration-ideas-by-room') ?? ARTICLES[0];
  const secondaryFeatures = [
    ARTICLES.find((a) => a.slug === 'christmas-gift-ideas-2026-enduring-curation'),
    ARTICLES.find((a) => a.slug === 'easy-christmas-dinner-ideas-make-ahead-menu'),
    ARTICLES.find((a) => a.slug === 'christmas-trends-2026-2027-heritage-and-restraint'),
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  const latestDispatches = ARTICLES.filter((a) => !a.isFlagship).slice(0, 8);

  return (
    <>
      <SeoHead
        title="The Yuletide Almanac — Christmas Decor, Gifts, Recipes & Planning"
        description="Explore curated Christmas decoration ideas, thoughtful 2026 gift guides, festive recipes, family activities, and holiday planning for homes worldwide."
        canonicalPath="/"
        ogType="website"
        ogImage={IMAGES.hero}
        schemas={[
          {
            '@type': 'Organization',
            name: 'The Yuletide Almanac',
            url: typeof window !== 'undefined' ? window.location.origin : 'https://yuletidealmanac.com',
            description:
              'Independent Christmas editorial publication serving English-speaking households across the United States, United Kingdom, Canada, Australia, and New Zealand.',
          },
          {
            '@type': 'WebSite',
            name: 'The Yuletide Almanac',
            url: typeof window !== 'undefined' ? window.location.origin : 'https://yuletidealmanac.com',
          },
        ]}
      />

      {/* Hero Section: Asymmetric Split with Dominant Focal Image */}
      <section className="border-b border-[#E5DDD0] bg-[#FAF7F2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-sans uppercase tracking-widest text-[#6B1D2F] font-semibold">
                  2026–2027 Seasonal Edition · US · UK · CA · AU · NZ
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1C1917] leading-[1.1]">
                  A Thoughtful Almanac for the Christmas Season
                </h1>
                <p className="text-base text-[#57534E] leading-relaxed max-w-prose">
                  Practical decorating blueprints, enduring 2026 gift curation, calm make-ahead menus, heartfelt correspondence, and week-by-week holiday planning crafted for English-speaking homes worldwide.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/christmas-decorations"
                  onClick={(e) => handleLink(e, '/christmas-decorations')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Explore Seasonal Guides</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/christmas-planning/master-christmas-checklist-october-to-boxing-day"
                  onClick={(e) => handleLink(e, '/christmas-planning/master-christmas-checklist-october-to-boxing-day')}
                  className="text-sm font-medium text-[#143D2B] hover:text-[#6B1D2F] underline underline-offset-4 whitespace-nowrap py-2"
                >
                  Open Master Checklist
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex">
              <div className="w-full h-full">
                <EditorialImage
                  src={IMAGES.hero}
                  alt="Luxury Christmas living room with Fraser fir tree, antique brass ornaments, velvet burgundy pillows, and fresh mantel greenery"
                  aspectClass="aspect-[16/10] lg:h-full"
                  eager={true}
                />
              </div>
            </div>
          </div>

          {/* 7-Category Directory Strip */}
          <div className="mt-12 pt-8 border-t border-[#E5DDD0]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="font-serif text-lg font-semibold text-[#1C1917]">Seven Editorial Desks</h2>
              <a
                href="/sitemap"
                onClick={(e) => handleLink(e, '/sitemap')}
                className="text-xs font-medium text-[#57534E] hover:text-[#6B1D2F] underline underline-offset-4"
              >
                View all 60 guides
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  onClick={(e) => handleLink(e, `/${cat.slug}`)}
                  className="group p-4 bg-white border border-[#E5DDD0] rounded-md hover:border-[#6B1D2F] transition-colors duration-150 flex flex-col justify-between"
                >
                  <span className="font-serif text-base font-medium text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors">
                    {cat.shortName}
                  </span>
                  <span className="text-xs text-[#57534E] mt-2 inline-flex items-center gap-1">
                    <span>Read desk</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tier 1 & Tier 2: Lead Flagship Story + Secondary Features */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5DDD0] mb-10">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Featured Curations</p>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917] mt-1">
              Essential Guides for Christmas 2026–2027
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md">
            Long-form editorial pillars crafted to answer practical decorating, gifting, culinary, and planning questions without clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Lead Story (1.3x visual salience) */}
          <article className="lg:col-span-7 group">
            <a
              href={`/${leadArticle.category}/${leadArticle.slug}`}
              onClick={(e) => handleLink(e, `/${leadArticle.category}/${leadArticle.slug}`)}
              className="block space-y-4"
            >
              <EditorialImage
                src={leadArticle.heroImage}
                alt={leadArticle.heroImageAlt}
                aspectClass="aspect-[16/10]"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-semibold text-[#6B1D2F]">Christmas Decorations</span>
                <span aria-hidden="true">·</span>
                <span>Flagship Guide</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readingTimeMinutes} min read</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors leading-snug">
                {leadArticle.title}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {leadArticle.excerpt}
              </p>
            </a>
          </article>

          {/* Secondary Features Stack */}
          <div className="lg:col-span-5 divide-y divide-[#E5DDD0] border-t lg:border-t-0 border-[#E5DDD0]">
            {secondaryFeatures.map((article) => (
              <article key={article.id} className="py-6 first:pt-0 last:pb-0 group">
                <a
                  href={`/${article.category}/${article.slug}`}
                  onClick={(e) => handleLink(e, `/${article.category}/${article.slug}`)}
                  className="grid grid-cols-12 gap-4 items-start"
                >
                  <div className="col-span-4">
                    <EditorialImage
                      src={article.heroImage}
                      alt={article.heroImageAlt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="col-span-8 space-y-1.5">
                    <div className="text-xs text-[#57534E]">
                      <span className="text-[#6B1D2F] font-medium">
                        {CATEGORIES.find((c) => c.slug === article.category)?.shortName}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#57534E] line-clamp-2 leading-relaxed">{article.excerpt}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mid-Page Breathing Band: Planning Tools & Seasonal Inspiration */}
      <section className="bg-[#F2ECE1] border-y border-[#E5DDD0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">
                Seasonal Preparation &amp; Calm Timing
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                Plan Ahead for Friday, December 25, 2026
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
                Because Christmas Day 2026 falls on a Friday, households gain a natural three-day holiday weekend. Use our interactive countdown, checkable preparation list, and multi-currency holiday budget framework to finish logistics calmly before mid-December.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-sm font-medium">
                <a
                  href="/christmas-planning"
                  onClick={(e) => handleLink(e, '/christmas-planning')}
                  className="text-[#143D2B] hover:text-[#6B1D2F] underline underline-offset-4"
                >
                  Open Christmas Planning Desk
                </a>
                <a
                  href="/christmas-planning/christmas-budget-planner-and-spending-framework"
                  onClick={(e) => handleLink(e, '/christmas-planning/christmas-budget-planner-and-spending-framework')}
                  className="text-[#143D2B] hover:text-[#6B1D2F] underline underline-offset-4"
                >
                  Holiday Budget Planner
                </a>
                <a
                  href="/christmas-planning/christmas-countdown-2026-milestones-and-postal-dates"
                  onClick={(e) => handleLink(e, '/christmas-planning/christmas-countdown-2026-milestones-and-postal-dates')}
                  className="text-[#143D2B] hover:text-[#6B1D2F] underline underline-offset-4"
                >
                  Postal Cutoff Dates
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LiveChristmasCountdown />
            </div>
          </div>
        </div>
      </section>

      {/* Tier 3: Browse by Department & Recent Dispatches */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Category Visual Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="pb-4 border-b border-[#E5DDD0]">
              <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Explore by Category</p>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                Visual Guides Across Every Tradition
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <a
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  onClick={(e) => handleLink(e, `/${cat.slug}`)}
                  className="group bg-white border border-[#E5DDD0] rounded-md overflow-hidden hover:border-[#6B1D2F] transition-colors flex flex-col"
                >
                  <EditorialImage src={cat.heroImage} alt={cat.heroImageAlt} aspectClass="aspect-[4/3]" />
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-xs text-[#57534E] mt-2 leading-relaxed line-clamp-2">{cat.metaDescription}</p>
                    </div>
                    <span className="text-xs font-medium text-[#143D2B] mt-4 inline-flex items-center gap-1">
                      <span>Browse guides</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Archive Dispatch List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="pb-4 border-b border-[#E5DDD0] flex items-baseline justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Latest Dispatches</p>
                <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">From the Archive</h2>
              </div>
              <a
                href="/sitemap"
                onClick={(e) => handleLink(e, '/sitemap')}
                className="text-xs font-medium text-[#143D2B] hover:text-[#6B1D2F] underline underline-offset-4"
              >
                All 60 Articles
              </a>
            </div>

            <div className="divide-y divide-[#E5DDD0]">
              {latestDispatches.map((article) => (
                <article key={article.id} className="py-4 first:pt-0">
                  <a
                    href={`/${article.category}/${article.slug}`}
                    onClick={(e) => handleLink(e, `/${article.category}/${article.slug}`)}
                    className="group block space-y-1"
                  >
                    <div className="text-xs text-[#57534E]">
                      <span className="text-[#6B1D2F] font-medium">
                        {CATEGORIES.find((c) => c.slug === article.category)?.shortName}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-serif text-base font-medium text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors leading-snug">
                      {article.title}
                    </h3>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
