import type { InputHTMLAttributes } from "react";
import "./Campo.css";

interface CampoProps {
  nome: string;
  rotulo: string;
  tipo?: InputHTMLAttributes<HTMLInputElement>["type"];
  valor: string;
  erro?: string;
  dica?: string;
  autoComplete: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  className?: string;
  onAlterar: (valor: string) => void;
}

function Campo({
  nome,
  rotulo,
  tipo = "text",
  valor,
  erro,
  dica,
  autoComplete,
  inputMode,
  className = "",
  onAlterar,
}: CampoProps) {
  const id = `pedido-${nome}`;
  const idDica = `${id}-dica`;
  const idErro = `${id}-erro`;

  const descricao = [dica && idDica, erro && idErro].filter(Boolean).join(" ");

  return (
    <div className={`campo ${className}`.trim()}>
      <label htmlFor={id} className="campo__rotulo">
        {rotulo}
      </label>

      <input
        id={id}
        name={nome}
        type={tipo}
        className="campo__input"
        value={valor}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required
        aria-invalid={Boolean(erro)}
        aria-describedby={descricao || undefined}
        onChange={(evento) => onAlterar(evento.target.value)}
      />

      {dica && (
        <p id={idDica} className="campo__dica">
          {dica}
        </p>
      )}

      {erro && (
        <p id={idErro} className="campo__erro">
          {erro}
        </p>
      )}
    </div>
  );
}

export default Campo;
