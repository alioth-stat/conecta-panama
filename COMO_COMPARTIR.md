# Guía para Compartir el Proyecto Conecta Panamá

Esta guía explica cómo compartir este proyecto con otros miembros del equipo.

---

## Método 1: GitHub (Recomendado)

### Configuración Inicial de Git

Si es la primera vez que usas Git, configura tu identidad:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"
```

### Clonar el Repositorio

Los miembros del equipo pueden clonar el repositorio usando:

```bash
git clone https://github.com/EiTinchoZ/conecta-panama-mvp-web.git
cd conecta-panama-mvp-web
npm install
npm run dev
```

### Añadir Colaboradores

1. Ve a la configuración del repositorio en GitHub
2. Navega a Settings > Collaborators
3. Invita a los miembros del equipo por su nombre de usuario o email
4. Los colaboradores recibirán una invitación por correo

---

## Método 2: Archivo Comprimido

### Crear el Archivo ZIP

Para compartir el proyecto sin usar Git:

1. Cierra el servidor de desarrollo si está ejecutándose
2. Abre PowerShell en la carpeta padre del proyecto
3. Ejecuta:

```bash
Compress-Archive -Path "MVP Web Claude" -DestinationPath "ConectaPanama-MVP-Web.zip"
```

### Compartir el ZIP

Comparte el archivo resultante a través de:
- Google Drive
- OneDrive
- Email
- USB

**Importante:** El archivo ZIP NO debe incluir las carpetas `node_modules` ni `dist` (son generadas automáticamente).

---

## Uso para Nuevos Miembros

### Desde GitHub

```bash
git clone https://github.com/EiTinchoZ/conecta-panama-mvp-web.git
cd conecta-panama-mvp-web
npm install
npm run dev
```

### Desde ZIP

1. Descomprimir el archivo
2. Abrir terminal en la carpeta descomprimida
3. Ejecutar:

```bash
npm install
npm run dev
```

---

## Comandos Útiles

### Desarrollo

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Compilar para producción
npm run preview      # Vista previa del build
```

### Control de Versiones (Git)

```bash
git status           # Ver estado de archivos
git pull             # Descargar cambios del equipo
git add .            # Preparar cambios
git commit -m "mensaje"  # Guardar cambios
git push             # Subir cambios
```

### Trabajo con Ramas

```bash
git checkout -b nueva-rama     # Crear nueva rama
git checkout main              # Volver a rama principal
git merge nombre-rama          # Fusionar rama
```

---

## Estructura del Proyecto

```
MVP Web Claude/
├── public/
│   └── assets/              # Imágenes y recursos
├── src/
│   ├── components/          # Componentes React
│   ├── constants/           # Configuración y datos
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json             # Dependencias
├── tailwind.config.js       # Configuración Tailwind
├── vite.config.ts           # Configuración Vite
└── README.md                # Documentación
```

---

## Personalización

### Modificar Colores

Edita `src/constants/index.ts`:

```typescript
export const MODULES = [
  {
    color: "#3b82f6"  // Azul
  },
  {
    color: "#ef4444"  // Rojo
  }
];
```

### Cambiar Contenido

Todo el contenido textual está en `src/constants/index.ts`

### Editar Componentes

Cada sección es un archivo en `src/components/`:
- Hero.tsx - Sección principal
- Modules.tsx - Módulos MVP
- Connie.tsx - Asistente IA
- Team.tsx - Equipo

---

## Solución de Problemas

### Error de módulos no encontrados

```bash
rm -rf node_modules package-lock.json
npm install
```

### Cambios no se reflejan

Reinicia el servidor de desarrollo:
```bash
# Ctrl + C para detener
npm run dev
```

### Conflictos en Git

```bash
git reset --hard    # Descartar cambios locales
git pull            # Descargar última versión
```

---

## Equipo de Desarrollo

**Equipo DeltaWaves**

- Martín Bundy - Tech Lead
- Damián Valdés - AI/ML Engineer
- Alejandro Polo - Frontend Developer
- Nicole Ocque - UX/UI Designer
- Prof. Yury Machado - Tutora

**Institución:** Instituto Técnico Superior Especializado (ITSE)

**Proyecto:** Hackathon MUPA 2025

---

## Licencia

Proyecto académico - Hackathon MUPA 2025 - ITSE

© 2025 Equipo DeltaWaves
