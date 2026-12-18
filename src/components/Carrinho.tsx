import { ShoppingBag, Trash2 } from "lucide-react";
import type { ItemCarrinho } from "../types";
import { formatarMoeda } from "../utils/formatarMoeda";
import { TAMANHOS } from "../utils/pote";
import "./Carrinho.css";

interface CarrinhoProps {
  itens: ItemCarrinho[];
  total: number;
  onRemover: (id: string) => void;
}

function Carrinho({ itens, total, onRemover }: CarrinhoProps) {
  const vazio = itens.length === 0;

  return (
    <section
      id="carrinho"
      className="carrinho"
      aria-labelledby="carrinho-titulo"
    >
      <div className="container">
        <h2 id="carrinho-titulo">Seu pedido</h2>

        {vazio ? (
          <div className="carrinho__vazio">
            <ShoppingBag size={40} aria-hidden="true" />
            <p>Seu pedido está vazio.</p>
            <a href="#monte-seu-pote" className="botao botao--secundario">
              Montar um pote
            </a>
          </div>
        ) : (
          <>
            <ul className="carrinho__lista">
              {itens.map((item, indice) => {
                const tamanho = TAMANHOS[item.tamanho];

                return (
                  <li key={item.id} className="carrinho__item">
                    <div className="carrinho__info">
                      <h3 className="carrinho__nome">
                        Pote {tamanho.nome} ({tamanho.id})
                      </h3>
                      <p className="carrinho__detalhe">
                        <span className="carrinho__rotulo">Sabores:</span>{" "}
                        {item.sabores.join(", ")}
                      </p>
                      {item.coberturas.length > 0 && (
                        <p className="carrinho__detalhe">
                          <span className="carrinho__rotulo">Coberturas:</span>{" "}
                          {item.coberturas.join(", ")}
                        </p>
                      )}
                    </div>

                    <div className="carrinho__acoes">
                      <span className="carrinho__preco">
                        {formatarMoeda(item.total)}
                      </span>
                      <button
                        type="button"
                        className="carrinho__remover"
                        onClick={() => onRemover(item.id)}
                        aria-label={`Remover pote ${indice + 1}, ${tamanho.nome}`}
                      >
                        <Trash2 size={18} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="carrinho__rodape">
              <p className="carrinho__total" aria-live="polite">
                Total do pedido: <strong>{formatarMoeda(total)}</strong>
              </p>
              <a href="#pedido" className="botao">
                Finalizar pedido
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Carrinho;
