export type PressItem = {
  id: string;
  type: 'audio' | 'article' | 'video';
  outlet: string;
  section?: string;
  date: string;
  title: string;
  excerpt?: string;
  sourceLabel?: string;
  url?: string;
  audioSrc?: string;
  allowDownload?: boolean;
  transcript?: string;
  /** Etiqueta del tipo de aparición (por defecto: Radio, Prensa o Vídeo). */
  kindLabel?: string;
  /** Vídeo de YouTube. Se carga solo cuando la persona pulsa «Reproducir». */
  video?: {
    youtubeId: string;
    /** Segundo en el que empieza la intervención de Carlota dentro de la grabación. */
    startSeconds?: number;
    /** Imagen propia (en /public) que se muestra antes de cargar YouTube. */
    poster: string;
    posterAlt: string;
    durationLabel: string;
  };
};

export const pressItems: PressItem[] = [
  {
    id: 'uned-portas-2026-11-27',
    type: 'video',
    kindLabel: 'Charla',
    outlet: 'UNED Pontevedra · ADEC',
    section: 'Seminario de IA · Taller práctico · Aula Universitaria de Portas',
    date: '2026-11-27',
    title: 'De la carpeta a la imprenta: cuando la IA cambia la historia de un libro',
    excerpt:
      'Taller práctico sobre inteligencia artificial aplicada al sector editorial. A partir de un caso ficticio, un libro ya aprobado y una carpeta de documentos sin revisar, Carlota mostró en directo cómo la IA investiga y cita cada fuente, cómo un programa independiente comprueba esas citas y recalcula la producción, y por qué las decisiones editoriales siguen siendo de las personas.',
    sourceLabel:
      'Grabación completa del seminario en el canal de ADEC. Intervienen Santiago Boullosa Moure, Conchi Marcos Ramos y Carlota López Carracedo.',
    url: 'https://www.youtube.com/watch?v=RF-t_nipqV0&t=4563s',
    video: {
      youtubeId: 'RF-t_nipqV0',
      // La intervención de Carlota empieza en 1:16:03 de la grabación del seminario.
      startSeconds: 4563,
      poster: '/charla-uned-portas-ia-sector-editorial-2026-11-27.webp',
      posterAlt:
        'Portada de la charla «De la carpeta a la imprenta. Cuando la IA cambia la historia de un libro», de Carlota López Carracedo, en el seminario de IA de ADEC y UNED Pontevedra en Portas',
      durationLabel: '2 h 4 min',
    },
  },
  {
    id: 'radio-estrada-2026-08-14',
    type: 'audio',
    outlet: 'Radio Estrada',
    date: '2026-08-14',
    title: 'Entrevista sobre KAIRAS, automatización e inteligencia artificial aplicada a pymes',
    excerpt:
      'Una conversación con Carlota López sobre el origen de KAIRAS y el uso práctico de la automatización y la inteligencia artificial en pequeñas y medianas empresas.',
    sourceLabel: 'Fuente: Radio Estrada',
    audioSrc: '/radio-estrada-entrevista-kairas-2026-08-14.mp3',
    allowDownload: false,
  },
  {
    id: 'faro-de-vigo-2026-08-05',
    type: 'article',
    outlet: 'Faro de Vigo',
    section: 'Deza-Tabeirós-Montes',
    date: '2026-08-05',
    title: 'Carlota López acerca la inteligencia artificial a pequeñas y medianas empresas',
    // Añade aquí un extracto autorizado cuando esté disponible. No se muestra
    // ningún texto de la noticia mientras este campo permanezca sin definir.
    excerpt: undefined,
    url: 'https://www.farodevigo.es/deza-tabeiros-montes/2026/08/05/carlota-lopez-acerca-inteligencia-artificial-a-pequenas-medianas-empresas-133124217.html',
    sourceLabel: 'Fuente: Faro de Vigo',
  },
];

export function formatPressDate(date: string): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
