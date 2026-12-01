
import { useEffect, useState } from "react";
import axios from "axios";
import Botao from "../components/Botao";
import type { Usuario } from "../types/Usuario";
import type { Permissao } from "../types/Permissao";

const API = "http://localhost:8080";

export default function UsuarioPermissoesPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [usuarioId, setUsuarioId] = useState("");
  const [selecionadas, setSelecionadas] = useState<number[]>([]);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        const [resUsuarios, resPermissoes] = await Promise.all([
          axios.get(`${API}/usuarios`),
          axios.get(`${API}/permissoes`),
        ]);

        const listaUsuarios =
          resUsuarios.data._embedded?.usuarios ?? resUsuarios.data;

        const listaPermissoes =
          resPermissoes.data._embedded?.permissoes ?? resPermissoes.data;

        setUsuarios(listaUsuarios);
        setPermissoes(listaPermissoes);
      } catch {
        setErro("Não foi possível carregar os dados. Verifique se o backend está rodando.");
      }
    }

    carregarDados();
  }, []);

  function selecionarUsuario(id: string) {
    setUsuarioId(id);
    setMensagem("");
    setErro("");

    const usuario = usuarios.find((item) => String(item.id) === id);

    setSelecionadas(
      usuario?.permissoes?.map((permissao) => permissao.id) ?? []
    );
  }

  function alternarPermissao(id: number) {
    setSelecionadas((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );

    setMensagem("");
  }

  async function salvarPermissoes() {
    if (!usuarioId) {
      setErro("Selecione um usuário antes de salvar.");
      return;
    }

    try {
      await axios.put(
        `${API}/usuarios/${usuarioId}/permissoes`,
        selecionadas
      );

      setMensagem("Permissões salvas!");
      setErro("");
    } catch {
      setErro("Não foi possível salvar as permissões.");
      setMensagem("");
    }
  }

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">
          Permissões dos usuários
        </h2>
        <p className="mt-2 text-slate-600">
          Escolha um usuário e defina quais permissões ele poderá ter.
        </p>
      </header>

      <div className="rounded-xl bg-white p-5 shadow-sm md:p-6">
        <label
          htmlFor="usuario"
          className="mb-2 block font-semibold text-slate-700"
        >
          Usuário
        </label>

        <select
          id="usuario"
          value={usuarioId}
          onChange={(event) => selecionarUsuario(event.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value="">Selecione um usuário</option>
          {usuarios.map((usuario) => (
            <option key={usuario.id} value={usuario.id}>
              {usuario.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl bg-white p-5 shadow-sm md:p-6">
        <h3 className="mb-4 text-xl font-bold text-slate-900">
          Permissões disponíveis
        </h3>

        {permissoes.length === 0 ? (
          <p className="text-slate-500">
            Nenhuma permissão encontrada.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {permissoes.map((permissao) => (
              <label
                key={permissao.id}
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50"
              >
                <input
                  type="checkbox"
                  checked={selecionadas.includes(permissao.id)}
                  onChange={() => alternarPermissao(permissao.id)}
                  className="mt-1 h-4 w-4 accent-blue-600"
                />

                <span>
                  <span className="block font-semibold text-slate-800">
                    {permissao.nome}
                  </span>
                  {permissao.descricao && (
                    <span className="mt-1 block text-sm text-slate-500">
                      {permissao.descricao}
                    </span>
                  )}
                </span>
              </label>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Botao
            variante="sucesso"
            onClick={salvarPermissoes}
            disabled={!usuarioId}
          >
            Salvar permissões
          </Botao>

          {mensagem && (
            <p className="font-medium text-green-700" role="status">
              {mensagem}
            </p>
          )}

          {erro && (
            <p className="font-medium text-red-600" role="alert">
              {erro}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
