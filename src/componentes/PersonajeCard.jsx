export default function CharacterCard({ personaje, agregarFavorito, esFavorito }) {
  return (
    <div className={`card ${esFavorito ? "favorito" : ""}`} onClick={() => agregarFavorito(personaje)}>
      <img src={personaje.image} alt={personaje.name}/>
      <h2>{personaje.name}
        {esFavorito && " ⭐"}
      </h2>
      <p>{personaje.race}</p>
    </div>
  )
}