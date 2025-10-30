# Conecta Panamá - MVP Web

<div align="center">
  <img src="public/assets/logo.jpg" alt="Conecta Panamá" width="200"/>

  **Sitio web oficial del proyecto Conecta Panamá**

  Una Super-App Nacional diseñada para transformar la educación y la economía local en Panamá
</div>

---

## Descripción

Conecta Panamá es una plataforma digital integral que conecta a los ciudadanos panameños con oportunidades educativas, información verificada y servicios esenciales. Este repositorio contiene el código del sitio web MVP desarrollado para el Hackathon - Innovación y Tecnología al Servicio de Panamá.

## Características Principales

### Red de Sabiduría
- Microaprendizaje gamificado
- Acceso offline a contenido educativo
- Cursos cortos y prácticos
- Contenido verificado y actualizado

### Mercado Local
- Marketplace georreferenciado
- Conexión de emprendedores y consumidores
- Eventos locales y promociones
- Impulso al comercio comunitario

### Asistente IA Connie

<img src="public/assets/connie-hablando.jpg" alt="Connie - Asistente IA" width="150" align="right"/>

- Asistente de inteligencia artificial
- Recomendaciones personalizadas
- Búsqueda inteligente de cursos y eventos
- Interfaz conversacional accesible

## Stack Tecnológico

- React 18
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Lucide Icons

## Requisitos Previos

- Node.js versión 18 o superior
- npm versión 9 o superior
- Navegador web moderno

## Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone https://github.com/EiTinchoZ/conecta-panama-mvp-web.git
cd conecta-panama-mvp-web
npm install
```

## Ejecución en Desarrollo

```bash
npm run dev
```

El sitio estará disponible en http://localhost:5173

## Compilación para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## Vista Previa del Build

```bash
npm run preview
```

## Despliegue

### Vercel

1. Instalar Vercel CLI:
```bash
npm install -g vercel
```

2. Desplegar:
```bash
vercel
```

### GitHub Pages / Netlify

El proyecto está configurado para ser desplegado en cualquier plataforma que soporte sitios estáticos.

## Estructura del Proyecto

```
conecta-panama-mvp-web/
├── public/
│   └── assets/         # Recursos estáticos
├── src/
│   ├── components/     # Componentes React
│   ├── constants/      # Constantes y configuración
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Paleta de Colores

- Primario: #00b7c2
- Secundario: #ffffff
- Azul (Red de Sabiduría): #3b82f6
- Rojo (Mercado Local): #ef4444
- Acento: #4ade80

## Equipo de Desarrollo

**Equipo DeltaWaves**

- Martín Bundy - Tech Lead & Full Stack Developer
- Damián Valdés - AI/ML Engineer
- Alejandro Polo - Frontend Developer
- Nicole Ocque - UX/UI Designer & Researcher
- Prof. Yury Machado - Tutora del Proyecto

## Institución

Instituto Técnico Superior Especializado (ITSE)
Técnico Superior en Inteligencia Artificial y Big Data

## Objetivos de Desarrollo Sostenible

Conecta Panamá contribuye a los ODS de las Naciones Unidas:

- ODS 4: Educación de Calidad
- ODS 8: Trabajo Decente y Crecimiento Económico
- ODS 9: Industria, Innovación e Infraestructura
- ODS 10: Reducción de las Desigualdades

## Características Técnicas

- Diseño responsive (móvil, tablet, desktop)
- Accesibilidad WCAG 2.1 AA
- Animaciones fluidas
- Optimización de rendimiento
- SEO optimizado
- PWA ready

## Solución de Problemas

### Error de módulos
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de compilación
Verifica que todos los archivos de configuración estén presentes y correctamente formateados.

### Puerto en uso
```bash
npm run dev -- --port 3000
```

## Licencia

Proyecto académico desarrollado para el Hackathon - Innovación y Tecnología al Servicio de Panamá, Octubre 2025.

© 2025 Conecta Panamá - Equipo DeltaWaves - ITSE

## Contacto

Para consultas o colaboraciones sobre este proyecto, contacta al equipo DeltaWaves a través del Instituto Técnico Superior Especializado (ITSE).
