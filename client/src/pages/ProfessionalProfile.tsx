import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import PsychedelicBackground from '@/components/PsychedelicBackground';
import { useLocation } from 'wouter';
import { ArrowLeft, Upload, Save, Eye, EyeOff } from 'lucide-react';

export default function ProfessionalProfile() {
  const { language, setLanguage } = useSession();
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    bio: '',
    experience: '',
    certifications: '',
    website: '',
    services: '',
  });

  const translations = getTranslation(language);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // Guardar datos del profesional
    console.log('Guardando perfil profesional:', formData);
    setIsEditing(false);
  };

  const specializations = {
    es: [
      'Homeópata',
      'Terapeuta Holístico',
      'Coach de Bienestar',
      'Naturópata',
      'Psicólogo',
      'Médico Alternativo',
      'Otro',
    ],
    en: [
      'Homeopath',
      'Holistic Therapist',
      'Wellness Coach',
      'Naturopath',
      'Psychologist',
      'Alternative Medicine Doctor',
      'Other',
    ],
    fr: [
      'Homéopathe',
      'Thérapeute Holistique',
      'Coach Bien-être',
      'Naturopathe',
      'Psychologue',
      'Médecin Alternatif',
      'Autre',
    ],
    ca: [
      'Homeòpata',
      'Terapeuta Holístic',
      'Coach de Benestar',
      'Naturòpata',
      'Psicòleg',
      'Metge Alternatiu',
      'Altre',
    ],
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
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setLocation('/professional-connect')}
                  className="p-2 hover:bg-[#FF1493]/20 rounded-lg transition-all"
                >
                  <ArrowLeft className="w-6 h-6 text-[#FF1493]" />
                </button>
                <div>
                  <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                    {language === 'es' && 'Perfil Profesional'}
                    {language === 'en' && 'Professional Profile'}
                    {language === 'fr' && 'Profil Professionnel'}
                    {language === 'ca' && 'Perfil Professional'}
                  </h1>
                </div>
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
          <div className="w-full max-w-4xl">
            {/* Botones de acción */}
            <div className="flex gap-4 mb-8 justify-end">
              <Button
                onClick={() => setShowPreview(!showPreview)}
                variant="outline"
                className="border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider flex items-center gap-2"
              >
                {showPreview ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    {language === 'es' && 'Ocultar Vista Previa'}
                    {language === 'en' && 'Hide Preview'}
                    {language === 'fr' && 'Masquer Aperçu'}
                    {language === 'ca' && 'Amagar Vista Prèvia'}
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    {language === 'es' && 'Ver Vista Previa'}
                    {language === 'en' && 'Show Preview'}
                    {language === 'fr' && 'Afficher Aperçu'}
                    {language === 'ca' && 'Mostrar Vista Prèvia'}
                  </>
                )}
              </Button>
              <Button
                onClick={() => setIsEditing(!isEditing)}
                className="bg-gradient-to-r from-[#FF1493] to-[#00F0FF] text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-[#FF1493] active:scale-95 uppercase tracking-wider flex items-center gap-2"
              >
                {isEditing ? (
                  <>
                    <Save className="w-4 h-4" />
                    {language === 'es' && 'Guardar'}
                    {language === 'en' && 'Save'}
                    {language === 'fr' && 'Enregistrer'}
                    {language === 'ca' && 'Guardar'}
                  </>
                ) : (
                  <>
                    {language === 'es' && 'Editar Perfil'}
                    {language === 'en' && 'Edit Profile'}
                    {language === 'fr' && 'Modifier le Profil'}
                    {language === 'ca' && 'Editar Perfil'}
                  </>
                )}
              </Button>
            </div>

            {/* Formulario */}
            <div className="flow-container quantum-glow p-8">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {/* Nombre */}
                <div>
                  <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                    {language === 'es' && 'Nombre Completo'}
                    {language === 'en' && 'Full Name'}
                    {language === 'fr' && 'Nom Complet'}
                    {language === 'ca' && 'Nom Complet'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder={language === 'es' ? 'Tu nombre' : language === 'en' ? 'Your name' : language === 'fr' ? 'Votre nom' : 'El teu nom'}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="tu@email.com"
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                    {language === 'es' && 'Teléfono'}
                    {language === 'en' && 'Phone'}
                    {language === 'fr' && 'Téléphone'}
                    {language === 'ca' && 'Telèfon'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="+34 600 000 000"
                  />
                </div>

                {/* Especialización */}
                <div>
                  <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                    {language === 'es' && 'Especialización'}
                    {language === 'en' && 'Specialization'}
                    {language === 'fr' && 'Spécialisation'}
                    {language === 'ca' && 'Especialització'}
                  </label>
                  <select
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">{language === 'es' ? 'Selecciona una especialización' : language === 'en' ? 'Select a specialization' : language === 'fr' ? 'Sélectionnez une spécialisation' : 'Selecciona una especialització'}</option>
                    {specializations[language as keyof typeof specializations].map(spec => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Biografía */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Biografía'}
                  {language === 'en' && 'Biography'}
                  {language === 'fr' && 'Biographie'}
                  {language === 'ca' && 'Biografia'}
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  rows={4}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                  placeholder={language === 'es' ? 'Cuéntanos sobre ti...' : language === 'en' ? 'Tell us about yourself...' : language === 'fr' ? 'Parlez-nous de vous...' : 'Parla sobre tu...'}
                />
              </div>

              {/* Experiencia */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Años de Experiencia'}
                  {language === 'en' && 'Years of Experience'}
                  {language === 'fr' && 'Années d\'Expérience'}
                  {language === 'ca' && 'Anys d\'Experiència'}
                </label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="0"
                />
              </div>

              {/* Certificaciones */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Certificaciones'}
                  {language === 'en' && 'Certifications'}
                  {language === 'fr' && 'Certifications'}
                  {language === 'ca' && 'Certificacions'}
                </label>
                <textarea
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  rows={3}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                  placeholder={language === 'es' ? 'Tus certificaciones...' : language === 'en' ? 'Your certifications...' : language === 'fr' ? 'Vos certifications...' : 'Les teves certificacions...'}
                />
              </div>

              {/* Website */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Sitio Web'}
                  {language === 'en' && 'Website'}
                  {language === 'fr' && 'Site Web'}
                  {language === 'ca' && 'Lloc Web'}
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="https://tuwebsite.com"
                />
              </div>

              {/* Servicios */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-[#FF1493] mb-2 uppercase">
                  {language === 'es' && 'Servicios Ofrecidos'}
                  {language === 'en' && 'Services Offered'}
                  {language === 'fr' && 'Services Offerts'}
                  {language === 'ca' && 'Serveis Oferts'}
                </label>
                <textarea
                  name="services"
                  value={formData.services}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  rows={3}
                  className="w-full px-4 py-2 bg-gradient-to-r from-[#FF1493]/10 to-[#00F0FF]/10 border-2 border-[#FF1493] rounded-lg text-[#00F0FF] font-bold placeholder-[#00F0FF]/50 focus:outline-none focus:border-[#00F0FF] disabled:opacity-50 disabled:cursor-not-allowed resize-none"
                  placeholder={language === 'es' ? 'Describe tus servicios...' : language === 'en' ? 'Describe your services...' : language === 'fr' ? 'Décrivez vos services...' : 'Descriu els teus serveis...'}
                />
              </div>

              {/* Botón de guardar */}
              {isEditing && (
                <div className="flex gap-4">
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-[#FF1493] to-[#00F0FF] text-[#0a0e27] font-black py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-[#FF1493] active:scale-95 uppercase tracking-wider"
                  >
                    {language === 'es' && 'Guardar Cambios'}
                    {language === 'en' && 'Save Changes'}
                    {language === 'fr' && 'Enregistrer les Modifications'}
                    {language === 'ca' && 'Guardar Canvis'}
                  </Button>
                  <Button
                    onClick={() => setIsEditing(false)}
                    variant="outline"
                    className="flex-1 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider"
                  >
                    {language === 'es' && 'Cancelar'}
                    {language === 'en' && 'Cancel'}
                    {language === 'fr' && 'Annuler'}
                    {language === 'ca' && 'Cancelar'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
