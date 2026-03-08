import { notFound } from "next/navigation";

import {
  getPokemon,
  getPokemonSpecies,
  getEvolutionChain,
  parseEvolutionChainWithImages,
} from "@/services/pokemonApi";

import PokemonContent from "@/components/PokemonContent/PokemonContent";

import { EvolutionCard } from "@/types/pokemon";

const PokemonPage = async ({
  params,
}: {
  params: Promise<{ name: string }>;
}) => {
  const { name } = await params;

  let pokemon;
  try {
    pokemon = await getPokemon(name);
  } catch {
    return notFound();
  }

  let species;
  try {
    species = await getPokemonSpecies(pokemon.id);
  } catch {
    return notFound();
  }

  let evolutionData;
  try {
    evolutionData = await getEvolutionChain(species.evolution_chain.url);
  } catch {
    evolutionData = {
      chain: { species: { name: pokemon.name }, evolves_to: [] },
    };
  }

  let evolutions: EvolutionCard[] = [];
  try {
    evolutions = await parseEvolutionChainWithImages(evolutionData.chain);
  } catch {
    evolutions = [
      {
        name: pokemon.name,
        image: pokemon.sprites.other["official-artwork"].front_default,
      },
    ];
  }

  return <PokemonContent pokemon={pokemon} evolutions={evolutions} />;
};

export default PokemonPage;
