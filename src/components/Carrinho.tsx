import type { ItemCarrinho } from "../types";

interface CarrinhoProps {
  itens: ItemCarrinho[];
}

function Carrinho({ itens }: CarrinhoProps) {
  return (
    <section id="carrinho" aria-labelledby="carrinho-titulo">
      <div className="container">
        <h2 id="carrinho-titulo">Seu pedido</h2>
        <p>{itens.length} pote(s) no pedido.</p>
      </div>
    </section>
  );
}

export default Carrinho;
