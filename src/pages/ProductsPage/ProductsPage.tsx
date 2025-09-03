import React from "react";
import ProductList from "../../components/ProductList/ProductList";
import styles from "./ProductsPage.module.scss";

const ProductsPage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.icon}>👗</span>
          Product Gallery
        </h1>
        <p className={styles.subtitle}>Manage your fashion collection</p>
      </div>
      <div className={styles.content}>
        <ProductList />
      </div>
    </div>
  );
};

export default ProductsPage;
