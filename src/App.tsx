import { useRouter } from '@/src/hooks/useRouter';
import { contentRepository } from '@/src/services/contentRepository';
import type { CategorySlug } from '@/src/types/content';
import { MonetagAutoScript } from '@/src/components/ads/MonetagAutoScript';
import { Footer } from '@/src/components/Footer';
import { Header } from '@/src/components/Header';
import { AboutPage } from '@/src/pages/AboutPage';
import { ArticlePage } from '@/src/pages/ArticlePage';
import { CategoryPage } from '@/src/pages/CategoryPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { DisclaimerPage } from '@/src/pages/DisclaimerPage';
import { HomePage } from '@/src/pages/HomePage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';
import { PrivacyPolicyPage } from '@/src/pages/PrivacyPolicyPage';

const CATEGORY_PATH_MAP: Record<string, CategorySlug> = {
  '/make-money-online': 'make-money-online',
  '/telegram-earning': 'telegram-earning',
  '/crypto-airdrops': 'crypto-airdrops',
  '/mobile-apps': 'mobile-apps',
  '/online-business': 'online-business',
  '/tutorials': 'tutorials',
};

export default function App() {
  const { pathname, searchQueryParam, navigate } = useRouter();

  const renderPage = () => {
    if (pathname === '/') {
      return <HomePage initialQuery={searchQueryParam} onNavigate={navigate} />;
    }

    const matchedCategory = CATEGORY_PATH_MAP[pathname];
    if (matchedCategory) {
      return <CategoryPage categorySlug={matchedCategory} onNavigate={navigate} />;
    }

    if (pathname.startsWith('/article/')) {
      const slug = pathname.slice('/article/'.length);
      if (contentRepository.getArticleBySlug(slug)) {
        return <ArticlePage slug={slug} onNavigate={navigate} />;
      }
      return <NotFoundPage onNavigate={navigate} />;
    }

    switch (pathname) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/disclaimer':
        return <DisclaimerPage />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <MonetagAutoScript />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header currentPath={pathname} onNavigate={navigate} />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
