import { Minus, Plus } from "lucide-react";
import type { Sabor } from "../types";
import "./ContadorSabor.css";

interface ContadorSaborProps {
  sabor: Sabor;
  quantidade: number;
  podeAdicionar: boolean;
  onAdicionar: () => void;
  onRemover: () => void;
}

function ContadorSabor({
  sabor,
  quantidade,
  podeAdicionar,
  onAdicionar,
  onRemover,
}: ContadorSaborProps) {
  const classes = [
    "contador",
    quantidade > 0 && "contador--ativo",
    !sabor.disponivel && "contador--esgotado",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={classes}>
      <span className="contador__texto">
        <span className="contador__nome">{sabor.nome}</span>
        {!sabor.disponivel && (
          <span className="contador__detalhe">Esgotado</span>
        )}
      </span>

      <div className="contador__controles">
        <button
          type="button"
          className="contador__botao"
          onClick={onRemover}
          disabled={quantidade === 0}
          aria-label={`Remover uma bola de ${sabor.nome}`}
        >
          <Minus size={16} aria-hidden="true" />
        </button>

        <span className="contador__quantidade" aria-live="polite">
          {quantidade}
          <span className="sr-only">
            {quantidade === 1 ? " bola" : " bolas"} de {sabor.nome}
          </span>
        </span>

        <button
          type="button"
          className="contador__botao"
          onClick={onAdicionar}
          disabled={!podeAdicionar}
          aria-label={`Adicionar uma bola de ${sabor.nome}`}
        >
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export default ContadorSabor;
