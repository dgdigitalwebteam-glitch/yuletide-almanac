/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { getCategoryBySlug } from './data/categories';
import { getArticleByRoute } from './data/articles';
import { EditorialLayout } from './components/EditorialLayout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ArticlePage } from './pages/ArticlePage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  EditorialPolicyPage,
  HtmlSitemapPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import {
  EditorialPlanPage,
  KeywordResearchPage,
  TechnicalSeoAuditPage,
} from './pages/SeoArchitecturePages';

function normalizePath(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
  }, [currentPath]);

  const renderRoute = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }

    if (currentPath === '/about') return <AboutPage onNavigate={navigate} />;
    if (currentPath === '/contact') return <ContactPage onNavigate={navigate} />;
    if (currentPath === '/privacy-policy') return <PrivacyPolicyPage onNavigate={navigate} />;
    if (currentPath === '/terms') return <TermsPage onNavigate={navigate} />;
    if (currentPath === '/disclaimer') return <DisclaimerPage onNavigate={navigate} />;
    if (currentPath === '/editorial-policy') return <EditorialPolicyPage onNavigate={navigate} />;
    if (currentPath === '/sitemap') return <HtmlSitemapPage onNavigate={navigate} />;

    if (currentPath === '/seo-architecture/keyword-research') {
      return <KeywordResearchPage onNavigate={navigate} />;
    }
    if (currentPath === '/seo-architecture/editorial-plan') {
      return <EditorialPlanPage onNavigate={navigate} />;
    }
    if (currentPath === '/seo-architecture/technical-seo-audit') {
      return <TechnicalSeoAuditPage onNavigate={navigate} />;
    }

    const segments = currentPath.split('/').filter(Boolean);
    if (segments.length === 1) {
      const cat = getCategoryBySlug(segments[0]);
      if (cat) {
        return <CategoryPage categorySlug={cat.slug} onNavigate={navigate} />;
      }
    }

    if (segments.length === 2) {
      const article = getArticleByRoute(segments[0], segments[1]);
      if (article) {
        return (
          <ArticlePage
            categorySlug={segments[0]}
            articleSlug={segments[1]}
            onNavigate={navigate}
          />
        );
      }
    }

    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <EditorialLayout currentPath={currentPath} onNavigate={navigate}>
      {renderRoute()}
    </EditorialLayout>
  );
}
