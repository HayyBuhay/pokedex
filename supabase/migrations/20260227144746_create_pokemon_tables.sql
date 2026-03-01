/*
  # Create Pokemon Database Schema

  1. New Tables
    - `pokemon`
      - `id` (integer, primary key) - Pokemon national dex number
      - `name` (text) - Pokemon name
      - `types` (text array) - Pokemon types (fire, water, grass, etc.)
      - `height` (text) - Pokemon height
      - `weight` (text) - Pokemon weight
      - `abilities` (text array) - Pokemon abilities
      - `species` (text) - Pokemon species/category
      - `hp` (integer) - HP stat
      - `attack` (integer) - Attack stat
      - `defense` (integer) - Defense stat
      - `sp_attack` (integer) - Special Attack stat
      - `sp_defense` (integer) - Special Defense stat
      - `speed` (integer) - Speed stat
      - `gender_ratio` (jsonb) - Gender distribution
      - `egg_groups` (text array) - Egg groups
      - `egg_cycles` (text) - Egg cycles info
      - `description` (text) - Pokemon description
      - `image_url` (text) - Pokemon image URL
      - `color` (text) - Card background color
      - `created_at` (timestamptz) - Creation timestamp

    - `pokemon_moves`
      - `id` (uuid, primary key)
      - `pokemon_id` (integer) - Reference to pokemon
      - `name` (text) - Move name
      - `type` (text) - Move type
      - `category` (text) - Physical/Special/Status
      - `power` (integer) - Move power
      - `accuracy` (integer) - Move accuracy
      - `pp` (integer) - Power points
      - `description` (text) - Move description
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (Pokedex is public information)
*/

CREATE TABLE IF NOT EXISTS pokemon (
  id integer PRIMARY KEY,
  name text NOT NULL,
  types text[] DEFAULT '{}',
  height text DEFAULT '',
  weight text DEFAULT '',
  abilities text[] DEFAULT '{}',
  species text DEFAULT '',
  hp integer DEFAULT 0,
  attack integer DEFAULT 0,
  defense integer DEFAULT 0,
  sp_attack integer DEFAULT 0,
  sp_defense integer DEFAULT 0,
  speed integer DEFAULT 0,
  gender_ratio jsonb DEFAULT '{"male": 50, "female": 50}'::jsonb,
  egg_groups text[] DEFAULT '{}',
  egg_cycles text DEFAULT '',
  description text DEFAULT '',
  image_url text DEFAULT '',
  color text DEFAULT '#A8A878',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS pokemon_moves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pokemon_id integer NOT NULL REFERENCES pokemon(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text DEFAULT '',
  category text DEFAULT '',
  power integer DEFAULT 0,
  accuracy integer DEFAULT 0,
  pp integer DEFAULT 0,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pokemon ENABLE ROW LEVEL SECURITY;
ALTER TABLE pokemon_moves ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view pokemon"
  ON pokemon FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view pokemon moves"
  ON pokemon_moves FOR SELECT
  USING (true);