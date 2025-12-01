/**
 * Datos del formulario homeopático procesados
 * Estructura: pregunta con 5 opciones de respuesta y mapa de personalidades
 */

export interface QuestionOption {
  id: string;
  text: string;
  personalities: string[]; // Array de personalidades asociadas
}

export interface Question {
  id: number;
  rubro: string;
  pregunta: string;
  opciones: QuestionOption[];
}

// Importar datos del JSON generado
import formularioRaw from './formulario-data.json';

// Procesar datos para crear opciones neutras
export function processFormularioData(): Question[] {
  return formularioRaw.map((item: any) => {
    const personalityKeys = Object.keys(item.personalidades);
    
    // Crear opciones basadas en las personalidades (una por personalidad)
    const opciones: QuestionOption[] = personalityKeys.map((personality, index) => ({
      id: `opt_${item.id}_${index}`,
      text: item.personalidades[personality], // Usar la descripción como texto de opción
      personalities: [personality], // Asociar la personalidad internamente
    }));

    return {
      id: item.id,
      rubro: item.rubro,
      pregunta: item.pregunta,
      opciones: opciones,
    };
  });
}

export const formularioData = processFormularioData();
