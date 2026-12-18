import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalogo from "./components/Catalogo";
import MonteSeuPote from "./components/MonteSeuPote";
import Carrinho from "./components/Carrinho";
import FormularioPedido from "./components/FormularioPedido";
import Footer from "./components/Footer";
import { useSabores } from "./hooks/useSabores";
import { useCarrinho } from "./hooks/useCarrinho";

function App() {
  const { sabores, carregando, erro } = useSabores();
  const { itens, total, adicionarItem, removerItem, limparCarrinho } =
    useCarrinho();

  return (
    <>
      <Header />
      <main>
        <Hero sabores={sabores} />
        <Catalogo sabores={sabores} carregando={carregando} erro={erro} />
        <MonteSeuPote sabores={sabores} onAdicionar={adicionarItem} />
        <Carrinho itens={itens} total={total} onRemover={removerItem} />
        <FormularioPedido
          itens={itens}
          total={total}
          onConfirmar={limparCarrinho}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
