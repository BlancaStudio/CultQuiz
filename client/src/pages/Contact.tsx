import { useState } from 'react';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Contact() {
  const { language, setLanguage } = useSession();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const translations = getTranslation(language);

  const contactContent = {
    es: {
      title: 'Contacto',
      description: 'Nos encantaría escucharte. Ponte en contacto con nosotros para cualquier pregunta o sugerencia.',
      form: {
        name: 'Nombre (opcional)',
        email: 'Correo electrónico',
        message: 'Mensaje',
        submit: 'Enviar mensaje',
      },
      info: {
        email: 'Email',
        phone: 'Teléfono',
        address: 'Dirección',
      },
      donations: {
        title: 'Apoya nuestro trabajo',
        description: 'CulturenessHome es un proyecto sin ánimo de lucro. Si te ha sido útil, considera hacer una donación para ayudarnos a mantener viva la cultura participativa del bienestar.',
        methods: [
          { name: 'Bizum', value: '+34 664 375 455', icon: '💳' },
          { name: 'Buy Me a Coffee', value: 'buymeacoffee.com/aidatavansg', icon: '☕' },
        ],
      },
      social: {
        title: 'Síguenos en redes sociales',
        platforms: [
          { name: 'Facebook', handle: '@aidaresearcheson' },
          { name: 'Twitch', handle: '@blancasample' },
          { name: 'Portfolio', url: 'tfgamers.myportfolio.com' },
        ],
      },
    },
    en: {
      title: 'Contact',
      description: 'We would love to hear from you. Get in touch with us for any questions or suggestions.',
      form: {
        name: 'Name (optional)',
        email: 'Email',
        message: 'Message',
        submit: 'Send Message',
      },
      info: {
        email: 'Email',
        phone: 'Phone',
        address: 'Address',
      },
      donations: {
        title: 'Support Our Work',
        description: 'CulturenessHome is a non-profit project. If it has been helpful, consider making a donation to help us keep the participatory culture of wellness alive.',
        methods: [
          { name: 'Bizum', value: '+34 664 375 455', icon: '💳' },
          { name: 'Buy Me a Coffee', value: 'buymeacoffee.com/aidatavansg', icon: '☕' },
        ],
      },
      social: {
        title: 'Follow Us on Social Media',
        platforms: [
          { name: 'Facebook', handle: '@aidaresearcheson' },
          { name: 'Twitch', handle: '@blancasample' },
          { name: 'Portfolio', url: 'tfgamers.myportfolio.com' },
        ],
      },
    },
    fr: {
      title: 'Contact',
      description: 'Nous aimerions vous entendre. Contactez-nous pour toute question ou suggestion.',
      form: {
        name: 'Nom (optionnel)',
        email: 'Email',
        message: 'Message',
        submit: 'Envoyer le message',
      },
      info: {
        email: 'Email',
        phone: 'Téléphone',
        address: 'Adresse',
      },
      donations: {
        title: 'Soutenez notre travail',
        description: 'CulturenessHome est un projet à but non lucratif. Si cela vous a été utile, envisagez de faire un don pour nous aider à maintenir la culture participative du bien-être.',
        methods: [
          { name: 'Bizum', value: '+34 664 375 455', icon: '💳' },
          { name: 'Buy Me a Coffee', value: 'buymeacoffee.com/aidatavansg', icon: '☕' },
        ],
      },
      social: {
        title: 'Suivez-nous sur les réseaux sociaux',
        platforms: [
          { name: 'Facebook', handle: '@aidaresearcheson' },
          { name: 'Twitch', handle: '@blancasample' },
          { name: 'Portfolio', url: 'tfgamers.myportfolio.com' },
        ],
      },
    },
    ca: {
      title: 'Contacte',
      description: 'Ens encantaria escoltar-te. Contacta amb nosaltres per a qualsevol pregunta o suggeriment.',
      form: {
        name: 'Nom (opcional)',
        email: 'Correu electrònic',
        message: 'Missatge',
        submit: 'Enviar missatge',
      },
      info: {
        email: 'Email',
        phone: 'Telèfon',
        address: 'Adreça',
      },
      donations: {
        title: 'Suporta el nostre treball',
        description: 'CulturenessHome és un projecte sense afany de lucre. Si t\'ha estat útil, considera fer una donació per ajudar-nos a mantenir viva la cultura participativa del benestar.',
        methods: [
          { name: 'Bizum', value: '+34 664 375 455', icon: '💳' },
          { name: 'Buy Me a Coffee', value: 'buymeacoffee.com/aidatavansg', icon: '☕' },
        ],
      },
      social: {
        title: 'Segueix-nos a les xarxes socials',
        platforms: [
          { name: 'Facebook', handle: '@aidaresearcheson' },
          { name: 'Twitch', handle: '@blancasample' },
          { name: 'Portfolio', url: 'tfgamers.myportfolio.com' },
        ],
      },
    },
  };

  const content = contactContent[language] || contactContent.es;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Cabecera */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">
              CulturenessHome.Quiz
            </h1>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className="px-3 py-2 border border-slate-300 rounded-md text-sm font-medium bg-white hover:bg-slate-50"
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
      <main className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Botón de volver */}
          <Button
            onClick={() => setLocation('/')}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'es' ? 'Volver' : language === 'en' ? 'Back' : language === 'fr' ? 'Retour' : 'Enrere'}
          </Button>

          {/* Información de contacto */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              {content.title}
            </h2>
            <p className="text-slate-700 mb-8">
              {content.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Información de contacto */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">{content.info.email}</p>
                    <p className="text-slate-600">blancasample@outlook.es</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">{content.info.phone}</p>
                    <p className="text-slate-600">+34 664 375 455</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900">{content.info.address}</p>
                    <p className="text-slate-600">C/ Ejemplo 123, 01499 Ciudad, España</p>
                  </div>
                </div>
              </div>

              {/* Formulario de contacto */}
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder={content.form.name}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <input
                  type="email"
                  placeholder={content.form.email}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <textarea
                  placeholder={content.form.message}
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors">
                  {content.form.submit}
                </Button>
              </div>
            </div>
          </div>

          {/* Donativos */}
          <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg shadow-lg p-8 border border-pink-200">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-rose-600" />
              <h3 className="text-2xl font-bold text-slate-900">
                {content.donations.title}
              </h3>
            </div>
            <p className="text-slate-700 mb-6">
              {content.donations.description}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {content.donations.methods.map((method) => (
                <div key={method.name} className="bg-white rounded-lg p-4 border border-pink-200">
                  <p className="text-2xl mb-2">{method.icon}</p>
                  <p className="font-semibold text-slate-900">{method.name}</p>
                  <p className="text-sm text-slate-600 mt-2">{method.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Redes sociales */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              {content.social.title}
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {content.social.platforms.map((platform) => (
                <div key={platform.name} className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="font-semibold text-slate-900">{platform.name}</p>
                  <p className="text-sm text-slate-600 mt-2">
                    {platform.handle || platform.url}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
