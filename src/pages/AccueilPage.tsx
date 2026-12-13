import heroLabImg from '../assets/images/hero_lab_interior_1797192699884.jpg';
import receptionCareImg from '../assets/images/patient_care_reception_1797192697501.jpg';
import { LabImage } from '../components/LabImage';
import { TRANSLATIONS } from '../i18n/translations';
import type { AnalysisCategory, Language, PageRoute } from '../types';

interface AccueilPageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { category?: AnalysisCategory }) => void;
}

const HERO_IMG = heroLabImg;
const RECEPTION_IMG = receptionCareImg;

export function AccueilPage({ lang, onNavigate }: AccueilPageProps) {
  const dict = TRANSLATIONS[lang];
  const t = dict.home;
  const common = dict.common;
  const categories = dict.analyses.categories;

  return (
    <>
      {/* Hero Section (Responsive Desktop + Mobile layout matching Stitch exports) */}
      <section className="bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-6">
            <div className="inline-flex items-center gap-2 self-start bg-secondary-container text-on-secondary-container px-3 lg:px-4 py-1 lg:py-1.5 rounded-full">
              <span className="material-symbols-outlined text-label-md lg:text-label-lg" aria-hidden="true">
                biotech
              </span>
              <span className="font-label text-label-sm lg:text-label-md md:hidden">
                {t.heroBadgeMobile}
              </span>
              <span className="hidden md:inline font-label text-label-md">
                {t.heroBadge}
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              {t.heroTitle}
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t.heroSubtitle}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 pt-1 lg:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('analyses')}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg px-5 lg:px-6 py-3.5 rounded hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaDiscover}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              {/* Desktop secondary CTA -> Contact page */}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hidden sm:inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg px-6 py-3.5 rounded hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>{t.ctaContact}</span>
              </button>

              {/* Mobile secondary CTA -> Direct call (matching 01_Accueil_Mobile.html) */}
              <a
                href={common.phoneHref}
                className="sm:hidden inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-5 py-3.5 rounded hover:bg-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>{t.ctaCallMobile}</span>
              </a>
            </div>

            {/* Desktop 3 Pillars */}
            <div className="hidden sm:grid grid-cols-3 gap-6 pt-6 border-t border-surface-container">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-primary">{t.pillar1Title}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{t.pillar1Desc}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-primary">{t.pillar2Title}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{t.pillar2Desc}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-primary">{t.pillar3Title}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{t.pillar3Desc}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:bg-surface-container-low lg:p-3 lg:rounded-xl lg:border lg:border-outline-variant">
              <LabImage
                src={HERO_IMG}
                alt={t.heroImgAlt}
                fallbackIcon="biotech"
                fallbackLabel="IMMULAB Blida"
                className="w-full h-48 sm:h-72 lg:h-96 object-cover rounded-lg border border-outline-variant lg:border-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Patient Bar */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6 lg:py-8 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('patients')}
            className="group text-start bg-surface-container-lowest border border-outline-variant rounded-lg p-4 lg:p-5 flex items-center justify-between md:justify-start gap-3 lg:gap-4 hover:border-secondary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-3 lg:gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md lg:text-headline-md" aria-hidden="true">
                  fact_check
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-primary">{t.quickPrepTitle}</h2>
                <p className="font-body text-body-sm text-on-surface-variant md:hidden">
                  {t.quickPrepMobileDesc}
                </p>
                <p className="hidden md:block font-body text-body-sm text-on-surface-variant">
                  {t.quickPrepDesc}
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-secondary md:hidden" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('resultats')}
            className="group text-start bg-surface-container-lowest border border-outline-variant rounded-lg p-4 lg:p-5 flex items-center justify-between md:justify-start gap-3 lg:gap-4 hover:border-secondary transition-colors duration-state-change cursor-pointer"
          >
            <div className="flex items-center gap-3 lg:gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md lg:text-headline-md" aria-hidden="true">
                  shield_person
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="font-title text-title-md text-primary">{t.quickResTitle}</h2>
                <p className="font-body text-body-sm text-on-surface-variant md:hidden">
                  {t.quickResMobileDesc}
                </p>
                <p className="hidden md:block font-body text-body-sm text-on-surface-variant">
                  {t.quickResDesc}
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-secondary md:hidden" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <a
            href={common.phoneHref}
            className="hidden md:flex group bg-surface-container-lowest border border-outline-variant rounded-lg p-5 items-center gap-4 hover:border-secondary transition-colors duration-state-change"
          >
            <div className="w-12 h-12 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                call
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="font-title text-title-md text-primary tabular-nums" dir="ltr">
                {common.phoneDisplay}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">{t.quickCallDesc}</p>
            </div>
          </a>
        </div>
      </section>

      {/* Laboratory Introduction */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <LabImage
              src={RECEPTION_IMG}
              alt={t.receptionImgAlt}
              fallbackIcon="clinical_notes"
              fallbackLabel="IMMULAB"
              className="w-full h-64 lg:h-80 object-cover rounded-lg border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-5">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t.aboutKicker}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary text-balance">
              {t.aboutTitle}
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t.aboutP1}
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              {t.aboutP2}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('immunologie')}
                className="inline-flex items-center gap-2 font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change cursor-pointer"
              >
                <span>{t.aboutLink}</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Categories */}
      <section className="bg-surface-container-low py-10 lg:py-16 border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6 lg:gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 lg:gap-2 max-w-2xl">
              <span className="hidden md:inline font-label text-label-md text-secondary uppercase tracking-wider">
                {t.catKicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
                <span className="md:hidden">{t.mobileCatTitle}</span>
                <span className="hidden md:inline">{t.catTitle}</span>
              </h2>
              <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                <span className="md:hidden">{t.mobileCatNote}</span>
                <span className="hidden md:inline">{t.catNote}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('analyses')}
              className="hidden md:inline-flex items-center gap-2 font-label text-label-lg text-secondary hover:text-primary shrink-0 cursor-pointer"
            >
              <span>{t.catAll}</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 items-stretch">
            {categories.map((cat) => {
              const targetPage: PageRoute = cat.highlighted ? 'immunologie' : 'analyses';
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    onNavigate(targetPage, cat.highlighted ? undefined : { category: cat.id })
                  }
                  className={`group text-start bg-surface-container-lowest rounded-lg p-4 md:p-6 h-full flex flex-col gap-2 md:gap-3 transition-colors duration-state-change cursor-pointer ${
                    cat.highlighted
                      ? 'border border-secondary hover:bg-secondary-container'
                      : 'border border-outline-variant hover:border-secondary'
                  }`}
                >
                  <header className="flex items-center justify-between w-full">
                    <div
                      className={`w-10 h-10 md:w-11 md:h-11 rounded-md flex items-center justify-center transition-colors duration-state-change ${
                        cat.highlighted
                          ? 'bg-secondary-container text-on-secondary-container'
                          : 'bg-surface-container-low text-secondary group-hover:bg-secondary group-hover:text-on-secondary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {cat.icon}
                      </span>
                    </div>
                    <span
                      className={`hidden md:inline-block material-symbols-outlined ${
                        cat.highlighted
                          ? 'text-secondary'
                          : 'text-on-surface-variant group-hover:text-secondary'
                      }`}
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </header>
                  <h3 className="font-title text-title-md text-primary">{cat.name}</h3>
                  <p className="hidden md:block font-body text-body-md text-on-surface-variant">
                    {cat.homeDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Contact Strip */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="bg-primary lg:bg-primary-container text-on-primary rounded-xl p-5 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-2 lg:gap-3">
              <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-primary">
                <span className="md:hidden">{t.mobileLocTitle}</span>
                <span className="hidden md:inline">{t.locTitle}</span>
              </h2>
              <p className="font-body text-body-sm lg:text-body-lg text-on-primary-container max-w-prose">
                {t.locAddr}
              </p>
              <p className="hidden md:block font-body text-body-sm text-on-primary-container">
                {t.locHours}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <a
                href={common.phoneHref}
                className="hidden md:inline-flex items-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-5 py-3 rounded hover:bg-surface-container-lowest hover:text-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums" dir="ltr">
                  {common.phoneDisplay}
                </span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary font-label text-label-lg px-5 py-2.5 lg:py-3 rounded hover:bg-secondary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span className="md:hidden">{t.mobileLocBtn}</span>
                <span className="hidden md:inline">{t.locBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
