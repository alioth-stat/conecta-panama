# 🚀 Guía para Compartir el Proyecto Conecta Panamá

Esta guía te ayudará a compartir este proyecto con tus compañeros de equipo.

---

## Opción 1: Subir a GitHub (RECOMENDADO) 🌟

### Paso 1: Configurar Git (Solo la primera vez)

Abre PowerShell y ejecuta estos comandos (reemplaza con tu información):

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

**Ejemplo:**
```bash
git config --global user.name "Martín Bundy"
git config --global user.email "martin.bundy@itse.edu.pa"
```

### Paso 2: Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
3. Configura el repositorio:
   - **Repository name:** `conecta-panama-mvp-web`
   - **Description:** `Sitio web MVP de Conecta Panamá - Equipo DeltaWaves - Hackathon MUPA 2025`
   - **Visibility:** Público o Privado (según prefieras)
   - **NO** marques "Add README" (ya tienes uno)
4. Haz clic en **"Create repository"**

### Paso 3: Conectar y Subir el Proyecto

Copia los comandos que GitHub te muestra y ejecútalos en PowerShell dentro de la carpeta del proyecto:

```bash
# Navega a la carpeta del proyecto
cd "C:\Users\mbund\Escritorio\Conecta Panama\MVP Web Claude"

# Crea el commit inicial
git add .
git commit -m "Initial commit - Conecta Panamá MVP Website - Equipo DeltaWaves"

# Conecta con GitHub (reemplaza con TU URL)
git remote add origin https://github.com/TU-USUARIO/conecta-panama-mvp-web.git

# Sube el código
git branch -M main
git push -u origin main
```

### Paso 4: Compartir con tu Equipo

Comparte el link del repositorio con tus compañeros:
```
https://github.com/TU-USUARIO/conecta-panama-mvp-web
```

---

## Opción 2: Compartir por Carpeta Comprimida 📦

Si no quieres usar GitHub inmediatamente, puedes compartir una carpeta ZIP:

### Paso 1: Crear el ZIP

1. **Cierra el servidor** si está corriendo (Ctrl + C en la terminal)
2. Abre PowerShell en la carpeta del proyecto:

```bash
cd "C:\Users\mbund\Escritorio\Conecta Panama"
```

3. Crea el archivo comprimido:

```bash
Compress-Archive -Path "MVP Web Claude" -DestinationPath "ConectaPanama-MVP-Web.zip"
```

### Paso 2: Compartir el ZIP

Comparte el archivo `ConectaPanama-MVP-Web.zip` por:
- Google Drive
- OneDrive
- Email (si no es muy pesado)
- USB

### ⚠️ IMPORTANTE: Qué NO incluir

Cuando compartas, **NO incluyas** estas carpetas (son muy pesadas):
- ❌ `node_modules/` (se instala con `npm install`)
- ❌ `dist/` (se genera con `npm run build`)

---

## 📥 Cómo Descargar y Usar (Para tus compañeros)

### Si usaron GitHub:

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU-USUARIO/conecta-panama-mvp-web.git

# 2. Entrar a la carpeta
cd conecta-panama-mvp-web

# 3. Instalar dependencias
npm install

# 4. Ejecutar en desarrollo
npm run dev
```

### Si usaron ZIP:

1. Descomprimir el archivo ZIP
2. Abrir PowerShell en la carpeta descomprimida
3. Ejecutar:

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

---

## 🛠️ Comandos Útiles para el Equipo

### Desarrollo
```bash
npm run dev          # Ejecutar servidor de desarrollo (http://localhost:5173)
npm run build        # Compilar para producción
npm run preview      # Vista previa del build de producción
```

### Git (Trabajo en Equipo)

```bash
# Descargar cambios del equipo
git pull

# Ver cambios locales
git status

# Guardar cambios
git add .
git commit -m "Descripción de los cambios"
git push

# Crear una rama nueva (para trabajar en features)
git checkout -b nombre-de-tu-rama

# Volver a la rama principal
git checkout main
```

---

## 📂 Estructura del Proyecto

```
MVP Web Claude/
├── public/
│   └── assets/              # Imágenes y logos
│       ├── logo.jpg
│       ├── connie-1.jpg
│       ├── connie-2.jpg
│       ├── connie-hablando.jpg
│       ├── connie-logo.jpg
│       ├── red-sabiduria.png
│       └── mercado-local.png
├── src/
│   ├── components/          # Componentes React
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Modules.tsx
│   │   ├── Connie.tsx
│   │   ├── Architecture.tsx
│   │   ├── Team.tsx
│   │   └── Footer.tsx
│   ├── constants/
│   │   └── index.ts         # Datos del proyecto
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json             # Dependencias
├── tailwind.config.js       # Configuración Tailwind
├── vite.config.ts           # Configuración Vite
└── README.md                # Documentación
```

---

## 🎨 Personalización

### Cambiar Colores de los Módulos

Edita el archivo `src/constants/index.ts`:

```typescript
export const MODULES = [
  {
    // ...
    color: "#3b82f6"  // Azul para Red de Sabiduría
  },
  {
    // ...
    color: "#ef4444"  // Rojo para Mercado Local
  }
];
```

### Modificar Contenido

Todo el contenido está en `src/constants/index.ts`:
- Información del proyecto
- Miembros del equipo
- Descripción de módulos
- Capacidades de Connie

### Editar Componentes

Cada sección es un archivo en `src/components/`:
- `Hero.tsx` - Sección principal
- `Modules.tsx` - Tarjetas de módulos
- `Connie.tsx` - Sección de IA Connie
- etc.

---

## 🚨 Solución de Problemas

### Error: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### El sitio no se actualiza
```bash
# Detener el servidor (Ctrl + C)
# Limpiar cache y reiniciar
npm run dev
```

### Conflictos en Git
```bash
# Descartar cambios locales
git reset --hard

# Descargar última versión
git pull
```

---

## 📞 Contacto del Equipo DeltaWaves

- **Martín Bundy** - Tech Lead
- **Damián Valdés** - AI/ML Engineer
- **Alejandro Polo** - Frontend Developer
- **Nicole Ocque** - UX/UI Designer
- **Prof. Yury Machado** - Tutora

---

## 📄 Licencia

Proyecto académico - Hackathon MUPA 2025 - ITSE
© 2025 Equipo DeltaWaves

---

**¡Éxito con el proyecto! 🇵🇦✨**
