export interface Pokemon {
  id: number
  name: string
  types: string[]
  height: string
  weight: string
  abilities: string[]
  species: string
  hp: number
  attack: number
  defense: number
  sp_attack: number
  sp_defense: number
  speed: number
  gender_ratio: {
    male: number
    female: number
  }
  egg_groups: string[]
  egg_cycles: string
  description: string
  image_url: string
  color: string
}

export interface PokemonMove {
  id: string
  pokemon_id: number
  name: string
  type: string
  category: string
  power: number
  accuracy: number
  pp: number
  description: string
}
