import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Logado from './pages/Logado'

import CadastroAluno from './pages/CadastroAlunos'
import ConsultaAlunos from './pages/ConsultaAlunos'

import CadastroTarefas from './pages/CadastroTarefas'
import ConsultaTarefas from './pages/ConsultaTarefas'

import CadastroMetas from './pages/CadastroMetas'
import ConsultaMetas from './pages/ConsultaMetas'

import CadastroHobbies from './pages/CadastroHobbies'
import ConsultaHobbies from './pages/ConsultaHobbbies'

import CadastroCursos from './pages/CadastroCursos'
import ConsultaCursos from './pages/ConsultaCursos'

import CadastroEventos from './pages/CadastroEventos'
import ConsultaEventos from './pages/ConsultaEventos'

import CadastroConquistas from './pages/CadastroConquistas'
import ConsultaConquistas from './pages/ConsultaConquistas'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/logado"
          element={<Logado />}
        />

        <Route
          path="/aluno/cadastro"
          element={<CadastroAluno />}
        />

        <Route
          path="/alunos/consulta"
          element={<ConsultaAlunos />}
        />

        <Route
          path="/aluno/editar/:id"
          element={<CadastroAluno />}
        />

        <Route
          path="/tarefa/cadastro"
          element={<CadastroTarefas />}
        />
        <Route
          path="/tarefa/editar/:id"
          element={<CadastroTarefas />}
        />
        <Route
          path="/tarefas/consulta"
          element={<ConsultaTarefas />}
        />

        <Route
          path="/meta/cadastro"
          element={<CadastroMetas />}
        />
        <Route
          path="/meta/editar/:id"
          element={<CadastroMetas />}
        />
        <Route
          path="/meta/consulta"
          element={<ConsultaMetas />}
        />

        <Route
          path="/hobby/cadastro"
          element={<CadastroHobbies />}
        />
        <Route
          path="/hobby/editar/:id"
          element={<CadastroHobbies />}
        />
        <Route
          path="/hobby/consulta"
          element={<ConsultaHobbies />}
        />

        <Route
          path="/curso/cadastro"
          element={<CadastroCursos />}
        />
        <Route
          path="/curso/editar/:id"
          element={<CadastroCursos />}
        />
        <Route
          path="/curso/consulta"
          element={<ConsultaCursos />}
        />

        <Route
          path="/evento/cadastro"
          element={<CadastroEventos />}
        />
        <Route
          path="/evento/editar/:id"
          element={<CadastroEventos />}
        />
        <Route
          path="/evento/consulta"
          element={<ConsultaEventos />}
        />

        <Route
          path="/conquista/cadastro"
          element={<CadastroConquistas />}
        />
        <Route
          path="/conquista/editar/:id"
          element={<CadastroConquistas />}
        />
        <Route
          path="/conquista/consulta"
          element={<ConsultaConquistas />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App