import Header from "./components/Header";
import Hero from "./components/Hero";
import Catalogo from "./components/Catalogo";
import MonteSeuPote from "./components/MonteSeuPote";
import Carrinho from "./components/Carrinho";
import FormularioPedido from "./components/FormularioPedido";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Catalogo />
        <MonteSeuPote />
        <Carrinho />
        <FormularioPedido />
      </main>
      <Footer />
    </>
  );
}

export default App;
