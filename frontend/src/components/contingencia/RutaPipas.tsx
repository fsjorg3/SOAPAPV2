import { Box, Typography } from '@mui/material';
import PlaceIcon from '@mui/icons-material/Place';
import cholula from '../../assets/contingencia/hospital-cholula.webp';
import hospitalSur from '../../assets/contingencia/hospital-del-sur.webp';
import laMargarita from '../../assets/contingencia/hospital-la-margarita.webp';
import mateoRegil from '../../assets/contingencia/mateo-de-regil.webp';
import rafaelSerrano from '../../assets/contingencia/hospital-rafael-serrano.webp';
import { APOYO_ENTREGAS, JORNADAS, LEMA } from '../../config/contingencia';
import type { FotoEntrega } from '../../config/contingencia';
import { CONTINGENCIA, pastillaTituloSx } from './estilo';

const FOTOS: Record<FotoEntrega, string> = { cholula, hospitalSur, laMargarita, mateoRegil, rafaelSerrano };

// Fuera de la página de momento: se conserva para volver a colocarla en routes/contingencia-hidrica.tsx.
export default function RutaPipas() {
  return (
    <Box component="section" aria-labelledby="ruta-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="ruta-titulo" component="h2" sx={pastillaTituloSx}>
          Ruta de las pipas
        </Typography>
        <Typography sx={{ mt: 2, mx: 'auto', maxWidth: 760, color: CONTINGENCIA.carbon }}>{APOYO_ENTREGAS}</Typography>
      </Box>

      <Box component="ol" sx={{ listStyle: 'none', m: 0, mt: 4, p: 0 }}>
        {JORNADAS.map(({ fechaIso, fecha, grupos, fotos }) => (
          // Línea de ruta con un pin por jornada
          <Box component="li" key={fechaIso} sx={{ position: 'relative', ml: '18px', pl: { xs: 3.5, md: 5 }, pb: 5, borderLeft: `5px solid ${CONTINGENCIA.guinda}`, '&:last-of-type': { pb: 1 } }}>
            <Box aria-hidden="true" sx={{ position: 'absolute', left: '-24px', top: -6, width: 43, height: 43, borderRadius: '50%', display: 'grid', placeItems: 'center', backgroundColor: 'background.default' }}>
              <PlaceIcon sx={{ fontSize: 42, color: CONTINGENCIA.guinda }} />
            </Box>
            <Typography component="h3" sx={{ fontWeight: 800, fontSize: '1.4rem', color: CONTINGENCIA.guinda, lineHeight: 1.3 }}>
              <time dateTime={fechaIso}>{fecha}</time>
            </Typography>

            {grupos.map(({ titulo, lugares }) => (
              <Box key={titulo} sx={{ mt: 2 }}>
                <Typography component="h4" sx={{ fontWeight: 700, color: CONTINGENCIA.carbon }}>{titulo}</Typography>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {lugares.map((lugar) => (
                    <Box component="li" key={lugar} sx={{ px: 1.5, py: 0.5, borderRadius: '10px', backgroundColor: CONTINGENCIA.blanco, border: `1px solid ${CONTINGENCIA.linea}`, color: CONTINGENCIA.carbon, fontSize: '.9rem', fontWeight: 500 }}>
                      {lugar}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 2, mt: 2.5 }}>
              {fotos.map(({ id, lugar }) => (
                <Box component="figure" key={id} sx={{ m: 0 }}>
                  <Box component="img" src={FOTOS[id]} alt={`Entrega de agua con pipa: ${lugar}`} loading="lazy" sx={{ display: 'block', width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', borderRadius: '14px' }} />
                  <Box component="figcaption" sx={{ mt: 0.75, fontSize: '.875rem', fontWeight: 600, color: CONTINGENCIA.gris }}>{lugar}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>

      <Typography sx={{ mt: 3, px: 3, py: 2.5, borderRadius: '18px', backgroundColor: CONTINGENCIA.guinda, color: CONTINGENCIA.blanco, textAlign: 'center', fontWeight: 800, fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', lineHeight: 1.35 }}>
        {LEMA}
      </Typography>
    </Box>
  );
}
