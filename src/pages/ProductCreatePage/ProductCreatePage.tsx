import React from "react";
import ProductCreateForm from "../../components/ProductCreateForm/ProductCreateForm";
import styles from "./ProductCreatePage.module.scss";

const ProductCreatePage: React.FC = () => {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.icon}>➕</span>
          Add New Product
        </h1>
        <p className={styles.subtitle}>
          Create a new fashion item for your store
        </p>
      </div>
      <div className={styles.content}>
        <ProductCreateForm />
      </div>
    </div>
  );
};

export default ProductCreatePage;
