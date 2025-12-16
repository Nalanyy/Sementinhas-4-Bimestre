import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">

      <img src="/img/logo.png" className="footer-logo" alt="Logo" />

      <div className="footer-center">
        <div className="footer-column">
          <h3>Navegação</h3>
            <a><Link to="/">Início</Link></a>
            <a><Link to="/sobre">Sobre</Link></a>
            <a><Link to="/galeria">Galeria</Link></a>
            <a><Link to="/atividades">Atividades</Link></a>
            <a><Link to="/contato">Contato</Link></a>
        </div>

        <div className="footer-column">
          <h3>Contato</h3>
          <p>ifprojetosementinhas@gmail.com</p>
          <p>Telefone: (16) 99999-9999</p>
        </div>
      </div>
    </footer>
  );
}
