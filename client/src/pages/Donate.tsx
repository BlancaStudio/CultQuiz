import React from 'react';
import { Button } from '@/components/ui/button';
import { Heart, Coffee, ExternalLink } from 'lucide-react';
import PsychedelicBackground from '@/components/PsychedelicBackground';

const Donate: React.FC = () => {
  const donationLink = "https://studio.buymeacoffee.com/dashboard";

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      <PsychedelicBackground />

      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
              Hacer un Donativo
            </h1>
            <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
              Apoya nuestro proyecto
            </p>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Sección principal */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up mb-12">
              <div className="flex justify-center mb-8">
                <Heart className="h-20 w-20 text-[#FF1493] animate-float" />
              </div>

              <h2 className="text-3xl font-black text-[#FF1493] tracking-wider uppercase mb-6 text-center">
                Apoya Nuestro Proyecto
              </h2>

              <p className="text-[#00F0FF] leading-relaxed font-bold text-lg text-center mb-8">
                Tu generosidad nos ayuda a mantener y mejorar la aplicación CulturenessHome, permitiéndonos seguir ofreciendo herramientas y análisis de calidad para el bienestar integral de nuestros usuarios.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Tarjeta de donativo */}
                <div className="bg-gradient-to-br from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-xl p-8 text-center">
                  <Coffee className="h-16 w-16 text-[#FF1493] mx-auto mb-6 animate-float" />
                  <h3 className="text-2xl font-black text-[#FF1493] uppercase mb-4">Buy Me a Coffee</h3>
                  <p className="text-[#00F0FF] font-bold mb-6">
                    Realiza un donativo a través de nuestra página en Buy Me a Coffee. Cada café nos ayuda a continuar desarrollando mejoras.
                  </p>
                  <a href={donationLink} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full px-6 py-4 font-black uppercase bg-gradient-to-r from-[#FF1493] to-[#00F0FF] hover:from-[#FF1493]/80 hover:to-[#00F0FF]/80 text-white rounded-xl shadow-lg shadow-[#FF1493] flex items-center justify-center gap-2">
                      <ExternalLink className="h-5 w-5" />
                      Ir a Buy Me a Coffee
                    </Button>
                  </a>
                  <p className="text-[#00F0FF] font-bold text-sm mt-4">
                    Serás redirigido a nuestra página de donativos
                  </p>
                </div>

                {/* Información adicional */}
                <div className="bg-gradient-to-br from-[#00F0FF]/10 to-[#39FF14]/10 border-2 border-[#00F0FF] rounded-xl p-8">
                  <h3 className="text-2xl font-black text-[#00F0FF] uppercase mb-6">¿Por Qué Donar?</h3>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <span className="text-[#FF1493] font-black text-xl">✨</span>
                      <div>
                        <p className="text-[#FF1493] font-black uppercase text-sm">Mejoras Continuas</p>
                        <p className="text-[#00F0FF] font-bold text-sm">Ayudas a financiar nuevas funcionalidades y mejoras.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#00F0FF] font-black text-xl">🔒</span>
                      <div>
                        <p className="text-[#FF1493] font-black uppercase text-sm">Privacidad Garantizada</p>
                        <p className="text-[#00F0FF] font-bold text-sm">Mantenemos nuestro compromiso con la privacidad y seguridad.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#39FF14] font-black text-xl">🌱</span>
                      <div>
                        <p className="text-[#FF1493] font-black uppercase text-sm">Desarrollo Sostenible</p>
                        <p className="text-[#00F0FF] font-bold text-sm">Garantizamos el desarrollo continuo de la plataforma.</p>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-[#FF1493] font-black text-xl">❤️</span>
                      <div>
                        <p className="text-[#FF1493] font-black uppercase text-sm">Comunidad</p>
                        <p className="text-[#00F0FF] font-bold text-sm">Eres parte de una comunidad comprometida con el bienestar.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sección de agradecimiento */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up text-center">
              <h2 className="text-2xl font-black text-[#FF1493] tracking-wider uppercase mb-4">
                ¡Gracias por tu Apoyo!
              </h2>
              <p className="text-[#00F0FF] font-bold text-lg">
                Cada contribución, sin importar el tamaño, nos ayuda a seguir adelante y mejorar la experiencia de todos nuestros usuarios.
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-t-2 border-[#FF1493] mt-12">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center">
            <p className="text-[#00F0FF] font-bold text-xs uppercase">
              © 2025 CulturenessHome. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Donate;
