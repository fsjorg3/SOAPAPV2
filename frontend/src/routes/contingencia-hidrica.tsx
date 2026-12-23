import { Box } from '@mui/material';
import BuscadorColonias from '../components/contingencia/BuscadorColonias';
import CifrasContingencia from '../components/contingencia/CifrasContingencia';
import ConsejosUso from '../components/contingencia/ConsejosUso';
import { CONTINGENCIA } from '../components/contingencia/estilo';
import HeroContingencia from '../components/contingencia/HeroContingencia';
import PlanAcciones from '../components/contingencia/PlanAcciones';
import PorQueAjustes from '../components/contingencia/PorQueAjustes';
import RutaPipas from '../components/contingencia/RutaPipas';
import SolicitarPipa from '../components/contingencia/SolicitarPipa';
import { seoMetadata } from '../config/seo-metadata';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ContingenciaHidrica() {
  useDocumentMeta(seoMetadata.contingenciaHidrica);

  return (
    <Box sx={{ maxWidth: CONTINGENCIA.anchoMaximo, mx: 'auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: { xs: 5, md: 7 } }}>
      <HeroContingencia />
      <CifrasContingencia />
      <PorQueAjustes />
      <SolicitarPipa />
      <BuscadorColonias />
      <PlanAcciones />
      <RutaPipas />
      <ConsejosUso />
    </Box>
  );
}
