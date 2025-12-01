/**
 * Componente de fondo etéreo con ilustraciones estilo laboratorio cuántico
 * Simula transparencias, partículas y energía en el cielo
 */

export function EtherealBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Fondo base con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-[#F5F5F0] to-[#FAFAF8]" />

      {/* SVG con ilustraciones etéreas */}
      <svg
        className="absolute inset-0 w-full h-full opacity-40"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradientes etéreos */}
          <linearGradient id="ethereal-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8D4C4" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#F5A6D3" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D4F5A6" stopOpacity="0.6" />
          </linearGradient>

          <radialGradient id="ethereal-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5A6D3" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F5A6D3" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="ethereal-glow-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4F5A6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4F5A6" stopOpacity="0" />
          </radialGradient>

          <filter id="blur-soft">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
          </filter>

          <filter id="blur-medium">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>
        </defs>

        {/* Círculos etéreos de fondo */}
        <circle cx="200" cy="150" r="120" fill="url(#ethereal-glow-1)" opacity="0.4" filter="url(#blur-medium)" />
        <circle cx="1000" cy="600" r="150" fill="url(#ethereal-glow-2)" opacity="0.3" filter="url(#blur-medium)" />
        <circle cx="600" cy="700" r="100" fill="url(#ethereal-glow-1)" opacity="0.3" filter="url(#blur-medium)" />

        {/* Líneas etéreas - Estructura cuántica */}
        <g stroke="url(#ethereal-gradient-1)" strokeWidth="1.5" opacity="0.5" filter="url(#blur-soft)">
          {/* Red de conexiones */}
          <line x1="150" y1="100" x2="300" y2="250" />
          <line x1="300" y1="250" x2="500" y2="200" />
          <line x1="500" y1="200" x2="700" y2="350" />
          <line x1="700" y1="350" x2="900" y2="250" />
          <line x1="900" y1="250" x2="1050" y2="450" />

          {/* Líneas verticales */}
          <line x1="400" y1="50" x2="400" y2="400" />
          <line x1="800" y1="100" x2="800" y2="500" />
        </g>

        {/* Puntos de energía - Nodos cuánticos */}
        <g fill="url(#ethereal-glow-1)" opacity="0.7">
          <circle cx="150" cy="100" r="4" />
          <circle cx="300" cy="250" r="5" />
          <circle cx="500" cy="200" r="4" />
          <circle cx="700" cy="350" r="5" />
          <circle cx="900" cy="250" r="4" />
          <circle cx="1050" cy="450" r="5" />
        </g>

        {/* Formas geométricas etéreas */}
        <g fill="none" stroke="url(#ethereal-gradient-1)" strokeWidth="1" opacity="0.4" filter="url(#blur-soft)">
          {/* Triángulos */}
          <polygon points="600,100 650,200 550,200" />
          <polygon points="800,500 850,600 750,600" />

          {/* Hexágonos */}
          <polygon points="300,500 330,530 300,560 270,560 240,530 270,500" />
          <polygon points="950,150 980,180 950,210 920,210 890,180 920,150" />
        </g>

        {/* Ondas etéreas - Movimiento cuántico */}
        <g stroke="url(#ethereal-gradient-1)" strokeWidth="1.5" fill="none" opacity="0.3" filter="url(#blur-medium)">
          <path d="M 100 400 Q 200 350 300 400 T 500 400" />
          <path d="M 700 300 Q 800 250 900 300 T 1100 300" />
        </g>
      </svg>

      {/* Capas de transparencia superpuestas */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8]/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#E8D4C4]/10 via-transparent to-[#D4F5A6]/10" />
    </div>
  );
}

export default EtherealBackground;
