import { COMPANY_INFO } from '../data/ecologyData';
import { Logo } from './Logo';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onRequestQuote: () => void;
}

export function Footer({ onNavigate, onRequestQuote }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#DCE2DC] py-12 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DCE2DC]">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="MAB Ecology — home"
              className="inline-block rounded-sm transition-opacity hover:opacity-80"
            >
              <Logo className="h-24" />
            </a>
            <p className="mt-2.5 text-sm text-[#4A564E] max-w-sm leading-relaxed">
              Independent ecological consultancy based in Thirsk, North Yorkshire. CIEEM Registered
              Practice advising on planning, biodiversity, and protected species since 2000.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#141A16] mb-3">Navigation</p>
            <ul className="space-y-2 text-sm text-[#4A564E]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/insights/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('insights');
                  }}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Insights &amp; Guidance
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onRequestQuote();
                  }}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  Request a Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#141A16] mb-3">Thirsk Office</p>
            <address className="not-italic text-sm text-[#4A564E] space-y-1.5">
              <p>
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
              </p>
              <p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono tabular-nums text-[#141A16] hover:text-[#1B4332] transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-[#1B4332] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4A564E]">
          <p>
            © {year} {COMPANY_INFO.name}. Registered in England &amp; Wales.
          </p>
          <p>CIEEM Registered Practice · mab-ecology.co.uk</p>
        </div>
      </div>
    </footer>
  );
}
