/* ==========================================================
   TRAKAS MEXICAN FOOD — DATOS ÚNICOS DEL NEGOCIO
   Cambia aquí los datos. Portada, /menu y datos para Google
   se actualizan solos. Valores entre [CORCHETES] = por completar.
   ========================================================== */

export interface Franja { dia: number; abre: string; cierra: string } // dia: 0=domingo … 6=sábado, horas 24h
export interface Plato {
  id: string; nombre: string; precio: number | null; desc: string;
  destacado?: boolean;
  foto?: string;   // ruta en /public (cuando lleguen las fotos reales)
  video?: string;  // nombre base del clip en /public/videos
  conProteina?: boolean; // el cliente elige proteína (Birria, Pollo, Chorizo, Chanchullo)
}
export interface Proteina { nombre: string; desc: string }
export interface Salsa { nombre: string; desc: string; fuego: 1 | 2 | 3 | 4 | 5 } // fuego: llamas encendidas de 5
export interface Bebida { nombre: string; precio: number | null }
export interface Negocio {
  nombre: string; nombresAlternos: string[]; eslogan: string;
  whatsapp: string; telefonoVisible: string;
  direccion: { calle: string; barrio: string; ciudad: string; departamento: string; codigoPostal: string; pais: string };
  geo: { lat: number; lng: number };
  googleMapsUrl: string; googleResenaUrl: string;
  horario: Franja[];
  redes: { instagram: string; facebook: string; tiktok: string };
  menu: { platos: Plato[]; proteinas: Proteina[]; salsas: Salsa[]; bebidas: Bebida[] };
}

export const trakas: Negocio = {
  nombre: 'Trakas Mexican Food',
  nombresAlternos: ['Traaakas Taquería', 'Taquería Mexicana Trakass', 'Trakas Taquería'],
  eslogan: '¡Pica rico!',

  whatsapp: '573203172184',
  telefonoVisible: '320 317 2184',

  direccion: {
    calle: '[Calle 00 # 00-00]',
    barrio: '[Barrio]',
    ciudad: '[Ciudad]',
    departamento: '[Departamento]',
    codigoPostal: '[000000]',
    pais: 'CO',
  },
  geo: { lat: 4.711, lng: -74.0721 }, // [CONFIRMAR] se publica junto con la dirección real
  googleMapsUrl: 'https://maps.google.com/?q=Trakas+Mexican+Food',
  googleResenaUrl: 'https://g.page/r/[TU-ID]/review',

  // [CONFIRMAR HORAS]
  horario: [
    { dia: 3, abre: '12:00', cierra: '22:00' }, // miércoles
    { dia: 4, abre: '12:00', cierra: '22:00' }, // jueves
    { dia: 5, abre: '12:00', cierra: '23:00' }, // viernes
    { dia: 6, abre: '12:00', cierra: '23:00' }, // sábado
    { dia: 0, abre: '12:00', cierra: '21:00' }, // domingo
  ],

  redes: {
    instagram: 'https://instagram.com/[usuario]',
    facebook: 'https://facebook.com/[pagina]',
    tiktok: 'https://tiktok.com/@[usuario]',
  },

  // Precios en pesos colombianos (null = "Pregunta")
  menu: {
    platos: [
      { id: 'birria', nombre: 'Tacos de Birria', precio: 25000, destacado: true,
        desc: 'Tortilla artesanal dorada, birria desmechada, cebolla y cilantro. Mójalos sin pena: el consomé viene para eso.' },
      { id: 'burrito', nombre: 'Burrito Mexicano', precio: 25000, conProteina: true,
        desc: 'Tortilla artesanal de harina, grande y bien cargada: tu proteína, queso fundido y salsa de la casa. A dos manos.' },
      { id: 'chilaquiles', nombre: 'Chilaquiles', precio: 20000,
        desc: 'Trozos de tortilla crujiente bañados en salsa roja, con crema, queso y cilantro. Levantan a cualquiera, a cualquier hora.' },
      { id: 'ramen', nombre: 'Ramen', precio: 20000, destacado: true,
        desc: 'Fideos en el consomé de la birria, con carne desmechada y huevo. Para los días de cuchara y las noches largas.' },
      { id: 'dorilocos', nombre: 'Dorilocos', precio: 20000, conProteina: true,
        desc: 'La bolsa de Doritos abierta y cargada: tu proteína, queso, salsas y adiciones. Antojo de calle, con cuchara.' },
      { id: 'volcanes', nombre: 'Volcanes x3', precio: 20000, conProteina: true,
        desc: 'Tres tostadas, queso gratinado que se desborda y tu proteína encima. Aquí nadie sale limpio.' },
      { id: 'gringas', nombre: 'Gringas x3', precio: 25000,
        desc: 'Tres tortillas artesanales de harina con queso derretido y carne. Primero crujen, después se funden.' },
    ],
    proteinas: [
      { nombre: 'Birria', desc: 'Res marinada en chiles y cocida lento' },
      { nombre: 'Pollo', desc: 'Desmechado y sazonado' },
      { nombre: 'Chorizo', desc: 'Picante y dorado' },
      { nombre: 'Chanchullo', desc: 'La mezcla especial de la casa' },
    ],
    // [CONFIRMAR] niveles generales: cambiar por el nombre real de cada salsa y sus llamas
    salsas: [
      { nombre: 'Suave', desc: 'Todo el sabor, casi nada de picante.', fuego: 1 },
      { nombre: 'Picante', desc: 'Se siente, y pides más.', fuego: 3 },
      { nombre: 'Para valientes', desc: 'Ten la bebida cerca.', fuego: 5 },
    ],
    bebidas: [
      { nombre: 'Agua de Jamaica', precio: null },
      { nombre: 'Micheladas', precio: null },
      { nombre: 'Agua con Gas', precio: null },
      { nombre: 'Coca-Cola Personal', precio: null },
    ],
  },
};

/* ==========================================================
   MENSAJE DE MARCA — una sola idea en todo el sitio:
   del fuego a la calle (birria en consomé + tortillas artesanales).
   Palabras que entienda cualquier colombiano: nada de "comal", "totopos" ni "toppings".
   Voz: directa, segura, sin poses. La actitud se apoya siempre en un hecho de la cocina.
   Portada, /menu, cinta, WhatsApp y datos para Google leen de aquí.
   ========================================================== */
export const marca = {
  promesa: 'Birria en consomé y tortillas artesanales, del fuego a la calle.',
  pilares: [
    { titulo: 'Nada de tortilla de paquete', texto: 'La nuestra es artesanal, con sabor y textura de masa de verdad. La calentamos cuando tú pides, no antes.' },
    { titulo: 'Cocida sin afán', texto: 'La birria es carne de res marinada en chiles y cocida lento, hasta que se deshace sola. De ahí sale el consomé para mojar.' },
    { titulo: 'De allá y de acá', texto: 'La receta viene de México. La forma de recibirte es bien colombiana.' },
  ],
  cinta: ['¡Pica rico!', 'Del fuego a la calle', 'Nada de tortilla de paquete', 'Birria en consomé', 'Avisa si eres valiente'],
  whatsapp: {
    pedido: '¡Hola Trakas! Quiero hacer un pedido 🌮',
    domicilio: '¡Hola Trakas! Quiero un domicilio 🛵',
    direccion: '¡Hola Trakas! ¿Me mandan la ubicación del local?',
  },
};

/** Redes con enlace real (las que siguen con [marcador] no se muestran). */
export const redesActivas = (n: Negocio = trakas) =>
  Object.entries(n.redes).filter(([, url]) => url && !url.includes('[')) as [keyof Negocio['redes'], string][];
