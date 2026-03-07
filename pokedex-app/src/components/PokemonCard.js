import React from 'react';
import './PokemonCard.css';

function PokemonCard({ pokemon, onSelect, isFavorite, onToggleFavorite }) {
  const getTypeColor = (type) => {
    const typeColors = {
      fire: '#FF6B6B',
      water: '#4ECDC4',
      grass: '#45B7D1',
      bug: '#96CEB4',
      normal: '#CCCCCC',
      electric: '#FFE66D',
      ice: '#C7F0D8',
      fighting: '#C44569',
      poison: '#9D4EDD',
      ground: '#D4A574',
      flying: '#B4E7FF',
      psychic: '#FF85A2',
      rock: '#A29BFE',
      ghost: '#A29BFE',
      dragon: '#FF7675',
      dark: '#2C3E50',
      steel: '#95A5A6',
      fairy: '#FF69B4',
    };
    return typeColors[type] || '#95A5A6';
  };

  const handleCardClick = () => {
    onSelect(pokemon);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      onSelect(pokemon);
    }
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(pokemon.id);
  };

  return (
    <div className="pokemon-card" onClick={handleCardClick} onKeyPress={handleKeyPress} role="button" tabIndex={0}>
      <button
        className={`card-favorite-btn ${isFavorite ? 'favorited' : ''}`}
        onClick={handleFavoriteClick}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={isFavorite}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
      
      <div className="pokemon-image-wrapper">
        <img
          src={pokemon.sprites.other['official-artwork'].front_default}
          alt={pokemon.name}
          className="pokemon-image"
        />
      </div>
      <div className="pokemon-info">
        <h3 className="pokemon-name">{pokemon.name}</h3>
        <p className="pokemon-id">#{String(pokemon.id).padStart(3, '0')}</p>
        <div className="pokemon-types">
          {pokemon.types.map((typeObj) => (
            <span
              key={typeObj.type.name}
              className="pokemon-type"
              style={{ backgroundColor: getTypeColor(typeObj.type.name) }}
            >
              {typeObj.type.name}
            </span>
          ))}
        </div>
        <div className="pokemon-stats">
          <div className="stat">
            <span className="stat-label">HP:</span>
            <span className="stat-value">{pokemon.stats[0].base_stat}</span>
          </div>
          <div className="stat">
            <span className="stat-label">ATK:</span>
            <span className="stat-value">{pokemon.stats[1].base_stat}</span>
          </div>
          <div className="stat">
            <span className="stat-label">DEF:</span>
            <span className="stat-value">{pokemon.stats[2].base_stat}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
