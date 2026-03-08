"use client";

import Link from "next/link";
import Image from "next/image";

import { PokemonCardType } from "@/types/pokemon";

import styles from "./PokemonCard.module.scss";

const PokemonCard = ({ pokemon }: PokemonCardType) => {
  return (
    <Link href={`/pokemon/${pokemon.name}`} className={styles.card}>
      <Image
        src={pokemon.sprites.other["official-artwork"].front_default}
        alt={pokemon.name}
        width={120}
        height={120}
      />
      <p>{pokemon.name}</p>
    </Link>
  );
};

export default PokemonCard;
