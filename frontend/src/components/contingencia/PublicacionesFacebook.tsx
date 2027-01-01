import { useEffect, useRef, useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import { URL_FACEBOOK } from '../../config/redes';
import { botonSx, CONTINGENCIA, pastillaTituloSx } from './estilo';

// Límite del complemento de página de Facebook: no se dibuja a más de 500 px de ancho.
const ANCHO_MAXIMO = 500;
const ALTO = 700;

const urlComplemento = (ancho: number) =>
  `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
    href: URL_FACEBOOK,
    tabs: 'timeline',
    width: String(ancho),
    height: String(ALTO),
    locale: 'es_LA',
  })}`;

// Página de Facebook del SOAPAP incrustada: las publicaciones nuevas aparecen solas.
export default function PublicacionesFacebook() {
  const marcoRef = useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = useState(0);

  // Facebook dibuja la página al ancho que recibe en la URL, así que se mide el espacio disponible.
  useEffect(() => {
    if (!marcoRef.current) return;
    const observador = new ResizeObserver(([entrada]) => setAncho(Math.floor(entrada.contentRect.width)));
    observador.observe(marcoRef.current);
    return () => observador.disconnect();
  }, []);

  return (
    <Box component="section" aria-labelledby="publicaciones-titulo">
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="publicaciones-titulo" component="h2" sx={pastillaTituloSx}>
          Publicaciones recientes
        </Typography>
        <Typography sx={{ mt: 2, color: CONTINGENCIA.carbon }}>Sigue los avisos del SOAPAP en Facebook.</Typography>
        {/* Siempre visible: algunos navegadores bloquean el contenido de Facebook. */}
        <Button href={URL_FACEBOOK} target="_blank" rel="noopener noreferrer" startIcon={<FacebookIcon />} sx={{ ...botonSx('contorno'), mt: 2 }}>
          Ver en Facebook
        </Button>
      </Box>

      <Box
        ref={marcoRef}
        sx={{ mt: 3, mx: 'auto', width: '100%', maxWidth: ANCHO_MAXIMO, height: ALTO, borderRadius: '12px', overflow: 'hidden', backgroundColor: CONTINGENCIA.papelOsc }}
      >
        {ancho > 0 && (
          <Box
            component="iframe"
            src={urlComplemento(ancho)}
            title="Publicaciones de Facebook del SOAPAP"
            loading="lazy"
            allow="encrypted-media"
            sx={{ display: 'block', width: '100%', height: '100%', border: 0 }}
          />
        )}
      </Box>
    </Box>
  );
}
