import { useEffect, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { CircleCheck } from "lucide-react";
import type {
  DadosPedido,
  ErrosPedido,
  ItemCarrinho,
  PedidoConfirmado,
} from "../types";
import { formatarMoeda } from "../utils/formatarMoeda";
import { TAMANHOS } from "../utils/pote";
import {
  DADOS_VAZIOS,
  formatarTelefone,
  validarPedido,
} from "../utils/validarPedido";
import Campo from "./Campo";
import "./FormularioPedido.css";

interface FormularioPedidoProps {
  itens: ItemCarrinho[];
  total: number;
  onConfirmar: () => void;
}

function FormularioPedido({
  itens,
  total,
  onConfirmar,
}: FormularioPedidoProps) {
  const [dados, setDados] = useState<DadosPedido>(DADOS_VAZIOS);
  const [erros, setErros] = useState<ErrosPedido>({});
  const [tentouEnviar, setTentouEnviar] = useState(false);
  const [pedido, setPedido] = useState<PedidoConfirmado | null>(null);
  const sucessoRef = useRef<HTMLDivElement>(null);

  const carrinhoVazio = itens.length === 0;

  useEffect(() => {
    if (pedido) sucessoRef.current?.focus();
  }, [pedido]);

  function alterarCampo(campo: keyof DadosPedido, valor: string) {
    const novosDados = { ...dados, [campo]: valor };
    setDados(novosDados);

    if (tentouEnviar) setErros(validarPedido(novosDados));
  }

  function enviarPedido(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (carrinhoVazio) return;

    setTentouEnviar(true);
    const novosErros = validarPedido(dados);
    setErros(novosErros);

    const primeiroErro = Object.keys(novosErros)[0];
    if (primeiroErro) {
      const campo = evento.currentTarget.elements.namedItem(primeiroErro);
      if (campo instanceof HTMLElement) campo.focus();
      return;
    }

    setPedido({ nome: dados.nome.trim(), itens, total });
    onConfirmar();
    setDados(DADOS_VAZIOS);
    setErros({});
    setTentouEnviar(false);
  }

  return (
    <section id="pedido" className="pedido" aria-labelledby="pedido-titulo">
      <div className="container">
        <h2 id="pedido-titulo">Finalizar pedido</h2>

        {pedido ? (
          <div
            ref={sucessoRef}
            className="pedido__sucesso"
            role="status"
            tabIndex={-1}
          >
            <CircleCheck size={40} aria-hidden="true" />
            <h3>Pedido confirmado!</h3>
            <p>Obrigado, {pedido.nome}! Seu pedido já está sendo preparado.</p>

            <ul className="pedido__itens">
              {pedido.itens.map((item) => (
                <li key={item.id}>
                  <strong>Pote {TAMANHOS[item.tamanho].nome}:</strong>{" "}
                  {item.sabores.join(", ")}
                  {item.coberturas.length > 0 &&
                    ` + ${item.coberturas.join(", ")}`}{" "}
                  · {formatarMoeda(item.total)}
                </li>
              ))}
            </ul>

            <p className="pedido__total">
              Total: <strong>{formatarMoeda(pedido.total)}</strong>
            </p>

            <button
              type="button"
              className="botao botao--secundario"
              onClick={() => setPedido(null)}
            >
              Fazer novo pedido
            </button>
          </div>
        ) : (
          <form className="pedido__form" noValidate onSubmit={enviarPedido}>
            <p className="pedido__intro">Todos os campos são obrigatórios.</p>

            <div className="pedido__campos">
              <Campo
                nome="nome"
                rotulo="Nome"
                valor={dados.nome}
                erro={erros.nome}
                autoComplete="name"
                onAlterar={(valor) => alterarCampo("nome", valor)}
              />
              <Campo
                nome="telefone"
                rotulo="Telefone"
                tipo="tel"
                dica="Com DDD, ex.: (21) 98765-4321"
                valor={dados.telefone}
                erro={erros.telefone}
                autoComplete="tel"
                inputMode="numeric"
                onAlterar={(valor) =>
                  alterarCampo("telefone", formatarTelefone(valor))
                }
              />
              <Campo
                nome="email"
                rotulo="E-mail"
                tipo="email"
                valor={dados.email}
                erro={erros.email}
                autoComplete="email"
                className="campo--largo"
                onAlterar={(valor) => alterarCampo("email", valor)}
              />
              <Campo
                nome="endereco"
                rotulo="Endereço de entrega"
                dica="Rua, número, bairro e complemento"
                valor={dados.endereco}
                erro={erros.endereco}
                autoComplete="street-address"
                className="campo--largo"
                onAlterar={(valor) => alterarCampo("endereco", valor)}
              />
            </div>

            {carrinhoVazio ? (
              <p className="pedido__aviso">
                Seu pedido está vazio.{" "}
                <a href="#monte-seu-pote">Monte um pote</a> para finalizar.
              </p>
            ) : (
              <p className="pedido__resumo">
                {itens.length} {itens.length === 1 ? "pote" : "potes"} ·{" "}
                <strong>{formatarMoeda(total)}</strong>
              </p>
            )}

            <button
              type="submit"
              className="botao pedido__botao"
              disabled={carrinhoVazio}
            >
              Confirmar pedido
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default FormularioPedido;
