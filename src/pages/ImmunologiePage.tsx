import immunologyMicroscopeImg from '../assets/images/immunology_microscope_1797192701209.jpg';
import { LabImage } from '../components/LabImage';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, PageRoute } from '../types';

interface ImmunologiePageProps {
  lang: Language;
  onNavigate: (page: PageRoute, options?: { subject?: string }) => void;
}

const IMMUNOLOGY_IMG = immunologyMicroscopeImg;

export function ImmunologiePage({ lang, onNavigate }: ImmunologiePageProps) {
  const dict = TRANSLATIONS[lang];
  const t = dict.immunology;
  const common = dict.common;

  return (
    <>
      {/* Immunology Intro Section */}
      <section className="bg-surface-container-lowest border-b border-outline-variant py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t.kicker}
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
              {t.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t.p1}
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              {t.p2}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg px-6 py-3 rounded hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>{t.ctaInfo}</span>
              </button>
              <a
                href={common.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-6 py-3 rounded hover:bg-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums" dir="ltr">
                  {common.phoneDisplay}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LabImage
              src={IMMUNOLOGY_IMG}
              alt={t.imgAlt}
              fallbackIcon="vaccines"
              fallbackLabel="Pôle Immunologie · IMMULAB"
              className="w-full h-72 lg:h-80 object-cover rounded-lg border border-outline-variant"
            />
          </div>
        </div>
      </section>

      {/* Editable Immunology Services Placeholders */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.servicesTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.servicesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {t.cards.map((card) => (
              <article
                key={card.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {card.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-title text-title-md text-primary">{card.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {card.subtitle}
                      </p>
                    </div>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {card.desc}
                  </p>
                </div>

                <footer className="pt-3 border-t border-surface-container">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', { subject: card.prefillSubject })}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change cursor-pointer"
                  >
                    <span>{card.action}</span>
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
