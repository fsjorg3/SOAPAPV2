import Box from "@mui/material/Box";
import { Divider, Typography } from "@mui/material";
import { useTheme, useMediaQuery } from "@mui/material";

import PromotionalSlider, { type SlideData } from "../components/promotional-slider";
import puebla from "../assets/logos/nuevo_gobierno-estado.webp";
import soapap from "../assets/logos/soapap.webp";
import amor from "../assets/logos/amor_puebla.webp";
import regulariza from "../assets/banners/regulariza16-9.png";
import regularizaMobile from "../assets/banners/regulariza9-16.png";
import regularizaDomestica from "../assets/banners/regularizacion-domestica1.webp";
import regularizaDomesticaMobile from "../assets/banners/regularizacion-domestica2.webp";
import regularizacion2026 from "../assets/banners/regularizacion_2026_16-9.webp";
import regularizacion2026Mobile from "../assets/banners/regularizacion_2026_9-16.webp";
import WatterCultureOptions from "../components/watter-culture/watter-culture-options";
import InterestSlider from "../components/interest-slider";


import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { seoMetadata } from "../config/seo-metadata";
import { TRAMITES_INICIO } from "../config/tramites";
import TarjetaTramite from "../components/tramites/TarjetaTramite";
import AvisoContingencia from "../components/contingencia/AvisoContingencia";
import { useConfigSitio } from "../config/useConfigSitio";


export default function Inicio() {
  useDocumentMeta(seoMetadata.inicio);
  const { avisoContingencia } = useConfigSitio();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));


  const carouselData: SlideData[] = [
    {
      src: regulariza,
      alt: "regulariza",
      url: "/regularizate_2026",
    },
    {
      src: regularizaDomestica,
      alt: "regularizaDomestica",
      url: "/regularizacion_domestica",
    },
    {
      src: regularizacion2026,
      alt: "regularizacion2026",
      url: "/regularizacion_2026",
    },

  ];

  const carouselDataMobile: SlideData[] = [
    {
      src: regularizaMobile,
      alt: "regulariza",
      url: "/regularizate_2026",
    }, {
      src: regularizaDomesticaMobile,
      alt: "regularizaDomestica",
      url: "/regularizacion_domestica",
    },
    {
      src: regularizacion2026Mobile,
      alt: "regularizacion2026",
      url: "/regularizacion_2026",
    },

  ];

  return (
    <>
      <Box
        sx={{
          width: "100%",
          //height: "400dvh",
          marginTop: { xs: "40px", md: "80px" },
        }}
      >
        {avisoContingencia && <AvisoContingencia />}

        {/* Hero logos */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <Box
            component="img"
            loading="lazy"
            src={puebla}
            sx={{ width: { xs: "40%", md: "25%" }, height: "auto" }}
          />
          <Divider
            component="div"
            orientation="vertical"
            flexItem
            sx={{
              borderRightWidth: { xs: "2", md: "4" }, // El grosor que configuramos antes
              borderColor: "primary.main", // Color opcional para resaltar
              transform: "rotate(7deg)", // La magia de la inclinación
              mx: 2, // Margen horizontal en el eje X (esencial para evitar choques)
              height: { xs: "20px", md: "80px" }, // Reducir un poco la altura evita que las esquinas desborden el contenedor
              marginTop: "auto",
              marginBottom: "auto",
            }}
          />
          <Box
            component="img"
            loading="lazy"
            src={soapap}
            sx={{ width: { xs: "40%", md: "25%" }, height: "90%" }}
          />
          <Divider
            component="div"
            orientation="vertical"
            flexItem
            sx={{
              borderRightWidth: { xs: "2", md: "4" }, // El grosor que configuramos antes
              borderColor: "primary.main", // Color opcional para resaltar
              transform: "rotate(7deg)", // La magia de la inclinación
              mx: 2, // Margen horizontal en el eje X (esencial para evitar choques)
              height: "80px", // Reducir un poco la altura evita que las esquinas desborden el contenedor
              marginTop: "auto",
              marginBottom: "auto",
              display: { xs: "none", md: "block" },
            }}
          />
          <Box
            component="img"
            loading="lazy"
            src={amor}
            sx={{ width: "16%", display: { xs: "none", md: "block" } }}
          />
        </Box>

        {/* Hero noticias */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              margin: "80px 80px 0px 80px",
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: "900",
              color: "primary.main",
              borderBottom: "2px solid secondary.main",
            }}
          >
            Bienvenido
          </Typography>
          <Box sx={{ width: '15%', height: '5px', backgroundColor: 'secondary.main' }} />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              marginTop: { xs: "20px", md: "40px" },
            }}
          >
            <PromotionalSlider
              slides={isDesktop ? carouselData : carouselDataMobile}
              width={{ xs: "100%", md: "70%" }}
            />
          </Box>
        </Box>




        {/* Trámites: una tarjeta por cada trámite de TRAMITES_INICIO */}

        <Box
          component="section"
          aria-labelledby="inicio-tramites"
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            id="inicio-tramites"
            component="h2"
            sx={{
              margin: "80px 80px 0px 80px",
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: "900",
              color: "primary.main",
              borderBottom: "2px solid secondary.main",
            }}
          >
            Trámites
          </Typography>
          <Box sx={{ width: '15%', height: '5px', backgroundColor: 'secondary.main' }} />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              gap: 3,
              width: "100%",
              maxWidth: 960,
              px: 2,
              marginTop: { xs: "20px", md: "40px" },
            }}
          >
            {TRAMITES_INICIO.map((tramite) => (
              <TarjetaTramite key={tramite.slug} tramite={tramite} />
            ))}
          </Box>
        </Box>

        {/*Cultura del agua */}

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/*Titulo*/}
          <Typography
            sx={{
              margin: "80px 80px 0px 80px",
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: "900",
              color: "primary.main",
              borderBottom: "2px solid secondary.main",
            }}
          >
            Cultura del Agua
          </Typography>
          <Box sx={{ width: '15%', height: '5px', backgroundColor: 'secondary.main' }} />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: "center",
            alignItems: "center",
            marginTop: { xs: "20px", md: "40px" },
            gap: '20px',
            minHeight: '50dvh'
          }}
        >
          <WatterCultureOptions></WatterCultureOptions>

        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            marginTop: { xs: "40px", md: "80px" },
          }}
        >
          <InterestSlider></InterestSlider>
        </Box>






      </Box>
    </>
  );
}
