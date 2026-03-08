"use client";

import { useEffect, useState } from "react";
import { getPokemonList, getPokemon } from "@/services/pokemonApi";
import { Pokemon, PokemonListItem } from "@/types/pokemon";

import PokemonCard from "@/components/PokemonCard/PokemonCard";

import styles from "./PokemonList.module.scss";

const PokemonList = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const list: PokemonListItem[] = await getPokemonList(offset, 10);
        const data: Pokemon[] = await Promise.all(
          list.map((p) => getPokemon(p.name)),
        );
        setPokemons(data);
      } catch (err) {
        console.error(err);
        setPokemons([]);
      }
      setLoading(false);
    }
    load();
  }, [offset]);

  return (
    <section className={styles.wrapper}>
      <h1>Pokemon List</h1>
      <div className={styles.grid}>
        {loading
          ? Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 120,
                  height: 150,
                  background: "#eee",
                  borderRadius: 8,
                }}
              />
            ))
          : pokemons.map((p) => <PokemonCard key={p.id} pokemon={p} />)}
      </div>
      <div className={styles.pagination}>
        <button onClick={() => setOffset(offset - 10)} disabled={offset === 0}>
          Previous
        </button>
        <button onClick={() => setOffset(offset + 10)}>Next</button>
      </div>
    </section>
  );
};

export default PokemonList;
