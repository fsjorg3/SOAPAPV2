import { Box, Typography } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { CIFRAS } from '../../config/contingencia';
import { CONTINGENCIA } from './estilo';

export default function CifrasContingencia() {
  return (
    <Box component="section" aria-labelledby="cifras-titulo">
      <Typography id="cifras-titulo" component="h2" sx={visuallyHidden}>
        La contingencia en cifras
      </Typography>
      <Box
        component="ul"
        sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 1.5, md: 2 } }}
      >
        {CIFRAS.map(({ valor, texto }) => (
          <Box
            component="li"
            key={texto}
            sx={{ borderRadius: '18px', backgroundColor: CONTINGENCIA.guinda, color: CONTINGENCIA.blanco, px: { xs: 1.25, sm: 2 }, py: { xs: 2, md: 2.5 }, textAlign: 'center' }}
          >
            <Box component="strong" sx={{ display: 'block', color: CONTINGENCIA.amarillo, fontWeight: 900, fontSize: 'clamp(1.25rem, 5.2vw, 2rem)', lineHeight: 1.1 }}>
              {valor}
            </Box>
            <Box component="span" sx={{ display: 'block', mt: 0.75, fontWeight: 600, fontSize: { xs: '.875rem', md: '.95rem' }, lineHeight: 1.35 }}>
              {texto}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
