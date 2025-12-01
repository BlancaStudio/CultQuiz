import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/contexts/SessionContext';
import { getTranslation } from '@shared/translations';
import { ArrowRight, Calendar, User } from 'lucide-react';
import PsychedelicBackground from '@/components/PsychedelicBackground';

interface BlogPost {
  id: number;
  title: Record<string, string>;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  author: string;
  date: string;
  category: Record<string, string>;
  readTime: number;
  image?: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: {
      es: 'Entendiendo tu Personalidad Homeopática',
      en: 'Understanding Your Homeopathic Personality',
      fr: 'Comprendre votre Personnalité Homéopathique',
      ca: 'Entendre la teva Personalitat Homeopàtica',
    },
    excerpt: {
      es: 'Descubre cómo los cinco miasmas homeopáticos influyen en tu bienestar y comportamiento.',
      en: 'Discover how the five homeopathic miasms influence your wellness and behavior.',
      fr: 'Découvrez comment les cinq miasmes homéopathiques influencent votre bien-être et votre comportement.',
      ca: 'Descobreix com els cinc miasmes homeopàtics influeixen en el teu benestar i comportament.',
    },
    content: {
      es: 'Los cinco miasmas homeopáticos (Psora, Psycosis, Syphilis, Tuberculinum y Carcinocinum) representan diferentes patrones de salud y comportamiento. Cada uno tiene características únicas que afectan cómo experimentamos el mundo y nos relacionamos con otros...',
      en: 'The five homeopathic miasms (Psora, Psycosis, Syphilis, Tuberculinum, and Carcinocinum) represent different patterns of health and behavior. Each has unique characteristics that affect how we experience the world and relate to others...',
      fr: 'Les cinq miasmes homéopathiques (Psora, Psycosis, Syphilis, Tuberculinum et Carcinocinum) représentent différents modèles de santé et de comportement. Chacun a des caractéristiques uniques qui affectent la façon dont nous expérimentons le monde et nous relatons aux autres...',
      ca: 'Els cinc miasmes homeopàtics (Psora, Psycosis, Syphilis, Tuberculinum i Carcinocinum) representen diferents patrons de salut i comportament. Cadascun té característiques úniques que afecten la manera en què experimentem el món i ens relacionem amb altres...',
    },
    author: 'Dr. Wellness',
    date: '2025-01-15',
    category: {
      es: 'Salud',
      en: 'Health',
      fr: 'Santé',
      ca: 'Salut',
    },
    readTime: 5,
  },
  {
    id: 2,
    title: {
      es: 'Hábitos Saludables para Cada Personalidad',
      en: 'Healthy Habits for Each Personality',
      fr: 'Habitudes Saines pour Chaque Personnalité',
      ca: 'Hàbits Saludables per a Cada Personalitat',
    },
    excerpt: {
      es: 'Aprende qué hábitos son más beneficiosos según tu tipo de personalidad homeopática.',
      en: 'Learn which habits are most beneficial according to your homeopathic personality type.',
      fr: 'Apprenez quelles habitudes sont les plus bénéfiques selon votre type de personnalité homéopathique.',
      ca: 'Aprèn quins hàbits són més beneficiosos segons el teu tipus de personalitat homeopàtica.',
    },
    content: {
      es: 'Cada personalidad homeopática tiene diferentes necesidades y responde mejor a diferentes tipos de hábitos. La Psora se beneficia de la rutina y la estabilidad, mientras que la Tuberculinum prospera con el cambio y la novedad...',
      en: 'Each homeopathic personality has different needs and responds better to different types of habits. Psora benefits from routine and stability, while Tuberculinum thrives with change and novelty...',
      fr: 'Chaque personnalité homéopathique a des besoins différents et répond mieux à différents types d\'habitudes. La Psora bénéficie de la routine et de la stabilité, tandis que la Tuberculinum prospère avec le changement et la nouveauté...',
      ca: 'Cada personalitat homeopàtica té necessitats diferents i respon millor a diferents tipus d\'hàbits. La Psora es beneficia de la rutina i l\'estabilitat, mentre que la Tuberculinum prospera amb el canvi i la novetat...',
    },
    author: 'Wellness Coach',
    date: '2025-01-10',
    category: {
      es: 'Hábitos',
      en: 'Habits',
      fr: 'Habitudes',
      ca: 'Hàbits',
    },
    readTime: 7,
  },
  {
    id: 3,
    title: {
      es: 'Nutrición y Bienestar Social',
      en: 'Nutrition and Social Wellness',
      fr: 'Nutrition et Bien-être Social',
      ca: 'Nutrició i Benestar Social',
    },
    excerpt: {
      es: 'Cómo la nutrición adecuada puede mejorar tu bienestar emocional y social.',
      en: 'How proper nutrition can improve your emotional and social wellness.',
      fr: 'Comment une nutrition appropriée peut améliorer votre bien-être émotionnel et social.',
      ca: 'Com la nutrició adequada pot millorar el teu benestar emocional i social.',
    },
    content: {
      es: 'La nutrición no solo afecta nuestro cuerpo físico, sino también nuestra salud mental y relaciones sociales. Diferentes personalidades homeopáticas tienen diferentes necesidades nutricionales que pueden optimizar su bienestar integral...',
      en: 'Nutrition not only affects our physical body but also our mental health and social relationships. Different homeopathic personalities have different nutritional needs that can optimize their overall wellness...',
      fr: 'La nutrition affecte non seulement notre corps physique, mais aussi notre santé mentale et nos relations sociales. Différentes personnalités homéopathiques ont des besoins nutritionnels différents qui peuvent optimiser leur bien-être global...',
      ca: 'La nutrició no només afecta el nostre cos físic sinó també la nostra salut mental i relacions socials. Diferents personalitats homeopàtiques tenen diferents necessitats nutricionals que poden optimitzar el seu benestar integral...',
    },
    author: 'Nutritionist',
    date: '2025-01-05',
    category: {
      es: 'Nutrición',
      en: 'Nutrition',
      fr: 'Nutrition',
      ca: 'Nutrició',
    },
    readTime: 6,
  },
];

export default function Blog() {
  const { language, setLanguage } = useSession();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const translations = getTranslation(language);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(language === 'es' ? 'es-ES' : language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : 'ca-ES');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0e27] to-[#1a0033] relative overflow-hidden">
      <PsychedelicBackground />

      <div className="relative z-10">
        {/* Cabecera */}
        <header className="backdrop-blur-md bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 border-b-2 border-[#FF1493] sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase">
                  {language === 'es' ? 'Sociedad y Hábitos' : language === 'en' ? 'Society and Habits' : language === 'fr' ? 'Société et Habitudes' : 'Societat i Hàbits'}
                </h1>
                <p className="text-sm font-bold text-[#00F0FF] mt-2 tracking-wide uppercase">
                  {language === 'es' ? 'Artículos sobre bienestar y cultura' : language === 'en' ? 'Articles on wellness and culture' : language === 'fr' ? 'Articles sur le bien-être et la culture' : 'Articles sobre benestar i cultura'}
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
        <main className="flex-1 px-4 py-8">
          {selectedPost ? (
            // Vista de artículo individual
            <div className="max-w-4xl mx-auto">
              <Button
                onClick={() => setSelectedPost(null)}
                variant="outline"
                className="mb-6 border-2 border-[#00F0FF] text-[#00F0FF] hover:bg-gradient-to-r hover:from-[#00F0FF]/20 hover:to-[#FF1493]/20 font-bold rounded-xl backdrop-blur-sm uppercase tracking-wider"
              >
                ← {language === 'es' ? 'Volver' : language === 'en' ? 'Back' : language === 'fr' ? 'Retour' : 'Enrere'}
              </Button>

              <div className="flow-container quantum-glow p-8 md:p-12 animate-slide-in-up">
                <h2 className="text-4xl font-black text-[#FF1493] tracking-wider uppercase mb-4">
                  {selectedPost.title[language as keyof typeof selectedPost.title]}
                </h2>

                <div className="flex flex-wrap gap-4 text-[#00F0FF] text-sm font-bold uppercase mb-6 pb-6 border-b-2 border-[#FF1493]">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {selectedPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDate(selectedPost.date)}
                  </div>
                  <div className="px-3 py-1 bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 rounded-full">
                    {selectedPost.category[language as keyof typeof selectedPost.category]}
                  </div>
                  <div>
                    {selectedPost.readTime} {language === 'es' ? 'min de lectura' : language === 'en' ? 'min read' : language === 'fr' ? 'min de lecture' : 'min de lectura'}
                  </div>
                </div>

                <div className="text-[#00F0FF] leading-relaxed text-lg font-bold whitespace-pre-wrap">
                  {selectedPost.content[language as keyof typeof selectedPost.content]}
                </div>
              </div>
            </div>
          ) : (
            // Vista de lista de artículos
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {BLOG_POSTS.map((post) => (
                  <div
                    key={post.id}
                    className="flow-container quantum-glow p-6 hover:shadow-2xl hover:shadow-[#FF1493] transition-all duration-300 cursor-pointer group animate-slide-in-up"
                    onClick={() => setSelectedPost(post)}
                  >
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#FF1493]/20 to-[#00F0FF]/20 rounded-full text-[#00F0FF] text-xs font-bold uppercase">
                        {post.category[language as keyof typeof post.category]}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-[#FF1493] tracking-wider uppercase mb-3 group-hover:text-[#00F0FF] transition-colors">
                      {post.title[language as keyof typeof post.title]}
                    </h3>

                    <p className="text-[#00F0FF] text-sm font-bold mb-4 line-clamp-3">
                      {post.excerpt[language as keyof typeof post.excerpt]}
                    </p>

                    <div className="flex flex-wrap gap-3 text-xs text-[#00F0FF] font-bold uppercase mb-4 pb-4 border-b-2 border-[#FF1493]">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.date)}
                      </div>
                      <div>
                        {post.readTime} {language === 'es' ? 'min' : 'min'}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[#00F0FF] font-bold uppercase text-sm group-hover:gap-3 transition-all">
                      {language === 'es' ? 'Leer más' : language === 'en' ? 'Read more' : language === 'fr' ? 'Lire plus' : 'Llegir més'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
