# Guía de Despliegue

Este documento proporciona instrucciones detalladas para desplegar CulturenessHome en diferentes plataformas.

## 📋 Requisitos Previos

- Node.js 18+
- pnpm 10+
- Git
- Cuenta en la plataforma de despliegue elegida

## 🚀 Despliegue en GitHub Pages

### Opción 1: Despliegue Automático con GitHub Actions

1. **Crear el archivo de workflow**
   ```bash
   mkdir -p .github/workflows
   ```

2. **Crear `.github/workflows/deploy.yml`**
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]
     pull_request:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         
         - name: Setup Node
           uses: actions/setup-node@v3
           with:
             node-version: '18'
             
         - name: Install pnpm
           uses: pnpm/action-setup@v2
           with:
             version: 10
             
         - name: Install dependencies
           run: pnpm install
           
         - name: Build
           run: pnpm build
           
         - name: Deploy
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist/public
   ```

3. **Configurar GitHub Pages**
   - Ve a Settings → Pages
   - Selecciona "Deploy from a branch"
   - Rama: `gh-pages`
   - Carpeta: `/ (root)`

4. **Hacer push**
   ```bash
   git add .
   git commit -m "Add GitHub Actions deployment"
   git push origin main
   ```

### Opción 2: Despliegue Manual

1. **Build local**
   ```bash
   pnpm build
   ```

2. **Crear rama gh-pages**
   ```bash
   git checkout --orphan gh-pages
   git rm -rf .
   cp -r dist/public/* .
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin gh-pages
   ```

## 🌐 Despliegue en Vercel

1. **Conectar repositorio**
   - Ve a [vercel.com](https://vercel.com)
   - Importa tu repositorio de GitHub
   - Selecciona el proyecto

2. **Configurar build**
   - Build Command: `pnpm build`
   - Output Directory: `dist/public`
   - Install Command: `pnpm install`

3. **Variables de entorno**
   - Añade en Settings → Environment Variables
   - `VITE_APP_TITLE`: CulturenessHome.Quiz
   - `VITE_APP_LOGO`: URL del logo

4. **Deploy**
   - Vercel desplegará automáticamente en cada push a main

## ☁️ Despliegue en Netlify

1. **Conectar repositorio**
   - Ve a [netlify.com](https://netlify.com)
   - Conecta tu repositorio de GitHub
   - Autoriza a Netlify

2. **Configurar build**
   - Build command: `pnpm build`
   - Publish directory: `dist/public`

3. **Configurar dominio**
   - Añade tu dominio personalizado
   - Configura DNS si es necesario

4. **Deploy automático**
   - Cada push a main desplegará automáticamente

## 🐳 Despliegue con Docker

1. **Crear Dockerfile**
   ```dockerfile
   FROM node:18-alpine

   WORKDIR /app

   # Instalar pnpm
   RUN npm install -g pnpm

   # Copiar archivos
   COPY package.json pnpm-lock.yaml ./
   RUN pnpm install --frozen-lockfile

   COPY . .

   # Build
   RUN pnpm build

   # Servir con un servidor simple
   FROM node:18-alpine
   WORKDIR /app
   RUN npm install -g serve
   COPY --from=0 /app/dist/public ./public
   EXPOSE 3000
   CMD ["serve", "-s", "public", "-l", "3000"]
   ```

2. **Crear docker-compose.yml**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - VITE_APP_TITLE=CulturenessHome.Quiz
   ```

3. **Build y ejecutar**
   ```bash
   docker-compose up -d
   ```

## 🔧 Configuración de Producción

### Variables de Entorno

Crear `.env.production`:
```
VITE_APP_TITLE=CulturenessHome.Quiz
VITE_APP_LOGO=/logo.png
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-id
```

### Optimizaciones

1. **Minificación**
   - Vite minifica automáticamente en build

2. **Compresión**
   - Habilita gzip en tu servidor

3. **Caché**
   - Configura headers de caché para assets estáticos

4. **CDN**
   - Usa un CDN para servir assets estáticos

## 📊 Monitoreo

### Configurar Analytics
1. Usa Umami o Google Analytics
2. Añade el script en `index.html`
3. Monitorea el tráfico y comportamiento

### Logs
- Configura logging centralizado
- Monitorea errores en producción
- Usa herramientas como Sentry

## 🔐 Seguridad

### Headers de Seguridad
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

### HTTPS
- Usa certificados SSL/TLS
- Redirige HTTP a HTTPS
- Configura HSTS

### CORS
- Configura CORS apropiadamente
- Limita orígenes permitidos

## 🚨 Troubleshooting

### Build falla
```bash
# Limpiar cache
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Errores de dependencias
```bash
# Actualizar dependencias
pnpm update
pnpm install
```

### Problemas de memoria
```bash
# Aumentar memoria de Node
NODE_OPTIONS=--max-old-space-size=4096 pnpm build
```

## 📝 Checklist de Despliegue

- [ ] Código testeado localmente
- [ ] Tests pasando (`pnpm test`)
- [ ] Build exitoso (`pnpm build`)
- [ ] Variables de entorno configuradas
- [ ] Documentación actualizada
- [ ] README con instrucciones
- [ ] License incluida
- [ ] .gitignore configurado
- [ ] GitHub Actions configurado
- [ ] Dominio configurado
- [ ] SSL/HTTPS habilitado
- [ ] Monitoreo configurado
- [ ] Backups configurados

## 🆘 Soporte

Si tienes problemas con el despliegue:

1. Revisa los logs de tu plataforma
2. Verifica las variables de entorno
3. Asegúrate de que las dependencias estén instaladas
4. Contacta al equipo de soporte

---

¡Despliegue exitoso! 🎉
