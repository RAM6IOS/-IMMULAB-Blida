import { useEffect, useState, type FormEvent } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface ContactPageProps {
  lang: Language;
  initialSubject?: string;
}

export function ContactPage({ lang, initialSubject = '' }: ContactPageProps) {
  const dict = TRANSLATIONS[lang];
  const t = dict.contact;
  const common = dict.common;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedPhone = phone.trim();
    const cleanedMessage = message.trim();

    if (cleanedName.length < 2 || cleanedPhone.length < 6 || cleanedMessage.length < 3) {
      setErrorMessage(t.validationError);
      setSubmitted(false);
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrorMessage('');
    setSubmitted(false);
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            {t.kicker}
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary">
            {t.title}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Coordinates, Click-to-Call, Directions & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-secondary">{t.labLabel}</span>
                <h2 className="font-headline text-headline-md text-primary">{t.labName}</h2>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-primary">{t.addressLabel}</span>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {t.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5" aria-hidden="true">
                  call
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-primary">{t.phoneLabel}</span>
                  <a
                    href={common.phoneHref}
                    className="font-label text-label-lg text-secondary hover:underline tabular-nums w-fit"
                    dir="ltr"
                  >
                    {common.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary mt-0.5" aria-hidden="true">
                  schedule
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-md text-primary">{t.hoursLabel}</span>
                  <p className="font-body text-body-sm text-on-surface-variant">{t.hoursValue}</p>
                </div>
              </div>

              <a
                href={common.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary font-label text-label-lg px-4 sm:px-6 py-3.5 rounded hover:bg-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums" dir="ltr">
                  {common.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Directions & Google Maps Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-title text-title-md text-primary">{t.directionsTitle}</h3>
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  map
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {t.directionsDesc}
              </p>
              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 flex flex-col items-center justify-center text-center gap-3">
                <span className="material-symbols-outlined text-primary text-headline-lg" aria-hidden="true">
                  pin_drop
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">{t.directionsPin}</p>
                <a
                  href="https://maps.google.com/?q=42+Avenue+Kritli+Mokhetar+Blida+Algeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary font-label text-label-md px-4 py-2.5 rounded hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>{t.directionsBtn}</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-md text-primary">{t.formTitle}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">{t.formSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-primary">{t.fieldNameLabel}</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.fieldNamePlaceholder}
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:ring-2 focus:ring-secondary-container focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-primary">{t.fieldPhoneLabel}</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined text-on-surface-variant absolute start-3.5 pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.fieldPhonePlaceholder}
                      inputMode="tel"
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded ps-11 pe-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:ring-2 focus:ring-secondary-container focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-primary">{t.fieldSubjectLabel}</span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={t.fieldSubjectPlaceholder}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:ring-2 focus:ring-secondary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-primary">{t.fieldMessageLabel}</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.fieldMessagePlaceholder}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-secondary focus:ring-2 focus:ring-secondary-container focus:outline-none"
                />
              </label>

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-error-container text-on-error-container border border-error rounded p-4 font-body text-body-sm"
                >
                  {errorMessage}
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="bg-secondary-container text-on-secondary-container border border-secondary rounded p-4 font-body text-body-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span>{t.formSuccess}</span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-label text-label-md text-primary underline whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    {t.formReset}
                  </button>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg px-6 py-3.5 rounded hover:bg-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  <span>{t.formSubmit}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
