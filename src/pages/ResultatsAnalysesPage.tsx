import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface ResultatsAnalysesPageProps {
  lang: Language;
}

export function ResultatsAnalysesPage({ lang }: ResultatsAnalysesPageProps) {
  const dict = TRANSLATIONS[lang];
  const t = dict.results;
  const common = dict.common;

  return (
    <div className="py-12">
      <div className="max-w-5xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col gap-3">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            {t.kicker}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary">
            {t.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {t.subtitle}
          </p>
        </div>

        {/* Distinction Banner */}
        <div
          role="alert"
          className="bg-secondary-container text-on-secondary-container border border-secondary rounded-lg p-5 flex items-start gap-4"
        >
          <span
            className="material-symbols-outlined text-secondary text-headline-md shrink-0 mt-0.5"
            aria-hidden="true"
          >
            verified_user
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-title text-title-md text-primary">{t.alertTitle}</span>
            <p className="font-body text-body-md text-on-secondary-container text-pretty">
              {t.alertBody}
            </p>
          </div>
        </div>

        {/* Integration Placeholder Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start bg-surface-container-low text-primary px-3 py-1 rounded-full">
              <span className="material-symbols-outlined text-label-lg text-secondary" aria-hidden="true">
                link
              </span>
              <span className="font-label text-label-md">{t.badgeLabel}</span>
            </div>
            <h2 className="font-headline text-headline-md text-primary">{t.cardTitle}</h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {t.cardBody}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex items-center justify-center gap-2 bg-surface-container-high text-on-surface-variant font-label text-label-lg px-4 sm:px-6 py-3 rounded cursor-not-allowed whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  lock
                </span>
                <span>{t.btnPending}</span>
              </button>

              <a
                href={common.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary border border-outline-variant font-label text-label-lg px-4 sm:px-6 py-3 rounded hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>{t.btnCall}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-4 bg-surface-container-low rounded-lg p-6 flex flex-col gap-3 border border-outline-variant">
            <span className="material-symbols-outlined text-secondary text-headline-lg" aria-hidden="true">
              shield_lock
            </span>
            <h3 className="font-title text-title-md text-primary">{t.sideTitle}</h3>
            <p className="font-body text-body-sm text-on-surface-variant">{t.sideBody}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
