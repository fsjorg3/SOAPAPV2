import { Box, Button, Typography } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SearchIcon from '@mui/icons-material/Search';
import pipa from '../../assets/contingencia/pipa.webp';
import greca from '../../assets/contingencia/greca.webp';
import { ANCLA_COLONIAS, ANCLA_PIPA, INTRODUCCION } from '../../config/contingencia';
import { botonSx, CONTINGENCIA } from './estilo';

const lineaSx = { flex: '0 1 64px', height: 4, borderRadius: 2, backgroundColor: CONTINGENCIA.guinda } as const;

export default function HeroContingencia() {
  return (
    <Box component="header" sx={{ backgroundColor: CONTINGENCIA.papel, borderRadius: '18px', overflow: 'hidden', border: `1px solid ${CONTINGENCIA.linea}` }}>
      {/* Greca de las láminas: un motivo repetido */}
      <Box
        aria-hidden="true"
        sx={{ height: 31, backgroundImage: `url(${greca})`, backgroundSize: '27px 31px', backgroundRepeat: 'repeat-x', backgroundColor: CONTINGENCIA.blanco }}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
          alignItems: 'center',
          gap: { xs: 4, md: 5 },
          px: { xs: 2.5, sm: 4, md: 6 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ minWidth: 0, containerType: 'inline-size' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', md: 'flex-start' }, gap: 1.5, mb: 2 }}>
            <Box aria-hidden="true" sx={lineaSx} />
            <Typography component="p" sx={{ fontWeight: 700, fontSize: '1.15rem', color: CONTINGENCIA.carbon, whiteSpace: 'nowrap' }}>
              Plan de Contingencia
            </Typography>
            <Box aria-hidden="true" sx={lineaSx} />
          </Box>

          {/* Globo guinda con sombra gris desplazada */}
          <Box
            sx={{
              position: 'relative',
              ml: '10px',
              mb: 4.5,
              px: { xs: 2, sm: 3 },
              py: { xs: 2.5, sm: 3 },
              borderRadius: '26px',
              backgroundColor: CONTINGENCIA.guinda,
              boxShadow: `-10px -8px 0 ${CONTINGENCIA.sombraGlobo}`,
              '&::after': {
                content: '""',
                position: 'absolute',
                left: '18%',
                top: 'calc(100% - 1px)',
                borderStyle: 'solid',
                borderWidth: '20px 18px 0',
                borderColor: `${CONTINGENCIA.guinda} transparent transparent`,
              },
            }}
          >
            <Typography
              component="h1"
              sx={{
                m: 0,
                color: CONTINGENCIA.blanco,
                textAlign: 'center',
                textTransform: 'uppercase',
                fontWeight: 900,
                // "CONTINGENCIA" mide unas 8.6 veces la letra: se limita al ancho del globo para que
                // no se salga en móvil ni con la opción de texto grande.
                fontSize: 'min(3.3rem, calc((100cqi - 60px) / 8.6))',
                lineHeight: 1.05,
              }}
            >
              Contingencia hídrica
            </Typography>
          </Box>

          <Typography sx={{ color: CONTINGENCIA.carbon, fontWeight: 500, fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.6 }}>
            {INTRODUCCION}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
            <Button href={`#${ANCLA_PIPA}`} startIcon={<LocalShippingIcon />} sx={{ ...botonSx('guinda'), flex: { xs: '1 1 100%', sm: '0 0 auto' } }}>
              Solicitar una pipa
            </Button>
            <Button href={`#${ANCLA_COLONIAS}`} startIcon={<SearchIcon />} sx={{ ...botonSx('contorno'), flex: { xs: '1 1 100%', sm: '0 0 auto' } }}>
              Buscar mi colonia
            </Button>
          </Box>
        </Box>

        <Box
          component="img"
          src={pipa}
          width={685}
          height={337}
          alt="Pipa de agua del Plan de Contingencia con el mensaje: Nuestra prioridad es que el agua llegue a las familias."
          sx={{ display: 'block', width: '100%', height: 'auto', maxWidth: 560, mx: 'auto' }}
        />
      </Box>
    </Box>
  );
}
