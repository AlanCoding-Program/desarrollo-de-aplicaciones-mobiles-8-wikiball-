import { useState } from "react"

export default function useFavorites() {

  const [favoritos, setFavoritos] = useState([])

  

  const agregarFavorito = (personaje) => {
    const existe = favoritos.some( favorito => favorito.id === personaje.id)
    //".some" es un metodo de array que responde una pregunta, en este caso si existe un favorito
    if (existe) {
      setFavoritos( favoritos.filter(favorito => favorito.id !== personaje.id))
    }else {
      setFavoritos([...favoritos, personaje])
    }
  }

  return {
    favoritos,agregarFavorito
  }

}