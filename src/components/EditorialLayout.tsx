import React, { useEffect, useMemo, useState } from 'react';
import { Search, X, Menu, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';

interface EditorialLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export function EditorialLayout({ currentPath, onNavigate, children }: EditorialLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [currentPath]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return ARTICLES.filter((a) => a.isFlagship).slice(0, 6);
    }
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.primaryKeyword.toLowerCase().includes(q) ||
        a.secondaryKeywords.some((k) => k.toLowerCase().includes(q)) ||
        a.excerpt.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E5DDD0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#143D2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1D2F]"
          >
            The Yuletide Almanac
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary categories" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]">
            <a
              href="/christmas-decorations"
              onClick={(e) => handleLinkClick(e, '/christmas-decorations')}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D2F] hover:underline underline-offset-4 ${
                currentPath.startsWith('/christmas-decorations') ? 'text-[#6B1D2F] underline' : ''
              }`}
            >
              Decorations
            </a>
            <a
              href="/christmas-gifts"
              onClick={(e) => handleLinkClick(e, '/christmas-gifts')}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D2F] hover:underline underline-offset-4 ${
                currentPath.startsWith('/christmas-gifts') ? 'text-[#6B1D2F] underline' : ''
              }`}
            >
              Gifts
            </a>
            <a
              href="/christmas-food-recipes"
              onClick={(e) => handleLinkClick(e, '/christmas-food-recipes')}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D2F] hover:underline underline-offset-4 ${
                currentPath.startsWith('/christmas-food-recipes') ? 'text-[#6B1D2F] underline' : ''
              }`}
            >
              Recipes
            </a>
            <a
              href="/christmas-activities"
              onClick={(e) => handleLinkClick(e, '/christmas-activities')}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D2F] hover:underline underline-offset-4 ${
                currentPath.startsWith('/christmas-activities') ? 'text-[#6B1D2F] underline' : ''
              }`}
            >
              Activities
            </a>
            <a
              href="/christmas-planning"
              onClick={(e) => handleLinkClick(e, '/christmas-planning')}
              className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D2F] hover:underline underline-offset-4 ${
                currentPath.startsWith('/christmas-planning') ? 'text-[#6B1D2F] underline' : ''
              }`}
            >
              Planning
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guides"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Search Guides</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E5DDD0] bg-white text-[#1C1917] hover:border-[#6B1D2F] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile directory"
            className="lg:hidden border-t border-[#E5DDD0] bg-[#FAF7F2] px-4 py-4 space-y-1"
          >
            {CATEGORIES.map((cat) => (
              <a
                key={cat.slug}
                href={`/${cat.slug}`}
                onClick={(e) => handleLinkClick(e, `/${cat.slug}`)}
                className="flex items-center justify-between py-2.5 px-3 text-sm font-medium text-[#1C1917] hover:bg-[#F2ECE1] rounded-md"
              >
                <span>{cat.name}</span>
                <ArrowRight className="w-4 h-4 text-[#57534E]" />
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-[#E5DDD0] grid grid-cols-2 gap-2 text-xs text-[#57534E]">
              <a href="/sitemap" onClick={(e) => handleLinkClick(e, '/sitemap')} className="py-2 px-3 hover:text-[#6B1D2F]">
                Full Archive
              </a>
              <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="py-2 px-3 hover:text-[#6B1D2F]">
                About Publication
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Editorial Footer */}
      <footer className="bg-[#143D2B] text-[#FAF7F2] border-t border-[#0F2E20] mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-4 space-y-4">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="font-serif text-2xl font-semibold tracking-tight text-[#FAF7F2] inline-block"
              >
                The Yuletide Almanac
              </a>
              <p className="text-sm text-[#E5DDD0]/90 leading-relaxed max-w-sm">
                An independent seasonal publication dedicated to thoughtful Christmas decorating, practical gifting, tested holiday menus, and unhurried gathering across the United States, United Kingdom, Canada, Australia, and New Zealand.
              </p>
              <p className="text-xs text-[#D6CEBE]/80">
                2026–2027 Edition · Written for readers first.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#D6CEBE]">
                Seven Editorial Desks
              </h2>
              <ul className="space-y-2 text-sm text-[#FAF7F2]/90">
                {CATEGORIES.map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`/${cat.slug}`}
                      onClick={(e) => handleLinkClick(e, `/${cat.slug}`)}
                      className="hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#D6CEBE]">
                Publication
              </h2>
              <ul className="space-y-2 text-sm text-[#FAF7F2]/90">
                <li>
                  <a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:underline underline-offset-4">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/editorial-policy" onClick={(e) => handleLinkClick(e, '/editorial-policy')} className="hover:underline underline-offset-4">
                    Editorial Policy
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:underline underline-offset-4">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/sitemap" onClick={(e) => handleLinkClick(e, '/sitemap')} className="hover:underline underline-offset-4">
                    HTML Sitemap
                  </a>
                </li>
                <li>
                  <a href="/privacy-policy" onClick={(e) => handleLinkClick(e, '/privacy-policy')} className="hover:underline underline-offset-4">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="hover:underline underline-offset-4">
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a href="/disclaimer" onClick={(e) => handleLinkClick(e, '/disclaimer')} className="hover:underline underline-offset-4">
                    Affiliate Disclaimer
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#D6CEBE]">
                SEO &amp; Content Blueprint
              </h2>
              <ul className="space-y-2 text-sm text-[#FAF7F2]/90">
                <li>
                  <a
                    href="/seo-architecture/keyword-research"
                    onClick={(e) => handleLinkClick(e, '/seo-architecture/keyword-research')}
                    className="hover:underline underline-offset-4"
                  >
                    Keyword Research Matrix (CSV)
                  </a>
                </li>
                <li>
                  <a
                    href="/seo-architecture/editorial-plan"
                    onClick={(e) => handleLinkClick(e, '/seo-architecture/editorial-plan')}
                    className="hover:underline underline-offset-4"
                  >
                    60-Article Content Plan &amp; Links
                  </a>
                </li>
                <li>
                  <a
                    href="/seo-architecture/technical-seo-audit"
                    onClick={(e) => handleLinkClick(e, '/seo-architecture/technical-seo-audit')}
                    className="hover:underline underline-offset-4"
                  >
                    Technical SEO Audit &amp; Cloudflare Guide
                  </a>
                </li>
              </ul>
              <p className="text-xs text-[#D6CEBE]/75 pt-2 leading-relaxed">
                Static deliverables: <a href="/sitemap.xml" className="underline hover:text-white">sitemap.xml</a> ·{' '}
                <a href="/robots.txt" className="underline hover:text-white">robots.txt</a>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D6CEBE]/80">
            <p>© {new Date().getFullYear()} The Yuletide Almanac. Independent Seasonal Publishing.</p>
            <p>Serving English-speaking readers across US, UK, Canada, Australia &amp; New Zealand.</p>
          </div>
        </div>
      </footer>

      {/* Interactive Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search seasonal guides"
          className="fixed inset-0 z-50 bg-[#1C1917]/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#FAF7F2] border border-[#E5DDD0] rounded-lg shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E5DDD0] bg-white">
              <Search className="w-4 h-4 text-[#57534E] shrink-0" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 60 Christmas guides by topic, recipe, gift, or keyword..."
                className="w-full text-sm bg-transparent text-[#1C1917] placeholder:text-[#78716C] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E5DDD0]">
              <div className="px-4 py-2 text-xs text-[#57534E] bg-[#F2ECE1]/60">
                {query.trim()
                  ? `Showing ${searchResults.length} matching guides`
                  : 'Featured pillar guides across all seven categories'}
              </div>
              {searchResults.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#57534E]">
                  No guides matched “{query}”. Try searching “tree”, “gifts”, “cookies”, “wishes”, or “budget”.
                </div>
              ) : (
                searchResults.map((article) => (
                  <a
                    key={article.id}
                    href={`/${article.category}/${article.slug}`}
                    onClick={(e) => handleLinkClick(e, `/${article.category}/${article.slug}`)}
                    className="block px-5 py-3.5 hover:bg-[#F2ECE1]/80 transition-colors"
                  >
                    <div className="text-xs text-[#6B1D2F] font-medium mb-1">
                      {article.category.replace('christmas-', '').replace('-', ' & ')} · {article.readingTimeMinutes} min read
                    </div>
                    <div className="font-serif text-base font-medium text-[#1C1917]">{article.title}</div>
                    <p className="text-xs text-[#57534E] mt-1 line-clamp-1">{article.excerpt}</p>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
