import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { trpc } from '@/lib/trpc';
import { useLocation } from 'wouter';
import PsychedelicBackground from '@/components/PsychedelicBackground';

export default function Consent() {
  const { sessionId, language, setLanguage, setConsentGiven } = useSession();
  const [accepted, setAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();

  const translations = getTranslation(language);
  const { mutate: saveConsent } = trpc.quiz.saveConsent.useMutation();

  const handleAccept = () => {
    if (!accepted) return;

    setIsLoading(true);
    saveConsent(
      {
        sessionId,
        privacyAccepted: true,
        termsAccepted: true,
        dataRetention: 'temporary',
      },
      {
        onSuccess: () => {
          setConsentGiven(true);
          setIsLoading(false);
          setLocation('/quiz');
        },
        onError: (error) => {
          console.error('Error saving consent:', error);
          setIsLoading(false);
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      {/* Fondo psicodélico */}
      <PsychedelicBackground />

      {/* Contenido */}
      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-2xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                  {translations.header.title}
                </h1>
                <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
                  {translations.header.subtitle}
                </p>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="px-4 py-2 border-2 border-[#FF1493] rounded-xl text-sm font-bold bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 backdrop-blur-md hover:bg-gradient-to-r hover:from-[#FF1493]/30 hover:to-[#00F0FF]/30 text-[#00F0FF] transition-all uppercase"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="ca">Català</option>
              </select>
            </div>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-2xl flow-container quantum-glow p-8 md:p-12 animate-bounce-in">
            <h2 className="text-4xl font-black text-[#FF1493] mb-8 tracking-wider uppercase">
              {translations.consent.title}
            </h2>

            <p className="text-[#00F0FF] mb-8 leading-relaxed font-bold text-base uppercase">
              {translations.consent.description}
            </p>

            <div className="bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 backdrop-blur-sm rounded-xl p-6 mb-8 space-y-4 border-2 border-[#FF1493]">
              {translations.consent.privacyText.map((text, idx) => (
                <p key={idx} className="text-sm text-[#00F0FF] leading-relaxed font-bold">
                  {text}
                </p>
              ))}
            </div>

            {/* Checkbox de aceptación */}
            <div className="flex items-start gap-3 mb-8">
              <Checkbox
                id="consent-checkbox"
                checked={accepted}
                onCheckedChange={(checked) => setAccepted(checked as boolean)}
                className="mt-1 border-2 border-[#FF1493]"
              />
              <label
                htmlFor="consent-checkbox"
                className="text-sm text-[#00F0FF] cursor-pointer leading-relaxed font-bold"
              >
                {translations.consent.checkbox}
              </label>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 flex-col sm:flex-row">
              <Button
                onClick={handleAccept}
                disabled={!accepted || isLoading}
                className="flex-1 bg-gradient-to-r from-[#FF1493] to-[#00F0FF] text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-[#FF1493] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-lg"
              >
                {isLoading ? 'Procesando...' : translations.consent.acceptButton}
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider"
              >
                {translations.consent.declineButton}
              </Button>
            </div>

            {/* Información de contacto */}
            <div className="mt-8 pt-6 border-t border-[#FF1493] text-xs text-[#00F0FF] font-bold">
              <p className="mb-2 uppercase">
                {language === 'es' && '¿Preguntas? Contacta con nosotros:'}
                {language === 'en' && 'Questions? Contact us:'}
                {language === 'fr' && 'Des questions ? Contactez-nous :'}
                {language === 'ca' && 'Preguntes? Contacta amb nosaltres:'}
              </p>
              <p className="text-[#FF1493]">
                Email: blancasample@outlook.es<br />
                Teléfono: +34 664 375 455
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
