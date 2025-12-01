import React from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

interface PersonalityScores {
  [key: string]: number;
}

interface RubroSymptoms {
  [key: string]: number;
}

interface ResultsChartProps {
  personalityScores: PersonalityScores;
  activeSymptoms: RubroSymptoms;
  language: string;
}

const PERSONALITY_COLORS: Record<string, string> = {
  psora: '#FF1493',
  psycosis: '#9D4EDD',
  syphilis: '#FF006E',
  tuberculinum: '#FB5607',
  carcinocinum: '#FFBE0B',
};

const PERSONALITY_NAMES: Record<string, Record<string, string>> = {
  psora: { es: 'Psórica', en: 'Psoric', fr: 'Psorique', ca: 'Psòrica' },
  psycosis: { es: 'Psycótica', en: 'Psycotic', fr: 'Psycotique', ca: 'Psicòtica' },
  syphilis: { es: 'Sifilítica', en: 'Syphilitic', fr: 'Syphilitique', ca: 'Sifilítica' },
  tuberculinum: { es: 'Tuberculínica', en: 'Tuberculous', fr: 'Tuberculeuse', ca: 'Tuberculínica' },
  carcinocinum: { es: 'Carcinogénica', en: 'Carcinogenic', fr: 'Carcinogène', ca: 'Carcinogènica' },
};

/**
 * Componente de gráficas para resultados
 */
export const ResultsChart: React.FC<ResultsChartProps> = ({
  personalityScores,
  activeSymptoms,
  language,
}) => {
  // Preparar datos para gráfico de barras
  const personalityData = Object.entries(personalityScores).map(([key, value]) => ({
    name: PERSONALITY_NAMES[key]?.[language] || key,
    value: value,
    fill: PERSONALITY_COLORS[key] || '#00F0FF',
  }));

  // Preparar datos para gráfico de síntomas por rubro
  const symptomsData = Object.entries(activeSymptoms).map(([rubro, count]) => ({
    name: rubro,
    count: count,
  }));

  // Preparar datos para gráfico radar
  const radarData = personalityData.map(item => ({
    name: item.name,
    value: item.value,
    fill: item.fill,
  }));

  return (
    <div className="space-y-8">
      {/* Gráfico de barras - Personalidades */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-6">
          {language === 'es' ? 'Distribución de Personalidades' : 'Personality Distribution'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={personalityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#FF1493" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de pastel - Porcentajes */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-6">
          {language === 'es' ? 'Porcentaje de Personalidades' : 'Personality Percentages'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={personalityData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {personalityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico radar - Análisis multidimensional */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-6">
          {language === 'es' ? 'Análisis Multidimensional' : 'Multidimensional Analysis'}
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="name" />
            <PolarRadiusAxis />
            <Radar name="Score" dataKey="value" stroke="#FF1493" fill="#FF1493" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de síntomas por rubro */}
      {symptomsData.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-6">
            {language === 'es' ? 'Síntomas Activos por Área' : 'Active Symptoms by Area'}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={symptomsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#00F0FF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default ResultsChart;
