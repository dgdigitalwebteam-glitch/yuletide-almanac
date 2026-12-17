import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getArticlesByCategory } from '../data/articles';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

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

export function AboutPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <SeoHead
        title="About The Yuletide Almanac — Independent Holiday Editorial"
        description="Learn about The Yuletide Almanac’s editorial mission serving English-speaking households across the US, UK, Canada, Australia, and New Zealand."
        canonicalPath="/about"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-3 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">About the Publication</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">About The Yuletide Almanac</h1>
        </header>
        <div className="max-w-prose space-y-5 text-base text-[#292524] leading-[1.78]">
          <p>
            The Yuletide Almanac is an independent seasonal reference publication built to bring clarity, warmth, and practical craft to Christmas preparation. Rather than chasing fleeting clickbait trends or fabricating product reviews, our editorial desk organizes evergreen advice into seven structured departments: Decorations, Gifts, Food &amp; Recipes, Activities, Wishes &amp; Quotes, Planning, and Seasonal Trends.
          </p>
          <p>
            Because English-speaking readers celebrate Christmas in dramatically different climates and cultural traditions, every major guide addresses regional context across the United States, United Kingdom, Canada, Australia, and New Zealand—pairing winter hearth recipes with summer outdoor entertaining, and offering dual imperial and metric weights throughout our kitchen pages.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-3">Our Guiding Principles</h2>
          <ul className="list-disc pl-5 space-y-2 marker:text-[#6B1D2F]">
            <li>Write for human clarity first—never pad articles with repetitive filler.</li>
            <li>Provide accurate, verifiable safety temperatures, botanical guidance, and literary citations.</li>
            <li>Separate independent editorial recommendations cleanly from affiliate or display advertising disclosures.</li>
          </ul>
          <p className="pt-2">
            Explore our{' '}
            <a href="/editorial-policy" onClick={(e) => handleLink(e, '/editorial-policy')} className="text-[#143D2B] underline hover:text-[#6B1D2F]">
              Editorial Policy
            </a>{' '}
            or browse the{' '}
            <a href="/sitemap" onClick={(e) => handleLink(e, '/sitemap')} className="text-[#143D2B] underline hover:text-[#6B1D2F]">
              complete 60-article archive
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}

export function ContactPage({ onNavigate }: PageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial Correction or Suggestion');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a brief note (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us — The Yuletide Almanac Editorial Desk"
        description="Send editorial feedback, seasonal recipe questions, or correction requests to The Yuletide Almanac team."
        canonicalPath="/contact"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-8">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-3 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Reader Correspondence</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">Contact the Editorial Desk</h1>
          <p className="text-base text-[#57534E] max-w-prose leading-relaxed">
            Have a seasonal question, recipe clarification, or factual correction to share? Reach our editors using the form below. We operate as a remote digital publication and do not maintain a public walk-in mailing office.
          </p>
        </header>

        {submitted ? (
          <div className="p-6 bg-white border border-[#143D2B]/30 rounded-md space-y-3 max-w-xl">
            <div className="flex items-center gap-2 text-[#143D2B] font-semibold">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Note Prepared for Editorial Review</span>
            </div>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Thank you, {name}. Your message regarding <strong>{topic}</strong> has been formatted in this preview session. When deploying on Cloudflare Pages, connect this form action to Cloudflare Workers, Web3Forms, or Formspree to receive direct inbox delivery.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="text-xs font-medium text-[#6B1D2F] underline cursor-pointer"
            >
              Send another note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-xl space-y-5 bg-white p-6 sm:p-8 border border-[#E5DDD0] rounded-md">
            {error && (
              <div role="alert" className="p-3 bg-[#6B1D2F]/10 border border-[#6B1D2F]/30 rounded text-xs text-[#6B1D2F]">
                {error}
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded focus:outline-none focus:border-[#143D2B]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded focus:outline-none focus:border-[#143D2B]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Subject
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded focus:outline-none focus:border-[#143D2B]"
              >
                <option>Editorial Correction or Suggestion</option>
                <option>Recipe Measurement Question</option>
                <option>Advertising &amp; Partnership Inquiry</option>
                <option>Privacy or Legal Request</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E5DDD0] rounded focus:outline-none focus:border-[#143D2B]"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors cursor-pointer"
            >
              Send Correspondence
            </button>
          </form>
        )}
      </div>
    </>
  );
}

export function PrivacyPolicyPage({ onNavigate }: PageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy — The Yuletide Almanac"
        description="Read The Yuletide Almanac Privacy Policy detailing browser storage, analytics, advertising cookies, and international reader rights."
        canonicalPath="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-2 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Legal &amp; Compliance</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">Privacy Policy</h1>
          <p className="text-xs text-[#57534E]">Last Updated: December 2026</p>
        </header>
        <div className="max-w-prose space-y-5 text-sm sm:text-base text-[#292524] leading-[1.75]">
          <p>
            The Yuletide Almanac respects reader privacy across the United States, United Kingdom, Canada, European Economic Area, Australia, and New Zealand. We do not require user accounts to read articles or use interactive holiday planning tools.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">1. Browser Local Storage</h2>
          <p>
            Our interactive Holiday Preparation Checklist and Holiday Budget Planner store your progress exclusively inside your own browser’s <code>localStorage</code>. That data never leaves your device unless you clear site data or export it yourself.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">2. Advertising &amp; Third-Party Cookies</h2>
          <p>
            When display advertising (such as Google AdSense) or aggregate traffic measurement (such as Cloudflare Web Analytics or Google Analytics) is enabled on a live domain, third-party vendors may use cookies or consent signals in accordance with applicable regional laws (GDPR, UK GDPR, CCPA/CPRA). Readers may adjust cookie preferences via browser controls or Google Ad Settings.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">3. Affiliate Links</h2>
          <p>
            Clicking outbound partner links (such as Amazon Associates) may place a standard referral cookie with that retailer solely to attribute qualifying purchases. We receive no personal payment or identity details from retail partners.
          </p>
        </div>
      </div>
    </>
  );
}

export function TermsPage({ onNavigate }: PageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms' },
  ];

  return (
    <>
      <SeoHead
        title="Terms & Conditions — The Yuletide Almanac"
        description="Terms and conditions governing use of articles, recipes, checklists, and downloadable guides on The Yuletide Almanac."
        canonicalPath="/terms"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-2 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Legal &amp; Compliance</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">Terms &amp; Conditions</h1>
          <p className="text-xs text-[#57534E]">Effective: December 2026</p>
        </header>
        <div className="max-w-prose space-y-5 text-sm sm:text-base text-[#292524] leading-[1.75]">
          <p>
            By accessing The Yuletide Almanac, you agree to use our articles, recipes, checklists, and budgeting guides for personal, non-commercial household planning.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">Intellectual Property</h2>
          <p>
            All original editorial text, page layouts, and bespoke planning frameworks are copyright The Yuletide Almanac. Short quotations with clear attribution and direct links back to the source article are welcome. Republishing entire guides without written permission is prohibited.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">Informational Purpose</h2>
          <p>
            All culinary recipes, electrical lighting tips, and financial budgeting examples are provided for general informational guidance. Always follow local electrical safety standards, food allergen precautions, and official carrier shipping deadlines.
          </p>
        </div>
      </div>
    </>
  );
}

export function DisclaimerPage({ onNavigate }: PageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Affiliate & Editorial Disclaimer', path: '/disclaimer' },
  ];

  return (
    <>
      <SeoHead
        title="Affiliate & Safety Disclaimer — The Yuletide Almanac"
        description="Full affiliate marketing disclosure, Amazon Associates notice, and seasonal safety disclaimers for The Yuletide Almanac."
        canonicalPath="/disclaimer"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-2 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Transparency Notice</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">Disclaimer &amp; Affiliate Disclosure</h1>
        </header>
        <div className="max-w-prose space-y-5 text-sm sm:text-base text-[#292524] leading-[1.75]">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">Affiliate &amp; Display Advertising Notice</h2>
          <p>
            The Yuletide Almanac is reader-supported. Our gift guides and seasonal recommendations are prepared to be compatible with affiliate programs such as Amazon Associates and curated retail partners, alongside non-intrusive display advertising such as Google AdSense.
          </p>
          <p>
            When affiliate links are active on gift guides, purchasing an item through a partner link may earn The Yuletide Almanac a modest commission at no additional cost to you. Commercial partnerships never dictate our editorial selections, and we never publish paid-for fake reviews.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">Food, Fire &amp; Outdoor Safety</h2>
          <p>
            Always verify safe internal cooking temperatures with a calibrated food thermometer, keep open flames and beeswax tapers clear of dry evergreens and curtains, and inspect outdoor lighting cords for weather-rating compliance before plugging them in.
          </p>
        </div>
      </div>
    </>
  );
}

export function EditorialPolicyPage({ onNavigate }: PageProps) {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Editorial Policy', path: '/editorial-policy' },
  ];

  return (
    <>
      <SeoHead
        title="Editorial Policy & Sourcing Standards — The Yuletide Almanac"
        description="Read how The Yuletide Almanac researches, fact-checks, and updates seasonal Christmas content annually for global readers."
        canonicalPath="/editorial-policy"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-2 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Standards &amp; Integrity</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">Editorial Policy</h1>
        </header>
        <div className="max-w-prose space-y-5 text-sm sm:text-base text-[#292524] leading-[1.75]">
          <p>
            Every guide published in The Yuletide Almanac is structured around real reader questions rather than keyword repetition. Our editorial standards prohibit fabricated product testing claims, invented author biographies, or exaggerated seasonal promises.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] pt-2">Fact-Checking &amp; Regional Accuracy</h2>
          <ul className="list-disc pl-5 space-y-2 marker:text-[#6B1D2F]">
            <li>
              <strong>Culinary Measurements &amp; Safety:</strong> Recipes list metric grams/milliliters alongside US/Imperial cups and ounces, and follow USDA and UK Food Standards Agency internal cooking guidance.
            </li>
            <li>
              <strong>Literary Quotations:</strong> Classic quotations are cross-checked directly against public-domain source editions before publication.
            </li>
            <li>
              <strong>Annual Seasonal Refresh:</strong> Date-sensitive planning guides, postal cutoff advice, and 2026–2027 trend dispatches undergo review every October.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export function HtmlSitemapPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'HTML Sitemap', path: '/sitemap' },
  ];

  return (
    <>
      <SeoHead
        title="Complete Archive & HTML Sitemap — The Yuletide Almanac"
        description="Browse every category, all 60 Christmas guides, trust pages, and SEO architecture blueprints on The Yuletide Almanac."
        canonicalPath="/sitemap"
        breadcrumbs={breadcrumbs}
      />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <Breadcrumbs items={breadcrumbs} onNavigate={onNavigate} />
        <header className="space-y-3 pb-6 border-b border-[#E5DDD0]">
          <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">Complete Index · Zero Orphan Pages</p>
          <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">HTML Sitemap &amp; 60-Guide Archive</h1>
          <p className="text-sm sm:text-base text-[#57534E] max-w-2xl">
            Every published category, all 60 seasonal guides, institutional pages, and technical SEO blueprints linked cleanly for both readers and search engine crawlers.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => {
            const items = getArticlesByCategory(cat.slug);
            return (
              <section key={cat.slug} className="bg-white border border-[#E5DDD0] rounded-md p-6 space-y-4">
                <div className="pb-3 border-b border-[#E5DDD0] flex items-baseline justify-between gap-2">
                  <a
                    href={`/${cat.slug}`}
                    onClick={(e) => handleLink(e, `/${cat.slug}`)}
                    className="font-serif text-xl font-semibold text-[#143D2B] hover:text-[#6B1D2F] transition-colors"
                  >
                    {cat.name}
                  </a>
                  <span className="text-xs text-[#57534E] tabular-nums">{items.length} guides</span>
                </div>
                <ol className="space-y-2.5 text-sm">
                  {items.map((art) => (
                    <li key={art.id}>
                      <a
                        href={`/${art.category}/${art.slug}`}
                        onClick={(e) => handleLink(e, `/${art.category}/${art.slug}`)}
                        className="text-[#1C1917] hover:text-[#6B1D2F] hover:underline underline-offset-4 leading-snug block"
                      >
                        {art.number}. {art.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}

          <section className="bg-[#F2ECE1] border border-[#E5DDD0] rounded-md p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#143D2B] pb-3 border-b border-[#D6CEBE]">
              Institutional &amp; SEO Blueprints
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-[#6B1D2F] hover:underline block">
                  Homepage
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-[#6B1D2F] hover:underline block">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-[#6B1D2F] hover:underline block">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/editorial-policy" onClick={(e) => handleLink(e, '/editorial-policy')} className="hover:text-[#6B1D2F] hover:underline block">
                  Editorial Policy
                </a>
              </li>
              <li>
                <a href="/privacy-policy" onClick={(e) => handleLink(e, '/privacy-policy')} className="hover:text-[#6B1D2F] hover:underline block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-[#6B1D2F] hover:underline block">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="/disclaimer" onClick={(e) => handleLink(e, '/disclaimer')} className="hover:text-[#6B1D2F] hover:underline block">
                  Affiliate Disclaimer
                </a>
              </li>
              <li className="pt-2 border-t border-[#D6CEBE]">
                <a
                  href="/seo-architecture/keyword-research"
                  onClick={(e) => handleLink(e, '/seo-architecture/keyword-research')}
                  className="font-medium text-[#143D2B] hover:text-[#6B1D2F] inline-flex items-center gap-1"
                >
                  <span>Keyword Research Matrix</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/seo-architecture/editorial-plan"
                  onClick={(e) => handleLink(e, '/seo-architecture/editorial-plan')}
                  className="font-medium text-[#143D2B] hover:text-[#6B1D2F] inline-flex items-center gap-1"
                >
                  <span>60-Article Content Plan &amp; Internal Linking</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/seo-architecture/technical-seo-audit"
                  onClick={(e) => handleLink(e, '/seo-architecture/technical-seo-audit')}
                  className="font-medium text-[#143D2B] hover:text-[#6B1D2F] inline-flex items-center gap-1"
                >
                  <span>Technical SEO Audit &amp; Cloudflare Deployment</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}

export function NotFoundPage({ onNavigate }: PageProps) {
  const handleLink = useHandleLink(onNavigate);

  return (
    <>
      <SeoHead
        title="Page Not Found (404) — The Yuletide Almanac"
        description="The requested seasonal guide could not be found. Browse our seven Christmas categories or return to the homepage."
        canonicalPath="/404"
        noIndex={true}
      />
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
        <p className="text-xs uppercase tracking-widest text-[#6B1D2F] font-semibold">404 — Page Not Found</p>
        <h1 className="font-serif text-4xl font-semibold text-[#1C1917]">
          We Could Not Locate That Seasonal Page
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          The address you entered may have moved or been mistyped. Return to the front page or explore any of our seven Christmas desks below.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="px-5 py-2.5 text-sm font-medium bg-[#143D2B] text-[#FAF7F2] rounded-md hover:bg-[#6B1D2F] transition-colors"
          >
            Return Home
          </a>
          <a
            href="/sitemap"
            onClick={(e) => handleLink(e, '/sitemap')}
            className="px-5 py-2.5 text-sm font-medium border border-[#E5DDD0] bg-white text-[#1C1917] rounded-md hover:border-[#6B1D2F] transition-colors"
          >
            Browse All 60 Guides
          </a>
        </div>
      </div>
    </>
  );
}
