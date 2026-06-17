export interface ServiceItem {
  name: string;
  subtitle?: string;
  description: string;
  price: string;
  duration?: string;
  procedureTime?: string;
  benefits?: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  items: ServiceItem[];
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "pestanas",
    name: "Pestañas",
    description: "Extensiones y tratamientos premium para realzar la profundidad de tu mirada.",
    items: [
      {
        name: "Wet Lashes",
        subtitle: "Efecto rimmel húmedo",
        description: "Efecto de pestañas húmedas. Es una técnica de volumen que te da un efecto fresco, moderno y diferente.",
        price: "S/ 140.00",
      },
      {
        name: "Classic Lashes",
        subtitle: "Extensiones Clásicas",
        description: "Esta técnica consiste en adherir a cada pestaña natural una sola extensión de pestaña. Ideal para las personas que desean un look natural y discreto.",
        price: "S/ 120.00",
        procedureTime: "Entre 2h y 2h 30m aprox.",
        duration: "5 semanas aprox. sin necesidad de retoque y/o mantenimiento.",
      },
      {
        name: "Máscara Lashes",
        subtitle: "Extensiones Rímel",
        description: "Esta técnica consiste en adherir a cada pestaña natural una sola extensión de pestaña de mayor grosor. Ideal para las personas que desean lograr un efecto rímel.",
        price: "S/ 130.00",
        procedureTime: "Entre 2h y 2h 30m aprox.",
        duration: "5 semanas aprox. sin necesidad de retoque y/o mantenimiento.",
      },
      {
        name: "Lami Lashes",
        subtitle: "Lifting con Queratina & Botox",
        description: "Levanta tus pestañas naturales desde la raíz, por lo que visualmente se ven más largas (le dices adiós al rizador). Incluye un tratamiento intensivo de 'Botox' que aporta a tus pestañas los nutrientes y la fortaleza que necesitan.",
        price: "S/ 90.00",
        procedureTime: "1 hora aprox.",
        duration: "4 a 6 semanas.",
      }
    ]
  },
  {
    id: "skin-care",
    name: "Limpiezas Faciales",
    description: "Rituales de nutrición celular y detoxificación profunda de la dermis.",
    items: [
      {
        name: "Facial Expert",
        subtitle: "Cuidado Esencial e Hidratación",
        description: "Una renovación celular dirigida para restaurar el balance natural de tu piel, dejándola hidratada y lozana.",
        price: "S/ 80.00",
        benefits: [
          "Piel totalmente libre de impurezas y toxinas",
          "Dermis sumamente lozana, suave y saludable",
          "Párpados y labios altamente hidratados, previniendo líneas de expresión",
          "Piel profundamente humectada y nutrida"
        ]
      },
      {
        name: "Facial Profundo",
        subtitle: "Tratamiento de Renovación Cutánea",
        description: "Sesión avanzada de exfoliación no abrasiva para recuperar el tono y acelerar la regeneración celular.",
        price: "S/ 140.00",
        benefits: [
          "Recupera gradualmente el color constitutivo de la piel",
          "Logra una exfoliación no abrasiva sumamente segura",
          "Favorece activamente la renovación de las capas cutáneas",
          "Beneficios específicos y personalizados adaptados a tu tipo de piel"
        ]
      }
    ]
  },
  {
    id: "depilaciones",
    name: "Depilaciones con Hilo",
    description: "Precisión milimétrica de raíces con hilo de algodón 100% orgánico.",
    items: [
      {
        name: "Design Brow",
        subtitle: "Diseño de Cejas Personalizado",
        description: "Consiste en valorar las facciones, el óvalo facial, las expresiones y el estado de las cejas naturales para su diseño. La depilación se realiza con hilo.",
        price: "S/ 30.00",
        procedureTime: "25 minutos aprox.",
        duration: "7 a 10 días."
      },
      {
        name: "Depilación Full Face",
        subtitle: "Rostro Completo con Hilo",
        description: "Método natural que utiliza un hilo de algodón (o de seda) para arrancar de raíz el vello. El hilo elimina el vello con una precisión milimétrica, logrando que no se fatigue ni se maltrate la piel del rostro.",
        price: "S/ 50.00",
        procedureTime: "40 minutos aprox.",
        duration: "7 a 10 días."
      }
    ]
  },
  {
    id: "cejis",
    name: "Diseño & Cuidado",
    description: "Técnicas de volumen y coloración orgánica para cejas imponentes.",
    items: [
      {
        name: "Lami Brow",
        subtitle: "Laminado o Planchado de Cejas",
        description: "Técnica de diseño basada en el direccionamiento de las cejas. Aporta una mayor sensación de volumen y las fija con la forma deseada durante semanas, disciplinándolas mediante el planchado o alisado. Es ideal si tu ceja es rebelde, delgada o con espacios vacíos.",
        price: "S/ 80.00",
        procedureTime: "1 hora aprox.",
        duration: "4 a 6 semanas."
      },
      {
        name: "Colour Henna",
        subtitle: "Tinte Botánico de Larga Duración",
        description: "Ideal para personas que quieran mejorar la densidad y la forma de sus cejas. Se aplica Henna, un tinte completamente natural, orgánico y no invasivo que se fija en la piel y en el vello de la ceja de forma temporal. Incluye diseño y depilación.",
        price: "S/ 60.00",
        procedureTime: "45 minutos aprox.",
        duration: "7 a 10 días."
      }
    ]
  }
];
