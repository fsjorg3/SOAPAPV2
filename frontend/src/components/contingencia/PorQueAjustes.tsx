import { Box, Typography } from '@mui/material';
import { PORQUE } from '../../config/contingencia';
import TextoEnriquecido from '../tramites/TextoEnriquecido';
import DiagramaRedistribucion from './DiagramaRedistribucion';
import { CONTINGENCIA, pastillaTituloSx } from './estilo';

const parrafoSx = { color: CONTINGENCIA.carbon, fontSize: { xs: '1rem', md: '1.05rem' }, lineHeight: 1.65 } as const;

export default function PorQueAjustes() {
  return (
    <Box component="section" aria-labelledby="porque-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="porque-titulo" component="h2" sx={pastillaTituloSx}>
          ¿Por qué hay ajustes en el servicio?
        </Typography>
      </Box>
      <Typography sx={{ ...parrafoSx, mt: 3, mx: 'auto', maxWidth: 820 }}>
        <TextoEnriquecido texto={PORQUE.causa} />
      </Typography>

      <DiagramaRedistribucion />

      <Box sx={{ mt: 3, mx: 'auto', maxWidth: 820, pl: 2.5, borderLeft: `4px solid ${CONTINGENCIA.guinda}` }}>
        <Typography component="h3" sx={{ fontWeight: 800, fontSize: '1.2rem', lineHeight: 1.3, color: CONTINGENCIA.guinda }}>
          {PORQUE.redTitulo}
        </Typography>
        <Typography sx={{ ...parrafoSx, mt: 1 }}>
          <TextoEnriquecido texto={PORQUE.red} />
        </Typography>
        <Typography sx={{ ...parrafoSx, mt: 1.5 }}>
          <TextoEnriquecido texto={PORQUE.normalizacion} />
        </Typography>
      </Box>
    </Box>
  );
}
