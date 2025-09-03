import React from "react";
import styles from "./HomePage.module.scss";
import UploadSelfie from "../../components/UploadSelfie/UploadSelfie";

const HomePage: React.FC = () => {
  return (
    <div className={styles.homePage}>
      <div className={styles.hero}>
        <h1 className={styles.title}>
          <span className={styles.emoji}>🤖</span>
          Fashion AI Store
        </h1>
        <p className={styles.subtitle}>
          Discover your perfect style with AI-powered fashion recommendations
        </p>
      </div>

      <div className={styles.uploadSection}>
        <UploadSelfie />
      </div>
    </div>
  );
};

export default HomePage;
