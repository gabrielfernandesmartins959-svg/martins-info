
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

interface Permissao {
  id: number;
  nome: string;
  descricao: string;
}

const API = "http://localhost:8080";

export default function PermissaoDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [permissao, setPermissao] = useState<Permissao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!id) {
      setErro("ID da permissão não informado.");
      setCarregando(false);
      return;
    }

    axios
      .get<Permissao>(`${API}/permissoes/${id}`)
      .then((resposta) => {
        setPermissao(resposta.data);
      })
      .catch(() => {
        setErro("Não foi possível carregar os detalhes da permissão.");
      })
      .finally(() => {
        setCarregando(false);
      });
  }, [id]);

  if (carregando) {
    return <p>Carregando permissão...</p>;
  }

  if (erro) {
    return (
      <div>
        <p>{erro}</p>
        <Link to="/permissoes">Voltar para permissões</Link>
      </div>
    );
  }

  if (!permissao) {
    return <p>Permissão não encontrada.</p>;
  }

  return (
    <div>
      <h1>Detalhes da Permissão</h1>

      <p>
        <strong>ID:</strong> {permissao.id}
      </p>

      <p>
        <strong>Nome:</strong> {permissao.nome}
      </p>

      <p>
        <strong>Descrição:</strong> {permissao.descricao}
      </p>

      <Link to="/permissoes">Voltar para permissões</Link>
    </div>
  );
}
