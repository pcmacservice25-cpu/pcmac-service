/* ============================================================
   PC Mac Service — Datos editables
   Cambia aquí los precios y los repuestos.
   Para mostrar un precio:   price: 250000
   Para mostrar "Consultar": price: null
   ============================================================ */

const SITE = {
  name: "PC Mac Service",
  phoneDisplay: "312 848 3775",
  phoneIntl: "573128483775",
  address: "Cra. 48 #37 Sur-54, Zona 8, Envigado, Antioquia",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cra.+48+%2337+Sur-54%2C+Envigado%2C+Antioquia",
  instagram: "https://www.instagram.com/pcmac.service/",
  email: "pcmacservice25@gmail.com",
  hours: "Lun–Vie 9am–6pm · Sáb 9am–1pm",
  city: "Envigado · Medellín"
};

const CATALOG = [
  {
    id: "macbook",
    label: "MacBook",
    items: [
      { name: 'Pantalla MacBook Air 13"', note: "M1 / M2 / Intel · repuesto completo", price: null },
      { name: 'Pantalla MacBook Pro 13"', note: "M1 / M2 / Intel · según año", price: null },
      { name: 'Pantalla MacBook Pro 14" / 16"', note: "M1 Pro / Max · M2 / M3", price: null },
      { name: 'Batería MacBook Air 13"', note: "M1 / M2 / Intel · instalación incluida", price: null },
      { name: 'Batería MacBook Pro 13"', note: "M1 / M2 / Intel · instalación incluida", price: null },
      { name: "Teclado MacBook Pro / Air", note: "Según modelo y año", price: null },
      { name: "Trackpad MacBook Pro", note: "Según modelo y año", price: null },
      { name: "SSD NVMe para MacBook", note: "Capacidad a elección · según modelo", price: null },
      { name: "Ventilador / flex / bisagras", note: "Repuestos según diagnóstico", price: null }
    ]
  },
  {
    id: "imac",
    label: "iMac",
    items: [
      { name: 'Pantalla iMac 21.5"', note: "Según año y modelo", price: null },
      { name: 'Pantalla iMac 24"', note: "M1 · según modelo", price: null },
      { name: "SSD para iMac", note: "Capacidad a elección · instalación incluida", price: null },
      { name: "RAM para iMac", note: "Según modelo y capacidad máxima", price: null },
      { name: "Fuente de poder iMac", note: "Según modelo", price: null },
      { name: "Ventilador iMac", note: "Según modelo", price: null }
    ]
  },
  {
    id: "macmini",
    label: "Mac mini",
    items: [
      { name: "SSD para Mac mini", note: "Capacidad a elección · instalación incluida", price: null },
      { name: "RAM para Mac mini", note: "Según modelo y capacidad máxima", price: null },
      { name: "Fuente de poder Mac mini", note: "Según modelo", price: null },
      { name: "Ventilador Mac mini", note: "Según modelo", price: null },
      { name: "Puerto / flex de alimentación", note: "Según diagnóstico", price: null }
    ]
  },
  {
    id: "iphone",
    label: "iPhone",
    items: [
      { name: "Pantalla iPhone 11 / 12 / 13", note: "Repuesto de calidad · instalación incluida", price: null },
      { name: "Pantalla iPhone 14 / 15", note: "Repuesto de calidad · instalación incluida", price: null },
      { name: "Batería iPhone 11 / 12 / 13 / 14", note: "Capacidad real · instalación incluida", price: null },
      { name: "Cámara trasera / delantera", note: "Según modelo", price: null },
      { name: "Puerto de carga", note: "Según modelo", price: null },
      { name: "Tapa trasera / vidrio", note: "Según modelo", price: null }
    ]
  },
  {
    id: "ipad",
    label: "iPad",
    items: [
      { name: "Pantalla iPad 9 / 10", note: "Repuesto completo · instalación incluida", price: null },
      { name: "Pantalla iPad Air / Pro", note: "Según modelo y tamaño", price: null },
      { name: "Batería iPad", note: "Según modelo", price: null },
      { name: "Puerto de carga iPad", note: "Según modelo", price: null },
      { name: "Digitalizador / vidrio", note: "Según modelo", price: null }
    ]
  },
  {
    id: "accesorios",
    label: "Accesorios",
    items: [
      { name: "Cargador USB-C 20W / 30W", note: "Original y compatible · garantía", price: null },
      { name: "Cargador MagSafe / USB-C 67W / 96W", note: "Para MacBook · garantía", price: null },
      { name: "Cable USB-C a Lightning / USB-C", note: "Carga y datos · varias medidas", price: null },
      { name: "Hub USB-C / adaptador", note: "HDMI, USB, SD · según necesidad", price: null },
      { name: "Mouse / teclado", note: "Apple y compatibles", price: null },
      { name: "Fundas / protectores", note: "MacBook, iPhone, iPad", price: null }
    ]
  }
];
