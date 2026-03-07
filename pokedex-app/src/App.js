import { useState, useEffect } from 'react';
import './App.css';
import PokemonCard from './components/PokemonCard';
import SearchBar from './components/SearchBar';
import PokemonModal from './components/PokemonModal';

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [types, setTypes] = useState([]);
  const [sortBy, setSortBy] = useState('id');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('pokemonFavorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('pokemonFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Fetch all Pokémon on component mount
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=150');
        const data = await response.json();
        
        // Fetch details for each Pokémon
        const detailedPokemon = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );
        
        setPokemonList(detailedPokemon);
        setFilteredPokemon(detailedPokemon);
        
        // Extract unique types
        const uniqueTypes = new Set();
        detailedPokemon.forEach(pokemon => {
          pokemon.types.forEach(type => {
            uniqueTypes.add(type.type.name);
          });
        });
        setTypes(Array.from(uniqueTypes).sort());
        
      } catch (error) {
        console.error('Error fetching Pokémon:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  // Filter and sort Pokémon based on search term, type, and sort option
  useEffect(() => {
    let results = pokemonList;

    // Filter by search term
    if (searchTerm.trim()) {
      results = results.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pokemon.id.toString().includes(searchTerm)
      );
    }

    // Filter by type
    if (selectedType !== 'all') {
      results = results.filter(pokemon =>
        pokemon.types.some(type => type.type.name === selectedType)
      );
    }

    // Filter to favorites only if toggle is active
    if (showFavoritesOnly) {
      results = results.filter(pokemon => favorites.includes(pokemon.id));
    }

    // Sort results
    const sorted = [...results].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'attack':
          return b.stats[1].base_stat - a.stats[1].base_stat;
        case 'defense':
          return b.stats[2].base_stat - a.stats[2].base_stat;
        case 'hp':
          return b.stats[0].base_stat - a.stats[0].base_stat;
        case 'id':
        default:
          return a.id - b.id;
      }
    });

    setFilteredPokemon(sorted);
  }, [searchTerm, selectedType, pokemonList, sortBy]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleTypeFilter = (type) => {
    setSelectedType(type);
  };

  const handleSort = (sortOption) => {
    setSortBy(sortOption);
  };

  const handleShowFavoritesChange = (show) => {
    setShowFavoritesOnly(show);
  };

  const handleSelectPokemon = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleClosePokemon = () => {
    setSelectedPokemon(null);
  };

  const toggleFavorite = (pokemonId) => {
    setFavorites(prev =>
      prev.includes(pokemonId)
        ? prev.filter(id => id !== pokemonId)
        : [...prev, pokemonId]
    );
  };

  const isFavorite = (pokemonId) => {
    return favorites.includes(pokemonId);
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-logo">
          {/* simple SVG pokéball icon */}
          <svg width="48" height="48" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
            <circle cx="48" cy="48" r="46" fill="#EEE" stroke="#333" strokeWidth="4"/>
            <path d="M2 48a46 46 0 0 1 92 0" fill="#EF3B36"/>
            <circle cx="48" cy="48" r="18" fill="#FFF" stroke="#333" strokeWidth="4"/>
            <circle cx="48" cy="48" r="10" fill="#333"/>
          </svg>
        </div>
        <h1>Pokédex</h1>
        <p>Explore all Pokémon from the original 150!</p>
        <div className="favorite-count">❤️ {favorites.length} Favorites</div>
      </header>

      <SearchBar 
        onSearch={handleSearch}
        onTypeChange={handleTypeFilter}
        onSort={handleSort}
        types={types}
        selectedType={selectedType}
        searchTerm={searchTerm}
        sortBy={sortBy}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavorites={handleShowFavoritesChange}
      />

      {loading ? (
        /* show skeletons instead of text loader for more polished feel */
        <div className="skeleton-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div className="skeleton-card" key={i} />
          ))}
        </div>
      ) : (
        <>
          <div className="results-info">
            Found {filteredPokemon.length} Pokémon
          </div>
          <div className="pokemon-grid">
            {filteredPokemon.map((pokemon) => (
              <PokemonCard 
                key={pokemon.id} 
                pokemon={pokemon}
                onSelect={handleSelectPokemon}
                isFavorite={isFavorite(pokemon.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </>
      )}

      {selectedPokemon && (
        <PokemonModal 
          pokemon={selectedPokemon} 
          onClose={handleClosePokemon}
          isFavorite={isFavorite(selectedPokemon.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
      <footer className="app-footer">
        Data provided by <a href="https://pokeapi.co" target="_blank" rel="noopener noreferrer" style={{color:'#FFD700'}}>PokéAPI</a> • Built with ❤️
      </footer>
    </div>
  );
}

export default App;
