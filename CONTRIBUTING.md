# Guía de Contribución

¡Gracias por tu interés en contribuir a CulturenessHome! Este documento proporciona pautas y instrucciones para contribuir al proyecto.

## Código de Conducta

Por favor, sé respetuoso y profesional en todas las interacciones. Nos comprometemos a proporcionar un entorno acogedor para todos.

## Cómo Contribuir

### Reportar Bugs

Si encuentras un bug, por favor abre un issue en GitHub con:

1. **Descripción clara** del problema
2. **Pasos para reproducir** el bug
3. **Comportamiento esperado** vs **comportamiento actual**
4. **Screenshots** si es relevante
5. **Entorno** (navegador, SO, versión de Node, etc.)

### Sugerir Mejoras

Para sugerir mejoras o nuevas funcionalidades:

1. Abre un issue con la etiqueta `enhancement`
2. Describe la mejora de forma clara
3. Explica por qué sería útil
4. Proporciona ejemplos si es posible

### Enviar Pull Requests

1. **Fork el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/culturenesshome.git
   cd culturenesshome
   ```

2. **Crea una rama para tu feature**
   ```bash
   git checkout -b feature/nombre-descriptivo
   ```

3. **Realiza tus cambios**
   - Sigue el estilo de código existente
   - Asegúrate de que los tests pasen
   - Actualiza la documentación si es necesario

4. **Commit tus cambios**
   ```bash
   git commit -m "Descripción clara del cambio"
   ```

5. **Push a tu fork**
   ```bash
   git push origin feature/nombre-descriptivo
   ```

6. **Abre un Pull Request**
   - Describe los cambios realizados
   - Referencia cualquier issue relacionado
   - Incluye screenshots si es relevante

## Estándares de Código

### TypeScript
- Usa tipos explícitos
- Evita `any` cuando sea posible
- Mantén la coherencia con el código existente

### React
- Usa componentes funcionales
- Implementa hooks apropiados
- Mantén componentes pequeños y reutilizables

### Estilos
- Usa Tailwind CSS para estilos
- Mantén la paleta de colores coherente
- Asegúrate de que sea responsive

### Testing
- Escribe tests para nuevas funcionalidades
- Mantén la cobertura de tests alta
- Ejecuta `pnpm test` antes de hacer commit

## Proceso de Revisión

1. Los maintainers revisarán tu PR
2. Pueden solicitar cambios o mejoras
3. Una vez aprobado, será mergeado
4. Tu contribución será reconocida

## Configuración del Entorno de Desarrollo

### Requisitos
- Node.js 18+
- pnpm 10+

### Setup
```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Ejecutar tests
pnpm test

# Formatear código
pnpm format

# Verificar tipos
pnpm check
```

## Estructura del Proyecto

```
culturenesshome/
├── client/          # Frontend React
├── server/          # Backend Express
├── shared/          # Código compartido
├── drizzle/         # Migraciones de BD
└── docs/            # Documentación
```

## Convenciones de Nombres

### Branches
- `feature/descripcion` - Nuevas funcionalidades
- `fix/descripcion` - Corrección de bugs
- `docs/descripcion` - Cambios en documentación
- `refactor/descripcion` - Refactorización de código

### Commits
- Usa presente: "Add feature" en lugar de "Added feature"
- Sé descriptivo: "Add user authentication" en lugar de "Update code"
- Mantén commits atómicos y enfocados

## Documentación

- Actualiza el README si cambias funcionalidades
- Documenta nuevas APIs o funciones
- Incluye ejemplos de uso cuando sea relevante
- Mantén la documentación en español e inglés si es posible

## Preguntas o Dudas

Si tienes preguntas:
1. Revisa la documentación existente
2. Busca issues similares
3. Abre una discusión en GitHub
4. Contacta a los maintainers

## Reconocimiento

Todas las contribuciones serán reconocidas en:
- El archivo CONTRIBUTORS.md
- Las notas de release
- La página de GitHub

## Licencia

Al contribuir, aceptas que tus contribuciones serán licenciadas bajo la Licencia MIT.

---

¡Gracias por contribuir a CulturenessHome! 💜
