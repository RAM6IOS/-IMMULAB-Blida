import type { AnalysisCategory, Language } from '../types';

export interface CategoryCardTranslation {
  id: Exclude<AnalysisCategory, 'all'>;
  name: string;
  homeDesc: string;
  cardTitle: string;
  cardDesc: string;
  prepTitle: string;
  prepDesc: string;
  footerNote: string;
  footerAction: string;
  icon: string;
  highlighted?: boolean;
}

export interface TranslationDictionary {
  meta: {
    titlePrefix: string;
  };
  common: {
    topAddress: string;
    phoneDisplay: string;
    phoneHref: string;
    brandName: string;
    brandSub: string;
    navHome: string;
    navAnalyses: string;
    navImmunology: string;
    navPatients: string;
    navResults: string;
    navContact: string;
    ctaResults: string;
    openMenu: string;
    closeMenu: string;
    footerDescLine1: string;
    footerDescLine2: string;
    footerDescLine3: string;
    footerNavTitle: string;
    footerContactTitle: string;
    footerAddress: string;
    footerHours: string;
    mobileCall: string;
    mobileAddress: string;
  };
  home: {
    heroBadge: string;
    heroBadgeMobile: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaDiscover: string;
    ctaContact: string;
    ctaCallMobile: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    heroImgAlt: string;
    quickPrepTitle: string;
    quickPrepDesc: string;
    quickPrepMobileDesc: string;
    quickResTitle: string;
    quickResDesc: string;
    quickResMobileDesc: string;
    quickCallDesc: string;
    aboutKicker: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutLink: string;
    receptionImgAlt: string;
    catKicker: string;
    catTitle: string;
    catNote: string;
    catAll: string;
    mobileCatTitle: string;
    mobileCatNote: string;
    locTitle: string;
    locAddr: string;
    locHours: string;
    locBtn: string;
    mobileLocTitle: string;
    mobileLocBtn: string;
  };
  analyses: {
    kicker: string;
    title: string;
    subtitle: string;
    alertTitle: string;
    alertBody: string;
    filterLabel: string;
    filterAll: string;
    categories: CategoryCardTranslation[];
  };
  immunology: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    ctaInfo: string;
    imgAlt: string;
    servicesTitle: string;
    servicesSubtitle: string;
    cards: Array<{
      title: string;
      subtitle: string;
      desc: string;
      icon: string;
      action: string;
      prefillSubject: string;
    }>;
  };
  patients: {
    kicker: string;
    title: string;
    subtitle: string;
    imgAlt: string;
    steps: Array<{
      title: string;
      desc: string;
      icon: string;
    }>;
    faqKicker: string;
    faqTitle: string;
    faqSubtitle: string;
    faqItems: Array<{
      question: string;
      answer: string;
    }>;
  };
  results: {
    kicker: string;
    title: string;
    subtitle: string;
    alertTitle: string;
    alertBody: string;
    badgeLabel: string;
    cardTitle: string;
    cardBody: string;
    btnPending: string;
    btnCall: string;
    sideTitle: string;
    sideBody: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    labLabel: string;
    labName: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    hoursLabel: string;
    hoursValue: string;
    directionsTitle: string;
    directionsDesc: string;
    directionsPin: string;
    directionsBtn: string;
    formTitle: string;
    formSubtitle: string;
    fieldNameLabel: string;
    fieldNamePlaceholder: string;
    fieldPhoneLabel: string;
    fieldPhonePlaceholder: string;
    fieldSubjectLabel: string;
    fieldSubjectPlaceholder: string;
    fieldMessageLabel: string;
    fieldMessagePlaceholder: string;
    formSuccess: string;
    formSubmit: string;
    formReset: string;
    validationError: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  fr: {
    meta: {
      titlePrefix: 'IMMULAB Blida',
    },
    common: {
      topAddress: "42 Avenue Kritli Mokhetar, En face de l'EPH Blida, Blida",
      phoneDisplay: '+213 555 59 98 68',
      phoneHref: 'tel:+213555599868',
      brandName: 'IMMULAB',
      brandSub: 'Dr. OULDALI ép. BELHAMIDI · Blida',
      navHome: 'Accueil',
      navAnalyses: 'Nos Analyses',
      navImmunology: 'Immunologie',
      navPatients: 'Informations Patients',
      navResults: 'Résultats',
      navContact: 'Contact',
      ctaResults: 'Accéder aux résultats',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      footerDescLine1: "Laboratoire d'Analyses Médicales et d'Immunologie",
      footerDescLine2: 'Dr. OULDALI épouse BELHAMIDI',
      footerDescLine3: 'Blida, Algérie',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Coordonnées',
      footerAddress: "42 Avenue Kritli Mokhetar, En face de l'EPH Blida, Blida, Algérie",
      footerHours: 'Horaires : à confirmer auprès du laboratoire.',
      mobileCall: 'Appeler',
      mobileAddress: 'Adresse',
    },
    home: {
      heroBadge: "Laboratoire d'Analyses Médicales et d'Immunologie · Blida",
      heroBadgeMobile: 'Analyses Médicales & Immunologie',
      heroTitle: 'Votre santé mérite une attention précise.',
      heroSubtitle:
        "IMMULAB vous accompagne dans vos démarches d'analyses médicales et d'immunologie.",
      ctaDiscover: 'Découvrir nos analyses',
      ctaContact: 'Contacter le laboratoire',
      ctaCallMobile: 'Appeler le laboratoire',
      pillar1Title: 'Rigueur clinique',
      pillar1Desc: 'Analyses médicales & suivi',
      pillar2Title: 'Pôle Immunologie',
      pillar2Desc: 'Expertise & orientation dédiée',
      pillar3Title: 'Proximité à Blida',
      pillar3Desc: "En face de l'EPH Blida",
      heroImgAlt: 'Espace moderne et lumineux du laboratoire IMMULAB à Blida',
      quickPrepTitle: 'Préparer votre visite',
      quickPrepDesc: 'Accueil, prélèvement et questions fréquentes',
      quickPrepMobileDesc: 'Préparation & FAQ',
      quickResTitle: "Résultats d'analyses",
      quickResDesc: 'Espace sécurisé et modalités de retrait',
      quickResMobileDesc: 'Accès sécurisé & modalités',
      quickCallDesc: 'Appel direct au secrétariat IMMULAB',
      aboutKicker: 'Présentation du laboratoire',
      aboutTitle: 'IMMULAB — Dr. OULDALI épouse BELHAMIDI',
      aboutP1:
        "Situé au cœur de Blida, en face de l'EPH Blida, le laboratoire IMMULAB accueille les patients et les prescripteurs dans un environnement dédié à la précision biologique et à l'écoute attentive.",
      aboutP2:
        "Notre structure associe les analyses de biologie médicale courante à une orientation particulière en immunologie, tout en veillant à la clarté des informations transmises à chaque patient avant et après son prélèvement.",
      aboutLink: "Découvrir notre pôle d'immunologie",
      receptionImgAlt: 'Accueil patient calme et soigné au laboratoire IMMULAB',
      catKicker: "Domaines d'organisation",
      catTitle: "Catégories d'analyses médicales",
      catNote:
        "Catégories organisationnelles proposées à titre indicatif. Contactez le laboratoire pour confirmer la disponibilité d'un examen précis.",
      catAll: 'Voir le répertoire complet',
      mobileCatTitle: "Nos pôles d'analyses",
      mobileCatNote: 'Catégories organisationnelles proposées · Sous réserve de confirmation.',
      locTitle: 'Nous trouver à Blida',
      locAddr: "42 Avenue Kritli Mokhetar, En face de l'EPH Blida, Blida, Algérie.",
      locHours:
        "Horaires d'ouverture : à confirmer directement auprès du secrétariat par téléphone.",
      locBtn: 'Plan & Contact',
      mobileLocTitle: 'Localisation à Blida',
      mobileLocBtn: 'Itinéraire & Contact',
    },
    analyses: {
      kicker: 'Répertoire modélisé',
      title: 'Nos Analyses Médicales',
      subtitle:
        "Consultez l'organisation proposée par pôles biologiques. Chaque fiche est conçue comme un modèle éditable destiné à accueillir la nomenclature officielle confirmée par IMMULAB.",
      alertTitle: 'Catégories organisationnelles proposées',
      alertBody:
        "Les six rubriques ci-dessous constituent une structure de classement proposée et non une liste vérifiée d'examens disponibles. Veuillez contacter le secrétariat au +213 555 59 98 68 pour confirmer un examen spécifique.",
      filterLabel: 'Filtrer par catégorie',
      filterAll: 'Toutes les catégories',
      categories: [
        {
          id: 'biochimie',
          name: 'Biochimie',
          homeDesc:
            'Catégorie dédiée aux bilans biochimiques selon la nomenclature confirmée par le laboratoire.',
          cardTitle: 'Analyse de biochimie (Modèle éditable)',
          cardDesc:
            "Description courte de l'examen biochimique à renseigner selon le catalogue validé par le laboratoire.",
          prepTitle: 'Instructions de préparation',
          prepDesc: 'À compléter lorsque les consignes officielles sont fournies par le laboratoire.',
          footerNote: 'Informations complémentaires sur demande',
          footerAction: 'Vérifier',
          icon: 'science',
        },
        {
          id: 'hematologie',
          name: 'Hématologie',
          homeDesc: "Catégorie dédiée à l'exploration cellulaire sanguine et aux bilans associés.",
          cardTitle: "Analyse d'hématologie (Modèle éditable)",
          cardDesc:
            'Emplacement réservé pour la présentation des examens hématologiques confirmés par IMMULAB.',
          prepTitle: 'Instructions de préparation',
          prepDesc: 'Consignes de prélèvement communiquées officiellement par le secrétariat.',
          footerNote: 'Informations complémentaires sur demande',
          footerAction: 'Vérifier',
          icon: 'hematology',
        },
        {
          id: 'immunologie',
          name: 'Immunologie',
          homeDesc:
            "Pôle d'orientation spécialisé d'IMMULAB : informations, fiches modélisées et contact direct.",
          cardTitle: 'Bilan immunologique (Modèle éditable)',
          cardDesc:
            "Fiche éditable dédiée aux analyses d'immunologie proposées après confirmation du laboratoire.",
          prepTitle: 'Instructions de préparation',
          prepDesc:
            'Selon les indications officielles transmises lors de la prise de rendez-vous ou de contact.',
          footerNote: 'Pôle dédié disponible',
          footerAction: 'Page Immunologie',
          icon: 'vaccines',
          highlighted: true,
        },
        {
          id: 'serologie',
          name: 'Sérologie',
          homeDesc:
            'Catégorie dédiée aux examens sérologiques selon les disponibilités du laboratoire.',
          cardTitle: 'Analyse sérologique (Modèle éditable)',
          cardDesc:
            "Description courte de l'examen sérologique à compléter selon les prestations validées.",
          prepTitle: 'Instructions de préparation',
          prepDesc: 'À renseigner selon les recommandations officielles du laboratoire.',
          footerNote: 'Informations complémentaires sur demande',
          footerAction: 'Vérifier',
          icon: 'biotech',
        },
        {
          id: 'hormonologie',
          name: 'Hormonologie',
          homeDesc:
            'Catégorie dédiée aux dosages hormonaux et consignes de prélèvement associées.',
          cardTitle: 'Dosage hormonal (Modèle éditable)',
          cardDesc:
            'Emplacement modulable pour les dosages hormonaux et leur description patient.',
          prepTitle: 'Instructions de préparation',
          prepDesc:
            'Certains dosages nécessitent un créneau spécifique : à confirmer auprès du laboratoire.',
          footerNote: 'Informations complémentaires sur demande',
          footerAction: 'Vérifier',
          icon: 'monitoring',
        },
        {
          id: 'microbiologie',
          name: 'Microbiologie',
          homeDesc: 'Catégorie dédiée aux examens microbiologiques et conditions de recueil.',
          cardTitle: 'Examen microbiologique (Modèle éditable)',
          cardDesc:
            'Emplacement réservé aux analyses microbiologiques et précisions sur le recueil.',
          prepTitle: 'Instructions de préparation',
          prepDesc: "Modalités de recueil stérile précisées par l'équipe du laboratoire.",
          footerNote: 'Informations complémentaires sur demande',
          footerAction: 'Vérifier',
          icon: 'microbiology',
        },
      ],
    },
    immunology: {
      kicker: 'Pôle dédié · IMMULAB',
      title: "L'immunologie au service de votre parcours de soins.",
      p1: "L'immunologie est la discipline de la biologie médicale qui étudie les mécanismes de défense de l'organisme, les réponses immunitaires et leurs éventuelles variations, en lien étroit avec votre médecin prescripteur.",
      p2: "Cette page présente notre orientation en immunologie de manière informative. Les intitulés d'analyses précis disponibles au laboratoire sont confirmés directement sur demande auprès de notre équipe.",
      ctaInfo: 'Demander une information',
      imgAlt: "Poste d'observation scientifique en immunologie",
      servicesTitle: "Prestations d'immunologie (Modèles éditables)",
      servicesSubtitle:
        "Les blocs ci-dessous sont des emplacements modélisés destinés à recevoir la liste officielle des examens d'immunologie validée par IMMULAB.",
      cards: [
        {
          title: 'Axe immunologique A (À définir)',
          subtitle: 'Modèle éditable',
          desc: "Emplacement réservé à la description d'un groupe d'analyses d'immunologie confirmé par le laboratoire.",
          icon: 'vaccines',
          action: 'Contacter le laboratoire',
          prefillSubject: "Renseignement — Axe immunologique A",
        },
        {
          title: 'Axe immunologique B (À définir)',
          subtitle: 'Modèle éditable',
          desc: "Emplacement réservé à l'information patient et aux modalités de prélèvement associées.",
          icon: 'biotech',
          action: 'Contacter le laboratoire',
          prefillSubject: "Renseignement — Axe immunologique B",
        },
        {
          title: 'Orientation prescripteurs',
          subtitle: 'Échange direct',
          desc: 'Pour toute question sur un bilan immunologique prescrit, notre secrétariat oriente votre demande.',
          icon: 'clinical_notes',
          action: 'Contacter le laboratoire',
          prefillSubject: 'Orientation prescripteur — Bilan immunologique',
        },
      ],
    },
    patients: {
      kicker: 'Guide du patient',
      title: 'Informations Patients',
      subtitle:
        "Retrouvez ici les repères pratiques pour préparer votre venue au laboratoire IMMULAB, comprendre le déroulement de l'accueil et contacter notre équipe avant votre prélèvement.",
      imgAlt: 'Accueil patient au laboratoire IMMULAB',
      steps: [
        {
          title: 'Avant votre visite',
          desc: "Munissez-vous de votre ordonnance médicale si vous en disposez, d'une pièce d'identité et, si utile, de vos comptes rendus d'analyses antérieurs.",
          icon: 'badge',
        },
        {
          title: 'Le prélèvement',
          desc: "À votre arrivée, votre dossier est enregistré au secrétariat avant le prélèvement. Signalez tout traitement en cours ou situation particulière à l'équipe.",
          icon: 'healing',
        },
        {
          title: 'Consignes de préparation',
          desc: 'Les conditions de préparation (jeûne éventuel, horaire ou recueil spécifique) varient selon les analyses prescrites. Contactez-nous pour obtenir la consigne exacte.',
          icon: 'assignment',
        },
      ],
      faqKicker: 'Questions fréquentes',
      faqTitle: 'Réponses aux questions courantes',
      faqSubtitle:
        'Une question sur votre ordonnance ou votre passage ? Appelez directement le secrétariat.',
      faqItems: [
        {
          question: 'Dois-je être à jeun pour toutes les analyses ?',
          answer:
            "Non, toutes les analyses ne nécessitent pas les mêmes conditions de préparation. Afin d'éviter toute erreur de préparation, veuillez contacter le secrétariat du laboratoire avant votre venue avec votre ordonnance.",
        },
        {
          question: 'Quels documents dois-je apporter le jour du prélèvement ?',
          answer:
            "Apportez votre ordonnance médicale, une pièce d'identité et, le cas échéant, vos bilans précédents.",
        },
        {
          question: "Comment puis-je récupérer mes résultats d'analyses ?",
          answer:
            "Les modalités de retrait et l'accès éventuel à une plateforme sécurisée vous sont communiqués lors de votre enregistrement au laboratoire. Consultez également la page Résultats d'Analyses.",
        },
        {
          question: 'Où se situe exactement le laboratoire IMMULAB ?',
          answer:
            "Le laboratoire se trouve au 42 Avenue Kritli Mokhetar, juste en face de l'EPH Blida, à Blida.",
        },
      ],
    },
    results: {
      kicker: 'Service protégé',
      title: "Résultats d'Analyses",
      subtitle:
        "Cette page est dédiée à l'orientation vers le service sécurisé de consultation des résultats biologiques du laboratoire IMMULAB.",
      alertTitle: "Séparation entre site d'information et service patient protégé",
      alertBody:
        "Le site vitrine d'IMMULAB est purement informatif et ne stocke ni n'affiche aucune donnée médicale personnelle. L'accès aux comptes rendus s'effectue uniquement via une plateforme sécurisée dédiée ou directement au laboratoire.",
      badgeLabel: "Emplacement d'intégration sécurisée",
      cardTitle: 'Portail sécurisé de résultats (En attente de lien officiel)',
      cardBody:
        'Cet espace est prévu pour intégrer ou rediriger vers la plateforme sécurisée officielle du laboratoire IMMULAB si celle-ci est fournie et activée par la direction du laboratoire.',
      btnPending: 'Plateforme à configurer',
      btnCall: 'Appeler le secrétariat',
      sideTitle: 'Retrait au laboratoire',
      sideBody:
        "Vous pouvez également retirer vos résultats directement à l'accueil du laboratoire, muni de votre récépissé ou pièce d'identité.",
    },
    contact: {
      kicker: 'Coordonnées & Accès',
      title: 'Contacter IMMULAB',
      subtitle:
        "IMMULAB – Dr OULDALI épouse BELHAMIDI vous accueille à Blida. Appelez directement notre secrétariat ou utilisez le formulaire ci-dessous pour toute demande d'information.",
      labLabel: 'Laboratoire',
      labName: 'IMMULAB – Dr OULDALI épouse BELHAMIDI',
      addressLabel: 'Adresse',
      addressValue: "42 Avenue Kritli Mokhetar, En face de l'EPH Blida, Blida, Algérie",
      phoneLabel: 'Téléphone',
      hoursLabel: "Horaires d'ouverture",
      hoursValue: 'À confirmer directement auprès du laboratoire par téléphone.',
      directionsTitle: 'Itinéraire & Localisation',
      directionsDesc:
        "Repère principal : situé sur l'Avenue Kritli Mokhetar, juste en face de l'EPH Blida.",
      directionsPin: '42 Avenue Kritli Mokhetar · Blida',
      directionsBtn: 'Ouvrir dans Google Maps',
      formTitle: 'Envoyer un message',
      formSubtitle:
        "Pour toute question pratique ou confirmation d'analyse (ne transmettez pas de données médicales sensibles via ce formulaire).",
      fieldNameLabel: 'Nom complet',
      fieldNamePlaceholder: 'Votre nom et prénom',
      fieldPhoneLabel: 'Téléphone',
      fieldPhonePlaceholder: '+213 5XX XX XX XX',
      fieldSubjectLabel: 'Objet de votre demande',
      fieldSubjectPlaceholder: 'Ex. Renseignement sur un bilan ou préparation',
      fieldMessageLabel: 'Message',
      fieldMessagePlaceholder: 'Précisez votre question...',
      formSuccess:
        'Votre demande a bien été préparée. Pour une réponse immédiate, vous pouvez également appeler le +213 555 59 98 68.',
      formSubmit: 'Envoyer le message',
      formReset: 'Nouvelle demande',
      validationError:
        'Veuillez renseigner votre nom complet, un numéro de téléphone valide et votre message.',
    },
  },
  ar: {
    meta: {
      titlePrefix: 'IMMULAB البليدة',
    },
    common: {
      topAddress: '42 شارع كريتلي مختار، مقابل مستشفى البليدة (EPH)، البليدة',
      phoneDisplay: '+213 555 59 98 68',
      phoneHref: 'tel:+213555599868',
      brandName: 'IMMULAB',
      brandSub: 'د. أولدالي زوجة بلحميدي · البليدة',
      navHome: 'الرئيسية',
      navAnalyses: 'التحاليل الطبية',
      navImmunology: 'علم المناعة',
      navPatients: 'معلومات المرضى',
      navResults: 'نتائج التحاليل',
      navContact: 'اتصل بنا',
      ctaResults: 'الاطلاع على النتائج',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      footerDescLine1: 'مخبر التحاليل الطبية وعلم المناعة',
      footerDescLine2: 'الدكتورة أولدالي زوجة بلحميدي',
      footerDescLine3: 'البليدة، الجزائر',
      footerNavTitle: 'التصفح',
      footerContactTitle: 'معلومات الاتصال',
      footerAddress: '42 شارع كريتلي مختار، مقابل مستشفى البليدة (EPH)، البليدة، الجزائر',
      footerHours: 'أوقات العمل: تُؤكد مباشرة لدى أمانة المخبر.',
      mobileCall: 'اتصال',
      mobileAddress: 'العنوان',
    },
    home: {
      heroBadge: 'مخبر التحاليل الطبية وعلم المناعة · البليدة',
      heroBadgeMobile: 'التحاليل الطبية وعلم المناعة',
      heroTitle: 'صحتكم تستحق عناية دقيقة.',
      heroSubtitle: 'يرافقكم مخبر IMMULAB في جميع خطوات التحاليل الطبية وعلم المناعة.',
      ctaDiscover: 'اكتشاف التحاليل',
      ctaContact: 'الاتصال بالمخبر',
      ctaCallMobile: 'الاتصال بالمخبر',
      pillar1Title: 'دقة سريرية',
      pillar1Desc: 'تحاليل طبية ومتابعة دقيقة',
      pillar2Title: 'قطب علم المناعة',
      pillar2Desc: 'خبرة وتوجيه متخصص',
      pillar3Title: 'قربكم في البليدة',
      pillar3Desc: 'مقابل مستشفى البليدة EPH',
      heroImgAlt: 'الفضاء العصري والمضيء لمخبر IMMULAB بالبليدة',
      quickPrepTitle: 'التحضير لزيارتكم',
      quickPrepDesc: 'الاستقبال، أخذ العينات والأسئلة الشائعة',
      quickPrepMobileDesc: 'التحضير والأسئلة الشائعة',
      quickResTitle: 'نتائج التحاليل',
      quickResDesc: 'فضاء آمن وكيفية سحب النتائج',
      quickResMobileDesc: 'ولوج آمن وكيفية السحب',
      quickCallDesc: 'اتصال مباشر بأمانة مخبر IMMULAB',
      aboutKicker: 'تقديم المخبر',
      aboutTitle: 'IMMULAB — الدكتورة أولدالي زوجة بلحميدي',
      aboutP1:
        'يقع مخبر IMMULAB في قلب مدينة البليدة، مقابل مستشفى البليدة (EPH)، ويستقبل المرضى والأطباء الواصفين في بيئة مخصصة للدقة البيولوجية والاستماع الواعي.',
      aboutP2:
        'يجمع مخبرنا بين تحاليل البيولوجيا الطبية المعتادة والتوجه المتخصص في علم المناعة، مع الحرص على وضوح المعلومات المقدمة لكل مريض قبل وبعد أخذ العينة.',
      aboutLink: 'اكتشاف قطب علم المناعة',
      receptionImgAlt: 'استقبال هادئ ومنظم للمرضى في مخبر IMMULAB',
      catKicker: 'مجالات التنظيم',
      catTitle: 'فئات التحاليل الطبية',
      catNote:
        'فئات تنظيمية مقترحة على سبيل الإرشاد. يرجى الاتصال بالمخبر لتأكيد توفر فحص محدد.',
      catAll: 'عرض الدليل الكامل',
      mobileCatTitle: 'أقطاب التحاليل',
      mobileCatNote: 'فئات تنظيمية مقترحة · خاضعة للتأكيد لدى المخبر.',
      locTitle: 'موقعنا في البليدة',
      locAddr: '42 شارع كريتلي مختار، مقابل مستشفى البليدة (EPH)، البليدة، الجزائر.',
      locHours: 'أوقات العمل: تُؤكد مباشرة عبر الهاتف لدى أمانة المخبر.',
      locBtn: 'الموقع والاتصال',
      mobileLocTitle: 'الموقع في البليدة',
      mobileLocBtn: 'المسار والاتصال',
    },
    analyses: {
      kicker: 'دليل نموذجي',
      title: 'التحاليل الطبية',
      subtitle:
        'اطلعوا على التنظيم المقترح حسب الأقطاب البيولوجية. صُممت كل بطاقة كنموذج قابل للتعديل لاستيعاب القائمة الرسمية المعتمدة من طرف مخبر IMMULAB.',
      alertTitle: 'فئات تنظيمية مقترحة',
      alertBody:
        'تمثل الأقسام الستة أدناه هيكلة تصنيف مقترحة وليست قائمة مؤكدة للفحوصات المتوفرة. يرجى الاتصال بالأمانة على الرقم 68 98 59 555 213+ لتأكيد فحص محدد.',
      filterLabel: 'التصفية حسب الفئة',
      filterAll: 'جميع الفئات',
      categories: [
        {
          id: 'biochimie',
          name: 'الكيمياء الحيوية',
          homeDesc: 'فئة مخصصة لفحوصات الكيمياء الحيوية وفق القائمة المعتمدة من المخبر.',
          cardTitle: 'تحليل الكيمياء الحيوية (نموذج قابل للتعديل)',
          cardDesc: 'وصف موجز لفحص الكيمياء الحيوية يُستكمل حسب الدليل المعتمد من المخبر.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'تُستكمل عند توفر التعليمات الرسمية من المخبر.',
          footerNote: 'معلومات إضافية عند الطلب',
          footerAction: 'التحقق',
          icon: 'science',
        },
        {
          id: 'hematologie',
          name: 'أمراض الدم',
          homeDesc: 'فئة مخصصة لاستكشاف خلايا الدم والفحوصات المرتبطة بها.',
          cardTitle: 'تحليل أمراض الدم (نموذج قابل للتعديل)',
          cardDesc: 'مساحة مخصصة لعرض فحوصات الدم المؤكدة من طرف مخبر IMMULAB.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'شروط أخذ العينة تُبلغ رسمياً من طرف الأمانة.',
          footerNote: 'معلومات إضافية عند الطلب',
          footerAction: 'التحقق',
          icon: 'hematology',
        },
        {
          id: 'immunologie',
          name: 'علم المناعة',
          homeDesc: 'القطب التوجيهي المتخصص لمخبر IMMULAB: معلومات ونماذج واتصال مباشر.',
          cardTitle: 'فحص المناعة (نموذج قابل للتعديل)',
          cardDesc: 'بطاقة مخصصة لتحاليل علم المناعة المقترحة بعد تأكيد المخبر.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'حسب التوجيهات الرسمية المقدمة عند أخذ الموعد أو الاتصال.',
          footerNote: 'قطب متخصص متاح',
          footerAction: 'صفحة المناعة',
          icon: 'vaccines',
          highlighted: true,
        },
        {
          id: 'serologie',
          name: 'الأمصال (السيرولوجيا)',
          homeDesc: 'فئة مخصصة للفحوصات المصلية حسب توفرها في المخبر.',
          cardTitle: 'تحليل مصلي (نموذج قابل للتعديل)',
          cardDesc: 'وصف موجز للفحص المصلي يُستكمل حسب الخدمات المعتمدة.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'تُحدد وفق التوصيات الرسمية للمخبر.',
          footerNote: 'معلومات إضافية عند الطلب',
          footerAction: 'التحقق',
          icon: 'biotech',
        },
        {
          id: 'hormonologie',
          name: 'الهرمونات',
          homeDesc: 'فئة مخصصة لقياس الهرمونات وإرشادات أخذ العينات المرتبطة بها.',
          cardTitle: 'معايرة هرمونية (نموذج قابل للتعديل)',
          cardDesc: 'مساحة مرنة لمعايرات الهرمونات ووصفها التوجيهي للمريض.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'تتطلب بعض المعايرات توقيتاً محدداً: يُرجى التأكيد لدى المخبر.',
          footerNote: 'معلومات إضافية عند الطلب',
          footerAction: 'التحقق',
          icon: 'monitoring',
        },
        {
          id: 'microbiologie',
          name: 'علم الأحياء الدقيقة',
          homeDesc: 'فئة مخصصة للفحوصات الميكروبيولوجية وشروط جمع العينات.',
          cardTitle: 'فحص ميكروبيولوجي (نموذج قابل للتعديل)',
          cardDesc: 'مساحة مخصصة لتحاليل الأحياء الدقيقة وتفاصيل جمع العينات.',
          prepTitle: 'تعليمات التحضير',
          prepDesc: 'يوضح فريق المخبر شروط الجمع المعقم للعينات.',
          footerNote: 'معلومات إضافية عند الطلب',
          footerAction: 'التحقق',
          icon: 'microbiology',
        },
      ],
    },
    immunology: {
      kicker: 'قطب متخصص · IMMULAB',
      title: 'علم المناعة في خدمة مساركم العلاجي.',
      p1: 'علم المناعة هو التخصص الطبي الحيوي الذي يدرس آليات دفاع الجسم والاستجابات المناعية وتغيراتها المحتملة، بالتنسيق الوثيق مع طبيبكم المعالج.',
      p2: 'تقدم هذه الصفحة توجهنا في علم المناعة بشكل تعريفي. وتُؤكد مسميات التحاليل الدقيقة المتوفرة مباشرة عند الطلب لدى فريقنا.',
      ctaInfo: 'طلب معلومة',
      imgAlt: 'محطة الفحص العلمي في علم المناعة',
      servicesTitle: 'خدمات علم المناعة (نماذج قابلة للتعديل)',
      servicesSubtitle:
        'البطاقات أدناه عبارة عن مساحات نموذجية مخصصة لاستقبال القائمة الرسمية لفحوصات المناعة المعتمدة من IMMULAB.',
      cards: [
        {
          title: 'المحور المناعي أ (قيد التحديد)',
          subtitle: 'نموذج قابل للتعديل',
          desc: 'مساحة مخصصة لوصف مجموعة تحاليل مناعية مؤكدة من طرف المخبر.',
          icon: 'vaccines',
          action: 'الاتصال بالمخبر',
          prefillSubject: 'استفسار — المحور المناعي أ',
        },
        {
          title: 'المحور المناعي ب (قيد التحديد)',
          subtitle: 'نموذج قابل للتعديل',
          desc: 'مساحة مخصصة لمعلومات المريض وشروط أخذ العينات المرتبطة بها.',
          icon: 'biotech',
          action: 'الاتصال بالمخبر',
          prefillSubject: 'استفسار — المحور المناعي ب',
        },
        {
          title: 'توجيه الأطباء الواصفين',
          subtitle: 'تواصل مباشر',
          desc: 'لأي استفسار حول فحص مناعي موصوف، تتولى أمانتنا توجيه طلبكم.',
          icon: 'clinical_notes',
          action: 'الاتصال بالمخبر',
          prefillSubject: 'توجيه طبي — فحص مناعي',
        },
      ],
    },
    patients: {
      kicker: 'دليل المريض',
      title: 'معلومات المرضى',
      subtitle:
        'تجدون هنا الإرشادات العملية للتحضير لزيارتكم إلى مخبر IMMULAB، وفهم سير عملية الاستقبال والتواصل مع فريقنا قبل أخذ العينة.',
      imgAlt: 'استقبال المرضى في مخبر IMMULAB',
      steps: [
        {
          title: 'قبل زيارتكم',
          desc: 'يرجى إحضار الوصفة الطبية إن وجدت، وبطاقة الهوية، وتقارير التحاليل السابقة عند الحاجة.',
          icon: 'badge',
        },
        {
          title: 'أخذ العينة',
          desc: 'عند وصولكم، يتم تسجيل ملفكم في الأمانة قبل أخذ العينة. يرجى إبلاغ الفريق بأي علاج جارٍ أو حالة خاصة.',
          icon: 'healing',
        },
        {
          title: 'تعليمات التحضير',
          desc: 'تختلف شروط التحضير (كالصيام أو التوقيت أو طريقة الجمع) حسب التحاليل المطلوبة. تواصلوا معنا لمعرفة التعليمات الدقيقة.',
          icon: 'assignment',
        },
      ],
      faqKicker: 'الأسئلة الشائعة',
      faqTitle: 'إجابات عن الأسئلة المتكررة',
      faqSubtitle: 'هل لديكم سؤال حول وصفتكم الطبية أو زيارتكم؟ اتصلوا مباشرة بالأمانة.',
      faqItems: [
        {
          question: 'هل يجب الصيام قبل جميع التحاليل؟',
          answer:
            'لا، ليست كل التحاليل تتطلب نفس شروط التحضير. لتجنب أي خطأ في التحضير، يرجى الاتصال بأمانة المخبر قبل قدومكم مع الوصفة الطبية.',
        },
        {
          question: 'ما هي الوثائق التي يجب إحضارها يوم أخذ العينة؟',
          answer: 'أحضروا الوصفة الطبية، وبطاقة الهوية، ونتائج الفحوصات السابقة إن وجدت.',
        },
        {
          question: 'كيف يمكنني استلام نتائج التحاليل؟',
          answer:
            'تُبلغ لكم طرق السحب أو إمكانية الولوج إلى المنصة الآمنة عند تسجيلكم في المخبر. يمكنكم أيضاً الاطلاع على صفحة نتائج التحاليل.',
        },
        {
          question: 'أين يقع مخبر IMMULAB بالضبط؟',
          answer: 'يقع المخبر في 42 شارع كريتلي مختار، مقابل مستشفى البليدة (EPH)، البليدة.',
        },
      ],
    },
    results: {
      kicker: 'خدمة محمية',
      title: 'نتائج التحاليل',
      subtitle:
        'هذه الصفحة مخصصة لتوجيهكم نحو الخدمة الآمنة للاطلاع على النتائج البيولوجية لمخبر IMMULAB.',
      alertTitle: 'الفصل بين الموقع التعريفي وخدمة المرضى المحمية',
      alertBody:
        'الموقع التعريفي لمخبر IMMULAB إعلامي بحت ولا يخزن أو يعرض أي بيانات طبية شخصية. يتم الوصول إلى النتائج حصرياً عبر منصة آمنة مخصصة أو مباشرة في المخبر.',
      badgeLabel: 'مساحة الربط الآمن',
      cardTitle: 'بوابة النتائج الآمنة (في انتظار الرابط الرسمي)',
      cardBody:
        'صُمم هذا الفضاء لدمج أو توجيه المستخدم نحو المنصة الآمنة الرسمية لمخبر IMMULAB عند توفيرها وتفعيلها من طرف إدارة المخبر.',
      btnPending: 'منصة قيد التهيئة',
      btnCall: 'الاتصال بالأمانة',
      sideTitle: 'السحب من المخبر',
      sideBody: 'يمكنكم أيضاً استلام نتائجكم مباشرة من استقبال المخبر مرفقين بوصل الاستلام أو بطاقة الهوية.',
    },
    contact: {
      kicker: 'معلومات الاتصال والوصول',
      title: 'الاتصال بمخبر IMMULAB',
      subtitle:
        'يرحب بكم مخبر IMMULAB – د. أولدالي زوجة بلحميدي في البليدة. اتصلوا مباشرة بأمانتنا أو استخدموا النموذج أدناه لأي طلب معلومات.',
      labLabel: 'المخبر',
      labName: 'IMMULAB – د. أولدالي زوجة بلحميدي',
      addressLabel: 'العنوان',
      addressValue: '42 شارع كريتلي مختار، مقابل مستشفى البليدة (EPH)، البليدة، الجزائر',
      phoneLabel: 'الهاتف',
      hoursLabel: 'أوقات العمل',
      hoursValue: 'تُؤكد مباشرة لدى المخبر عبر الهاتف.',
      directionsTitle: 'المسار والموقع',
      directionsDesc: 'المعلم الرئيسي: يقع في شارع كريتلي مختار، مباشرة مقابل مستشفى البليدة (EPH).',
      directionsPin: '42 شارع كريتلي مختار · البليدة',
      directionsBtn: 'الفتح في خرائط غوغل',
      formTitle: 'إرسال رسالة',
      formSubtitle:
        'لأي استفسار عملي أو تأكيد تحليل (يرجى عدم إرسال بيانات طبية حساسة عبر هذا النموذج).',
      fieldNameLabel: 'الاسم الكامل',
      fieldNamePlaceholder: 'الاسم واللقب',
      fieldPhoneLabel: 'رقم الهاتف',
      fieldPhonePlaceholder: '+213 5XX XX XX XX',
      fieldSubjectLabel: 'موضوع الطلب',
      fieldSubjectPlaceholder: 'مثال: استفسار حول فحص أو شروط التحضير',
      fieldMessageLabel: 'الرسالة',
      fieldMessagePlaceholder: 'اكتبوا سؤالكم هنا...',
      formSuccess:
        'تم تحضير طلبكم بنجاح. للحصول على رد فوري، يمكنكم أيضاً الاتصال على الرقم 68 98 59 555 213+.',
      formSubmit: 'إرسال الرسالة',
      formReset: 'طلب جديد',
      validationError: 'يرجى إدخال الاسم الكامل ورقم هاتف صالح ونص الرسالة.',
    },
  },
  en: {
    meta: {
      titlePrefix: 'IMMULAB Blida',
    },
    common: {
      topAddress: '42 Avenue Kritli Mokhetar, Opposite EPH Blida, Blida',
      phoneDisplay: '+213 555 59 98 68',
      phoneHref: 'tel:+213555599868',
      brandName: 'IMMULAB',
      brandSub: 'Dr. OULDALI m. BELHAMIDI · Blida',
      navHome: 'Home',
      navAnalyses: 'Analyses',
      navImmunology: 'Immunology',
      navPatients: 'Patient Info',
      navResults: 'Results',
      navContact: 'Contact',
      ctaResults: 'Access Results',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      footerDescLine1: 'Medical Analysis & Immunology Laboratory',
      footerDescLine2: 'Dr. OULDALI m. BELHAMIDI',
      footerDescLine3: 'Blida, Algeria',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Contact Details',
      footerAddress: '42 Avenue Kritli Mokhetar, Opposite EPH Blida, Blida, Algeria',
      footerHours: 'Opening hours: to be confirmed with the laboratory.',
      mobileCall: 'Call',
      mobileAddress: 'Address',
    },
    home: {
      heroBadge: 'Medical Analysis & Immunology Laboratory · Blida',
      heroBadgeMobile: 'Medical Analysis & Immunology',
      heroTitle: 'Your health deserves precise attention.',
      heroSubtitle:
        'IMMULAB supports you through your medical analysis and immunology needs.',
      ctaDiscover: 'Explore our analyses',
      ctaContact: 'Contact the laboratory',
      ctaCallMobile: 'Call the laboratory',
      pillar1Title: 'Clinical rigor',
      pillar1Desc: 'Medical testing & follow-up',
      pillar2Title: 'Immunology unit',
      pillar2Desc: 'Dedicated expertise & guidance',
      pillar3Title: 'Close to you in Blida',
      pillar3Desc: 'Opposite EPH Blida',
      heroImgAlt: 'Bright modern interior of the IMMULAB laboratory in Blida',
      quickPrepTitle: 'Prepare your visit',
      quickPrepDesc: 'Reception, sampling, and frequently asked questions',
      quickPrepMobileDesc: 'Preparation & FAQ',
      quickResTitle: 'Lab results',
      quickResDesc: 'Secure portal and pickup instructions',
      quickResMobileDesc: 'Secure access & instructions',
      quickCallDesc: 'Direct call to the IMMULAB reception desk',
      aboutKicker: 'About the laboratory',
      aboutTitle: 'IMMULAB — Dr. OULDALI m. BELHAMIDI',
      aboutP1:
        'Located in the heart of Blida, opposite EPH Blida, the IMMULAB laboratory welcomes patients and prescribing physicians in an environment dedicated to biological precision and attentive care.',
      aboutP2:
        'Our facility combines routine medical biology testing with a dedicated focus on immunology, ensuring clear communication with every patient before and after sample collection.',
      aboutLink: 'Explore our immunology unit',
      receptionImgAlt: 'Calm and attentive patient reception area at IMMULAB',
      catKicker: 'Organizational areas',
      catTitle: 'Medical analysis categories',
      catNote:
        'Proposed organizational categories provided for guidance. Contact the laboratory to confirm availability of a specific test.',
      catAll: 'View full directory',
      mobileCatTitle: 'Our analysis departments',
      mobileCatNote: 'Proposed organizational categories · Subject to confirmation.',
      locTitle: 'Find us in Blida',
      locAddr: '42 Avenue Kritli Mokhetar, Opposite EPH Blida, Blida, Algeria.',
      locHours: 'Opening hours: please confirm directly with our reception desk by phone.',
      locBtn: 'Map & Contact',
      mobileLocTitle: 'Location in Blida',
      mobileLocBtn: 'Directions & Contact',
    },
    analyses: {
      kicker: 'Structured directory',
      title: 'Our Medical Analyses',
      subtitle:
        'Browse the proposed organization by biological department. Each card serves as an editable template designed to host the official test nomenclature confirmed by IMMULAB.',
      alertTitle: 'Proposed organizational categories',
      alertBody:
        'The six sections below represent a proposed organizational structure rather than a verified catalog of available assays. Please call reception at +213 555 59 98 68 to confirm a specific test.',
      filterLabel: 'Filter by category',
      filterAll: 'All categories',
      categories: [
        {
          id: 'biochimie',
          name: 'Biochemistry',
          homeDesc:
            'Department dedicated to biochemical panels according to the laboratory nomenclature.',
          cardTitle: 'Biochemistry panel (Editable template)',
          cardDesc:
            'Short description of the biochemical assay to be populated from the validated laboratory catalog.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'To be completed with official preparation guidelines from the laboratory.',
          footerNote: 'Additional details on request',
          footerAction: 'Verify',
          icon: 'science',
        },
        {
          id: 'hematologie',
          name: 'Hematology',
          homeDesc:
            'Department dedicated to blood cell analysis and associated hematological panels.',
          cardTitle: 'Hematology test (Editable template)',
          cardDesc:
            'Reserved section for presenting hematological examinations confirmed by IMMULAB.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'Sampling requirements officially communicated by the reception desk.',
          footerNote: 'Additional details on request',
          footerAction: 'Verify',
          icon: 'hematology',
        },
        {
          id: 'immunologie',
          name: 'Immunology',
          homeDesc:
            'Dedicated specialty unit at IMMULAB: overview, structured templates, and direct contact.',
          cardTitle: 'Immunology panel (Editable template)',
          cardDesc:
            'Editable card dedicated to immunology analyses offered upon laboratory confirmation.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'According to official guidance shared during scheduling or inquiry.',
          footerNote: 'Dedicated unit available',
          footerAction: 'Immunology Page',
          icon: 'vaccines',
          highlighted: true,
        },
        {
          id: 'serologie',
          name: 'Serology',
          homeDesc:
            'Department dedicated to serological testing according to laboratory availability.',
          cardTitle: 'Serology test (Editable template)',
          cardDesc:
            'Short description of the serological examination to be completed per validated offerings.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'To be specified according to official laboratory recommendations.',
          footerNote: 'Additional details on request',
          footerAction: 'Verify',
          icon: 'biotech',
        },
        {
          id: 'hormonologie',
          name: 'Hormonology',
          homeDesc:
            'Department dedicated to hormone assays and associated sampling guidelines.',
          cardTitle: 'Hormone assay (Editable template)',
          cardDesc: 'Flexible template for endocrine hormone assays and patient guidance.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'Certain assays require a specific time window: confirm with the laboratory.',
          footerNote: 'Additional details on request',
          footerAction: 'Verify',
          icon: 'monitoring',
        },
        {
          id: 'microbiologie',
          name: 'Microbiology',
          homeDesc:
            'Department dedicated to microbiological examinations and specimen collection conditions.',
          cardTitle: 'Microbiology exam (Editable template)',
          cardDesc:
            'Reserved section for microbiological analyses and specimen collection instructions.',
          prepTitle: 'Preparation instructions',
          prepDesc: 'Sterile collection guidelines detailed by our laboratory team.',
          footerNote: 'Additional details on request',
          footerAction: 'Verify',
          icon: 'microbiology',
        },
      ],
    },
    immunology: {
      kicker: 'Dedicated unit · IMMULAB',
      title: 'Immunology supporting your care pathway.',
      p1: 'Immunology is the branch of medical biology that studies the body’s defense mechanisms, immune responses, and their variations, working closely alongside your prescribing physician.',
      p2: 'This page introduces our immunology orientation for informational purposes. Specific available assay names are confirmed directly upon request by our laboratory team.',
      ctaInfo: 'Request information',
      imgAlt: 'Scientific observation workstation in immunology',
      servicesTitle: 'Immunology services (Editable templates)',
      servicesSubtitle:
        'The blocks below are structured placeholders prepared for the official immunology test menu validated by IMMULAB.',
      cards: [
        {
          title: 'Immunology Axis A (To be defined)',
          subtitle: 'Editable template',
          desc: 'Placeholder reserved for describing an immunology panel confirmed by the laboratory.',
          icon: 'vaccines',
          action: 'Contact the laboratory',
          prefillSubject: 'Inquiry — Immunology Axis A',
        },
        {
          title: 'Immunology Axis B (To be defined)',
          subtitle: 'Editable template',
          desc: 'Placeholder reserved for patient guidance and associated specimen collection details.',
          icon: 'biotech',
          action: 'Contact the laboratory',
          prefillSubject: 'Inquiry — Immunology Axis B',
        },
        {
          title: 'Prescriber orientation',
          subtitle: 'Direct coordination',
          desc: 'For any inquiry regarding a prescribed immunology workup, our reception directs your request.',
          icon: 'clinical_notes',
          action: 'Contact the laboratory',
          prefillSubject: 'Prescriber inquiry — Immunology panel',
        },
      ],
    },
    patients: {
      kicker: 'Patient guide',
      title: 'Patient Information',
      subtitle:
        'Find practical guidance to prepare your visit to IMMULAB, understand the reception process, and reach our team prior to sample collection.',
      imgAlt: 'Patient reception desk at the IMMULAB laboratory',
      steps: [
        {
          title: 'Before your visit',
          desc: 'Bring your medical prescription if you have one, a valid ID, and any relevant previous laboratory reports.',
          icon: 'badge',
        },
        {
          title: 'Sample collection',
          desc: 'Upon arrival, your file is registered at reception before sampling. Please inform our staff of any ongoing treatment or special condition.',
          icon: 'healing',
        },
        {
          title: 'Preparation guidelines',
          desc: 'Preparation requirements (fasting, timing, or specific collection) vary depending on prescribed tests. Contact us for exact instructions.',
          icon: 'assignment',
        },
      ],
      faqKicker: 'Frequently asked questions',
      faqTitle: 'Answers to common questions',
      faqSubtitle: 'Have a question about your prescription or visit? Call our reception directly.',
      faqItems: [
        {
          question: 'Do I need to fast before all analyses?',
          answer:
            'No, not all analyses require the same preparation conditions. To avoid any preparation error, please contact the laboratory reception before your visit with your prescription.',
        },
        {
          question: 'Which documents should I bring on the day of sampling?',
          answer:
            'Please bring your medical prescription, a valid ID, and previous test reports if applicable.',
        },
        {
          question: 'How can I retrieve my analysis results?',
          answer:
            'Pickup procedures and potential access to a secure online platform are shared during registration at the laboratory. You can also visit the Results page.',
        },
        {
          question: 'Where is the IMMULAB laboratory located?',
          answer:
            'The laboratory is located at 42 Avenue Kritli Mokhetar, directly opposite EPH Blida, in Blida.',
        },
      ],
    },
    results: {
      kicker: 'Protected service',
      title: 'Analysis Results',
      subtitle:
        'This page directs patients to the secure medical report consultation service of the IMMULAB laboratory.',
      alertTitle: 'Separation between public information site and protected patient service',
      alertBody:
        'The IMMULAB informational website stores and displays no personal medical data. Access to medical reports takes place exclusively through a dedicated secure portal or in person at the laboratory.',
      badgeLabel: 'Secure integration slot',
      cardTitle: 'Secure results portal (Pending official link)',
      cardBody:
        'This space is designed to integrate or redirect to IMMULAB’s official secure patient portal once provided and activated by laboratory management.',
      btnPending: 'Portal to be configured',
      btnCall: 'Call reception',
      sideTitle: 'In-person pickup',
      sideBody:
        'You may also collect your results directly at the laboratory reception desk with your receipt or valid ID.',
    },
    contact: {
      kicker: 'Details & Access',
      title: 'Contact IMMULAB',
      subtitle:
        'IMMULAB – Dr OULDALI m. BELHAMIDI welcomes you in Blida. Call our reception desk directly or use the form below for any informational inquiry.',
      labLabel: 'Laboratory',
      labName: 'IMMULAB – Dr OULDALI m. BELHAMIDI',
      addressLabel: 'Address',
      addressValue: '42 Avenue Kritli Mokhetar, Opposite EPH Blida, Blida, Algeria',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening hours',
      hoursValue: 'To be confirmed directly with the laboratory by phone.',
      directionsTitle: 'Directions & Location',
      directionsDesc: 'Main landmark: located on Avenue Kritli Mokhetar, directly opposite EPH Blida.',
      directionsPin: '42 Avenue Kritli Mokhetar · Blida',
      directionsBtn: 'Open in Google Maps',
      formTitle: 'Send a message',
      formSubtitle:
        'For practical questions or test availability confirmation (please do not submit sensitive medical data via this form).',
      fieldNameLabel: 'Full name',
      fieldNamePlaceholder: 'Your first and last name',
      fieldPhoneLabel: 'Phone',
      fieldPhonePlaceholder: '+213 5XX XX XX XX',
      fieldSubjectLabel: 'Subject',
      fieldSubjectPlaceholder: 'E.g. Inquiry about a panel or preparation',
      fieldMessageLabel: 'Message',
      fieldMessagePlaceholder: 'Specify your question...',
      formSuccess:
        'Your inquiry has been prepared. For an immediate response, you may also call +213 555 59 98 68.',
      formSubmit: 'Send message',
      formReset: 'New inquiry',
      validationError: 'Please enter your full name, a valid phone number, and your message.',
    },
  },
};
