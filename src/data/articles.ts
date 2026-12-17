import { Article, CategorySlug } from '../types/editorial';
import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export const ARTICLES: Article[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticleByRoute(categorySlug: string, articleSlug: string): Article | undefined {
  return ARTICLES.find((a) => a.category === categorySlug && a.slug === articleSlug);
}

export function getArticlesByCategory(categorySlug: CategorySlug): Article[] {
  return ARTICLES.filter((a) => a.category === categorySlug);
}

export function getRelatedArticles(article: Article): Article[] {
  const mapped = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is Article => Boolean(item && item.slug !== article.slug));

  if (mapped.length >= 3) {
    return mapped.slice(0, 4);
  }

  const sameCategoryFallback = ARTICLES.filter(
    (a) => a.category === article.category && a.slug !== article.slug && !mapped.some((m) => m.slug === a.slug)
  );
  return [...mapped, ...sameCategoryFallback].slice(0, 4);
}
