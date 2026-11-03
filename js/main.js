/* ============================================================
   SOFÍA GONZÁLEZ — PORTFOLIO · main.js
   ------------------------------------------------------------
   Módulos:
     0. Diccionario i18n (ES / EN)
     1. Año del footer
     2. i18n — aplicar idioma y selector
     3. Menú móvil
     4. Reveal on scroll
     5. Enlace de hoja de vida (respaldo si el PDF aún no existe)
     6. Formulario de contacto (mailto)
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
      'meta.title': 'Sofía González · Automation & Software Developer · Python · APIs · n8n',
      'meta.description': 'Portafolio de Sofía González: automatización de procesos con n8n, integración de APIs REST y webhooks, desarrollo web y crecimiento hacia el desarrollo backend con Python y SQL.',
      'meta.og.title': 'Sofía González — Automation & Software Developer',
      'meta.og.description': 'Automatización con n8n, integración de APIs y desarrollo web. Creciendo hacia el desarrollo backend con Python.',

      // NAV
      'nav.skip': 'Saltar al contenido',
      'nav.about': 'Sobre mí',
      'nav.skills': 'Habilidades',
      'nav.projects': 'Proyectos',
      'nav.experience': 'Experiencia',
      'nav.education': 'Formación',
      'nav.contact': 'Contacto',
      'nav.aria.home': 'Inicio · Sofía González',
      'nav.aria.menu': 'Navegación principal',
      'nav.aria.openMenu': 'Abrir menú',
      'nav.aria.closeMenu': 'Cerrar menú',
      'nav.aria.lang': 'Cambiar idioma',

      // HERO
      'hero.status': 'Manizales, CO · abierta a oportunidades',
      'hero.title': 'Construyo soluciones digitales que <em>conectan sistemas</em> y automatizan procesos.',
      'hero.pitch': 'Me interesa desarrollar soluciones tecnológicas que simplifiquen procesos, conecten herramientas y transformen ideas en productos funcionales. Combino experiencia en desarrollo web, automatización e integración de sistemas.',
      'hero.flow.aria': 'Ilustración de un flujo que conecta un webhook, un workflow en n8n, una API REST, una base de datos SQL y una notificación',
      'cta.projects': 'Explorar proyectos',
      'cta.cv': 'Descargar hoja de vida',
      'cta.cvFallback': 'Ver trayectoria en LinkedIn',
      'cta.contact': 'Contactarme',

      // ABOUT
      'about.num': '01 · Sobre mí',
      'about.title': 'Del desarrollo web a la integración de sistemas.',
      'about.photo.alt': 'Retrato de Sofía González',
      'about.p1': 'Soy <strong>tecnóloga en Análisis y Desarrollo de Sistemas de Información</strong> y estudio noveno semestre de <strong>Ingeniería en Sistemas</strong> en la Universidad de Manizales.',
      'about.p2': 'Mi experiencia empezó en la web. En <strong>Creative Studios</strong> hice mi práctica y luego trabajé como desarrolladora front-end y analista SEO, ajustando código, rendimiento y estructura de sitios en producción. En <strong>Orbidi</strong> implementé sitios con WordPress y Crocoblock, administré hosting, DNS y migraciones, y construí flujos en n8n que conectan el CMS, el correo y otras herramientas mediante APIs y webhooks.',
      'about.p3': 'Ese trabajo me mostró qué es lo que más disfruto: entender cómo se mueve la información entre sistemas y escribir la lógica que la conecta. Por eso hoy oriento mi carrera hacia la <strong>automatización, la integración de APIs y el desarrollo backend con Python y SQL</strong>, y construyo proyectos propios para practicarlo.',
      'about.fact.now.k': 'Hoy',
      'about.fact.now.v': 'Automatización con n8n, APIs REST, webhooks y desarrollo web',
      'about.fact.next.k': 'Hacia dónde voy',
      'about.fact.next.v': 'Python, backend, integraciones y desarrollo de software',
      'about.fact.roles.k': 'Roles que busco',
      'about.fact.roles.v': 'Python Developer Jr. · Automation Developer · Analista de Integraciones y APIs · Backend / Software Developer Jr.',

      // SKILLS
      'skills.num': '02 · Habilidades',
      'skills.title': 'Áreas de conocimiento.',
      'skills.lead': 'Agrupadas por lo que resuelven. Las marcadas con <span class="tag tag--growing">en crecimiento</span> son las que estoy fortaleciendo con proyectos propios.',
      'skills.growing': 'en crecimiento',
      'skills.databases': 'Bases de datos',
      'skills.extra': '<strong>También en mi experiencia:</strong> hosting y DNS, migraciones de sitios y SEO técnico.',

      // PROJECTS — comunes
      'projects.num': '03 · Proyectos',
      'projects.title': 'Casos de estudio.',
      'projects.lead': 'Qué problema aborda cada proyecto, qué hice yo y en qué estado está. Los proyectos en planificación o desarrollo están marcados como tal.',
      'projects.type.own': 'Proyecto propio',
      'status.plan': 'En planificación',
      'status.dev': 'En desarrollo',
      'status.proto': 'Prototipo funcional',
      'status.live': 'Publicado',
      'case.problem': 'Problema',
      'case.role': 'Mi participación',
      'case.solution': 'Solución implementada',
      'case.solutionPlanned': 'Solución planteada',
      'case.tech': 'Tecnologías',
      'case.techPlanned': 'Tecnologías previstas',
      'case.screens': 'Ver capturas',
      'case.repo': 'Repositorio',
      'case.site': 'Sitio web',

      // P1 · AI Mail Assistant
      'p1.problem': 'Leer, clasificar y priorizar correos a mano consume tiempo y hace que los mensajes importantes se pierdan entre los demás.',
      'p1.role': 'Proyecto individual: definición del problema, diseño del flujo y elección de las integraciones. Parte de una experiencia previa: en Orbidi construí flujos en n8n para clasificar correos entrantes.',
      'p1.solution': 'Un workflow en n8n que reciba los correos, los clasifique por categoría y urgencia con un modelo de IA, genere un resumen corto y cree una tarea cuando haga falta.',
      'p1.note': 'Sin demo ni repositorio todavía: se publicarán cuando exista una primera versión funcional.',

      // P2 · FurLife Luna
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
      'p3.type': 'App móvil · Manizales',
      'p3.problem': 'Encontrar a una persona de confianza que pasee a tu mascota suele depender de recomendaciones informales, y el dueño no sabe qué pasó durante el paseo.',
      'p3.role': 'Fundadora del proyecto: definí la idea, el modelo de funcionamiento y los flujos de la app para dueños y paseadores.',
      'p3.solution': 'Una app con dos roles. El paseador crea su perfil con paquetes y precios por duración, los barrios que atiende en un mapa y sus horarios; recibe solicitudes, gestiona su agenda y consulta sus ganancias, con una comisión que baja según los paseos completados en el mes. El dueño sigue el paseo en un mapa en vivo con una línea de tiempo y fotos.',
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

      // P4 · Aura Site Builder
      'p4.problem': 'Arrancar un sitio web implica tareas repetitivas antes de diseñar: definir el mapa del sitio, la estructura de páginas, los textos base y el SEO inicial.',
      'p4.role': 'Proyecto individual que parte de mi trabajo como Web Implementer: identifiqué las tareas repetitivas del arranque de un sitio y estoy diseñando cómo automatizarlas.',
      'p4.solution': 'A partir de un brief, generar con IA un mapa del sitio, la estructura de páginas y un contenido inicial, y crearlos en WordPress mediante su REST API, orquestando el proceso con n8n.',

      // P5 · Avatar Matching
      'p5.problem': 'La app FurLife necesita un avatar ilustrado para cada mascota que se parezca a la real, sin diseñarlo a mano ni generar una imagen nueva con IA cada vez.',
      'p5.role': 'Desarrollé la API REST: el pipeline de reconocimiento, la normalización de atributos, el matching contra el catálogo y el fallback de generación.',
      'p5.solution': 'El endpoint <code>POST /api/avatar/match</code> recibe la foto, Google Cloud Vision la etiqueta y unos diccionarios la convierten en especie, raza, color y etapa de vida. Con <em>matching</em> difuso (Levenshtein) busca un avatar en el catálogo; si la confianza no alcanza 0,80, genera uno con FLUX vía Pollinations.ai y lo guarda en el catálogo para las siguientes solicitudes.',
      'p5.alt.catalog': 'Catálogo de avatares ilustrados de perros y gatos generados por el servicio',
      'p5.alt.postman': 'Respuesta del endpoint en Postman con source, imageUrl, atributos y confidence',
      'p5.caption.1': 'Catálogo de avatares en <code>assets/avatars/</code>',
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

      // NEXT · API Python
      'next.num': '04 · Próximo proyecto',
      'next.title': 'API REST en Python para gestionar solicitudes de automatización.',
      'next.lead': 'Mi siguiente proyecto para practicar desarrollo backend. Esta es la propuesta y el plan; todavía no hay código publicado.',
      'next.desc': 'Un servicio donde un equipo registra procesos que quiere automatizar, los prioriza y sigue su estado. Es el tipo de solicitud que recibía como implementadora, ahora modelada como una API.',
      'next.arch': 'Arquitectura propuesta',
      'next.arch.client': 'Swagger UI · n8n · Postman',
      'next.arch.schemas': 'Pydantic · validaciones',
      'next.arch.services': 'lógica de negocio y errores',
      'next.endpoints': 'Endpoints previstos',
      'next.plan': 'Plan de desarrollo',
      'next.step.1.t': 'Estructura del proyecto',
      'next.step.1.d': 'Repositorio en GitHub, entorno virtual, dependencias y estructura por capas.',
      'next.step.2.t': 'Modelo de datos',
      'next.step.2.d': 'Tabla de solicitudes: título, descripción, solicitante, prioridad, estado y fechas. SQLite en desarrollo.',
      'next.step.3.t': 'CRUD',
      'next.step.3.d': 'Crear, listar con filtros, consultar, actualizar y eliminar solicitudes.',
      'next.step.4.t': 'Validaciones y errores',
      'next.step.4.d': 'Esquemas Pydantic, respuestas 404 y 422 claras y un manejador de errores común.',
      'next.step.5.t': 'Pruebas',
      'next.step.5.d': 'Pruebas básicas con pytest y TestClient para cada endpoint.',
      'next.step.6.t': 'Documentación',
      'next.step.6.d': 'Swagger generado por FastAPI y un README con instalación y ejemplos.',
      'next.step.7.t': 'Extra: integración con n8n',
      'next.step.7.d': 'Un webhook que cree solicitudes desde un formulario o un correo.',
      'next.note': 'El repositorio se enlazará aquí cuando empiece el desarrollo.',

      // EXPERIENCE
      'exp.num': '05 · Experiencia',
      'exp.title': 'Experiencia profesional.',
      'exp.1.date': 'Mar 2025 – Jun 2026',
      'exp.1.l1': 'Implementé sitios en WordPress con Crocoblock, configurando tipos de contenido personalizados y lógica dinámica en producción.',
      'exp.1.l2': 'Construí flujos de automatización en n8n para interceptar excepciones del CMS y clasificar correos entrantes.',
      'exp.1.l3': 'Administré hosting con cPanel, ejecuté migraciones de sitios y configuré zonas DNS (registros A, CNAME y TXT).',
      'exp.1.l4': 'Di soporte técnico preventivo y correctivo después de cada despliegue.',
      'exp.2.date': 'Sep 2022 – Sep 2024',
      'exp.2.role': 'Desarrolladora Web Front-End / Analista SEO',
      'exp.2.l1': 'Desarrollé y ajusté código front-end en HTML, CSS y JavaScript para sitios en producción.',
      'exp.2.l2': 'Realicé auditorías técnicas de rendimiento, indexabilidad y arquitectura web con Screaming Frog, Ahrefs y Semrush.',
      'exp.2.l3': 'Optimicé velocidad de carga y estructura semántica de los sitios.',
      'exp.2.l4': 'Administré y mantuve sitios en WordPress y Wix.',
      'exp.tag.seo': 'SEO técnico',
      'exp.3.date': 'Ene 2022 – Jun 2022',
      'exp.3.role': 'Practicante de Desarrollo Web',
      'exp.3.l1': 'Práctica profesional de seis meses en el equipo de desarrollo web, que dio paso a mi contratación en septiembre de 2022.',

      // EDUCATION
      'edu.num': '06 · Formación',
      'edu.title': 'Educación.',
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
      'contact.num': '07 · Contacto',
      'contact.title': '¿Hablamos?',
      'contact.lead': 'Estoy buscando oportunidades como desarrolladora junior en automatización, Python, integraciones o backend. Escríbeme y te respondo personalmente.',
      'channel.email': 'Correo',
      'channel.cv': 'Hoja de vida',
      'channel.location': 'Manizales, Colombia · disponible para trabajo remoto o híbrido',

      'form.name': 'Nombre',
      'form.email': 'Correo',
      'form.topic': 'Tema',
      'form.message': 'Mensaje',
      'form.namePh': 'Tu nombre',
      'form.emailPh': 'tunombre@empresa.com',
      'form.messagePh': 'Cuéntame brevemente',
      'form.topic.opportunity': 'Oportunidad laboral',
      'form.topic.project': 'Proyecto',
      'form.topic.collab': 'Colaboración',
      'form.topic.other': 'Otro',
      'form.submit': 'Enviar mensaje',
      'form.errors.fields': 'Revisa los campos resaltados.',
      'form.success': 'Abriendo tu cliente de correo: solo presiona enviar.',
      'form.subjectPrefix': 'Portafolio',
      'form.body.greeting': 'Hola Sofía,',
      'form.body.nameLabel': 'Nombre',
      'form.body.emailLabel': 'Correo',
      'form.body.topicLabel': 'Tema',
      'form.body.from': 'Enviado desde tu portafolio web.',

      // FOOTER
      'footer.tech': 'Hecho con HTML, CSS y JavaScript'
    },

    en: {
      // META
      'meta.title': 'Sofía González · Automation & Software Developer · Python · APIs · n8n',
      'meta.description': 'Portfolio of Sofía González: process automation with n8n, REST API and webhook integrations, web development, and growing into backend development with Python and SQL.',
      'meta.og.title': 'Sofía González — Automation & Software Developer',
      'meta.og.description': 'Automation with n8n, API integrations and web development. Growing into backend development with Python.',

      // NAV
      'nav.skip': 'Skip to content',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'nav.aria.home': 'Home · Sofía González',
      'nav.aria.menu': 'Main navigation',
      'nav.aria.openMenu': 'Open menu',
      'nav.aria.closeMenu': 'Close menu',
      'nav.aria.lang': 'Switch language',

      // HERO
      'hero.status': 'Manizales, CO · open to opportunities',
      'hero.title': 'I build digital solutions that <em>connect systems</em> and automate processes.',
      'hero.pitch': 'I enjoy building technology that simplifies processes, connects tools and turns ideas into working products. I combine experience in web development, automation and systems integration.',
      'hero.flow.aria': 'Illustration of a flow connecting a webhook, an n8n workflow, a REST API, a SQL database and a notification',
      'cta.projects': 'Explore projects',
      'cta.cv': 'Download résumé',
      'cta.cvFallback': 'See my background on LinkedIn',
      'cta.contact': 'Get in touch',

      // ABOUT
      'about.num': '01 · About',
      'about.title': 'From web development to systems integration.',
      'about.photo.alt': 'Portrait of Sofía González',
      'about.p1': 'I\'m a <strong>Systems Analysis and Development Technologist</strong> and a ninth-semester <strong>Systems Engineering</strong> student at Universidad de Manizales.',
      'about.p2': 'My experience started on the web. At <strong>Creative Studios</strong> I did my internship and then worked as a front-end developer and SEO analyst, adjusting code, performance and structure of production sites. At <strong>Orbidi</strong> I implemented sites with WordPress and Crocoblock, managed hosting, DNS and migrations, and built n8n flows that connect the CMS, email and other tools through APIs and webhooks.',
      'about.p3': 'That work showed me what I enjoy most: understanding how information moves between systems and writing the logic that connects it. That\'s why I\'m steering my career toward <strong>automation, API integration and backend development with Python and SQL</strong>, and building my own projects to practice it.',
      'about.fact.now.k': 'Today',
      'about.fact.now.v': 'Automation with n8n, REST APIs, webhooks and web development',
      'about.fact.next.k': 'Where I\'m heading',
      'about.fact.next.v': 'Python, backend, integrations and software development',
      'about.fact.roles.k': 'Roles I\'m looking for',
      'about.fact.roles.v': 'Junior Python Developer · Automation Developer · Integrations & API Analyst · Junior Backend / Software Developer',

      // SKILLS
      'skills.num': '02 · Skills',
      'skills.title': 'Areas of knowledge.',
      'skills.lead': 'Grouped by what they solve. Items marked <span class="tag tag--growing">growing</span> are the ones I\'m strengthening through my own projects.',
      'skills.growing': 'growing',
      'skills.databases': 'Databases',
      'skills.extra': '<strong>Also in my experience:</strong> hosting and DNS, site migrations and technical SEO.',

      // PROJECTS — common
      'projects.num': '03 · Projects',
      'projects.title': 'Case studies.',
      'projects.lead': 'The problem each project tackles, what I did and where it stands. Projects in planning or development are labeled as such.',
      'projects.type.own': 'Personal project',
      'status.plan': 'Planning',
      'status.dev': 'In development',
      'status.proto': 'Working prototype',
      'status.live': 'Published',
      'case.problem': 'Problem',
      'case.role': 'My role',
      'case.solution': 'Implemented solution',
      'case.solutionPlanned': 'Proposed solution',
      'case.tech': 'Technologies',
      'case.techPlanned': 'Planned technologies',
      'case.screens': 'See screenshots',
      'case.repo': 'Repository',
      'case.site': 'Website',

      // P1 · AI Mail Assistant
      'p1.problem': 'Reading, sorting and prioritizing email by hand takes time, and important messages get lost among the rest.',
      'p1.role': 'Solo project: problem definition, flow design and choice of integrations. It builds on previous work: at Orbidi I built n8n flows to classify incoming email.',
      'p1.solution': 'An n8n workflow that receives emails, classifies them by category and urgency with an AI model, writes a short summary and creates a task when needed.',
      'p1.note': 'No demo or repository yet: they\'ll be published once there is a first working version.',

      // P2 · FurLife Luna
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
      'p3.type': 'Mobile app · Manizales',
      'p3.problem': 'Finding someone you trust to walk your pet usually depends on informal recommendations, and owners don\'t know what happened during the walk.',
      'p3.role': 'Project founder: I defined the idea, the business model and the app flows for owners and walkers.',
      'p3.solution': 'An app with two roles. Walkers set up a profile with packages and prices by duration, the neighborhoods they cover on a map and their schedule; they receive requests, manage their agenda and track earnings, with a commission that drops as they complete more walks in the month. Owners follow the walk on a live map with a timeline and photos.',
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

      // P4 · Aura Site Builder
      'p4.problem': 'Starting a website involves repetitive work before any design: defining the sitemap, page structure, base copy and initial SEO.',
      'p4.role': 'Solo project born from my work as a Web Implementer: I identified the repetitive tasks of starting a site and I\'m designing how to automate them.',
      'p4.solution': 'From a brief, use AI to generate a sitemap, page structure and initial content, then create them in WordPress through its REST API, orchestrating the process with n8n.',

      // P5 · Avatar Matching
      'p5.problem': 'The FurLife app needs an illustrated avatar for each pet that resembles the real one, without drawing it by hand or generating a new AI image every time.',
      'p5.role': 'I built the REST API: the recognition pipeline, attribute normalization, catalog matching and the generation fallback.',
      'p5.solution': 'The <code>POST /api/avatar/match</code> endpoint receives the photo, Google Cloud Vision labels it and dictionaries map the labels to species, breed, color and life stage. Fuzzy <em>matching</em> (Levenshtein) looks for an avatar in the catalog; if confidence is below 0.80, it generates one with FLUX via Pollinations.ai and stores it in the catalog for future requests.',
      'p5.alt.catalog': 'Catalog of illustrated dog and cat avatars generated by the service',
      'p5.alt.postman': 'Endpoint response in Postman with source, imageUrl, attributes and confidence',
      'p5.caption.1': 'Avatar catalog in <code>assets/avatars/</code>',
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

      // NEXT · Python API
      'next.num': '04 · Next project',
      'next.title': 'A Python REST API to manage automation requests.',
      'next.lead': 'My next project to practice backend development. This is the proposal and plan; there is no published code yet.',
      'next.desc': 'A service where a team logs processes it wants to automate, prioritizes them and tracks their status. It\'s the kind of request I used to receive as an implementer, now modeled as an API.',
      'next.arch': 'Proposed architecture',
      'next.arch.client': 'Swagger UI · n8n · Postman',
      'next.arch.schemas': 'Pydantic · validation',
      'next.arch.services': 'business logic and errors',
      'next.endpoints': 'Planned endpoints',
      'next.plan': 'Development plan',
      'next.step.1.t': 'Project structure',
      'next.step.1.d': 'GitHub repository, virtual environment, dependencies and a layered structure.',
      'next.step.2.t': 'Data model',
      'next.step.2.d': 'Requests table: title, description, requester, priority, status and dates. SQLite in development.',
      'next.step.3.t': 'CRUD',
      'next.step.3.d': 'Create, list with filters, retrieve, update and delete requests.',
      'next.step.4.t': 'Validation and errors',
      'next.step.4.d': 'Pydantic schemas, clear 404 and 422 responses and a shared error handler.',
      'next.step.5.t': 'Tests',
      'next.step.5.d': 'Basic tests with pytest and TestClient for every endpoint.',
      'next.step.6.t': 'Documentation',
      'next.step.6.d': 'FastAPI-generated Swagger docs and a README with setup and examples.',
      'next.step.7.t': 'Extra: n8n integration',
      'next.step.7.d': 'A webhook that creates requests from a form or an email.',
      'next.note': 'The repository will be linked here once development starts.',

      // EXPERIENCE
      'exp.num': '05 · Experience',
      'exp.title': 'Professional experience.',
      'exp.1.date': 'Mar 2025 – Jun 2026',
      'exp.1.l1': 'Implemented WordPress sites with Crocoblock, configuring custom post types and dynamic logic in production.',
      'exp.1.l2': 'Built n8n automation flows to intercept CMS exceptions and classify incoming email.',
      'exp.1.l3': 'Managed hosting with cPanel, ran site migrations and configured DNS zones (A, CNAME and TXT records).',
      'exp.1.l4': 'Provided preventive and corrective technical support after each deployment.',
      'exp.2.date': 'Sep 2022 – Sep 2024',
      'exp.2.role': 'Front-End Web Developer / SEO Analyst',
      'exp.2.l1': 'Developed and adjusted front-end code in HTML, CSS and JavaScript for production sites.',
      'exp.2.l2': 'Ran technical audits of performance, indexability and site architecture with Screaming Frog, Ahrefs and Semrush.',
      'exp.2.l3': 'Improved page-load speed and semantic structure.',
      'exp.2.l4': 'Managed and maintained WordPress and Wix sites.',
      'exp.tag.seo': 'Technical SEO',
      'exp.3.date': 'Jan 2022 – Jun 2022',
      'exp.3.role': 'Web Development Intern',
      'exp.3.l1': 'Six-month professional internship on the web development team, which led to my hiring in September 2022.',

      // EDUCATION
      'edu.num': '06 · Education',
      'edu.title': 'Education.',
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
      'contact.num': '07 · Contact',
      'contact.title': 'Let\'s talk',
      'contact.lead': 'I\'m looking for junior developer roles in automation, Python, integrations or backend. Write to me and I\'ll reply personally.',
      'channel.email': 'Email',
      'channel.cv': 'Résumé',
      'channel.location': 'Manizales, Colombia · available for remote or hybrid work',

      'form.name': 'Name',
      'form.email': 'Email',
      'form.topic': 'Topic',
      'form.message': 'Message',
      'form.namePh': 'Your name',
      'form.emailPh': 'yourname@company.com',
      'form.messagePh': 'Tell me briefly',
      'form.topic.opportunity': 'Job opportunity',
      'form.topic.project': 'Project',
      'form.topic.collab': 'Collaboration',
      'form.topic.other': 'Other',
      'form.submit': 'Send message',
      'form.errors.fields': 'Please review the highlighted fields.',
      'form.success': 'Opening your email client: just hit send.',
      'form.subjectPrefix': 'Portfolio',
      'form.body.greeting': 'Hi Sofía,',
      'form.body.nameLabel': 'Name',
      'form.body.emailLabel': 'Email',
      'form.body.topicLabel': 'Topic',
      'form.body.from': 'Sent from your portfolio website.',

      // FOOTER
      'footer.tech': 'Built with HTML, CSS and JavaScript'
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
     5 · HOJA DE VIDA
     ------------------------------------------------------------
     Mientras el PDF no esté publicado en assets/docs/, los botones
     de descarga llevan a LinkedIn para no mostrar un enlace roto.
     En cuanto el archivo exista, funcionan solos.
     ============================================================ */
  const CV_FALLBACK = 'https://www.linkedin.com/in/sofia-gonzalez-63b192244/';
  const cvLinks = document.querySelectorAll('.js-cv');

  if (cvLinks.length && location.protocol.startsWith('http')) {
    fetch(cvLinks[0].getAttribute('href'), { method: 'HEAD' })
      .then(res => { if (!res.ok) throw new Error('cv missing'); })
      .catch(() => {
        cvLinks.forEach(link => {
          link.setAttribute('href', CV_FALLBACK);
          link.removeAttribute('download');
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener');
          link.querySelectorAll('[data-i18n="cta.cv"]').forEach(el => { el.dataset.i18n = 'cta.cvFallback'; });
        });
        applyTranslations(currentLang);
      });
  }


  /* ============================================================
     6 · FORMULARIO DE CONTACTO
     ============================================================ */
  const INBOX_EMAIL = 'sofygonzalez1012@gmail.com';

  const form   = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');

  if (form && status) {
    const setError = (field, on) => {
      field.closest('.field')?.classList.toggle('is-error', on);
      field.setAttribute('aria-invalid', String(on));
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dict = I18N[currentLang] || I18N.es;

      const name    = form.elements['name'];
      const email   = form.elements['email'];
      const topic   = form.elements['topic'];
      const message = form.elements['message'];

      [name, email, message].forEach(f => setError(f, false));

      let ok = true;
      if (!name.value.trim()) { setError(name, true); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setError(email, true); ok = false; }
      if (message.value.trim().length < 10) { setError(message, true); ok = false; }

      if (!ok) {
        status.textContent = dict['form.errors.fields'];
        status.className = 'contact__status is-error';
        return;
      }

      const topicLabel = topic.options[topic.selectedIndex].text;
      const subject = `[${dict['form.subjectPrefix']}] ${topicLabel} · ${name.value.trim()}`;
      const body =
        `${dict['form.body.greeting']}\n\n` +
        `${message.value.trim()}\n\n` +
        `— — —\n` +
        `${dict['form.body.nameLabel']}: ${name.value.trim()}\n` +
        `${dict['form.body.emailLabel']}: ${email.value.trim()}\n` +
        `${dict['form.body.topicLabel']}: ${topicLabel}\n` +
        `${dict['form.body.from']}`;

      window.location.href = `mailto:${INBOX_EMAIL}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      status.textContent = dict['form.success'];
      status.className = 'contact__status is-ok';
    });
  }

})();
