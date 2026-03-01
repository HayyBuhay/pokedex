import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PokedexList from './pages/PokedexList'
import PokemonDetail from './pages/PokemonDetail'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <div className="device-frame">
          <div className="page">
            <Routes>
              <Route path="/" element={<PokedexList />} />
              <Route path="/pokemon/:id" element={<PokemonDetail />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
