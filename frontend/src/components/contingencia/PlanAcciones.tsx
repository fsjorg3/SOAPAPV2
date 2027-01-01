import { Box, Typography } from '@mui/material';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import BuildIcon from '@mui/icons-material/Build';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PlumbingIcon from '@mui/icons-material/Plumbing';
import { ACCIONES } from '../../config/contingencia';
import TextoEnriquecido from '../tramites/TextoEnriquecido';
import { CONTINGENCIA, pastillaTituloSx } from './estilo';

const ICONOS = { redistribuir: AltRouteIcon, operacion: BuildIcon, pipas: LocalShippingIcon, pozos: PlumbingIcon };

// Fuera de la página de momento: las medidas siguen cambiando. Se conserva para volver a colocarla en
// routes/contingencia-hidrica.tsx; antes hay que actualizar ACCIONES con lo que quede definido.
export default function PlanAcciones() {
  return (
    <Box component="section" aria-labelledby="plan-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="plan-titulo" component="h2" sx={pastillaTituloSx}>
          Qué estamos haciendo
        </Typography>
        <Typography sx={{ mt: 2, color: CONTINGENCIA.carbon }}>Acciones para mantener el abastecimiento de agua a las familias poblanas.</Typography>
      </Box>

      <Box component="ol" sx={{ listStyle: 'none', m: 0, mt: 3, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 3 } }}>
        {ACCIONES.map(({ titulo, icono, introduccion, puntos }, i) => {
          const Icono = ICONOS[icono];
          return (
            <Box
              component="li"
              key={titulo}
              sx={{ borderRadius: '18px', backgroundColor: CONTINGENCIA.guindaOsc, color: CONTINGENCIA.blanco, p: { xs: 2.5, md: 3.5 }, '& strong': { color: CONTINGENCIA.amarillo } }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Box component="span" sx={{ px: 1.75, py: 0.5, borderRadius: '10px', border: `2px solid ${CONTINGENCIA.amarillo}`, fontWeight: 600, fontSize: '1.05rem' }}>
                  Acción <strong>#{i + 1}</strong>
                </Box>
                <Icono aria-hidden="true" sx={{ fontSize: '2.4rem', color: CONTINGENCIA.amarillo }} />
              </Box>
              <Typography component="h3" sx={{ mt: 2, fontWeight: 800, fontSize: 'clamp(1.25rem, 3vw, 1.6rem)', lineHeight: 1.2 }}>
                {titulo}
              </Typography>
              {introduccion && (
                <Typography sx={{ mt: 1.25 }}>
                  <TextoEnriquecido texto={introduccion} />
                </Typography>
              )}
              <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', gap: 1.5 }}>
                {puntos.map((punto) => (
                  <Box component="li" key={punto.texto} sx={{ pl: 2, borderLeft: `3px solid ${CONTINGENCIA.amarillo}`, lineHeight: 1.55 }}>
                    {punto.titulo && <Box component="strong" sx={{ display: 'block' }}>{punto.titulo}</Box>}
                    <TextoEnriquecido texto={punto.texto} />
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
