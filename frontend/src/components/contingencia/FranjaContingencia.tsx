import { Box } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import { Link } from 'react-router';
import { RUTA_CONTINGENCIA } from '../../config/contingencia/enlaces';
import { anchoContenidoSx } from '../../theme/institutional-flat-system';
import { CONTINGENCIA } from './estilo';

// Aviso breve bajo la navbar para quien no entra por Inicio. Toda la franja es un solo enlace.
// Se enciende o apaga junto con el aviso de Inicio: "avisoContingencia" en public/sitio-config.json.
export default function FranjaContingencia() {
  return (
    <Box component="aside" aria-label="Aviso de contingencia hídrica" sx={(theme) => ({ ...anchoContenidoSx(theme), mx: 'auto', mt: 1.5 })}>
      <Box
        component={Link}
        to={RUTA_CONTINGENCIA}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: { xs: 2, md: 3 },
          py: 1.25,
          borderRadius: '12px',
          backgroundColor: CONTINGENCIA.guinda,
          color: CONTINGENCIA.blanco,
          fontSize: { xs: '0.875rem', md: '0.95rem' },
          lineHeight: 1.4,
          textDecoration: 'none',
          '&:hover': { backgroundColor: CONTINGENCIA.guindaOsc },
        }}
      >
        <WaterDropIcon aria-hidden="true" sx={{ flexShrink: 0, fontSize: '1.4rem', color: CONTINGENCIA.amarillo }} />
        <Box
          component="span"
          // En móvil todo corre en el mismo párrafo para ocupar menos alto.
          sx={{ flex: 1, minWidth: 0, display: { xs: 'block', md: 'flex' }, justifyContent: 'space-between', columnGap: 3 }}
        >
          <span>
            <Box component="strong" sx={{ fontWeight: 800, color: CONTINGENCIA.amarillo }}>Contingencia hídrica:</Box>
            {' consulta si tu colonia tiene ajustes en el servicio. '}
          </span>
          <Box component="span" sx={{ fontWeight: 700, whiteSpace: 'nowrap', color: CONTINGENCIA.amarillo }}>
            Ver información
            <ArrowForwardIcon aria-hidden="true" sx={{ ml: 0.5, fontSize: '1.15rem', verticalAlign: 'text-bottom' }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
