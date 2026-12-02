import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Login from "../Pages/Login";
import Sobre from "../Pages/Sobre";
import NavBar from "../Components/Navbar";
import HomeLogado from "../Pages/HomeLogado";
import Pessoas from "../Pages/Pessoas";

export default function Router() {

  const logado = sessionStorage.getItem("logado");

  console.log(logado);

  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={
            sessionStorage.getItem("logado") === "true"
              ? <Navigate to="/homeLogado" />
              : <Login />
          }
        />
        <Route path="/sobre" element={<Sobre />} />

        <Route
          path="/homeLogado"
          element={
            sessionStorage.getItem("logado") === "true"
              ? <HomeLogado />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/pessoas"
          element={
            sessionStorage.getItem("logado") === "true"
              ? <Pessoas />
              : <Navigate to="/" replace />
          }
        />

        {/* Redireciona rotas inexistentes para página incial */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}