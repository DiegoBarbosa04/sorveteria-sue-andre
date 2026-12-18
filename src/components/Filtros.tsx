import { Search } from "lucide-react";
import type { FiltroCategoria } from "../types";
import "./Filtros.css";

const OPCOES_CATEGORIA: FiltroCategoria[] = [
  "Todos",
  "Tradicionais",
  "Frutas",
  "Especiais",
];

interface FiltrosProps {
  categoriaAtiva: FiltroCategoria;
  busca: string;
  onCategoriaChange: (categoria: FiltroCategoria) => void;
  onBuscaChange: (busca: string) => void;
}

function Filtros({
  categoriaAtiva,
  busca,
  onCategoriaChange,
  onBuscaChange,
}: FiltrosProps) {
  return (
    <div className="filtros">
      <div
        className="filtros__categorias"
        role="group"
        aria-label="Filtrar por categoria"
      >
        {OPCOES_CATEGORIA.map((categoria) => {
          const ativo = categoria === categoriaAtiva;

          return (
            <button
              key={categoria}
              type="button"
              className={
                ativo
                  ? "filtros__botao filtros__botao--ativo"
                  : "filtros__botao"
              }
              aria-pressed={ativo}
              onClick={() => onCategoriaChange(categoria)}
            >
              {categoria}
            </button>
          );
        })}
      </div>

      <div className="filtros__busca">
        <label htmlFor="busca-sabor" className="sr-only">
          Buscar sabor pelo nome
        </label>
        <Search className="filtros__icone" size={18} aria-hidden="true" />
        <input
          id="busca-sabor"
          className="filtros__campo"
          type="search"
          placeholder="Buscar sabor..."
          value={busca}
          onChange={(event) => onBuscaChange(event.target.value)}
        />
      </div>
    </div>
  );
}

export default Filtros;
