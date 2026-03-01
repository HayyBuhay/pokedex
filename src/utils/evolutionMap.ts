// Evolution data based on Bulbapedia's List of Pokémon by evolutionary line.
// Instead of manually duplicating prev/next links for every pokémon, we maintain
// *lines* (arrays of IDs).  The helper builds a lookup map automatically so you
// only ever edit each chain once.

// Each inner array represents one linear evolutionary line.  For branching evolutions
// (e.g. Eevee) use nested arrays or repeat the base form with separate branches.
export const evolutionLines: number[][] = [
  // Gen 1 Bulbasaur line
  [1, 2, 3],
  // Gen 1 Charmander line
  [4, 5, 6],
  // Gen 1 Squirtle line
  [7, 8, 9],
  // Gen 1 Caterpie line
  [10, 11, 12],
  // Gen 1 Weedle line
  [13, 14, 15],
  // Gen 1 Pidgey line
  [16, 17, 18],
  // Gen 1 Rattata line
  [19, 20],
  // Gen 1 Spearow line
  [21, 22],
  // Gen 1 Pikachu line
  [25, 26],
  // Gen 1 Sandshrew line
  [27, 28],
  // Gen 1 Nidoran♀ line
  [29, 30, 31],
  // Gen 1 Nidoran♂ line
  [32, 33, 34],
  // Gen 1 Clefairy line
  [35, 36],
  // Gen 1 Vulpix line
  [37, 38],
  // Gen 1 Jigglypuff line
  [39, 40],
  // Gen 1 Zubat line
  [41, 42],
  // Gen 1 Oddish line
  [43, 44, 45],
  // Gen 1 Paras line
  [46, 47],
  // Gen 1 Venonat line
  [48, 49],
  // Gen 1 Diglett line
  [50, 51],
  // Gen 1 Meowth line
  [52, 53],
  // Gen 1 Psyduck line
  [54, 55],
  // Gen 1 Mankey line
  [56, 57],
  // Gen 1 Growlithe line
  [58, 59],
  // Gen 1 Poliwag line
  [60, 61, 62],
  // Gen 1 Abra line
  [63, 64, 65],
  // Gen 1 Machop line
  [66, 67, 68],
  // Gen 1 Bellsprout line
  [69, 70, 71],
  // Gen 1 Tentacool line
  [72, 73],
  // Gen 1 Geodude line
  [74, 75, 76],
  // Gen 1 Slowpoke line
  [79, 80],
  // Gen 1 Shellder line
  [81, 82],
  // Gen 1 Gastly line
  [92, 93, 94],
  // Gen 1 Onix line (no evo in Gen 1)
  [95],
  // Gen 1 Drowzee line
  [96, 97],
  // Gen 1 Krabby line
  [98, 99],
  // Gen 1 Exeggcute line
  [100, 101],
  // Gen 1 Cubone line
  [104, 105],
  // Gen 1 Lickitung line (no evo in Gen 1)
  [108],
  // Gen 1 Rhyhorn line
  [111, 112],
  // Gen 1 Chansey line (no evo in Gen 1)
  [113],
  // Gen 1 Horsea line
  [116, 117],
  // Gen 1 Goldeen line
  [118, 119],
  // Gen 1 Staryu line
  [120, 121],
  // Gen 1 Magnemite line
  [81, 82],
  // Gen 1 Grimer line
  [88, 89],
  // Gen 1 Shellder line
  [90, 91],
  // Gen 1 Seel line
  [86, 87],
  // Gen 1 Bellsprout line (already listed)
  // Gen 1 Magnemite line
  [81, 82],
  // Gen 1 Voltorb line
  [100, 101],
  // Gen 1 Eggxecute line
  [102, 103],
  // Gen 1 Cubone/Alolan line
  [104, 105],
  // Gen 1 Rhyhorn line
  [111, 112],
  // Gen 1 Chansey (no evo in Gen 1)
  [113],
  // Gen 1 Tangela (no evo in Gen 1)
  [114],
  // Gen 1 Kangaskhan (no evo)
  [115],
  // Gen 1 Horsea line
  [116, 117],
  // Gen 1 Goldeen line
  [118, 119],
  // Gen 1 Staryu line
  [120, 121],
  // Gen 1 Mr. Mime (no evo in Gen 1)
  [122],
  // Gen 1 Jynx line
  [124, 125],
  // Gen 1 Electabuzz (no evo in Gen 1)
  [125],
  // Gen 1 Magby/Magnemite line
  [81, 82],
  // Gen 1 Magnemite line
  [81, 82],
  // Gen 1 Flareon/Eevee
  [133, 134],
  [133, 135],
  [133, 136],
  // Gen 1 Porygon (no evo in Gen 1)
  [137],
  // Gen 1 Seel line
  [86, 87],
  // Gen 1 Shellder line
  [90, 91],
  // Gen 1 Grimer line
  [88, 89],
  // Gen 1 Muk (endpoint)
  // Gen 1 Ditto (no evo)
  [132],
  // Gen 1 Dratini line
  [147, 148, 149],
  // Gen 1 Meowth line
  [52, 53],
  // Gen 1 Farfetch'd (no evo in Gen 1)
  [83],
  // Gen 1 Venonat line
  [48, 49],
  // Gen 1 Gloom line (alt: Vileplume)
  [69, 70, 71],
  // Gen 1 Paras line
  [46, 47],
  // Gen 1 Venonat line
  [48, 49],
  // Gen 1 Diglett line
  [50, 51],
  // Gen 1 Mankey line
  [56, 57],
  // Gen 1 Growlithe line
  [58, 59],
  // Gen 1 Pidgeot (endpoint)
  // Gen 1 Raichu (endpoint)
  // Gen 1 Arcanine (endpoint)
  // Gen 1 Lapras (no evo in Gen 1)
  [131],
  // Gen 1 Snorlax (no evo in Gen 1)
  [143],
  // Gen 1 Articuno (no evo, legendary)
  [144],
  // Gen 1 Zapdos (no evo, legendary)
  [145],
  // Gen 1 Moltres (no evo, legendary)
  [146],
  // Gen 1 Ditto (no evo)
  [132],
  // Gen 1 Mewtwo (no evo, legendary)
  [150],
  // Gen 1 Mew (no evo, legendary)
  [151],
]

// Build a quick lookup so we can answer prev/next queries in O(1).
const lookup = new Map<number, { prev?: number; next: number[] }>()
for (const line of evolutionLines) {
  for (let i = 0; i < line.length; i++) {
    const id = line[i]
    const prev = i > 0 ? line[i - 1] : undefined
    const next = i < line.length - 1 ? [line[i + 1]] : []
    lookup.set(id, { prev, next })
  }
}

export function getEvolutionIds(id: number): { prev?: number; next: number[] } {
  return lookup.get(id) || { next: [] }
}
