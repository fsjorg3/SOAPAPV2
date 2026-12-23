// Lo que usan el menú e Inicio. Aparte de index.ts para no cargar los listados de colonias en todo el sitio.
export const RUTA_CONTINGENCIA = '/contingencia-hidrica';

export const WHATSAPP_PIPAS = {
  // Con lada de país, como lo usa wa.me.
  numero: '522221209154',
  numeroVisible: '222 120 9154',
  // Mismo mensaje que abre el código QR publicado.
  mensaje: 'Hola, quiero solicitar una pipa de agua',
};

export const URL_WHATSAPP_PIPAS = `https://wa.me/${WHATSAPP_PIPAS.numero}?text=${encodeURIComponent(WHATSAPP_PIPAS.mensaje)}`;

// La franja va en todas las páginas menos Inicio (tiene su propio aviso) y la de contingencia.
export const llevaFranja = (pathname: string) => !['', RUTA_CONTINGENCIA].includes(pathname.replace(/\/+$/, ''));
