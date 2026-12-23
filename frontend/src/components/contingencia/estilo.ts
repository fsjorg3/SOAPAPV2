// Estilo de las láminas "Plan de Contingencia" (Comunicación Social, 21 de diciembre de 2026).
// Paleta propia de esta sección: no se mezcla con el tema para no alterar el resto del sitio.
// El amarillo solo se usa sobre guinda o como fondo; sobre blanco no tiene contraste suficiente para texto.
import type { SxProps, Theme } from '@mui/material/styles';

export const CONTINGENCIA = {
  guinda: '#840321',
  guindaOsc: '#61112E',
  amarillo: '#FCC506',
  papel: '#FBFAF7',
  papelOsc: '#F1EFEA',
  blanco: '#FFFFFF',
  carbon: '#3B3938',
  gris: '#5F5B59',
  sombraGlobo: '#9A9694',
  linea: '#DDD8D2',
  anchoMaximo: 1120,
} as const;

// Deja libre la navbar fija al llegar con un enlace interno.
export const anclaSx = { scrollMarginTop: { xs: 96, md: 112 } } satisfies SxProps<Theme>;

// Título de sección en pastilla guinda.
export const pastillaTituloSx = {
  display: 'inline-block',
  m: 0,
  px: { xs: 2.5, sm: 4 },
  py: 1,
  borderRadius: '18px',
  backgroundColor: CONTINGENCIA.guinda,
  color: CONTINGENCIA.blanco,
  fontWeight: 800,
  fontSize: 'clamp(1.35rem, 3.6vw, 2.1rem)',
  lineHeight: 1.2,
  textAlign: 'center',
  textTransform: 'uppercase',
} satisfies SxProps<Theme>;

type VarianteBoton = 'guinda' | 'contorno' | 'amarillo' | 'contornoClaro';

const COLORES_BOTON: Record<VarianteBoton, { fondo: string; texto: string; borde: string; hover: string }> = {
  guinda: { fondo: CONTINGENCIA.guinda, texto: CONTINGENCIA.blanco, borde: CONTINGENCIA.guinda, hover: CONTINGENCIA.guindaOsc },
  contorno: { fondo: 'transparent', texto: CONTINGENCIA.guinda, borde: CONTINGENCIA.guinda, hover: '#F6E8EB' },
  amarillo: { fondo: CONTINGENCIA.amarillo, texto: '#2B000F', borde: CONTINGENCIA.amarillo, hover: '#FFD84A' },
  contornoClaro: { fondo: 'transparent', texto: CONTINGENCIA.blanco, borde: CONTINGENCIA.blanco, hover: 'rgba(255,255,255,.14)' },
};

export const botonSx = (variante: VarianteBoton) => {
  const { fondo, texto, borde, hover } = COLORES_BOTON[variante];
  return {
    px: 2.5,
    py: 1.1,
    borderRadius: '999px',
    border: `2px solid ${borde}`,
    backgroundColor: fondo,
    color: texto,
    fontWeight: 700,
    fontSize: '1rem',
    lineHeight: 1.4,
    letterSpacing: 0,
    textAlign: 'center',
    '&:hover': { backgroundColor: hover, border: `2px solid ${borde}`, color: texto },
  } satisfies SxProps<Theme>;
};
