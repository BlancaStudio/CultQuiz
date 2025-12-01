/**
 * Validador de respuestas del formulario
 * Asegura que todas las respuestas sean válidas antes de enviar
 */

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface QuestionResponse {
  questionId: number;
  selectedOption?: string;
  isActive: boolean;
}

/**
 * Validar respuestas del formulario
 */
export function validateResponses(
  responses: Record<number, QuestionResponse>,
  totalQuestions: number,
  language: string = 'es'
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Verificar que hay respuestas
  const answeredQuestions = Object.keys(responses).length;
  
  if (answeredQuestions === 0) {
    errors.push(
      language === 'es' 
        ? 'Por favor, responde al menos una pregunta'
        : 'Please answer at least one question'
    );
  }

  // Verificar que todas las preguntas respondidas tienen una opción seleccionada
  for (const [questionId, response] of Object.entries(responses)) {
    if (!response.selectedOption && !response.isActive) {
      warnings.push(
        language === 'es'
          ? `Pregunta ${questionId}: Marca el síntoma como actual o selecciona una opción`
          : `Question ${questionId}: Mark symptom as current or select an option`
      );
    }
  }

  // Verificar cobertura de respuestas
  const coverage = (answeredQuestions / totalQuestions) * 100;
  if (coverage < 50) {
    warnings.push(
      language === 'es'
        ? `Solo has respondido el ${Math.round(coverage)}% del formulario. Se recomienda responder al menos el 50%`
        : `You've only answered ${Math.round(coverage)}% of the form. It's recommended to answer at least 50%`
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Verificar si hay cambios sin guardar
 */
export function hasUnsavedChanges(
  currentResponses: Record<number, QuestionResponse>,
  savedResponses: Record<number, QuestionResponse>
): boolean {
  const currentKeys = Object.keys(currentResponses).sort();
  const savedKeys = Object.keys(savedResponses).sort();

  if (currentKeys.length !== savedKeys.length) {
    return true;
  }

  for (const key of currentKeys) {
    const current = currentResponses[parseInt(key)];
    const saved = savedResponses[parseInt(key)];

    if (
      current?.selectedOption !== saved?.selectedOption ||
      current?.isActive !== saved?.isActive
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Obtener estadísticas de respuestas
 */
export function getResponseStatistics(
  responses: Record<number, QuestionResponse>,
  totalQuestions: number
) {
  const answered = Object.values(responses).filter(r => r.selectedOption).length;
  const active = Object.values(responses).filter(r => r.isActive).length;
  const coverage = (answered / totalQuestions) * 100;

  return {
    answered,
    active,
    coverage: Math.round(coverage),
    pending: totalQuestions - answered,
  };
}
