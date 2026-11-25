import { Link } from "react-router-dom";
import "../Styles/Nav.scss";

export default function NavBar() {
  const logado = sessionStorage.getItem("logado");

  function sair() {
    // Remove a autenticação
    sessionStorage.removeItem("logado");

    // Redireciona para o login
    window.location.replace("/")
  }

  return (
    <nav>
      <section className="container">
        {logado !== "true" && (
          <>
            <Link to="/">Login</Link>
          </>
        )}
        <Link to="/sobre">Sobre</Link>
        
        {logado === "true" && (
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