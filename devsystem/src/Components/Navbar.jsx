import { Link } from "react-router-dom";
import "../Styles/Nav.scss";
import { useAuth } from "../Context/AuthContext";

export default function NavBar() {
  const { logado, setLogado } = useAuth();

  console.log("Status de authenticação: ", logado)

  function sair() {
    // Remove a autenticação
    sessionStorage.removeItem("logado");

    // Atualiza o estado de autenticação
    setLogado(false);

    // Redireciona para o login
    window.location.replace("/")
  }

  return (
    <nav>
      <section className="container">
        {!logado && (
          <>
            <Link to="/">Login</Link>
          </>
        )}
        <Link to="/sobre">Sobre</Link>

        {logado && (
          <>
            <button className="btn-sair" onClick={sair}>
              Sair
            </button>
          </>
        )}



      </section>
    </nav>
  );
}