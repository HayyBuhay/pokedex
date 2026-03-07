import React, { useState, useEffect } from 'react';
import './PokemonModal.css';

function PokemonModal({ pokemon, onClose, isFavorite, onToggleFavorite }) {
  const [abilities, setAbilities] = useState([]);
  const [moves, setMoves] = useState([]);
  const [evolutionChain, setEvolutionChain] = useState([]);
  const [loadingDetails, setLoadingDetails] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        // Fetch ability details
        const abilityDetails = await Promise.all(
          pokemon.abilities.map(async (abilityObj) => {
            const res = await fetch(abilityObj.ability.url);
            const data = await res.json();
            return {
              name: abilityObj.ability.name,
              hidden: abilityObj.is_hidden,
              description: data.effect_entries.find(e => e.language.name === 'en')?.effect || 'No description available',
            };
          })
        );
        setAbilities(abilityDetails);

        // Get first 8 moves with type and power details
        const movesWithDetails = await Promise.all(
          pokemon.moves.slice(0, 8).map(async (moveObj) => {
            try {
              const res = await fetch(moveObj.move.url);
              const data = await res.json();
              return {
                name: moveObj.move.name,
                type: data.type.name,
                power: data.power,
                damageClass: data.damage_class.name,
              };
            } catch (error) {
              return {
                name: moveObj.move.name,
                type: 'normal',
                power: null,
                damageClass: 'status',
              };
            }
          })
        );
        setMoves(movesWithDetails);

        // Fetch evolution chain
        const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.id}`);
        const speciesData = await speciesRes.json();
        
        if (speciesData.evolution_chain) {
          const chainRes = await fetch(speciesData.evolution_chain.url);
          const chainData = await chainRes.json();
          
          // Parse evolution chain
          const chain = await parseEvolutionChain(chainData.chain);
          setEvolutionChain(chain);
        }
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoadingDetails(false);
      }
    };

    fetchDetails();
  }, [pokemon]);

  const parseEvolutionChain = async (chainNode, parentName = null) => {
    const result = [];
    
    const processNode = async (node, parent = null) => {
      try {
        const pokemonName = node.species.name;
        const pokemonRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        const pokemonData = await pokemonRes.json();
        
        let condition = '';
        if (node.evolution_details && node.evolution_details.length > 0) {
          const details = node.evolution_details[0];
          
          if (details.min_level) condition = `Level ${details.min_level}`;
          else if (details.item) condition = `${details.item.name.replaceAll('-', ' ')}`;
          else if (details.trigger.name === 'trade') condition = 'Trade';
          else if (details.trigger.name === 'happiness') condition = 'High Friendship';
          else if (details.min_beauty) condition = `Beauty (${details.min_beauty}+)`;
          else if (details.time_of_day) condition = `${details.time_of_day} (Friendship)`;
          else condition = details.trigger.name.replaceAll('-', ' ');
        }
        
        result.push({
          name: pokemonName,
          id: pokemonData.id,
          sprite: pokemonData.sprites.other['official-artwork'].front_default || pokemonData.sprites.front_default,
          condition: condition,
          parentName: parent,
        });
        
        // Continue with next evolutions
        if (node.evolves_to && node.evolves_to.length > 0) {
          for (const nextNode of node.evolves_to) {
            await processNode(nextNode, pokemonName);
          }
        }
      } catch (error) {
        console.error('Error processing evolution node:', error);
      }
    };
    
    await processNode(chainNode);
    return result;
  };

  const getTypeColor = (type) => {
    const typeColors = {
      fire: '#F08030',
      water: '#6890F0',
      grass: '#78C850',
      bug: '#A8B820',
      normal: '#A8A878',
      electric: '#F8D030',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return typeColors[type] || '#A8A878';
  };

  const getTypeIcon = (type) => {
    const typeIcons = {
      fire: '🔥',
      water: '💧',
      grass: '🌿',
      bug: '🐛',
      normal: '⭐',
      electric: '⚡',
      ice: '❄️',
      fighting: '👊',
      poison: '☠️',
      ground: '🌍',
      flying: '🦅',
      psychic: '🔮',
      rock: '🪨',
      ghost: '👻',
      dragon: '🐉',
      dark: '🌙',
      steel: '⚙️',
      fairy: '✨',
    };
    return typeIcons[type] || '💫';
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <div className="modal-image-section">
            <img
              src={pokemon.sprites.other['official-artwork'].front_default}
              alt={pokemon.name}
              className="modal-image"
            />
          </div>
          
          <div className="modal-info-section">
            <div className="modal-title-bar">
              <div>
                <h2 className="modal-name">{pokemon.name}</h2>
                <p className="modal-id">#{String(pokemon.id).padStart(3, '0')}</p>
              </div>
              <button
                className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                onClick={() => onToggleFavorite(pokemon.id)}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="modal-types">
              {pokemon.types.map((typeObj) => (
                <span
                  key={typeObj.type.name}
                  className="modal-type"
                  style={{ backgroundColor: getTypeColor(typeObj.type.name) }}
                >
                  {typeObj.type.name}
                </span>
              ))}
            </div>

            <div className="modal-height-weight">
              <div className="hw-item">
                <span className="hw-label">Height:</span>
                <span>{(pokemon.height / 10).toFixed(1)}m</span>
              </div>
              <div className="hw-item">
                <span className="hw-label">Weight:</span>
                <span>{(pokemon.weight / 10).toFixed(1)}kg</span>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-body">
          {/* Evolution Chain Section */}
          {evolutionChain.length > 0 && (
            <div className="evolution-section">
              <h3>Evolution Path</h3>
              {loadingDetails ? (
                <p className="loading-details">Loading evolution chain...</p>
              ) : (
                <div className="evolution-chain">
                  {evolutionChain.map((stage, index) => (
                    <React.Fragment key={stage.id}>
                      <div className="evolution-stage">
                        <div className="evolution-sprite-wrapper">
                          <img
                            src={stage.sprite}
                            alt={stage.name}
                            className="evolution-sprite"
                          />
                        </div>
                        <p className="evolution-name">{stage.name}</p>
                        <p className="evolution-id">#{String(stage.id).padStart(3, '0')}</p>
                        {stage.condition && (
                          <p className="evolution-condition">{stage.condition}</p>
                        )}
                      </div>
                      {index < evolutionChain.length - 1 && (
                        <div className="evolution-arrow">→</div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Stats Section */}
          <div className="stats-section">
            <h3>Base Stats</h3>
            <div className="stats-list">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name} className="stat-row">
                  <span className="stat-name">{stat.stat.name.toUpperCase()}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${(stat.base_stat / 150) * 100}%`,
                        backgroundColor: stat.base_stat > 100 ? '#4CAF50' : stat.base_stat > 75 ? '#FFC107' : '#F44336',
                      }}
                    ></div>
                  </div>
                  <span className="stat-value">{stat.base_stat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Abilities Section */}
          <div className="abilities-section">
            <h3>Abilities</h3>
            {loadingDetails ? (
              <p className="loading-details">Loading abilities...</p>
            ) : abilities.length > 0 ? (
              <div className="abilities-list">
                {abilities.map((ability) => (
                  <div key={ability.name} className="ability-item">
                    <div className="ability-header">
                      <span className="ability-name">
                        {ability.name.replace(/-/g, ' ')}
                        {ability.hidden && <span className="hidden-badge">Hidden</span>}
                      </span>
                    </div>
                    <p className="ability-description">{ability.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No abilities found</p>
            )}
          </div>

          {/* Moves Section */}
          <div className="moves-section">
            <h3>Notable Moves</h3>
            {loadingDetails ? (
              <p className="loading-details">Loading moves...</p>
            ) : (
              <div className="moves-grid">
                {moves.map((move, index) => (
                  <div 
                    key={`${move.name}-${index}`} 
                    className={`move-card ${move.damageClass}`}
                    style={{ 
                      backgroundColor: getTypeColor(move.type),
                      animationDelay: `${index * 0.05}s`
                    }}
                  >
                    <div className="move-type-icon">{getTypeIcon(move.type)}</div>
                    <div className="move-header">
                      <span className="move-name">{move.name.replace(/-/g, ' ')}</span>
                      <span className="move-type-badge">{move.type}</span>
                    </div>
                    <div className="move-footer">
                      <span className="move-class">{move.damageClass}</span>
                      {move.power && <span className="move-power">⚡ {move.power}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonModal;
