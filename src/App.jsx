

import Dashboard from './pages/Dashboard'
import Home from './pages/Home';
import Index from './pages/Index';
import Perfil from './pages/Perfil';
import Relatorios from './pages/Relatorios';
import './styles/globals.css'

import { Routes, Route, Link } from "react-router-dom";

function App() {

  return (
    <Routes>
      <Route path='/' element={<Index />} />

      <Route path='/d' element={<Dashboard />}>
        <Route path='home' element={<Home/>} />
        <Route path='relatorios' element={<Relatorios />} />
        <Route path='perfil' element={<Perfil />} />


      </Route>
    </Routes>
  )
}

export default App
