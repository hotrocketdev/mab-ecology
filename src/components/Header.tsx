import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/ecologyData';

export type PageRoute = 'home' | 'services' | 'about' | 'insights';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onRequestQuote: () => void;
}

const NAV_ITEMS: { label: string; page: PageRoute; href: string }[] = [
  { label: 'Home', page: 'home', href: '/' },
  { label: 'Services', page: 'services', href: '/services/' },
  { label: 'About', page: 'about', href: '/about/' },
  { label: 'Insights', page: 'insights', href: '/insights/' },
];

export function Header({ currentPage, onNavigate, onRequestQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    onRequestQuote();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9F8]/95 backdrop-blur-sm border-b border-[#DCE2DC]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element clean wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#141A16] whitespace-nowrap shrink-0 hover:text-[#1B4332] transition-colors"
        >
          {COMPANY_INFO.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A564E]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                  isActive
                    ? 'text-[#141A16] border-[#1B4332] font-semibold'
                    : 'border-transparent hover:text-[#141A16] hover:border-[#1B4332]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleContactClick();
            }}
            className="py-1 whitespace-nowrap shrink-0 border-b border-transparent hover:text-[#141A16] hover:border-[#1B4332] transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleContactClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Quote
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#141A16] hover:bg-[#F1F3F1] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DCE2DC] bg-[#F8F9F8] px-6 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.page);
                  }}
                  className={`py-3 text-base border-b border-[#DCE2DC]/60 ${
                    isActive ? 'font-semibold text-[#1B4332]' : 'font-medium text-[#141A16]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleContactClick();
              }}
              className="py-3 text-base font-medium text-[#141A16]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={handleContactClick}
              className="mt-4 w-full py-3 px-5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#133124] rounded-md transition-colors cursor-pointer"
            >
              Request a Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
