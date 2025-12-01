/**
 * Ejemplos célebres y divertidos para las respuestas del quiz
 * Añaden contexto lúdico y entretenido a cada opción
 */

export const celebreExamples: Record<string, string[]> = {
  psora: [
    "🎯 Como Einstein preocupado por el futuro de la física",
    "📚 Como un estudiante nervioso antes del examen",
    "🌍 Como un viajero ansioso por explorar nuevos mundos",
    "💭 Como Descartes dudando de todo",
    "🎨 Como un artista inseguro de su obra",
  ],
  psycosis: [
    "🔬 Como un científico obsesionado con un experimento",
    "🎭 Como un actor atrapado en un personaje",
    "🧩 Como alguien resolviendo un puzzle infinito",
    "💡 Como una mente que no puede dejar de pensar",
    "🌀 Como un remolino de ideas sin fin",
  ],
  syphilis: [
    "⚡ Como un revolucionario desafiando el sistema",
    "🌑 Como alguien en la oscuridad buscando luz",
    "🔥 Como fuego destructivo que quema todo",
    "💀 Como un pensador existencial en crisis",
    "🌊 Como una ola de negatividad inevitable",
  ],
  tuberculinum: [
    "🚀 Como un aventurero inquieto buscando cambio",
    "🎪 Como un acróbata saltando de rama en rama",
    "🌪️ Como el viento que nunca se detiene",
    "🎢 Como montaña rusa de emociones",
    "✈️ Como un nómada sin destino fijo",
  ],
  carcinocinum: [
    "🎪 Como un perfeccionista que teme fallar",
    "👑 Como alguien que carga el peso del mundo",
    "💼 Como un ejecutivo bajo presión extrema",
    "🎯 Como un arquero que nunca falla... o muere",
    "🏔️ Como un alpinista en la cima del estrés",
  ],
};

export const getRandomExample = (personality: string): string => {
  const examples = celebreExamples[personality] || [];
  if (examples.length === 0) return "";
  return examples[Math.floor(Math.random() * examples.length)];
};

export const getExampleForIndex = (personality: string, index: number): string => {
  const examples = celebreExamples[personality] || [];
  return examples[index % examples.length] || "";
};
