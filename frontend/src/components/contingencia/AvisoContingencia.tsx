import { Box, Button, Typography } from '@mui/material';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link } from 'react-router';
import { RUTA_CONTINGENCIA, URL_WHATSAPP_PIPAS } from '../../config/contingencia/enlaces';
import { botonSx, CONTINGENCIA } from './estilo';

// Franja de Inicio. Se enciende o apaga con "avisoContingencia" en public/sitio-config.json.
export default function AvisoContingencia() {
  return (
    <Box
      component="section"
      aria-labelledby="aviso-contingencia"
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'center' },
        gap: { xs: 2, md: 3 },
        px: { xs: 2.5, md: 4 },
        py: { xs: 2.5, md: 3 },
        mb: { xs: 5, md: 7 },
        borderRadius: '18px',
        backgroundColor: CONTINGENCIA.guinda,
        color: CONTINGENCIA.blanco,
      }}
    >
      <WaterDropIcon aria-hidden="true" sx={{ display: { xs: 'none', md: 'block' }, fontSize: '3rem', color: CONTINGENCIA.amarillo }} />
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography id="aviso-contingencia" component="h2" sx={{ fontWeight: 800, fontSize: '1.4rem', lineHeight: 1.25, color: CONTINGENCIA.amarillo }}>
          Contingencia hídrica
        </Typography>
        <Typography sx={{ mt: 0.5, lineHeight: 1.5 }}>
          Consulta si tu colonia tiene ajustes en el servicio de agua y cómo solicitar una pipa.
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5 }}>
        <Button component={Link} to={RUTA_CONTINGENCIA} sx={botonSx('amarillo')}>
          Consultar mi colonia
        </Button>
        <Button href={URL_WHATSAPP_PIPAS} target="_blank" rel="noopener noreferrer" startIcon={<WhatsAppIcon />} sx={botonSx('contornoClaro')}>
          Solicitar pipa
        </Button>
      </Box>
    </Box>
  );
}
