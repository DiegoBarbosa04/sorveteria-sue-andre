import { Menu, X } from "lucide-react";
import { useState } from "react";
import "./Header.css";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  function fecharMenu() {
    setMenuAberto(false);
  }
  return (
    <header className="header">
      <div className="container header__conteudo">
        <a href="#inicio" className="header__logo">
          Sorveteria Sue Andre
        </a>

        <nav aria-label="Menu principal">
          {menuAberto ? (
            <button
              type="button"
              className="header__botao-menu"
              onClick={fecharMenu}
            >
              <X />
            </button>
          ) : (
            <button
              type="button"
              className="header__botao-menu"
              onClick={() => setMenuAberto(true)}
            >
              <Menu />
            </button>
          )}

          <ul
            id="menu-principal"
            className={
              menuAberto ? "header__menu header__menu--aberto" : "header__menu"
            }
          >
            <li>
              <a href="#sabores" className="header__link" onClick={fecharMenu}>
                Sabores
              </a>
            </li>
            <li>
              <a
                href="#monte-seu-pote"
                className="header__link"
                onClick={fecharMenu}
              >
                Monte seu pote
              </a>
            </li>
            <li>
              <a href="#contato" className="header__link" onClick={fecharMenu}>
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
