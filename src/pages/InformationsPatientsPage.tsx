import { useState } from 'react';
import receptionCareImg from '../assets/images/patient_care_reception_1797192697501.jpg';
import { LabImage } from '../components/LabImage';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface InformationsPatientsPageProps {
  lang: Language;
}

const RECEPTION_IMG = receptionCareImg;

export function InformationsPatientsPage({ lang }: InformationsPatientsPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const dict = TRANSLATIONS[lang];
  const t = dict.patients;
  const common = dict.common;

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-12 lg:gap-14">
        {/* Intro with Reception Image */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t.kicker}
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
              {t.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t.subtitle}
            </p>
          </div>
          <div className="lg:col-span-5">
            <LabImage
              src={RECEPTION_IMG}
              alt={t.imgAlt}
              fallbackIcon="fact_check"
              fallbackLabel="Accueil IMMULAB"
              className="w-full h-64 object-cover rounded-lg border border-outline-variant"
            />
          </div>
        </section>

        {/* Three Practical Patient Steps */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {t.steps.map((step) => (
            <article
              key={step.title}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {step.icon}
                </span>
              </div>
              <h2 className="font-title text-title-md text-primary">{step.title}</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {step.desc}
              </p>
            </article>
          ))}
        </section>

        {/* FAQ Accordion */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              {t.faqKicker}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.faqTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.faqSubtitle}</p>
            <div className="pt-2">
              <a
                href={common.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-5 py-3 rounded hover:bg-primary transition-colors duration-state-change whitespace-nowrap"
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

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-3">
              {t.faqItems.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-start flex items-center justify-between gap-4 px-6 py-4 hover:bg-surface-container-low transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="font-title text-title-md text-primary">{item.question}</span>
                      <span
                        className={`material-symbols-outlined text-secondary shrink-0 transition-transform duration-state-change ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 border-t border-surface-container">
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
