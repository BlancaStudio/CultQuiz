import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { trpc } from '@/lib/trpc';
import { Download, Share2, RotateCcw, Home } from 'lucide-react';
import PsychedelicBackground from '@/components/PsychedelicBackground';
import ResultsChart from '@/components/ResultsChart';
import { downloadResultsAsPDF, shareResults } from '@/lib/pdfExport';
import { useLocation } from 'wouter';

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
  psora: '#FF1493',
  psycosis: '#9D4EDD',
  syphilis: '#FF006E',
  tuberculinum: '#FB5607',
  carcinocinum: '#FFBE0B',
};

const personalityNames: Record<string, Record<string, string>> = {
  psora: { es: 'Psórica', en: 'Psoric', fr: 'Psorique', ca: 'Psòrica' },
  psycosis: { es: 'Psycótica', en: 'Psycotic', fr: 'Psycotique', ca: 'Psicòtica' },
  syphilis: { es: 'Sifilítica', en: 'Syphilitic', fr: 'Syphilitique', ca: 'Sifilítica' },
  tuberculinum: { es: 'Tuberculínica', en: 'Tuberculous', fr: 'Tuberculeuse', ca: 'Tuberculínica' },
  carcinocinum: { es: 'Carcinogénica', en: 'Carcinogenic', fr: 'Carcinogène', ca: 'Carcinogènica' },
};

const personalityDescriptions: Record<string, Record<string, string>> = {
  psora: {
    es: 'La personalidad Psórica se caracteriza por la ansiedad, la inseguridad y la búsqueda de estabilidad. Tienden a ser cautelosos, responsables y preocupados por el futuro.',
    en: 'The Psoric personality is characterized by anxiety, insecurity, and the search for stability. They tend to be cautious, responsible, and concerned about the future.',
    fr: 'La personnalité Psorique se caractérise par l\'anxiété, l\'insécurité et la recherche de stabilité. Ils ont tendance à être prudents, responsables et préoccupés par l\'avenir.',
    ca: 'La personalitat Psòrica es caracteritza per l\'ansietat, la inseguretat i la recerca d\'estabilitat. Tendeixen a ser cautelosos, responsables i preocupats pel futur.',
  },
  psycosis: {
    es: 'La personalidad Psycótica se caracteriza por la intensidad emocional, la impulsividad y la búsqueda de experiencias extremas. Son apasionados y creativos pero pueden ser inestables.',
    en: 'The Psycotic personality is characterized by emotional intensity, impulsivity, and the search for extreme experiences. They are passionate and creative but can be unstable.',
    fr: 'La personnalité Psycotique se caractérise par l\'intensité émotionnelle, l\'impulsivité et la recherche d\'expériences extrêmes. Ils sont passionnés et créatifs mais peuvent être instables.',
    ca: 'La personalitat Psicòtica es caracteritza per la intensitat emocional, la impulsivitat i la recerca d\'experiències extremes. Són apasionats i creatius però poden ser inestables.',
  },
  syphilis: {
    es: 'La personalidad Sifilítica se caracteriza por la agresividad, la destructividad y la búsqueda de poder. Son ambiciosos pero pueden ser despiadados en su persecución de objetivos.',
    en: 'The Syphilitic personality is characterized by aggressiveness, destructiveness, and the pursuit of power. They are ambitious but can be ruthless in their pursuit of goals.',
    fr: 'La personnalité Syphilitique se caractérise par l\'agressivité, la destructivité et la recherche du pouvoir. Ils sont ambitieux mais peuvent être impitoyables dans la poursuite de leurs objectifs.',
    ca: 'La personalitat Sifilítica es caracteritza per l\'agressivitat, la destructivitat i la recerca del poder. Són ambiciosos però poden ser sense pietat en la persecució dels seus objectius.',
  },
  tuberculinum: {
    es: 'La personalidad Tuberculínica se caracteriza por la inquietud, el cambio constante y la búsqueda de novedad. Son aventureros y adaptables pero pueden ser inestables y desorganizados.',
    en: 'The Tuberculous personality is characterized by restlessness, constant change, and the search for novelty. They are adventurous and adaptable but can be unstable and disorganized.',
    fr: 'La personnalité Tuberculeuse se caractérise par l\'agitation, le changement constant et la recherche de nouveauté. Ils sont aventureux et adaptables mais peuvent être instables et désorganisés.',
    ca: 'La personalitat Tuberculínica es caracteritza per la inquietud, el canvi constant i la recerca de novetat. Són aventurers i adaptables però poden ser inestables i desorganitzats.',
  },
  carcinocinum: {
    es: 'La personalidad Carcinogénica se caracteriza por la represión, la rigidez y la acumulación de emociones no expresadas. Son controlados pero pueden sufrir de problemas emocionales acumulados.',
    en: 'The Carcinogenic personality is characterized by repression, rigidity, and the accumulation of unexpressed emotions. They are controlled but can suffer from accumulated emotional problems.',
    fr: 'La personnalité Carcinogène se caractérise par la répression, la rigidité et l\'accumulation d\'émotions non exprimées. Ils sont contrôlés mais peuvent souffrir de problèmes émotionnels accumulés.',
    ca: 'La personalitat Carcinogènica es caracteritza per la repressió, la rigidesa i l\'acumulació d\'emocions no expressades. Són controlats però poden patir problemes emocionals acumulats.',
  },
};

export default function ResultsImproved() {
  const { sessionId, language, setLanguage } = useSession();
  const [analysis, setAnalysis] = useState<PersonalityAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, navigate] = useLocation();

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

  const handleDownload = () => {
    if (analysis) {
      downloadResultsAsPDF(analysis, language);
    }
  };

  const handleShare = () => {
    if (analysis) {
      const dominantName = personalityNames[analysis.dominantPersonality]?.[language] || analysis.dominantPersonality;
      shareResults(dominantName, language);
    }
  };

  const handleNewTest = () => {
    navigate('/');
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

  if (!analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
        <PsychedelicBackground />
        <div className="relative z-10 text-center">
          <p className="text-[#FF1493] font-bold text-lg uppercase">{translations.messages.error}</p>
        </div>
      </div>
    );
  }

  const dominantName = personalityNames[analysis.dominantPersonality]?.[language] || analysis.dominantPersonality;
  const dominantDescription = personalityDescriptions[analysis.dominantPersonality]?.[language] || '';
  const dominantColor = personalityColors[analysis.dominantPersonality];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      <PsychedelicBackground />

      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                  {language === 'es' ? 'Tus Resultados' : language === 'en' ? 'Your Results' : language === 'fr' ? 'Vos Résultats' : 'Els Teus Resultats'}
                </h1>
                <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
                  {language === 'es' ? 'Análisis personalizado de tu bienestar' : language === 'en' ? 'Personalized wellness analysis' : language === 'fr' ? 'Analyse personnalisée de votre bien-être' : 'Anàlisi personalitzat del teu benestar'}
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
        <main className="flex-1 px-4 py-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Tarjeta de personalidad dominante */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up" style={{ borderColor: dominantColor }}>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase mb-2">
                    {language === 'es' ? 'Tu Personalidad Dominante' : language === 'en' ? 'Your Dominant Personality' : language === 'fr' ? 'Votre Personnalité Dominante' : 'La Teva Personalitat Dominant'}
                  </h2>
                  <p className="text-5xl font-black text-[#00F0FF] tracking-wider uppercase">
                    {dominantName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-6xl font-black text-[#FF1493]">
                    {analysis.percentages[analysis.dominantPersonality]}%
                  </p>
                  <p className="text-sm font-bold text-[#00F0FF] uppercase">
                    {language === 'es' ? 'de tu perfil' : language === 'en' ? 'of your profile' : language === 'fr' ? 'de votre profil' : 'del teu perfil'}
                  </p>
                </div>
              </div>

              <p className="text-[#00F0FF] leading-relaxed font-bold">
                {dominantDescription}
              </p>
            </div>

            {/* Gráficas */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up">
              <ResultsChart
                personalityScores={analysis.scores}
                activeSymptoms={analysis.activeSymptoms.byRubro}
                language={language}
              />
            </div>

            {/* Feedback personalizado */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up">
              <h3 className="text-2xl font-black text-[#FF1493] tracking-wider uppercase mb-6">
                {language === 'es' ? 'Feedback Personalizado' : language === 'en' ? 'Personalized Feedback' : language === 'fr' ? 'Feedback Personnalisé' : 'Feedback Personalitzat'}
              </h3>
              <p className="text-[#00F0FF] leading-relaxed font-bold text-lg">
                {analysis.feedback}
              </p>
            </div>

            {/* Botones de acción */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 border-2 border-[#FF1493] bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 hover:from-[#FF1493]/30 hover:to-[#00F0FF]/30 text-[#00F0FF] font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider py-6"
              >
                <Download className="w-5 h-5" />
                {language === 'es' ? 'Descargar PDF' : language === 'en' ? 'Download PDF' : language === 'fr' ? 'Télécharger PDF' : 'Descarregar PDF'}
              </Button>
              <Button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 border-2 border-[#00F0FF] bg-gradient-to-r from-[#00F0FF]/20 to-[#FF1493]/20 hover:from-[#00F0FF]/30 hover:to-[#FF1493]/30 text-[#FF1493] font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider py-6"
              >
                <Share2 className="w-5 h-5" />
                {language === 'es' ? 'Compartir' : language === 'en' ? 'Share' : language === 'fr' ? 'Partager' : 'Compartir'}
              </Button>
              <Button
                onClick={handleNewTest}
                className="flex items-center justify-center gap-2 border-2 border-[#39FF14] bg-gradient-to-r from-[#39FF14]/20 to-[#FF1493]/20 hover:from-[#39FF14]/30 hover:to-[#FF1493]/30 text-[#39FF14] font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider py-6"
              >
                <RotateCcw className="w-5 h-5" />
                {language === 'es' ? 'Nuevo Test' : language === 'en' ? 'New Test' : language === 'fr' ? 'Nouveau Test' : 'Nou Test'}
              </Button>
            </div>

            {/* Botón de inicio */}
            <div className="text-center">
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="flex items-center justify-center gap-2 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider px-6 py-4 mx-auto"
              >
                <Home className="w-5 h-5" />
                {language === 'es' ? 'Ir al Inicio' : language === 'en' ? 'Go to Home' : language === 'fr' ? 'Aller à l\'accueil' : 'Anar a Inici'}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
