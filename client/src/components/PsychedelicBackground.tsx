/**
 * Fondo psicodélico neon con gradientes audaces
 * Simula una atmósfera vibrante y energética
 */

export function PsychedelicBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Fondo base con gradiente neon */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e27] via-[#1a0033] to-[#0a0e27]" />

      {/* Capas de gradientes animadas */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#FF1493]/20 via-transparent to-[#00F0FF]/20 animate-float" />
      <div className="absolute inset-0 bg-gradient-to-bl from-[#9D00FF]/15 via-transparent to-[#39FF14]/15 animate-glow-pulse" />

      {/* SVG con formas geométricas neon */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradientes neon */}
          <linearGradient id="neon-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF1493" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#39FF14" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="neon-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#9D00FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF1493" stopOpacity="0.8" />
          </linearGradient>

          <filter id="neon-glow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>

          <filter id="neon-blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
          </filter>
        </defs>

        {/* Líneas neon geométricas */}
        <g stroke="url(#neon-gradient-1)" strokeWidth="2" opacity="0.6" filter="url(#neon-glow)">
          {/* Triángulos */}
          <polygon points="150,100 250,300 50,300" />
          <polygon points="1050,600 950,400 1150,400" />

          {/* Líneas diagonales */}
          <line x1="0" y1="0" x2="600" y2="800" />
          <line x1="1200" y1="0" x2="600" y2="800" />
          <line x1="0" y1="800" x2="600" y2="0" />
          <line x1="1200" y1="800" x2="600" y2="0" />
        </g>

        {/* Círculos neon */}
        <g fill="none" stroke="url(#neon-gradient-2)" strokeWidth="2" opacity="0.5" filter="url(#neon-glow)">
          <circle cx="300" cy="200" r="100" />
          <circle cx="900" cy="600" r="120" />
          <circle cx="600" cy="400" r="80" />
        </g>

        {/* Puntos de energía */}
        <g fill="#FF1493" opacity="0.8">
          <circle cx="300" cy="200" r="6" filter="url(#neon-glow)" />
          <circle cx="900" cy="600" r="6" filter="url(#neon-glow)" />
          <circle cx="600" cy="400" r="6" filter="url(#neon-glow)" />
        </g>

        {/* Formas geométricas adicionales */}
        <g stroke="url(#neon-gradient-1)" strokeWidth="1.5" fill="none" opacity="0.4" filter="url(#neon-blur)">
          {/* Hexágonos */}
          <polygon points="450,150 500,175 500,225 450,250 400,225 400,175" />
          <polygon points="750,650 800,675 800,725 750,750 700,725 700,675" />

          {/* Rectángulos */}
          <rect x="200" y="500" width="150" height="100" />
          <rect x="850" y="200" width="120" height="80" />
        </g>
      </svg>

      {/* Capas de ruido y textura */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-transparent to-transparent opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF1493]/5 via-transparent to-[#00F0FF]/5" />
    </div>
  );
}

export default PsychedelicBackground;
