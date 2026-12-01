
import { useEffect, useState, type FormEvent } from "react";
import api from "../services/api";
import type { Categoria } from "../types/Categoria";

function CategoriasPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [mensagem, setMensagem] = useState("");

  async function carregarCategorias() {
    try {
      const resposta = await api.get("/categorias");
      setCategorias(resposta.data);
    } catch {
      setMensagem(
        "Erro ao carregar categorias. Verifique se o backend está ligado."
      );
    }
  }

  useEffect(() => {
    carregarCategorias();
  }, []);

  async function salvarCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensagem("");

    const categoria = { nome, descricao };

    try {
      if (idEditando !== null) {
        await api.put(`/categorias/${idEditando}`, categoria);
        setMensagem("Categoria atualizada com sucesso!");
      } else {
        await api.post("/categorias", categoria);
        setMensagem("Categoria cadastrada com sucesso!");
      }

      await carregarCategorias();
      limparFormulario();
    } catch {
      setMensagem(
        "Erro ao salvar categoria. Confira os dados e o backend."
      );
    }
  }

  function editarCategoria(categoria: Categoria) {
    setIdEditando(categoria.id!);
    setNome(categoria.nome);
    setDescricao(categoria.descricao);
    setMensagem("");
  }

  async function excluirCategoria(id: number) {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir esta categoria?"
    );

    if (!confirmar) return;

    try {
      await api.delete(`/categorias/${id}`);
      setMensagem("Categoria excluída com sucesso!");
      await carregarCategorias();
    } catch {
      setMensagem(
        "Não foi possível excluir. Verifique se existem produtos vinculados a esta categoria."
      );
    }
  }

  function limparFormulario() {
    setNome("");
    setDescricao("");
    setIdEditando(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Gerenciamento de Categorias
        </h1>

        <p className="mt-2 text-slate-600">
          Cadastre e organize as categorias de produtos da Martins Informática.
        </p>
      </div>

      {mensagem && (
        <div className="rounded-lg bg-blue-100 p-4 text-blue-800">
          {mensagem}
        </div>
      )}

      <form
        onSubmit={salvarCategoria}
        className="space-y-4 rounded-xl bg-white p-6 shadow"
      >
        <h2 className="text-xl font-semibold text-slate-800">
          {idEditando !== null ? "Editar categoria" : "Nova categoria"}
        </h2>

        <div>
          <label className="mb-1 block font-medium text-slate-700">
            Nome
          </label>

          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 p-3"
            placeholder="Ex.: Informática"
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
            placeholder="Descreva a categoria"
            rows={3}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            {idEditando !== null ? "Atualizar" : "Cadastrar"}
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
          Categorias cadastradas
        </h2>

        {categorias.length === 0 ? (
          <p className="text-slate-500">
            Nenhuma categoria cadastrada.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b bg-slate-100">
                  <th className="p-3">ID</th>
                  <th className="p-3">Nome</th>
                  <th className="p-3">Descrição</th>
                  <th className="p-3">Ações</th>
                </tr>
              </thead>

              <tbody>
                {categorias.map((categoria) => (
                  <tr key={categoria.id} className="border-b">
                    <td className="p-3">{categoria.id}</td>
                    <td className="p-3">{categoria.nome}</td>
                    <td className="p-3">{categoria.descricao}</td>

                    <td className="space-x-2 p-3">
                      <button
                        type="button"
                        onClick={() => editarCategoria(categoria)}
                        className="rounded bg-amber-500 px-3 py-2 text-white"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => excluirCategoria(categoria.id!)}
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

export default CategoriasPage;
