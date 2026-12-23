/* eslint-disable react-refresh/only-export-components -- este archivo define el router, no un componente; no aplica a Fast Refresh */
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import App from "./App";
import LayoutPublico from "./layouts/LayoutPublico";

const Inicio = lazy(() => import("./routes/inicio"));
const Contacto = lazy(() => import("./routes/contacto"));
const Directorio = lazy(() => import("./routes/directorio"));
const QuienesSomos = lazy(() => import("./routes/quienes-somos"));
const Normatividad = lazy(() => import("./routes/normatividad"));
const InformacionFinanciera = lazy(() => import("./routes/informacion-financiera"));
const Convocatorias = lazy(() => import("./routes/convocatorias"));
const ContingenciaHidrica = lazy(() => import("./routes/contingencia-hidrica"));
const Regularizate2026 = lazy(() => import("./routes/regularizate_2026"));
const RegularizacionDomestica = lazy(() => import("./routes/regularizacion-domestica"));
const Regularizacion2026 = lazy(() => import("./routes/regularizacion_2026"));
const Comites = lazy(() => import("./routes/comites"));
const Etica = lazy(() => import("./routes/etica"));
const Cilynd = lazy(() => import("./routes/cilynd"));
const ConstanciaNoAdeudo = lazy(() => import("./routes/constancia-no-adeudo"));
const ConstanciaPredioNoRegistrado = lazy(() => import("./routes/constancia-predio-no-registrado"));

const Error404 = lazy(() => import("./routes/error-404"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <LayoutPublico />,
        children: [
          { index: true, element: <Inicio /> },
          { path: "contacto", element: <Contacto /> },
          { path: "directorio", element: <Directorio /> },
          { path: "quienes-somos", element: <QuienesSomos /> },
          { path: "normatividad", element: <Normatividad /> },
          { path: "informacion-financiera", element: <InformacionFinanciera /> },
          { path: "convocatorias", element: <Convocatorias /> },
          { path: "comites", element: <Comites /> },
          { path: "comites/etica", element: <Etica /> },
          { path: "comites/cilynd", element: <Cilynd /> },
          // URL anterior del Comité de ética: se conserva como redirección para no romper enlaces existentes.
          { path: "comite_de_etica", element: <Navigate to="/comites/etica" replace /> },
          { path: "tramites/constancia-no-adeudo", element: <ConstanciaNoAdeudo /> },
          { path: "tramites/constancia-predio-no-registrado", element: <ConstanciaPredioNoRegistrado /> },
          { path: "contingencia-hidrica", element: <ContingenciaHidrica /> },
          { path: "regularizate_2026", element: <Regularizate2026 /> },
          { path: "regularizacion_domestica", element: <RegularizacionDomestica /> },
          { path: "regularizacion_2026", element: <Regularizacion2026 /> },
          { path: "*", element: <Error404 /> },
        ],
      },
      {
        path: "dashboard", //proximamente
        element: <></>,
        children: [
          // { index: true, element: <Dashboard /> }
        ],
      },
    ],
  },
]);
