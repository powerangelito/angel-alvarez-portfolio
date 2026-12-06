import type { ContactConfig } from '@/types/contact';

export const contact: ContactConfig = {
  title: 'Construyamos algo juntos',

  description:
    '¿Tienes un proyecto en mente, necesitas desarrollar una solución tecnológica o buscas incorporar talento a tu equipo? Estaré encantado de conversar contigo.',

  channels: [
    {
      id: 'email',
      type: 'email',
      label: 'Correo electrónico',
      value: 'Contacto profesional',
    },
    {
      id: 'linkedin',
      type: 'linkedin',
      label: 'LinkedIn',
      value: 'Perfil profesional',
    },
    {
      id: 'github',
      type: 'github',
      label: 'GitHub',
      value: 'Proyectos y repositorios',
    },
    {
      id: 'location',
      type: 'location',
      label: 'Ubicación',
      value: 'México',
    },
  ],

  availability: {
    available: true,
    message: 'Disponible para nuevas oportunidades profesionales y proyectos freelance.',
  },
};
