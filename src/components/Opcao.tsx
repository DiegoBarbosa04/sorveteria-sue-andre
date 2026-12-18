import "./Opcao.css";

interface OpcaoProps {
  tipo: "radio" | "checkbox";
  nome?: string;
  titulo: string;
  detalhe?: string;
  marcado: boolean;
  desabilitado?: boolean;
  onAlterar: () => void;
}

function Opcao({
  tipo,
  nome,
  titulo,
  detalhe,
  marcado,
  desabilitado = false,
  onAlterar,
}: OpcaoProps) {
  return (
    <label className="opcao">
      <input
        className="opcao__controle"
        type={tipo}
        name={nome}
        checked={marcado}
        disabled={desabilitado}
        onChange={onAlterar}
      />
      <span className="opcao__texto">
        <span className="opcao__titulo">{titulo}</span>
        {detalhe && <span className="opcao__detalhe">{detalhe}</span>}
      </span>
    </label>
  );
}

export default Opcao;
