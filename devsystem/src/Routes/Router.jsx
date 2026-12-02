import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { Login, Sobre, HomeLogado, Pessoas } from "../Pages"
import { NavBar, RouterLogic } from "../Components"
import { useAuth } from "../Context/AuthContext";

export default function Router() {
  const { logado } = useAuth();

  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={
            logado
              ? <Navigate to="/homeLogado" />
              : <Login />
          }
        />
        <Route path="/sobre" element={<Sobre />} />

        <Route element={<RouterLogic />}>
          <Route path="/homeLogado" element={<HomeLogado />} />
          <Route path="/pessoas" element={<Pessoas />} />
        </Route>

        {/* Redireciona rotas inexistentes para página incial */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}