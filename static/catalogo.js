/* CATÁLOGO ÚNICO: lo usan la tienda y el servidor de pedidos, que calcula el total con estos precios.

   Para añadir una camisa: subir sus fotos a static/images/, copiar un bloque { ... } de PRODUCTS y cambiar
     id           único, sin espacios ni tildes; no cambiarlo ni reutilizarlo (los pedidos guardados lo usan)
     name         "Camisa Sport - Color"
     category     camisas-sport | camisas-lino | camisas-labradas (a rayas) | camisas-rombo | camisas-cuadros | camisas-franela | camisas-jean
     priceBySize  PRICE_SPORT | PRICE_LINO | PRICE_LABRADAS | PRICE_CONSULTAR (sin precio confirmado)
     images       la primera es la portada; TABLA (medidas) va al final */
globalThis.WA_NUMBER = '51920994032';
globalThis.API_PEDIDOS = false; // false: sin servidor de pedidos, el pedido va directo a WhatsApp

/* ── Precios por talla (fuente: BD Supabase "Productos Carlitos")
   Busa Pima > Camisa Sport:   S/48 (S/M/L) | S/55 (XL) | S/58 (XXL)
   Lino      > Camisa Lino:   S/65 (S/M/L) | S/70 (XL/XXL)
   Labradas  > Camisa Rayas:  S/50 (S/M/L) | S/56 (XL/XXL)
──────────────────────────────────────────────────────────── */
const PRICE_SPORT    = { S:48, M:48, L:48, XL:55, XXL:58 };
const PRICE_LINO     = { S:65, M:65, L:65, XL:70, XXL:70 };
const PRICE_LABRADAS = { S:50, M:50, L:50, XL:56, XXL:56 };
const PRICE_CONSULTAR = { S:null, M:null, L:null, XL:null, XXL:null };
globalThis.precioTexto = (price, qty = 1) => price == null ? 'Precio a consultar' : `S/ ${price * qty}`;
// Total de lo que tiene precio, avisando de lo que falta cotizar
globalThis.totalTexto = (items, total = items.reduce((a, i) => a + i.price * i.qty, 0)) => {
  const faltan = items.reduce((a, i) => a + (i.price == null ? i.qty : 0), 0);
  if (!faltan) return `S/ ${total}`;
  return total ? `S/ ${total} + ${faltan} por consultar` : 'A consultar';
};
const TABLA = '/images/tabla-medidas.jpeg';

/* ══════════════════════════════════════════════════════════
   CATÁLOGO — 84 productos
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
      '/images/busa-pima/modelo/bp-azul-acero-5.jpg',
      '/images/busa-pima/original/bp-azul-acero.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-jean', name:'Camisa Sport - Azul Jean', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul jean — industria peruana en su máxima expresión. Tela de primera calidad, ideal para el día a día con estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azul-jean-1.jpg',
      '/images/busa-pima/camisa azul jean2.jpeg',
      '/images/busa-pima/camisa azul jean4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-marino', name:'Camisa Sport - Azul Marino', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul marino, fabricada en Perú con tela de primera selección. Versátil, fresca y duradera. El clásico que nunca falla. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-azul-marino.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-tornasol', name:'Camisa Sport - Azul Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul tornasol con destellos únicos — 100% industria peruana. Confeccionada con los mejores materiales para un look que realmente impresiona. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azul-tornasol-1.jpg',
      '/images/busa-pima/original/bp-azul-tornasol.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azulino', name:'Camisa Sport - Azulino', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azulino, elaborada en Perú con tela premium de la más alta calidad. Frescura y estilo peruano en cada detalle. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azulino-1.jpg',
      '/images/busa-pima/original/bp-azulino.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-beige', name:'Camisa Sport - Beige', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima beige, confeccionada en Perú con tela de primer nivel. Un tono atemporal que combina con todo, hecha para durar. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-beige-1.jpg',
      '/images/busa-pima/camisa beige2.jpeg',
      '/images/busa-pima/camisa beige3.jpeg',
      '/images/busa-pima/camisa beige4.jpeg',
    TABLA,
    ],
  },
  {
    id:'bp-blanca', name:'Camisa Sport - Blanca', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'La clásica camisa blanca Busa Pima — fabricada en Perú con los más altos estándares de calidad. Indispensable, versátil y de confección peruana impecable. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-blanca-4.jpg',
      '/images/busa-pima/original/bp-blanca.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-celeste', name:'Camisa Sport - Celeste', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima celeste, hecha en Perú con tela premium suave al tacto. Fresca, luminosa y de calidad garantizada para el clima peruano. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-celeste-1.jpg',
      '/images/busa-pima/original/bp-celeste.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-coral', name:'Camisa Sport - Coral', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima coral — industria peruana con estilo propio. Un tono vibrante que proyecta energía, confeccionado con materiales de primera selección. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-coral.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-lila', name:'Camisa Sport - Lila', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima lila, elaborada en Perú con tela de la mejor calidad. Un tono sofisticado que marca tendencia — diseñada para el hombre de gusto. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-lila-1.jpg',
      '/images/busa-pima/original/bp-lila.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-negra', name:'Camisa Sport - Negra', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima negra — fabricada en Perú con materiales premium. Elegante, versátil e infalible. La base perfecta de cualquier armario masculino. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-negra-3.jpg',
      '/images/busa-pima/original/bp-negra.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-perla', name:'Camisa Sport - Perla', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima perla, confeccionada en Perú con tela de primera calidad. Un blanco cálido y refinado para ocasiones que merecen lo mejor. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-perla.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-ploma', name:'Camisa Sport - Ploma', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima plomo — hecha en Perú con los más altos estándares de calidad. Un gris equilibrado y sobrio, ideal para looks formales y casuales. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-ploma-1.jpg',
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
      '/images/busa-pima/original/bp-plomo-plata.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-plomo-rata', name:'Camisa Sport - Plomo Rata', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima plomo rata — fabricada en Perú con calidad garantizada. Gris sobrio con personalidad, perfecta para el hombre urbano y moderno. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-plomo-rata-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-rosado', name:'Camisa Sport - Rosado', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima rosado — elaborada en Perú con tela premium de la mejor calidad. Fresca y actual, para el hombre seguro que no teme al estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-rosado.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-agua', name:'Camisa Sport - Verde Agua', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde agua — industria peruana de primer nivel. Fresca y relajada, con tela suave al tacto ideal para el clima peruano. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-verde-agua.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-fox', name:'Camisa Sport - Verde Fox', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde fox, confeccionada en Perú con materiales de primera calidad. Un tono terroso con carácter — para el hombre que marca su propio estilo. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-verde-fox-1.jpg',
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
      '/images/busa-pima/original/bp-vino.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-vino-tornasol', name:'Camisa Sport - Vino Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima vino tornasol con destellos únicos — industria peruana en su máxima expresión. Elegancia y distinción confeccionadas con los mejores materiales. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-vino-tornasol-4.jpg',
      '/images/busa-pima/original/bp-vino-tornasol.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-acero-claro', name:'Camisa Sport - Acero Claro', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima acero claro, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-acero-claro-2.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-agua-marina', name:'Camisa Sport - Agua Marina', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima agua marina, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-agua-marina-2.jpg',
      '/images/busa-pima/original/bp-agua-marina.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-alianza', name:'Camisa Sport - Alianza', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima alianza, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-alianza-2.jpg',
      '/images/busa-pima/modelo/bp-alianza-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azul-noche-tornasol', name:'Camisa Sport - Azul Noche Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azul noche tornasol, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azul-noche-tornasol-5.jpg',
      '/images/busa-pima/original/bp-azul-noche-tornasol.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-azulino-tornasol', name:'Camisa Sport - Azulino Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima azulino tornasol, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-azulino-tornasol-2.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-barnie', name:'Camisa Sport - Barnie', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima barnie, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-barnie.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-cocoa', name:'Camisa Sport - Cocoa', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima cocoa, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-cocoa-2.jpg',
      '/images/busa-pima/modelo/bp-cocoa-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-marron', name:'Camisa Sport - Marrón', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima marrón, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-marron-1.jpg',
      '/images/busa-pima/modelo/bp-marron-2.jpg',
      '/images/busa-pima/modelo/bp-marron-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-melange-claro', name:'Camisa Sport - Melange Claro', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima melange claro, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-melange-claro-3.jpg',
      '/images/busa-pima/original/bp-melange-claro.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-melange-oscuro', name:'Camisa Sport - Melange Oscuro', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima melange oscuro, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-melange-oscuro-1.jpg',
      '/images/busa-pima/modelo/bp-melange-oscuro-2.jpg',
      '/images/busa-pima/modelo/bp-melange-oscuro-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-palo-rosa', name:'Camisa Sport - Palo Rosa', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima palo rosa, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-palo-rosa-1.jpg',
      '/images/busa-pima/modelo/bp-palo-rosa-2.jpg',
      '/images/busa-pima/modelo/bp-palo-rosa-3.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-salmon', name:'Camisa Sport - Salmón', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima salmón, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-salmon-2.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-uva', name:'Camisa Sport - Uva', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima uva, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-uva-5.jpg',
      '/images/busa-pima/original/bp-uva.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-militar', name:'Camisa Sport - Verde Militar', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde militar, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/modelo/bp-verde-militar-4.jpg',
    TABLA,
    ],
  },
  {
    id:'bp-verde-olivo-tornasol', name:'Camisa Sport - Verde Olivo Tornasol', category:'camisas-sport',
    priceBySize: PRICE_SPORT,
    description:'Camisa Busa Pima verde olivo tornasol, confeccionada en Perú con tela suave al tacto, fresca y duradera. Corte: Slim Fit',
    images:[
      '/images/busa-pima/original/bp-verde-olivo-tornasol.jpg',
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
      '/images/lino/original/lino-azul-acero.jpg',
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
      '/images/lino/original/lino-beige.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-blanco', name:'Camisa de Lino - Blanca', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano blanca pura. Frescura total y calidad garantizada — el básico indispensable confeccionado con orgullo en Perú. Corte: Slim Fit',
    images:[
      '/images/lino/camisa lino blanco2.jpeg',
      '/images/lino/camisa lino blanco3.jpeg',
      '/images/lino/camisa lino blanco5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lino-celeste', name:'Camisa de Lino - Celeste', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en celeste. Ligereza y estilo peruano para días soleados — tejido fresco de la más alta calidad. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-celeste-5.jpg',
      '/images/lino/original/lino-celeste.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-negro', name:'Camisa de Lino - Negro', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano negra. Elegancia minimalista en su máxima expresión — industria peruana con acabados impecables. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-negro-5.jpg',
      '/images/lino/original/lino-negro.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-perla', name:'Camisa de Lino - Perla', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en perla. Cálida, refinada y confeccionada en Perú con materiales de primera selección — para momentos que exigen distinción. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-perla-1.jpg',
      '/images/lino/camisa lino perla1.jpeg',
      '/images/lino/camisa lino perla3.jpeg',
    TABLA,
    ],
  },
  {
    id:'lino-verde', name:'Camisa de Lino - Verde', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en verde natural. Hecha en Perú con tela fresca de alta calidad — conecta con la naturaleza sin sacrificar el estilo. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-verde-1.jpg',
      '/images/lino/original/lino-verde.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-vino', name:'Camisa de Lino - Vino', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino 100% peruano en vino. Sofisticación y carácter peruano en cada detalle — confeccionada con los mejores materiales de la industria nacional. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-vino-1.jpg',
      '/images/lino/original/lino-vino.jpg',
    TABLA,
    ],
  },
  {
    id:'lino-camello', name:'Camisa de Lino - Camello', category:'camisas-lino',
    priceBySize: PRICE_LINO,
    description:'Camisa de lino en tono camello, confeccionada en Perú. Transpirable, fresca y sofisticada. Corte: Slim Fit',
    images:[
      '/images/lino/modelo/lino-camello-2.jpg',
      '/images/lino/modelo/lino-camello-3.jpg',
    TABLA,
    ],
  },

  /* ─── CAMISAS A RAYAS (labradas a rayas y 2 mil rayas) ─────────────────── */
  {
    id:'lab-azul', name:'Camisa Labrada a Rayas - Azul', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en azul — tejida a mano en Perú con técnicas tradicionales. Textura en relieve única, confeccionada por artesanos peruanos con los mejores materiales. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa azul labrada1.jpeg',
      '/images/labradas/camisa azul labrada2.jpeg',
      '/images/labradas/camisa azul labrada3.jpeg',
      '/images/labradas/camisa azul labrada5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-beige', name:'Camisa Labrada a Rayas - Beige', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en beige — elegancia peruana hecha a mano con técnicas tradicionales. Cada detalle refleja la calidad y el orgullo de la industria artesanal del Perú. Corte: Slim Fit',
    images:[
      '/images/labradas/original/lab-beige.jpg',
    TABLA,
    ],
  },
  {
    id:'lab-blanca', name:'Camisa Labrada a Rayas - Blanca', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en blanco con textura en relieve — confeccionada a mano en Perú. Clásico reinventado con el sello de calidad de la artesanía peruana. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa blanca labrada1.jpeg',
      '/images/labradas/camisa blanca labrada6.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-celeste', name:'Camisa Labrada a Rayas - Celeste', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en celeste — tejida a mano en Perú con texturas decorativas únicas. Frescura y artesanía peruana de la más alta calidad en cada hilo. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa celeste labrada1.jpeg',
      '/images/labradas/camisa celeste labrada2.jpeg',
      '/images/labradas/camisa celeste labrada5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-negra', name:'Camisa Labrada a Rayas - Negra', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal negra con relieve único — hecha a mano en Perú por artesanos especializados. Elegancia oscura con acabados que solo la industria peruana puede ofrecer. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa negra labrada1.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-plomo-plata', name:'Camisa Labrada a Rayas - Plomo Plata', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal plomo plata con textura en relieve — confeccionada a mano en Perú. Un look que impresiona, con el sello de calidad de la artesanía peruana. Corte: Slim Fit',
    images:[
      '/images/labradas/camisa plomo plata labrada1.jpeg',
      '/images/labradas/camisa plomo plata labrada5.jpeg',
    TABLA,
    ],
  },
  {
    id:'lab-vino', name:'Camisa Labrada a Rayas - Vino', category:'camisas-labradas',
    priceBySize: PRICE_LABRADAS,
    description:'Camisa labrada artesanal en vino — tejida a mano en Perú con técnicas tradicionales. Intensidad, elaboración y calidad peruana en cada hilo. Corte: Slim Fit',
    images:[
      '/images/labradas/original/lab-vino.jpg',
    TABLA,
    ],
  },
  {
    id:'rayas-celeste', name:'Camisa 2 Mil Rayas - Celeste', category:'camisas-labradas',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa Busa Pima celeste de rayas muy finas (2 mil rayas). De cerca se aprecia el rayado; de lejos se ve sobria y elegante.',
    images:[
      '/images/labradas/modelo/rayas-celeste-2.jpg',
    TABLA,
    ],
  },
  {
    id:'rayas-lila', name:'Camisa 2 Mil Rayas - Lila', category:'camisas-labradas',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa Busa Pima lila de rayas muy finas (2 mil rayas). De cerca se aprecia el rayado; de lejos se ve sobria y elegante.',
    images:[
      '/images/labradas/modelo/rayas-lila-3.jpg',
      '/images/labradas/original/rayas-lila.jpg',
    TABLA,
    ],
  },

  /* ─── LABRADAS MICRO ROMBO (textura, sin rayas) ─── */
  {
    id:'rombo-azul-marino', name:'Camisa Labrada Micro Rombo - Azul Marino', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color azul marino con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-azul-marino.jpg',
    TABLA,
    ],
  },
  {
    id:'rombo-beige', name:'Camisa Labrada Micro Rombo - Beige', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color beige con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-beige.jpg',
    TABLA,
    ],
  },
  {
    id:'rombo-blanca', name:'Camisa Labrada Micro Rombo - Blanca', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color blanca con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-blanca.jpg',
    TABLA,
    ],
  },
  {
    id:'rombo-celeste', name:'Camisa Labrada Micro Rombo - Celeste', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color celeste con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-celeste.jpg',
    TABLA,
    ],
  },
  {
    id:'rombo-palo-rosa', name:'Camisa Labrada Micro Rombo - Palo Rosa', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color palo rosa con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-palo-rosa.jpg',
    TABLA,
    ],
  },
  {
    id:'rombo-plomo-plata', name:'Camisa Labrada Micro Rombo - Plomo Plata', category:'camisas-rombo',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa labrada en color plomo plata con textura de rombo pequeño, sin rayas ni bolsillo.',
    images:[
      '/images/rombo/original/rombo-plomo-plata.jpg',
    TABLA,
    ],
  },

  /* ─── CUADROS ─── */
  {
    id:'cuadros-azul', name:'Camisa a Cuadros - Azul', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en azul. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/modelo/cuadros-azul-2.jpg',
      '/images/cuadros/modelo/cuadros-azul-4.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-azul-marino', name:'Camisa a Cuadros - Azul Marino', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en azul marino. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/modelo/cuadros-azul-marino-3.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-blanco-negro', name:'Camisa a Cuadros - Blanco y Negro', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en blanco y negro. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-blanco-negro.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-bufalo-rojo', name:'Camisa a Cuadros - Búfalo Rojo', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en búfalo rojo. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-bufalo-rojo.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-marino-crema', name:'Camisa a Cuadros - Marino y Crema', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en marino y crema. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-marino-crema.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-marron', name:'Camisa a Cuadros - Marrón', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en marrón. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-marron.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-naranja', name:'Camisa a Cuadros - Naranja', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en naranja. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-naranja.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-rojo', name:'Camisa a Cuadros - Rojo', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en rojo. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-rojo.jpg',
    TABLA,
    ],
  },
  {
    id:'cuadros-verde', name:'Camisa a Cuadros - Verde', category:'camisas-cuadros',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa a cuadros en verde. Versátil y cómoda, para llevar cerrada o abierta sobre un polo.',
    images:[
      '/images/cuadros/original/cuadros-verde.jpg',
    TABLA,
    ],
  },

  /* ─── FRANELA A CUADROS ─── */
  {
    id:'franela-azul-acero', name:'Camisa de Franela - Azul Acero', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en azul acero. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-azul-acero-3.jpg',
      '/images/franela/modelo/franela-azul-acero-4.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-azul-negro', name:'Camisa de Franela - Azul y Negro', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en azul y negro. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-azul-negro-1.jpg',
      '/images/franela/modelo/franela-azul-negro-2.jpg',
      '/images/franela/modelo/franela-azul-negro-4.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-blanco-naranja', name:'Camisa de Franela - Blanco y Naranja', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en blanco y naranja. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-blanco-naranja-1.jpg',
      '/images/franela/modelo/franela-blanco-naranja-2.jpg',
      '/images/franela/modelo/franela-blanco-naranja-3.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-camel', name:'Camisa de Franela - Camel', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en camel. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-camel-3.jpg',
      '/images/franela/modelo/franela-camel-4.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-crema-gris', name:'Camisa de Franela - Crema y Gris', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en crema y gris. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-crema-gris-1.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-crema-verde', name:'Camisa de Franela - Crema y Verde', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en crema y verde. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-crema-verde-3.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-durazno-camel', name:'Camisa de Franela - Durazno y Camel', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en durazno y camel. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-durazno-camel-2.jpg',
      '/images/franela/modelo/franela-durazno-camel-3.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-hueso', name:'Camisa de Franela - Hueso', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en hueso. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-hueso-1.jpg',
      '/images/franela/modelo/franela-hueso-3.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-morado', name:'Camisa de Franela - Morado', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en morado. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-morado-1.jpg',
      '/images/franela/modelo/franela-morado-3.jpg',
      '/images/franela/modelo/franela-morado-4.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-rojo-crema', name:'Camisa de Franela - Rojo y Crema', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en rojo y crema. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-rojo-crema-1.jpg',
      '/images/franela/modelo/franela-rojo-crema-2.jpg',
      '/images/franela/modelo/franela-rojo-crema-3.jpg',
      '/images/franela/modelo/franela-rojo-crema-4.jpg',
    TABLA,
    ],
  },
  {
    id:'franela-verde-azul', name:'Camisa de Franela - Verde y Azul', category:'camisas-franela',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de franela a cuadros en verde y azul. Suave y abrigadora, ideal para los días fríos.',
    images:[
      '/images/franela/modelo/franela-verde-azul-1.jpg',
      '/images/franela/modelo/franela-verde-azul-4.jpg',
    TABLA,
    ],
  },

  /* ─── JEAN ─── */
  {
    id:'jean-azul-indigo', name:'Camisa Jean - Azul Índigo', category:'camisas-jean',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de jean en azul índigo. Resistente y fácil de combinar para el día a día.',
    images:[
      '/images/jean/original/jean-azul-indigo.jpg',
    TABLA,
    ],
  },
  {
    id:'jean-azul-medio', name:'Camisa Jean - Azul Medio', category:'camisas-jean',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de jean en azul medio. Resistente y fácil de combinar para el día a día.',
    images:[
      '/images/jean/original/jean-azul-medio.jpg',
    TABLA,
    ],
  },
  {
    id:'jean-azul-oscuro', name:'Camisa Jean - Azul Oscuro', category:'camisas-jean',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de jean en azul oscuro. Resistente y fácil de combinar para el día a día.',
    images:[
      '/images/jean/modelo/jean-azul-oscuro-1.jpg',
      '/images/jean/original/jean-azul-oscuro.jpg',
    TABLA,
    ],
  },
  {
    id:'jean-negro', name:'Camisa Jean - Negro', category:'camisas-jean',
    priceBySize: PRICE_CONSULTAR,
    description:'Camisa de jean en negro. Resistente y fácil de combinar para el día a día.',
    images:[
      '/images/jean/modelo/jean-negro-3.jpg',
    TABLA,
    ],
  },
];
