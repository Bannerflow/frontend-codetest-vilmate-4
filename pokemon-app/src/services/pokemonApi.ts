import {
  Pokemon,
  PokemonSpecies,
  EvolutionNode,
  EvolutionCard,
  PokemonListItem,
} from "@/types/pokemon";

export async function getPokemonList(
  offset = 0,
  limit = 10,
): Promise<PokemonListItem[]> {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`,
  );
  if (!res.ok) throw new Error("Failed to fetch Pokemon list");
  const data = await res.json();
  return data.results || [];
}

export async function getPokemon(name: string): Promise<Pokemon> {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
  );
  if (!res.ok) throw new Error(`Pokemon ${name} not found`);
  return res.json();
}

export async function getPokemonSpecies(id: number): Promise<PokemonSpecies> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  if (!res.ok) throw new Error(`Pokemon species ${id} not found`);
  return res.json();
}

export async function getEvolutionChain(
  url: string,
): Promise<{ chain: EvolutionNode }> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Evolution chain not found`);
  return res.json();
}

export async function parseEvolutionChainWithImages(
  node: EvolutionNode,
): Promise<EvolutionCard[]> {
  const evolutions: EvolutionCard[] = [];

  async function traverse(current: EvolutionNode) {
    const data = await getPokemon(current.species.name);
    evolutions.push({
      name: data.name,
      image: data.sprites.other["official-artwork"].front_default,
    });

    for (const next of current.evolves_to) {
      await traverse(next);
    }
  }

  await traverse(node);
  return evolutions;
}
