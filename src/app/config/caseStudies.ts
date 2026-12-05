import type { CaseStudy } from '@/types/case-study';
import inventarioImage from '@/assets/images/projects/delice/inventario.jpg';
import loginImage from '@/assets/images/projects/delice/login.jpg';
import menuImage from '@/assets/images/projects/delice/menu.jpg';
import pedidosImage from '@/assets/images/projects/delice/pedidos.jpg';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'delice',

    title: 'Délice',

    subtitle: 'Aplicación móvil e-commerce para una panadería y repostería.',

    summary:
      'Solución móvil desarrollada para digitalizar el canal de ventas de una panadería, permitiendo administrar pedidos, clientes, direcciones de entrega, catálogo de productos e historial de compras.',

    status: 'Entrega, pruebas de lanzamiento y configuración en Google Play Console',

    technologies: [
      'Flutter',
      'C#',
      '.NET',
      'REST API',
      'Supabase',
      'PostgreSQL',
      'Supabase Auth',
      'Supabase Storage',
      'Railway',
      'GitHub Actions',
    ],

    problems: [
      'Digitalizar el canal de ventas de la panadería mediante una solución e-commerce directa al consumidor.',
      'Reducir la dependencia de plataformas de terceros y sus comisiones.',
      'Mejorar el levantamiento y procesamiento de pedidos a domicilio.',
      'Centralizar información de clientes, direcciones de entrega e historial de compras.',
    ],

    features: [
      {
        title: 'Autenticación',
        description: 'Registro e inicio de sesión de usuarios mediante Supabase Auth.',
      },
      {
        title: 'Catálogo de productos',
        description:
          'Navegación por categorías como pan dulce, pan salado y repostería, incluyendo precios y descripciones.',
      },
      {
        title: 'Carrito y checkout',
        description: 'Selección de productos y generación de pedidos para entrega a domicilio o pago contra entrega.',
      },
      {
        title: 'Historial de compras',
        description: 'Consulta de órdenes anteriores y seguimiento del estado de los pedidos.',
      },
      {
        title: 'Gestión de perfil',
        description: 'Administración de datos personales y direcciones de envío.',
      },
    ],

    responsibilities: [
      'Desarrollo completo de la aplicación móvil utilizando Flutter.',
      'Desarrollo de la API REST utilizando C# / .NET.',
      'Diseño de la arquitectura de la base de datos y sus relaciones.',
      'Integración de PostgreSQL, Supabase Auth y Supabase Storage.',
      'Configuración del entorno de producción de la API en Railway.',
      'Configuración del flujo de integración mediante GitHub Actions.',
      'Preparación de documentación y ficha técnica para la liberación mediante Google Play Console.',
    ],

    architecture: [
      {
        title: 'Aplicación móvil',
        description:
          'Frontend desarrollado en Flutter encargado de la experiencia del usuario, navegación, catálogo, carrito, checkout y gestión de perfil.',
        technologies: ['Flutter'],
      },
      {
        title: 'Backend',
        description:
          'API REST desarrollada en C# / .NET encargada de procesar la lógica de negocio, administrar los endpoints, atender las peticiones de la aplicación Flutter y orquestar la comunicación con Supabase y PostgreSQL.',
        technologies: ['C#', '.NET', 'REST API'],
      },
      {
        title: 'Datos y autenticación',
        description:
          'Supabase proporciona persistencia con PostgreSQL, autenticación de usuarios y almacenamiento de recursos multimedia.',
        technologies: ['Supabase', 'PostgreSQL', 'Supabase Auth', 'Supabase Storage'],
      },
      {
        title: 'Infraestructura',
        description:
          'La API REST desarrollada en C# / .NET se encuentra desplegada en Railway y el proyecto utiliza automatización mediante GitHub Actions.',
        technologies: ['Railway', 'GitHub Actions'],
      },
    ],

    architectureDiagram: {
      layers: [
        {
          node: {
            id: 'mobile-app',
            title: 'Aplicación móvil',
            description: 'Interfaz móvil encargada del catálogo, carrito, checkout, perfil e historial de pedidos.',
            icon: 'smartphone',
            technologies: ['Flutter'],
          },
          connector: 'REST / HTTPS',
        },
        {
          node: {
            id: 'backend-api',
            title: 'API Backend',
            description:
              'API REST responsable de la lógica de negocio, procesamiento de peticiones e integración con Supabase.',
            icon: 'server',
            technologies: ['C#', '.NET', 'Railway'],
          },
          connector: 'HTTPS / Supabase',
        },
        {
          node: {
            id: 'supabase',
            title: 'Supabase',
            description: 'Servicios de persistencia, autenticación y almacenamiento.',
            icon: 'layers',
            children: [
              {
                id: 'postgresql',
                title: 'PostgreSQL',
                description: 'Usuarios, productos, pedidos y direcciones.',
                icon: 'database',
              },
              {
                id: 'supabase-auth',
                title: 'Auth',
                description: 'Registro, inicio de sesión y autenticación.',
                icon: 'auth',
              },
              {
                id: 'supabase-storage',
                title: 'Storage',
                description: 'Imágenes del catálogo y recursos multimedia.',
                icon: 'storage',
              },
            ],
          },
        },
      ],
    },

    screenshots: [
      {
        src: loginImage,
        alt: 'Pantalla de inicio de sesión de Délice',
        title: 'Inicio de sesión',
        description: 'Acceso de usuarios a la aplicación.',
      },
      {
        src: menuImage,
        alt: 'Menú principal de la aplicación Délice',
        title: 'Menú',
        description: 'Navegación principal de la aplicación.',
      },
      {
        src: pedidosImage,
        alt: 'Pantalla de pedidos de Délice',
        title: 'Pedidos',
        description: 'Consulta y gestión de pedidos.',
      },
      {
        src: inventarioImage,
        alt: 'Pantalla de inventario de Délice',
        title: 'Inventario',
        description: 'Consulta y administración del inventario.',
      },
    ],

    deployment: [
      'Backend desplegado en Railway.',
      'Persistencia y servicios gestionados mediante Supabase.',
      'Preparación del proceso de publicación mediante Google Play Console.',
      'Aplicación actualmente en fase de pruebas de lanzamiento y configuración previa a producción.',
    ],

    result: [
      'La solución permite gestionar el ciclo completo de compra desde una aplicación móvil.',
      'La panadería dispone de un canal digital propio para la recepción de pedidos.',
      'Los usuarios pueden administrar su información, direcciones y consultar su historial de compras.',
      'La aplicación se encuentra preparada para su etapa de lanzamiento en Google Play.',
    ],
  },

  {
    slug: 'pharmacy-system',

    title: 'Sistema de Administración de Farmacia',

    subtitle: 'Plataforma web para la gestión administrativa y operativa de una farmacia y consultorio médico.',

    summary:
      'Sistema empresarial desarrollado desde cero con el objetivo de centralizar la administración de consultas médicas y evolucionar hacia una solución integral para el control de inventarios, compras, ventas y operaciones entre consultorio y farmacia.',

    status: 'En desarrollo',

    technologies: ['React', 'TypeScript', 'Vite', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'REST API'],

    problems: [
      'Necesidad de contar con un mayor control sobre las existencias de medicamentos.',

      'Falta de visibilidad centralizada de las operaciones de compra y venta.',

      'Necesidad de controlar los movimientos de inventario entre el consultorio médico y la farmacia.',

      'Necesidad de centralizar la administración de consultas médicas.',

      'Evaluar la incorporación de procesos de facturación electrónica.',
    ],

    features: [
      {
        title: 'Administración de consultas médicas',
        description:
          'Módulo inicial implementado para la administración de las consultas realizadas en el consultorio.',
      },
      {
        title: 'Control de inventarios — Planeado',
        description: 'Administración de existencias, entradas y salidas de medicamentos.',
      },
      {
        title: 'Gestión de ventas — Planeado',
        description: 'Registro de operaciones comerciales y mayor visibilidad de las ventas realizadas.',
      },
      {
        title: 'Gestión de compras — Planeado',
        description: 'Control de las adquisiciones de medicamentos y abastecimiento de inventario.',
      },
      {
        title: 'Inventario entre consultorio y farmacia — Planeado',
        description: 'Control de existencias y movimientos de medicamentos entre ambas unidades operativas.',
      },
      {
        title: 'Facturación electrónica — En evaluación',
        description: 'Evaluación de los requerimientos necesarios para incorporar procesos de facturación.',
      },
    ],

    responsibilities: [
      'Diseño y desarrollo de la solución desde cero.',

      'Definición de la arquitectura tecnológica del sistema.',

      'Desarrollo del frontend SPA utilizando React y TypeScript.',

      'Desarrollo del backend mediante C# y ASP.NET Core.',

      'Implementación de la capa de persistencia mediante Entity Framework Core.',

      'Diseño e implementación progresiva de los módulos funcionales.',

      'Definición de la infraestructura necesaria para el futuro despliegue de la aplicación.',
    ],

    architecture: [
      {
        title: 'Frontend SPA',
        description:
          'Aplicación web encargada de proporcionar las interfaces administrativas y consumir los servicios del backend.',
        technologies: ['React', 'TypeScript', 'Vite'],
      },
      {
        title: 'Backend API',
        description:
          'Capa responsable de implementar la lógica de negocio y proporcionar servicios para la operación del sistema.',
        technologies: ['C#', 'ASP.NET Core', 'REST API'],
      },
      {
        title: 'Capa de persistencia',
        description: 'Capa de acceso a datos responsable del mapeo de entidades y las operaciones de persistencia.',
        technologies: ['Entity Framework Core'],
      },
    ],

    architectureDiagram: {
      layers: [
        {
          node: {
            id: 'pharmacy-frontend',
            title: 'Frontend SPA',
            description: 'Interfaz web para la administración de las operaciones del sistema.',
            icon: 'monitor',
            technologies: ['React', 'TypeScript', 'Vite'],
          },
          connector: 'REST API',
        },
        {
          node: {
            id: 'pharmacy-backend',
            title: 'Backend API',
            description: 'Servicios y lógica de negocio de los módulos administrativos.',
            icon: 'server',
            technologies: ['C#', 'ASP.NET Core'],
          },
          connector: 'Acceso a datos',
        },
        {
          node: {
            id: 'pharmacy-persistence',
            title: 'Capa de persistencia',
            description: 'Mapeo de entidades y administración del acceso a datos.',
            icon: 'layers',
            technologies: ['Entity Framework Core'],
          },
          connector: 'Persistencia',
        },
        {
          node: {
            id: 'pharmacy-database',
            title: 'Base de datos',
            description: 'Almacenamiento de la información operativa del sistema.',
            icon: 'database',
          },
        },
      ],
    },

    deployment: [
      'Infraestructura tecnológica en proceso de definición y desarrollo.',

      'Separación entre frontend, backend y capa de persistencia.',

      'Estrategia de despliegue pendiente de definición conforme avance el desarrollo.',
    ],

    result: [
      'Implementación del módulo inicial de administración de consultas médicas.',

      'Establecimiento de una base tecnológica para el crecimiento progresivo del sistema.',

      'Definición del alcance funcional para los futuros módulos de inventarios, compras y ventas.',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
