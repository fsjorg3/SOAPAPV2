import { createContext, useContext } from 'react';
import { CONFIG_SITIO_DEFECTO } from './sitio-config';
import type { ConfigSitio } from './sitio-config';

// Configuración leída de sitio-config.json antes del primer render (main.tsx).
export const ConfigSitioContext = createContext<ConfigSitio>(CONFIG_SITIO_DEFECTO);

export const useConfigSitio = () => useContext(ConfigSitioContext);
