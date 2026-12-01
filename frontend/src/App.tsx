
import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import UsuariosPage from "./pages/UsuariosPage";
import UsuarioPermissoesPage from "./pages/UsuarioPermissoesPage";
import PermissoesPage from "./pages/PermissoesPage";
import PermissaoDetailPage from "./pages/PermissaoDetailPage";
import Contato from "./pages/Contato";
import Servicos from "./pages/Servicos";
import ClientesPage from "./pages/ClientesPage";
import CategoriasPage from "./pages/CategoriasPage";
import ProdutosPage from "./pages/ProdutosPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Página inicial */}
        <Route path="/" element={<Home />} />

        {/* Serviços */}
        <Route path="/servicos" element={<Servicos />} />

        {/* Contato */}
        <Route path="/contato" element={<Contato />} />

        {/* Clientes */}
        <Route path="/clientes" element={<ClientesPage />} />

        {/* Categorias */}
        <Route path="/categorias" element={<CategoriasPage />} />

        {/* Produtos */}
        <Route path="/produtos" element={<ProdutosPage />} />

        {/* Usuários */}
        <Route path="/usuarios" element={<UsuariosPage />} />

        {/* Controle de acessos */}
        <Route
          path="/usuarios-permissoes"
          element={<UsuarioPermissoesPage />}
        />

        {/* Lista de permissões */}
        <Route
          path="/permissoes"
          element={
            <PermissoesPage
              onSalvo={() => window.location.reload()}
              permissaoEditando={null}
              onCancelar={() => {}}
              onEditar={() => {}}
              atualizacao={0}
            />
          }
        />

        {/* Detalhes de uma permissão */}
        <Route
          path="/permissoes/:id"
          element={<PermissaoDetailPage />}
        />

        {/* Página não encontrada */}
        <Route
          path="*"
          element={<div>...Página não encontrada...</div>}
        />
      </Route>
    </Routes>
  );
}

export default App;
