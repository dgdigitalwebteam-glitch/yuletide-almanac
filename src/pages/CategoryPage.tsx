import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getArticlesByCategory } from '../data/articles';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import {
  InteractiveBudgetPlanner,
  InteractiveHolidayChecklist,
  LiveChristmasCountdown,
} from '../components/PlanningInteractiveWidgets';

interface CategoryPageProps {
  categorySlug: string;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ categorySlug, onNavigate }: CategoryPageProps) {
  const category = getCategoryBySlug(categorySlug);
  const [filterMode, setFilterMode] = useState<'all' | 'flagship' | 'guides'>('all');

  const articles = useMemo(() => {
    if (!category) return [];
    const list = getArticlesByCategory(category.slug);
    if (filterMode === 'flagship') return list.filter((a) => a.isFlagship);
    if (filterMode === 'guides') return list.filter((a) => !a.isFlagship);
    return list;
  }, [category, filterMode]);

  if (!category) {
    return null;
  }

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: category.name, path: `/${category.slug}` },
  ];

  const relatedCategories = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 4);

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.metaDescription}
        canonicalPath={`/${category.slug}`}
        ogType="website"
        ogImage={category.heroImage}
        breadcrumbs={breadcrumbs}
        schemas={[
          {
            '@type': 'CollectionPage',
            name: category.h1,
            description: category.metaDescription,
          },
        ]}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

        {/* Category Editorial Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#E5DDD0] items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
            <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">{category.kicker}</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
              {category.h1}
            </h1>
            <p className="text-base text-[#57534E] leading-relaxed max-w-prose">{category.intro}</p>
            <p className="text-xs text-[#57534E] leading-relaxed pt-1 max-w-prose">
              <strong className="text-[#1C1917]">Global Perspective:</strong> {category.regionalPerspective}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#143D2B] font-medium">
              {category.featuredSubtopics.map((topic, i) => (
                <span key={topic}>
                  {i > 0 && <span className="mr-4 text-[#9A7B3E]">·</span>}
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src={category.heroImage}
              alt={category.heroImageAlt}
              aspectClass="aspect-[4/3] lg:h-full"
              eager={true}
            />
          </div>
        </header>

        {/* Interactive Tools specifically featured on the Christmas Planning Hub */}
        {category.slug === 'christmas-planning' && (
          <section className="py-12 border-b border-[#E5DDD0]" aria-label="Interactive Holiday Planning Tools">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Interactive Utilities</p>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                Live Countdown, Checklist &amp; Multi-Currency Budget Planner
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <LiveChristmasCountdown />
              <InteractiveHolidayChecklist />
              <InteractiveBudgetPlanner />
            </div>
          </section>
        )}

        {/* Filter Controls + Article Grid */}
        <section className="py-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              Articles in {category.name} ({articles.length})
            </h2>

            <div className="flex items-center gap-1 p-1 bg-[#F2ECE1] rounded-md border border-[#E5DDD0]">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === 'all' ? 'bg-white text-[#143D2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                All Guides
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('flagship')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === 'flagship' ? 'bg-white text-[#143D2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Pillar Features
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('guides')}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  filterMode === 'guides' ? 'bg-white text-[#143D2B] shadow-xs' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Focused Guides
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group bg-white border border-[#E5DDD0] rounded-md overflow-hidden hover:border-[#6B1D2F] transition-colors flex flex-col"
              >
                <a
                  href={`/${article.category}/${article.slug}`}
                  onClick={(e) => handleLink(e, `/${article.category}/${article.slug}`)}
                  className="flex-1 flex flex-col"
                >
                  <EditorialImage src={article.heroImage} alt={article.heroImageAlt} aspectClass="aspect-[4/3]" />
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-xs text-[#57534E]">
                        <span className="text-[#6B1D2F] font-medium">
                          {article.isFlagship ? 'Pillar Guide' : 'Editorial Guide'}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{article.readingTimeMinutes} min read</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#57534E] leading-relaxed">{article.excerpt}</p>
                    </div>
                    <div className="pt-2 text-xs font-medium text-[#143D2B] inline-flex items-center gap-1">
                      <span>Read full guide</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Contextual Internal Linking to Sibling Categories */}
        <section className="pt-10 border-t border-[#E5DDD0]">
          <h2 className="font-serif text-xl font-semibold text-[#1C1917] mb-5">Continue Exploring Other Desks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((rel) => (
              <a
                key={rel.slug}
                href={`/${rel.slug}`}
                onClick={(e) => handleLink(e, `/${rel.slug}`)}
                className="p-4 bg-[#F2ECE1]/70 border border-[#E5DDD0] rounded-md hover:border-[#6B1D2F] transition-colors block"
              >
                <div className="font-serif text-base font-semibold text-[#1C1917]">{rel.name}</div>
                <p className="text-xs text-[#57534E] mt-1 line-clamp-2">{rel.metaDescription}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
