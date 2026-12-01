
import { useState } from "react";
import type { FormEvent } from "react";

export default function Contato() {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviarMensagem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const texto = `Olá! Meu nome é ${nome}.\n\n${mensagem}`;
    const url = `https://wa.me/5562986293897?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-10">
      {/* Cabeçalho */}
      <section className="rounded-3xl bg-slate-950 px-8 py-14 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-blue-400">
          Fale conosco
        </p>

        <h1 className="mt-4 text-4xl font-extrabold">
          Entre em contato
        </h1>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
          Estamos à disposição para atender você e ajudar com suas
          necessidades de tecnologia e informática.
        </p>
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Formulário */}
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Envie sua mensagem
          </h2>

          <p className="mt-2 text-slate-600">
            Preencha os campos abaixo para iniciar uma conversa.
          </p>

          <form onSubmit={enviarMensagem} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Seu nome
              </label>

              <input
                type="text"
                required
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Digite seu nome"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Mensagem
              </label>

              <textarea
                required
                rows={5}
                value={mensagem}
                onChange={(event) => setMensagem(event.target.value)}
                placeholder="Como podemos ajudar?"
                className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-green-600 px-6 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Enviar pelo WhatsApp
            </button>
          </form>
        </section>

        {/* Informações da empresa */}
        <section className="rounded-2xl bg-blue-50 p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Martins Info
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Tecnologia, assistência técnica e soluções em informática.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <p className="font-bold text-slate-900">WhatsApp</p>
              <p className="mt-1 text-slate-600">(62) 98629-3897</p>
            </div>

            <div>
              <p className="font-bold text-slate-900">Atendimento</p>
              <p className="mt-1 text-slate-600">
                Entre em contato para consultar nossos serviços.
              </p>
            </div>

            <a
              href="https://wa.me/5562986293897"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-green-600 px-6 py-3 font-bold text-white transition hover:bg-green-700"
            >
              Conversar pelo WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
