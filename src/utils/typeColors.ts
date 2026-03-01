export const typeColors: Record<string, string> = {
  grass: '#78C850',
  poison: '#A040A0',
  fire: '#F08030',
  water: '#6890F0',
  bug: '#A8B820',
  normal: '#A8A878',
  electric: '#F8D030',
  ground: '#E0C068',
  fairy: '#EE99AC',
  fighting: '#C03028',
  psychic: '#F85888',
  rock: '#B8A038',
  ghost: '#705898',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  flying: '#A890F0'
}

export const getTypeColor = (type: string): string => {
  return typeColors[type.toLowerCase()] || '#A8A878'
}

export const getPokemonCardColor = (types: string[]): string => {
  if (types.length === 0) return '#A8A878'
  return getTypeColor(types[0])
}
