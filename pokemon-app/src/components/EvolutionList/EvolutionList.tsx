"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Evolutions } from "@/types/pokemon";

import styles from "./EvolutionList.module.scss";

const EvolutionList = ({ evolutions }: Evolutions) => {
  return (
    <div className={styles.wrapper}>
      {evolutions.map((evolution, idx) => (
        <motion.div
          key={evolution.name}
          className={styles.card}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.15 }}
        >
          <Link href={`/pokemon/${evolution.name}`}>
            <Image
              src={evolution.image}
              alt={evolution.name}
              width={100}
              height={100}
            />
            <p>{evolution.name}</p>
          </Link>
          {idx < evolutions.length - 1 && <div className={styles.arrow}>→</div>}
        </motion.div>
      ))}
    </div>
  );
};

export default EvolutionList;
