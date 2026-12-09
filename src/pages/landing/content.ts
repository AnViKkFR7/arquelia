import type { ServiceOption } from '../../types/ctaForm'

/**
 * Textos de la landing de campañas (/landing) y de la página de gracias
 * (/gracias). Sólo en español: son páginas de anuncios en castellano, no
 * pasan por i18n como el resto de la web.
 */

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://arquelia.es').replace(/\/$/, '')

export const WHATSAPP_LABEL = '673 45 66 93'
export const WHATSAPP_URL = `https://wa.me/34673456693?text=${encodeURIComponent(
  'Hola Arquelia, os escribo desde vuestra web para solicitar información sobre una reforma',
)}`

/**
 * Versión del texto de consentimiento que acepta quien envía el formulario de
 * la landing (distinto del de la web: aquí se acepta contacto por WhatsApp).
 * Si cambias el texto del checkbox, sube la versión.
 */
export const LANDING_CONSENT_VERSION = 'arquelia-landing-2026-12-v1'

export const LANDING_ASSETS = '/landing-assets'

/** Tipos de reforma que ofrece el formulario, con los ids que entiende el servidor. */
export const QUOTE_SERVICES: ReadonlyArray<{ id: ServiceOption; label: string }> = [
  { id: 'integral', label: 'Reforma integral' },
  { id: 'cocina', label: 'Reforma de cocina' },
  { id: 'bano', label: 'Reforma de baño' },
  { id: 'rehabilitacion', label: 'Rehabilitación' },
  { id: 'otros', label: 'Otro proyecto' },
]

export interface LandingProject {
  id: string
  tag: string
  city: string
  title: string
  summary: string
  image: string
  width: number
  height: number
  cardAlt: string
  modalTitle: string
  modalPlace: string
  modalAlt: string
  modalText: string
  service: ServiceOption
}

export const PROJECTS: ReadonlyArray<LandingProject> = [
  {
    id: 'barcelona',
    tag: 'REFORMA INTEGRAL',
    city: 'Barcelona',
    title: 'Una cocina abierta a la vida.',
    summary: 'Comedor y cocina en Passeig de Gràcia.',
    image: `${LANDING_ASSETS}/proyecto-barcelona.webp`,
    width: 1920,
    height: 1072,
    cardAlt: 'Salón comedor abierto a una cocina con isla en Barcelona',
    modalTitle: 'Comedor y cocina en Passeig de Gràcia',
    modalPlace: 'REFORMA INTEGRAL · BARCELONA',
    modalAlt: 'Vista del comedor y la cocina abierta de Arquelia en Passeig de Gràcia',
    modalText:
      'Una reforma de comedor y cocina que conecta la zona de estar, la mesa y la isla en un espacio abierto y luminoso. Un proyecto de Arquelia en Barcelona.',
    service: 'integral',
  },
  {
    id: 'castelldefels',
    tag: 'COCINA Y BAÑO',
    city: 'Castelldefels',
    title: 'Tu momento de desconectar.',
    summary: 'Una renovación para el día a día.',
    image: `${LANDING_ASSETS}/proyecto-castelldefels.webp`,
    width: 1086,
    height: 1448,
    cardAlt: 'Baño con cerámica verde, ducha acristalada y mueble de madera en Castelldefels',
    modalTitle: 'Cocina y baño en Castelldefels',
    modalPlace: 'COCINA Y BAÑO · CASTELLDEFELS',
    modalAlt: 'Baño con ducha, azulejos verdes, lavabo de piedra y mueble de madera en Castelldefels',
    modalText:
      'Renovación de cocina y baño en una vivienda familiar. El baño combina cerámica verde, madera y una ducha acristalada, con una distribución pensada para el uso diario.',
    service: 'bano',
  },
  {
    id: 'sitges',
    tag: 'COCINA Y TERRAZA',
    city: 'Sitges',
    title: 'Más espacio. Más posibilidades.',
    summary: 'Una cocina conectada con el exterior.',
    image: `${LANDING_ASSETS}/proyecto-sitges.webp`,
    width: 1456,
    height: 816,
    cardAlt: 'Cocina reformada con isla gris, muebles blancos y taburetes negros en Sitges',
    modalTitle: 'Cocina y terraza en Sitges',
    modalPlace: 'COCINA Y TERRAZA · SITGES',
    modalAlt: 'Cocina de Arquelia en Sitges, con isla gris y armarios blancos',
    modalText:
      'Renovación de una cocina y su salida a terraza. La isla organiza la zona de trabajo y crea un espacio para compartir, con materiales y acabados que dan continuidad al conjunto.',
    service: 'cocina',
  },
]

export const PROOF = [
  { value: '15', suffix: '+', title: 'Años de oficio', text: 'La experiencia se nota en los detalles.' },
  { value: '120', suffix: '+', title: 'Proyectos entregados', text: 'Cada hogar, una forma de hacer.' },
  { value: '1', suffix: '', title: 'Único interlocutor', text: 'Sabes con quién hablar en cada momento.' },
] as const

export const SERVICES = [
  {
    id: 'integral',
    icon: 'home',
    title: 'Reformas integrales',
    text: 'Redistribución, instalaciones y acabados. Coordinamos tu reforma con una visión de conjunto, de principio a fin.',
    cta: 'Quiero reformar mi casa',
  },
  {
    id: 'cocina',
    icon: 'kitchen',
    title: 'Reformas de cocinas',
    text: 'Una distribución que funciona, materiales bien elegidos y espacio para todo lo que forma parte de tu día.',
    cta: 'Quiero renovar mi cocina',
  },
  {
    id: 'bano',
    icon: 'bath',
    title: 'Reformas de baños',
    text: 'Duchas, revestimientos y mobiliario. Un baño cómodo, funcional y cuidado hasta el último encuentro.',
    cta: 'Quiero renovar mi baño',
  },
] as const satisfies ReadonlyArray<{ id: ServiceOption; icon: string; title: string; text: string; cta: string }>

export const STEPS = [
  {
    icon: 'message',
    title: 'Nos cuentas tu idea.',
    text: 'Hablamos de tu vivienda, de lo que necesitas y de cómo te gustaría vivirla.',
  },
  {
    icon: 'plan',
    title: 'Definimos cada detalle.',
    text: 'Valoramos el espacio y concretamos contigo la propuesta, los materiales y la planificación.',
  },
  {
    icon: 'tools',
    title: 'Nos ponemos manos a la obra.',
    text: 'Un equipo propio y una persona de contacto para acompañarte hasta la entrega.',
  },
] as const

export const FAQ = [
  {
    question: '¿Cuánto cuesta reformar mi casa?',
    answer:
      'Depende de los metros, el estado de las instalaciones, la distribución y los acabados. Cuéntanos qué quieres hacer y podremos valorar tu caso y prepararte una propuesta a medida.',
  },
  {
    question: '¿Puedo pedir presupuesto solo para una cocina o un baño?',
    answer:
      'Sí. Además de reformas integrales, realizamos reformas de cocinas y baños. Selecciona tu tipo de reforma en el formulario y cuéntanos qué necesitas.',
  },
  {
    question: '¿En qué zonas trabajáis?',
    answer: 'Tenemos nuestra base operativa en Barcelona y el Baix Llobregat y realizamos reformas en toda Catalunya.',
  },
  {
    question: '¿Qué pasa después de enviar la solicitud?',
    answer:
      'El equipo de Arquelia te contactará para conocer tu proyecto, resolver las primeras dudas y valorar una visita al espacio. Pedir información no te compromete a contratar la reforma.',
  },
] as const
