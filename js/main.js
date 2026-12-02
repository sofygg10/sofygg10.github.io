/* ============================================================
   SOFÍA GONZÁLEZ — PORTFOLIO · main.js
   ------------------------------------------------------------
   Módulos:
     0. Diccionario i18n (ES / EN)
     1. Año del footer
     2. i18n — aplicar idioma y selector
     3. Menú móvil
     4. Reveal on scroll
     5. Sección activa en la navegación
     6. Enlace de hoja de vida (respaldo si el PDF aún no existe)
     7. Copiar correo
   ============================================================ */

(() => {
  'use strict';

  document.documentElement.classList.remove('no-js');

  /* ============================================================
     0 · DICCIONARIO i18n
     ------------------------------------------------------------
     Cada clave coincide con un atributo data-i18n* del HTML.
     Al añadir o editar texto, actualiza la clave en ES y en EN.
     ============================================================ */
  const I18N = {
    es: {
      // META
      'meta.title': 'Sofía González · WordPress Developer & Web Implementation Specialist',
      'meta.description': 'Sofía González, WordPress Developer y Web Implementation Specialist en Colombia. Implementación de sitios con WordPress, Elementor, Crocoblock y WooCommerce, hosting, migraciones, SEO y automatización. Disponible para trabajo remoto.',
      'meta.og.title': 'Sofía González — WordPress Developer & Web Implementation Specialist',
      'meta.og.description': 'Implementación web con WordPress, Elementor, Crocoblock y WooCommerce, con SEO, analítica y automatización. Disponible para trabajo remoto.',

      // NAV
      'nav.skip': 'Saltar al contenido',
      'nav.experience': 'Experiencia',
      'nav.skills': 'Habilidades',
      'nav.projects': 'Proyectos',
      'nav.automation': 'Automatización',
      'nav.education': 'Formación',
      'nav.contact': 'Contacto',
      'nav.aria.home': 'Inicio · Sofía González',
      'nav.aria.menu': 'Navegación principal',
      'nav.aria.openMenu': 'Abrir menú',
      'nav.aria.closeMenu': 'Cerrar menú',
      'nav.aria.lang': 'Cambiar idioma',

      // HERO
      'hero.status': 'Disponible para trabajo remoto · Colombia (UTC−5)',
      'hero.pitch': 'Especialista en implementación web con experiencia construyendo y optimizando sitios web mediante WordPress, Elementor y herramientas de desarrollo frontend. Combino conocimientos técnicos, SEO y automatización para crear experiencias digitales funcionales y eficientes.',
      'hero.stack.aria': 'Tecnologías principales',
      'hero.portrait.alt': 'Retrato de Sofía González',
      'hero.flow.aria': 'Ilustración del proceso de implementación de un sitio: diseño entregado, construcción en WordPress y Elementor, funcionalidades con Crocoblock y WooCommerce, ajuste responsive, SEO y analítica, y revisión de calidad antes de publicar',
      'hero.flow.design': 'Diseño entregado',
      'hero.flow.optimize': 'SEO · Analítica',
      'hero.flow.qa': 'Accesibilidad · QA',
      'cta.projects': 'Ver proyectos',
      'cta.cv': 'Descargar CV',
      'cta.linkedin.aria': 'Perfil de LinkedIn (abre en una pestaña nueva)',

      // DE UN VISTAZO
      'glance.role.k': 'Último cargo',
      'glance.role.v': 'Web Implementer · Orbidi',
      'glance.exp.k': 'Experiencia web',
      'glance.exp.v': 'Desde 2022 · WordPress, front-end y SEO',
      'glance.edu.k': 'Formación',
      'glance.edu.v': 'Ingeniería en Sistemas · 9.º semestre',
      'glance.lang.k': 'Idiomas',
      'glance.lang.v': 'Español nativo · Inglés B1',

      // EXPERIENCE
      'exp.num': '01 · Experiencia',
      'exp.title': 'Implementación web en <em>entornos reales</em>.',
      'exp.1.date': 'Mar 2025 – Jun 2026',
      'exp.1.summary': 'Implementaba sitios web a partir de diseños previamente entregados, desarrollando las páginas de forma independiente: desde la construcción en WordPress hasta la configuración técnica, la optimización y la revisión final antes de publicar.',
      'exp.1.g1.t': 'Construcción',
      'exp.1.g1.l1': 'Implementación de sitios web a partir de diseños entregados.',
      'exp.1.g1.l2': 'Desarrollo independiente de páginas con WordPress y Elementor.',
      'exp.1.g1.l3': 'Funcionalidades y contenido dinámico con Crocoblock.',
      'exp.1.g1.l4': 'Adaptación de los diseños a distintos dispositivos y resoluciones.',
      'exp.1.g2.t': 'E-commerce e integraciones',
      'exp.1.g2.l1': 'Implementación de tiendas online con WooCommerce.',
      'exp.1.g2.l2': 'Configuración de plugins e integraciones.',
      'exp.1.g2.l3': 'Ajustes de código con HTML, CSS y JavaScript.',
      'exp.1.g3.t': 'Infraestructura',
      'exp.1.g3.l1': 'Gestión de hosting y cPanel.',
      'exp.1.g3.l2': 'Migraciones de sitios web.',
      'exp.1.g3.l3': 'Configuración de dominios y zonas DNS (registros A, CNAME y TXT).',
      'exp.1.g4.t': 'Calidad y lanzamiento',
      'exp.1.g4.l1': 'Implementación y vinculación de herramientas de analítica.',
      'exp.1.g4.l2': 'Ajustes SEO y optimización de los sitios.',
      'exp.1.g4.l3': 'Revisión de accesibilidad, funcionamiento y calidad antes de publicar.',
      'exp.1.proof.t': 'Capacidades demostradas',
      'exp.1.proof.1.t': 'Autonomía técnica',
      'exp.1.proof.1.d': 'Desarrollo de páginas de forma independiente, del diseño entregado al sitio funcionando.',
      'exp.1.proof.2.t': 'Fidelidad al diseño',
      'exp.1.proof.2.d': 'Traducir un diseño a WordPress manteniéndolo consistente en móvil, tablet y escritorio.',
      'exp.1.proof.3.t': 'Ciclo completo del sitio',
      'exp.1.proof.3.d': 'Construcción, hosting, migración, SEO, analítica y control de calidad en un mismo flujo de trabajo.',
      'exp.prev': 'Experiencia previa',
      'exp.2.date': 'Sep 2022 – Sep 2024',
      'exp.2.role': 'Desarrolladora Web Front-End / Analista SEO',
      'exp.2.l1': 'Desarrollé y ajusté código front-end en HTML, CSS y JavaScript para sitios en producción.',
      'exp.2.l5': 'Diseñé e implementé flujos de automatización en n8n con integración de APIs para clasificar correos automáticamente, reduciendo la clasificación manual.',
      'exp.2.l2': 'Realicé auditorías técnicas de rendimiento, indexabilidad y arquitectura web con Screaming Frog, Ahrefs y Semrush.',
      'exp.2.l3': 'Optimicé velocidad de carga y estructura semántica de los sitios.',
      'exp.2.l4': 'Administré y mantuve sitios en WordPress y Wix.',
      'exp.tag.seo': 'SEO técnico',
      'exp.3.date': 'Ene 2022 – Jun 2022',
      'exp.3.role': 'Practicante de Desarrollo Web',
      'exp.3.l1': 'Práctica profesional de seis meses en el equipo de desarrollo web, que dio paso a mi contratación en septiembre de 2022.',

      // SKILLS
      'skills.num': '02 · Habilidades',
      'skills.title': 'Stack técnico.',
      'skills.lead': 'Organizado por lo que resuelve en un proyecto web: construir, mantener, optimizar y conectar.',
      'skills.main': 'Especialidad',
      'skills.main.note': 'Mi foco profesional: llevar un diseño entregado a un sitio WordPress funcional, responsive y listo para publicar.',
      'skills.plugins': 'Plugins e integraciones',
      'skills.responsive': 'Diseño responsive',
      'skills.dns': 'DNS y dominios',
      'skills.migrations': 'Migraciones web',
      'skills.maintenance': 'Mantenimiento',
      'skills.analytics': 'Analítica web',
      'skills.a11y': 'Accesibilidad',
      'skills.qa': 'Control de calidad',
      'skills.perf': 'Optimización de rendimiento',
      'skills.automation': 'Automatización de procesos',
      'skills.tools': '<strong>Herramientas:</strong> Git y GitHub · Google Analytics y Search Console · Screaming Frog, Semrush y Ahrefs · Postman.',

      // PROJECTS — comunes
      'projects.num': '03 · Proyectos',
      'projects.title': 'Proyectos destacados.',
      'projects.lead': 'Qué problema aborda cada proyecto, qué hice yo, con qué tecnologías y en qué estado está realmente.',
      'projects.type.wpDemo': 'Demo · WordPress + Elementor',
      'status.plan': 'En planificación',
      'status.dev': 'En desarrollo',
      'status.proto': 'Prototipo funcional',
      'status.live': 'Publicado',
      'case.problem': 'Problema',
      'case.role': 'Mi participación',
      'case.features': 'Funcionalidades desarrolladas',
      'case.featuresDesigned': 'Funcionalidades definidas',
      'case.tech': 'Tecnologías',
      'case.screens': 'Ver capturas',
      'case.repo': 'Repositorio',
      'case.site': 'Sitio web',
      'case.demo': 'Ver demo',

      // P8 · Sofi Job Copilot
      'p8.type': 'Proyecto propio · App web full-stack',
      'p8.problem': 'Buscar empleo implica revisar decenas de ofertas en varios portales, adivinar cuáles encajan con tu perfil y reescribir el CV y la carta para cada una.',
      'p8.role': 'Proyecto propio de principio a fin: backend, base de datos, motor de matching, integración con fuentes de empleo y con IA, e interfaz.',
      'p8.solution': 'Trae vacantes remotas reales desde las APIs de Remotive, RemoteOK y Jooble, e importa cualquier oferta pegando su enlace o texto, sin entrar a los portales con la cuenta del usuario. Un motor de matching puntúa cada vacante (skills, experiencia, modalidad, idioma, nivel y salario) y explica <strong>por qué encaja y qué falta</strong>. Prepara la candidatura (CV recomendado, resumen, carta y respuestas) solo con información real, con DeepSeek como IA opcional y respaldo local con plantillas. Incluye un tablero Kanban de seguimiento y un panel de uso y costo de la IA.',
      'p8.note': 'Funciona en local; todavía no está publicado ni tiene repositorio público.',
      'p8.alt.dashboard': 'Inicio de Sofi Job Copilot con estadísticas de búsqueda y las vacantes con mejor match del día',
      'p8.alt.jobs': 'Listado de vacantes ordenadas por match, con filtros por categoría y botones para pegar una vacante o buscar vacantes reales',
      'p8.alt.match': 'Desglose del match de una vacante por skills, experiencia, modalidad, idioma, nivel y salario, con razones de encaje y lo que falta',
      'p8.alt.prepare': 'Candidatura preparada con recomendaciones para adaptar el CV a la vacante',
      'p8.alt.tracking': 'Tablero Kanban de seguimiento con columnas Encontrada y Preparando',
      'p8.caption.1': 'Vacantes ordenadas por match',
      'p8.caption.2': 'Desglose del match: por qué encajas y qué falta',
      'p8.caption.3': 'Candidatura preparada con IA',
      'p8.caption.4': 'Seguimiento tipo Kanban',

      // P2 · FurLife Luna
      'p2.type': 'FurLife · Tecnología veterinaria',
      'p2.title': 'FurLife — Asistente “Luna”',
      'p2.problem': 'En el ecosistema FurLife (tecnología para el sector veterinario), los dueños de mascotas tienen dudas y citas que gestionar fuera del horario de atención, y olvidar una cita es común.',
      'p2.role': 'Diseñé y construí el workflow completo en n8n: endpoint del chat, configuración del agente, herramientas, nodo de código y flujo de recordatorios.',
      'p2.solution': 'Dos flujos en n8n. <strong>Chat:</strong> un webhook recibe el mensaje, un agente con Google Gemini responde con memoria por <code>session_id</code>, consulta Google Calendar y búsqueda web, y un nodo JavaScript separa un <code>action_code</code> para que la app sepa qué pantalla abrir. <strong>Recordatorio:</strong> cada día a las 8 a. m. consulta las citas del día siguiente y envía un correo por Gmail.',
      'p2.alt.overview': 'Vista general del workflow de n8n con los flujos Chat de Luna y Recordatorio diario',
      'p2.alt.flow': 'Flujo de chat: Webhook, agente de IA con memoria y herramientas, nodo de código y respuesta al webhook',
      'p2.alt.postman': 'Prueba del webhook en Postman con la respuesta status, response y action_code',
      'p2.caption.1': 'Flujo de chat con tool calling',
      'p2.caption.2': 'Prueba en Postman · respuesta con <code>action_code</code>',
      'p2.aria.github': 'Ver el repositorio de FurLife Luna en GitHub',

      // P3 · FurWay
      'p3.type': 'Plataforma de servicios para mascotas',
      'p3.problem': 'Encontrar a una persona de confianza que pasee a tu mascota suele depender de recomendaciones informales, y el dueño no sabe qué pasó durante el paseo.',
      'p3.role': 'Fundadora del proyecto: definí la idea, el modelo de funcionamiento y los flujos de la app para dueños y paseadores.',
      'p3.solution': 'Una app con dos roles. El paseador crea su perfil con paquetes y precios por duración, los barrios que atiende en un mapa y sus horarios; recibe solicitudes, gestiona su agenda y consulta sus ganancias, con una comisión que baja según los paseos completados en el mes. El dueño sigue el paseo en un mapa en vivo con una línea de tiempo y fotos.',
      'p3.note': 'Aún no está publicada: las capturas muestran el estado actual de la app.',
      'p3.alt.logo': 'Logo de FurWay',
      'p3.alt.onboarding': 'Pantalla de bienvenida de FurWay con registro y acceso con Google',
      'p3.alt.roles': 'Selección de rol: dueño de mascota o paseador',
      'p3.alt.zones': 'Perfil del paseador con los barrios que atiende marcados en un mapa de Manizales',
      'p3.alt.panel': 'Panel del paseador con saldo, comisión del mes, solicitudes y agenda',
      'p3.alt.fees': 'Tabla de comisiones escalonadas según los paseos completados en el mes',
      'p3.caption.1': 'Bienvenida y registro',
      'p3.caption.2': 'Elección de rol',
      'p3.caption.3': 'Barrios que atiende el paseador',
      'p3.caption.4': 'Panel del paseador',
      'p3.caption.5': 'Comisión escalonada',

      // P5 · Avatar Matching
      'p5.problem': 'La app FurLife necesita un avatar ilustrado para cada mascota que se parezca a la real, sin diseñarlo a mano ni generar una imagen nueva con IA cada vez.',
      'p5.role': 'Desarrollé la API REST: el pipeline de reconocimiento, la normalización de atributos, el matching contra el catálogo y el fallback de generación.',
      'p5.solution': 'El endpoint <code>POST /api/avatar/match</code> recibe la foto, Google Cloud Vision la etiqueta y unos diccionarios la convierten en especie, raza, color y etapa de vida. Con <em>matching</em> difuso (Levenshtein) busca un avatar en el catálogo; si la confianza no alcanza 0,80, genera uno con FLUX vía Pollinations.ai y lo guarda en el catálogo para las siguientes solicitudes.',
      'p5.alt.catalog': 'Catálogo de avatares ilustrados de perros y gatos generados por el servicio',
      'p5.alt.postman': 'Respuesta del endpoint en Postman con source, imageUrl, atributos y confidence',
      'p5.caption.2': 'Prueba en Postman · <code>/api/avatar/match</code>',
      'p5.aria.github': 'Ver el repositorio de FurLife Avatar Matching en GitHub',

      // P6 · Punto Ruta
      'p6.type': 'App móvil y web',
      'p6.problem': 'En Manizales no era fácil saber qué ruta de bus tomar para llegar a un destino.',
      'p6.role': 'Investigación del sistema de transporte de la ciudad, recolección y estructuración de los datos de rutas y desarrollo front-end de la interfaz.',
      'p6.solution': 'Una app para consultar las rutas de bus de la ciudad, publicada en App Store y Google Play, con un sitio web informativo.',
      'p6.tech.data': 'Datos de rutas',
      'p6.alt.logo': 'Logo de Punto Ruta Manizales: la Catedral de Manizales en dorado sobre fondo vino tinto',
      'p6.aria.appstore': 'Ver Punto Ruta en el App Store',
      'p6.aria.site': 'Visitar el sitio web de Punto Ruta Manizales',

      // AUTOMATION
      'auto.num': '04 · Automatización y desarrollo',
      'auto.title': 'Más allá del CMS.',
      'auto.lead': 'Un complemento a mi perfil web: conocimientos que uso para conectar un sitio con otras herramientas y quitar trabajo manual de los procesos.',
      'auto.n8n': 'Workflows con webhooks, agentes de IA, tareas programadas y nodos de código en JavaScript.',
      'auto.n8n.link': 'Ver FurLife Luna',
      'auto.api': 'Consumo y desarrollo de endpoints, manejo de JSON y pruebas con Postman.',
      'auto.api.link': 'Ver Avatar Matching',
      'auto.integrations.k': 'Integraciones',
      'auto.integrations': 'Conectar servicios y herramientas mediante APIs REST, webhooks y JSON, como los flujos de clasificación de correos que hice en Creative Studios.',
      'auto.integrations.link': 'Ver experiencia',
      'auto.python': 'Backend con FastAPI, SQLAlchemy y Pydantic; también análisis de datos en el bootcamp de IA de MinTIC.',
      'auto.python.link': 'Ver Sofi Job Copilot',
      'auto.sql': 'Consultas y modelado de bases de datos relacionales; SQLite con SQLAlchemy en Sofi Job Copilot.',
      'auto.github': 'Más código en GitHub',
      'auto.github.aria': 'Ver mi perfil de GitHub (abre en una pestaña nueva)',

      // EDUCATION
      'edu.num': '05 · Formación',
      'edu.title': 'Formación y certificaciones.',
      'edu.1.status': 'En curso · 9.º semestre',
      'edu.1.title': 'Ingeniería en Sistemas',
      'edu.2.title': 'Tecnología en Análisis y Desarrollo de Sistemas de Información',
      'edu.3.title': 'Técnico Profesional en Programación de Computadores',
      'edu.done': 'Finalizado',
      'certs.title': 'Certificaciones',
      'certs.ia.title': 'Inteligencia Artificial · Nivel Básico (Bootcamp)',
      'certs.ia.issuer': '<strong>MinTIC</strong> · Unión Temporal IU Training — Universidad de Antioquia, Universidad de Caldas y Ubicua Technology.',
      'certs.ia.hours': '159 horas',
      'certs.ia.date': 'Marzo 2026',
      'certs.view': 'Ver certificado',
      'certs.verify': 'Verificar',
      'certs.ia.aria.view': 'Ver certificado de Inteligencia Artificial en PDF',
      'certs.ia.aria.verify': 'Verificar autenticidad del certificado en auco.ai',

      // CONTACT
      'contact.num': '06 · Contacto',
      'contact.title': '¿Buscas a alguien que <em>implemente</em> tu próximo sitio?',
      'contact.lead': 'Estoy disponible para roles remotos como WordPress Developer o Web Implementation Specialist, en Colombia, Latinoamérica o con equipos internacionales. Respondo personalmente.',
      'channel.email': 'Correo',
      'channel.cv': 'Hoja de vida',
      'channel.location': 'Manizales, Colombia (UTC−5) · disponible para trabajo remoto',

      'mail.label': 'Escríbeme a mi correo',
      'mail.text': 'Cuéntame sobre la vacante o el proyecto y te respondo personalmente.',
      'mail.write': 'Escribir correo',
      'mail.copy': 'Copiar correo',
      'mail.copied': 'Correo copiado. Pégalo en tu correo para escribirme.',
      'mail.copyFail': 'No se pudo copiar: selecciona el correo y cópialo manualmente.',


      // FOOTER
      'footer.top': 'Volver arriba ↑'
    },

    en: {
      // META
      'meta.title': 'Sofía González · WordPress Developer & Web Implementation Specialist',
      'meta.description': 'Sofía González, WordPress Developer and Web Implementation Specialist based in Colombia. Website implementation with WordPress, Elementor, Crocoblock and WooCommerce, hosting, migrations, SEO and automation. Available for remote work.',
      'meta.og.title': 'Sofía González — WordPress Developer & Web Implementation Specialist',
      'meta.og.description': 'Web implementation with WordPress, Elementor, Crocoblock and WooCommerce, plus SEO, analytics and automation. Available for remote work.',

      // NAV
      'nav.skip': 'Skip to content',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.automation': 'Automation',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'nav.aria.home': 'Home · Sofía González',
      'nav.aria.menu': 'Main navigation',
      'nav.aria.openMenu': 'Open menu',
      'nav.aria.closeMenu': 'Close menu',
      'nav.aria.lang': 'Switch language',

      // HERO
      'hero.status': 'Available for remote work · Colombia (UTC−5)',
      'hero.pitch': 'Web implementation specialist with experience building and optimizing websites with WordPress, Elementor and front-end development tools. I combine technical knowledge, SEO and automation to deliver functional, efficient digital experiences.',
      'hero.stack.aria': 'Core technologies',
      'hero.portrait.alt': 'Portrait of Sofía González',
      'hero.flow.aria': 'Illustration of a site implementation process: design handoff, build in WordPress and Elementor, features with Crocoblock and WooCommerce, responsive adjustments, SEO and analytics, and a quality review before launch',
      'hero.flow.design': 'Design handoff',
      'hero.flow.optimize': 'SEO · Analytics',
      'hero.flow.qa': 'Accessibility · QA',
      'cta.projects': 'View projects',
      'cta.cv': 'Download résumé',
      'cta.linkedin.aria': 'LinkedIn profile (opens in a new tab)',

      // AT A GLANCE
      'glance.role.k': 'Latest role',
      'glance.role.v': 'Web Implementer · Orbidi',
      'glance.exp.k': 'Web experience',
      'glance.exp.v': 'Since 2022 · WordPress, front-end and SEO',
      'glance.edu.k': 'Education',
      'glance.edu.v': 'Systems Engineering · 9th semester',
      'glance.lang.k': 'Languages',
      'glance.lang.v': 'Spanish (native) · English B1',

      // EXPERIENCE
      'exp.num': '01 · Experience',
      'exp.title': 'Web implementation in <em>real-world projects</em>.',
      'exp.1.date': 'Mar 2025 – Jun 2026',
      'exp.1.summary': 'I implemented websites from designs handed off to me, building the pages independently: from the WordPress build through technical setup, optimization and the final review before launch.',
      'exp.1.g1.t': 'Build',
      'exp.1.g1.l1': 'Implemented websites from delivered designs.',
      'exp.1.g1.l2': 'Built pages independently with WordPress and Elementor.',
      'exp.1.g1.l3': 'Features and dynamic content with Crocoblock.',
      'exp.1.g1.l4': 'Adapted designs to different devices and screen sizes.',
      'exp.1.g2.t': 'E-commerce & integrations',
      'exp.1.g2.l1': 'Set up online stores with WooCommerce.',
      'exp.1.g2.l2': 'Configured plugins and integrations.',
      'exp.1.g2.l3': 'Code adjustments in HTML, CSS and JavaScript.',
      'exp.1.g3.t': 'Infrastructure',
      'exp.1.g3.l1': 'Hosting and cPanel management.',
      'exp.1.g3.l2': 'Website migrations.',
      'exp.1.g3.l3': 'Domain and DNS zone setup (A, CNAME and TXT records).',
      'exp.1.g4.t': 'Quality & launch',
      'exp.1.g4.l1': 'Set up and connected analytics tools.',
      'exp.1.g4.l2': 'SEO adjustments and site optimization.',
      'exp.1.g4.l3': 'Accessibility, functionality and quality review before launch.',
      'exp.1.proof.t': 'Demonstrated capabilities',
      'exp.1.proof.1.t': 'Technical autonomy',
      'exp.1.proof.1.d': 'Building pages independently, from the delivered design to a working site.',
      'exp.1.proof.2.t': 'Design fidelity',
      'exp.1.proof.2.d': 'Turning a design into WordPress and keeping it consistent on mobile, tablet and desktop.',
      'exp.1.proof.3.t': 'Full site lifecycle',
      'exp.1.proof.3.d': 'Build, hosting, migration, SEO, analytics and quality control within one workflow.',
      'exp.prev': 'Previous experience',
      'exp.2.date': 'Sep 2022 – Sep 2024',
      'exp.2.role': 'Front-End Web Developer / SEO Analyst',
      'exp.2.l1': 'Developed and adjusted front-end code in HTML, CSS and JavaScript for production sites.',
      'exp.2.l5': 'Designed and built n8n automation flows with API integrations to classify incoming email automatically, reducing manual sorting.',
      'exp.2.l2': 'Ran technical audits of performance, indexability and site architecture with Screaming Frog, Ahrefs and Semrush.',
      'exp.2.l3': 'Improved page-load speed and semantic structure.',
      'exp.2.l4': 'Managed and maintained WordPress and Wix sites.',
      'exp.tag.seo': 'Technical SEO',
      'exp.3.date': 'Jan 2022 – Jun 2022',
      'exp.3.role': 'Web Development Intern',
      'exp.3.l1': 'Six-month professional internship on the web development team, which led to my hiring in September 2022.',

      // SKILLS
      'skills.num': '02 · Skills',
      'skills.title': 'Tech stack.',
      'skills.lead': 'Organized by what it solves in a web project: build, maintain, optimize and connect.',
      'skills.main': 'Core focus',
      'skills.main.note': 'My professional focus: taking a delivered design to a functional, responsive WordPress site that is ready to launch.',
      'skills.plugins': 'Plugins & integrations',
      'skills.responsive': 'Responsive design',
      'skills.dns': 'DNS & domains',
      'skills.migrations': 'Website migrations',
      'skills.maintenance': 'Maintenance',
      'skills.analytics': 'Web analytics',
      'skills.a11y': 'Accessibility',
      'skills.qa': 'Quality assurance',
      'skills.perf': 'Performance optimization',
      'skills.automation': 'Process automation',
      'skills.tools': '<strong>Tools:</strong> Git & GitHub · Google Analytics & Search Console · Screaming Frog, Semrush & Ahrefs · Postman.',

      // PROJECTS — common
      'projects.num': '03 · Projects',
      'projects.title': 'Featured projects.',
      'projects.lead': 'The problem each project tackles, what I did, the technologies involved and where it actually stands.',
      'projects.type.wpDemo': 'Demo · WordPress + Elementor',
      'status.plan': 'Planning',
      'status.dev': 'In development',
      'status.proto': 'Working prototype',
      'status.live': 'Published',
      'case.problem': 'Problem',
      'case.role': 'My role',
      'case.features': 'Features built',
      'case.featuresDesigned': 'Features defined',
      'case.tech': 'Technologies',
      'case.screens': 'See screenshots',
      'case.repo': 'Repository',
      'case.site': 'Website',
      'case.demo': 'View demo',

      // P8 · Sofi Job Copilot
      'p8.type': 'Personal project · Full-stack web app',
      'p8.problem': 'Job hunting means going through dozens of postings on several sites, guessing which ones fit your profile and rewriting your résumé and cover letter for each one.',
      'p8.role': 'Personal project, end to end: backend, database, matching engine, job-source and AI integrations, and the interface.',
      'p8.solution': 'It pulls real remote jobs from the Remotive, RemoteOK and Jooble APIs, and imports any posting from its link or text without logging into job sites with the user\'s account. A matching engine scores each job (skills, experience, work mode, language, seniority and salary) and explains <strong>why it fits and what is missing</strong>. It prepares the application (recommended résumé, summary, cover letter and answers) using only real information, with DeepSeek as an optional AI layer and a local template fallback. It also has a Kanban tracking board and an AI usage and cost panel.',
      'p8.note': 'Runs locally; not published yet and no public repository.',
      'p8.alt.dashboard': 'Sofi Job Copilot home with search statistics and the day\'s best-matching jobs',
      'p8.alt.jobs': 'Job list sorted by match, with category filters and buttons to paste a job or fetch real jobs',
      'p8.alt.match': 'Match breakdown for a job by skills, experience, work mode, language, seniority and salary, with fit reasons and gaps',
      'p8.alt.prepare': 'Prepared application with recommendations to tailor the résumé to the job',
      'p8.alt.tracking': 'Kanban tracking board with Found and Preparing columns',
      'p8.caption.1': 'Jobs sorted by match',
      'p8.caption.2': 'Match breakdown: why it fits and what is missing',
      'p8.caption.3': 'Application prepared with AI',
      'p8.caption.4': 'Kanban tracking',

      // P2 · FurLife Luna
      'p2.type': 'FurLife · Veterinary tech',
      'p2.title': 'FurLife — “Luna” Assistant',
      'p2.problem': 'In the FurLife ecosystem (technology for the veterinary sector), pet owners have questions and appointments to handle outside office hours, and forgetting an appointment is common.',
      'p2.role': 'I designed and built the full n8n workflow: chat endpoint, agent setup, tools, code node and reminder flow.',
      'p2.solution': 'Two n8n flows. <strong>Chat:</strong> a webhook receives the message, a Google Gemini agent replies with memory per <code>session_id</code>, checks Google Calendar and web search, and a JavaScript node extracts an <code>action_code</code> so the app knows which screen to open. <strong>Reminder:</strong> every day at 8 a.m. it fetches the next day\'s appointments and sends an email through Gmail.',
      'p2.alt.overview': 'Overview of the n8n workflow with the Luna Chat and Daily Reminder flows',
      'p2.alt.flow': 'Chat flow: Webhook, AI agent with memory and tools, code node and webhook response',
      'p2.alt.postman': 'Postman webhook test showing the status, response and action_code fields',
      'p2.caption.1': 'Chat flow with tool calling',
      'p2.caption.2': 'Postman test · response with <code>action_code</code>',
      'p2.aria.github': 'View the FurLife Luna repository on GitHub',

      // P3 · FurWay
      'p3.type': 'Pet services platform',
      'p3.problem': 'Finding someone you trust to walk your pet usually depends on informal recommendations, and owners don\'t know what happened during the walk.',
      'p3.role': 'Project founder: I defined the idea, the business model and the app flows for owners and walkers.',
      'p3.solution': 'An app with two roles. Walkers set up a profile with packages and prices by duration, the neighborhoods they cover on a map and their schedule; they receive requests, manage their agenda and track earnings, with a commission that drops as they complete more walks in the month. Owners follow the walk on a live map with a timeline and photos.',
      'p3.note': 'Not published yet: the screenshots show the app\'s current state.',
      'p3.alt.logo': 'FurWay logo',
      'p3.alt.onboarding': 'FurWay welcome screen with sign-up and Google sign-in',
      'p3.alt.roles': 'Role selection: pet owner or dog walker',
      'p3.alt.zones': 'Walker profile with covered neighborhoods marked on a map of Manizales',
      'p3.alt.panel': 'Walker dashboard with balance, monthly commission, requests and agenda',
      'p3.alt.fees': 'Tiered commission table based on walks completed in the month',
      'p3.caption.1': 'Welcome and sign-up',
      'p3.caption.2': 'Choosing a role',
      'p3.caption.3': 'Neighborhoods a walker covers',
      'p3.caption.4': 'Walker dashboard',
      'p3.caption.5': 'Tiered commission',

      // P5 · Avatar Matching
      'p5.problem': 'The FurLife app needs an illustrated avatar for each pet that resembles the real one, without drawing it by hand or generating a new AI image every time.',
      'p5.role': 'I built the REST API: the recognition pipeline, attribute normalization, catalog matching and the generation fallback.',
      'p5.solution': 'The <code>POST /api/avatar/match</code> endpoint receives the photo, Google Cloud Vision labels it and dictionaries map the labels to species, breed, color and life stage. Fuzzy <em>matching</em> (Levenshtein) looks for an avatar in the catalog; if confidence is below 0.80, it generates one with FLUX via Pollinations.ai and stores it in the catalog for future requests.',
      'p5.alt.catalog': 'Catalog of illustrated dog and cat avatars generated by the service',
      'p5.alt.postman': 'Endpoint response in Postman with source, imageUrl, attributes and confidence',
      'p5.caption.2': 'Postman test · <code>/api/avatar/match</code>',
      'p5.aria.github': 'View the FurLife Avatar Matching repository on GitHub',

      // P6 · Punto Ruta
      'p6.type': 'Mobile app & web',
      'p6.problem': 'In Manizales it wasn\'t easy to know which bus route to take to reach a destination.',
      'p6.role': 'Research into the city\'s transport system, collection and structuring of route data, and front-end development of the interface.',
      'p6.solution': 'An app to look up the city\'s bus routes, published on the App Store and Google Play, with an informational website.',
      'p6.tech.data': 'Route data',
      'p6.alt.logo': 'Punto Ruta Manizales logo: the Manizales Cathedral in gold on a maroon background',
      'p6.aria.appstore': 'View Punto Ruta on the App Store',
      'p6.aria.site': 'Visit the Punto Ruta Manizales website',

      // AUTOMATION
      'auto.num': '04 · Automation & development',
      'auto.title': 'Beyond the CMS.',
      'auto.lead': 'A complement to my web profile: skills I use to connect a site with other tools and take manual work out of processes.',
      'auto.n8n': 'Workflows with webhooks, AI agents, scheduled tasks and JavaScript code nodes.',
      'auto.n8n.link': 'See FurLife Luna',
      'auto.api': 'Consuming and building endpoints, working with JSON and testing in Postman.',
      'auto.api.link': 'See Avatar Matching',
      'auto.integrations.k': 'Integrations',
      'auto.integrations': 'Connecting services and tools through REST APIs, webhooks and JSON, like the email-classification flows I built at Creative Studios.',
      'auto.integrations.link': 'See experience',
      'auto.python': 'Backend with FastAPI, SQLAlchemy and Pydantic; plus data analysis in the MinTIC AI bootcamp.',
      'auto.python.link': 'See Sofi Job Copilot',
      'auto.sql': 'Queries and relational database modeling; SQLite with SQLAlchemy in Sofi Job Copilot.',
      'auto.github': 'More code on GitHub',
      'auto.github.aria': 'View my GitHub profile (opens in a new tab)',

      // EDUCATION
      'edu.num': '05 · Education',
      'edu.title': 'Education & certifications.',
      'edu.1.status': 'In progress · 9th semester',
      'edu.1.title': 'Systems Engineering',
      'edu.2.title': 'Technologist in Information Systems Analysis and Development',
      'edu.3.title': 'Professional Technician in Computer Programming',
      'edu.done': 'Completed',
      'certs.title': 'Certifications',
      'certs.ia.title': 'Artificial Intelligence · Basic Level (Bootcamp)',
      'certs.ia.issuer': '<strong>MinTIC</strong> · IU Training consortium — Universidad de Antioquia, Universidad de Caldas &amp; Ubicua Technology.',
      'certs.ia.hours': '159 hours',
      'certs.ia.date': 'March 2026',
      'certs.view': 'View certificate',
      'certs.verify': 'Verify',
      'certs.ia.aria.view': 'View Artificial Intelligence certificate (PDF)',
      'certs.ia.aria.verify': 'Verify certificate authenticity on auco.ai',

      // CONTACT
      'contact.num': '06 · Contact',
      'contact.title': 'Looking for someone to <em>implement</em> your next site?',
      'contact.lead': 'I\'m available for remote roles as a WordPress Developer or Web Implementation Specialist, in Colombia, Latin America or with international teams. I reply personally.',
      'channel.email': 'Email',
      'channel.cv': 'Résumé',
      'channel.location': 'Manizales, Colombia (UTC−5) · available for remote work',

      'mail.label': 'Email me',
      'mail.text': "Tell me about the role or project and I'll reply personally.",
      'mail.write': 'Write an email',
      'mail.copy': 'Copy email',
      'mail.copied': 'Email copied. Paste it into your email app to write to me.',
      'mail.copyFail': "Couldn't copy: select the address and copy it manually.",


      // FOOTER
      'footer.top': 'Back to top ↑'
    }
  };


  /* ============================================================
     1 · AÑO DEL FOOTER
     ============================================================ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ============================================================
     2 · i18n
     ============================================================ */
  let currentLang = 'es';

  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ } }
  };

  const detectInitialLang = () => {
    const stored = storage.get('lang');
    if (stored === 'es' || stored === 'en') return stored;
    const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return nav === 'en' ? 'en' : 'es';
  };

  const ATTRS = [
    ['i18nAlt', 'alt'],
    ['i18nPlaceholder', 'placeholder'],
    ['i18nAriaLabel', 'aria-label'],
    ['i18nTitle', 'title'],
    ['i18nContent', 'content']
  ];

  const applyTranslations = (lang) => {
    const dict = I18N[lang] || I18N.es;
    currentLang = lang;
    document.documentElement.lang = lang;

    const get = (key) => (key in dict ? dict[key] : null);

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = get(el.dataset.i18n);
      if (v !== null) el.textContent = v;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const v = get(el.dataset.i18nHtml);
      if (v !== null) el.innerHTML = v;
    });

    ATTRS.forEach(([dataKey, attr]) => {
      const selector = '[data-' + dataKey.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + ']';
      document.querySelectorAll(selector).forEach(el => {
        const v = get(el.dataset[dataKey]);
        if (v !== null) el.setAttribute(attr, v);
      });
    });

    document.querySelectorAll('.nav__lang-btn').forEach(btn => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const toggleBtn = document.getElementById('navToggle');
    if (toggleBtn) {
      const open = toggleBtn.classList.contains('is-open');
      toggleBtn.setAttribute('aria-label', open ? dict['nav.aria.closeMenu'] : dict['nav.aria.openMenu']);
    }
  };

  applyTranslations(detectInitialLang());

  document.querySelectorAll('.nav__lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!lang || lang === currentLang) return;
      storage.set('lang', lang);
      applyTranslations(lang);
    });
  });


  /* ============================================================
     3 · MENÚ MÓVIL
     ============================================================ */
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');

  if (toggle && menu) {
    const setOpen = (open) => {
      menu.classList.toggle('is-open', open);
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      const dict = I18N[currentLang] || I18N.es;
      toggle.setAttribute('aria-label', open ? dict['nav.aria.closeMenu'] : dict['nav.aria.openMenu']);
    };

    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }


  /* ============================================================
     4 · REVEAL ON SCROLL
     ============================================================ */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }


  /* ============================================================
     5 · SECCIÓN ACTIVA EN LA NAVEGACIÓN
     ------------------------------------------------------------
     Marca con aria-current el enlace de la sección visible.
     ============================================================ */
  const navLinks = menu ? [...menu.querySelectorAll('a[href^="#"]')] : [];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setCurrent = (id) => {
      navLinks.forEach(link => {
        const on = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-current', on);
        if (on) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(s => spy.observe(s));
  }


  /* ============================================================
     6 · HOJA DE VIDA
     ------------------------------------------------------------
     Mientras el PDF no esté publicado en assets/docs/, los botones
     de descarga se ocultan para no mostrar un enlace roto (LinkedIn
     ya está visible en el hero y en contacto). En cuanto el archivo
     exista, aparecen solos.
     ============================================================ */
  const cvLinks = document.querySelectorAll('.js-cv');

  if (cvLinks.length && location.protocol.startsWith('http')) {
    fetch(cvLinks[0].getAttribute('href'), { method: 'HEAD' })
      .then(res => { if (!res.ok) throw new Error('cv missing'); })
      .catch(() => document.documentElement.classList.add('cv-missing'));
  }


  /* ============================================================
     7 · COPIAR CORREO
     ------------------------------------------------------------
     Alternativa al enlace mailto para quien no tiene un programa de
     correo configurado (por ejemplo, quien usa Gmail en el navegador).
     ============================================================ */
  const copyStatus = document.getElementById('copyStatus');

  document.querySelectorAll('.js-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const dict = I18N[currentLang] || I18N.es;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (copyStatus) copyStatus.textContent = dict['mail.copied'];
      } catch {
        if (copyStatus) copyStatus.textContent = dict['mail.copyFail'];
      }
    });
  });

})();
