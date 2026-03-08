import styles from "./SkeletonCard.module.scss";

const SkeletonCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.image}></div>
      <div className={styles.text}></div>
    </div>
  );
};

export default SkeletonCard;
