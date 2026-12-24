// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  // === 3 productos nuevos (Semana 8/9) ===
  {
    id: 7,
    nombre: "Canasta de mimbre",
    categoria: "Decoración",   // ← categoría NUEVA
    precio: 18.5,
    imagen: "/img/bolso.svg",
    descripcion: "Canasta tejida a mano, ideal para organizar o decorar.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Collar de chaquira",
    categoria: "Joyería",
    precio: 15.0,
    imagen: "/img/aretes.svg",
    descripcion: "Collar artesanal con chaquiras de colores del Austro.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Poncho de lana",
    categoria: "Textiles",
    precio: 55.0,
    imagen: "/img/poncho.svg",
    descripcion: "Poncho de lana gruesa, cálido y tradicional de la sierra.",
    destacado: false,
  },
  // === 2 productos nuevos (Semana 10) ===
  {
    id: 10,
    nombre: "Cinta tejida",
    categoria: "Textiles",
    precio: 12.0,
    imagen: "/img/poncho.svg",
    descripcion: "Cinta tejida a mano con hilos de colores del Austro.",
    destacado: false,
  },
  {
    id: 11,
    nombre: "Plato decorativo",
    categoria: "Cerámica",
    precio: 20.0,
    imagen: "/img/jarron.svg",
    descripcion: "Plato de cerámica pintado a mano con motivos tradicionales.",
    destacado: false,
  },
];

// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" → "ceramica" · "Joyería" → "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" → "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];