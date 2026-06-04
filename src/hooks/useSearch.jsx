import { useState } from "react"

export default function useSearch(allCharacters) {

  const [busqueda, setBusqueda] = useState("")

  const personajesFiltrados = allCharacters.filter(personaje =>
    personaje.name.toLowerCase().includes(busqueda.toLowerCase())
  )

  return {
    busqueda,
    setBusqueda,
    personajesFiltrados
  }
}