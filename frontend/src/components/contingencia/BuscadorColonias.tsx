import { useState } from 'react';
import { Box, Button, ButtonBase, InputAdornment, TextField, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { ANCLA_COLONIAS } from '../../config/contingencia';
import { URL_WHATSAPP_PIPAS } from '../../config/contingencia/enlaces';
import { buscarColonias, COLONIAS, contarPorTipo, ETIQUETAS } from '../../utils/contingencia';
import type { TipoColonia } from '../../utils/contingencia';
import { anclaSx, botonSx, CONTINGENCIA, pastillaTituloSx } from './estilo';

const POR_PAGINA = 20;
const COLUMNAS = { xs: '1fr', md: 'minmax(0, 1.5fr) 200px minmax(0, 1.4fr)' };

const FILTROS: { id: TipoColonia | 'todas'; texto: string; total: number }[] = [
  { id: 'todas', texto: 'Todas', total: COLONIAS.length },
  ...(Object.keys(ETIQUETAS) as TipoColonia[]).map((id) => ({ id, texto: ETIQUETAS[id], total: contarPorTipo(id) })),
];

export default function BuscadorColonias() {
  const [consulta, setConsulta] = useState('');
  const [filtro, setFiltro] = useState<TipoColonia | 'todas'>('todas');
  const [limite, setLimite] = useState(POR_PAGINA);

  const resultados = buscarColonias(consulta, filtro);
  const visibles = resultados.slice(0, limite);
  const restantes = resultados.length - visibles.length;

  return (
    <Box component="section" id={ANCLA_COLONIAS} aria-labelledby="colonias-titulo" sx={anclaSx}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography id="colonias-titulo" component="h2" sx={pastillaTituloSx}>
          Busca tu colonia
        </Typography>
        <Typography sx={{ mt: 2, mx: 'auto', maxWidth: 720, color: CONTINGENCIA.carbon }}>
          Consulta si tu colonia tiene afectación directa o ajustes en los días, los horarios o la presión del servicio de agua.
        </Typography>
      </Box>

      <TextField
        fullWidth
        type="search"
        label="Nombre de tu colonia"
        placeholder="Ejemplo: El Carmen"
        value={consulta}
        onChange={(e) => {
          setConsulta(e.target.value);
          setLimite(POR_PAGINA);
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon aria-hidden="true" />
              </InputAdornment>
            ),
          },
        }}
        sx={{ mt: 3 }}
      />

      <Box role="group" aria-label="Filtrar por tipo de afectación" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
        {FILTROS.map(({ id, texto, total }) => {
          const activo = filtro === id;
          return (
            <ButtonBase
              key={id}
              aria-pressed={activo}
              onClick={() => {
                setFiltro(id);
                setLimite(POR_PAGINA);
              }}
              sx={{
                px: 1.75,
                py: 0.9,
                borderRadius: '999px',
                border: `1.5px solid ${CONTINGENCIA.guinda}`,
                backgroundColor: activo ? CONTINGENCIA.guinda : CONTINGENCIA.blanco,
                color: activo ? CONTINGENCIA.blanco : CONTINGENCIA.guinda,
                fontFamily: 'inherit',
                fontWeight: 700,
                fontSize: '.875rem',
                '&:hover': { backgroundColor: activo ? CONTINGENCIA.guindaOsc : '#F6E8EB' },
              }}
            >
              {texto}
              <Box component="span" sx={{ ml: 0.75, color: activo ? CONTINGENCIA.amarillo : 'inherit' }}>{total}</Box>
            </ButtonBase>
          );
        })}
      </Box>

      <Typography role="status" sx={{ mt: 2, mb: 1, fontWeight: 600, fontSize: '.9rem', color: CONTINGENCIA.gris }}>
        {resultados.length === 1 ? '1 colonia encontrada' : `${resultados.length} colonias encontradas`}
      </Typography>

      {resultados.length === 0 ? (
        <Box sx={{ p: 3, borderRadius: '18px', border: `1px solid ${CONTINGENCIA.linea}`, backgroundColor: CONTINGENCIA.blanco, color: CONTINGENCIA.carbon }}>
          <strong>No encontramos esa colonia en los listados publicados.</strong> Revisa cómo está escrita o prueba con una sola palabra
          {filtro !== 'todas' && ', y verifica que el filtro esté en “Todas”'}.
        </Box>
      ) : (
        <Box sx={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${CONTINGENCIA.linea}` }}>
          <Box
            aria-hidden="true"
            sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: COLUMNAS, gap: 2, px: 2.5, py: 1.5, backgroundColor: CONTINGENCIA.guinda, color: CONTINGENCIA.blanco, fontWeight: 800 }}
          >
            <span>Colonia</span>
            <span>Tipo de afectación</span>
            <span>Servicio durante la contingencia</span>
          </Box>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {visibles.map(({ id, nombre, tipo, detalle }) => (
              <Box
                component="li"
                key={id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: COLUMNAS,
                  gap: { xs: 0.75, md: 2 },
                  alignItems: 'center',
                  px: { xs: 2, md: 2.5 },
                  py: { xs: 1.75, md: 1.25 },
                  backgroundColor: CONTINGENCIA.blanco,
                  color: CONTINGENCIA.carbon,
                  '&:nth-of-type(even)': { backgroundColor: CONTINGENCIA.papelOsc },
                }}
              >
                <Box component="strong" sx={{ lineHeight: 1.35, overflowWrap: 'anywhere' }}>{nombre}</Box>
                <Box>
                  <Box
                    component="span"
                    sx={{
                      display: 'inline-block',
                      px: 1.25,
                      py: 0.35,
                      borderRadius: '999px',
                      fontSize: '.8rem',
                      fontWeight: 700,
                      ...(tipo === 'directa'
                        ? { backgroundColor: CONTINGENCIA.guinda, color: CONTINGENCIA.blanco }
                        : { backgroundColor: '#FFF0B8', color: '#4A2A00' }),
                    }}
                  >
                    {ETIQUETAS[tipo]}
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 1, fontSize: '.95rem' }}>
                  <span>{detalle}</span>
                  {tipo === 'directa' && (
                    <Button
                      href={URL_WHATSAPP_PIPAS}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Solicitar pipa por WhatsApp, ${nombre}`}
                      startIcon={<WhatsAppIcon />}
                      sx={{ ...botonSx('contorno'), px: 1.5, py: 0.4, fontSize: '.875rem' }}
                    >
                      Solicitar pipa
                    </Button>
                  )}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      {restantes > 0 && (
        <Box sx={{ textAlign: 'center', mt: 2.5 }}>
          <Button onClick={() => setLimite(limite + POR_PAGINA)} sx={botonSx('contorno')}>
            Ver más colonias ({restantes} restantes)
          </Button>
        </Box>
      )}
    </Box>
  );
}
