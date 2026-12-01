
import { Link } from "react-router-dom";

const servicos = [
  {
    icone: "💻",
    titulo: "Manutenção de computadores",
    descricao:
      "Manutenção preventiva e corretiva para melhorar o desempenho e a vida útil dos equipamentos.",
  },
  {
    icone: "🔧",
    titulo: "Assistência técnica",
    descricao:
      "Diagnóstico e solução de problemas em computadores e equipamentos de informática.",
  },
  {
    icone: "🛡️",
    titulo: "Suporte em informática",
    descricao:
      "Orientação e suporte para ajudar você a utilizar a tecnologia com mais segurança.",
  },
  {
    icone: "⚡",
    titulo: "Otimização de sistemas",
    descricao:
      "Melhoria de desempenho, organização e configuração de computadores e sistemas.",
  },
];

const diferenciais = [
  "Atendimento próximo e personalizado",
  "Compromisso com a qualidade",
  "Soluções práticas para problemas tecnológicos",
];

export default function Home() {
  return (
    <div className="space-y-20 pb-10">

      {/* APRESENTAÇÃO */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-7 py-16 text-white shadow-xl md:px-14 md:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative max-w-3xl">
          <span className="rounded-full border border-blue-400/40 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">
            TECNOLOGIA E INFORMÁTICA
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl">
            Tecnologia que facilita sua vida.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Bem-vindo à Martins Info. Oferecemos soluções em informática,
            assistência técnica e suporte tecnológico para ajudar você
            a aproveitar melhor a tecnologia.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#servicos"
              className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-500"
            >
              Conheça nossos serviços
            </a>

            <a
              href="#contato"
              className="rounded-xl border border-slate-500 px-6 py-3 font-bold text-white transition hover:bg-slate-800"
            >
              Entre em contato
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE A EMPRESA */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Sobre nós
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Conheça a Martins Info
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            A Martins Info é uma marca voltada à tecnologia e à informática,
            com foco em oferecer soluções que facilitem o dia a dia de
            pessoas e organizações.
          </p>

          <p className="mt-4 leading-8 text-slate-600">
            Nosso objetivo é aproximar as pessoas da tecnologia por meio
            de serviços de informática, atendimento e soluções práticas.
          </p>
        </div>

        <div className="rounded-3xl bg-blue-50 p-8 md:p-10">
          <div className="text-6xl">🖥️</div>

          <h3 className="mt-6 text-2xl font-bold text-slate-900">
            Soluções para o seu dia a dia
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            Tecnologia, praticidade e atenção às necessidades de cada cliente.
          </p>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos">
        <div className="text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            O que fazemos
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Nossos serviços
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Conheça algumas das soluções de tecnologia e informática
            oferecidas pela Martins Info.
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
            </article>
          ))}
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="rounded-3xl bg-slate-100 p-8 md:p-12">
        <div className="max-w-2xl">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Nosso compromisso
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Por que escolher a Martins Info?
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Acreditamos que a tecnologia deve ser uma aliada. Por isso,
            buscamos oferecer soluções acessíveis e um atendimento
            atencioso.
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
        </div>
      </section>

      {/* ÁREA ADMINISTRATIVA */}
      <section>
        <div className="text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Administração
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
            Área administrativa
          </h2>

          <p className="mt-4 text-slate-600">
            Acesse as ferramentas de gerenciamento do sistema.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Link
            to="/usuarios"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md"
          >
            <div className="text-3xl">👥</div>
            <h3 className="mt-4 font-bold text-slate-900">Usuários</h3>
            <p className="mt-2 text-sm text-slate-600">
              Consulte e gerencie os usuários cadastrados.
            </p>
          </Link>

          <Link
            to="/permissoes"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md"
          >
            <div className="text-3xl">🔐</div>
            <h3 className="mt-4 font-bold text-slate-900">Permissões</h3>
            <p className="mt-2 text-sm text-slate-600">
              Gerencie as permissões disponíveis no sistema.
            </p>
          </Link>

          <Link
            to="/usuarios-permissoes"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-400 hover:shadow-md"
          >
            <div className="text-3xl">⚙️</div>
            <h3 className="mt-4 font-bold text-slate-900">
              Controle de acessos
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Associe permissões aos usuários cadastrados.
            </p>
          </Link>
        </div>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="rounded-3xl bg-blue-700 px-7 py-12 text-center text-white md:px-12"
      >
        <h2 className="text-3xl font-extrabold">
          Precisa de ajuda com tecnologia?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
          Entre em contato com a Martins Info e conheça nossas soluções
          em informática.
        </p>

        <p className="mt-7 font-semibold">
          Martins Info — Tecnologia e Informática
        </p>
      </section>
    </div>
  );
}

