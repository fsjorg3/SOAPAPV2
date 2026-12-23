import { CONSTANCIA_NO_ADEUDO } from './tramites/constanciaNoAdeudo';
import { CONSTANCIA_PREDIO_NO_REGISTRADO } from './tramites/constanciaPredioNoRegistrado';
import { textoCosto } from '../utils/tramites';

export const seoMetadata = {
  inicio: {
    title: 'Inicio | SOAPAP',
    description: 'Portal oficial del SOAPAP: servicios de agua potable y alcantarillado, trámites, avisos y atención ciudadana en Puebla.',
  },
  contacto: {
    title: 'Contacto | SOAPAP',
    description: 'Medios de contacto, atención telefónica y ubicación de oficinas del SOAPAP para consultas y reportes de usuarios.',
  },
  directorio: {
    title: 'Directorio | SOAPAP',
    description: 'Directorio de funcionarios y áreas del SOAPAP, organismo operador de agua potable y alcantarillado de Puebla.',
  },
  quienesSomos: {
    title: 'Quiénes Somos | SOAPAP',
    description: 'Historia, misión, visión y estructura organizacional del SOAPAP, operador de los servicios de agua en Puebla.',
  },
  normatividad: {
    title: 'Normatividad | SOAPAP',
    description: 'Marco legal, reglamentos y documentos normativos que rigen la operación del SOAPAP en materia de agua potable.',
  },
  informacionFinanciera: {
    title: 'Información Financiera | SOAPAP',
    description: 'Estados financieros, presupuestos e informes de transparencia del SOAPAP disponibles para consulta pública.',
  },
  convocatorias: {
    title: 'Convocatorias | SOAPAP',
    description: 'Licitaciones, convocatorias y procesos de contratación vigentes publicados por el SOAPAP.',
  },
  comites: {
    title: 'Comités | SOAPAP',
    description: 'Comités del SOAPAP: Comité de Ética y Comité de Igualdad Laboral y No Discriminación, órganos colegiados en materia de integridad y buenas prácticas.',
  },
  cilynd: {
    title: 'Comité de Igualdad Laboral y No Discriminación | SOAPAP',
    description: 'Integrantes, política de igualdad laboral y no discriminación y pronunciamiento de cero tolerancia del SOAPAP.',
  },
  etica: {
    title: 'Comité de Ética | SOAPAP',
    description: 'Integrantes, normativa y documentos del Comité de Ética del SOAPAP en materia de integridad pública.',
  },
  constanciaNoAdeudo: {
    title: 'Constancia de No Adeudo | SOAPAP',
    description: `Requisitos, costo (${textoCosto(CONSTANCIA_NO_ADEUDO)}), formas de pago, horario y lugar de atención para tramitar la Constancia de No Adeudo del SOAPAP.`,
  },
  constanciaPredioNoRegistrado: {
    title: 'Constancia de Predio No Registrado | SOAPAP',
    description: `Requisitos, costo (${textoCosto(CONSTANCIA_PREDIO_NO_REGISTRADO)}), formas de pago, horario y lugar de atención para tramitar la Constancia de Predio No Registrado del SOAPAP.`,
  },
  contingenciaHidrica: {
    title: 'Contingencia hídrica | SOAPAP',
    description: 'Consulta si tu colonia tiene ajustes en el servicio de agua, cómo solicitar una pipa por WhatsApp y las acciones del plan de contingencia del SOAPAP.',
  },
  regularizate2026: {
    title: 'Regularízate 2026 | SOAPAP',
    description: 'Programa Regularízate 2026: requisitos, beneficios y proceso para regularizar tu servicio de agua con el SOAPAP.',
  },
  regularizacionDomestica: {
    title: 'Regularización Doméstica | SOAPAP',
    description: 'Cómo acceder a la regularización doméstica del servicio de agua: requisitos, costos y vigencia del programa.',
  },
  regularizacion2026: {
    title: 'Regularización 2026 | SOAPAP',
    description: 'Programa de Regularización 2026 del SOAPAP: información, requisitos y beneficios para regularizar tu servicio de agua.',
  },
} as const;
