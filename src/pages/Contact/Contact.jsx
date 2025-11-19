import React from "react";
import styles from "./Contact.module.css";


const Contact = () => {
  return (
    <>
   
    <div className={styles.contactContainer}>
      <h1>Contact Us</h1>

      <div className={styles.contactDetails}>
        <p><h1> Jewelry</h1></p>
        <p><strong>Phone Number:</strong> +977-XXXXXXXXX</p>
        <p><strong>Place:</strong> Jhapa, Dhulabari</p>
        <p><strong>Location:</strong> Holly Bael School, near</p>
      </div>
    </div>
    </>
  );
};

export default Contact;
