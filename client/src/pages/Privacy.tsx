import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

export default function Privacy() {
  const { language, setLanguage } = useSession();
  const [, setLocation] = useLocation();
  const translations = getTranslation(language);

  const privacyContent = {
    es: {
      title: 'Política de Privacidad y Protección de Datos',
      sections: [
        {
          heading: '1. Responsable del Tratamiento',
          content: 'BlancaStudio, representada por Blanca Sample, es responsable del tratamiento de tus datos personales en el contexto de CulturenessHome.Quiz.',
        },
        {
          heading: '2. Datos Personales Recogidos',
          content: 'Únicamente recopilamos:\n- Dirección de correo electrónico (opcional y anónima)\n- Respuestas al cuestionario de bienestar\n- Preferencia de idioma\n- Consentimiento informado',
        },
        {
          heading: '3. Base Legal del Tratamiento',
          content: 'El tratamiento se basa en tu consentimiento explícito (RGPD Art. 6.1.a y LOPDGDD Art. 6). Puedes revocar este consentimiento en cualquier momento.',
        },
        {
          heading: '4. Finalidad del Tratamiento',
          content: 'Tus datos se utilizan exclusivamente para:\n- Proporcionar análisis personalizado de bienestar\n- Mejorar la experiencia del usuario\n- Cumplir con obligaciones legales',
        },
        {
          heading: '5. Almacenamiento y Seguridad',
          content: 'Los datos se almacenan en servidores seguros con encriptación. No compartimos tus datos con terceros sin tu consentimiento explícito.',
        },
        {
          heading: '6. Derechos del Usuario',
          content: 'Tienes derecho a:\n- Acceder a tus datos\n- Rectificar información inexacta\n- Solicitar la eliminación (derecho al olvido)\n- Portabilidad de datos\n- Oposición al tratamiento',
        },
        {
          heading: '7. Eliminación de Datos',
          content: 'Puedes solicitar la eliminación completa de tus datos en cualquier momento. Contacta con nosotros a blancasample@outlook.es.',
        },
        {
          heading: '8. Cumplimiento Normativo',
          content: 'Esta aplicación cumple con:\n- RGPD (Reglamento General de Protección de Datos - UE)\n- LOPDGDD (Ley Orgánica de Protección de Datos - España)\n- GDPR (UK)\n- Regulaciones de privacidad en USA, India y Turquía',
        },
        {
          heading: '9. Contacto',
          content: 'Para cualquier duda sobre privacidad:\nEmail: blancasample@outlook.es\nTeléfono: +34 664 375 455',
        },
      ],
    },
    en: {
      title: 'Privacy Policy and Data Protection',
      sections: [
        {
          heading: '1. Data Controller',
          content: 'BlancaStudio, represented by Blanca Sample, is responsible for processing your personal data in the context of CulturenessHome.Quiz.',
        },
        {
          heading: '2. Personal Data Collected',
          content: 'We only collect:\n- Email address (optional and anonymous)\n- Wellness questionnaire responses\n- Language preference\n- Informed consent',
        },
        {
          heading: '3. Legal Basis for Processing',
          content: 'Processing is based on your explicit consent (GDPR Art. 6.1.a). You can withdraw this consent at any time.',
        },
        {
          heading: '4. Purpose of Processing',
          content: 'Your data is used exclusively for:\n- Providing personalized wellness analysis\n- Improving user experience\n- Complying with legal obligations',
        },
        {
          heading: '5. Storage and Security',
          content: 'Data is stored on secure servers with encryption. We do not share your data with third parties without your explicit consent.',
        },
        {
          heading: '6. User Rights',
          content: 'You have the right to:\n- Access your data\n- Correct inaccurate information\n- Request deletion (right to be forgotten)\n- Data portability\n- Object to processing',
        },
        {
          heading: '7. Data Deletion',
          content: 'You can request complete deletion of your data at any time. Contact us at blancasample@outlook.es.',
        },
        {
          heading: '8. Regulatory Compliance',
          content: 'This application complies with:\n- GDPR (General Data Protection Regulation - EU)\n- UK GDPR\n- Privacy regulations in USA, India, and Turkey',
        },
        {
          heading: '9. Contact',
          content: 'For any privacy concerns:\nEmail: blancasample@outlook.es\nPhone: +34 664 375 455',
        },
      ],
    },
    fr: {
      title: 'Politique de Confidentialité et Protection des Données',
      sections: [
        {
          heading: '1. Responsable du Traitement',
          content: 'BlancaStudio, représentée par Blanca Sample, est responsable du traitement de vos données personnelles dans le contexte de CulturenessHome.Quiz.',
        },
        {
          heading: '2. Données Personnelles Collectées',
          content: 'Nous collectons uniquement:\n- Adresse e-mail (optionnelle et anonyme)\n- Réponses au questionnaire de bien-être\n- Préférence de langue\n- Consentement éclairé',
        },
        {
          heading: '3. Base Juridique du Traitement',
          content: 'Le traitement est basé sur votre consentement explicite (RGPD Art. 6.1.a). Vous pouvez retirer ce consentement à tout moment.',
        },
        {
          heading: '4. Finalité du Traitement',
          content: 'Vos données sont utilisées exclusivement pour:\n- Fournir une analyse personnalisée du bien-être\n- Améliorer l\'expérience utilisateur\n- Respecter les obligations légales',
        },
        {
          heading: '5. Stockage et Sécurité',
          content: 'Les données sont stockées sur des serveurs sécurisés avec chiffrement. Nous ne partageons pas vos données avec des tiers sans votre consentement explicite.',
        },
        {
          heading: '6. Droits de l\'Utilisateur',
          content: 'Vous avez le droit de:\n- Accéder à vos données\n- Corriger les informations inexactes\n- Demander la suppression (droit à l\'oubli)\n- Portabilité des données\n- S\'opposer au traitement',
        },
        {
          heading: '7. Suppression des Données',
          content: 'Vous pouvez demander la suppression complète de vos données à tout moment. Contactez-nous à blancasample@outlook.es.',
        },
        {
          heading: '8. Conformité Réglementaire',
          content: 'Cette application est conforme à:\n- RGPD (Règlement Général sur la Protection des Données - UE)\n- RGPD du Royaume-Uni\n- Réglementations de confidentialité aux USA, en Inde et en Turquie',
        },
        {
          heading: '9. Contact',
          content: 'Pour toute question sur la confidentialité:\nEmail: blancasample@outlook.es\nTéléphone: +34 664 375 455',
        },
      ],
    },
    ca: {
      title: 'Política de Privacitat i Protecció de Dades',
      sections: [
        {
          heading: '1. Responsable del Tractament',
          content: 'BlancaStudio, representada per Blanca Sample, és responsable del tractament de les teves dades personals en el context de CulturenessHome.Quiz.',
        },
        {
          heading: '2. Dades Personals Recollides',
          content: 'Només recopilem:\n- Adreça de correu electrònic (opcional i anònima)\n- Respostes al qüestionari de benestar\n- Preferència d\'idioma\n- Consentiment informat',
        },
        {
          heading: '3. Base Legal del Tractament',
          content: 'El tractament es basa en el teu consentiment explícit (RGPD Art. 6.1.a). Pots revocar aquest consentiment en qualsevol moment.',
        },
        {
          heading: '4. Finalitat del Tractament',
          content: 'Les teves dades s\'utilitzen exclusivament per a:\n- Proporcionar anàlisi personalitzada de benestar\n- Millorar l\'experiència de l\'usuari\n- Complir amb obligacions legals',
        },
        {
          heading: '5. Emmagatzematge i Seguretat',
          content: 'Les dades s\'emmagatzemen en servidors segurs amb encriptació. No compartim les teves dades amb tercers sense el teu consentiment explícit.',
        },
        {
          heading: '6. Drets de l\'Usuari',
          content: 'Tens dret a:\n- Accedir a les teves dades\n- Rectificar informació inexacta\n- Solicitar l\'eliminació (dret a l\'oblit)\n- Portabilitat de dades\n- Oposició al tractament',
        },
        {
          heading: '7. Eliminació de Dades',
          content: 'Pots solicitar l\'eliminació completa de les teves dades en qualsevol moment. Contacta amb nosaltres a blancasample@outlook.es.',
        },
        {
          heading: '8. Conformitat Normativa',
          content: 'Aquesta aplicació compleix amb:\n- RGPD (Reglament General de Protecció de Dades - UE)\n- RGPD del Regne Unit\n- Regulacions de privacitat als USA, Índia i Turquia',
        },
        {
          heading: '9. Contacte',
          content: 'Per a qualsevol dubte sobre privacitat:\nEmail: blancasample@outlook.es\nTelèfon: +34 664 375 455',
        },
      ],
    },
  };

  const content = privacyContent[language] || privacyContent.es;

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
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <Button
            onClick={() => setLocation('/')}
            variant="outline"
            className="mb-6 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </Button>

          <h2 className="text-3xl font-bold text-slate-900 mb-8">
            {content.title}
          </h2>

          <div className="space-y-8">
            {content.sections.map((section, idx) => (
              <div key={idx}>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {section.heading}
                </h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              {language === 'es' && 'Última actualización: Noviembre 2025'}
              {language === 'en' && 'Last updated: November 2025'}
              {language === 'fr' && 'Dernière mise à jour : Novembre 2025'}
              {language === 'ca' && 'Última actualització: Novembre 2025'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
