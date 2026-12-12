<script setup lang="ts">
import { onKeyStroke } from '@vueuse/core'
import { techConfig } from '@/utils/techConfig'

interface Project {
  label: string
  icon: string
  description: string
  image: string
  to: string
  technologies: string[]
  categories: string[]
}

interface TimelineItem {
  date: string
  icon: string
  title: string
  description: string
  projects: Project[]
}

const timelineItems: TimelineItem[] = [
  {
    date: '2026',
    title: 'Arquitectura Empresarial, NASA Space Apps, IoT, Grafos & Compiladores',
    icon: 'i-lucide-cpu',
    description: 'Hackathon NASA Space Apps, sistemas empresariales en equipo, analítica con grafos, IoT con IA y compiladores con ANTLR4.',
    projects: [
      {
        label: 'SpaceScan — NASA Space Apps 2026',
        icon: 'i-lucide-rocket',
        description: 'Proyecto grupal para NASA Space Apps Challenge 2026: monitoreo clínico 100% offline para tripulaciones espaciales con FastAPI, Nuxt 4, Vue 3 y Docker.',
        image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/willor16/wakax-nasa-challenge-2026',
        technologies: ['Nuxt', 'Vue', 'TypeScript', 'Tailwind', 'Python', 'FastAPI', 'Docker'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Personal', 'Nuxt', 'Vue', 'TypeScript', 'Tailwind', 'Python', 'FastAPI', 'Docker']
      },
      {
        label: 'Inspección de Puentes (Ingeniería Civil)',
        icon: 'i-lucide-building-2',
        description: 'Plataforma grupal Fullstack PWA/offline para inspección estructural de puentes, detección automática de daños críticos y revisión académica con Angular, Spring Boot y PostgreSQL.',
        image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/DiegoMaldonado19/pf-puentes-backend',
        technologies: ['Angular', 'TypeScript', 'Java', 'SpringBoot', 'PostgreSQL', 'Docker', 'Nginx'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Angular', 'TypeScript', 'Java', 'SpringBoot', 'PostgreSQL', 'Docker', 'Nginx']
      },
      {
        label: 'Sistema de Restaurantes (Admin & Ops)',
        icon: 'i-lucide-utensils',
        description: 'Plataforma grupal multi-app para control administrativo y operaciones de restaurantes con Angular, Spring Boot, seguridad OAuth2/JWT, Flyway y MySQL.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/DiegoMaldonado19/restaurante-backend',
        technologies: ['Angular', 'TypeScript', 'Java', 'SpringBoot', 'MySQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Angular', 'TypeScript', 'Java', 'SpringBoot', 'MySQL']
      },
      {
        label: 'Fitness App — Gimnasio (En Grupo)',
        icon: 'i-lucide-heart-pulse',
        description: 'Sistema grupal de gestión de gimnasio con arquitectura monolito modular en Spring Boot, PostgreSQL, autenticación JWT con doble factor (2FA) y Swagger/OpenAPI.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/DiegoMaldonado19/ayd-practica1-backend',
        technologies: ['TypeScript', 'Java', 'SpringBoot', 'PostgreSQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'TypeScript', 'Java', 'SpringBoot', 'PostgreSQL']
      },
      {
        label: 'Sistema de Gestión para Gimnasios',
        icon: 'i-lucide-dumbbell',
        description: 'Plataforma multisucursal Fullstack: Angular 21 con Signals, API REST en Java 21 + Spring Boot, MariaDB 11, Nginx y Docker en AWS EC2.',
        image: '/images/GymTeo1.webp',
        to: 'https://github.com/117CarlosCoder/Backend_Gym_Teo1',
        technologies: ['Angular', 'TypeScript', 'Java', 'SpringBoot', 'MariaDB', 'Docker', 'Nginx'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Angular', 'TypeScript', 'Java', 'SpringBoot', 'MariaDB', 'Docker', 'Nginx']
      },
      {
        label: 'Analítica y Grafos USAC (Bases 2)',
        icon: 'i-lucide-network',
        description: 'Plataforma Fullstack con ingesta ETL, almacenamiento documental en MongoDB, exploración de grafos en Neo4j y frontend en Vue 3 + Vite.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/117CarlosCoder/Bases_2_Proyecto_Final',
        technologies: ['Vue', 'TypeScript', 'NodeJS', 'MongoDB', 'Neo4j', 'Docker'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Vue', 'TypeScript', 'NodeJS', 'MongoDB', 'Neo4j', 'Docker']
      },
      {
        label: 'SpiroScan IoT (Feria Tecnológica 2026)',
        icon: 'i-lucide-activity',
        description: 'Sistema IoT para monitoreo respiratorio con ESP32, gateway Bluetooth en Python, backend con motor de IA en Docker y app móvil en React Native.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/CralpCode/FeriaTecnologica2026',
        technologies: ['React Native', 'TypeScript', 'Python', 'ESP32', 'Docker'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Hardware', 'Universidad', 'React Native', 'TypeScript', 'Python', 'Docker']
      },
      {
        label: 'Compilador ANTLR4 (Compiladores 2)',
        icon: 'i-lucide-file-code',
        description: 'Compilador e intérprete en Java con ANTLR4, análisis léxico/sintáctico/semántico, AST con Graphviz, interfaz Swing (FlatLaf) y pruebas JUnit 5.',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/117CarlosCoder/Compiladores-2',
        technologies: ['Java', 'ANTLR4', 'Swing', 'Maven'],
        categories: ['Relevantes', 'Backend', 'Universidad', 'Java', 'ANTLR4']
      },
      {
        label: 'App Método de la Secante',
        icon: 'i-lucide-calculator',
        description: 'Aplicación web interactiva para el cálculo y visualización paso a paso de raíces numéricas mediante el método de la secante.',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/CralpCode/AppMetodoSecante',
        technologies: ['React', 'TypeScript', 'Vite'],
        categories: ['Relevantes', 'Frontend', 'React', 'TypeScript', 'Vite', 'Universidad']
      },
      {
        label: 'Portafolio CralpCode (Nuxt 4 + Cloudflare)',
        icon: 'i-lucide-globe',
        description: 'Portafolio personal en Nuxt 4, Vue 3 y Tailwind CSS con optimización WebP, CSP endurecida y formulario serverless en Cloudflare Workers + Turnstile.',
        image: '/images/portafolio1.webp',
        to: 'https://github.com/CralpCode/WebPersonal',
        technologies: ['Nuxt', 'Vue', 'TypeScript', 'Tailwind', 'Cloudflare'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Nuxt', 'Vue', 'TypeScript', 'Tailwind', 'Cloudflare', 'Personal']
      },
      {
        label: 'Plataforma de Estudio Redes 2',
        icon: 'i-lucide-book-open',
        description: 'Portal interactivo de estudio de Redes de Computadoras con temario por módulos, diapositivas y ejercicios prácticos en Vue y JavaScript.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/CralpCode/Redes-2-Estudio',
        technologies: ['Vue', 'JavaScript', 'HTML', 'CSS'],
        categories: ['Frontend', 'Vue', 'JavaScript', 'Universidad']
      }
    ]
  },
  {
    date: '2025',
    title: 'Fullstack & Arquitectura Moderna',
    icon: 'i-lucide-layers',
    description: 'Desarrollo de aplicaciones seguras y contenerizadas.',
    projects: [
      {
        label: 'App de Notas FullStack',
        icon: 'i-lucide-sticky-note',
        description: 'Aplicación de notas simples con autenticación JWT y despliegue contenerizado.',
        image: '/images/Notas.webp',
        to: 'https://github.com/CralpCode/AppNotasFullStack',
        technologies: ['Vue', 'NestJS', 'TypeScript', 'Docker', 'Nginx', 'MySQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Docker', 'MySQL', 'NestJS', 'Vue', 'TypeScript', 'Personal']
      },
      {
        label: 'Prueba Técnica E-Commerce',
        icon: 'i-lucide-shopping-bag',
        description: 'Prueba técnica para un E-Commerce sencilla, listar productos.',
        image: '/images/PruebaTecnica.webp',
        to: 'https://github.com/cralpcode/pruebatecnica-frontend',
        technologies: ['Vue', 'Vuetify', 'NestJS', 'TypeScript', 'MySQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'NestJS', 'Vue', 'TypeScript', 'MySQL', 'Personal']
      },
      {
        label: 'Web Feria Tecnológica',
        icon: 'i-lucide-monitor',
        description: 'Portal informativo responsive para evento universitario de reciclaje.',
        image: '/images/FeriaTecnologicaBioplastico.webp',
        to: 'https://github.com/117CarlosCoder/Feria_Tecnologica_Plastico_Reciclable',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Universidad']
      },
      {
        label: 'Estación Meteorológica Web',
        icon: 'i-lucide-cloud-sun',
        description: 'Dashboard visual para la lectura de sensores climáticos en tiempo real.',
        image: '/images/CajaMeteorologica.webp',
        to: 'https://github.com/117CarlosCoder/Pagina-Caja-Metorologica-Arqui-2',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        categories: ['Frontend', 'JavaScript', 'Universidad', 'Hardware']
      }
    ]
  },
  {
    date: '2024',
    title: 'Sistemas Distribuidos & Hardware',
    icon: 'i-lucide-server',
    description: 'Desarrollo de sistemas completos y control de hardware con software.',
    projects: [
      {
        label: 'Sistema de Empleos IPC2',
        icon: 'i-lucide-layout-panel-top',
        description: 'Plataforma Fullstack. Frontend SPA en Angular consumiendo API REST pura en Java con Servlets.',
        image: '/images/Empleos.webp',
        to: 'https://github.com/117CarlosCoder/Proyecto_Final',
        technologies: ['Angular', 'TypeScript', 'Java', 'Servlets', 'MySQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Angular', 'TypeScript', 'Java', 'MySQL']
      },
      {
        label: 'GraFiles',
        icon: 'i-lucide-folder-archive',
        description: 'Sistema Empresarial Fullstack manejador de archivos en la nube con Vue y Spring Boot.',
        image: '/images/GraFiles.webp',
        to: 'https://github.com/117CarlosCoder/Proyecto_Final_GraFiles',
        technologies: ['Vue', 'TypeScript', 'SpringBoot', 'Java', 'Docker', 'MongoDB'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'Vue', 'SpringBoot', 'Java', 'TypeScript', 'Docker', 'MongoDB']
      },
      {
        label: 'Arduino Python Controller',
        icon: 'i-lucide-remote-control',
        description: 'Automatización de sistemas Linux y Windows mediante control IR y scripts de Python vinculados a Arduino.',
        image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?q=80&w=800&auto=format&fit=crop',
        to: 'https://github.com/117CarlosCoder/ArduinoPython',
        technologies: ['Python', 'Arduino', 'Linux', 'Bash'],
        categories: ['Relevantes', 'Hardware', 'Universidad', 'Python', 'Arduino', 'Linux', 'Bash']
      },
      {
        label: 'TravelMapGT (Grafos)',
        icon: 'i-lucide-map-pin',
        description: 'Motor de rutas óptimas utilizando algoritmos de grafos y visualización dinámica con Graphviz.',
        image: '/images/TravelMap.webp',
        to: 'https://github.com/117CarlosCoder/TravelMapGT',
        technologies: ['Java', 'Swing', 'Estructuras de Datos', 'Maven'],
        categories: ['Relevantes', 'Backend', 'Universidad', 'Java']
      },
      {
        label: 'Gestión BD Videojuegos',
        icon: 'i-lucide-database',
        description: 'Sistema de gestión de inventario con lógica de negocio compleja en base de datos (Triggers, Funciones, Procedimientos).',
        image: '/images/SucursalVideoJuegos.webp',
        to: 'https://github.com/117CarlosCoder/Aplicacion_web_Archivos',
        technologies: ['SpringBoot', 'Java', 'Vue', 'TypeScript', 'PostgreSQL'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'Universidad', 'SpringBoot', 'Java', 'TypeScript', 'Vue', 'PostgreSQL']
      }
    ]
  },
  {
    date: '2023',
    title: 'Ingeniería de Software & Java',
    icon: 'i-lucide-code',
    description: 'Compiladores, algoritmos avanzados y aplicaciones de escritorio.',
    projects: [
      {
        label: 'Compilador Pascal',
        icon: 'i-lucide-file-code',
        description: 'Desarrollo de un compilador (Léxico, Sintáctico, Semántico) desde cero.',
        image: '/images/PascalCompiler.webp',
        to: 'https://github.com/117CarlosCoder/PascalCompiler',
        technologies: ['Java', 'JFLEX', 'JCUP'],
        categories: ['Relevantes', 'Backend', 'Universidad', 'Java']
      },
      {
        label: 'Solitario en Consola',
        icon: 'i-lucide-terminal',
        description: 'Implementación de estructuras de datos y lógica de juego en C++.',
        image: '/images/Solitario.webp',
        to: 'https://github.com/117CarlosCoder/Solitario',
        technologies: ['C++', 'Estructuras de Datos'],
        categories: ['C++', 'Backend', 'Universidad']
      },
      {
        label: 'Encriptador de Texto',
        icon: 'i-lucide-lock',
        description: 'Herramienta web para cifrado de mensajes (Challenge Alura Oracle).',
        image: 'https://cralpcode.github.io/Encriptador-de-Mensajes/images/Encriptador.png',
        to: 'https://github.com/CralpCode/Encriptador-de-Mensajes',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        categories: ['Frontend', 'JavaScript', 'Personal']
      }
    ]
  },
  {
    date: '2022',
    title: 'LaunchX - Frontend & Maquetación | Backend & APIs REST | Bases de Datos',
    icon: 'i-simple-icons-microsoft',
    description: 'Bootcamp de desarrollo web con proyectos de React, APIs REST y Bases de Datos.',
    projects: [
      {
        label: 'Abogabot (Maquetación)',
        icon: 'i-lucide-bot',
        description: 'Diseño responsive para sitio de servicios legales.',
        image: 'https://raw.githubusercontent.com/CralpCode/Practica-1-de-Intro-a-Frontend/main/Abogabot/Formulario.png',
        to: 'https://github.com/CralpCode/Practica-1-de-Intro-a-Frontend',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Taconauta Landing',
        icon: 'i-lucide-rocket',
        description: 'Página sencilla y creativa.',
        image: 'https://raw.githubusercontent.com/CralpCode/CralpCode-Practica-2-de-Intro-a-Frontend/main/assets/Taconautapage.png',
        to: 'https://github.com/CralpCode/CralpCode-Practica-2-de-Intro-a-Frontend',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Vacunación Info',
        icon: 'i-lucide-syringe',
        description: 'Sitio informativo maquetado para campañas de salud.',
        image: 'https://raw.githubusercontent.com/CralpCode/Practica-3-de-Intro-a-Frontend/main/assets/Vacunapage.png',
        to: 'https://github.com/CralpCode/Practica-3-de-Intro-a-Frontend',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Pokédex (Vanilla JS)',
        icon: 'i-lucide-search',
        description: 'Interfaz de búsqueda consumiendo API externa con JS puro.',
        image: 'https://raw.githubusercontent.com/CralpCode/Practica-4-de-Intro-a-Frontend/main/assets/pokedex.png',
        to: 'https://github.com/CralpCode/Practica-4-de-Intro-a-Frontend',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        categories: ['Frontend', 'JavaScript', 'Personal']
      },
      {
        label: 'Pokédex App (React)',
        icon: 'i-lucide-gamepad-2',
        description: 'Single Page Application (SPA) interactiva con React.',
        image: '/images/PokedexReact.webp',
        to: 'https://github.com/CralpCode/Tarea-2-Pokedex-REACT',
        technologies: ['React', 'JavaScript', 'CSS'],
        categories: ['Frontend', 'React', 'JavaScript', 'Personal']
      },
      {
        label: 'Chat Backend & MongoDB',
        icon: 'i-lucide-message-square',
        description: 'Sistema de chat con persistencia NoSQL.',
        image: '/images/ChatMongo.webp',
        to: 'https://github.com/CralpCode/Tarea-6-Chat-MongoDB',
        technologies: ['React', 'JavaScript', 'NodeJS', 'Express', 'MongoDB', 'Jest'],
        categories: ['Relevantes', 'Fullstack', 'Frontend', 'Backend', 'React', 'JavaScript', 'NodeJS', 'Express', 'MongoDB', 'Jest', 'Personal']
      },
      {
        label: 'Servicio API REST',
        icon: 'i-lucide-server-cog',
        description: 'Backend fundamental para operaciones CRUD con Express.',
        image: '/images/API.webp',
        to: 'https://github.com/CralpCode/Tarea-5-API-REST',
        technologies: ['JavaScript', 'NodeJS', 'Express'],
        categories: ['Backend', 'JavaScript', 'NodeJS', 'Express', 'Personal']
      },
      {
        label: 'Calculadora Web',
        icon: 'i-lucide-calculator',
        description: 'Aplicación de lógica de programación con JavaScript Vanilla.',
        image: '/images/CalculadoraJs.webp',
        to: 'https://github.com/CralpCode/Tarea-1-Calculadora-JS',
        technologies: ['JavaScript', 'HTML', 'CSS'],
        categories: ['Frontend', 'JavaScript', 'Personal']
      },
      {
        label: 'Colección Juegos Java',
        icon: 'i-lucide-dice-5',
        description: 'Juegos con interfaz gráfica Swing.',
        image: '/images/DamasyHanoi.webp',
        to: 'https://github.com/cralpcode/proyectofinal',
        technologies: ['Java', 'Swing'],
        categories: ['Java', 'Universidad']
      },
      {
        label: 'Juego de Laberinto',
        icon: 'i-lucide-map',
        description: 'Juego de lógica y recorrido desarrollado en Java puro.',
        image: '/images/Laberinto.webp',
        to: 'https://github.com/cralpcode/juego_de_-laberinto_en_java',
        technologies: ['Java'],
        categories: ['Java', 'Universidad']
      }
    ]
  },
  {
    date: '2020',
    title: 'Inicios - FreeCodeCamp',
    icon: 'i-simple-icons-freecodecamp',
    description: 'Fundamentos del desarrollo web y certificación Responsive Design.',
    projects: [
      {
        label: 'Mi Primer Portafolio',
        icon: 'i-lucide-layout',
        description: 'Portafolio personal para certificación web.',
        image: '/images/portafolio1.webp',
        to: 'https://codepen.io/CRALPCODE/full/RwrXLQa',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal', 'Relevantes']
      },
      {
        label: 'Tribute Page',
        icon: 'i-lucide-zap',
        description: 'Maquetación básica.',
        image: 'https://i.pinimg.com/564x/f8/8d/c1/f88dc1c3a070356c6f5ea338ad364622.jpg',
        to: 'https://codepen.io/CRALPCODE/full/WNrmwJV',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Survey Form',
        icon: 'i-lucide-clipboard-list',
        description: 'Formulario de encuesta temático para e-commerce.',
        image: 'https://i.pinimg.com/564x/6d/35/9e/6d359efa967543b6c85d3ecfdad90562.jpg',
        to: 'https://codepen.io/CRALPCODE/full/bGExMOV',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Product Landing Page',
        icon: 'i-lucide-monitor-play',
        description: 'Página promocional para cursos de inglés.',
        image: 'https://i.pinimg.com/564x/66/51/5e/66515ee7f63265183d27d531e5900203.jpg',
        to: 'https://codepen.io/CRALPCODE/full/wvMQXqa',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      },
      {
        label: 'Documentación Técnica',
        icon: 'i-lucide-book-text',
        description: 'Página de documentación con navegación lateral fija.',
        image: 'https://i.pinimg.com/564x/26/01/20/2601208eb8154367a833a4c56ce1820d.jpg',
        to: 'https://codepen.io/CRALPCODE/full/dyGrMYR',
        technologies: ['HTML', 'CSS'],
        categories: ['Frontend', 'Personal']
      }
    ]
  }
]

const areaOptions = ['Relevantes', 'Todos', 'Fullstack', 'Backend', 'Frontend', 'Hardware'] as const
type AreaFilter = typeof areaOptions[number]

const originOptions = ['Todos', 'Personal', 'Universidad'] as const
type OriginFilter = typeof originOptions[number]

const activeArea = ref<AreaFilter>('Relevantes')
const activeOrigin = ref<OriginFilter>('Todos')
const activeTech = ref<string>('Todas')
const searchQuery = ref('')
const isTechDropdownOpen = ref(false)
const collapsedYears = ref<Record<string, boolean>>({})

const allProjects = timelineItems.flatMap(item => item.projects)
const totalProjects = allProjects.length

const areaCounts = computed(() => {
  const counts: Record<string, number> = { Todos: totalProjects }
  for (const project of allProjects) {
    for (const area of areaOptions) {
      if (area !== 'Todos' && project.categories.includes(area)) {
        counts[area] = (counts[area] ?? 0) + 1
      }
    }
  }
  return counts
})

const techCounts = computed(() => {
  const counts: Record<string, number> = {}
  for (const project of allProjects) {
    for (const tech of project.technologies) {
      counts[tech] = (counts[tech] ?? 0) + 1
    }
  }
  return counts
})

const availableTechnologies = computed(() =>
  Object.keys(techCounts.value).sort((a, b) => (techCounts.value[b] ?? 0) - (techCounts.value[a] ?? 0) || a.localeCompare(b))
)

const filteredTimeline = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return timelineItems
    .map(item => ({
      ...item,
      projects: item.projects.filter((project) => {
        const matchesArea = activeArea.value === 'Todos' || project.categories.includes(activeArea.value)
        const matchesOrigin = activeOrigin.value === 'Todos' || project.categories.includes(activeOrigin.value)
        const matchesTech = activeTech.value === 'Todas' || project.technologies.includes(activeTech.value)
        const matchesSearch = !query
          || project.label.toLowerCase().includes(query)
          || project.description.toLowerCase().includes(query)
          || project.technologies.some(t => t.toLowerCase().includes(query))

        return matchesArea && matchesOrigin && matchesTech && matchesSearch
      })
    }))
    .filter(item => item.projects.length > 0)
})

const totalVisibleProjects = computed(() =>
  filteredTimeline.value.reduce((acc, item) => acc + item.projects.length, 0)
)

const hasActiveFilters = computed(() =>
  activeArea.value !== 'Relevantes'
  || activeOrigin.value !== 'Todos'
  || activeTech.value !== 'Todas'
  || searchQuery.value.trim().length > 0
)

const isYearOpen = (date: string) => !collapsedYears.value[date]

const toggleSection = (date: string) => {
  collapsedYears.value[date] = !collapsedYears.value[date]
}

const selectArea = (area: AreaFilter) => {
  activeArea.value = area
  collapsedYears.value = {}
}

const selectOrigin = (origin: OriginFilter) => {
  activeOrigin.value = origin
  if (origin !== 'Todos' && activeArea.value === 'Relevantes') {
    activeArea.value = 'Todos'
  }
  collapsedYears.value = {}
}

const selectTech = (tech: string) => {
  activeTech.value = tech
  isTechDropdownOpen.value = false
  if (tech !== 'Todas' && activeArea.value === 'Relevantes') {
    activeArea.value = 'Todos'
  }
  collapsedYears.value = {}
}

const resetFilters = () => {
  activeArea.value = 'Todos'
  activeOrigin.value = 'Todos'
  activeTech.value = 'Todas'
  searchQuery.value = ''
  collapsedYears.value = {}
}

onKeyStroke('Escape', () => {
  if (isTechDropdownOpen.value) {
    isTechDropdownOpen.value = false
  }
})

const config = useRuntimeConfig()
const getImageUrl = (path: string) => {
  if (path.startsWith('http')) return path
  const cleanPath = path.startsWith('/') ? path.substring(1) : path
  return `${config.app.baseURL}${cleanPath}`
}
</script>

<template>
  <div class="w-full max-w-6xl mx-auto py-10 px-4">
    <div class="mb-10 space-y-4">
      <!-- Área principal (pills rápidos) -->
      <div
        role="group"
        aria-label="Filtrar proyectos por área"
        class="flex flex-wrap items-center justify-center gap-2"
      >
        <button
          v-for="area in areaOptions"
          :key="area"
          type="button"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer"
          :class="activeArea === area
            ? 'bg-green-500/15 border-green-500 text-green-600 dark:text-green-400 shadow-[0_0_12px_rgba(34,197,94,0.18)]'
            : 'bg-white/70 dark:bg-neutral-900/70 border-gray-200 dark:border-neutral-800 text-gray-600 dark:text-gray-300 hover:border-green-500/50 hover:text-green-600 dark:hover:text-green-400'"
          @click="selectArea(area)"
        >
          <span>{{ area }}</span>
          <span class="text-xs opacity-70">({{ areaCounts[area] ?? 0 }})</span>
        </button>
      </div>

      <!-- Barra combinada: búsqueda + origen + tecnología -->
      <div class="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3 max-w-4xl mx-auto">
        <div class="relative flex-1 min-w-0">
          <UInput
            v-model="searchQuery"
            placeholder="Buscar proyecto o tecnología..."
            icon="i-lucide-search"
            class="w-full"
          >
            <template
              v-if="searchQuery"
              #trailing
            >
              <UButton
                color="neutral"
                variant="link"
                size="xs"
                icon="i-lucide-x"
                aria-label="Limpiar búsqueda"
                @click="searchQuery = ''"
              />
            </template>
          </UInput>
        </div>

        <!-- Filtro de origen -->
        <div
          role="group"
          aria-label="Filtrar por origen"
          class="inline-flex items-center justify-center rounded-xl border border-gray-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 p-1 shrink-0"
        >
          <button
            v-for="origin in originOptions"
            :key="origin"
            type="button"
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer"
            :class="activeOrigin === origin
              ? 'bg-green-500/15 text-green-600 dark:text-green-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'"
            @click="selectOrigin(origin)"
          >
            {{ origin }}
          </button>
        </div>

        <!-- Selector de tecnología -->
        <div class="relative md:w-56 z-30 shrink-0">
          <button
            id="tech-menu-button"
            type="button"
            aria-haspopup="listbox"
            :aria-expanded="isTechDropdownOpen"
            aria-controls="tech-dropdown-menu"
            class="w-full flex items-center justify-between px-3.5 py-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm border border-gray-200 dark:border-neutral-800 hover:border-green-500/60 rounded-xl text-sm text-gray-800 dark:text-gray-200 transition-colors cursor-pointer"
            @click="isTechDropdownOpen = !isTechDropdownOpen"
          >
            <span class="flex items-center gap-2 min-w-0 truncate">
              <Icon
                v-if="activeTech !== 'Todas' && techConfig[activeTech]"
                :name="techConfig[activeTech]?.icon ?? 'i-lucide-code'"
                class="w-4 h-4 shrink-0"
                aria-hidden="true"
              />
              <Icon
                v-else
                name="i-lucide-code"
                class="w-4 h-4 shrink-0 text-gray-400"
                aria-hidden="true"
              />
              <span class="truncate">
                {{ activeTech === 'Todas' ? 'Tecnología: Todas' : activeTech }}
              </span>
            </span>

            <Icon
              name="i-lucide-chevron-down"
              class="w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0"
              :class="{ 'rotate-180': isTechDropdownOpen }"
            />
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="transform scale-95 opacity-0 -translate-y-1"
            enter-to-class="transform scale-100 opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="transform scale-100 opacity-100 translate-y-0"
            leave-to-class="transform scale-95 opacity-0 -translate-y-1"
          >
            <div
              v-if="isTechDropdownOpen"
              id="tech-dropdown-menu"
              role="listbox"
              aria-labelledby="tech-menu-button"
              class="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-neutral-900 border border-green-500/30 rounded-xl shadow-2xl overflow-hidden max-h-72 overflow-y-auto z-40"
            >
              <button
                type="button"
                role="option"
                :aria-selected="activeTech === 'Todas'"
                class="w-full text-left px-3.5 py-2 text-sm font-medium transition-colors border-b border-gray-100 dark:border-neutral-800 hover:bg-green-500/10 flex items-center justify-between cursor-pointer"
                :class="activeTech === 'Todas' ? 'text-green-600 dark:text-green-400 bg-green-500/10' : 'text-gray-700 dark:text-gray-300'"
                @click="selectTech('Todas')"
              >
                <span>Todas las tecnologías</span>
                <Icon
                  v-if="activeTech === 'Todas'"
                  name="i-lucide-check"
                  class="w-4 h-4 text-green-500"
                />
              </button>

              <button
                v-for="tech in availableTechnologies"
                :key="tech"
                type="button"
                role="option"
                :aria-selected="activeTech === tech"
                class="w-full text-left px-3.5 py-2 text-sm font-medium transition-colors border-b border-gray-100 dark:border-neutral-800 last:border-0 hover:bg-green-500/10 flex items-center justify-between cursor-pointer"
                :class="activeTech === tech ? 'text-green-600 dark:text-green-400 bg-green-500/10' : 'text-gray-700 dark:text-gray-300'"
                @click="selectTech(tech)"
              >
                <span class="flex items-center gap-2 min-w-0">
                  <Icon
                    v-if="techConfig[tech]"
                    :name="techConfig[tech].icon"
                    class="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span class="truncate">{{ tech }}</span>
                  <span class="text-xs text-gray-400 dark:text-gray-500">
                    {{ techCounts[tech] }}
                  </span>
                </span>

                <Icon
                  v-if="activeTech === tech"
                  name="i-lucide-check"
                  class="w-4 h-4 text-green-500 shrink-0"
                />
              </button>
            </div>
          </Transition>

          <div
            v-if="isTechDropdownOpen"
            class="fixed inset-0 z-20"
            aria-hidden="true"
            @click="isTechDropdownOpen = false"
          />
        </div>
      </div>

      <!-- Contador y reset -->
      <div class="flex items-center justify-center gap-3 text-xs text-gray-500 dark:text-gray-400">
        <span>
          Mostrando <strong class="text-gray-800 dark:text-gray-200">{{ totalVisibleProjects }}</strong> de {{ totalProjects }} proyectos
        </span>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="text-green-600 dark:text-green-400 hover:underline font-medium cursor-pointer"
          @click="resetFilters"
        >
          Ver todos
        </button>
      </div>
    </div>

    <div
      v-if="filteredTimeline.length === 0"
      class="text-center py-12 px-4 rounded-2xl border border-dashed border-gray-300 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-900/30"
    >
      <Icon
        name="i-lucide-search"
        class="w-8 h-8 mx-auto text-gray-400 mb-3"
        aria-hidden="true"
      />
      <p class="text-gray-700 dark:text-gray-300 font-medium">
        No se encontraron proyectos con esa combinación de filtros.
      </p>
      <UButton
        class="mt-4"
        color="primary"
        variant="soft"
        size="sm"
        @click="resetFilters"
      >
        Restablecer filtros
      </UButton>
    </div>

    <div
      v-else
      class="relative border-l border-green-200 dark:border-green-800 ml-3 space-y-12"
    >
      <div
        v-for="item in filteredTimeline"
        :key="item.date"
        class="relative pl-6 sm:pl-8"
      >
        <div
          class="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border border-white dark:border-gray-900 bg-green-500 ring-4 ring-green-100 dark:ring-green-900"
        />

        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
          <span
            class="inline-block w-fit text-sm font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2.5 py-0.5 rounded"
          >
            {{ item.date }}
          </span>
        </div>

        <button
          type="button"
          :aria-expanded="isYearOpen(item.date)"
          :aria-controls="'item-projects-' + item.date"
          class="w-full flex items-center justify-between p-4 text-left hover:bg-gray-100 dark:hover:bg-green-900/40 transition-colors rounded-2xl border border-green-200 dark:border-green-800 cursor-pointer"
          @click="toggleSection(item.date)"
        >
          <div class="flex items-center gap-3 justify-between overflow-hidden w-full">
            <div class="flex items-center gap-3 min-w-0">
              <Icon
                :name="item.icon"
                class="text-xl shrink-0 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
              />
              <span class="font-semibold text-gray-900 dark:text-white truncate">
                {{ item.title }}
              </span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">
                {{ item.projects.length }} {{ item.projects.length === 1 ? 'proyecto' : 'proyectos' }}
              </span>
              <Icon
                name="i-lucide-chevron-down"
                class="w-5 h-5 text-gray-400 transition-transform duration-300"
                :class="{ 'rotate-180': !isYearOpen(item.date) }"
              />
            </div>
          </div>
        </button>

        <div
          v-show="isYearOpen(item.date)"
          :id="'item-projects-' + item.date"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4"
        >
          <article
            v-for="project in item.projects"
            :key="project.to"
            class="bg-gray-50 dark:bg-green-950/40 rounded-xl border border-gray-200 dark:border-green-800 overflow-hidden transition-all duration-300 hover:border-green-500/60 hover:shadow-md flex flex-col h-full"
          >
            <div class="p-4 flex flex-col gap-3 h-full">
              <a
                :href="project.to"
                target="_blank"
                rel="noopener noreferrer"
                class="block group grow"
              >
                <div
                  class="relative aspect-video w-full overflow-hidden rounded-lg border border-gray-200 dark:border-green-800 mb-3"
                >
                  <AppImage
                    :src="getImageUrl(project.image)"
                    :alt="project.label"
                    width="400"
                    height="225"
                    img-class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3
                  class="text-base font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors"
                >
                  {{ project.label }}
                </h3>
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {{ project.description }}
                </p>
              </a>

              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-gray-200/80 dark:border-green-800/80 mt-auto">
                <span class="text-xs font-semibold text-gray-500 dark:text-gray-400 mr-1 self-center">
                  Stack:
                </span>
                <span
                  v-for="techName in project.technologies"
                  :key="techName"
                  class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium ring-1 ring-inset"
                  :class="techConfig[techName]?.class"
                >
                  <Icon
                    v-if="techConfig[techName]"
                    :name="techConfig[techName].icon"
                    aria-hidden="true"
                    class="w-3.5 h-3.5 bg-current!"
                  />
                  {{ techName }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </div>
</template>
