import { useState } from "react"
import { Box, Divider, IconButton, Typography } from "@mui/material"
import { Link } from "react-router"
import { PdfViewer } from "./pdfviewer/PdfViewer"
import MapaSitio from "./mapa-sitio"

import drop from '../assets/drop-minimalist.svg'
import { redesSociales } from "../config/redes"
import { contenedorSitioSx } from '../theme/institutional-flat-system'
import { PLATAFORMA_NACIONAL_TRANSPARENCIA_HREF } from "../components/navbar/navItems"

const NOMBRE_OFICIAL = 'Sistema Operador de los Servicios de Agua Potable y Alcantarillado del Municipio de Puebla'

const enlaceLegalSx = {
    color: 'primary.contrastText',
    textDecoration: 'none',
    '&:hover': { textDecoration: 'underline' },
} as const

export default function Footer() {
    const [openPdf, setOpenPdf] = useState(false);
    return (<>

        <Box component="footer" sx={{ width: '100%', backgroundColor: 'primary.main', color: 'primary.contrastText', borderRadius: '8px' }}>

            {/* Mismo ancho y márgenes que el contenido del sitio (fuente única en el tema). */}
            <Box
                sx={(theme) => ({
                    ...contenedorSitioSx(theme),
                    pt: { xs: 3, md: 4 }, pb: 3
                })}
            >
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, gap: { xs: 2, md: 3, lg: 6 } }}>

                    {/* El logotipo es el enlace a Inicio, igual que en la barra. */}
                    <Box
                        component={Link}
                        to="/"
                        aria-label={`${NOMBRE_OFICIAL}, ir a Inicio`}
                        sx={{ display: 'flex', alignItems: 'center', alignSelf: 'flex-start', gap: 2, width: { lg: 320 }, flexShrink: 0, color: 'inherit', textDecoration: 'none' }}
                    >
                        <Box component='img' src={drop} alt=""
                            sx={{ display: 'block', flexShrink: 0, width: { xs: 44, md: 56 }, border: '2px solid white', padding: '5px', borderRadius: '8px' }} />
                        <Typography variant='body2' sx={{ color: 'inherit', textTransform: 'uppercase' }}>
                            {NOMBRE_OFICIAL}
                        </Typography>
                    </Box>

                    <MapaSitio />

                </Box>

                <Divider sx={{ display: 'flex', width: '100%', height: '1px', backgroundColor: 'primary.contrastText', my: 2 }} />

                {/* Enlaces legales y redes: en lados opuestos en escritorio, apilados y centrados en móvil. */}
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column-reverse', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '20px', rowGap: 1 }}>
                        <Typography
                            component='a'
                            href="#"
                            onClick={(e) => { e.preventDefault(); setOpenPdf(true); }}
                            sx={enlaceLegalSx}
                        >
                            Aviso de privacidad
                        </Typography>
                        <Typography
                            component='a'
                            href={PLATAFORMA_NACIONAL_TRANSPARENCIA_HREF}
                            sx={enlaceLegalSx}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Plataforma Nacional de Transparencia
                        </Typography>
                    </Box>

                    {/* El margen negativo compensa el área táctil: el último icono queda al ras del margen. */}
                    <Box component="ul" aria-label="Redes sociales" sx={{ display: 'flex', gap: 0.5, listStyle: 'none', m: 0, p: 0, mr: { md: '-8px' } }}>
                        {redesSociales.map(({ nombre, href, Icono }) => (
                            <li key={nombre}>
                                <IconButton
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${nombre} del SOAPAP, se abre en otra pestaña`}
                                    sx={{ p: '8px', color: 'primary.contrastText', '&:hover': { color: 'secondary.light' } }}
                                >
                                    <Icono sx={{ fontSize: 28 }} />
                                </IconButton>
                            </li>
                        ))}
                    </Box>
                </Box>
            </Box>


        </Box>

        <PdfViewer
            open={openPdf}
            onClose={() => setOpenPdf(false)}
            pdfUrl="/pdfs/aviso-privacidad.pdf"
        />
    </>)


}
