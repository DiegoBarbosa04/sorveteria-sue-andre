import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ItemCarrinho, Pote, Sabor } from "../types";
import { formatarMoeda } from "../utils/formatarMoeda";
import {
  COBERTURAS,
  POTE_INICIAL,
  PRECO_COBERTURA,
  TAMANHOS,
  adicionarBola,
  alternarCobertura,
  atingiuLimite,
  contarBolas,
  criarItemCarrinho,
  podeAdicionarBola,
  removerBola,
  trocarTamanho,
} from "../utils/pote";
import ContadorSabor from "./ContadorSabor";
import Opcao from "./Opcao";
import ResumoPote from "./ResumoPote";
import "./MonteSeuPote.css";

interface MonteSeuPoteProps {
  sabores: Sabor[];
  onAdicionar: (item: ItemCarrinho) => void;
}

function MonteSeuPote({ sabores, onAdicionar }: MonteSeuPoteProps) {
  const [pote, setPote] = useState<Pote>(POTE_INICIAL);
  const [mensagem, setMensagem] = useState("");

  const limite = TAMANHOS[pote.tamanho].bolas;

  function atualizarPote(novoPote: Pote) {
    setPote(novoPote);
    setMensagem("");
  }

  function adicionarAoPedido(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (pote.sabores.length === 0) return;

    onAdicionar(criarItemCarrinho(pote, sabores));
    setPote(POTE_INICIAL);
    setMensagem("Pote adicionado ao pedido!");
  }

  return (
    <section id="monte-seu-pote" className="pote" aria-labelledby="pote-titulo">
      <div className="container">
        <h2 id="pote-titulo">Monte seu pote</h2>

        <form className="pote__form" onSubmit={adicionarAoPedido}>
          <div className="pote__opcoes">
            <fieldset className="pote__grupo">
              <legend className="pote__legenda">1. Escolha o tamanho</legend>
              <div className="pote__lista">
                {Object.values(TAMANHOS).map((tamanho) => (
                  <Opcao
                    key={tamanho.id}
                    tipo="radio"
                    nome="tamanho"
                    titulo={`${tamanho.id} · ${tamanho.nome}`}
                    detalhe={`${tamanho.bolas} bolas · ${formatarMoeda(tamanho.preco)}`}
                    marcado={pote.tamanho === tamanho.id}
                    onAlterar={() =>
                      atualizarPote(trocarTamanho(pote, tamanho.id))
                    }
                  />
                ))}
              </div>
            </fieldset>

            <fieldset className="pote__grupo">
              <legend className="pote__legenda">
                2. Escolha os sabores ({pote.sabores.length} de {limite} bolas)
              </legend>
              <p className="pote__aviso" aria-live="polite">
                {atingiuLimite(pote) &&
                  "Pote cheio. Remova uma bola para trocar."}
              </p>
              <ul className="pote__lista">
                {sabores.map((sabor) => (
                  <ContadorSabor
                    key={sabor.id}
                    sabor={sabor}
                    quantidade={contarBolas(pote, sabor.id)}
                    podeAdicionar={podeAdicionarBola(pote, sabor)}
                    onAdicionar={() =>
                      atualizarPote(adicionarBola(pote, sabor))
                    }
                    onRemover={() => atualizarPote(removerBola(pote, sabor.id))}
                  />
                ))}
              </ul>
            </fieldset>

            <fieldset className="pote__grupo">
              <legend className="pote__legenda">
                3. Coberturas (opcional, {formatarMoeda(PRECO_COBERTURA)} cada)
              </legend>
              <div className="pote__lista">
                {COBERTURAS.map((cobertura) => (
                  <Opcao
                    key={cobertura.id}
                    tipo="checkbox"
                    titulo={cobertura.nome}
                    marcado={pote.coberturas.includes(cobertura.id)}
                    onAlterar={() =>
                      atualizarPote(alternarCobertura(pote, cobertura.id))
                    }
                  />
                ))}
              </div>
            </fieldset>
          </div>

          <ResumoPote pote={pote} sabores={sabores} mensagem={mensagem} />
        </form>
      </div>
    </section>
  );
}

export default MonteSeuPote;
