import { Box, Typography } from '@mui/material';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import BlockIcon from '@mui/icons-material/Block';
import LocalDrinkIcon from '@mui/icons-material/LocalDrink';
import PlumbingIcon from '@mui/icons-material/Plumbing';
import { Link } from 'react-router';
import { CONSEJOS } from '../../config/contingencia';
import { CONTINGENCIA, pastillaTituloSx } from './estilo';

const ICONOS = { consumo: LocalDrinkIcon, reutilizar: AutorenewIcon, evitar: BlockIcon, fuga: PlumbingIcon };

export default function ConsejosUso() {
  return (
    <Box component="section" aria-labelledby="consejos-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="consejos-titulo" component="h2" sx={pastillaTituloSx}>
          Cuida el agua disponible
        </Typography>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 3, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        {CONSEJOS.map((consejo) => {
          const Icono = ICONOS[consejo.icono];
          return (
            <Box
              component="li"
              key={consejo.icono}
              sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, alignItems: { xs: 'center', md: 'flex-start' }, gap: 1.5, p: 2, borderRadius: '18px', border: `1px solid ${CONTINGENCIA.linea}`, backgroundColor: CONTINGENCIA.blanco, color: CONTINGENCIA.carbon, fontWeight: 600, lineHeight: 1.45 }}
            >
              <Icono aria-hidden="true" sx={{ flexShrink: 0, fontSize: '2rem', color: CONTINGENCIA.guinda }} />
              <Box sx={{ minWidth: 0 }}>
                {consejo.texto}
                {'enlace' in consejo && (
                  <Box component={Link} to={consejo.enlace.ruta} sx={{ display: 'block', mt: 0.5, color: CONTINGENCIA.guinda, fontWeight: 700 }}>
                    {consejo.enlace.texto}
                  </Box>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
