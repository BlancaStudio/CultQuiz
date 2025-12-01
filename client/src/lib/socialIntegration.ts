/**
 * Integración con redes sociales
 * Facilita compartir resultados en diferentes plataformas
 */

export interface SocialShareOptions {
  title: string;
  description: string;
  url: string;
  hashtags?: string[];
  image?: string;
}

export interface SocialPlatform {
  name: string;
  icon: string;
  color: string;
  share: (options: SocialShareOptions) => void;
}

/**
 * Configuración de redes sociales
 */
export const SOCIAL_PLATFORMS = {
  twitter: {
    name: 'Twitter',
    icon: 'twitter',
    color: '#1DA1F2',
    baseUrl: 'https://twitter.com/intent/tweet',
  },
  facebook: {
    name: 'Facebook',
    icon: 'facebook',
    color: '#1877F2',
    baseUrl: 'https://www.facebook.com/sharer/sharer.php',
  },
  linkedin: {
    name: 'LinkedIn',
    icon: 'linkedin',
    color: '#0A66C2',
    baseUrl: 'https://www.linkedin.com/sharing/share-offsite/',
  },
  whatsapp: {
    name: 'WhatsApp',
    icon: 'whatsapp',
    color: '#25D366',
    baseUrl: 'https://wa.me/',
  },
  telegram: {
    name: 'Telegram',
    icon: 'send',
    color: '#0088cc',
    baseUrl: 'https://t.me/share/url',
  },
  pinterest: {
    name: 'Pinterest',
    icon: 'pinterest',
    color: '#E60023',
    baseUrl: 'https://pinterest.com/pin/create/button/',
  },
};

/**
 * Compartir en Twitter
 */
export function shareOnTwitter(options: SocialShareOptions): void {
  const params = new URLSearchParams({
    text: `${options.title}\n\n${options.description}`,
    url: options.url,
    hashtags: (options.hashtags || []).join(','),
  });

  const url = `${SOCIAL_PLATFORMS.twitter.baseUrl}?${params.toString()}`;
  openShareWindow(url);
}

/**
 * Compartir en Facebook
 */
export function shareOnFacebook(options: SocialShareOptions): void {
  const params = new URLSearchParams({
    u: options.url,
    quote: `${options.title} - ${options.description}`,
  });

  const url = `${SOCIAL_PLATFORMS.facebook.baseUrl}?${params.toString()}`;
  openShareWindow(url);
}

/**
 * Compartir en LinkedIn
 */
export function shareOnLinkedIn(options: SocialShareOptions): void {
  const params = new URLSearchParams({
    url: options.url,
    title: options.title,
    summary: options.description,
    source: 'CulturenessHome',
  });

  const url = `${SOCIAL_PLATFORMS.linkedin.baseUrl}?${params.toString()}`;
  openShareWindow(url);
}

/**
 * Compartir en WhatsApp
 */
export function shareOnWhatsApp(options: SocialShareOptions): void {
  const message = `${options.title}\n\n${options.description}\n\n${options.url}`;
  const params = new URLSearchParams({
    text: message,
  });

  const url = `${SOCIAL_PLATFORMS.whatsapp.baseUrl}?${params.toString()}`;
  window.open(url, '_blank');
}

/**
 * Compartir en Telegram
 */
export function shareOnTelegram(options: SocialShareOptions): void {
  const params = new URLSearchParams({
    url: options.url,
    text: `${options.title}\n\n${options.description}`,
  });

  const url = `${SOCIAL_PLATFORMS.telegram.baseUrl}?${params.toString()}`;
  window.open(url, '_blank');
}

/**
 * Compartir en Pinterest
 */
export function shareOnPinterest(options: SocialShareOptions): void {
  const params = new URLSearchParams({
    url: options.url,
    description: `${options.title} - ${options.description}`,
    media: options.image || '',
  });

  const url = `${SOCIAL_PLATFORMS.pinterest.baseUrl}?${params.toString()}`;
  openShareWindow(url);
}

/**
 * Abrir ventana de compartir
 */
function openShareWindow(url: string): void {
  window.open(url, '_blank', 'width=600,height=400,left=100,top=100');
}

/**
 * Generar opciones de compartir para un resultado
 */
export function generateShareOptions(
  personalityName: string,
  language: string = 'es'
): SocialShareOptions {
  const titles = {
    es: `Descubrí mi perfil en CulturenessHome.Quiz: ${personalityName}`,
    en: `I discovered my profile on CulturenessHome.Quiz: ${personalityName}`,
    fr: `J'ai découvert mon profil sur CulturenessHome.Quiz: ${personalityName}`,
    ca: `He descobert el meu perfil a CulturenessHome.Quiz: ${personalityName}`,
  };

  const descriptions = {
    es: 'Un análisis interactivo de bienestar basado en la homeopatía. ¿Cuál es tu personalidad?',
    en: 'An interactive wellness analysis based on homeopathy. What is your personality?',
    fr: 'Une analyse interactive du bien-être basée sur l\'homéopathie. Quelle est ta personnalité?',
    ca: 'Una anàlisi interactiva del benestar basada en l\'homeopatia. Quina és la teva personalitat?',
  };

  const hashtags = {
    es: ['bienestar', 'homeopatía', 'personalidad', 'salud', 'culturenesshome'],
    en: ['wellness', 'homeopathy', 'personality', 'health', 'culturenesshome'],
    fr: ['bienetre', 'homeopathie', 'personnalite', 'sante', 'culturenesshome'],
    ca: ['benestar', 'homeopatia', 'personalitat', 'salut', 'culturenesshome'],
  };

  return {
    title: titles[language as keyof typeof titles] || titles.es,
    description: descriptions[language as keyof typeof descriptions] || descriptions.es,
    url: window.location.href,
    hashtags: hashtags[language as keyof typeof hashtags] || hashtags.es,
  };
}

/**
 * Compartir en múltiples plataformas
 */
export function shareMultiple(
  personalityName: string,
  platforms: string[],
  language: string = 'es'
): void {
  const options = generateShareOptions(personalityName, language);

  platforms.forEach(platform => {
    switch (platform.toLowerCase()) {
      case 'twitter':
        shareOnTwitter(options);
        break;
      case 'facebook':
        shareOnFacebook(options);
        break;
      case 'linkedin':
        shareOnLinkedIn(options);
        break;
      case 'whatsapp':
        shareOnWhatsApp(options);
        break;
      case 'telegram':
        shareOnTelegram(options);
        break;
      case 'pinterest':
        shareOnPinterest(options);
        break;
    }
  });
}

/**
 * Obtener información de contacto de redes sociales
 */
export const SOCIAL_CONTACTS = {
  facebook: 'https://www.facebook.com/culturenesshome',
  twitter: 'https://twitter.com/culturenesshome',
  instagram: 'https://instagram.com/culturenesshome',
  linkedin: 'https://linkedin.com/company/culturenesshome',
  youtube: 'https://youtube.com/@culturenesshome',
  twitch: 'https://twitch.tv/culturenesshome',
  tiktok: 'https://tiktok.com/@culturenesshome',
};

/**
 * Generar URL de seguimiento para redes sociales
 */
export function generateSocialFollowUrl(platform: string): string {
  return SOCIAL_CONTACTS[platform as keyof typeof SOCIAL_CONTACTS] || '';
}

/**
 * Crear botón de compartir personalizado
 */
export interface ShareButtonConfig {
  platform: string;
  text?: string;
  className?: string;
  icon?: string;
}

export function createShareButton(config: ShareButtonConfig): HTMLElement {
  const button = document.createElement('button');
  button.className = config.className || 'share-button';
  button.textContent = config.text || config.platform;
  button.setAttribute('data-platform', config.platform);

  return button;
}
