export type CategorySlug =
  | 'christmas-decorations'
  | 'christmas-gifts'
  | 'christmas-food-recipes'
  | 'christmas-activities'
  | 'christmas-wishes-quotes'
  | 'christmas-planning'
  | 'christmas-trends';

export type SearchIntent =
  | 'Informational'
  | 'Commercial Investigation'
  | 'Seasonal Inspiration'
  | 'Utility / Planning';

export type OpportunityTier =
  | 'Core Pillar (Competitive — Long-Tail Entry Recommended)'
  | 'High-Intent Seasonal (Medium Competition)'
  | 'Focused Long-Tail Opportunity (Lower Competition)';

export type SchemaKind = 'Article' | 'Recipe' | 'FAQPage' | 'CollectionPage';

export interface KeywordRecord {
  id: string;
  category: CategorySlug;
  categoryName: string;
  keyword: string;
  intent: SearchIntent;
  opportunityTier: OpportunityTier;
  monthlySearchVolume: string; // Kept explicitly honest until GKP export is connected
  keywordDifficulty: string;
  cpcEstimate: string;
  serpFeatures: string[];
  regionalNotes: string;
  longTailVariations: string[];
  relatedQuestions: string[];
  targetArticleSlug: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  intro: string;
  regionalPerspective: string;
  heroImage: string;
  heroImageAlt: string;
  featuredSubtopics: string[];
}

export interface ArticleSection {
  heading: string;
  level?: 'h2' | 'h3';
  paragraphs: string[];
  bullets?: string[];
  calloutTitle?: string;
  calloutText?: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface RecipeData {
  prepTime: string;
  cookTime: string;
  totalTime: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
}

export interface Article {
  id: string;
  number: number; // 1 to 60
  slug: string;
  category: CategorySlug;
  title: string; // H1
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  opportunityTier: OpportunityTier;
  publishedDate: string;
  updatedDate: string;
  readingTimeMinutes: number;
  wordCountTarget: string;
  isFlagship: boolean;
  hasAffiliateDisclosure?: boolean;
  schemaType: SchemaKind;
  heroImage: string;
  heroImageAlt: string;
  figureCaption: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  recipe?: RecipeData;
  faqs: ArticleFaq[];
  relatedSlugs: string[];
  sources?: { label: string; note: string }[];
}
