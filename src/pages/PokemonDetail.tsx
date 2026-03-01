// Pokémon detail page fetches data from Supabase and displays it. Evolution
// relationships are stored in a static map (see utils/evolutionMap.ts) rather
// than in the database; the map is defined as arrays of evolutionary lines so it
// is simple to read/maintain and avoids duplicating prev/next links.  The
// helper returns the IDs of the previous and next evolutions, which we then
// query for name/image only.

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Pokemon, PokemonMove } from '../types/pokemon'
import { getEvolutionIds } from '../utils/evolutionMap'
import { getTypeColor } from '../utils/typeColors'
import './PokemonDetail.css'

export interface EvolutionNode {
  id: number
  name: string
  image_url: string
}

export default function PokemonDetail() {
  const { id } = useParams<{ id: string }>()
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [moves, setMoves] = useState<PokemonMove[]>([])
  const [evolutions, setEvolutions] = useState<{ prev?: EvolutionNode; next: EvolutionNode[] }>({ next: [] })
  const [activeTab, setActiveTab] = useState<'about' | 'stats' | 'evolution' | 'moves'>('about')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      loadPokemonData(parseInt(id))
    }
  }, [id])

  async function loadPokemonData(pokemonId: number) {
    try {
      const { data: pokemonData, error: pokemonError } = await supabase
        .from('pokemon')
        .select('*')
        .eq('id', pokemonId)
        .maybeSingle()

      if (pokemonError) throw pokemonError
      setPokemon(pokemonData)

      const { data: movesData, error: movesError } = await supabase
        .from('pokemon_moves')
        .select('*')
        .eq('pokemon_id', pokemonId)

      if (movesError) throw movesError
      setMoves(movesData || [])

      // evolution information is derived from a _static map_ defined in
      // utils/evolutionMap.ts.  That file contains arrays representing full
      // evolutionary lines (see comments there for how to add or modify a line).
      // getEvolutionIds returns an object with optional `prev` and an array of
      // `next` ids; there is no need to touch the database schema at all.
      if (pokemonData) {
        const { prev: prevId, next: nextIds } = getEvolutionIds(pokemonData.id)
        let prevNode: EvolutionNode | undefined
        let nextNodes: EvolutionNode[] = []

        if (prevId != null) {
          const { data: prevData, error: prevError } = await supabase
            .from('pokemon')
            .select('id, name, image_url')
            .eq('id', prevId)
            .maybeSingle()
          if (prevError) console.error('Error fetching prev evolution:', prevError)
          if (prevData) prevNode = prevData as EvolutionNode
        }

        if (nextIds.length) {
          const { data: nextData, error: nextError } = await supabase
            .from('pokemon')
            .select('id, name, image_url')
            .in('id', nextIds)
          if (nextError) console.error('Error fetching next evolutions:', nextError)
          if (nextData) nextNodes = nextData as EvolutionNode[]
        }

        setEvolutions({ prev: prevNode, next: nextNodes })
      }
    } catch (error) {
      console.error('Error loading pokemon:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !pokemon) {
    return (
      <div className="pokemon-detail" style={{ background: '#f7f7f7' }}>
        <div className="detail-header">
          <div className="back-btn" onClick={() => navigate('/')}>←</div>
          <div className="favorite-btn">♡</div>
        </div>
        <div className="loading">Loading...</div>
      </div>
    )
  }

  const maxStat = 100

  return (
    <div className="pokemon-detail" style={{ background: pokemon.color }}>
      <div className="detail-header">
        <div className="back-btn" onClick={() => navigate('/')}>←</div>
        <div className="favorite-btn">♡</div>
      </div>

      <div className="pokemon-title">
        <h1>{pokemon.name}</h1>
        <div className="pokemon-number">#{String(pokemon.id).padStart(4, '0')}</div>
      </div>

      <div className="type-badges">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className="type-badge"
            style={{ backgroundColor: getTypeColor(type) }}
          >
            {type}
          </span>
        ))}
      </div>

      {pokemon.image_url && (
        <div className="pokemon-main-image">
          <img src={pokemon.image_url} alt={pokemon.name} />
        </div>
      )}

      <div className="detail-content">
        <div className="tabs">
          <button
            className={activeTab === 'about' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('about')}
          >
            About
          </button>
          <button
            className={activeTab === 'stats' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('stats')}
          >
            Base Stats
          </button>
          <button
            className={activeTab === 'evolution' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('evolution')}
          >
            Evolution
          </button>
          <button
            className={activeTab === 'moves' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('moves')}
          >
            Moves
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'about' && (
            <div className="about-section">
              <div className="info-row">
                <span className="label">Species</span>
                <span className="value">{pokemon.species}</span>
              </div>
              <div className="info-row">
                <span className="label">Height</span>
                <span className="value">{pokemon.height}</span>
              </div>
              <div className="info-row">
                <span className="label">Weight</span>
                <span className="value">{pokemon.weight}</span>
              </div>
              <div className="info-row">
                <span className="label">Abilities</span>
                <span className="value">{pokemon.abilities.join(', ')}</span>
              </div>

              <h3>Breeding</h3>
              <div className="info-row">
                <span className="label">Gender</span>
                <span className="value">
                  ♂ {pokemon.gender_ratio.male}% ♀ {pokemon.gender_ratio.female}%
                </span>
              </div>
              <div className="info-row">
                <span className="label">Egg Groups</span>
                <span className="value">{pokemon.egg_groups.join(', ')}</span>
              </div>
              <div className="info-row">
                <span className="label">Egg Cycles</span>
                <span className="value">{pokemon.egg_cycles}</span>
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="stats-section">
              <div className="stat-row">
                <span className="stat-name">HP</span>
                <span className="stat-value">{pokemon.hp}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.hp / maxStat) * 100}%`,
                      backgroundColor: '#FF5959'
                    }}
                  />
                </div>
              </div>
              <div className="stat-row">
                <span className="stat-name">Attack</span>
                <span className="stat-value">{pokemon.attack}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.attack / maxStat) * 100}%`,
                      backgroundColor: '#F5AC78'
                    }}
                  />
                </div>
              </div>
              <div className="stat-row">
                <span className="stat-name">Defense</span>
                <span className="stat-value">{pokemon.defense}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.defense / maxStat) * 100}%`,
                      backgroundColor: '#FAE078'
                    }}
                  />
                </div>
              </div>
              <div className="stat-row">
                <span className="stat-name">Sp. Atk</span>
                <span className="stat-value">{pokemon.sp_attack}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.sp_attack / maxStat) * 100}%`,
                      backgroundColor: '#9DB7F5'
                    }}
                  />
                </div>
              </div>
              <div className="stat-row">
                <span className="stat-name">Sp. Def</span>
                <span className="stat-value">{pokemon.sp_defense}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.sp_defense / maxStat) * 100}%`,
                      backgroundColor: '#A7DB8D'
                    }}
                  />
                </div>
              </div>
              <div className="stat-row">
                <span className="stat-name">Speed</span>
                <span className="stat-value">{pokemon.speed}</span>
                <div className="stat-bar">
                  <div
                    className="stat-fill"
                    style={{
                      width: `${(pokemon.speed / maxStat) * 100}%`,
                      backgroundColor: '#FA92B2'
                    }}
                  />
                </div>
              </div>

              <div className="type-effectiveness">
                <h3>Type defenses</h3>
                <p className="description">{pokemon.description}</p>
              </div>
            </div>
          )}

          {activeTab === 'evolution' && (
            <div className="evolution-section">
              {(evolutions.prev || evolutions.next.length > 0) ? (
                <div className="evolution-chain">
                  {evolutions.prev && (
                    <div className="evolution-block">
                      <div className="evolution-label">Previous</div>
                      <div
                        className="evolution-card"
                        onClick={() => navigate(`/pokemon/${evolutions.prev!.id}`)}
                      >
                        <img
                          src={evolutions.prev.image_url}
                          alt={evolutions.prev.name}
                        />
                        <span>{evolutions.prev.name}</span>
                      </div>
                    </div>
                  )}

                  {evolutions.next.map((evo, idx) => (
                    <div key={evo.id} className="evolution-block">
                      {idx === 0 && <div className="evolution-label">Next</div>}
                      {idx > 0 && <span className="evolution-arrow">→</span>}
                      <div
                        className="evolution-card"
                        onClick={() => navigate(`/pokemon/${evo.id}`)}
                      >
                        <img src={evo.image_url} alt={evo.name} />
                        <span>{evo.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No evolution data available</p>
              )}
            </div>
          )}

          {activeTab === 'moves' && (
            <div className="moves-section">
              {moves.length === 0 ? (
                <p>No moves data available</p>
              ) : (
                moves.map((move) => (
                  <div key={move.id} className="move-card">
                    <div className="move-header">
                      <span className="move-name">{move.name}</span>
                      <span
                        className="move-type"
                        style={{ backgroundColor: getTypeColor(move.type) }}
                      >
                        {move.type}
                      </span>
                    </div>
                    <div className="move-stats">
                      <span className="move-stat">
                        <strong>PP:</strong> {move.pp}
                      </span>
                      <span className="move-stat">
                        <strong>Power:</strong> {move.power || '—'}
                      </span>
                      <span className="move-stat">
                        <strong>Accuracy:</strong> {move.accuracy || '—'}
                      </span>
                    </div>
                    {move.description && (
                      <p className="move-description">{move.description}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
