# Conecta Panamá - MVP Web

![Conecta Panamá Logo](public/assets/logo.jpg)

## 🌟 Descripción

**Conecta Panamá** es una Super-App Nacional diseñada para transformar la educación y la economía local en Panamá. Este proyecto web es el MVP (Producto Mínimo Viable) desarrollado para el Hackathon - Innovación y Tecnología al Servicio de Panamá.

Una plataforma digital integral que conecta a los ciudadanos panameños con oportunidades educativas, información verificada y servicios esenciales, promoviendo la inclusión digital y el desarrollo económico local.

## ✨ Características Principales

### 🎓 Red de Sabiduría
- Microaprendizaje gamificado
- Acceso offline a contenido educativo
- Cursos cortos y prácticos
- Contenido verificado y actualizado

### 🛍️ Mercado Local
- Marketplace georreferenciado
- Conexión de emprendedores y consumidores
- Eventos locales y promociones
- Impulso al comercio comunitario

### 🤖 Asistente IA Connie
- Asistente de inteligencia artificial cálida y empática
- Recomendaciones personalizadas
- Búsqueda inteligente de cursos y eventos
- Soporte multilingüe y accesible

## 🚀 Stack Tecnológico

- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Build tool ultrarrápido
- **TailwindCSS** - Framework de estilos utility-first
- **Framer Motion** - Animaciones fluidas y profesionales
- **Lucide Icons** - Iconos modernos y consistentes
- **React Router** - Navegación (preparada para expansión)

## 📋 Requisitos Previos

- **Node.js** versión 18 o superior
- **npm** versión 9 o superior
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

## 🛠️ Instalación

Sigue estos pasos para configurar el proyecto en tu máquina local:

### 1. Clonar o descargar el proyecto

```bash
# Si estás en la carpeta "MVP Web Claude"
cd "C:\Users\mbund\Escritorio\Conecta Panama\MVP Web Claude"
```

### 2. Instalar dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias definidas en `package.json`.

## 🚀 Ejecución en Desarrollo

Para ejecutar el proyecto en modo desarrollo:

```bash
npm run dev
```

El sitio estará disponible en: **http://localhost:5173**

El servidor de desarrollo incluye:
- ✅ Hot Module Replacement (HMR) - Recarga instantánea
- ✅ Fast Refresh - Preserva el estado de los componentes
- ✅ Mensajes de error descriptivos

## 🏗️ Compilación para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Este comando:
- Compila y optimiza el código TypeScript
- Minimiza CSS y JavaScript
- Optimiza imágenes y assets
- Genera un build listo para producción en la carpeta `dist/`

### Vista previa del build

Para previsualizar el build de producción localmente:

```bash
npm run preview
```

## 🌐 Despliegue en Vercel

### Opción 1: Despliegue mediante CLI

1. Instalar Vercel CLI globalmente:
```bash
npm install -g vercel
```

2. Ejecutar el comando de despliegue:
```bash
vercel
```

3. Seguir las instrucciones en pantalla para vincular el proyecto.

### Opción 2: Despliegue mediante Git

1. Sube el proyecto a GitHub:
```bash
git init
git add .
git commit -m "Initial commit - Conecta Panamá MVP"
git branch -M main
git remote add origin [tu-repositorio-github]
git push -u origin main
```

2. Visita [vercel.com](https://vercel.com)
3. Haz clic en "New Project"
4. Importa tu repositorio de GitHub
5. Vercel detectará automáticamente la configuración de Vite
6. Haz clic en "Deploy"

### Configuración de Vercel (automática)

Vercel detectará automáticamente:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

## 📁 Estructura del Proyecto

```
MVP Web Claude/
├── public/
│   └── assets/
│       └── logo.jpg          # Logo de Conecta Panamá
├── src/
│   ├── components/           # Componentes React
│   │   ├── Navbar.tsx       # Barra de navegación
│   │   ├── Hero.tsx         # Sección principal (hero)
│   │   ├── About.tsx        # Sobre el proyecto
│   │   ├── Modules.tsx      # Módulos MVP
│   │   ├── Connie.tsx       # IA Connie
│   │   ├── Architecture.tsx # Arquitectura técnica
│   │   ├── Team.tsx         # Equipo DeltaWaves
│   │   └── Footer.tsx       # Pie de página
│   ├── constants/
│   │   └── index.ts         # Constantes del proyecto
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── index.html               # HTML principal
├── package.json             # Dependencias y scripts
├── tailwind.config.js       # Configuración de Tailwind
├── tsconfig.json            # Configuración de TypeScript
├── vite.config.ts           # Configuración de Vite
└── README.md                # Este archivo
```

## 🎨 Paleta de Colores

- **Primario:** `#00b7c2` (Turquesa vibrante)
- **Secundario:** `#ffffff` (Blanco)
- **Acento:** `#4ade80` (Verde claro)
- **Texto:** Escala de grises

## 👥 Equipo DeltaWaves

- **Martín Bundy** - Tech Lead & Full Stack Developer
- **Damián Valdés** - AI/ML Engineer
- **Alejandro Polo** - Frontend Developer
- **Nicole Ocque** - UX/UI Designer & Researcher
- **Prof. Yury Machado** - Tutora del Proyecto

## 🏛️ Institución

**Instituto Técnico Superior Especializado (ITSE)**
Técnico Superior en Inteligencia Artificial y Big Data

## 🎯 Objetivos de Desarrollo Sostenible (ODS)

Conecta Panamá contribuye a los siguientes ODS de las Naciones Unidas:

- 🎓 **ODS 4:** Educación de Calidad
- 💼 **ODS 8:** Trabajo Decente y Crecimiento Económico
- 🏗️ **ODS 9:** Industria, Innovación e Infraestructura
- ⚖️ **ODS 10:** Reducción de las Desigualdades

## 📱 Características Técnicas

- ✅ Diseño **responsive** (móvil, tablet, desktop)
- ✅ Accesibilidad **WCAG 2.1 AA**
- ✅ Animaciones suaves con **Framer Motion**
- ✅ Optimización de rendimiento
- ✅ SEO optimizado
- ✅ Progressive Web App (PWA) ready

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
# Limpia node_modules y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Error de compilación de TailwindCSS
```bash
# Verifica que el archivo tailwind.config.js esté presente
# Asegúrate de que index.css tenga las directivas @tailwind
```

### Puerto 5173 en uso
```bash
# Vite asignará automáticamente otro puerto
# O especifica uno manualmente:
npm run dev -- --port 3000
```

## 📄 Licencia

Este proyecto fue desarrollado como parte del Hackathon - Innovación y Tecnología al Servicio de Panamá, Octubre 2025.

© 2025 Conecta Panamá - Equipo DeltaWaves - ITSE

## 🤝 Contribuciones

Este es un proyecto académico del Hackathon MUPA 2025. Para consultas o colaboraciones, contacta al equipo DeltaWaves a través del ITSE.

---

**Hecho con ❤️ por el equipo DeltaWaves para el futuro digital de Panamá** 🇵🇦
