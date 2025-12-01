import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import PsychedelicBackground from '@/components/PsychedelicBackground';
import { useLocation } from 'wouter';
import { Users, Briefcase, Heart, Zap } from 'lucide-react';

export default function ProfessionalConnect() {
  const { language, setLanguage } = useSession();
  const [, setLocation] = useLocation();
  const [selectedRole, setSelectedRole] = useState<'user' | 'professional' | null>(null);

  const translations = getTranslation(language);

  const roles = [
    {
      id: 'user',
      icon: Users,
      title: {
        es: 'Soy Usuario',
        en: 'I am a User',
        fr: 'Je suis un Utilisateur',
        ca: 'Soc un Usuari',
      },
      description: {
        es: 'Realiza el quiz y descubre tu perfil de bienestar',
        en: 'Take the quiz and discover your wellness profile',
        fr: 'Passez le quiz et découvrez votre profil de bien-être',
        ca: 'Realitza el quiz i descobreix el teu perfil de benestar',
      },
      color: 'from-[#FF1493] to-[#FF69B4]',
    },
    {
      id: 'professional',
      icon: Briefcase,
      title: {
        es: 'Soy Profesional',
        en: 'I am a Professional',
        fr: 'Je suis un Professionnel',
        ca: 'Soc un Professional',
      },
      description: {
        es: 'Conecta con usuarios y ofrece tus servicios',
        en: 'Connect with users and offer your services',
        fr: 'Connectez-vous avec les utilisateurs et offrez vos services',
        ca: 'Connecta amb usuaris i ofereix els teus serveis',
      },
      color: 'from-[#00F0FF] to-[#00CED1]',
    },
  ];

  const handleSelectRole = (role: 'user' | 'professional') => {
    setSelectedRole(role);
    if (role === 'user') {
      setLocation('/quiz');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      {/* Fondo psicodélico */}
      <PsychedelicBackground />

      {/* Contenido */}
      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                  CulturenessHome.Quiz
                </h1>
                <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
                  Conecta con tu Comunidad de Bienestar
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
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-6xl">
            {/* Título y descripción */}
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black text-[#FF1493] mb-4 tracking-wider uppercase">
                {language === 'es' && '¿Quién Eres?'}
                {language === 'en' && 'Who Are You?'}
                {language === 'fr' && 'Qui Êtes-Vous ?'}
                {language === 'ca' && 'Qui Ets?'}
              </h2>
              <p className="text-xl text-[#00F0FF] font-bold">
                {language === 'es' && 'Elige tu rol para acceder a la experiencia personalizada'}
                {language === 'en' && 'Choose your role to access your personalized experience'}
                {language === 'fr' && 'Choisissez votre rôle pour accéder à votre expérience personnalisée'}
                {language === 'ca' && 'Tria el teu rol per accedir a la teva experiència personalitzada'}
              </p>
            </div>

            {/* Tarjetas de roles */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <div
                    key={role.id}
                    onClick={() => handleSelectRole(role.id as 'user' | 'professional')}
                    className="group cursor-pointer"
                  >
                    <div className="flow-container quantum-glow p-8 h-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#FF1493]">
                      <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${role.color} mb-6 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-8 h-8 text-[#0a0e27]" />
                      </div>

                      <h3 className="text-2xl font-black text-[#FF1493] mb-3 uppercase tracking-wider">
                        {role.title[language as keyof typeof role.title]}
                      </h3>

                      <p className="text-[#00F0FF] font-bold mb-6 leading-relaxed">
                        {role.description[language as keyof typeof role.description]}
                      </p>

                      <Button
                        className={`w-full bg-gradient-to-r ${role.color} text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg active:scale-95 uppercase tracking-wider text-lg`}
                      >
                        {language === 'es' && 'Continuar'}
                        {language === 'en' && 'Continue'}
                        {language === 'fr' && 'Continuer'}
                        {language === 'ca' && 'Continuar'}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sección de beneficios */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="flow-container quantum-glow p-6 text-center">
                <Heart className="w-12 h-12 text-[#FF1493] mx-auto mb-4" />
                <h4 className="text-lg font-black text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Privacidad'}
                  {language === 'en' && 'Privacy'}
                  {language === 'fr' && 'Confidentialité'}
                  {language === 'ca' && 'Privacitat'}
                </h4>
                <p className="text-sm text-[#00F0FF] font-bold">
                  {language === 'es' && 'Tus datos están completamente protegidos'}
                  {language === 'en' && 'Your data is completely protected'}
                  {language === 'fr' && 'Vos données sont complètement protégées'}
                  {language === 'ca' && 'Les teves dades estan completament protegides'}
                </p>
              </div>

              <div className="flow-container quantum-glow p-6 text-center">
                <Zap className="w-12 h-12 text-[#00F0FF] mx-auto mb-4" />
                <h4 className="text-lg font-black text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Rápido'}
                  {language === 'en' && 'Fast'}
                  {language === 'fr' && 'Rapide'}
                  {language === 'ca' && 'Ràpid'}
                </h4>
                <p className="text-sm text-[#00F0FF] font-bold">
                  {language === 'es' && 'Acceso inmediato a todas las funciones'}
                  {language === 'en' && 'Immediate access to all features'}
                  {language === 'fr' && 'Accès immédiat à toutes les fonctionnalités'}
                  {language === 'ca' && 'Accés immediat a totes les funcionalitats'}
                </p>
              </div>

              <div className="flow-container quantum-glow p-6 text-center">
                <Users className="w-12 h-12 text-[#FF1493] mx-auto mb-4" />
                <h4 className="text-lg font-black text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Comunidad'}
                  {language === 'en' && 'Community'}
                  {language === 'fr' && 'Communauté'}
                  {language === 'ca' && 'Comunitat'}
                </h4>
                <p className="text-sm text-[#00F0FF] font-bold">
                  {language === 'es' && 'Conecta con profesionales y usuarios'}
                  {language === 'en' && 'Connect with professionals and users'}
                  {language === 'fr' && 'Connectez-vous avec des professionnels et des utilisateurs'}
                  {language === 'ca' && 'Connecta amb professionals i usuaris'}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-8 border-t border-[#FF1493]">
              <p className="text-xs text-[#00F0FF] font-bold uppercase">
                {language === 'es' && '¿Preguntas? Contacta con nosotros'}
                {language === 'en' && 'Questions? Contact us'}
                {language === 'fr' && 'Des questions ? Contactez-nous'}
                {language === 'ca' && 'Preguntes? Contacta amb nosaltres'}
              </p>
              <p className="text-xs text-[#FF1493] font-bold mt-2">
                Email: info@culturenesshome.com | Tel: +34 643 831 241
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
