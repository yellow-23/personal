import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:8000/pokemon?limit=151')
      .then(response => response.json())
      .then(data => {
        setPokemons(data.results)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div>Cargando pokémons...</div>
  }

  return (
    <div className="App">
      <h1>Pokédex</h1>
      <div className='pokemon-grid'>
      {pokemons.map((pokemon, index) => (
        <div key={index} className='pokemon-card'>
          <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
          <img 
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`} 
            alt={pokemon.name} 
          />
        </div>
      ))}
      </div>
    </div>
  )
}

export default App