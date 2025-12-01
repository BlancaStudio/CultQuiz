import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Upload, User, Heart, FileText, BookOpen, Zap } from 'lucide-react';
import PsychedelicBackground from '@/components/PsychedelicBackground';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      <PsychedelicBackground />

      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
              Bienvenido a CulturenessHome
            </h1>
            <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
              Cultura participativa del bienestar
            </p>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-1 px-4 py-12">
          <div className="max-w-6xl mx-auto">
            {/* Sección de introducción */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up mb-12">
              <h2 className="text-3xl font-black text-[#FF1493] tracking-wider uppercase mb-4">
                Nuestro Proyecto
              </h2>
              <p className="text-[#00F0FF] leading-relaxed font-bold text-lg mb-6">
                CulturenessHome es un espacio interactivo dedicado a la <strong>cultura participativa del bienestar</strong>. Nuestro objetivo es proporcionar herramientas para la autogestión de datos y la reflexión personal sobre hábitos y bienestar.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-xl p-6">
                  <h3 className="text-xl font-black text-[#FF1493] uppercase mb-3">Privacidad y Anonimato</h3>
                  <p className="text-[#00F0FF] font-bold">La protección de tus datos es nuestra prioridad. No requerimos información personal identificable.</p>
                </div>
                <div className="bg-gradient-to-br from-[#00F0FF]/10 to-[#39FF14]/10 border-2 border-[#00F0FF] rounded-xl p-6">
                  <h3 className="text-xl font-black text-[#00F0FF] uppercase mb-3">Autogestión</h3>
                  <p className="text-[#00F0FF] font-bold">Te empoderamos para que tomes el control de tus propios datos de bienestar.</p>
                </div>
                <div className="bg-gradient-to-br from-[#39FF14]/10 to-[#FF1493]/10 border-2 border-[#39FF14] rounded-xl p-6">
                  <h3 className="text-xl font-black text-[#39FF14] uppercase mb-3">Reflexión</h3>
                  <p className="text-[#00F0FF] font-bold">Fomentamos la introspección y el análisis personal a través de herramientas interactivas.</p>
                </div>
                <div className="bg-gradient-to-br from-[#FF1493]/10 to-[#39FF14]/10 border-2 border-[#FF1493] rounded-xl p-6">
                  <h3 className="text-xl font-black text-[#FF1493] uppercase mb-3">Bienestar Integral</h3>
                  <p className="text-[#00F0FF] font-bold">Abordamos el bienestar desde una perspectiva cultural y emocional, no solo clínica.</p>
                </div>
              </div>
            </div>

            {/* Sección de funcionalidades principales */}
            <div className="mb-12">
              <h2 className="text-3xl font-black text-[#FF1493] tracking-wider uppercase mb-8 text-center">
                Nuestras Funcionalidades
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Quiz */}
                <Link href="/quiz">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#FF1493] transition-all duration-300 cursor-pointer group h-full">
                    <Zap className="h-12 w-12 text-[#FF1493] mx-auto mb-4 animate-float group-hover:text-[#00F0FF] transition-colors" />
                    <h3 className="text-2xl font-black text-[#FF1493] uppercase mb-2 group-hover:text-[#00F0FF] transition-colors">Quiz Homeopático</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Descubre tu perfil de personalidad a través de nuestro cuestionario interactivo basado en homeopatía.</p>
                  </div>
                </Link>

                {/* Blog */}
                <Link href="/blog">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#00F0FF] transition-all duration-300 cursor-pointer group h-full">
                    <BookOpen className="h-12 w-12 text-[#00F0FF] mx-auto mb-4 animate-float group-hover:text-[#FF1493] transition-colors" />
                    <h3 className="text-2xl font-black text-[#00F0FF] uppercase mb-2 group-hover:text-[#FF1493] transition-colors">Sociedad y Hábitos</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Lee artículos sobre bienestar, personalidades homeopáticas y consejos para mejorar tu calidad de vida.</p>
                  </div>
                </Link>

                {/* Enviar Archivos */}
                <Link href="/send-files">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#39FF14] transition-all duration-300 cursor-pointer group h-full">
                    <Upload className="h-12 w-12 text-[#39FF14] mx-auto mb-4 animate-float group-hover:text-[#FF1493] transition-colors" />
                    <h3 className="text-2xl font-black text-[#39FF14] uppercase mb-2 group-hover:text-[#FF1493] transition-colors">Enviar Archivos</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Sube tus documentos para su procesamiento y análisis personalizado.</p>
                  </div>
                </Link>

                {/* Mi Perfil */}
                <Link href="/profile">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#FF1493] transition-all duration-300 cursor-pointer group h-full">
                    <User className="h-12 w-12 text-[#FF1493] mx-auto mb-4 animate-float group-hover:text-[#00F0FF] transition-colors" />
                    <h3 className="text-2xl font-black text-[#FF1493] uppercase mb-2 group-hover:text-[#00F0FF] transition-colors">Mi Perfil</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Gestiona tu información de cuenta, preferencias y datos personales.</p>
                  </div>
                </Link>

                {/* Donativos */}
                <a href="https://studio.buymeacoffee.com/dashboard" target="_blank" rel="noopener noreferrer">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#00F0FF] transition-all duration-300 cursor-pointer group h-full">
                    <Heart className="h-12 w-12 text-[#00F0FF] mx-auto mb-4 animate-float group-hover:text-[#FF1493] transition-colors" />
                    <h3 className="text-2xl font-black text-[#00F0FF] uppercase mb-2 group-hover:text-[#FF1493] transition-colors">Hacer Donativo</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Apoya nuestro trabajo a través de Buy Me a Coffee y ayúdanos a mejorar continuamente.</p>
                  </div>
                </a>

                {/* Mis Informes */}
                <Link href="/media-reports">
                  <div className="flow-container quantum-glow p-8 rounded-xl interactive-option animate-slide-in-up hover:shadow-2xl hover:shadow-[#39FF14] transition-all duration-300 cursor-pointer group h-full">
                    <FileText className="h-12 w-12 text-[#39FF14] mx-auto mb-4 animate-float group-hover:text-[#FF1493] transition-colors" />
                    <h3 className="text-2xl font-black text-[#39FF14] uppercase mb-2 group-hover:text-[#FF1493] transition-colors">Mis Informes</h3>
                    <p className="text-[#00F0FF] font-bold text-sm">Accede a tus archivos PDF, reportes generados e informes personalizados.</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Sección de CTA */}
            <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up text-center">
              <h2 className="text-3xl font-black text-[#FF1493] tracking-wider uppercase mb-4">
                Comienza Tu Viaje
              </h2>
              <p className="text-[#00F0FF] font-bold text-lg mb-8">
                Descubre tu perfil de personalidad homeopática y obtén insights personalizados sobre tu bienestar.
              </p>
              <Link href="/quiz">
                <Button className="px-8 py-6 text-lg font-black uppercase bg-gradient-to-r from-[#FF1493] to-[#00F0FF] hover:from-[#FF1493]/80 hover:to-[#00F0FF]/80 text-white rounded-xl shadow-lg shadow-[#FF1493]">
                  Comenzar Quiz Ahora
                </Button>
              </Link>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-t-2 border-[#FF1493] mt-12">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-black text-[#FF1493] uppercase mb-4">Contacto</h3>
                <p className="text-[#00F0FF] font-bold text-sm">
                  📧 info@culturenesshome.com<br />
                  📱 643 831 241
                </p>
              </div>
              <div>
                <h3 className="text-lg font-black text-[#FF1493] uppercase mb-4">Enlaces</h3>
                <div className="space-y-2">
                  <Link href="/privacy">
                    <p className="text-[#00F0FF] font-bold text-sm hover:text-[#FF1493] transition-colors cursor-pointer">Privacidad</p>
                  </Link>
                  <Link href="/contact">
                    <p className="text-[#00F0FF] font-bold text-sm hover:text-[#FF1493] transition-colors cursor-pointer">Contacto</p>
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-[#FF1493] uppercase mb-4">Redes Sociales</h3>
                <p className="text-[#00F0FF] font-bold text-sm">
                  Síguenos en nuestras redes sociales para mantenerte actualizado.
                </p>
              </div>
            </div>
            <div className="border-t-2 border-[#FF1493] pt-6 text-center">
              <p className="text-[#00F0FF] font-bold text-xs uppercase">
                © 2025 CulturenessHome. Todos los derechos reservados. | Privacidad y Seguridad Garantizadas
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;
