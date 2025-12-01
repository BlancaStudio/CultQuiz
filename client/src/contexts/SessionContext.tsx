import React, { createContext, useContext, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type Language = 'es' | 'en' | 'fr' | 'ca';

interface SessionContextType {
  sessionId: string;
  language: Language;
  setLanguage: (lang: Language) => void;
  consentGiven: boolean;
  setConsentGiven: (consent: boolean) => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string>('');
  const [language, setLanguageState] = useState<Language>('es');
  const [consentGiven, setConsentGiven] = useState(false);

  // Inicializar sessionId desde localStorage
  useEffect(() => {
    let id = localStorage.getItem('culturenesshome_sessionId');
    if (!id) {
      id = uuidv4();
      localStorage.setItem('culturenesshome_sessionId', id);
    }
    setSessionId(id || uuidv4());

    // Cargar idioma preferido
    const savedLang = localStorage.getItem('culturenesshome_language');
    if (savedLang && ['es', 'en', 'fr', 'ca'].includes(savedLang)) {
      setLanguageState(savedLang as Language);
    }

    // Cargar estado de consentimiento
    const savedConsent = localStorage.getItem('culturenesshome_consent');
    if (savedConsent === 'true') {
      setConsentGiven(true);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('culturenesshome_language', lang);
  };

  const handleSetConsentGiven = (consent: boolean) => {
    setConsentGiven(consent);
    localStorage.setItem('culturenesshome_consent', consent ? 'true' : 'false');
  };

  return (
    <SessionContext.Provider
      value={{
        sessionId,
        language,
        setLanguage,
        consentGiven,
        setConsentGiven: handleSetConsentGiven,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}
