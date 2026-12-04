import { skills } from "./skills";
import datos_video from "../assets/projects/portada_datos_video.webp";
import alerta_sos from "../assets/projects/portada_alerta_sos.webp"
import labsol_academy from "../assets/projects/portada_labsol_academy.webp"

export const skillMap = skills.reduce((map, skill) => {
    map[skill.name] = skill;
    return map;
}, {});

export const projects = [
  {
    id: 1,
    slug: 'alerta-sos',
    name: 'Alerta SOS',
    context: 'Prácticas y tesis · 2024–presente',
    description: 'App Android que alerta a tus contactos de confianza al agitar el teléfono y comparte tu ubicación en vivo.',
    img: alerta_sos,
    imgAlt: 'Pantallas de la app: inicio de sesión, alerta activa y notificaciones',
    dev: [
      skillMap['Flutter'],
      skillMap['TypeScript'],
      skillMap['Node.js'],
      skillMap['PostgreSQL'],
      skillMap['Socket.IO'],
      skillMap['Docker'],
      skillMap['Firebase'],
    ],
    origin: 'Prácticas profesionales y tesis',
    period: '2024–presente',
    overview: [
      'App Android para emergencias. Al agitar el teléfono, incluso con la pantalla bloqueada, avisa a tus contactos de confianza, comparte tu ubicación en tiempo real solo con ellos y adjunta una grabación de audio.',
      'Empezó en mis prácticas profesionales en LABSOL y hoy es mi proyecto de tesis.',
    ],
    team: '2 personas; individual desde 2026',
    role: 'Backend y app móvil',
    code: '',
    demo: null,
    work: [
      {
        when: '2024',
        title: 'Prácticas, en equipo de 2',
        text: 'Me encargué del tiempo real y las notificaciones: ubicación en vivo con Socket.IO, avisos push con Firebase y la activación al agitar el teléfono. También hice las pantallas de alerta y del mapa. La entregamos con documentación técnica y manual de usuario.',
      },
      {
        when: '2024–2025',
        title: 'Reestructura',
        text: 'Ordené la app Flutter en capas con BLoC y dividí el backend en 4 servicios, 3 de ellos a mi cargo.',
      },
      {
        when: '2026',
        title: 'Reescritura individual',
        text: 'Rehíce el backend en TypeScript. Primero lo llevé a microservicios con RabbitMQ y NGINX, y después lo junté en un monolito modular de 5 módulos para simplificar el despliegue. Pasé los datos de MongoDB a PostgreSQL y agregué pruebas automatizadas con Vitest. Documenté las decisiones técnicas en registros de arquitectura (ADR).',
      },
    ],
    decisions: [
      {
        title: 'Un servidor dividido en módulos',
        text: 'Para una sola persona, un monolito modular es más fácil de desplegar que varios servicios, y cada módulo se puede separar después si hace falta.',
      },
      {
        title: 'Sesiones que se pueden cerrar',
        text: 'El acceso dura 15 minutos y se renueva con tokens de un solo uso que rotan. Si alguien reutiliza uno viejo, se cierran todas las sesiones de la cuenta.',
      },
      {
        title: 'La ubicación no se guarda',
        text: 'Viaja en vivo solo a los contactos autorizados y nunca se escribe en disco ni en los registros.',
      },
      {
        title: 'La alerta sigue en segundo plano',
        text: 'Un servicio de Android mantiene la detección activa con la app minimizada y la pantalla bloqueada.',
      },
    ],
    stack: [
      { group: 'App', items: ['Flutter', 'BLoC', 'Firebase Cloud Messaging'] },
      { group: 'Backend', items: ['TypeScript', 'Node.js', 'Express', 'Socket.IO', 'Zod'] },
      { group: 'Datos', items: ['PostgreSQL', 'Drizzle ORM'] },
      { group: 'Herramientas', items: ['Docker', 'Vitest'] },
    ],
  },
  {
    id: 2,
    slug: 'labsol-academy',
    name: 'Labsol Academy',
    context: 'Servicio social · 2023 · Equipo de 4',
    description: 'Módulo de cursos de una plataforma educativa: cursos del usuario, reproducción de contenido y comentarios.',
    img: labsol_academy,
    imgAlt: 'Página de inicio de la plataforma vista en el navegador',
    dev: [
      skillMap['Django'],
      skillMap['Python'],
      skillMap['MySQL'],
      skillMap['Bootstrap'],
      skillMap['JavaScript'],
    ],
    origin: 'Servicio social',
    period: '2023',
    overview: [
      'Plataforma de cursos en línea de LABSOL. Trabajé en el módulo de cursos, donde cada persona consulta sus cursos, reproduce el contenido y deja comentarios.',
    ],
    team: '4 personas',
    role: 'Desarrollo web con Django',
    code: '',
    demo: null,
    work: [
      { text: 'Programé el módulo de cursos con Django y MySQL, y diseñé los modelos de los comentarios.' },
      { text: 'En el panel de administración agregué el envío de notificaciones generales y por curso, con avisos por correo en HTML, el seguimiento del avance de los estudiantes y un buscador de usuarios.' },
      { text: 'Agregué la compresión de imágenes al subirlas, escribí pruebas unitarias y de integración, y corregí vistas con Bootstrap y JavaScript.' },
    ],
    stack: [
      { group: 'Backend', items: ['Python', 'Django'] },
      { group: 'Datos', items: ['MySQL'] },
      { group: 'Frontend', items: ['Bootstrap', 'JavaScript'] },
    ],
  },
  {
    id: 3,
    slug: 'transmision-video-datos',
    name: 'Transmisión de video y datos',
    context: 'Proyecto escolar · 2023 · Equipo de 2',
    description: 'Aplicación en Java para chatear, enviar archivos y hacer videollamadas entre dos computadoras mediante sockets TCP y UDP.',
    img: datos_video,
    imgAlt: 'Ilustración de una videollamada entre varias personas',
    dev: [
      skillMap['Java'],
    ],
    origin: 'Proyecto escolar',
    period: '2023',
    overview: [
      'Aplicación de escritorio en Java que comunica dos computadoras por la red: chat de texto, envío de archivos y video de la cámara. Partimos de un formato base que dio el profesor.',
    ],
    team: '2 personas',
    role: 'Comunicación por sockets',
    code: '',
    demo: null,
    work: [
      { text: 'Implementé el chat de texto por UDP.' },
      { text: 'Hice el envío de archivos por TCP, con la velocidad de transferencia y el tiempo restante.' },
      { text: 'Transmití el video de la cámara por UDP.' },
    ],
    stack: [
      { group: 'Lenguaje', items: ['Java'] },
      { group: 'Red', items: ['Sockets TCP y UDP'] },
      { group: 'Interfaz', items: ['Swing'] },
    ],
  },
  // Pendiente decidir si se muestra: no aparece en el CV y falta recordar el propósito del proyecto
  /*
  {
    id: 4,
    name: 'CACEI',
    description: 'Desarrollo web con Django, lenguaje Python, base de datos MySQL, entorno de desarrollo Docker, control de versión GitHub, estilos CSS y Bootstrap, lenguaje de marcado HTML, Cloudflare y AWS.',
    img: placeholder,
    dev: [
      skillMap['Django'],
      skillMap['Python'],
      // skillMap['MySQL'],
      // skillMap['Docker'],
      skillMap['CSS'],
      skillMap['HTML'],
      skillMap['Bootstrap'],
    ],
    code: '',
    demo: ''
  },
  */
];
