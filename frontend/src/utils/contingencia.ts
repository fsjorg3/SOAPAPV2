// Utilidades de /contingencia-hidrica. Sin dependencias de React: se prueban con node --test.
import { COLONIAS_CON_AJUSTE, COLONIAS_DIRECTAS } from '../config/contingencia/colonias.ts';
import type { TipoAjuste } from '../config/contingencia/colonias.ts';

export type TipoColonia = 'directa' | TipoAjuste;

export interface ColoniaListada {
  id: string;
  nombre: string;
  tipo: TipoColonia;
  // Qué cambia en la colonia, en una frase.
  detalle: string;
}

export const ETIQUETAS: Record<TipoColonia, string> = {
  directa: 'Afectación directa',
  presion: 'Menor presión',
  menos1: '1 día menos',
  menos2: '2 días menos',
  menos3: '3 o más días menos',
  nocturna: 'Suspensión nocturna',
};

const dias = (n: number) => `${n} ${n === 1 ? 'día' : 'días'}`;

export const COLONIAS: ColoniaListada[] = [
  ...COLONIAS_DIRECTAS.map(({ nombre, familias }) => ({
    id: `directa-${nombre}`,
    nombre,
    tipo: 'directa' as const,
    detalle: `${familias.toLocaleString('es-MX')} familias afectadas`,
  })),
  ...COLONIAS_CON_AJUSTE.map(({ nombre, ajuste, diasNormal, diasContingencia }) => ({
    id: `ajuste-${nombre}`,
    nombre,
    tipo: ajuste,
    detalle:
      diasContingencia === null
        ? 'Servicio de día; se suspende de 22:00 a 06:00'
        : diasContingencia === diasNormal
          ? `Conserva ${dias(diasNormal)} de servicio, con menor presión`
          : `De ${diasNormal} a ${dias(diasContingencia)} de servicio`,
  })),
];

export function contarPorTipo(tipo: TipoColonia): number {
  return COLONIAS.filter((colonia) => colonia.tipo === tipo).length;
}

// "Cármen, El" → "carmen el": sin acentos, signos ni mayúsculas.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const ordenar = (texto: string) => texto.split(' ').sort().join(' ');

// 0 = mismo nombre (en cualquier orden), 1 = empieza igual, 2 = contiene las palabras.
function relevancia(nombre: string, consulta: string): number {
  if (ordenar(nombre) === ordenar(consulta)) return 0;
  return nombre.startsWith(consulta) ? 1 : 2;
}

// Cada palabra buscada debe aparecer en el nombre, sin importar el orden:
// los listados escriben el artículo al final ("CARMEN, EL").
export function buscarColonias(consulta: string, tipo: TipoColonia | 'todas' = 'todas'): ColoniaListada[] {
  const candidatas = tipo === 'todas' ? COLONIAS : COLONIAS.filter((colonia) => colonia.tipo === tipo);
  const texto = normalizar(consulta);
  if (!texto) return candidatas;

  const palabras = texto.split(' ');
  return candidatas
    .map((colonia) => ({ colonia, nombre: normalizar(colonia.nombre) }))
    .filter(({ nombre }) => palabras.every((palabra) => nombre.includes(palabra)))
    .sort((a, b) => relevancia(a.nombre, texto) - relevancia(b.nombre, texto))
    .map(({ colonia }) => colonia);
}
