import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { trpc } from '@/lib/trpc';
import { Download, Share2, RotateCcw } from 'lucide-react';

interface PersonalityAnalysis {
  dominantPersonality: string;
  scores: Record<string, number>;
  percentages: Record<string, number>;
  activeSymptoms: {
    total: number;
    byRubro: Record<string, number>;
  };
  feedback: string;
}

const personalityColors: Record<string, string> = {
  psora: 'bg-blue-100 text-blue-900 border-blue-300',
  psycosis: 'bg-purple-100 text-purple-900 border-purple-300',
  syphilis: 'bg-red-100 text-red-900 border-red-300',
  tuberculinum: 'bg-orange-100 text-orange-900 border-orange-300',
  carcinocinum: 'bg-pink-100 text-pink-900 border-pink-300',
};

const personalityNames: Record<string, Record<string, string>> = {
  psora: { es: 'Psórica', en: 'Psoric', fr: 'Psorique', ca: 'Psòrica' },
  psycosis: { es: 'Psycótica', en: 'Psycotic', fr: 'Psycotique', ca: 'Psicòtica' },
  syphilis: { es: 'Sifilítica', en: 'Syphilitic', fr: 'Syphilitique', ca: 'Sifilítica' },
  tuberculinum: { es: 'Tuberculínica', en: 'Tuberculous', fr: 'Tuberculeuse', ca: 'Tuberculínica' },
  carcinocinum: { es: 'Carcinogénica', en: 'Carcinogenic', fr: 'Carcinogène', ca: 'Carcinogènica' },
};

export default function Results() {
  const { sessionId, language, setLanguage } = useSession();
  const [analysis, setAnalysis] = useState<PersonalityAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const translations = getTranslation(language);
  const { data: responseData } = trpc.quiz.getResponses.useQuery({ sessionId });

  useEffect(() => {
    if (responseData?.personalityResults) {
      try {
        const results = typeof responseData.personalityResults === 'string'
          ? JSON.parse(responseData.personalityResults)
          : responseData.personalityResults;
        setAnalysis(results);
      } catch (error) {
        console.error('Error parsing results:', error);
      }
      setIsLoading(false);
    }
  }, [responseData]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">{translations.messages.loading}</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-slate-600">{translations.messages.error}</p>
        </div>
      </div>
    );
  }

  const dominantName = personalityNames[analysis.dominantPersonality]?.[language] || analysis.dominantPersonality;
  const dominantColor = personalityColors[analysis.dominantPersonality];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Cabecera */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">
              {translations.header.title}
            </h1>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="px-3 py-2 border border-slate-300 rounded-md text-sm font-medium bg-white hover:bg-slate-50"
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
      <main className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Tarjeta de personalidad dominante */}
          <div className={`rounded-lg shadow-lg p-8 border-2 ${dominantColor}`}>
            <h2 className="text-3xl font-bold mb-2">
              {translations.results.personalityTitle}
            </h2>
            <p className="text-lg font-semibold mb-4">
              {dominantName}
            </p>
            <p className="text-sm opacity-90">
              {analysis.percentages[analysis.dominantPersonality]}% de tu perfil
            </p>
          </div>

          {/* Gráfico de personalidades */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              {translations.results.analysisTitle}
            </h3>

            <div className="space-y-4">
              {Object.entries(analysis.percentages).map(([personality, percentage]) => (
                <div key={personality}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-slate-700">
                      {personalityNames[personality]?.[language] || personality}
                    </span>
                    <span className="text-sm font-semibold text-slate-600">
                      {percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-300 ${
                        personality === analysis.dominantPersonality
                          ? 'bg-blue-600'
                          : 'bg-slate-400'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback personalizado */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Feedback personalizado
            </h3>
            <p className="text-slate-700 leading-relaxed">
              {analysis.feedback}
            </p>
          </div>

          {/* Síntomas activos por rubro */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Síntomas activos por área
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(analysis.activeSymptoms.byRubro).map(([rubro, count]) => (
                <div key={rubro} className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-sm font-medium text-slate-600 mb-2">
                    {rubro}
                  </p>
                  <p className="text-2xl font-bold text-blue-600">
                    {count}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex gap-4 flex-wrap">
            <Button
              className="flex-1 min-w-[200px] bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              {translations.results.downloadButton}
            </Button>
            <Button
              variant="outline"
              className="flex-1 min-w-[200px] border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              {translations.results.shareButton}
            </Button>
            <Button
              variant="outline"
              className="flex-1 min-w-[200px] border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              {translations.results.newTestButton}
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-8">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-xs text-slate-500">
          <p>© 2025 CulturenessHome.Quiz - {language === 'es' ? 'Todos los derechos reservados' : 'All rights reserved'}</p>
        </div>
      </footer>
    </div>
  );
}
