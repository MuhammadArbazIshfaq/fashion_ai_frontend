import React, { useState } from "react";
import api from "../../api";
import styles from "./ProductCreateForm.module.scss";

type ProductForm = {
  name: string;
  category: string;
  size: string;
  color: string;
  price: string; // keep as string in input, convert to number on submit
  tags: string; // comma-separated
  imageFile: File | null;
  imagePreview: string | null; // data URL for preview and image_url
};

const initialForm: ProductForm = {
  name: "",
  category: "",
  size: "",
  color: "",
  price: "",
  tags: "",
  imageFile: null,
  imagePreview: null,
};

const ProductCreateForm: React.FC = () => {
  const [form, setForm] = useState<ProductForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setForm((f) => ({ ...f, imageFile: null, imagePreview: null }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((f) => ({
        ...f,
        imageFile: file,
        imagePreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    // Basic validation
    if (!form.name || !form.price) {
      setError("Name and Price are required.");
      return;
    }

    const priceNumber = Number(form.price);
    if (Number.isNaN(priceNumber)) {
      setError("Price must be a number.");
      return;
    }

    // Backend expects image_url (string). We'll send data URL if provided.
    const payload = {
      product: {
        name: form.name,
        category: form.category,
        size: form.size,
        color: form.color,
        price: priceNumber,
        image_url: form.imagePreview || "",
        tags: form.tags,
      },
    };

    setSubmitting(true);
    try {
      await api.post("/products", payload);
      setMessage("Product created successfully.");
      // Reset form except keep preview of last upload for feedback
      setForm(initialForm);
      // Optionally you can use res.data if needed
    } catch (err: any) {
      const serverErrors = err?.response?.data?.errors;
      if (Array.isArray(serverErrors)) {
        setError(serverErrors.join(", "));
      } else {
        setError("Failed to create product. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.form}>
      <form onSubmit={handleSubmit} className={styles.grid}>
        <div className={styles.field}>
          <label className={`${styles.label} ${styles.required}`}>Name</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., Summer Dress"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Category</label>
          <input
            name="category"
            value={form.category}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., Dresses"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Size</label>
          <input
            name="size"
            value={form.size}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., M"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Color</label>
          <input
            name="color"
            value={form.color}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., Red"
          />
        </div>

        <div className={styles.field}>
          <label className={`${styles.label} ${styles.required}`}>Price</label>
          <input
            name="price"
            value={form.price}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., 49.99"
            inputMode="decimal"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Tags</label>
          <input
            name="tags"
            value={form.tags}
            onChange={onChange}
            className={styles.input}
            placeholder="e.g., summer, casual"
          />
        </div>

        <div className={styles.imageSection}>
          <label className={styles.label}>Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={onImageChange}
            className={styles.fileInput}
          />
          {form.imagePreview && (
            <div className={styles.preview}>
              <img
                src={form.imagePreview}
                alt="Preview"
                className={styles.previewImage}
              />
            </div>
          )}
        </div>

        <div className={styles.submitSection}>
          <button
            type="submit"
            disabled={submitting}
            className={styles.submitButton}
          >
            {submitting ? "✨ Creating..." : "🎯 Create Product"}
          </button>
          {message && (
            <span className={`${styles.message} ${styles.success}`}>
              {message}
            </span>
          )}
          {error && (
            <span className={`${styles.message} ${styles.error}`}>{error}</span>
          )}
        </div>

        <div className={styles.note}>
          <strong>💡 Note:</strong> The backend expects image_url as a string.
          This form sends the selected image as a data URL in image_url. For
          production, consider uploading to object storage (e.g., S3/Cloudinary)
          and sending the returned URL instead.
        </div>
      </form>
    </div>
  );
};

export default ProductCreateForm;
