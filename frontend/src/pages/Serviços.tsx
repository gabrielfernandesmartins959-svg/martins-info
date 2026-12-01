import { Link } from "react-router-dom";

const servicos = [
  {
    icone: "💻",
    titulo: "Manutenção de computadores",
    descricao:
      "Cuidados preventivos e corretivos para computadores, buscando melhorar o desempenho e prolongar a vida útil dos equipamentos.",
    itens: [
      "Diagnóstico de problemas",
      "Manutenção preventiva",
      "Melhoria de desempenho",
    ],
  },
  {
    icone: "🔧",
    titulo: "Assistência técnica",
    descricao:
      "Auxílio na identificação e resolução de problemas técnicos em equipamentos de informática.",
    itens: [
      "Análise de equipamentos",
      "Identificação de falhas",
      "Orientação técnica",
    ],
  },
  {
    icone: "🛡️",
    titulo: "Suporte em informática",
    descricao:
      "Ajuda com dúvidas, configurações e dificuldades relacionadas ao uso de computadores e sistemas.",
    itens: [
      "Configuração de sistemas",
      "Orientação ao usuário",
      "Suporte tecnológico",
    ],
  },
  {
    icone: "⚡",
    titulo: "Otimização de sistemas",
    descricao:
      "Ajustes e configurações para buscar uma experiência de uso mais rápida e eficiente.",
    itens: [
      "Organização do sistema",
      "Configurações",
      "Análise de desempenho",
    ],
  },
];

const produtos = [
  {
    icone: "💻",
    titulo: "Notebooks e computadores",
    descricao:
      "Equipamentos para trabalho, estudo e uso pessoal.",
  },
  {
    icone: "⌨️",
    titulo: "Teclados e mouses",
    descricao:
      "Periféricos para melhorar sua experiência de uso.",
  },
  {
    icone: "🖥️",
    titulo: "Monitores",
    descricao:
      "Monitores para diferentes necessidades.",
  },
  {
    icone: "🔌",
    titulo: "Componentes e acessórios",
    descricao:
      "Memórias, SSDs e acessórios de informática.",
  },
];

const diferenciais = [
  "Atendimento próximo e personalizado",
  "Compromisso com a qualidade",
  "Soluções práticas para problemas tecnológicos",
];

export default function Servicos() {
  return (
    <div className="space-y-16 pb-10">

      {/* APRESENTAÇÃO */}
      <section className="rounded-3xl bg-slate-950 px-7 py-14 text-center text-white shadow-xl md:px-14">
        <span className="font-bold uppercase tracking-widest text-blue-300">
          Martins Info
        </span>

        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
          Nossos serviços e produtos
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
          Conheça nossas soluções em tecnologia e informática.
          Estamos aqui para ajudar você a aproveitar melhor seus equipamentos.
        </p>
      </section>

      {/* SERVIÇOS */}
      <section id="solucoes">
        <div className="text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            O que fazemos
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Soluções em tecnologia
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Confira as áreas em que a Martins Info pode ajudar.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicos.map((servico) => (
            <article
              key={servico.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-4xl">{servico.icone}</div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {servico.titulo}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {servico.descricao}
              </p>

              <ul className="mt-5 space-y-3">
                {servico.itens.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                  <span className="font-bold text-green-600">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* PRODUTOS */}
      <section
        id="produtos"
        className="rounded-3xl bg-blue-50 px-6 py-12 md:px-10"
      >
        <div className="text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Nossa loja
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Produtos de informática
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Além de oferecer serviços especializados, a Martins Info
            disponibiliza produtos e acessórios para suas necessidades
            de tecnologia.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map((produto) => (
            <article
              key={produto.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-4xl">{produto.icone}</div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {produto.titulo}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {produto.descricao}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/produtos"
            className="inline-block rounded-xl bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-500"
          >
            Conheça nossos produtos
          </Link>
        </div>
      </section>

      {/* NOSSO COMPROMISSO */}
      <section className="rounded-3xl bg-slate-100 p-8 md:p-12">
        <div className="max-w-2xl">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Nosso compromisso
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Por que escolher a Martins Info?
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Acreditamos que a tecnologia deve ser uma aliada.
            Por isso, buscamos oferecer produtos de qualidade,
            soluções acessíveis e atendimento atencioso.
          </p>

          <ul className="mt-7 space-y-4">
            {diferenciais.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-slate-700"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTATO */}
      <section className="rounded-3xl bg-blue-700 px-7 py-12 text-center text-white md:px-12">
        <h2 className="text-3xl font-extrabold">
          Precisa de uma solução?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
          Conte com a Martins Info para encontrar produtos
          e serviços de informática.
        </p>

        <Link
          to="/contato"
          className="mt-7 inline-block rounded-xl bg-white px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-50"
        >
          Entre em contato
        </Link>
      </section>

    </div>
  );
}