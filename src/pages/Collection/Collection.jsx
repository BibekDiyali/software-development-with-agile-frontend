import React, { useEffect, useState } from "react";
import { getProducts } from "@/api/products";
import Card from "@/components/Card/Caard";
import styles from "./Collection.module.css";

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError(true);
      }
    };
    fetchData();
  }, []);

  return (
    <div className={styles.collectionContainer}>
      <h1>Our Jewellery Collection</h1>
      {error && <p>Error fetching products, please try again later.</p>}
      <div className={styles.cardGrid}>
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Collection;
