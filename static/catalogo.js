/* CATÁLOGO ÚNICO: lo usan la tienda y el servidor de pedidos, que calcula el total con estos precios.

   Para añadir una camisa: subir sus fotos a static/images/, copiar un bloque { ... } de PRODUCTS y cambiar
     id           único, sin espacios ni tildes; no cambiarlo ni reutilizarlo (los pedidos guardados lo usan)
     name         "Camisa Sport - Color"
     category     camisas-sport | camisas-lino | camisas-labradas
     priceBySize  PRICE_SPORT | PRICE_LINO | PRICE_LABRADAS
     images       la primera es la portada; TABLA (medidas) va al final */
globalThis.WA_NUMBER = '51920994032';
globalThis.API_PEDIDOS = false; // false: sin servidor de pedidos, el pedido va directo a WhatsApp

/* ── Precios por talla (fuente: BD Supabase "Productos Carlitos")
   Busa Pima → Camisa Sport:   S/48 (S/M/L) | S/55 (XL) | S/58 (XXL)
   Lino      → Camisa Lino:   S/65 (S/M/L) | S/70 (XL/XXL)
   Labradas  → Camisa Rayas:  S/50 (S/M/L) | S/56 (XL/XXL)
──────────────────────────────────────────────────────────── */
const PRICE_SPORT    = { S:48, M:48, L:48, XL:55, XXL:58 };
const PRICE_LINO     = { S:65, M:65, L:65, XL:70, XXL:70 };
const PRICE_LABRADAS = { S:50, M:50, L:50, XL:56, XXL:56 };
const TABLA = '/images/tabla-medidas.jpeg';

/* ══════════════════════════════════════════════════════════
   CATÁLOGO — 36 productos
   Busa Pima: foto 2 primero (mejor pose editorial), luego foto 1
   Lino/Labradas: foto 1 primero (ya son las mejores)
══════════════════════════════════════════════════════════ */
globalThis.PRODUCTS = [

  /* ─── CAMISAS SPORT / BUSA PIMA — Desde S/35 ───────── */
  {
    id:'bp-azul-acero', name:'Camisa Sport - Azul Acero', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul acero, confeccionada con orgullo en Perú. Tela suave al tacto, fresca y duradera — hecha por manos peruanas para el hombre que exige calidad. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azul-acero-1.jpg',
      '/images/busa-pima/modelo/bp-azul-acero-2.jpg',
      '/images/busa-pima/modelo/bp-azul-acero-3.jpg',
      '/images/busa-pima/modelo/bp-azul-acero-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-jean', name:'Camisa Sport - Azul Jean', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul jean — industria peruana en su máxima expresión. Tela de primera calidad, ideal para el día a día con estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azul-jean-1.jpg',
      '/images/busa-pima/modelo/bp-azul-jean-2.jpg',
      '/images/busa-pima/modelo/bp-azul-jean-3.jpg',
      '/images/busa-pima/modelo/bp-azul-jean-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-marino', name:'Camisa Sport - Azul Marino', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul marino, fabricada en Perú con tela de primera selección. Versátil, fresca y duradera. El clásico que nunca falla. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa azul marino2.jpeg',
      '/images/busa-pima/camisa azul marino1.jpeg',
      '/images/busa-pima/camisa azul marino3.jpeg',
      '/images/busa-pima/camisa azul marino4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-tornasol', name:'Camisa Sport - Azul Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul tornasol con destellos únicos — 100% industria peruana. Confeccionada con los mejores materiales para un look que realmente impresiona. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa azul tornasol2.jpeg',
      '/images/busa-pima/camisa azul tornasol1.jpeg',
      '/images/busa-pima/camisa azul tornasol3.jpeg',
      '/images/busa-pima/camisa azul tornasol4.jpeg',
      '/images/busa-pima/camisa azul tornasol5.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-azulino', name:'Camisa Sport - Azulino', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azulino, elaborada en Perú con tela premium de la más alta calidad. Frescura y estilo peruano en cada detalle. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azulino-1.jpg',
      '/images/busa-pima/modelo/bp-azulino-2.jpg',
      '/images/busa-pima/modelo/bp-azulino-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-beige', name:'Camisa Sport - Beige', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima beige, confeccionada en Perú con tela de primer nivel. Un tono atemporal que combina con todo, hecha para durar. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-beige-1.jpg',
      '/images/busa-pima/modelo/bp-beige-2.jpg',
      '/images/busa-pima/modelo/bp-beige-3.jpg',
      '/images/busa-pima/modelo/bp-beige-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-blanca', name:'Camisa Sport - Blanca', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'La clásica camisa blanca Busa Pima — fabricada en Perú con los más altos estándares de calidad. Indispensable, versátil y de confección peruana impecable. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-blanca-1.jpg',
      '/images/busa-pima/modelo/bp-blanca-2.jpg',
      '/images/busa-pima/modelo/bp-blanca-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-celeste', name:'Camisa Sport - Celeste', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima celeste, hecha en Perú con tela premium suave al tacto. Fresca, luminosa y de calidad garantizada para el clima peruano. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-celeste-1.jpg',
      '/images/busa-pima/modelo/bp-celeste-2.jpg',
      '/images/busa-pima/modelo/bp-celeste-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-coral', name:'Camisa Sport - Coral', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima coral — industria peruana con estilo propio. Un tono vibrante que proyecta energía, confeccionado con materiales de primera selección. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa coral2.jpeg',
      '/images/busa-pima/camisa coral1.jpeg',
      '/images/busa-pima/camisa coral3.jpeg',
      '/images/busa-pima/camisa coral4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-lila', name:'Camisa Sport - Lila', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima lila, elaborada en Perú con tela de la mejor calidad. Un tono sofisticado que marca tendencia — diseñada para el hombre de gusto. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-lila-1.jpg',
      '/images/busa-pima/modelo/bp-lila-2.jpg',
      '/images/busa-pima/modelo/bp-lila-3.jpg',
      '/images/busa-pima/modelo/bp-lila-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-negra', name:'Camisa Sport - Negra', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima negra — fabricada en Perú con materiales premium. Elegante, versátil e infalible. La base perfecta de cualquier armario masculino. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-negra-1.jpg',
      '/images/busa-pima/modelo/bp-negra-2.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-perla', name:'Camisa Sport - Perla', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima perla, confeccionada en Perú con tela de primera calidad. Un blanco cálido y refinado para ocasiones que merecen lo mejor. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa perla2.jpeg',
      '/images/busa-pima/camisa perla1.jpeg',
      '/images/busa-pima/camisa perla3.jpeg',
      '/images/busa-pima/camisa perla4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-ploma', name:'Camisa Sport - Ploma', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima plomo — hecha en Perú con los más altos estándares de calidad. Un gris equilibrado y sobrio, ideal para looks formales y casuales. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa ploma2.jpeg',
      '/images/busa-pima/camisa ploma1.jpeg',
      '/images/busa-pima/camisa ploma3.jpeg',
      '/images/busa-pima/camisa ploma4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-plomo-plata', name:'Camisa Sport - Plomo Plata', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima plomo plata con efecto metalizado — industria peruana premium. Confeccionada con tela de primera selección para un look que distingue. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-plomo-plata-1.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-plomo-rata', name:'Camisa Sport - Plomo Rata', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima plomo rata — fabricada en Perú con calidad garantizada. Gris sobrio con personalidad, perfecta para el hombre urbano y moderno. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-plomo-rata-1.jpg',
      '/images/busa-pima/modelo/bp-plomo-rata-2.jpg',
      '/images/busa-pima/modelo/bp-plomo-rata-3.jpg',
      '/images/busa-pima/modelo/bp-plomo-rata-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-rosado', name:'Camisa Sport - Rosado', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima rosado — elaborada en Perú con tela premium de la mejor calidad. Fresca y actual, para el hombre seguro que no teme al estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-rosado-1.jpg',
      '/images/busa-pima/modelo/bp-rosado-2.jpg',
      '/images/busa-pima/modelo/bp-rosado-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-agua', name:'Camisa Sport - Verde Agua', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde agua — industria peruana de primer nivel. Fresca y relajada, con tela suave al tacto ideal para el clima peruano. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-verde-agua-1.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-fox', name:'Camisa Sport - Verde Fox', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde fox, confeccionada en Perú con materiales de primera calidad. Un tono terroso con carácter — para el hombre que marca su propio estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/camisa verde fox2.jpeg',
      '/images/busa-pima/camisa verde fox1.jpeg',
      '/images/busa-pima/camisa verde fox3.jpeg',
      '/images/busa-pima/camisa verde fox4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-vino', name:'Camisa Sport - Vino', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima vino — fabricada en Perú con tela premium de alta selección. Profunda y elegante, la elección perfecta para eventos y noches especiales. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-vino-1.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-vino-tornasol', name:'Camisa Sport - Vino Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima vino tornasol con destellos únicos — industria peruana en su máxima expresión. Elegancia y distinción confeccionadas con los mejores materiales. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-vino-tornasol-1.jpg',
      '/images/busa-pima/modelo/bp-vino-tornasol-2.jpg',
      '/images/busa-pima/modelo/bp-vino-tornasol-3.jpg',
    TABLA,
    ],
  },

  /* ─── CAMISAS DE LINO — Desde S/42 ─────────────────── */
  {
    id:'lino-azul-acero', name:'Camisa de Lino - Azul Acero', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en azul acero. Transpirable, fresca y sofisticada — hecha con orgullo en Perú para el hombre que valora la calidad. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-azul-acero-1.jpg',
      '/images/lino/modelo/lino-azul-acero-2.jpg',
      '/images/lino/modelo/lino-azul-acero-3.jpg',
      '/images/lino/modelo/lino-azul-acero-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-azul-marino', name:'Camisa de Lino - Azul Marino', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en azul marino. Frescura y elegancia en un solo tejido — confeccionada con los mejores materiales de la industria peruana. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-azul-marino-1.jpg',
      '/images/lino/modelo/lino-azul-marino-2.jpg',
      '/images/lino/modelo/lino-azul-marino-3.jpg',
      '/images/lino/modelo/lino-azul-marino-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-beige', name:'Camisa de Lino - Beige', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en beige natural. El clásico que nunca pasa de moda — hecha en Perú con tela fresca y de primera calidad. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-beige-1.jpg',
      '/images/lino/modelo/lino-beige-2.jpg',
      '/images/lino/modelo/lino-beige-3.jpg',
      '/images/lino/modelo/lino-beige-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-blanco', name:'Camisa de Lino - Blanca', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano blanca pura. Frescura total y calidad garantizada — el básico indispensable confeccionado con orgullo en Perú. Corte: Slim Fit',
    images:[
      '/images/lino/camisa lino blanco1.jpeg',
      '/images/lino/camisa lino blanco2.jpeg',
      '/images/lino/camisa lino blanco3.jpeg',
      '/images/lino/camisa lino blanco4.jpeg',
      '/images/lino/camisa lino blanco5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lino-celeste', name:'Camisa de Lino - Celeste', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en celeste. Ligereza y estilo peruano para días soleados — tejido fresco de la más alta calidad. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-celeste-1.jpg',
      '/images/lino/modelo/lino-celeste-2.jpg',
      '/images/lino/modelo/lino-celeste-3.jpg',
      '/images/lino/modelo/lino-celeste-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-negro', name:'Camisa de Lino - Negro', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano negra. Elegancia minimalista en su máxima expresión — industria peruana con acabados impecables. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-negro-1.jpg',
      '/images/lino/modelo/lino-negro-2.jpg',
      '/images/lino/modelo/lino-negro-3.jpg',
      '/images/lino/modelo/lino-negro-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-perla', name:'Camisa de Lino - Perla', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en perla. Cálida, refinada y confeccionada en Perú con materiales de primera selección — para momentos que exigen distinción. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-perla-1.jpg',
      '/images/lino/modelo/lino-perla-2.jpg',
      '/images/lino/modelo/lino-perla-3.jpg',
      '/images/lino/modelo/lino-perla-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-verde', name:'Camisa de Lino - Verde', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en verde natural. Hecha en Perú con tela fresca de alta calidad — conecta con la naturaleza sin sacrificar el estilo. Corte: Slim Fit',
    images:[
      '/images/lino/camisa lino verde1.jpeg',
      '/images/lino/camisa lino verde2.jpeg',
      '/images/lino/camisa lino verde3.jpeg',
      '/images/lino/camisa lino verde4.jpeg',
    TABLA,
    ],
  },
  {
    id:'lino-vino', name:'Camisa de Lino - Vino', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en vino. Sofisticación y carácter peruano en cada detalle — confeccionada con los mejores materiales de la industria nacional. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-vino-1.jpg',
      '/images/lino/modelo/lino-vino-2.jpg',
      '/images/lino/modelo/lino-vino-3.jpg',
    TABLA,
    ],
  },

  /* ─── CAMISAS LABRADAS — Desde S/42 ─────────────────── */
  {
    id:'lab-azul', name:'Camisa Labrada - Azul', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en azul — tejida a mano en Perú con técnicas tradicionales. Textura en relieve única, confeccionada por artesanos peruanos con los mejores materiales. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa azul labrada1.jpeg',
      '/images/labradas/camisa azul labrada2.jpeg',
      '/images/labradas/camisa azul labrada3.jpeg',
      '/images/labradas/camisa azul labrada4.jpeg',
      '/images/labradas/camisa azul labrada5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-beige', name:'Camisa Labrada - Beige', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en beige — elegancia peruana hecha a mano con técnicas tradicionales. Cada detalle refleja la calidad y el orgullo de la industria artesanal del Perú. Corte: Slim Fit',
    images:[
      '/images/labradas/modelo/lab-beige-1.jpg',
      '/images/labradas/modelo/lab-beige-2.jpg',
      '/images/labradas/modelo/lab-beige-3.jpg',
      '/images/labradas/modelo/lab-beige-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lab-blanca', name:'Camisa Labrada - Blanca', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en blanco con textura en relieve — confeccionada a mano en Perú. Clásico reinventado con el sello de calidad de la artesanía peruana. Corte: Slim Fit',
    images:[
      '/images/labradas/modelo/lab-blanca-1.jpg',
      '/images/labradas/modelo/lab-blanca-2.jpg',
      '/images/labradas/modelo/lab-blanca-3.jpg',
      '/images/labradas/modelo/lab-blanca-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lab-celeste', name:'Camisa Labrada - Celeste', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en celeste — tejida a mano en Perú con texturas decorativas únicas. Frescura y artesanía peruana de la más alta calidad en cada hilo. Corte: Slim Fit',
    images:[
      '/images/labradas/modelo/lab-celeste-1.jpg',
      '/images/labradas/modelo/lab-celeste-2.jpg',
      '/images/labradas/modelo/lab-celeste-3.jpg',
      '/images/labradas/modelo/lab-celeste-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lab-negra', name:'Camisa Labrada - Negra', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal negra con relieve único — hecha a mano en Perú por artesanos especializados. Elegancia oscura con acabados que solo la industria peruana puede ofrecer. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa negra labrada1.jpeg',
      '/images/labradas/camisa negra labrada2.jpeg',
      '/images/labradas/camisa negra labrada3.jpeg',
      '/images/labradas/camisa negra labrada4.jpeg',
      '/images/labradas/camisa negra labrada5.jpeg',
      '/images/labradas/camisa negra labrada6.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-plomo-plata', name:'Camisa Labrada - Plomo Plata', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal plomo plata con textura en relieve — confeccionada a mano en Perú. Un look que impresiona, con el sello de calidad de la artesanía peruana. Corte: Slim Fit',
    images:[
      '/images/labradas/modelo/lab-plomo-plata-1.jpg',
      '/images/labradas/modelo/lab-plomo-plata-2.jpg',
      '/images/labradas/modelo/lab-plomo-plata-3.jpg',
      '/images/labradas/modelo/lab-plomo-plata-4.jpg',
    TABLA,
    ],
  },
  {
    id:'lab-vino', name:'Camisa Labrada - Vino', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en vino — tejida a mano en Perú con técnicas tradicionales. Intensidad, elaboración y calidad peruana en cada hilo. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa vino labrada1.jpeg',
      '/images/labradas/camisa vino labrada2.jpeg',
      '/images/labradas/camisa vino labrada3.jpeg',
      '/images/labradas/camisa vino labrada4.jpeg',
      '/images/labradas/camisa vino labrada5.jpeg',
      '/images/labradas/camisa vino labrada6.jpeg',
    TABLA,
    ],
  },
];
