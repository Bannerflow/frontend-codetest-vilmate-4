export type Pokemon = {
  id: number;
  name: string;
  abilities: { ability: { name: string } }[];
  sprites: {
    other: {
      "official-artwork": { front_default: string };
    };
  };
};

export type PokemonCardType = {
  pokemon: Pokemon;
};

export type PokemonSpecies = {
  id: number;
  evolution_chain: { url: string };
};

export type PokemonListItem = {
  name: string;
  url: string;
};

export type EvolutionNode = {
  species: { name: string };
  evolves_to: EvolutionNode[];
};

export type EvolutionCard = {
  name: string;
  image: string;
};

export type Evolutions = {
  evolutions: EvolutionCard[];
};

export type PokemonContentType = {
  pokemon: Pokemon;
  evolutions: EvolutionCard[];
};
