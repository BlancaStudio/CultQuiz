/**
 * Lógica de análisis de personalidades homeopáticas
 * Basado en el sistema de 5 personalidades miásmicas
 */

export type PersonalityType = 'psora' | 'psycosis' | 'syphilis' | 'tuberculinum' | 'carcinocinum';

export interface PersonalityScore {
  psora: number;
  psycosis: number;
  syphilis: number;
  tuberculinum: number;
  carcinocinum: number;
}

export interface PersonalityAnalysis extends Record<string, unknown> {
  dominantPersonality: PersonalityType;
  scores: PersonalityScore;
  percentages: Record<PersonalityType, number>;
  activeSymptoms: {
    total: number;
    byRubro: Record<string, number>;
  };
  feedback: string;
}

/**
 * Calcular puntuaciones de personalidad basadas en respuestas
 */
export function calculatePersonalityScores(
  responses: Record<number, string[]>,
  questionData: Array<{ id: number; personalidades: Record<PersonalityType, string> }>
): PersonalityScore {
  const scores: PersonalityScore = {
    psora: 0,
    psycosis: 0,
    syphilis: 0,
    tuberculinum: 0,
    carcinocinum: 0,
  };

  // Iterar sobre respuestas
  for (const [questionIdStr, selectedPersonalities] of Object.entries(responses)) {
    const questionId = parseInt(questionIdStr);
    const question = questionData.find(q => q.id === questionId);

    if (!question) continue;

    // Incrementar puntuación para cada personalidad seleccionada
    for (const personality of selectedPersonalities) {
      if (personality in scores) {
        scores[personality as PersonalityType]++;
      }
    }
  }

  return scores;
}

/**
 * Obtener personalidad dominante
 */
export function getDominantPersonality(scores: PersonalityScore): PersonalityType {
  let maxScore = 0;
  let dominant: PersonalityType = 'psora';

  for (const [personality, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      dominant = personality as PersonalityType;
    }
  }

  return dominant;
}

/**
 * Calcular porcentajes de personalidades
 */
export function calculatePercentages(scores: PersonalityScore): Record<PersonalityType, number> {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages: Record<PersonalityType, number> = {
    psora: 0,
    psycosis: 0,
    syphilis: 0,
    tuberculinum: 0,
    carcinocinum: 0,
  };

  if (total === 0) return percentages;

  for (const personality in scores) {
    percentages[personality as PersonalityType] = Math.round(
      (scores[personality as PersonalityType] / total) * 100
    );
  }

  return percentages;
}

/**
 * Generar feedback personalizado según personalidad dominante
 */
export function generateFeedback(personality: PersonalityType, language: 'es' | 'en' | 'fr' | 'ca' = 'es'): string {
  const feedbackMap: Record<PersonalityType, Record<string, string>> = {
    psora: {
      es: 'Tu perfil sugiere una personalidad Psórica: tendencia a la preocupación crónica, miedo al fracaso y necesidad de seguridad. Buscas estabilidad y tiendes a rumiar sobre problemas. Tu bienestar mejora con rutinas claras y apoyo emocional.',
      en: 'Your profile suggests a Psoric personality: tendency toward chronic worry, fear of failure, and need for security. You seek stability and tend to ruminate on problems. Your wellness improves with clear routines and emotional support.',
      fr: 'Votre profil suggère une personnalité Psorique : tendance à l\'inquiétude chronique, peur de l\'échec et besoin de sécurité. Vous recherchez la stabilité et avez tendance à ruminer sur les problèmes. Votre bien-être s\'améliore avec des routines claires et un soutien émotionnel.',
      ca: 'El teu perfil suggereix una personalitat Psòrica: tendència a la preocupació crònica, por al fracàs i necessitat de seguretat. Busques estabilitat i tends a ruminiar sobre problemes. El teu benestar millora amb rutines clares i suport emocional.',
    },
    psycosis: {
      es: 'Tu perfil sugiere una personalidad Psycótica: rigidez mental, dificultad para cambiar perspectivas y control obsesivo. Tiendes a fijarte en detalles y a mantener patrones rígidos. Tu bienestar mejora cuando aprendes a flexibilizar tu pensamiento.',
      en: 'Your profile suggests a Psycotic personality: mental rigidity, difficulty changing perspectives, and obsessive control. You tend to fixate on details and maintain rigid patterns. Your wellness improves when you learn to make your thinking more flexible.',
      fr: 'Votre profil suggère une personnalité Psycotique : rigidité mentale, difficulté à changer de perspective et contrôle obsessionnel. Vous avez tendance à vous fixer sur les détails et à maintenir des schémas rigides. Votre bien-être s\'améliore lorsque vous apprenez à assouplir votre pensée.',
      ca: 'El teu perfil suggereix una personalitat Psicòtica: rigidesa mental, dificultats per canviar perspectives i control obsessiu. Tends a fixar-te en detalls i a mantenir patrons rígids. El teu benestar millora quan aprens a flexibilitzar el teu pensament.',
    },
    syphilis: {
      es: 'Tu perfil sugiere una personalidad Sifilítica: tendencia a la destructividad, ira intensa y desesperanza. Experimentas emociones extremas y conflictos internos profundos. Tu bienestar mejora con expresión emocional saludable y límites claros.',
      en: 'Your profile suggests a Syphilitic personality: tendency toward destructiveness, intense anger, and hopelessness. You experience extreme emotions and deep internal conflicts. Your wellness improves with healthy emotional expression and clear boundaries.',
      fr: 'Votre profil suggère une personnalité Syphilitique : tendance à la destructivité, colère intense et désespoir. Vous ressentez des émotions extrêmes et des conflits internes profonds. Votre bien-être s\'améliore avec une expression émotionnelle saine et des limites claires.',
      ca: 'El teu perfil suggereix una personalitat Sifilítica: tendència a la destructivitat, ira intensa i desesperança. Experimentas emocions extremes i conflictes interns profunds. El teu benestar millora amb expressió emocional saludable i límits clars.',
    },
    tuberculinum: {
      es: 'Tu perfil sugiere una personalidad Tuberculínica: inquietud constante, necesidad de cambio y búsqueda de novedad. Eres impulsivo, adaptable pero con dificultad para comprometerte. Tu bienestar mejora con actividad física y nuevas experiencias.',
      en: 'Your profile suggests a Tuberculous personality: constant restlessness, need for change, and search for novelty. You are impulsive, adaptable but struggle with commitment. Your wellness improves with physical activity and new experiences.',
      fr: 'Votre profil suggère une personnalité Tuberculeuse : agitation constante, besoin de changement et recherche de nouveauté. Vous êtes impulsif, adaptable mais avez du mal à vous engager. Votre bien-être s\'améliore avec l\'activité physique et les nouvelles expériences.',
      ca: 'El teu perfil suggereix una personalitat Tuberculínica: inquietud constant, necessitat de canvi i cerca de novetat. Ets impulsiu, adaptable però amb dificultats per comprometre\'t. El teu benestar millora amb activitat física i noves experiències.',
    },
    carcinocinum: {
      es: 'Tu perfil sugiere una personalidad Carcinogénica: autoexigencia extrema, perfeccionismo y ansiedad anticipatoria. Asumes responsabilidades excesivas y tienes miedo a decepcionar. Tu bienestar mejora cuando aprendes a delegar y a ser más compasivo contigo mismo.',
      en: 'Your profile suggests a Carcinogenic personality: extreme self-demand, perfectionism, and anticipatory anxiety. You assume excessive responsibilities and fear disappointing others. Your wellness improves when you learn to delegate and be more compassionate with yourself.',
      fr: 'Votre profil suggère une personnalité Carcinogène : auto-exigence extrême, perfectionnisme et anxiété anticipatoire. Vous assumez des responsabilités excessives et craignez de décevoir. Votre bien-être s\'améliore lorsque vous apprenez à déléguer et à être plus compatissant envers vous-même.',
      ca: 'El teu perfil suggereix una personalitat Carcinogènica: autoexigència extrema, perfeccionisme i ansietat anticipatòria. Assumes responsabilitats excessives i tens por de decebre. El teu benestar millora quan aprens a delegar i a ser més compassiu amb tu mateix.',
    },
  };

  return feedbackMap[personality][language] || feedbackMap[personality].es;
}

/**
 * Realizar análisis completo de personalidad
 */
export function analyzePersonality(
  responses: Record<number, string[]>,
  questionData: Array<{ id: number; rubro: string; personalidades: Record<PersonalityType, string> }>,
  language: 'es' | 'en' | 'fr' | 'ca' = 'es'
): PersonalityAnalysis {
  const scores = calculatePersonalityScores(responses, questionData);
  const dominant = getDominantPersonality(scores);
  const percentages = calculatePercentages(scores);

  // Calcular síntomas activos por rubro
  const activeSymptomsByRubro: Record<string, number> = {};
  let totalActiveSymptoms = 0;

  for (const questionId in responses) {
    const question = questionData.find(q => q.id === parseInt(questionId));
    if (question) {
      activeSymptomsByRubro[question.rubro] = (activeSymptomsByRubro[question.rubro] || 0) + 1;
      totalActiveSymptoms++;
    }
  }

  return {
    dominantPersonality: dominant,
    scores,
    percentages,
    activeSymptoms: {
      total: totalActiveSymptoms,
      byRubro: activeSymptomsByRubro,
    },
    feedback: generateFeedback(dominant, language),
  };
}
