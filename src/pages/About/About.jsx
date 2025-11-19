import React from "react";
import styles from "./About.module.css";


const About = () => {
  return (
    <div className={styles.aboutContainer}>
     
      <div className={styles.aboutContent}>
        <h1>About Us</h1>
        <p>
          Welcome to <strong>Jewelry</strong>, your trusted destination for authentic and elegant
          jewelry in <strong>Jhapa, Dhulabari</strong>.
        </p>
        <p>
          At <strong>Jewelry</strong>, we believe every piece tells a story — a story of beauty,
          craftsmanship, and trust. Our goal is simple: to provide our customers with genuine
          products and excellent service.
        </p>
        <p>
          From beautiful gold and silver ornaments to timeless designs for every occasion, we
          focus on quality, honesty, and care in everything we do.
        </p>
        <p>
          Visit us near <strong>Holly Bael School, Dhulabari</strong> and experience jewelry
          shopping that’s as special as you are.
        </p>
      </div>
    </div>
  );
};

export default About;
