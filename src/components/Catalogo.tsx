import { useState } from "react";
import type { FiltroCategoria, Sabor } from "../types";
import { filtrarSabores } from "../utils/filtrarSabores";
import CardSabor from "./CardSabor";
import Filtros from "./Filtros";
import "./Catalogo.css";

interface CatalogoProps {
  sabores: Sabor[];
  carregando: boolean;
  erro: string | null;
}

function textoResultado(quantidade: number): string {
  if (quantidade === 0) return "Nenhum sabor encontrado.";
  if (quantidade === 1) return "1 sabor encontrado";
  return `${quantidade} sabores encontrados`;
}

function Catalogo({ sabores, carregando, erro }: CatalogoProps) {
  const [categoria, setCategoria] = useState<FiltroCategoria>("Todos");
  const [busca, setBusca] = useState("");

  const saboresFiltrados = filtrarSabores(sabores, categoria, busca);

  function limparFiltros() {
    setCategoria("Todos");
    setBusca("");
  }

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

    return (
      <>
        <Filtros
          categoriaAtiva={categoria}
          busca={busca}
          onCategoriaChange={setCategoria}
          onBuscaChange={setBusca}
        />

        <p className="catalogo__resultado" role="status">
          {textoResultado(saboresFiltrados.length)}
        </p>

        {saboresFiltrados.length === 0 ? (
          <button
            type="button"
            className="botao botao--secundario"
            onClick={limparFiltros}
          >
            Limpar filtros
          </button>
        ) : (
          <ul className="catalogo__lista">
            {saboresFiltrados.map((sabor) => (
              <li key={sabor.id}>
                <CardSabor sabor={sabor} />
              </li>
            ))}
          </ul>
        )}
      </>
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
