export interface NavSection {
  id: string;
  label: string;
  description: string;
  soon?: boolean;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "inicio", label: "INICIO", description: "Portada principal y bienvenida" },
  { id: "servicios", label: "SERVICIOS", description: "Tratamientos faciales, corporales y manicura premium" },
  { id: "testimonios", label: "TESTIMONIOS", description: "Opiniones y experiencias de nuestras clientes" },
  { id: "galeria", label: "GALERÍA", description: "Fotos reales de nuestro estudio y resultados profesionales" },
  { id: "contacto", label: "CONTACTO", description: "Ubicación, horarios y reserva personalizada" },
];
