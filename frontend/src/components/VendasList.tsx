
import { useEffect, useState } from "react";
import api from "../services/api";
import type { Venda } from "../types/vendas";

export default function VendasList() {
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarVendas() {
      try {
        const response = await api.get("/vendas");

        setVendas(response.data);
      } catch (error) {
        console.error("Erro ao carregar vendas:", error);
        setErro("Erro ao carregar as vendas.");
      } finally {
        setLoading(false);
      }
    }

    carregarVendas();
  }, []);

  if (loading) {
    return <p>Carregando vendas...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }

  return (
    <div>
      <h2>Lista de Vendas</h2>

      {vendas.length === 0 ? (
        <p>Nenhuma venda encontrada.</p>
      ) : (
        vendas.map((venda) => (
          <div key={venda.id}>
            <p>
              <strong>ID:</strong> {venda.id}
            </p>

            <p>
              <strong>Produto:</strong> {venda.produto}
            </p>

            <p>
              <strong>Quantidade:</strong> {venda.quantidade}
            </p>

            <p>
              <strong>Valor:</strong> R$ {venda.valor.toFixed(2)}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}
