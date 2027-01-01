import { useState } from "react"
import { Box, ButtonBase, Collapse, useMediaQuery } from "@mui/material"
import type { Theme } from "@mui/material/styles"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { NavLink } from "react-router"

import { mapaSitio, type GrupoMapaSitio } from "./navbar/navItems"

const tituloSx = { m: 0, fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.4 } as const

function Enlaces({ enlaces, onNavegar }: { enlaces: GrupoMapaSitio["enlaces"]; onNavegar?: () => void }) {
    return (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, pb: { xs: 1, md: 0 } }}>
            {enlaces.map(({ texto, ruta }) => (
                <li key={ruta}>
                    <Box
                        component={NavLink}
                        to={ruta}
                        onClick={onNavegar}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            minHeight: { xs: 44, md: 28 },
                            px: { xs: 1.5, md: 0 },
                            py: 0.5,
                            fontSize: '0.875rem',
                            lineHeight: 1.4,
                            color: 'primary.contrastText',
                            textDecoration: 'none',
                            '&:hover': { textDecoration: 'underline' },
                            '&.active': { color: 'secondary.light' },
                        }}
                    >
                        {texto}
                    </Box>
                </li>
            ))}
        </Box>
    )
}

// Mapa del sitio del footer: columnas en escritorio y acordeón en móvil, donde solo se abre un grupo a la vez.
export default function MapaSitio() {
    const esEscritorio = useMediaQuery((theme: Theme) => theme.breakpoints.up('md'))
    const [abierto, setAbierto] = useState<string | null>(null)

    if (esEscritorio) {
        return (
            <Box
                component="nav"
                aria-label="Mapa del sitio"
                sx={{ flex: 1, minWidth: 0, display: 'grid', gridTemplateColumns: `repeat(${mapaSitio.length}, minmax(0, 1fr))`, columnGap: 3 }}
            >
                {mapaSitio.map(({ titulo, enlaces }) => (
                    <div key={titulo}>
                        <Box component="h2" sx={{ ...tituloSx, mb: 1 }}>{titulo}</Box>
                        <Enlaces enlaces={enlaces} />
                    </div>
                ))}
            </Box>
        )
    }

    return (
        <Box component="nav" aria-label="Mapa del sitio">
            {mapaSitio.map(({ titulo, enlaces }, i) => {
                const activo = abierto === titulo
                const idPanel = `mapa-sitio-${i}`
                return (
                    <Box key={titulo} sx={{ borderBottom: '1px solid rgba(255,255,255,.25)', '&:last-of-type': { borderBottom: 0 } }}>
                        <Box component="h2" sx={tituloSx}>
                            <ButtonBase
                                aria-expanded={activo}
                                aria-controls={idPanel}
                                onClick={() => setAbierto(activo ? null : titulo)}
                                sx={{ width: '100%', minHeight: 44, justifyContent: 'space-between', font: 'inherit', textAlign: 'left' }}
                            >
                                {titulo}
                                <ExpandMoreIcon aria-hidden="true" sx={{ transition: 'transform 200ms', transform: activo ? 'rotate(180deg)' : 'none' }} />
                            </ButtonBase>
                        </Box>
                        <Collapse in={activo} id={idPanel}>
                            <Enlaces enlaces={enlaces} onNavegar={() => setAbierto(null)} />
                        </Collapse>
                    </Box>
                )
            })}
        </Box>
    )
}
