export const TIENDA = {
  nombre: "PUNTA_DROPS",
  subtitulo: "DROP 01 · CONJUNTOS EXCLUSIVOS",
  bannerAnuncio: "STOCK LIMITADO · ENVÍOS A TODO EL PAÍS Y RETIRO EN PUNTA ALTA",
  whatsapp: "5491162745156",
  mediosPago: {
    aliasBanco: "bitjoy1",
    titularBanco: "Facundo Ballesteros (Banco Provincia)",
    paypal: "https://www.paypal.com/paypalme/unpibesinfuturo",
  },
  envioGratisDesde: 120000,
  cuotasSinInteres: 3,
  pasosCompra: [
    {
      numero: "1",
      titulo: "Elegí tu conjunto",
      descripcion: "Seleccioná el modelo, tu talle y el punto de retiro o envío.",
    },
    {
      numero: "2",
      titulo: "Finalizá la compra",
      descripcion: "Confirmá tu pedido en el carrito y transferí por Banco Provincia o PayPal.",
    },
    {
      numero: "3",
      titulo: "Retirá o recibí tu drop",
      descripcion: "Retirá sin cargo en Punta Alta o recibilo por correo.",
    },
  ],
  puntosRetiro: [
    { fecha: "DISPONIBLE", lugar: "Centro · Punta Alta", detalle: "Punto de entrega" },
    { fecha: "ENVÍOS", lugar: "Todo el país", detalle: "Correo Argentino / Andreani" },
  ],
    redes: {
    instagramUsuario: "punta_drops",
    telefonoVisible: "+54 9 11 6274-5156",
  },
    resenas: [
    "Excelente calidad de tela, súper pesada y abrigada. El calce baggy queda impecable.",
    "Me llegó por Andreani al toque. Las terminaciones y el bordado 3D son de otro nivel.",
    "Retiré en el centro el mismo día. La calidad de los productos es excelente, 100% recomendable.",
    "Compré el conjunto Studio Club y la calidad de la estampa y el algodón es un 10.",
    "Tremenda facha los conjuntos, no se achican ni pierden color al lavarlos. Vuelvo a comprar seguro.",
    "Atención de diez por WhatsApp y la ropa supera las fotos. Calidad premium de verdad.",
    "El conjunto negro es una locura, re abrigado para el invierno y el corte oversize va perfecto.",
    "Muy buena onda para coordinar el punto de entrega en Punta Alta. 5 estrellas totales.",
    "Pedí con envío a Bahía y llegó al día siguiente. La calidad del bordado es increíble.",
    "Nada que envidiarle a marcas importadas, el gramaje de la tela se nota apenas lo agarrás.",
    "Ya es el segundo conjunto que compro en PUNTA_DROPS y siempre cumplen con todo.",
    "Súper cómodos y facheros para salir, el talle L tiene el calce holgado exacto que buscaba.",
    "Excelente relación precio-calidad, se nota que cuidan cada detalle de la prenda.",
    "Me encantó el conjunto LA, el relieve del bordado es tremendo. Súper recomendable.",
    "Rápida respuesta por WhatsApp y entrega sin vueltas. Volveré a comprar en el próximo drop.",
    "La mejor pilcha urbana de la zona, todos me preguntaron dónde compré el conjunto.",
    "Calidad 10/10, costuras reforzadas y tela que no se deforma. Muy conforme con la compra.",
    "Todo impecable desde que hice el pedido hasta que retiré en el centro.",
  ].flatMap((texto, idx) => [
    { cliente: ["Mateo G.", "Lucas R.", "Valentín M.", "Thiago S.", "Franco D.", "Agustín P.", "Bautista L.", "Joaquín C.", "Santino V.", "Nicolás F.", "Tomás B.", "Ignacio H.", "Ramiro T.", "Facundo O.", "Lautaro E.", "Benjamín K.", "Julián A.", "Enzo M."][idx] + " · Punta Alta", texto, estrellas: 5 },
    { cliente: ["Martín S.", "Bruno G.", "Dylan R.", "Kevin P.", "Nahuel C.", "Gonzalo M.", "Ezequiel L.", "Tobías D.", "Matías V.", "Leandro F.", "Cristian B.", "Rodrigo H.", "Alan T.", "Federico O.", "Maximiliano E.", "Gabriel K.", "Sebastián A.", "Patricio M."][idx] + " · Bahía Blanca", texto, estrellas: 5 },
    { cliente: ["Alejo G.", "Ian R.", "Tiziano M.", "Gael S.", "Ciro D.", "Luca P.", "Simón L.", "Dante C.", "Elías V.", "Pedro F.", "Juan B.", "Luka H.", "Marco T.", "Noah O.", "Axel E.", "Uriel K.", "Teo A.", "Mirko M."][idx] + " · Envío Nacional", texto, estrellas: 5 },
  ]),
};


export interface Producto {
  id: string;
  nombre: string;
  categoria: "CONJUNTO";
  precio: number;
  precioAnterior?: number;
  stock: number;
  talles: string[];
  opcionesEntrega: string[];
  imagenes: string[];
}

export const PRODUCTOS: Producto[] = [
  {
    id: "conjunto-01",
    nombre: "Conjunto moderno de sudadera con capucha para hombre, sudadera con capucha de estampado individual y pantalones deportivos casuales, corte holgado, tejido cómodo, a la moda y versátil, adecuado para uso en otoño/invierno, regalo de vacaciones ideal para tirar facha y estilo en el Bouler, Parque, Centro y Bahia 😮‍💨",
    categoria: "CONJUNTO",
    precio: 170000,
    precioAnterior: 250000,
    stock: 1,
    talles: ["L"],
    opcionesEntrega: [
      "Retiro · Centro Punta Alta",
      "Envío · Correo Argentino",
      "Envío · Andreani",
    ],
    imagenes: [
      "/ropa/asd.avif",
      "/ropa/asd2.avif",
      "/ropa/asd5.avif",
      "/ropa/asd3.avif",
      "/ropa/asd4.avif",
    ],
  },
  {
    id: "conjunto-02",
    nombre: "Conjunto de dos piezas de camiseta y pantalones cortos con estampado de retrato y bocetos retro de estilo urbano, estilo influencer adolescente, ropa deportiva, baggy hombre, verano ideal para tirar facha y estilo en el Bouler, Parque, Centro y Bahia",
    categoria: "CONJUNTO",
    precio: 65000,
    precioAnterior: 95000,
    stock: 1,
    talles: ["L"],
    opcionesEntrega: [
      "Retiro · Centro Punta Alta",
      "Envío · Correo Argentino",
      "Envío · Andreani",
    ],
    imagenes: [
      "/ropa/re.avif",
    ],
  },
  {
    id: "conjunto-03",
    nombre: "Pantalones cortos de doble cintura para hombre Street LA con bordado 3D, bordado de toalla 3D, festival de música al aire libre, salida diaria, reunión de amigos, regalo para novio, esposo, regalo de aniversario, conjunto de camisetas ideal para tirar facha y estilo en el Bouler, Parque, Centro y Bahia 😮‍💨",
    categoria: "CONJUNTO",
    precio: 120000,
    precioAnterior: 180000,
    stock: 1,
    talles: ["L"],
    opcionesEntrega: [
      "Retiro · Centro Punta Alta",
      "Envío · Correo Argentino",
      "Envío · Andreani",
    ],
    imagenes: [
      "/ropa/c4.avif",
      "/ropa/c6.avif",
      "/ropa/et5.avif",
      "/ropa/c1.avif",
      "/ropa/et4.avif",
      "/ropa/et6.avif",
    ],
  },
  {
    id: "conjunto-04",
    nombre: "Conjunto de camiseta casual con estampado de letras y pantalones capri para hombre, pantalones cortos grises de verano, conjunto de 2 piezas de pantalones capri holgados de manga corta y hombros caídos para hombre, conjunto estampado ideal para tirar facha y estilo en el Bouler, Parque, Centro y Bahia 😮‍💨",
    categoria: "CONJUNTO",
    precio: 99999,
    precioAnterior: 160000,
    stock: 1,
    talles: ["L"],
    opcionesEntrega: [
      "Retiro · Centro Punta Alta",
      "Envío · Correo Argentino",
      "Envío · Andreani",
    ],
    imagenes: [
      "/ropa/etc56.avif",
      "/ropa/ettte23.avif",
      "/ropa/et1.avif",
      "/ropa/ett3.avif",
      "/ropa/et4.avif",
      "/ropa/et6.avif",
    ],
  },
];
