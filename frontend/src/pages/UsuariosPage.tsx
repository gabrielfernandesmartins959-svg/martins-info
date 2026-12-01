import { useEffect, useState } from "react";
import Botao from "../components/Botao";
import type { FormEvent } from "react";

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

const API = "http://localhost:8080/usuarios";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarUsuarios() {
    setCarregando(true);
    setErro("");

    try {
      const resposta = await fetch(API);

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os usuários.");
      }

      const dados = await resposta.json();

      // Compatível com listas simples e respostas paginadas do Spring Data REST.
      setUsuarios(
        Array.isArray(dados) ? dados : dados._embedded?.usuarios ?? []
      );
    } catch {
      setErro("Não foi possível conectar ao backend. Verifique se ele está ligado.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    void carregarUsuarios();
  }, []);

  async function cadastrarUsuario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro("");
    setSucesso("");

    try {
      const resposta = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email }),
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível cadastrar o usuário.");
      }

      setNome("");
      setEmail("");
      setSucesso("Usuário cadastrado com sucesso!");
      await carregarUsuarios();
    } catch (erroCadastro) {
      setErro(
        erroCadastro instanceof Error
          ? erroCadastro.message
          : "Erro ao cadastrar usuário."
      );
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Usuários</h2>
        <p className="mt-2 text-slate-600">
          Cadastre e consulte os usuários do sistema.
        </p>
      </div>

      <form
        onSubmit={cadastrarUsuario}
        className="space-y-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:p-6"
      >
        <h3 className="text-xl font-semibold">Cadastrar usuário</h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Nome</span>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              required
              placeholder="Nome completo"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium">E-mail</span>
            <input
              type="email"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              required
              placeholder="usuario@exemplo.com"
            />
          </label>
        </div>

        <Botao type="submit">Cadastrar usuário</Botao>
      </form>

      {erro && (
        <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-800">
          {erro}
        </p>
      )}

      {sucesso && (
        <p className="rounded-lg bg-green-100 p-3 text-green-800">
          {sucesso}
        </p>
      )}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">Lista de usuários</h3>
          <Botao variante="neutro" onClick={() => void carregarUsuarios()}>
            Atualizar lista
          </Botao>
        </div>

        {carregando ? (
          <p className="text-slate-600">Carregando usuários...</p>
        ) : usuarios.length === 0 ? (
          <p className="rounded-xl bg-white p-5 text-slate-600 shadow-sm">
            Nenhum usuário cadastrado.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((usuario) => (
              <article
                key={usuario.id}
                className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
              >
                <h4 className="break-words text-lg font-semibold text-slate-900">
                  {usuario.nome}
                </h4>
                <p className="mt-2 break-words text-sm text-slate-600">
                  {usuario.email}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  ID: {usuario.id}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}