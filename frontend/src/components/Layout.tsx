import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Início", end: true },
  { to: "/servicos", label: "Serviços" },
  { to: "/clientes", label: "Clientes" },
  { to: "/categorias", label: "Categorias" },
  { to: "/produtos", label: "Produtos" },
  { to: "/contato", label: "Contato" },
  { to: "/usuarios", label: "Usuários" },
  { to: "/usuarios-permissoes", label: "Controle de acessos" },
  { to: "/permissoes", label: "Permissões" },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <header className="bg-slate-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Identidade da empresa */}
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-2xl font-black">
              M
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-wide">
                MARTINS INFO
              </h1>

              <p className="text-xs tracking-widest text-blue-300">
                TECNOLOGIA E INFORMÁTICA
              </p>
            </div>
          </NavLink>

          {/* Menu */}
          <nav className="flex flex-wrap gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 md:px-6 md:py-10">
        <Outlet />
      </main>

      {/* Rodapé */}
      <footer className="mt-auto bg-slate-950 px-5 py-8 text-center text-slate-300">
        <h2 className="text-lg font-bold text-white">
          MARTINS INFO
        </h2>

        <p className="mt-2 text-sm">
          Tecnologia, assistência técnica e soluções em informática.
        </p>

        <p className="mt-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Martins Info. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}