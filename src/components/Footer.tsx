import { Clock, MapPin } from "lucide-react";
import "./Footer.css";

interface RedeSocial {
  nome: string;
  url: string;
}

const REDES_SOCIAIS: RedeSocial[] = [
  {
    nome: "Instagram",
    url: "https://www.instagram.com/",
  },
  {
    nome: "Facebook",
    url: "https://www.facebook.com/",
  },
  {
    nome: "WhatsApp",
    url: "https://wa.me/5521999999999",
  },
];

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer id="contato" className="footer">
      <div className="container">
        <div className="footer__grade">
          <div className="footer__marca">
            <p className="footer__nome">Sorveteria Sue Andre</p>
            <p className="footer__slogan">
              Sorvetes artesanais feitos com carinho, todos os dias.
            </p>
          </div>

          <div className="footer__bloco">
            <h2 className="footer__titulo">
              <MapPin size={20} aria-hidden="true" />
              Endereço
            </h2>
            <address className="footer__endereco">
              Rua das Casquinhas, 123
              <br />
              Bairro Doce Lar, Rio de Janeiro, RJ
              <br />
              CEP 20000-000
            </address>
          </div>

          <div className="footer__bloco">
            <h2 className="footer__titulo">
              <Clock size={20} aria-hidden="true" />
              Horário
            </h2>
            <dl className="footer__horarios">
              <div>
                <dt>Terça a domingo</dt>
                <dd>
                  <time dateTime="13:00">13h</time> às{" "}
                  <time dateTime="21:00">21h</time>
                </dd>
              </div>
              <div>
                <dt>Segunda</dt>
                <dd>Fechado</dd>
              </div>
            </dl>
          </div>

          <div className="footer__bloco">
            <h2 className="footer__titulo">Redes sociais</h2>
            <ul className="footer__redes">
              {REDES_SOCIAIS.map((rede) => (
                <li key={rede.nome}>
                  <a
                    href={rede.url}
                    className="footer__rede"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {rede.nome}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer__copyright">© {anoAtual} Sorveteria Sue Andre.</p>
      </div>
    </footer>
  );
}

export default Footer;
