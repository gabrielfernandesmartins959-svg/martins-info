
import { Link } from "react-router-dom";

const servicos = [
  {
    icone: "💻",
    titulo: "Manutenção de computadores",
    descricao:
      "Cuidados preventivos e corretivos para computadores, buscando melhorar o desempenho e prolongar a vida útil dos equipamentos.",
    itens: ["Diagnóstico de problemas", "Manutenção preventiva", "Melhoria de desempenho"],
  },
  {
    icone: "🔧",
    titulo: "Assistência técnica",
    descricao:
      "Auxílio na identificação e resolução de problemas técnicos em equipamentos de informática.",
    itens: ["Análise de equipamentos", "Identificação de falhas", "Orientação técnica"],
  },
  {
    icone: "🛡️",
    titulo: "Suporte em informática",
    descricao:
      "Ajuda com dúvidas, configurações e dificuldades relacionadas ao uso de computadores e sistemas.",
    itens: ["Configuração de sistemas", "Orientação ao usuário", "Suporte tecnológico"],
  },
  {
    icone: "⚡",
    titulo: "Otimização de sistemas",
    descricao:
      "Ajustes e configurações para buscar uma experiência de uso mais rápida e eficiente.",
    itens: ["Organização do sistema", "Configurações", "Análise de desempenho"],
  },
];

const produtos = [
  {
    icone: "💻",
    titulo: "Computadores e notebooks",
    descricao:
      "Equipamentos para estudos, trabalho, produtividade e entretenimento.",
  },
  {
    icone: "⌨️",
    titulo: "Teclados e mouses",
    descricao:
      "Acessórios para melhorar a praticidade e o conforto durante o uso.",
  },
  {
    icone: "🖥️",
    titulo: "Monitores",
    descricao:
      "Opções de telas para diferentes necessidades de trabalho e lazer.",
  },
  {
    icone: "🔌",
    titulo: "Componentes e acessórios",
    descricao:
      "Peças e acessórios para complementar ou atualizar seu computador.",
  },
];

const diferenciais = [
  "Atendimento atencioso",
  "Soluções acessíveis",
  "Compromisso com a qualidade",
  "Orientação ao cliente",
];

export default function Servicos() {
  return (
    <div className="space-y-12">
      <section className="rounded-3xl bg-slate-950 px-8 py-16 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-blue-400">
          Martins Info
        </p>

        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
          Nossos serviços e produtos
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          Soluções em tecnologia, informática e equipamentos para facilitar
          seu dia a dia.
        </p>
      </section>

      <section>
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Soluções em tecnologia
          </h2>

          <p className="mt-3 text-slate-600">
            Confira os serviços que a Martins Info oferece.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {servicos.map((servico) => (
            <article
              key={servico.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-5xl">{servico.icone}</span>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {servico.titulo}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {servico.descricao}
              </p>

              <ul className="mt-5 space-y-3">
                {servico.itens.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-700">
                    <span className="font-bold text-green-600">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8">
          <p className="font-bold uppercase tracking-widest text-blue-600">
            Nossa loja
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            Produtos de informática
          </h2>

          <p className="mt-3 text-slate-600">
            Conheça algumas categorias de produtos disponíveis na Martins Info.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map((produto) => (
            <article
              key={produto.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-5xl">{produto.icone}</span>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {produto.titulo}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {produto.descricao}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/produtos"
            className="inline-block rounded-xl bg-blue-700 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
          >
            Conhecer produtos
          </Link>
        </div>
      </section>

      <section className="rounded-3xl bg-slate-100 p-8 md:p-12">
        <h2 className="text-3xl font-extrabold text-slate-900">
          Por que escolher a Martins Info?
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Acreditamos que a tecnologia deve ser uma aliada. Por isso,
          buscamos oferecer produtos de qualidade, soluções acessíveis
          e atendimento atencioso.
        </p>

        <ul className="mt-7 space-y-4">
          {diferenciais.map((item) => (
            <li key={item} className="flex items-center gap-3 text-slate-700">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-blue-700 p-8 text-center text-white md:p-12">
        <h2 className="text-3xl font-extrabold">
          Precisa de uma solução?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
          Entre em contato com a Martins Info para conversar sobre
          suas necessidades.
        </p>

        <a
          href="https://wa.me/5562986293897"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-xl bg-white px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
        >
          Fale pelo WhatsApp
        </a>
      </section>
    </div>
  );
}
