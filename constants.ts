
import { Question, ResultProfile } from './types';

const WHATSAPP_LINK = "https://wa.me/595981000000"; // Cambiar por el número real del consultor

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "¿Cómo llega hoy el 80% de tus captaciones?",
    options: [
      { text: "Toco puertas o busco 'dueño vende' en portales", points: 1 },
      { text: "Referidos de mi círculo íntimo y ex-clientes", points: 2 },
      { text: "Contenido orgánico en Instagram/TikTok", points: 3 },
      { text: "Sistema pagado de anuncios y marca personal sólida", points: 4 }
    ]
  },
  {
    id: 2,
    question: "¿Qué porcentaje de tus propiedades son captaciones en EXCLUSIVA?",
    options: [
      { text: "Menos del 20%, el mercado está muy difícil", points: 1 },
      { text: "Casi el 50%, pero me cuesta mucho defenderla", points: 2 },
      { text: "Más del 80%, es mi estándar de trabajo", points: 3 },
      { text: "100%, solo trabajo con clientes seleccionados", points: 4 }
    ]
  },
  {
    id: 3,
    question: "¿Cómo gestionas el seguimiento de tus prospectos?",
    options: [
      { text: "Memoria y anotaciones sueltas en WhatsApp", points: 1 },
      { text: "Uso un Excel o lista de difusión básica", points: 2 },
      { text: "Tengo un CRM pero no lo actualizo a diario", points: 3 },
      { text: "Tengo procesos automatizados y CRM al día", points: 4 }
    ]
  },
  {
    id: 4,
    question: "¿Cuál es tu principal limitante para escalar este año?",
    options: [
      { text: "Falta de contactos interesados (Leads)", points: 1 },
      { text: "Tengo leads, pero no logran calificar para crédito o compra", points: 2 },
      { text: "Falta de tiempo: estoy desbordado operativamente", points: 3 },
      { text: "Necesito una estructura de equipo o tecnología", points: 4 }
    ]
  },
  {
    id: 5,
    question: "¿Cuántas horas al día dedicas a 'prospección activa'?",
    options: [
      { text: "Casi nada, estoy siempre resolviendo incendios", points: 1 },
      { text: "1 a 2 horas cuando tengo huecos libres", points: 2 },
      { text: "Tengo un bloque fijo de 3-4 horas diarias", points: 3 },
      { text: "Mi sistema prospecta por mí las 24 horas", points: 4 }
    ]
  },
  {
    id: 6,
    question: "¿Cuál es tu meta de facturación mensual promedio?",
    options: [
      { text: "Menos de $1.500 USD (sobrevivencia)", points: 1 },
      { text: "Entre $1.500 y $5.000 USD (estable)", points: 2 },
      { text: "Entre $5.000 y $15.000 USD (alto rendimiento)", points: 3 },
      { text: "Más de $15.000 USD (empresario inmobiliario)", points: 4 }
    ]
  }
];

export const RESULT_PROFILES: ResultProfile[] = [
  {
    id: "operativo",
    title: "Agente Auto-empleado",
    range: [6, 11],
    description: "Eres el motor de todo, pero si te enfermas, el negocio para. Tu ingreso depende de tu esfuerzo físico diario.",
    problem: "Falta de sistema y dependencia de portales de terceros.",
    solution: "Crea una base de datos propia hoy mismo | Empieza a delegar tareas administrativas básicas.",
    ctaText: "Agendar Consultoría de Escalamiento",
    ctaLink: `${WHATSAPP_LINK}?text=Hola!%20Soy%20Agente%20Auto-empleado%20y%20quiero%20profesionalizar%20mi%20negocio.`
  },
  {
    id: "crecimiento",
    title: "Agente en Ascenso",
    range: [12, 17],
    description: "Ya tienes resultados, pero estás en la 'trampa del éxito': mucho trabajo, poco tiempo libre y falta de previsibilidad.",
    problem: "Saturación operativa y falta de marca personal diferenciadora.",
    solution: "Especialízate en un nicho geográfico o de producto | Implementa un CRM profesional.",
    ctaText: "Ver Plan de Crecimiento",
    ctaLink: `${WHATSAPP_LINK}?text=Hola!%20Soy%20Agente%20en%20Ascenso.%20Busco%20duplicar%20mis%20ventas.`
  },
  {
    id: "lider",
    title: "Agente de Alto Rendimiento",
    range: [18, 22],
    description: "Eres un referente en tu zona. El desafío ahora es pasar de ser 'el mejor vendedor' a ser 'el mejor dueño de negocio'.",
    problem: "Resistencia a delegar el cierre y falta de procesos documentados.",
    solution: "Contrata un asistente comercial o formador de equipos | Automatiza tu prospección con Ads.",
    ctaText: "Optimizar mi Estructura",
    ctaLink: `${WHATSAPP_LINK}?text=Hola!%20Soy%20Agente%20de%20Alto%20Rendimiento.%20Quiero%20formar%20equipo.`
  },
  {
    id: "visionario",
    title: "Empresario Inmobiliario",
    range: [23, 24],
    description: "Operas con mentalidad de inversión. Tu marca trabaja para ti y buscas oportunidades de escala regional.",
    problem: "Mantener la cultura del equipo y la innovación tecnológica constante.",
    solution: "Diversifica en desarrollos o rentas recurrentes | Posiciona tu autoridad como mentor.",
    ctaText: "Conversar sobre Inversiones",
    ctaLink: `${WHATSAPP_LINK}?text=Hola!%20Soy%20Empresario.%20Me%20interesa%20conectar%20estratégicamente.`
  }
];
