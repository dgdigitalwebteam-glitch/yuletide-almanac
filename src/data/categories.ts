import { CategoryMeta } from '../types/editorial';

export const IMAGES = {
  hero: '/src/assets/images/hero_christmas_hearth_1797524243833.jpg',
  decorations: '/src/assets/images/cat_decorations_tree_1797524243934.jpg',
  gifts: '/src/assets/images/cat_gifts_wrapping_1797524244326.jpg',
  food: '/src/assets/images/cat_food_feast_1797524246359.jpg',
  activities: '/src/assets/images/cat_activities_crafts_1797524244119.jpg',
  wishes: '/src/assets/images/cat_wishes_trends_1797524246297.jpg',
};

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'christmas-decorations',
    name: 'Christmas Decorations',
    shortName: 'Decorations',
    seoTitle: 'Christmas Decorations & Styling Guides | Yuletide Almanac',
    metaDescription:
      'Discover timeless Christmas decoration ideas, tree styling guides, outdoor lighting plans, and small-space holiday decor for 2026.',
    h1: 'Christmas Decorations & Seasonal Styling',
    kicker: 'Home & Hearth · Architecture of the Season',
    intro:
      'Thoughtful holiday decorating relies on proportion, tactile materials, and warm illumination rather than clutter. From heirloom-inspired Fraser fir trees and natural cedar garlands to understated apartment vignettes and weather-safe exterior lighting, our decorating guides cover every room and climate.',
    regionalPerspective:
      'Includes adaptations for northern winter interiors in the US, UK, and Canada alongside airy botanical arrangements suited to summer Christmas entertaining in Australia and New Zealand.',
    heroImage: IMAGES.decorations,
    heroImageAlt:
      'Hand-blown burgundy and champagne gold glass Christmas ornaments with velvet ribbon on dark green fir branches',
    featuredSubtopics: [
      'Christmas Tree Decorating',
      'Outdoor Lighting & Wreaths',
      'Living Room & Mantel Styling',
      'Minimalist & Small-Space Decor',
    ],
  },
  {
    slug: 'christmas-gifts',
    name: 'Christmas Gifts',
    shortName: 'Gifts',
    seoTitle: 'Christmas Gift Ideas 2026 & Curated Guides | Yuletide Almanac',
    metaDescription:
      'Browse thoughtful 2026 Christmas gift ideas for her, him, parents, kids, and tight budgets with practical buying advice and wrapping tips.',
    h1: 'Christmas Gift Guides & Thoughtful Curation',
    kicker: 'Gifting & Presentation · Intentional Selection',
    intro:
      'Memorable gifting begins with utility, craft, and personal resonance. Rather than fleeting novelty items, our 2026 gift guides evaluate enduring homeware, books, culinary staples, handmade tokens, and experience-led presents across every budget tier.',
    regionalPerspective:
      'Written for worldwide English-speaking shoppers with sizing, shipping-cutoff awareness, and practical local alternatives across North America, the British Isles, and Australasia.',
    heroImage: IMAGES.gifts,
    heroImageAlt:
      'Cotton-rag Christmas gift parcels tied with forest green velvet ribbon, burgundy wax seals, dried orange slices, and rosemary sprigs',
    featuredSubtopics: [
      'Gift Ideas for 2026',
      'Gifts for Her & Him',
      'Gifts for Parents & Kids',
      'Budget & Experience Gifts',
    ],
  },
  {
    slug: 'christmas-food-recipes',
    name: 'Christmas Food & Recipes',
    shortName: 'Recipes',
    seoTitle: 'Christmas Dinner Recipes, Baking & Menus | Yuletide Almanac',
    metaDescription:
      'Cook classic Christmas dinner menus, make-ahead holiday appetizers, festive cookies, breakfast bakes, and seasonal desserts with clear timelines.',
    h1: 'Christmas Food, Baking & Festive Menus',
    kicker: 'Kitchen & Table · Tested Holiday Fare',
    intro:
      'A calm holiday table depends on advance preparation and reliable culinary technique. Here you will find tested roast timelines, crisp-edged Christmas cookies, make-ahead breakfast strata, and effortless starters designed to keep the cook out of the kitchen once guests arrive.',
    regionalPerspective:
      'Provides dual imperial and metric measurements alongside winter roast menus and chilled seafood or pavlova variations for December summer tables.',
    heroImage: IMAGES.food,
    heroImageAlt:
      'Festive Christmas dinner table set on ivory linen with glazed roast centerpiece, crystal glassware, beeswax tapers, and pear tart',
    featuredSubtopics: [
      'Traditional & Easy Dinners',
      'Christmas Cookie Baking',
      'Christmas Morning Breakfast',
      'Desserts & Appetizers',
    ],
  },
  {
    slug: 'christmas-activities',
    name: 'Christmas Activities',
    shortName: 'Activities',
    seoTitle: 'Christmas Activities, Crafts & Party Games | Yuletide Almanac',
    metaDescription:
      'Plan memorable Christmas activities for families, kids, and adults with low-prep crafts, dinner party games, and seasonal bucket lists.',
    h1: 'Christmas Activities, Crafts & Gatherings',
    kicker: 'Traditions & Gathering · Screen-Free Celebrations',
    intro:
      'The season’s most lasting memories rarely come from rigid schedules—they emerge around kitchen tables, neighborhood light walks, and relaxed parlor games. Explore structured craft tutorials, family-friendly traditions, and witty adult gathering ideas.',
    regionalPerspective:
      'Balances cozy indoor hearth projects with outdoor twilight walks, backyard cricket or picnic traditions, and community giving ideas across English-speaking regions.',
    heroImage: IMAGES.activities,
    heroImageAlt:
      'Family crafting dried orange slice and cinnamon stick garlands on an oak table beside spiced cider mugs and a lit fireplace',
    featuredSubtopics: [
      'Family & Kids Traditions',
      'Adult Party Games',
      'Botanical & Paper Crafts',
      'Seasonal Bucket Lists',
    ],
  },
  {
    slug: 'christmas-wishes-quotes',
    name: 'Christmas Wishes & Quotes',
    shortName: 'Wishes & Quotes',
    seoTitle: 'Merry Christmas Wishes, Messages & Quotes | Yuletide Almanac',
    metaDescription:
      'Find sincere Merry Christmas wishes, thoughtful card messages for family and friends, classic literary quotes, and tasteful social captions.',
    h1: 'Christmas Wishes, Card Messages & Quotes',
    kicker: 'Correspondence & Prose · Words Worth Keeping',
    intro:
      'Finding the right tone for a handwritten card, professional note, or heartfelt family toast can feel surprisingly difficult. Our correspondence archive organizes warm, restrained, humorous, and literary Christmas sentiments by recipient and relationship.',
    regionalPerspective:
      'Includes secular, traditional, and cross-cultural holiday phrasing suitable for cards, workplace notes, and long-distance correspondence worldwide.',
    heroImage: IMAGES.wishes,
    heroImageAlt:
      'Deckled cotton greeting cards, antique brass fountain pen, burgundy sealing wax, and spruce sprig on warm limestone',
    featuredSubtopics: [
      'Merry Christmas Wishes',
      'Messages for Friends & Family',
      'Classic Literary Quotes',
      'Captions & Lighthearted Sayings',
    ],
  },
  {
    slug: 'christmas-planning',
    name: 'Christmas Planning',
    shortName: 'Planning',
    seoTitle: 'Christmas Countdown 2026, Checklists & Planners | Yuletide Almanac',
    metaDescription:
      'Organize Christmas 2026 with a week-by-week holiday checklist, realistic budget planner, shopping tracker, and calm party hosting timeline.',
    h1: 'Christmas Planning, Budgets & Timelines',
    kicker: 'Preparation & Order · Stress-Free Hosting',
    intro:
      'December feels generous when logistics are settled in October and November. Use our week-by-week countdown, printable-style shopping matrices, and realistic holiday budgeting frameworks to eliminate last-minute rushes and overspending.',
    regionalPerspective:
      'Covers international postal cutoffs for North America, the UK, Australia, and New Zealand, plus multi-currency budgeting structures.',
    heroImage: IMAGES.hero,
    heroImageAlt:
      'Warmly lit Christmas living room with trimmed Fraser fir tree and stone mantle prepared for holiday hosting',
    featuredSubtopics: [
      'Christmas Countdown 2026',
      'Master Holiday Checklists',
      'Budget & Shopping Planners',
      'Party Hosting Timelines',
    ],
  },
  {
    slug: 'christmas-trends',
    name: 'Christmas Trends',
    shortName: 'Trends',
    seoTitle: 'Christmas Trends 2026–2027: Colors, Decor & Gifts | Yuletide Almanac',
    metaDescription:
      'Explore 2026–2027 Christmas trends in heritage color palettes, tree styling, home decor materials, and mindful holiday gifting.',
    h1: 'Christmas Trends 2026–2027',
    kicker: 'Seasonal Outlook · Design & Cultural Shifts',
    intro:
      'Each holiday season brings subtle shifts in color palettes, heirloom craftsmanship, entertaining formats, and gifting values. Our 2026–2027 outlook tracks enduring aesthetic movements—such as deep oxblood, forest monochrome, natural beeswax, and experience gifting—while filtering out short-lived fads.',
    regionalPerspective:
      'Synthesizes interior design, culinary, and retail shifts across London, New York, Toronto, Sydney, and Auckland.',
    heroImage: IMAGES.decorations,
    heroImageAlt:
      'Burgundy velvet ribbon, antique gold glass ornaments, and beeswax candlelight illustrating 2026 heritage Christmas trends',
    featuredSubtopics: [
      'Color Palettes 2026–2027',
      'Christmas Tree Styling Shifts',
      'Home Decor Materials',
      'Mindful Gift Movements',
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
