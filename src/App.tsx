/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header, type PageRoute } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LatestInsightsPreview } from './components/LatestInsightsPreview';
import { ProjectsAndTeamSection } from './components/ProjectsAndTeamSection';
import { ServicesSection } from './components/ServicesSection';
import { SurveyCalendarSection } from './components/SurveyCalendarSection';
import { INSIGHTS_ARTICLES } from './data/insightsData';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { ServicesPage } from './pages/ServicesPage';

interface RouteState {
  page: PageRoute;
  insightSlug: string | null;
}

function parsePathname(pathname: string): RouteState {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/services') {
    return { page: 'services', insightSlug: null };
  }
  if (cleaned === '/about') {
    return { page: 'about', insightSlug: null };
  }
  if (cleaned === '/insights') {
    return { page: 'insights', insightSlug: null };
  }
  if (cleaned.startsWith('/insights/')) {
    const slug = cleaned.replace('/insights/', '');
    const exists = INSIGHTS_ARTICLES.some((a) => a.slug === slug);
    return { page: 'insights', insightSlug: exists ? slug : null };
  }
  return { page: 'home', insightSlug: null };
}

function buildPath(page: PageRoute, insightSlug: string | null = null): string {
  if (page === 'services') return '/services/';
  if (page === 'about') return '/about/';
  if (page === 'insights') {
    return insightSlug ? `/insights/${insightSlug}/` : '/insights/';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parsePathname(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedNote, setPreselectedNote] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: 'MAB Environment & Ecology — Ecological Consultancy, North Yorkshire',
      services: 'Ecological Services — MAB Environment & Ecology',
      about: 'About Us — MAB Environment & Ecology',
      insights: 'Insights & Guidance — MAB Environment & Ecology',
    };
    if (route.page === 'insights' && route.insightSlug) {
      const article = INSIGHTS_ARTICLES.find((a) => a.slug === route.insightSlug);
      document.title = article
        ? `${article.title} — MAB Ecology Insights`
        : titles.insights;
    } else {
      document.title = titles[route.page];
    }
  }, [route]);

  const navigateTo = (page: PageRoute, insightSlug: string | null = null) => {
    const nextPath = buildPath(page, insightSlug);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page, insightSlug }, '', nextPath);
    }
    setRoute({ page, insightSlug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateAndScrollToContact = () => {
    if (route.page !== 'home') {
      const nextPath = buildPath('home');
      window.history.pushState({ page: 'home', insightSlug: null }, '', nextPath);
      setRoute({ page: 'home', insightSlug: null });
      window.setTimeout(() => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      scrollToContact();
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setPreselectedNote(
      `We would like a fee proposal and availability for ${serviceTitle} on our site.`
    );
    navigateAndScrollToContact();
  };

  const handleBookSurvey = (speciesName: string) => {
    const matchedService = speciesName.startsWith('Bats')
      ? 'Bat Surveys'
      : speciesName.startsWith('UKHab')
        ? 'Biodiversity Net Gain'
        : 'Protected Species';
    setPreselectedService(matchedService);
    setPreselectedNote(
      `Enquiring about seasonal availability and pricing for: ${speciesName}.`
    );
    navigateAndScrollToContact();
  };

  const handleEnquireFromArticle = (serviceTitle: string, articleTitle: string) => {
    setPreselectedService(serviceTitle);
    setPreselectedNote(
      `Enquiry following your article "${articleTitle}". We would appreciate advice on our site.`
    );
    navigateAndScrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F8] text-[#141A16]">
      <Header
        currentPage={route.page}
        onNavigate={(page) => navigateTo(page)}
        onRequestQuote={navigateAndScrollToContact}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            <HeroSection onRequestQuote={scrollToContact} />
            <ServicesSection
              onSelectServiceForQuote={handleSelectServiceForQuote}
              onViewAllServices={() => navigateTo('services')}
            />
            <SurveyCalendarSection onBookSurvey={handleBookSurvey} />
            <ProjectsAndTeamSection />
            <LatestInsightsPreview
              onOpenArticle={(slug) => navigateTo('insights', slug)}
              onViewAllInsights={() => navigateTo('insights')}
            />
            <ContactSection
              preselectedService={preselectedService}
              preselectedNote={preselectedNote}
            />
          </>
        )}

        {route.page === 'services' && (
          <ServicesPage
            onRequestServiceQuote={handleSelectServiceForQuote}
            onBookSurvey={handleBookSurvey}
            onNavigateContact={navigateAndScrollToContact}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            onNavigateContact={navigateAndScrollToContact}
            onNavigateServices={() => navigateTo('services')}
          />
        )}

        {route.page === 'insights' && (
          <InsightsPage
            activeSlug={route.insightSlug}
            onSelectArticle={(slug) => navigateTo('insights', slug)}
            onEnquireFromArticle={handleEnquireFromArticle}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => navigateTo(page)}
        onRequestQuote={navigateAndScrollToContact}
      />
    </div>
  );
}
