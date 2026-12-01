
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

interface Cliente {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  email: string;
  endereco: string;
}

const API_URL = "http://localhost:8080/clientes";

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [endereco, setEndereco] = useState("");
  const [idEdicao, setIdEdicao] = useState<number | null>(null);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function carregarClientes() {
    try {
      const resposta = await fetch(API_URL);

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os clientes.");
      }

      const dados = await resposta.json();
      setClientes(dados);
      setErro("");
    } catch {
      setErro("Erro ao conectar com o servidor.");
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  function limparFormulario() {
    setNome("");
    setCpf("");
    setTelefone("");
    setEmail("");
    setEndereco("");
    setIdEdicao(null);
  }

  async function salvarCliente(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensagem("");
    setErro("");

    const cliente = {
      nome,
      cpf,
      telefone,
      email,
      endereco,
    };

    try {
      const resposta = await fetch(
        idEdicao ? `${API_URL}/${idEdicao}` : API_URL,
        {
          method: idEdicao ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(cliente),
        }
      );

      if (!resposta.ok) {
        throw new Error("Não foi possível salvar o cliente.");
      }

      setMensagem(
        idEdicao
          ? "Cliente atualizado com sucesso!"
          : "Cliente cadastrado com sucesso!"
      );

      limparFormulario();
      await carregarClientes();
    } catch {
      setErro("Erro ao salvar. Verifique o servidor.");
    }
  }

  function editarCliente(cliente: Cliente) {
    setIdEdicao(cliente.id);
    setNome(cliente.nome);
    setCpf(cliente.cpf || "");
    setTelefone(cliente.telefone);
    setEmail(cliente.email || "");
    setEndereco(cliente.endereco || "");
    setMensagem("");
    setErro("");
  }

  async function excluirCliente(id: number) {
    if (!window.confirm("Deseja realmente excluir este cliente?")) {
      return;
    }

    try {
      const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível excluir o cliente.");
      }

      setMensagem("Cliente excluído com sucesso!");
      await carregarClientes();
    } catch {
      setErro("Erro ao excluir o cliente.");
    }
  }

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Gestão de Clientes
      </h1>

      <p className="mb-6 text-gray-600">
        Cadastre e gerencie os clientes da Martins Info.
      </p>

      {mensagem && (
        <p className="mb-4 rounded bg-green-100 p-3 text-green-800">
          {mensagem}
        </p>
      )}

      {erro && (
        <p className="mb-4 rounded bg-red-100 p-3 text-red-800">
          {erro}
        </p>
      )}

      <form
        onSubmit={salvarCliente}
        className="mb-8 grid gap-4 rounded-lg bg-white p-6 shadow md:grid-cols-2"
      >
        <h2 className="text-xl font-semibold md:col-span-2">
          {idEdicao ? "Editar cliente" : "Cadastrar cliente"}
        </h2>

        <input
          className="rounded border p-3"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <input
          className="rounded border p-3"
          placeholder="CPF"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
        />

        <input
          className="rounded border p-3"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          required
        />

        <input
          className="rounded border p-3"
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="rounded border p-3 md:col-span-2"
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />

        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            {idEdicao ? "Salvar alterações" : "Cadastrar cliente"}
          </button>

          {idEdicao !== null && (
            <button
              type="button"
              onClick={limparFormulario}
              className="rounded bg-gray-500 px-5 py-3 text-white"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <section>
        <h2 className="mb-4 text-xl font-semibold">
          Clientes cadastrados ({clientes.length})
        </h2>

        <div className="overflow-x-auto rounded-lg bg-white shadow">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Nome</th>
                <th className="p-3">Telefone</th>
                <th className="p-3">E-mail</th>
                <th className="p-3">Ações</th>
              </tr>
            </thead>

            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id} className="border-t">
                  <td className="p-3">{cliente.nome}</td>
                  <td className="p-3">{cliente.telefone}</td>
                  <td className="p-3">{cliente.email}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => editarCliente(cliente)}
                        className="rounded bg-yellow-500 px-3 py-2 text-white"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => excluirCliente(cliente.id)}
                        className="rounded bg-red-600 px-3 py-2 text-white"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {clientes.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-gray-500">
                    Nenhum cliente cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
