# 🌟 CulturenessHome.Quiz

**Aplicación Interactiva de Salud Social basada en Anamnesis Homeopática Anónima y Confidencial**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7-purple)](https://vitejs.dev/)

## 📋 Descripción

CulturenessHome.Quiz es una aplicación web interactiva que utiliza principios de la homeopatía para proporcionar un análisis personalizado del bienestar social y emocional. La aplicación garantiza **anonimato total**, **confidencialidad** y **cumplimiento normativo** (RGPD/LOPDGDD).

### 🎯 Características Principales

- **Quiz Interactivo**: Cuestionario de 50 preguntas basado en la anamnesis homeopática
- **Análisis de Personalidad**: Identificación de 5 personalidades miásmicas (Psora, Psycosis, Syphilis, Tuberculinum, Carcinocinum)
- **Gráficas Interactivas**: Visualización de resultados con múltiples tipos de gráficos (barras, pastel, radar)
- **Exportación a PDF**: Descarga de resultados en formato PDF profesional
- **Blog Multilingüe**: Artículos sobre bienestar y personalidades homeopáticas
- **Integración Social**: Compartir resultados en redes sociales
- **Privacidad Total**: Sin registro obligatorio, datos anónimos y eliminables
- **Multilingüismo**: Soporte para Español, Inglés, Francés y Catalán

## 🚀 Tecnología

### Frontend
- **React 19** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Bundler y dev server
- **Tailwind CSS** - Framework de estilos
- **Recharts** - Gráficas interactivas
- **Wouter** - Enrutamiento ligero
- **Lucide React** - Iconos

### Backend
- **Express** - Servidor web
- **tRPC** - RPC type-safe
- **Drizzle ORM** - ORM para base de datos
- **MySQL** - Base de datos (producción)

### Herramientas
- **pnpm** - Gestor de paquetes
- **Vitest** - Testing framework
- **Prettier** - Code formatter
- **ESBuild** - Bundler para servidor

## 📦 Instalación

### Requisitos Previos
- Node.js 18+
- pnpm 10+
- MySQL 8+ (para producción)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/culturenesshome.git
cd culturenesshome
```

2. **Instalar dependencias**
```bash
pnpm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
# Editar .env.local con tus configuraciones
```

4. **Ejecutar en modo desarrollo**
```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
culturenesshome/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizables
│   │   ├── pages/         # Páginas principales
│   │   ├── contexts/      # Contextos de React
│   │   ├── lib/           # Utilidades y funciones
│   │   ├── App.tsx        # Componente raíz
│   │   └── main.tsx       # Punto de entrada
│   └── index.html         # HTML principal
├── server/                 # Backend Express
│   ├── routers.ts         # Rutas tRPC
│   ├── db.ts              # Configuración de BD
│   └── _core/             # Utilidades del servidor
├── shared/                 # Código compartido
│   ├── types.ts           # Tipos TypeScript
│   └── translations.ts    # Traducciones multilingües
├── drizzle/               # Migraciones de BD
├── package.json           # Dependencias
└── vite.config.ts         # Configuración de Vite
```

## 🎮 Uso

### Página Principal
Accede a la página de inicio para explorar todas las funcionalidades disponibles:
- **Quiz Homeopático**: Realiza el cuestionario de bienestar
- **Sociedad y Hábitos**: Lee artículos sobre bienestar
- **Enviar Archivos**: Sube documentos para procesamiento
- **Mi Perfil**: Gestiona tu información
- **Hacer Donativo**: Apoya el proyecto
- **Mis Informes**: Accede a tus resultados

### Quiz Interactivo
1. Acepta el consentimiento informado
2. Responde las 50 preguntas del formulario
3. Marca los síntomas activos
4. Obtén tu análisis de personalidad
5. Descarga o comparte tus resultados

### Resultados
- Visualiza tu personalidad dominante
- Explora gráficas interactivas
- Lee feedback personalizado
- Descarga resultados en PDF
- Comparte en redes sociales

## 🔐 Privacidad y Seguridad

### Cumplimiento Normativo
- ✅ **RGPD** (UE)
- ✅ **LOPDGDD** (España)
- ✅ **GDPR** (UK)
- ✅ **CCPA** (USA)
- ✅ **Privacy Laws** (India, Turquía)

### Características de Privacidad
- No requiere nombre real
- Email anónimo opcional
- Datos completamente eliminables
- Sin cookies de rastreo
- Comunicación encriptada
- Análisis local de datos

## 📊 Mejoras Implementadas (v2.0)

### Fase 2: Formulario Interactivo
- ✅ Validación robusta de respuestas
- ✅ Detección de cambios sin guardar
- ✅ Estadísticas en tiempo real

### Fase 3: Sistema de Resultados
- ✅ Gráficas interactivas (barras, pastel, radar)
- ✅ Análisis multidimensional
- ✅ Descripciones detalladas de personalidades

### Fase 4: Multilingüismo
- ✅ Traducción completa de preguntas
- ✅ Selector de idioma dinámico
- ✅ Soporte para 4 idiomas

### Fase 5: Funcionalidades Adicionales
- ✅ Exportación a PDF profesional
- ✅ Página de blog con artículos
- ✅ Descarga de resultados

### Fase 7: Diseño y UX
- ✅ Responsive design completo
- ✅ Animaciones suaves
- ✅ Paleta de colores coherente
- ✅ Glassmorphism y efectos modernos

### Fase 8: Testing
- ✅ Tests unitarios exhaustivos
- ✅ Cobertura de casos extremos
- ✅ Validación de precisión

### Fase 9: Integración Final
- ✅ Integración con redes sociales
- ✅ Compartir en Twitter, Facebook, LinkedIn, WhatsApp
- ✅ Generación automática de mensajes

## 🧪 Testing

### Ejecutar Tests
```bash
pnpm test
```

### Cobertura de Tests
- Cálculo de puntuaciones de personalidad
- Determinación de personalidad dominante
- Cálculo de porcentajes
- Análisis completo de personalidad
- Validación de respuestas
- Casos extremos y precisión flotante

## 🏗️ Build y Despliegue

### Build para Producción
```bash
pnpm build
```

Esto genera:
- Frontend optimizado en `dist/public`
- Servidor bundled en `dist/index.js`

### Iniciar en Producción
```bash
pnpm start
```

### Despliegue en GitHub Pages
1. Configurar repositorio en GitHub
2. Habilitar GitHub Pages en Settings
3. Seleccionar rama `main` y carpeta `dist/public`
4. Los cambios se despliegan automáticamente

## 📝 Documentación

- **[IMPROVEMENTS.md](./IMPROVEMENTS.md)** - Detalles técnicos de mejoras
- **[todo.md](./todo.md)** - Estado de tareas del proyecto
- **[RESUMEN_MEJORAS.md](./RESUMEN_MEJORAS.md)** - Resumen ejecutivo de cambios

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

- **Email**: info@culturenesshome.com
- **Teléfono**: 643 831 241
- **Website**: [culturenesshome.com](https://culturenesshome.com)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver [LICENSE](./LICENSE) para más detalles.

## 🙏 Agradecimientos

- Basado en la metodología de James Tyler Kent (Synthesis Esencial Schroyens)
- Desarrollado con ❤️ para la comunidad de bienestar
- Gracias a todos nuestros contribuidores y usuarios

## 📈 Estadísticas del Proyecto

| Métrica | Valor |
|---------|-------|
| Líneas de Código | 7,500+ |
| Componentes | 25+ |
| Páginas | 7 |
| Tests | 8+ |
| Idiomas | 4 |
| Funcionalidades | 15+ |

---

**Hecho con 💜 por CulturenessHome Team**

*Cultura Participativa del Bienestar*
