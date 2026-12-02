import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../Styles/Login.scss";

export default function Login() {
  // Para não ficar undefined
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function fazerLogin(event) {
    event.preventDefault();

    // Busca a lista de usuários cadastrados na API
    const resposta = await axios.get("http://localhost:3000/users");

    // Procura na lista de usuários aquele que possui o e-mail e a senha informados.
    const usuario = resposta.data.find((user) => {
      return user.email === email && user.senha === senha;
    });

    // Verifica se o usuário ou a senha estão incorretos .
    if (usuario) {
      toast.success("Login realizado com sucesso!");

      sessionStorage.setItem("logado", "true");

      window.location.replace("/homeLogado");

      return;
    }

    toast.error("Usuário ou senha incorretos!");
  }

  return (
    <main className="container login">
      <section className="login-card">
        <h1>Login</h1>

        <form onSubmit={fazerLogin}>
          <article className="form-control">
            <label htmlFor="email">E-mail</label>
            <input
              type="text"
              id="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </article>

          <article className="form-control">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
          </article>

          <button type="submit" className="button-primary">
            Entrar
          </button>
          <ToastContainer />
        </form>
      </section>
    </main>
  );
}