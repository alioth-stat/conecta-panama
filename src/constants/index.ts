// Constantes del proyecto Conecta Panamá

export const PROJECT_INFO = {
  name: "Conecta Panamá",
  tagline: "Una Super-App Nacional para Educación y Economía Local",
  description: "Una iniciativa tecnológica que conecta a los ciudadanos panameños con oportunidades, información y servicios esenciales.",
  team: "DeltaWaves",
  institution: "Instituto Técnico Superior Especializado (ITSE)",
  event: "Hackathon - Innovación y Tecnología al Servicio de Panamá",
  date: "Octubre 2025"
};

export const VISION = {
  title: "Visión del Proyecto",
  description: "Contribuir a cerrar las brechas digitales, educativas y económicas entre las distintas regiones del país.",
  goals: [
    "Aprender nuevas habilidades",
    "Obtener información confiable y actualizada",
    "Conectarse con su comunidad y entorno local",
    "Participar en actividades ecológicas y sostenibles",
    "Impulsar su emprendimiento o negocio dentro de la economía local"
  ]
};

export const MODULES = [
  {
    id: "red-sabiduria",
    name: "Red de Sabiduría",
    icon: "GraduationCap",
    description: "Un espacio de microaprendizaje que ofrece cursos cortos, contenido educativo verificado y noticias relevantes. Fomenta la educación continua y el desarrollo personal, incluso en zonas con acceso limitado a internet.",
    features: [
      "Microaprendizaje gamificado",
      "Acceso offline",
      "Contenido educativo verificado",
      "Cursos cortos y prácticos"
    ],
    color: "#3b82f6"
  },
  {
    id: "mercado-local",
    name: "Mercado Local",
    icon: "Store",
    description: "Impulsa la economía comunitaria al conectar emprendedores y consumidores en un entorno digital. Los usuarios pueden descubrir promociones, eventos locales y productos de segunda mano, fortaleciendo el comercio responsable y de cercanía.",
    features: [
      "Marketplace georreferenciado",
      "Eventos locales",
      "Comercio comunitario",
      "Impulso a emprendedores"
    ],
    color: "#ef4444"
  }
];

export const CONNIE_INFO = {
  name: "Connie",
  role: "Asistente de Inteligencia Artificial",
  description: "Tu compañera digital en Conecta Panamá. Connie es una asistente de IA cálida y empática, diseñada para guiarte en tu jornada de aprendizaje y descubrimiento de tu comunidad local.",
  personality: [
    "Cálida y empática, como un amigo que genuinamente quiere ayudar",
    "Entusiasta sobre educación y empoderamiento comunitario",
    "Paciente y alentadora, especialmente con usuarios nuevos",
    "Orgullosamente panameña, con conocimiento cultural local",
    "Accesible para todos los niveles de alfabetización digital"
  ],
  capabilities: [
    "Búsqueda de cursos y contenido educativo",
    "Exploración del Mercado Local",
    "Consulta de eventos comunitarios",
    "Recomendaciones personalizadas",
    "Asistencia en navegación de la app"
  ]
};

export const TECH_STACK = [
  { name: "React 18", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Vite", category: "Build Tool" },
  { name: "TailwindCSS", category: "Styling" },
  { name: "Framer Motion", category: "Animations" },
  { name: "Supabase", category: "Backend" },
  { name: "PWA", category: "Architecture" },
  { name: "OpenAI API", category: "AI" }
];

export const SDG_GOALS = [
  { number: 4, name: "Educación de Calidad", color: "#C5192D" },
  { number: 8, name: "Trabajo Decente y Crecimiento Económico", color: "#A21942" },
  { number: 9, name: "Industria, Innovación e Infraestructura", color: "#FD6925" },
  { number: 10, name: "Reducción de las Desigualdades", color: "#DD1367" }
];

export const TEAM_MEMBERS = [
  {
    name: "Martín Bundy",
    role: "Tech Lead & Full Stack Developer",
    description: "Arquitectura de software y desarrollo de sistemas"
  },
  {
    name: "Damián Valdés",
    role: "AI/ML Engineer",
    description: "Inteligencia artificial y machine learning"
  },
  {
    name: "Alejandro Polo",
    role: "Frontend Developer",
    description: "Diseño de interfaces y experiencia de usuario"
  },
  {
    name: "Nicole Ocque",
    role: "UX/UI Designer & Researcher",
    description: "Investigación de usuario y diseño visual"
  },
  {
    name: "Prof. Yury Machado",
    role: "Tutora del Proyecto",
    description: "Mentoría y guía académica"
  }
];

export const ABOUT_SECTIONS = [
  {
    title: "Accesibilidad",
    description: "La tecnología debe estar al alcance de todos los ciudadanos, sin importar su nivel de conocimiento o ubicación.",
    icon: "Users"
  },
  {
    title: "Educación Continua",
    description: "El conocimiento es la herramienta más poderosa para el progreso individual y colectivo.",
    icon: "BookOpen"
  },
  {
    title: "Sostenibilidad",
    description: "El desarrollo tecnológico debe estar en equilibrio con el respeto al entorno natural y social.",
    icon: "Leaf"
  }
];

export const NAV_LINKS = [
  { name: "Inicio", href: "#home" },
  { name: "Proyecto", href: "#about" },
  { name: "Módulos", href: "#modules" },
  { name: "IA Connie", href: "#connie" },
  { name: "Equipo", href: "#team" },
  { name: "Contacto", href: "#contact" }
];
