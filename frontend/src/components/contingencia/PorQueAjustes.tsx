import { Box, Typography, useMediaQuery } from '@mui/material';
import type { Theme } from '@mui/material/styles';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutlined';
import ReactPlayer from 'react-player';
import { VIDEO_CONTEXTO } from '../../config/contingencia';
import { CONTINGENCIA, pastillaTituloSx } from './estilo';

export default function PorQueAjustes() {
  const { horizontal, vertical } = VIDEO_CONTEXTO;
  const esTelefono = useMediaQuery((theme: Theme) => theme.breakpoints.down('sm'));
  const usaVertical = esTelefono && vertical !== '';
  const src = usaVertical ? vertical : horizontal;

  return (
    <Box component="section" aria-labelledby="porque-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="porque-titulo" component="h2" sx={pastillaTituloSx}>
          ¿Por qué hay ajustes en el servicio?
        </Typography>
      </Box>

      <Box
        sx={{
          mt: 3,
          mx: 'auto',
          width: '100%',
          maxWidth: usaVertical ? 400 : 960,
          aspectRatio: usaVertical ? '9 / 16' : '16 / 9',
          borderRadius: '18px',
          overflow: 'hidden',
          backgroundColor: src ? '#000' : CONTINGENCIA.guindaOsc,
        }}
      >
        {src ? (
          <ReactPlayer key={src} src={src} controls playsInline width="100%" height="100%" />
        ) : (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, color: CONTINGENCIA.blanco }}>
            <PlayCircleOutlineIcon aria-hidden="true" sx={{ fontSize: { xs: 56, md: 88 }, color: CONTINGENCIA.amarillo }} />
            <Typography sx={{ fontWeight: 700 }}>Video en preparación</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
