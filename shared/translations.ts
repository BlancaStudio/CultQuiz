/**
 * Sistema de traducciones multilingüe para CulturenessHome
 * Soporta: Español (es), Inglés (en), Francés (fr), Catalán (ca)
 */

export type Language = 'es' | 'en' | 'fr' | 'ca';

export interface Translations {
  // Navegación y cabecera
  header: {
    title: string;
    subtitle: string;
    selectLanguage: string;
  };

  // Consentimiento
  consent: {
    title: string;
    description: string;
    privacyText: string[];
    acceptButton: string;
    declineButton: string;
    checkbox: string;
  };

  // Formulario
  form: {
    title: string;
    instructions: string;
    nextButton: string;
    previousButton: string;
    submitButton: string;
    selectOption: string;
  };

  // Resultados
  results: {
    title: string;
    personalityTitle: string;
    analysisTitle: string;
    downloadButton: string;
    shareButton: string;
    newTestButton: string;
  };

  // Pie de página
  footer: {
    contact: string;
    privacy: string;
    terms: string;
    donations: string;
    social: string;
  };

  // Mensajes
  messages: {
    loading: string;
    error: string;
    success: string;
    required: string;
    deleteConfirm: string;
  };
}

const translations: Record<Language, Translations> = {
  es: {
    header: {
      title: 'CULTURENESSHOME.Quiz',
      subtitle: 'Juega a descubrir tu bienestar cultural y emocional',
      selectLanguage: 'Selecciona idioma',
    },
    consent: {
      title: 'Consentimiento informado y condiciones',
      description: 'Esta aplicación protege tu privacidad y solo usará tus respuestas para tu autopercepción de hábitos y bienestar.',
      privacyText: [
        'No necesitas introducir tu nombre real. Basta con un e-mail anónimo (ejemplo: saludcultural.tunombre@example.es).',
        'Puedes borrar todos tus datos cuando quieras.',
        'El resultado es orientativo, nunca diagnóstico clínico.',
        'He leído y acepto la política de privacidad y condiciones de uso.',
      ],
      acceptButton: 'Acepto y continúo',
      declineButton: 'Rechazar',
      checkbox: 'Acepto los términos y condiciones',
    },
    form: {
      title: 'Cuestionario de bienestar',
      instructions: 'Responde las preguntas según tu experiencia actual. No hay respuestas correctas o incorrectas.',
      nextButton: 'Siguiente',
      previousButton: 'Anterior',
      submitButton: 'Ver resultados',
      selectOption: 'Selecciona una opción',
    },
    results: {
      title: 'Tus resultados',
      personalityTitle: 'Tu perfil de personalidad',
      analysisTitle: 'Análisis detallado',
      downloadButton: 'Descargar resultados',
      shareButton: 'Compartir',
      newTestButton: 'Hacer otro test',
    },
    footer: {
      contact: 'Contacto',
      privacy: 'Privacidad',
      terms: 'Términos',
      donations: 'Donativos',
      social: 'Redes sociales',
    },
    messages: {
      loading: 'Cargando...',
      error: 'Ha ocurrido un error',
      success: 'Operación completada',
      required: 'Este campo es requerido',
      deleteConfirm: '¿Estás seguro de que deseas eliminar tus datos?',
    },
  },

  en: {
    header: {
      title: 'CULTURENESSHOME.Quiz',
      subtitle: 'Play and discover your cultural and emotional wellness',
      selectLanguage: 'Select language',
    },
    consent: {
      title: 'Informed Consent and Terms',
      description: 'Your privacy is protected: responses are for self-understanding of habits and well-being only.',
      privacyText: [
        'You do not need to use your real name. Any anonymous e-mail will suffice (for example: wellness.yourname@example.com).',
        'You may erase all your data at any time.',
        'The results are informative and NOT clinical diagnosis.',
        'I have read and accept the privacy policy and terms of use.',
      ],
      acceptButton: 'I Accept and Continue',
      declineButton: 'Decline',
      checkbox: 'I accept the terms and conditions',
    },
    form: {
      title: 'Wellness Questionnaire',
      instructions: 'Answer the questions based on your current experience. There are no right or wrong answers.',
      nextButton: 'Next',
      previousButton: 'Previous',
      submitButton: 'View Results',
      selectOption: 'Select an option',
    },
    results: {
      title: 'Your Results',
      personalityTitle: 'Your Personality Profile',
      analysisTitle: 'Detailed Analysis',
      downloadButton: 'Download Results',
      shareButton: 'Share',
      newTestButton: 'Take Another Test',
    },
    footer: {
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      donations: 'Donations',
      social: 'Social Media',
    },
    messages: {
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Operation completed',
      required: 'This field is required',
      deleteConfirm: 'Are you sure you want to delete your data?',
    },
  },

  fr: {
    header: {
      title: 'CULTURENESSHOME.Quiz',
      subtitle: 'Découvrez votre bien-être culturel et émotionnel',
      selectLanguage: 'Sélectionner la langue',
    },
    consent: {
      title: 'Consentement éclairé et conditions',
      description: 'Votre vie privée est protégée : vos réponses ne servent que à votre compréhension personnelle.',
      privacyText: [
        'Vous n\'avez pas besoin d\'utiliser votre vrai nom. Un e-mail anonyme suffit (par exemple : bien-etre.votreprenom@example.fr).',
        'Vous pouvez supprimer toutes vos données à tout moment.',
        'Les résultats sont informatifs et NON un diagnostic clinique.',
        'J\'ai lu et j\'accepte la politique de confidentialité et les conditions d\'utilisation.',
      ],
      acceptButton: 'J\'accepte et je continue',
      declineButton: 'Refuser',
      checkbox: 'J\'accepte les termes et conditions',
    },
    form: {
      title: 'Questionnaire de bien-être',
      instructions: 'Répondez aux questions en fonction de votre expérience actuelle. Il n\'y a pas de bonnes ou mauvaises réponses.',
      nextButton: 'Suivant',
      previousButton: 'Précédent',
      submitButton: 'Voir les résultats',
      selectOption: 'Sélectionnez une option',
    },
    results: {
      title: 'Vos résultats',
      personalityTitle: 'Votre profil de personnalité',
      analysisTitle: 'Analyse détaillée',
      downloadButton: 'Télécharger les résultats',
      shareButton: 'Partager',
      newTestButton: 'Faire un autre test',
    },
    footer: {
      contact: 'Contact',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      donations: 'Dons',
      social: 'Réseaux sociaux',
    },
    messages: {
      loading: 'Chargement...',
      error: 'Une erreur s\'est produite',
      success: 'Opération terminée',
      required: 'Ce champ est requis',
      deleteConfirm: 'Êtes-vous sûr de vouloir supprimer vos données ?',
    },
  },

  ca: {
    header: {
      title: 'CULTURENESSHOME.Quiz',
      subtitle: 'Descobreix el teu benestar cultural i emocional',
      selectLanguage: 'Selecciona idioma',
    },
    consent: {
      title: 'Consentiment informat i condicions',
      description: 'La teva privacitat està protegida: les respostes són només per a la teva autocomprensió.',
      privacyText: [
        'No necessites utilitzar el teu nom real. Un correu electrònic anònim és suficient (per exemple: benestar.teunom@example.cat).',
        'Pots esborrar totes les teves dades en qualsevol moment.',
        'Els resultats són informatius i NO un diagnòstic clínic.',
        'He llegit i accepto la política de privacitat i les condicions d\'ús.',
      ],
      acceptButton: 'Accepto i continuo',
      declineButton: 'Rebutjar',
      checkbox: 'Accepto els termes i condicions',
    },
    form: {
      title: 'Qüestionari de benestar',
      instructions: 'Respon les preguntes segons la teva experiència actual. No hi ha respostes correctes o incorrectes.',
      nextButton: 'Següent',
      previousButton: 'Anterior',
      submitButton: 'Veure resultats',
      selectOption: 'Selecciona una opció',
    },
    results: {
      title: 'Els teus resultats',
      personalityTitle: 'El teu perfil de personalitat',
      analysisTitle: 'Anàlisi detallat',
      downloadButton: 'Descarregar resultats',
      shareButton: 'Compartir',
      newTestButton: 'Fer un altre test',
    },
    footer: {
      contact: 'Contacte',
      privacy: 'Privacitat',
      terms: 'Condicions',
      donations: 'Donacions',
      social: 'Xarxes socials',
    },
    messages: {
      loading: 'Carregant...',
      error: 'Ha ocorregut un error',
      success: 'Operació completada',
      required: 'Aquest camp és obligatori',
      deleteConfirm: 'Estàs segur que vols esborrar les teves dades?',
    },
  },
};

export function getTranslation(language: Language): Translations {
  return translations[language] || translations.es;
}

export function getAvailableLanguages(): Array<{ code: Language; name: string }> {
  return [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'ca', name: 'Català' },
  ];
}
