"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { PokemonContentType } from "@/types/pokemon";

import EvolutionList from "@/components/EvolutionList/EvolutionList";

import styles from "./PokemonContent.module.scss";

const PokemonContent = ({ pokemon, evolutions }: PokemonContentType) => {
  const router = useRouter();
  return (
    <motion.div
      className={styles.content}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <button className={styles.backButton} onClick={() => router.push("/")}>
        Back to List
      </button>
      <h2 className={styles.title}>{pokemon.name}</h2>
      <Image
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
        width={200}
        height={200}
        priority
        loading="eager"
      />
      <h2>Abilities</h2>
      <ul>
        {pokemon.abilities.map((ability) => (
          <li key={ability.ability.name}>{ability.ability.name}</li>
        ))}
      </ul>
      {evolutions.length > 0 && <EvolutionList evolutions={evolutions} />}
    </motion.div>
  );
};

export default PokemonContent;
