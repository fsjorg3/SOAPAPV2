import { Box, Button, Typography } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import qr from '../../assets/contingencia/qr-whatsapp.webp';
import { ANCLA_COLONIAS, ANCLA_PIPA, REQUISITOS_PIPA } from '../../config/contingencia';
import { URL_WHATSAPP_PIPAS, WHATSAPP_PIPAS } from '../../config/contingencia/enlaces';
import { COLONIAS_DIRECTAS } from '../../config/contingencia/colonias';
import BotonCopiar from '../tramites/BotonCopiar';
import { anclaSx, botonSx, CONTINGENCIA, pastillaTituloSx } from './estilo';

const ICONOS = { nis: DescriptionIcon, telefono: PhoneInTalkIcon };

export default function SolicitarPipa() {
  return (
    <Box
      component="section"
      id={ANCLA_PIPA}
      aria-labelledby="pipa-titulo"
      sx={{ ...anclaSx, backgroundColor: CONTINGENCIA.papel, border: `1px solid ${CONTINGENCIA.linea}`, borderRadius: '18px', px: { xs: 2, sm: 4, md: 6 }, py: { xs: 3, md: 5 } }}
    >
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="pipa-titulo" component="h2" sx={pastillaTituloSx}>
          ¿Cómo solicitar una pipa?
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: { xs: 3, md: 6 }, alignItems: 'center', mt: { xs: 3, md: 4 } }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ color: CONTINGENCIA.carbon, fontSize: '1.05rem' }}>
            Registra tu solicitud por WhatsApp. Este canal atiende a las{' '}
            <strong>{COLONIAS_DIRECTAS.length} colonias con afectación directa</strong>.{' '}
            <Box component="a" href={`#${ANCLA_COLONIAS}`} sx={{ color: CONTINGENCIA.guinda, fontWeight: 700 }}>
              Revisa si la tuya está en el listado
            </Box>
            .
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, my: 3 }}>
            <Button
              href={URL_WHATSAPP_PIPAS}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
              sx={{ ...botonSx('guinda'), fontSize: '1.1rem', width: { xs: '100%', sm: 'auto' } }}
            >
              Solicitar por WhatsApp
            </Button>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box component="span" sx={{ fontWeight: 800, fontSize: '1.2rem', color: CONTINGENCIA.carbon, whiteSpace: 'nowrap' }}>
                {WHATSAPP_PIPAS.numeroVisible}
              </Box>
              <BotonCopiar valor={WHATSAPP_PIPAS.numeroVisible.replace(/\s/g, '')} descripcion="número de WhatsApp para solicitar pipas" />
            </Box>
          </Box>

          <Typography component="h3" sx={{ fontWeight: 800, fontSize: '1.1rem', color: CONTINGENCIA.carbon, mb: 1.25 }}>
            Para levantar tu reporte, ten a la mano:
          </Typography>
          <Box
            component="ul"
            sx={{ listStyle: 'none', m: 0, p: { xs: 2, sm: 2.5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, borderRadius: '24px', backgroundColor: CONTINGENCIA.guinda, color: CONTINGENCIA.blanco }}
          >
            {REQUISITOS_PIPA.map(({ icono, texto, ayuda }) => {
              const Icono = ICONOS[icono];
              return (
                <Box component="li" key={icono} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Icono aria-hidden="true" sx={{ fontSize: '2.4rem', color: CONTINGENCIA.amarillo }} />
                  <Box>
                    <Box component="strong" sx={{ display: 'block', lineHeight: 1.3 }}>{texto}</Box>
                    <Box component="span" sx={{ fontSize: '.875rem' }}>{ayuda}</Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* En el teléfono no se puede escanear la propia pantalla: ahí basta el botón. */}
        <Box component="figure" sx={{ display: { xs: 'none', md: 'block' }, m: 0, width: 260, textAlign: 'center' }}>
          <Box component="figcaption" sx={{ mx: 1, px: 1.5, py: 1, borderRadius: '12px 12px 0 0', backgroundColor: CONTINGENCIA.guindaOsc, color: CONTINGENCIA.blanco, fontWeight: 700, fontSize: '.95rem', lineHeight: 1.35 }}>
            O escanea el código QR con tu celular
          </Box>
          <Box
            component="img"
            src={qr}
            width={516}
            height={516}
            alt={`Código QR que abre WhatsApp con el número ${WHATSAPP_PIPAS.numeroVisible}`}
            sx={{ display: 'block', width: '100%', height: 'auto', p: 1.5, backgroundColor: CONTINGENCIA.blanco, border: `2px solid ${CONTINGENCIA.guindaOsc}`, borderRadius: '18px' }}
          />
        </Box>
      </Box>
    </Box>
  );
}
