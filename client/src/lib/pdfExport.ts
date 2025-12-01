/**
 * Servicio de exportación de resultados a PDF
 * Genera un documento PDF con los resultados del análisis de personalidad
 */

export interface PersonalityAnalysisData {
  dominantPersonality: string;
  scores: Record<string, number>;
  percentages: Record<string, number>;
  activeSymptoms: {
    total: number;
    byRubro: Record<string, number>;
  };
  feedback: string;
}

interface PersonalityNames {
  [key: string]: Record<string, string>;
}

const PERSONALITY_NAMES: PersonalityNames = {
  psora: { es: 'Psórica', en: 'Psoric', fr: 'Psorique', ca: 'Psòrica' },
  psycosis: { es: 'Psycótica', en: 'Psycotic', fr: 'Psycotique', ca: 'Psicòtica' },
  syphilis: { es: 'Sifilítica', en: 'Syphilitic', fr: 'Syphilitique', ca: 'Sifilítica' },
  tuberculinum: { es: 'Tuberculínica', en: 'Tuberculous', fr: 'Tuberculeuse', ca: 'Tuberculínica' },
  carcinocinum: { es: 'Carcinogénica', en: 'Carcinogenic', fr: 'Carcinogène', ca: 'Carcinogènica' },
};

/**
 * Generar contenido HTML para PDF
 */
export function generatePDFContent(
  analysis: PersonalityAnalysisData,
  language: string = 'es'
): string {
  const dominantName = PERSONALITY_NAMES[analysis.dominantPersonality]?.[language] || analysis.dominantPersonality;
  
  const titles = {
    es: {
      title: 'CulturenessHome.Quiz - Tus Resultados',
      personality: 'Tu Perfil de Personalidad',
      dominant: 'Personalidad Dominante',
      analysis: 'Análisis Detallado',
      symptoms: 'Síntomas Activos por Área',
      feedback: 'Feedback Personalizado',
      date: 'Fecha del Análisis',
      confidential: 'Documento Confidencial - Uso Personal',
    },
    en: {
      title: 'CulturenessHome.Quiz - Your Results',
      personality: 'Your Personality Profile',
      dominant: 'Dominant Personality',
      analysis: 'Detailed Analysis',
      symptoms: 'Active Symptoms by Area',
      feedback: 'Personalized Feedback',
      date: 'Analysis Date',
      confidential: 'Confidential Document - Personal Use',
    },
    fr: {
      title: 'CulturenessHome.Quiz - Vos Résultats',
      personality: 'Votre Profil de Personnalité',
      dominant: 'Personnalité Dominante',
      analysis: 'Analyse Détaillée',
      symptoms: 'Symptômes Actifs par Domaine',
      feedback: 'Feedback Personnalisé',
      date: 'Date de l\'Analyse',
      confidential: 'Document Confidentiel - Usage Personnel',
    },
    ca: {
      title: 'CulturenessHome.Quiz - Els Teus Resultats',
      personality: 'El Teu Perfil de Personalitat',
      dominant: 'Personalitat Dominant',
      analysis: 'Anàlisi Detallat',
      symptoms: 'Símptomes Actius per Àrea',
      feedback: 'Feedback Personalitzat',
      date: 'Data de l\'Anàlisi',
      confidential: 'Document Confidencial - Ús Personal',
    },
  };

  const t = titles[language as keyof typeof titles] || titles.es;
  const now = new Date().toLocaleDateString(language === 'es' ? 'es-ES' : language === 'fr' ? 'fr-FR' : 'en-US');

  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body {
          font-family: Arial, sans-serif;
          color: #333;
          line-height: 1.6;
          margin: 0;
          padding: 20px;
          background-color: #f5f5f5;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background-color: white;
          padding: 40px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
          text-align: center;
          border-bottom: 3px solid #FF1493;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          margin: 0;
          color: #FF1493;
          font-size: 28px;
        }
        .header p {
          margin: 5px 0 0 0;
          color: #666;
          font-size: 12px;
        }
        .section {
          margin-bottom: 30px;
        }
        .section h2 {
          color: #FF1493;
          border-left: 4px solid #FF1493;
          padding-left: 15px;
          margin-top: 0;
        }
        .personality-card {
          background: linear-gradient(135deg, #FF1493 0%, #00F0FF 100%);
          color: white;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .personality-card h3 {
          margin: 0 0 10px 0;
          font-size: 18px;
        }
        .personality-card p {
          margin: 5px 0;
          font-size: 14px;
        }
        .analysis-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }
        .analysis-table th {
          background-color: #f0f0f0;
          padding: 10px;
          text-align: left;
          border-bottom: 2px solid #FF1493;
          font-weight: bold;
        }
        .analysis-table td {
          padding: 10px;
          border-bottom: 1px solid #ddd;
        }
        .analysis-table tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        .feedback-box {
          background-color: #f0f8ff;
          border-left: 4px solid #00F0FF;
          padding: 15px;
          border-radius: 4px;
          margin-top: 15px;
        }
        .symptoms-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-top: 15px;
        }
        .symptom-item {
          background-color: #f5f5f5;
          padding: 15px;
          border-radius: 4px;
          text-align: center;
        }
        .symptom-item .count {
          font-size: 24px;
          font-weight: bold;
          color: #FF1493;
        }
        .symptom-item .label {
          font-size: 12px;
          color: #666;
          margin-top: 5px;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #ddd;
          font-size: 12px;
          color: #999;
        }
        .progress-bar {
          width: 100%;
          height: 20px;
          background-color: #e0e0e0;
          border-radius: 10px;
          overflow: hidden;
          margin-top: 10px;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #FF1493 0%, #00F0FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 12px;
          font-weight: bold;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${t.title}</h1>
          <p>${t.confidential}</p>
          <p>${t.date}: ${now}</p>
        </div>

        <div class="section">
          <h2>${t.personality}</h2>
          <div class="personality-card">
            <h3>${t.dominant}</h3>
            <p><strong>${dominantName}</strong></p>
            <p>${analysis.percentages[analysis.dominantPersonality]}% ${language === 'es' ? 'de tu perfil' : language === 'en' ? 'of your profile' : language === 'fr' ? 'de votre profil' : 'del teu perfil'}</p>
          </div>
        </div>

        <div class="section">
          <h2>${t.analysis}</h2>
          <table class="analysis-table">
            <thead>
              <tr>
                <th>${language === 'es' ? 'Personalidad' : language === 'en' ? 'Personality' : language === 'fr' ? 'Personnalité' : 'Personalitat'}</th>
                <th>${language === 'es' ? 'Puntuación' : language === 'en' ? 'Score' : language === 'fr' ? 'Score' : 'Puntuació'}</th>
                <th>${language === 'es' ? 'Porcentaje' : language === 'en' ? 'Percentage' : language === 'fr' ? 'Pourcentage' : 'Percentatge'}</th>
              </tr>
            </thead>
            <tbody>
  `;

  // Agregar filas de análisis
  for (const [personality, percentage] of Object.entries(analysis.percentages)) {
    const name = PERSONALITY_NAMES[personality]?.[language] || personality;
    const score = analysis.scores[personality] || 0;
    html += `
              <tr>
                <td>${name}</td>
                <td>${score}</td>
                <td>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%">${percentage}%</div>
                  </div>
                </td>
              </tr>
    `;
  }

  html += `
            </tbody>
          </table>
        </div>

        <div class="section">
          <h2>${t.symptoms}</h2>
          <div class="symptoms-grid">
  `;

  // Agregar síntomas activos
  for (const [rubro, count] of Object.entries(analysis.activeSymptoms.byRubro)) {
    html += `
            <div class="symptom-item">
              <div class="count">${count}</div>
              <div class="label">${rubro}</div>
            </div>
    `;
  }

  html += `
          </div>
        </div>

        <div class="section">
          <h2>${t.feedback}</h2>
          <div class="feedback-box">
            <p>${analysis.feedback}</p>
          </div>
        </div>

        <div class="footer">
          <p>© 2025 CulturenessHome.Quiz - ${language === 'es' ? 'Todos los derechos reservados' : language === 'en' ? 'All rights reserved' : language === 'fr' ? 'Tous droits réservés' : 'Tots els drets reservats'}</p>
          <p>${language === 'es' ? 'Este documento es confidencial y de uso personal. No debe ser compartido sin consentimiento.' : language === 'en' ? 'This document is confidential and for personal use. It should not be shared without consent.' : language === 'fr' ? 'Ce document est confidentiel et à usage personnel. Il ne doit pas être partagé sans consentement.' : 'Aquest document és confidencial i per a ús personal. No ha de ser compartit sense consentiment.'}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return html;
}

/**
 * Descargar resultados como PDF
 */
export async function downloadResultsAsPDF(
  analysis: PersonalityAnalysisData,
  language: string = 'es'
): Promise<void> {
  const htmlContent = generatePDFContent(analysis, language);
  
  // Crear blob HTML
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  // Crear iframe para imprimir
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  iframe.src = url;
  document.body.appendChild(iframe);
  
  // Esperar a que cargue y luego imprimir
  iframe.onload = () => {
    iframe.contentWindow?.print();
    setTimeout(() => {
      document.body.removeChild(iframe);
      URL.revokeObjectURL(url);
    }, 1000);
  };
}

/**
 * Compartir resultados en redes sociales
 */
export function shareResults(
  dominantPersonality: string,
  language: string = 'es'
): void {
  const messages = {
    es: `Acabo de descubrir mi perfil en CulturenessHome.Quiz: ${dominantPersonality}. ¿Cuál es el tuyo? 🌟`,
    en: `I just discovered my profile on CulturenessHome.Quiz: ${dominantPersonality}. What's yours? 🌟`,
    fr: `Je viens de découvrir mon profil sur CulturenessHome.Quiz: ${dominantPersonality}. Et toi? 🌟`,
    ca: `Acabo de descobrir el meu perfil a CulturenessHome.Quiz: ${dominantPersonality}. Quin és el teu? 🌟`,
  };

  const message = messages[language as keyof typeof messages] || messages.es;
  const url = window.location.href;

  // Compartir en Twitter
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`;
  
  // Compartir en Facebook
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  
  // Compartir en WhatsApp
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message + ' ' + url)}`;

  // Crear menú de opciones
  const options = [
    { name: 'Twitter', url: twitterUrl },
    { name: 'Facebook', url: facebookUrl },
    { name: 'WhatsApp', url: whatsappUrl },
  ];

  // Abrir primera opción (Twitter)
  window.open(twitterUrl, '_blank', 'width=600,height=400');
}
