import { useState, useEffect } from 'react'

import CharacterCard from './componentes/PersonajeCard'

import useCharacters from './hooks/useCharacters'
import useSearch from './hooks/useSearch'
import useFavorites from './hooks/useFavorites'
import './App.css'

function App() {

  const {data,allCharacters,nextPage,previousPage,setUrl} = useCharacters()

  const {busqueda,setBusqueda,personajesFiltrados} = useSearch(allCharacters)

  const {favoritos,agregarFavorito} = useFavorites()

  const [mostrarFavoritos, setMostrarFavoritos] = useState(false)

  const personajes = mostrarFavoritos ? favoritos : busqueda ? personajesFiltrados : data
  

  return (
    <>
      <h1>Wiki Ball</h1>

      <div className="topbar">
        <input type="text" placeholder="Buscar personaje..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}/>
        <button onClick={() => setMostrarFavoritos(!mostrarFavoritos)}> Favoritos ({favoritos.length})</button>
      </div>
      
      <div className="contenedor">
        {personajes.map(personaje => (
          <CharacterCard key={personaje.id} personaje={personaje} agregarFavorito={agregarFavorito}
           esFavorito={favoritos.some(favorito => favorito.id === personaje.id)}/>
        ))}
      </div>

      {
        !busqueda && !mostrarFavoritos && (
          <div className="paginacion">
            <button onClick={() => setUrl(previousPage)} disabled={!previousPage}> Anterior </button>
            <button onClick={() => setUrl(nextPage)} disabled={!nextPage}> Siguiente </button>
          </div>
        )
      }

    </>
  )
}

export default App
