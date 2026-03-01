-- Add evolves_from_id column to pokemon table to support basic evolution chains

ALTER TABLE pokemon
ADD COLUMN IF NOT EXISTS evolves_from_id integer REFERENCES pokemon(id) ON DELETE SET NULL;

-- optional index for faster lookups
CREATE INDEX IF NOT EXISTS idx_pokemon_evolves_from ON pokemon(evolves_from_id);
