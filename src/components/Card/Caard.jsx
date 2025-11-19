import React from "react";
import styles from "./Card.module.css";

const Card = ({ product }) => {
  return (
    <div className={styles.card}>
      <img src={product.image_url} alt={product.name} className={styles.image} />
      <h3>{product.name}</h3>
      <p><strong>Material:</strong> {product.material}</p>
      <p>{product.description}</p>
      <p className={styles.price}>${product.price}</p>
    </div>
  );
};

export default Card;
