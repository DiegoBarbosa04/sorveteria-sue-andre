import type { Sabor } from "../types";
import CardSabor from "./CardSabor";
import "./Catalogo.css";

interface CatalogoProps {
  sabores: Sabor[];
  carregando: boolean;
  erro: string | null;
}

function Catalogo({ sabores, carregando, erro }: CatalogoProps) {
  function renderizarConteudo() {
    if (carregando) {
      return <p role="status">Carregando sabores...</p>;
    }

    if (erro) {
      return (
        <p role="alert" className="catalogo__erro">
          {erro}
        </p>
      );
    }

    if (sabores.length === 0) {
      return <p>Nenhum sabor encontrado.</p>;
    }

    return (
      <ul className="catalogo__lista">
        {sabores.map((sabor) => (
          <li key={sabor.id}>
            <CardSabor sabor={sabor} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section id="sabores" className="catalogo" aria-labelledby="sabores-titulo">
      <div className="container">
        <h2 id="sabores-titulo">Nossos sabores</h2>
        {renderizarConteudo()}
      </div>
    </section>
  );
}

export default Catalogo;
