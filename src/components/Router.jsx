import { Routes, Route, Navigate } from "react-router-dom";

import FormularioDisco from "../pages/FormularioDisco";

/**
 * AppRouter
 *
 * Defines the application's client-side routing using react-router components.
 * All primary routes are nested inside the main <Contenedor /> layout.
 *
 * Routes:
 *  - "/"                              -> <Home /> (root)
 *  - "/inicio"                        -> redirects (Navigate) to "/"
 *  - "/peliculas"                     -> <Peliculas />
 *  - "/interpretes"                   -> <Interpretes />
 *  - "/admin"                         -> <Admin />
 *  - "/detalle/pelicula/:idPeli"      -> <Detail es="pelicula" /> (dynamic param: idPeli)
 *  - "/detalle/pelicula/:idPeli/interprete/:idInterprete"
 *                                     -> <Detail es="interprete" /> (dynamic params: idPeli, idInterprete)
 *
 * A catch-all ("*") route renders <Contenedor titulo="Página no encontrada"> with a short message.
 *
 * This component is presentational and has no props; it returns the configured <Routes>.
 *
 * @component
 * @returns {JSX.Element} The routing tree for the application.
 */
function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<FormularioDisco />} />
      {/* Forzar que cualquier ruta vuelva al formulario */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
export default AppRouter;