import type { Pote, Sabor } from "../types";
import { formatarMoeda } from "../utils/formatarMoeda";
import {
  TAMANHOS,
  calcularTotalPote,
  nomesDasCoberturas,
  nomesDosSabores,
} from "../utils/pote";
import "./ResumoPote.css";

interface ResumoPoteProps {
  pote: Pote;
  sabores: Sabor[];
  mensagem: string;
}

function listar(itens: string[], textoVazio: string): string {
  return itens.length > 0 ? itens.join(", ") : textoVazio;
}

function ResumoPote({ pote, sabores, mensagem }: ResumoPoteProps) {
  const tamanho = TAMANHOS[pote.tamanho];
  const semSabores = pote.sabores.length === 0;

  return (
    <div className="resumo">
      <h3>Resumo do pote</h3>

      <dl className="resumo__lista">
        <div className="resumo__item">
          <dt>Tamanho</dt>
          <dd>
            {tamanho.id} · {tamanho.bolas} bolas
          </dd>
        </div>
        <div className="resumo__item">
          <dt>Sabores</dt>
          <dd>{listar(nomesDosSabores(pote, sabores), "Nenhum")}</dd>
        </div>
        <div className="resumo__item">
          <dt>Coberturas</dt>
          <dd>{listar(nomesDasCoberturas(pote), "Nenhuma")}</dd>
        </div>
      </dl>

      <p className="resumo__total" aria-live="polite">
        Total: <strong>{formatarMoeda(calcularTotalPote(pote))}</strong>
      </p>

      <button
        type="submit"
        className="botao resumo__botao"
        disabled={semSabores}
      >
        Adicionar ao pedido
      </button>

      {semSabores && !mensagem && (
        <p className="resumo__dica">Escolha pelo menos 1 sabor.</p>
      )}

      <p className="resumo__mensagem" role="status">
        {mensagem}
      </p>
    </div>
  );
}

export default ResumoPote;
