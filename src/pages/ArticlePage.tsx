import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Clock, Info } from 'lucide-react';
import { getCategoryBySlug } from '../data/categories';
import { getArticleByRoute, getRelatedArticles } from '../data/articles';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import {
  InteractiveBudgetPlanner,
  InteractiveHolidayChecklist,
  LiveChristmasCountdown,
} from '../components/PlanningInteractiveWidgets';

interface ArticlePageProps {
  categorySlug: string;
  articleSlug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ categorySlug, articleSlug, onNavigate }: ArticlePageProps) {
  const category = getCategoryBySlug(categorySlug);
  const article = getArticleByRoute(categorySlug, articleSlug);

  const related = useMemo(() => (article ? getRelatedArticles(article) : []), [article]);

  if (!category || !article) {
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
    { name: article.title, path: `/${category.slug}/${article.slug}` },
  ];

  const schemas: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedDate,
      dateModified: article.updatedDate,
      author: {
        '@type': 'Organization',
        name: 'The Yuletide Almanac Editorial Desk',
      },
      publisher: {
        '@type': 'Organization',
        name: 'The Yuletide Almanac',
      },
      keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
    },
  ];

  if (article.schemaType === 'Recipe' && article.recipe) {
    schemas.push({
      '@type': 'Recipe',
      name: article.title,
      description: article.metaDescription,
      prepTime: article.recipe.prepTime,
      cookTime: article.recipe.cookTime,
      totalTime: article.recipe.totalTime,
      recipeYield: article.recipe.servings,
      recipeCategory: 'Christmas',
      recipeIngredient: article.recipe.ingredients,
      recipeInstructions: article.recipe.instructions.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        text: step,
      })),
    });
  }

  if (article.faqs.length > 0) {
    schemas.push({
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        canonicalPath={`/${category.slug}/${article.slug}`}
        ogType="article"
        ogImage={article.heroImage}
        breadcrumbs={breadcrumbs}
        schemas={schemas}
      />

      <article className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />

        {/* Article Header */}
        <header className="max-w-3xl space-y-5 pb-8 border-b border-[#E5DDD0]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
            <a
              href={`/${category.slug}`}
              onClick={(e) => handleLink(e, `/${category.slug}`)}
              className="font-semibold text-[#6B1D2F] hover:underline underline-offset-4"
            >
              {category.name}
            </a>
            <span aria-hidden="true">·</span>
            <span>Updated {article.updatedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{article.readingTimeMinutes} min read</span>
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917] leading-[1.12]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">{article.excerpt}</p>

          {article.hasAffiliateDisclosure && (
            <div className="flex items-start gap-2.5 p-3.5 bg-[#F2ECE1] border border-[#E5DDD0] rounded-md text-xs text-[#57534E] leading-relaxed">
              <Info className="w-4 h-4 text-[#143D2B] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Editorial &amp; Affiliate Transparency:</strong> Recommendations are chosen independently for durability and practical value. If you purchase through future partner or Amazon Associates links on this page, The Yuletide Almanac may earn a small commission at zero extra cost to you.{' '}
                <a
                  href="/disclaimer"
                  onClick={(e) => handleLink(e, '/disclaimer')}
                  className="underline text-[#143D2B] hover:text-[#6B1D2F]"
                >
                  Read our full disclosure
                </a>
                .
              </p>
            </div>
          )}
        </header>

        {/* Asymmetric Two-Column Editorial Reading Layout (70% Body / 30% Margin Rail) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 space-y-10">
            <EditorialImage
              src={article.heroImage}
              alt={article.heroImageAlt}
              aspectClass="aspect-[16/10]"
              eager={true}
              caption={article.figureCaption}
            />

            {/* Opening Drop-Cap Paragraph */}
            <div className="max-w-prose">
              <p className="text-base sm:text-[17px] text-[#1C1917] leading-[1.78] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#6B1D2F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                {article.intro}
              </p>
            </div>

            {/* Embedded Interactive Tools for Key Planning Articles */}
            {article.slug === 'christmas-countdown-2026-milestones-and-postal-dates' && (
              <div className="max-w-prose">
                <LiveChristmasCountdown />
              </div>
            )}
            {article.slug === 'master-christmas-checklist-october-to-boxing-day' && (
              <div className="max-w-prose">
                <InteractiveHolidayChecklist />
              </div>
            )}
            {article.slug === 'christmas-budget-planner-and-spending-framework' && (
              <div className="max-w-prose">
                <InteractiveBudgetPlanner />
              </div>
            )}

            {/* Structured H2 / H3 Sections */}
            <div className="max-w-prose space-y-10">
              {article.sections.map((section, idx) => {
                const sectionId = `section-${idx + 1}`;
                return (
                  <section key={sectionId} id={sectionId} className="space-y-4">
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] pt-2">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-base text-[#292524] leading-[1.75]">
                        {para}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pl-5 list-disc marker:text-[#6B1D2F] text-base text-[#292524] leading-relaxed">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {section.calloutTitle && section.calloutText && (
                      <aside className="p-5 bg-[#F2ECE1] border border-[#E5DDD0] rounded-md space-y-1.5 my-4">
                        <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">
                          {section.calloutTitle}
                        </div>
                        <p className="text-sm text-[#1C1917] leading-relaxed">{section.calloutText}</p>
                      </aside>
                    )}
                  </section>
                );
              })}

              {/* Genuine Recipe Block (when schemaType === 'Recipe') */}
              {article.recipe && (
                <section
                  id="recipe-card"
                  aria-label="Printable Recipe"
                  className="bg-white border border-[#E5DDD0] rounded-md p-6 sm:p-8 space-y-6"
                >
                  <div className="pb-4 border-b border-[#E5DDD0] flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">
                        Tested Kitchen Method
                      </div>
                      <h2 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                        Recipe &amp; Preparation Card
                      </h2>
                    </div>
                    <div className="text-xs text-[#57534E] tabular-nums">
                      Yield: <strong className="text-[#1C1917]">{article.recipe.servings}</strong> · Total:{' '}
                      <strong className="text-[#1C1917]">{article.recipe.totalTime.replace('PT', '')}</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-5 space-y-3">
                      <h3 className="font-serif text-lg font-semibold text-[#143D2B]">Ingredients</h3>
                      <ul className="space-y-2 text-sm text-[#292524] leading-relaxed list-disc pl-4 marker:text-[#9A7B3E]">
                        {article.recipe.ingredients.map((ing, i) => (
                          <li key={i}>{ing}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:col-span-7 space-y-3">
                      <h3 className="font-serif text-lg font-semibold text-[#143D2B]">Method</h3>
                      <ol className="space-y-3 text-sm text-[#292524] leading-relaxed list-decimal pl-5 marker:font-semibold marker:text-[#6B1D2F]">
                        {article.recipe.instructions.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </section>
              )}

              {/* Non-Intrusive Display Advertising Readiness Container */}
              <div
                aria-label="Reserved display advertising space"
                className="py-5 px-4 border border-dashed border-[#D6CEBE] bg-[#F2ECE1]/45 rounded-md text-center"
              >
                <span className="text-[11px] uppercase tracking-widest text-[#78716C] block">
                  Display Placement Ready · Reserved 90px Height (Zero CLS) · Google AdSense Compatible
                </span>
              </div>

              {/* Frequently Asked Questions */}
              {article.faqs.length > 0 && (
                <section id="faqs" className="pt-4 border-t border-[#E5DDD0] space-y-5">
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">Frequently Asked Questions</h2>
                  <div className="divide-y divide-[#E5DDD0] border-y border-[#E5DDD0]">
                    {article.faqs.map((faq, idx) => (
                      <div key={idx} className="py-4 space-y-2">
                        <h3 className="font-serif text-lg font-medium text-[#1C1917]">{faq.question}</h3>
                        <p className="text-sm text-[#57534E] leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Authoritative Citations & Sources */}
              {article.sources && article.sources.length > 0 && (
                <section className="pt-4 space-y-2 text-xs text-[#57534E]">
                  <h2 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#1C1917]">
                    Reference Notes
                  </h2>
                  <ul className="space-y-1">
                    {article.sources.map((src, idx) => (
                      <li key={idx}>
                        <strong className="text-[#1C1917]">{src.label}:</strong> {src.note}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          {/* Right Margin Sidebar (30%) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Article Outline Jump Links */}
            <div className="p-5 bg-white border border-[#E5DDD0] rounded-md space-y-3">
              <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">In This Guide</div>
              <nav aria-label="Article table of contents">
                <ul className="space-y-2 text-sm text-[#57534E]">
                  {article.sections.map((sec, idx) => (
                    <li key={idx}>
                      <a
                        href={`#section-${idx + 1}`}
                        className="hover:text-[#143D2B] hover:underline underline-offset-4 block leading-snug"
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  {article.recipe && (
                    <li>
                      <a href="#recipe-card" className="hover:text-[#143D2B] hover:underline underline-offset-4 block">
                        Recipe &amp; Preparation Card
                      </a>
                    </li>
                  )}
                  {article.faqs.length > 0 && (
                    <li>
                      <a href="#faqs" className="hover:text-[#143D2B] hover:underline underline-offset-4 block">
                        Frequently Asked Questions
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            </div>

            {/* Parent Category Link */}
            <div className="p-5 bg-[#F2ECE1] border border-[#E5DDD0] rounded-md space-y-2">
              <div className="text-xs uppercase tracking-widest text-[#143D2B] font-semibold">Parent Desk</div>
              <h3 className="font-serif text-lg font-semibold text-[#1C1917]">{category.name}</h3>
              <p className="text-xs text-[#57534E] leading-relaxed">{category.metaDescription}</p>
              <a
                href={`/${category.slug}`}
                onClick={(e) => handleLink(e, `/${category.slug}`)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B1D2F] hover:underline pt-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All {category.shortName} guides</span>
              </a>
            </div>

            {/* Related Articles Internal Linking */}
            <div className="p-5 bg-white border border-[#E5DDD0] rounded-md space-y-3">
              <div className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Related Reading</div>
              <ul className="divide-y divide-[#E5DDD0]">
                {related.map((rel) => (
                  <li key={rel.id} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={`/${rel.category}/${rel.slug}`}
                      onClick={(e) => handleLink(e, `/${rel.category}/${rel.slug}`)}
                      className="group block space-y-1"
                    >
                      <span className="font-serif text-sm font-medium text-[#1C1917] group-hover:text-[#6B1D2F] transition-colors block leading-snug">
                        {rel.title}
                      </span>
                      <span className="text-xs text-[#57534E] inline-flex items-center gap-1">
                        <span>{rel.readingTimeMinutes} min read</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
