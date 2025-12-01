import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { getExampleForIndex } from '@shared/celebre-examples';
import { trpc } from '@/lib/trpc';
import { ChevronLeft, ChevronRight, Mail, Sparkles } from 'lucide-react';
import PsychedelicBackground from '@/components/PsychedelicBackground';

interface QuestionOption {
  id: string;
  text: string;
  personalities: string[];
}

interface Question {
  id: number;
  rubro: string;
  pregunta: string;
  opciones: QuestionOption[];
}

interface UserResponse {
  selectedOption?: string;
  isActive: boolean;
}

export default function Quiz() {
  const { sessionId, language, setLanguage } = useSession();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<Record<number, UserResponse>>({});
  const [currentRubroIndex, setCurrentRubroIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showEmailBanner, setShowEmailBanner] = useState(false);
  const [email, setEmail] = useState('');
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);

  const translations = getTranslation(language);
  const { data: formularioData } = trpc.quiz.getFormulario.useQuery();
  const { mutate: saveResponses } = trpc.quiz.saveResponses.useMutation();
  const { mutate: analyzePersonality } = trpc.quiz.analyzePersonality.useMutation();

  useEffect(() => {
    if (formularioData) {
      setQuestions(formularioData);
      setIsLoading(false);
    }
  }, [formularioData]);

  const rubros = Array.from(new Set(questions.map(q => q.rubro)));
  const currentRubro = rubros[currentRubroIndex];
  const currentQuestions = questions.filter(q => q.rubro === currentRubro);

  const handleOptionSelect = (questionId: number, optionId: string) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        selectedOption: optionId,
      },
    }));
  };

  const handleActiveToggle = (questionId: number) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        isActive: !prev[questionId]?.isActive,
      },
    }));
  };

  const handleNext = () => {
    if (currentRubroIndex < rubros.length - 1) {
      setCurrentRubroIndex(currentRubroIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    if (currentRubroIndex > 0) {
      setCurrentRubroIndex(currentRubroIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    const formattedResponses: Record<number, string[]> = {};
    for (const [questionId, response] of Object.entries(responses)) {
      if (response.selectedOption) {
        const question = questions.find(q => q.id === parseInt(questionId));
        const option = question?.opciones.find(o => o.id === response.selectedOption);
        if (option) {
          formattedResponses[parseInt(questionId)] = option.personalities;
        }
      }
    }

    saveResponses({ sessionId, responses: formattedResponses });
    analyzePersonality({
      sessionId,
      responses: formattedResponses,
      language,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
        <PsychedelicBackground />
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#FF1493] border-t-[#00F0FF] mx-auto mb-4"></div>
          <p className="text-[#00F0FF] font-bold text-lg uppercase">{translations.messages.loading}</p>
        </div>
      </div>
    );
  }

  const isLastRubro = currentRubroIndex === rubros.length - 1;
  const progress = ((currentRubroIndex + 1) / rubros.length) * 100;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      <PsychedelicBackground />

      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center mb-4">
              <div className="animate-slide-in-up">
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

            {/* Barra de progreso */}
            <div className="w-full bg-[#1a1f3a] rounded-full h-3 overflow-hidden border border-[#FF1493]">
              <div
                className="h-3 rounded-full transition-all duration-500 bg-gradient-to-r from-[#FF1493] via-[#00F0FF] to-[#39FF14]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-[#00F0FF] mt-2 font-bold uppercase">
              {currentRubroIndex + 1} de {rubros.length} secciones
            </p>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 px-4 py-8">
          <div className="max-w-4xl mx-auto flow-container quantum-glow p-8 md:p-12 animate-slide-in-up">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-[#FF1493] animate-float" />
              <h2 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                {currentRubro}
              </h2>
            </div>
            <p className="text-[#00F0FF] mb-8 font-bold text-sm uppercase">
              {translations.form.instructions}
            </p>

            {/* Preguntas */}
            <div className="space-y-8">
              {currentQuestions.map((question, qIdx) => (
                <div
                  key={question.id}
                  className="border-b-2 border-[#FF1493] pb-8 last:border-b-0 animate-slide-in-up"
                  style={{ animationDelay: `${qIdx * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-black text-[#00F0FF] flex-1 tracking-wide uppercase">
                      {question.pregunta}
                    </h3>
                    <div className="flex items-center gap-2 ml-4">
                      <Checkbox
                        id={`active_${question.id}`}
                        checked={responses[question.id]?.isActive || false}
                        onCheckedChange={() => handleActiveToggle(question.id)}
                        className="border-2 border-[#FF1493]"
                      />
                      <label
                        htmlFor={`active_${question.id}`}
                        className="text-xs text-[#00F0FF] cursor-pointer whitespace-nowrap font-bold uppercase"
                      >
                        {language === 'es' ? 'Síntoma actual' : 
                         language === 'en' ? 'Current symptom' :
                         language === 'fr' ? 'Symptôme actuel' :
                         'Símptoma actual'}
                      </label>
                    </div>
                  </div>

                  {/* Opciones de respuesta */}
                  <div className="space-y-3">
                    {question.opciones.map((option, idx) => {
                      const personality = option.personalities[0];
                      const example = getExampleForIndex(personality, idx);
                      const isSelected = responses[question.id]?.selectedOption === option.id;

                      return (
                        <div
                          key={option.id}
                          className="group"
                          onMouseEnter={() => setHoveredOption(option.id)}
                          onMouseLeave={() => setHoveredOption(null)}
                        >
                          <div
                            className={`interactive-option option-glow p-4 rounded-xl border-2 transition-all duration-300 ${
                              isSelected
                                ? 'border-[#00F0FF] bg-gradient-to-r from-[#FF1493]/30 to-[#00F0FF]/30 shadow-lg shadow-[#FF1493]'
                                : 'border-[#FF1493] bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 hover:bg-gradient-to-r hover:from-[#FF1493]/20 hover:to-[#00F0FF]/20 hover:border-[#00F0FF] hover:shadow-lg hover:shadow-[#FF1493]'
                            }`}
                            onClick={() => handleOptionSelect(question.id, option.id)}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                checked={isSelected}
                                onCheckedChange={() => handleOptionSelect(question.id, option.id)}
                                className="mt-1 border-2 border-[#FF1493]"
                              />
                              <div className="flex-1">
                                <label className="text-sm text-[#00F0FF] cursor-pointer leading-relaxed font-bold block uppercase">
                                  {option.text}
                                </label>
                                {(hoveredOption === option.id || isSelected) && (
                                  <p className="text-xs text-[#39FF14] mt-2 font-bold italic animate-bounce-in uppercase">
                                    {example}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Botones de navegación */}
            <div className="flex gap-4 mt-8 pt-6 border-t-2 border-[#FF1493] flex-col sm:flex-row">
              <Button
                onClick={handlePrevious}
                disabled={currentRubroIndex === 0}
                variant="outline"
                className="flex items-center gap-2 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm disabled:opacity-50 uppercase tracking-wider"
              >
                <ChevronLeft className="w-4 h-4" />
                {translations.form.previousButton}
              </Button>

              {isLastRubro ? (
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-[#FF1493] to-[#00F0FF] text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-[#FF1493] active:scale-95 uppercase tracking-wider text-lg"
                >
                  {translations.form.submitButton}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-gradient-to-r from-[#00F0FF] to-[#39FF14] text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-[#00F0FF] active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wider text-lg"
                >
                  {translations.form.nextButton}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Banner de información con email */}
          {!showEmailBanner && (
            <div className="max-w-4xl mx-auto mt-6 bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 rounded-2xl p-6 border-2 border-[#FF1493] backdrop-blur-sm animate-slide-in-up">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <Mail className="w-5 h-5 text-[#FF1493] mt-1 flex-shrink-0 animate-float" />
                  <div>
                    <p className="font-black text-[#FF1493] mb-2 tracking-wide uppercase text-lg">
                      {language === 'es' ? '¿Quieres más información?' :
                       language === 'en' ? 'Want more information?' :
                       language === 'fr' ? 'Vous voulez plus d\'informations ?' :
                       'Vols més informació?'}
                    </p>
                    <p className="text-sm text-[#00F0FF] mb-3 font-bold uppercase">
                      {language === 'es' ? 'Déjanos tu email y te enviaremos información personalizada sobre tu perfil de bienestar.' :
                       language === 'en' ? 'Leave us your email and we\'ll send you personalized information about your wellness profile.' :
                       language === 'fr' ? 'Laissez-nous votre email et nous vous enverrons des informations personnalisées sur votre profil de bien-être.' :
                       'Deixa\'ns el teu email i et enviarem informació personalitzada sobre el teu perfil de benestar.'}
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="px-3 py-2 rounded-lg border-2 border-[#FF1493] bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 backdrop-blur-sm text-sm text-[#00F0FF] placeholder-[#00F0FF]/50 focus:outline-none focus:ring-2 focus:ring-[#00F0FF] font-bold uppercase"
                      />
                      <Button
                        onClick={() => setShowEmailBanner(true)}
                        className="bg-gradient-to-r from-[#FF1493] to-[#00F0FF] hover:shadow-lg hover:shadow-[#FF1493] text-[#0a0e27] px-4 py-2 rounded-lg text-sm font-black uppercase"
                      >
                        {language === 'es' ? 'Enviar' : language === 'en' ? 'Send' : language === 'fr' ? 'Envoyer' : 'Enviar'}
                      </Button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowEmailBanner(true)}
                  className="text-[#FF1493] hover:text-[#00F0FF] text-3xl leading-none transition-colors font-black"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
