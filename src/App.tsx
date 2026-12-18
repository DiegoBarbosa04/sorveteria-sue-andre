import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalogo from "./components/Catalogo";
import MonteSeuPote from "./components/MonteSeuPote";
import Carrinho from "./components/Carrinho";
import FormularioPedido from "./components/FormularioPedido";
import Footer from "./components/Footer";
import { useSabores } from "./hooks/useSabores";
import { useState } from "react";
import type { ItemCarrinho } from "./types";

function App() {
  const { sabores, carregando, erro } = useSabores();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  function adicionarAoCarrinho(item: ItemCarrinho) {
    setCarrinho((itensAtuais) => [...itensAtuais, item]);
  }

  return (
    <>
      <Header />
      <main>
        <Hero sabores={sabores} />
        <Catalogo sabores={sabores} carregando={carregando} erro={erro} />
        <MonteSeuPote sabores={sabores} onAdicionar={adicionarAoCarrinho} />
        <Carrinho itens={carrinho} />
        <FormularioPedido />
      </main>
      <Footer />
    </>
  );
}

export default App;
