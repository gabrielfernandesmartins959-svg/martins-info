
import { useEffect, useState, type FormEvent } from "react";
import api from "../services/api";
import type { Categoria } from "../types/Categoria";
import type { Produto } from "../types/Produto";

function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [categoriaId, setCategoriaId] = useState("");

  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [mensagem, setMensagem] = useState("");

  async function carregarDados() {
    try {
      const [respostaProdutos, respostaCategorias] = await Promise.all([
        api.get("/produtos"),
        api.get("/categorias"),
      ]);

      setProdutos(respostaProdutos.data);
      setCategorias(respostaCategorias.data);
    } catch {
      setMensagem(
        "Erro ao carregar dados. Verifique se o backend está ligado."
      );
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function limparFormulario() {
    setNome("");
    setDescricao("");
    setPreco("");
    setQuantidade("");
    setCategoriaId("");
    setIdEditando(null);
  }

  async function salvarProduto(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const produto = {
      nome,
      descricao,
      preco: Number(preco),
      quantidade: Number(quantidade),
      categoria: {
        id: Number(categoriaId),
      },
    };

    try {
      if (idEditando !== null) {
        await api.put(`/produtos/${idEditando}`, produto);
        setMensagem("Produto atualizado com sucesso!");
      } else {
        await api.post("/produtos", produto);
        setMensagem("Produto cadastrado com sucesso!");
      }

      limparFormulario();
      await carregarDados();
    } catch {
      setMensagem(
        "Erro ao salvar produto. Confira os dados e a categoria selecionada."
      );
    }
  }

  function editarProduto(produto: Produto) {
    setIdEditando(produto.id!);
    setNome(produto.nome);
    setDescricao(produto.descricao);
    setPreco(String(produto.preco));
    setQuantidade(String(produto.quantidade));
    setCategoriaId(String(produto.categoria.id));
    setMensagem("");
  }

  async function excluirProduto(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este produto?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/produtos/${id}`);
      setMensagem("Produto excluído com sucesso!");
      await carregarDados();
    } catch {
      setMensagem("Não foi possível excluir o produto.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Gerenciamento de Produtos
        </h1>
        <p className="mt-2 text-slate-600">
          Cadastre e organize os produtos da Martins Informática.
        </p>
      </div>

      {mensagem && (
        <div className="rounded-lg bg-blue-100 p-4 text-blue-800">
          {mensagem}
        </div>
      )}

      <form
        onSubmit={salvarProduto}
        className="space-y-4 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-semibold text-slate-800">
          {idEditando !== null ? "Editar produto" : "Novo produto"}
        </h2>

        <div>
          <label className="mb-1 block font-medium text-slate-700">
            Nome do produto
          </label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 p-3"
            placeholder="Ex.: Notebook Dell"
          />
        </div>

        <div>
          <label className="mb-1 block font-medium text-slate-700">
            Descrição
          </label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3"
            placeholder="Descrição do produto"
            rows={3}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block font-medium text-slate-700">
              Preço (R$)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 p-3"
              placeholder="Ex.: 2500.00"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium text-slate-700">
              Quantidade em estoque
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 p-3"
              placeholder="Ex.: 10"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block font-medium text-slate-700">
            Categoria
          </label>
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 p-3"
          >
            <option value="">Selecione uma categoria</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            {idEditando !== null ? "Atualizar produto" : "Cadastrar produto"}
          </button>

          {idEditando !== null && (
            <button
              type="button"
              onClick={limparFormulario}
              className="rounded-lg bg-slate-200 px-5 py-3 font-semibold text-slate-800"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold text-slate-800">
          Produtos cadastrados
        </h2>

        {produtos.length === 0 ? (
          <p className="text-slate-500">Nenhum produto cadastrado.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b bg-slate-100">
                  <th className="p-3">ID</th>
                  <th className="p-3">Produto</th>
                  <th className="p-3">Preço</th>
                  <th className="p-3">Estoque</th>
                  <th className="p-3">Categoria</th>
                  <th className="p-3">Ações</th>
                </tr>
              </thead>

              <tbody>
                {produtos.map((produto) => (
                  <tr key={produto.id} className="border-b">
                    <td className="p-3">{produto.id}</td>
                    <td className="p-3">{produto.nome}</td>
                    <td className="p-3">
                      {Number(produto.preco).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </td>
                    <td className="p-3">{produto.quantidade}</td>
                    <td className="p-3">
                      {categorias.find(
                        (categoria) => categoria.id === produto.categoria.id
                      )?.nome ?? `Categoria ${produto.categoria.id}`}
                    </td>
                    <td className="space-x-2 p-3">
                      <button
                        type="button"
                        onClick={() => editarProduto(produto)}
                        className="rounded bg-amber-500 px-3 py-2 text-white"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => excluirProduto(produto.id!)}
                        className="rounded bg-red-600 px-3 py-2 text-white"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProdutosPage;
