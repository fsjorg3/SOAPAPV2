import { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { DIAGRAMA } from '../../config/contingencia';
import type { NodoDiagrama } from '../../config/contingencia';
import TextoEnriquecido from '../tramites/TextoEnriquecido';
import { botonSx, CONTINGENCIA } from './estilo';

// Hecho con HTML y no con SVG para que el texto se ajuste y crezca con la opción de texto grande.
// En móvil los dos orígenes van lado a lado: así cada uno llega a la red por su propia línea.
const AREAS = {
  xs: '"pozos ceden" "f1 f2" "red red" "f3 f3" "directas directas" ". ." "pipas pipas" "f4 f4" "esenciales esenciales"',
  md: '"pozos f1 red f3 directas" "ceden f2 red f3 directas" "pipas f4 f4 f4 esenciales"',
};

const bajar = keyframes({ to: { backgroundPosition: '0 18px' } });
const avanzar = keyframes({ to: { backgroundPosition: '18px 0' } });

const guiones = (direccion: string, color: string) => `repeating-linear-gradient(${direccion}, ${color} 0 10px, transparent 10px 18px)`;

function Flujo({ area, activo = true, animado = false }: { area: string; activo?: boolean; animado?: boolean }) {
  const color = activo ? CONTINGENCIA.amarillo : CONTINGENCIA.sombraGlobo;
  return (
    <Box aria-hidden="true" sx={{ gridArea: area, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'center' }}>
      <Box
        sx={{
          flex: { xs: '0 0 30px', md: '1 1 auto' },
          width: { xs: 8, md: 'auto' },
          height: { xs: 30, md: 8 },
          backgroundColor: activo ? CONTINGENCIA.guinda : 'transparent',
          backgroundImage: { xs: guiones('to bottom', color), md: guiones('to right', color) },
          backgroundSize: { xs: '100% 18px', md: '18px 100%' },
          animation: animado ? { xs: `${bajar} 1s linear infinite`, md: `${avanzar} 1s linear infinite` } : 'none',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />
      {/* Punta de flecha: solo donde sí corre agua */}
      {activo && (
        <Box
          sx={{
            width: { xs: 20, md: 12 },
            height: { xs: 12, md: 20 },
            backgroundColor: CONTINGENCIA.guinda,
            clipPath: { xs: 'polygon(0 0, 100% 0, 50% 100%)', md: 'polygon(0 0, 100% 50%, 0 100%)' },
          }}
        />
      )}
    </Box>
  );
}

const VARIANTES = {
  apagado: { fondo: CONTINGENCIA.papelOsc, texto: CONTINGENCIA.carbon, acento: CONTINGENCIA.carbon, borde: `2px dashed ${CONTINGENCIA.sombraGlobo}` },
  guinda: { fondo: CONTINGENCIA.guinda, texto: CONTINGENCIA.blanco, acento: CONTINGENCIA.amarillo, borde: `2px solid ${CONTINGENCIA.guinda}` },
  oscuro: { fondo: CONTINGENCIA.guindaOsc, texto: CONTINGENCIA.blanco, acento: CONTINGENCIA.amarillo, borde: `2px solid ${CONTINGENCIA.guindaOsc}` },
  claro: { fondo: CONTINGENCIA.blanco, texto: CONTINGENCIA.carbon, acento: CONTINGENCIA.guinda, borde: `2px solid ${CONTINGENCIA.guinda}` },
};

function Nodo({ id, variante }: { id: keyof typeof DIAGRAMA; variante: keyof typeof VARIANTES }) {
  const { estado, titulo, lineas }: NodoDiagrama = DIAGRAMA[id];
  const { fondo, texto, acento, borde } = VARIANTES[variante];
  return (
    <Box
      sx={{
        gridArea: id,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        // En móvil se separa de la red: las pipas son otro recorrido.
        mt: { xs: id === 'pipas' ? 2 : 0, md: 0 },
        px: { xs: 1, sm: 2 },
        py: 2,
        borderRadius: '14px',
        border: borde,
        backgroundColor: fondo,
        color: texto,
        textAlign: 'center',
        overflowWrap: 'break-word',
        hyphens: 'auto',
        '& strong': { color: acento, fontWeight: 800 },
      }}
    >
      {estado && <Box component="span" sx={{ fontSize: '.8rem', fontWeight: 700, color: acento }}>{estado}</Box>}
      <Box component="strong" sx={{ display: 'block', fontSize: { xs: '.95rem', sm: '1.05rem' }, lineHeight: 1.25 }}>{titulo}</Box>
      {lineas.map((linea) => (
        <Box component="span" key={linea} sx={{ display: 'block', mt: 0.75, fontSize: '.9rem', lineHeight: 1.4 }}>
          <TextoEnriquecido texto={linea} />
        </Box>
      ))}
    </Box>
  );
}

// Fuera de la página: lo reemplaza el video de PorQueAjustes. Se conserva como base de su guion.
export default function DiagramaRedistribucion() {
  const [animado, setAnimado] = useState(true);

  return (
    <Box
      component="figure"
      aria-labelledby="diagrama-titulo"
      sx={{ m: 0, mt: 3, px: { xs: 2, sm: 3, md: 4 }, py: { xs: 2.5, md: 3.5 }, borderRadius: '18px', border: `1px solid ${CONTINGENCIA.linea}`, backgroundColor: CONTINGENCIA.papel }}
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, mb: 2.5 }}>
        <Typography id="diagrama-titulo" component="figcaption" sx={{ fontWeight: 800, fontSize: '1.2rem', lineHeight: 1.3, color: CONTINGENCIA.guinda }}>
          Cómo se redistribuye el agua
        </Typography>
        {/* Sin movimiento no hay nada que pausar */}
        <Button
          onClick={() => setAnimado(!animado)}
          startIcon={animado ? <PauseIcon /> : <PlayArrowIcon />}
          sx={{ ...botonSx('contorno'), px: 1.75, py: 0.4, fontSize: '.875rem', '@media (prefers-reduced-motion: reduce)': { display: 'none' } }}
        >
          {animado ? 'Pausar animación' : 'Reanudar animación'}
        </Button>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateAreas: AREAS,
          gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'minmax(0, 1.15fr) 56px minmax(0, 1fr) 56px minmax(0, 1.15fr)' },
          columnGap: { xs: 1.5, md: 0.75 },
          rowGap: { xs: 0.75, md: 2.5 },
        }}
      >
        <Nodo id="pozos" variante="apagado" />
        <Flujo area="f1" activo={false} />
        <Nodo id="ceden" variante="oscuro" />
        <Flujo area="f2" animado={animado} />
        <Nodo id="red" variante="guinda" />
        <Flujo area="f3" animado={animado} />
        <Nodo id="directas" variante="claro" />
        <Nodo id="pipas" variante="oscuro" />
        <Flujo area="f4" animado={animado} />
        <Nodo id="esenciales" variante="claro" />
      </Box>
    </Box>
  );
}
