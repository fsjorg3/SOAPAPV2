// Contenido de /contingencia-hidrica, tomado de las publicaciones institucionales del SOAPAP
// (18 al 21 de diciembre de 2026). Al salir una publicación nueva se actualiza este archivo
// (colonias.ts si cambian los listados, enlaces.ts si cambia el WhatsApp); los componentes no llevan textos con datos.
// Sin dependencias de React: se prueba con node --test.
import { COLONIAS_CON_AJUSTE, COLONIAS_DIRECTAS } from './colonias.ts';

export const ANCLA_PIPA = 'solicitar-pipa';
export const ANCLA_COLONIAS = 'busca-tu-colonia';

export const LEMA = 'Nuestra prioridad hoy es que el agua llegue a las familias.';

export const INTRODUCCION =
  'Ante la disminución del suministro de agua por la situación en los pozos de Nealtican y Santa María Acuexcomac, se activó un plan de contingencia para distribuir el agua disponible y atender a las colonias afectadas.';

export const REQUISITOS_PIPA = [
  { icono: 'nis', texto: 'Número de NIS', ayuda: 'Lo encuentras en tu recibo de agua.' },
  { icono: 'telefono', texto: 'Número telefónico del usuario', ayuda: 'Para dar seguimiento al folio generado.' },
] as const;

export const FAMILIAS_DIRECTAS = COLONIAS_DIRECTAS.reduce((total, colonia) => total + colonia.familias, 0);

export interface Cifra {
  valor: string;
  texto: string;
}

export const CIFRAS: Cifra[] = [
  { valor: FAMILIAS_DIRECTAS.toLocaleString('es-MX'), texto: 'familias con afectación directa' },
  { valor: String(COLONIAS_DIRECTAS.length), texto: 'colonias con afectación directa' },
  { valor: String(COLONIAS_CON_AJUSTE.length), texto: 'colonias con ajustes en su servicio' },
  // Fuente: Agua de Puebla.
  { valor: '25.9 millones', texto: 'de litros diarios que se han dejado de suministrar' },
];

// Sección "¿Por qué hay ajustes en el servicio?". **negritas** dentro de los textos.
export const PORQUE = {
  causa:
    'A mediados de diciembre, habitantes de Nealtican y Santa María Acuexcomac cerraron los pozos que abastecen a parte de la zona metropolitana, por su desacuerdo con la vigencia y las condiciones de la extracción de agua. El diálogo continúa y la próxima mesa está prevista para el **7 de enero de 2027**.',
  redTitulo: `¿Por qué también cambia el servicio en otras ${COLONIAS_CON_AJUSTE.length} colonias?`,
  red: `La red de agua potable está interconectada. Para que las **${COLONIAS_DIRECTAS.length} colonias con afectación directa** no se queden sin servicio, se les envía parte del agua de colonias del norte, centro y oriente. Por eso, en otras **${COLONIAS_CON_AJUSTE.length} colonias** cambian los días, los horarios o la presión, aunque no dependan de esos pozos.`,
  normalizacion:
    'Cuando los pozos vuelvan a operar, el servicio se normalizará **de forma gradual**: primero se llenan las líneas y se purga el aire, y después se estabiliza la presión.',
};

export interface NodoDiagrama {
  estado?: string;
  titulo: string;
  lineas: string[];
}

// Las colonias con ajuste van del lado del origen: ceden agua, no la reciben.
// Las pipas van aparte: no pasan por la red ni forman parte del 50 % de las colonias directas.
export const DIAGRAMA: Record<'pozos' | 'ceden' | 'red' | 'directas' | 'pipas' | 'esenciales', NodoDiagrama> = {
  pozos: {
    estado: 'Fuera de operación',
    titulo: 'Pozos de Nealtican y Acuexcomac',
    lineas: ['Dejaron de aportar unos **300 litros por segundo**'],
  },
  ceden: {
    estado: 'Ceden agua',
    titulo: 'Colonias del norte, centro y oriente',
    lineas: ['Aportan el **25\u00a0%** de su volumen', `**${COLONIAS_CON_AJUSTE.length} colonias** con ajustes en su servicio`],
  },
  red: { titulo: 'Sistema Acuaférico', lineas: ['Red interconectada que transfiere **100,280 m³ por semana**'] },
  directas: {
    estado: 'Reciben agua',
    titulo: `${COLONIAS_DIRECTAS.length} colonias con afectación directa`,
    lineas: [`**${FAMILIAS_DIRECTAS.toLocaleString('es-MX')} familias**`, 'Meta: restablecer el **50\u00a0%** de su volumen habitual'],
  },
  pipas: { estado: 'Por pipa', titulo: '20 carros tanque', lineas: ['**1,320 m³ diarios** en 132 viajes'] },
  esenciales: { estado: 'Reciben agua', titulo: 'Servicios esenciales', lineas: ['**8 hospitales**, el CERESO y el Poder Judicial'] },
};

export const CONSEJOS = [
  { icono: 'consumo', texto: 'Prioriza el agua para beber, cocinar y la higiene personal.' },
  { icono: 'reutilizar', texto: 'Reutiliza el agua en la limpieza del hogar y los sanitarios.' },
  { icono: 'evitar', texto: 'Evita regar jardines y lavar autos o banquetas con manguera.' },
  { icono: 'fuga', texto: 'Reporta las fugas en la vía pública.', enlace: { texto: 'Ver teléfonos de contacto', ruta: '/contacto' } },
] as const;

export interface AccionPlan {
  titulo: string;
  icono: 'redistribuir' | 'operacion' | 'pipas' | 'pozos';
  introduccion?: string;
  // **negritas** dentro del texto.
  puntos: { titulo?: string; texto: string }[];
}

export const ACCIONES: AccionPlan[] = [
  {
    titulo: 'Redistribuir el suministro de agua',
    icono: 'redistribuir',
    puntos: [
      { texto: 'El paro iniciado el 14 de diciembre redujo la disponibilidad de agua en aproximadamente **300 litros por segundo**.' },
      {
        texto:
          'El plan busca restablecer a las **77 colonias** con afectación directa el **50\u00a0%** de su volumen habitual, mediante la transferencia del **25\u00a0%** del volumen de colonias del norte, centro y oriente.',
      },
      { texto: `Para distribuir el déficit, en otras **${COLONIAS_CON_AJUSTE.length} colonias** se ajustan los días, los horarios o la presión del servicio.` },
    ],
  },
  {
    titulo: 'Medidas operativas para sostener el suministro',
    icono: 'operacion',
    puntos: [
      { titulo: 'Red de distribución', texto: 'Se transferirán **100,280 m³ por semana** (entre 12,340 y 15,840 m³ diarios).' },
      { titulo: 'Ajustes operativos', texto: 'Ajustes nocturnos de servicios continuos, cambios de turnos y verificación de transferencias.' },
      { titulo: 'Mantenimiento', texto: 'Interconexiones menores y reparación de fugas **el mismo día**.' },
    ],
  },
  {
    titulo: 'Abastecimiento con pipas',
    icono: 'pipas',
    puntos: [
      {
        titulo: 'Pipas',
        texto: 'Se destinarán **1,320 m³ diarios** (132 viajes de 10 m³) con 20 carros tanque, para **8 hospitales**, el CERESO y el Poder Judicial.',
      },
      { titulo: 'BUAP', texto: 'Apoyará con carros tanque para atender colonias con mayor dificultad de redistribución.' },
      {
        titulo: 'Municipio de Puebla',
        texto:
          'Suministrará agua con pipas a usuarios domésticos en colonias de su circunscripción territorial que presenten mayor escasez, principalmente en zonas altas, alejadas o con baja presión.',
      },
    ],
  },
  {
    titulo: 'Recuperación de los pozos',
    icono: 'pozos',
    introduccion: 'La revisión inicial detectó daños en **ocho de los nueve pozos**. Para recuperar su operación, se contempla un programa de trabajos:',
    puntos: [
      { titulo: 'Días 1 y 2', texto: 'Reparación de portones y cerraduras.' },
      { titulo: 'Días 1 al 6', texto: 'Instalación de videovigilancia.' },
      { titulo: 'Días 4 al 6', texto: 'Mediciones eléctricas y pruebas a equipos; ajustes de bombeo según diagnóstico.' },
      { titulo: 'Días 7 y 8', texto: 'Llenado, purga y revisión de válvulas de aire.' },
    ],
  },
];

export type FotoEntrega = 'laMargarita' | 'hospitalSur' | 'cholula' | 'rafaelSerrano' | 'mateoRegil';

export interface JornadaEntregas {
  fechaIso: string;
  fecha: string;
  grupos: { titulo: string; lugares: string[] }[];
  fotos: { id: FotoEntrega; lugar: string }[];
}

// De la más reciente a la más antigua.
export const JORNADAS: JornadaEntregas[] = [
  {
    fechaIso: '2026-12-20',
    fecha: '20 de diciembre',
    grupos: [
      {
        titulo: 'Colonias y unidades habitacionales',
        lugares: [
          'Granjas del Sur',
          'Mateo de Regil',
          'Estrellas del Sur',
          'Geovillas Las Garzas',
          'Torres Floresta Mayorazgo',
          'Torres de Mayorazgo',
          'Carruaje',
          'El Sendero',
          'Torres Madrid',
          'Infonavit Carmen Gastronómica',
        ],
      },
      {
        titulo: 'Hospitales y servicios esenciales',
        lugares: [
          'Hospital General de Cholula',
          'Hospital Dr. Rafael Serrano',
          'IMSS de Cholula',
          'Hospital del Sur',
          'Hospital San José',
          'Hospital del Niño Poblano',
          'Hospital San Alejandro',
          'CERESO',
        ],
      },
    ],
    fotos: [
      { id: 'cholula', lugar: 'Hospital General de Cholula' },
      { id: 'rafaelSerrano', lugar: 'Hospital Dr. Rafael Serrano' },
      { id: 'mateoRegil', lugar: 'Unidad Habitacional Mateo de Regil' },
    ],
  },
  {
    fechaIso: '2026-12-19',
    fecha: '19 de diciembre',
    grupos: [
      {
        titulo: 'Hospitales',
        lugares: [
          'Hospital de la Niñez Poblana',
          'Hospital General La Margarita',
          'Hospital General de Cholula',
          'Hospital General del Sur',
          'Hospital de Especialidades “San José”',
        ],
      },
    ],
    fotos: [
      { id: 'laMargarita', lugar: 'Hospital General La Margarita' },
      { id: 'hospitalSur', lugar: 'Hospital General del Sur' },
    ],
  },
];

export const APOYO_ENTREGAS =
  'Estas labores se llevan a cabo con el apoyo de la Benemérita Universidad Autónoma de Puebla (BUAP), la Secretaría de Bienestar y el Ayuntamiento de Puebla.';
