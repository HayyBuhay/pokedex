import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Pokemon } from '../types/pokemon'
import './PokedexList.css'

export default function PokedexList() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string>('')
  const [showFilters, setShowFilters] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    loadPokemon()
  }, [])

  async function loadPokemon() {
    try {
      const { data, error } = await supabase
        .from('pokemon')
        .select('*')
        .order('id')

      if (error) throw error
      setPokemon(data || [])
    } catch (error) {
      console.error('Error loading pokemon:', error)
    } finally {
      setLoading(false)
    }
  }

  const allTypes = useMemo(() => {
    const types = new Set<string>()
    pokemon.forEach(p => {
      p.types.forEach(t => types.add(t))
    })
    return Array.from(types).sort()
  }, [pokemon])

  const filteredPokemon = useMemo(() => {
    return pokemon.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           p.id.toString().includes(searchQuery)
      const matchesType = !selectedType || p.types.includes(selectedType)
      return matchesSearch && matchesType
    })
  }, [pokemon, searchQuery, selectedType])

  if (loading) {
    return (
      <div className="pokedex-list">
        <div className="header">
          <div className="back-button">←</div>
          <h1>Pokedex</h1>
          <div className="menu-button">☰</div>
        </div>
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="pokedex-list">
      <div className="header">
        <div className="back-button">←</div>
        <h1>Pokedex</h1>
        <div className="menu-button" onClick={() => setShowFilters(!showFilters)}>☰</div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search Pokemon..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {showFilters && (
        <div className="filter-panel">
          <div className="filter-group">
            <label>Type:</label>
            <div className="type-filter">
              <button
                className={selectedType === '' ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setSelectedType('')}
              >
                All
              </button>
              {allTypes.map(type => (
                <button
                  key={type}
                  className={selectedType === type ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-info">
            Found {filteredPokemon.length} Pokémon
          </div>
        </div>
      )}

      {filteredPokemon.length === 0 ? (
        <div className="no-results">
          <p>No Pokémon found matching your search.</p>
        </div>
      ) : (
        <div className="pokemon-grid">
          {filteredPokemon.map((p) => (
            <div
              key={p.id}
              className="pokemon-card"
              style={{ backgroundColor: p.color }}
              onClick={() => navigate(`/pokemon/${p.id}`)}
            >
              <div className="pokemon-card-content">
                <div className="pokemon-name">{p.name}</div>
                <div className="pokemon-id">#{String(p.id).padStart(3, '0')}</div>
              </div>
              {p.image_url && (
                <div className="pokemon-image-container">
                  <img src={p.image_url} alt={p.name} className="pokemon-image" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="add-button">+</div>
    </div>
  )
}
