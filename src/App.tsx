/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { TRANSLATIONS } from './i18n/translations';
import { AccueilPage } from './pages/AccueilPage';
import { ContactPage } from './pages/ContactPage';
import { ImmunologiePage } from './pages/ImmunologiePage';
import { InformationsPatientsPage } from './pages/InformationsPatientsPage';
import { NosAnalysesPage } from './pages/NosAnalysesPage';
import { ResultatsAnalysesPage } from './pages/ResultatsAnalysesPage';
import type { AnalysisCategory, Language, PageRoute } from './types';

function getPageFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'analyses') return 'analyses';
  if (hash === 'immunologie') return 'immunologie';
  if (hash === 'patients') return 'patients';
  if (hash === 'resultats') return 'resultats';
  if (hash === 'contact') return 'contact';
  return 'accueil';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromHash());
  const [lang, setLang] = useState<Language>('fr');
  const [selectedCategory, setSelectedCategory] = useState<AnalysisCategory>('all');
  const [contactSubject, setContactSubject] = useState<string>('');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const dict = TRANSLATIONS[lang];
    const pageTitleMap: Record<PageRoute, string> = {
      accueil: `${dict.common.navHome} — ${dict.meta.titlePrefix}`,
      analyses: `${dict.common.navAnalyses} — ${dict.meta.titlePrefix}`,
      immunologie: `${dict.common.navImmunology} — ${dict.meta.titlePrefix}`,
      patients: `${dict.common.navPatients} — ${dict.meta.titlePrefix}`,
      resultats: `${dict.common.navResults} — ${dict.meta.titlePrefix}`,
      contact: `${dict.common.navContact} — ${dict.meta.titlePrefix}`,
    };
    document.title = pageTitleMap[currentPage];
  }, [currentPage, lang]);

  const handleNavigate = (
    page: PageRoute,
    options?: { category?: AnalysisCategory; subject?: string },
  ) => {
    if (options?.category !== undefined) {
      setSelectedCategory(options.category);
    } else if (page === 'analyses' && currentPage !== 'analyses') {
      setSelectedCategory('all');
    }

    if (options?.subject !== undefined) {
      setContactSubject(options.subject);
    } else if (page === 'contact' && currentPage !== 'contact') {
      setContactSubject('');
    }

    setCurrentPage(page);
    const targetHash = page === 'accueil' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout
      currentPage={currentPage}
      lang={lang}
      onNavigate={(page) => handleNavigate(page)}
      onChangeLang={setLang}
    >
      {currentPage === 'accueil' && (
        <AccueilPage lang={lang} onNavigate={handleNavigate} />
      )}
      {currentPage === 'analyses' && (
        <NosAnalysesPage
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'immunologie' && (
        <ImmunologiePage lang={lang} onNavigate={handleNavigate} />
      )}
      {currentPage === 'patients' && <InformationsPatientsPage lang={lang} />}
      {currentPage === 'resultats' && <ResultatsAnalysesPage lang={lang} />}
      {currentPage === 'contact' && (
        <ContactPage lang={lang} initialSubject={contactSubject} />
      )}
    </Layout>
  );
}
