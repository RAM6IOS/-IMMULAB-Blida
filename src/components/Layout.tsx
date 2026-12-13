import { useState, type ReactNode } from 'react';
import type { Language, PageRoute } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface LayoutProps {
  currentPage: PageRoute;
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onChangeLang: (lang: Language) => void;
  children: ReactNode;
}

export function Layout({
  currentPage,
  lang,
  onNavigate,
  onChangeLang,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].common;

  const navItems: Array<{ id: PageRoute; label: string }> = [
    { id: 'accueil', label: t.navHome },
    { id: 'analyses', label: t.navAnalyses },
    { id: 'immunologie', label: t.navImmunology },
    { id: 'patients', label: t.navPatients },
    { id: 'resultats', label: t.navResults },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Utility Bar */}
      <div className="bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <span className="hidden md:inline-flex items-center gap-2 font-body text-body-sm text-on-primary-container truncate">
              <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                location_on
              </span>
              <span className="truncate">{t.topAddress}</span>
            </span>
            <a
              href={t.phoneHref}
              className="inline-flex items-center gap-1.5 lg:gap-2 font-label text-label-md text-on-primary hover:text-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums" dir="ltr">
                {t.phoneDisplay}
              </span>
            </a>
          </div>

          <div className="flex items-center gap-1.5 shrink-0" role="group" aria-label="Sélecteur de langue">
            {(
              [
                { code: 'fr', label: 'FR' },
                { code: 'ar', label: 'العربية' },
                { code: 'en', label: 'EN' },
              ] as const
            ).map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-sm md:text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-container ${
                    active
                      ? 'bg-secondary text-on-secondary'
                      : 'text-on-primary-container hover:bg-primary-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3 lg:py-4 flex items-center justify-between gap-4 lg:gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('accueil')}
            className="flex items-center gap-3 text-start shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary rounded-sm"
          >
            <img
              src="/assets/aistudio/download_60d60b13.jpeg"
              alt="Logo IMMULAB"
              className="w-11 h-11 lg:w-12 lg:h-12 object-contain rounded-md bg-white border border-outline-variant p-0.5 shrink-0"
            />
            <span className="flex flex-col">
              <span className="font-headline text-headline-md text-primary tracking-tight leading-none">
                {t.brandName}
              </span>
              <span className="font-body text-body-sm text-secondary whitespace-nowrap">
                {t.brandSub}
              </span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Navigation principale">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-label text-label-lg pb-1 transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                    isActive
                      ? 'text-secondary border-b-2 border-secondary'
                      : 'text-on-surface-variant hover:text-primary border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('resultats')}
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-5 py-2.5 rounded hover:bg-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                lock
              </span>
              <span>{t.ctaResults}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-primary hover:bg-surface-container transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            className="lg:hidden bg-surface-container-lowest border-t border-outline-variant px-4 py-4 flex flex-col gap-1.5"
            aria-label="Menu mobile"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-start px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('resultats')}
              className="sm:hidden mt-2 w-full inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-4 py-3 rounded cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                lock
              </span>
              <span>{t.ctaResults}</span>
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      {/* Desktop & Tablet Footer */}
      <footer className="bg-primary text-on-primary border-t border-primary-container">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/download_60d60b13.jpeg"
                alt="Logo IMMULAB"
                className="w-14 h-14 object-contain rounded-lg bg-white p-1 shrink-0"
              />
              <span className="font-headline text-headline-md text-on-primary">
                {t.brandName}
              </span>
            </div>
            <p className="font-body text-body-sm text-on-primary-container leading-relaxed">
              {t.footerDescLine1}
              <br />
              {t.footerDescLine2}
              <br />
              {t.footerDescLine3}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-on-primary mb-1">
              {t.footerNavTitle}
            </span>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-start font-body text-body-sm text-on-primary-container hover:text-on-primary transition-colors duration-state-change cursor-pointer w-fit"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-on-primary mb-1">
              {t.footerContactTitle}
            </span>
            <p className="font-body text-body-sm text-on-primary-container">{t.footerAddress}</p>
            <a
              href={t.phoneHref}
              className="font-label text-label-md text-secondary-container hover:underline tabular-nums w-fit"
              dir="ltr"
            >
              {t.phoneDisplay}
            </a>
            <p className="font-body text-body-sm text-on-primary-container">{t.footerHours}</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick-Contact Footer Bar (matching 01_Accueil_Mobile.html) */}
      <div className="md:hidden sticky bottom-0 z-20 bg-surface-container-lowest border-t border-outline-variant px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href={t.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-md py-2.5 rounded"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            call
          </span>
          <span>{t.mobileCall}</span>
        </a>
        <button
          type="button"
          onClick={() => handleNavClick('contact')}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-surface-container-low text-primary font-label text-label-md py-2.5 rounded cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            location_on
          </span>
          <span>{t.mobileAddress}</span>
        </button>
      </div>
    </div>
  );
}
