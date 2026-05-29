import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PHome from './pages/PHome/PHome'
import PLogin from './pages/PLogin/PLogin'
import PListagemAluno from './pages/PListagens/PListagemAlunos/PListagemAlunos'
import PListagemMatricula from './pages/PListagens/PListagemMatricula/PListagemMatricula'
import PListagemPlano from './pages/PListagens/PListagemPlano/PListagemPlano'
import PDetalhesAluno from './pages/PDetalhesAluno/PDetalhesAluno'
import PDetalhesMatricula from './pages/PDetalhesMatricula/PDetalhesMatricula'
import PDetalhesPlano from './pages/PDetalhesPlano/PDetalhesPlano'
// import ProtectedRoute from './components/Rotas/ProtectedRoutes'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PHome />} />
        <Route path='/login' element={<PLogin />} />
        <Route path='/lista/alunos' element={<PListagemAluno />} />
        <Route path='/lista/matriculas' element={<PListagemMatricula />} />
        <Route path='/lista/planos' element={<PListagemPlano />} />
        <Route path='/detalhes/aluno/:id_aluno' element={<PDetalhesAluno />} />
        <Route path='/detalhes/matricula/:id_matricula' element={<PDetalhesMatricula />} />
        <Route path='/detalhes/plano/:id_plano' element={<PDetalhesPlano />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App