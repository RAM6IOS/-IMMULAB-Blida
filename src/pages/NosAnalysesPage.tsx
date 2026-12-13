import { TRANSLATIONS } from '../i18n/translations';
import type { AnalysisCategory, Language, PageRoute } from '../types';

interface NosAnalysesPageProps {
  lang: Language;
  selectedCategory: AnalysisCategory;
  onSelectCategory: (cat: AnalysisCategory) => void;
  onNavigate: (page: PageRoute, options?: { subject?: string }) => void;
}

export function NosAnalysesPage({
  lang,
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: NosAnalysesPageProps) {
  const t = TRANSLATIONS[lang].analyses;

  const visibleCategories =
    selectedCategory === 'all'
      ? t.categories
      : t.categories.filter((c) => c.id === selectedCategory);

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-10">
        {/* Page Header */}
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            {t.kicker}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
            {t.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {t.subtitle}
          </p>
        </div>

        {/* Important Notice Banner */}
        <div
          role="alert"
          className="bg-secondary-container text-on-secondary-container border border-secondary rounded-lg p-5 flex items-start gap-4"
        >
          <span
            className="material-symbols-outlined text-secondary text-headline-md shrink-0 mt-0.5"
            aria-hidden="true"
          >
            info
          </span>
          <div className="flex-1 flex flex-col gap-1">
            <span className="font-title text-title-md text-primary">{t.alertTitle}</span>
            <p className="font-body text-body-md text-on-secondary-container text-pretty">
              {t.alertBody}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={t.filterLabel}>
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-secondary'
            }`}
          >
            {t.filterAll}
          </button>

          {t.categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-secondary'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Editable Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleCategories.map((cat) => (
            <article
              key={cat.id}
              className={`bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between gap-4 border ${
                cat.highlighted ? 'border-secondary' : 'border-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-secondary uppercase">
                      {cat.name}
                    </span>
                    <h2 className="font-title text-title-md text-primary">{cat.cardTitle}</h2>
                  </div>
                  <span
                    className="material-symbols-outlined text-secondary text-headline-md shrink-0"
                    aria-hidden="true"
                  >
                    {cat.icon}
                  </span>
                </header>

                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {cat.cardDesc}
                </p>

                <div className="bg-surface-container-low rounded p-3 flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary">{cat.prepTitle}</span>
                  <p className="font-body text-body-sm text-on-surface-variant">{cat.prepDesc}</p>
                </div>
              </div>

              <footer className="pt-3 border-t border-surface-container flex items-center justify-between gap-2">
                <span className="font-body text-body-sm text-on-surface-variant">
                  {cat.footerNote}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    cat.highlighted
                      ? onNavigate('immunologie')
                      : onNavigate('contact', { subject: cat.cardTitle })
                  }
                  className="font-label text-label-md text-secondary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {cat.footerAction}
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
