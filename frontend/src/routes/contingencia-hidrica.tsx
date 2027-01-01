import { Box } from '@mui/material';
import BuscadorColonias from '../components/contingencia/BuscadorColonias';
import { CONTINGENCIA } from '../components/contingencia/estilo';
import HeroContingencia from '../components/contingencia/HeroContingencia';
import PorQueAjustes from '../components/contingencia/PorQueAjustes';
import PublicacionesFacebook from '../components/contingencia/PublicacionesFacebook';
import SolicitarPipa from '../components/contingencia/SolicitarPipa';
import { seoMetadata } from '../config/seo-metadata';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ContingenciaHidrica() {
  useDocumentMeta(seoMetadata.contingenciaHidrica);

  return (
    <Box sx={{ maxWidth: CONTINGENCIA.anchoMaximo, mx: 'auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: { xs: 5, md: 7 } }}>
      <HeroContingencia />
      <PorQueAjustes />
      <SolicitarPipa />
      <BuscadorColonias />
      <PublicacionesFacebook />
    </Box>
  );
}
