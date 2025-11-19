import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./Home.module.css";
import bannerImg from "@/assets/banner.jpg"; 

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/home/")
      .then((response) => setFeatured(response.data.slice(0, 3)))
      .catch((error) => console.error(error));
  }, []);

  const handleEnrollClick = () => {
    navigate("/collection");
  };

  return (
    <div className={styles.container}>
    
      <div className={styles.bannerSection}>
        <img
          src={bannerImg}
          alt="Jewellery Banner"
          className={styles.bannerImage}
        />

        
        <div className={styles.overlay}>
          <button className={styles.enrollButton} onClick={handleEnrollClick}>
            Enroll Now
          </button>

          <div className={styles.textCenter}>
            <h1>Welcome to our Jewellery Store</h1>
          </div>
        </div>
      </div>

     
      <h2 className={styles.featuredTitle}>Featured Products</h2>
      <div className={styles.featuredGrid}>
        {featured.map((product) => (
          <div key={product.id} className={styles.productCard}>
            <img src={product.image_url} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
