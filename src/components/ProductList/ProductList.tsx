import React, { useEffect, useState } from "react";
import api from "../../api";
import type { Product } from "../../types";
import styles from "./ProductList.module.scss";

type Editable = Partial<Omit<Product, "id" | "price">> & { price?: string };

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<Editable>({});
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Product[]>("/products");
      setProducts(res.data);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setEditValues({
      name: p.name,
      category: p.category,
      size: p.size,
      color: p.color,
      price: String(p.price),
      image_url: p.image_url,
      tags:
        typeof p.tags === "string"
          ? p.tags
          : Array.isArray(p.tags)
          ? p.tags.join(", ")
          : "",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  const saveEdit = async (id: number) => {
    setBusyId(id);
    setError(null);
    try {
      const payload = {
        product: {
          ...editValues,
          price:
            editValues.price !== undefined
              ? Number(editValues.price)
              : undefined,
        },
      };
      await api.put(`/products/${id}`, payload);
      await load();
      setEditingId(null);
    } catch (err: any) {
      const serverErrors = err?.response?.data?.errors;
      if (Array.isArray(serverErrors)) {
        setError(serverErrors.join(", "));
      } else {
        setError("Failed to update product");
      }
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    setBusyId(id);
    setError(null);
    try {
      await api.delete(`/products/${id}`);
      setProducts((list) => list.filter((p) => p.id !== id));
    } catch (err) {
      setError("Failed to delete product");
    } finally {
      setBusyId(null);
    }
  };

  const onEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditValues((v) => ({ ...v, [name]: value }));
  };

  const onEditImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setEditValues((v) => ({ ...v, image_url: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  if (loading) return <div className={styles.loading}>Loading products…</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {products.map((p) => (
          <div key={p.id} className={styles.card}>
            {editingId === p.id ? (
              <div className={styles.editForm}>
                <input
                  name="name"
                  className={styles.input}
                  value={editValues.name || ""}
                  onChange={onEditChange}
                  placeholder="Product name"
                />
                <input
                  name="category"
                  className={styles.input}
                  value={editValues.category || ""}
                  onChange={onEditChange}
                  placeholder="Category"
                />
                <input
                  name="size"
                  className={styles.input}
                  value={editValues.size || ""}
                  onChange={onEditChange}
                  placeholder="Size"
                />
                <input
                  name="color"
                  className={styles.input}
                  value={editValues.color || ""}
                  onChange={onEditChange}
                  placeholder="Color"
                />
                <input
                  name="price"
                  className={styles.input}
                  value={editValues.price || ""}
                  onChange={onEditChange}
                  placeholder="Price"
                />
                <input
                  name="tags"
                  className={styles.input}
                  value={(editValues.tags as string) || ""}
                  onChange={onEditChange}
                  placeholder="Tags (comma separated)"
                />
                <div className={styles.imageEdit}>
                  <div className={styles.imageControls}>
                    <img
                      src={editValues.image_url || p.image_url}
                      alt="Preview"
                      className={styles.imagePreview}
                    />
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={onEditImageChange}
                        className={styles.fileInput}
                      />
                      <input
                        name="image_url"
                        className={styles.urlInput}
                        placeholder="or paste image URL"
                        value={editValues.image_url || ""}
                        onChange={onEditChange}
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.formActions}>
                  <button
                    disabled={busyId === p.id}
                    onClick={() => saveEdit(p.id)}
                    className={styles.saveButton}
                  >
                    {busyId === p.id ? "💾 Saving…" : "💾 Save"}
                  </button>
                  <button onClick={cancelEdit} className={styles.cancelButton}>
                    ❌ Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <img
                  src={p.image_url}
                  alt={p.name}
                  className={styles.cardImage}
                />
                <div className={styles.cardContent}>
                  <div className={styles.cardTitle}>{p.name}</div>
                  <div className={styles.cardDetails}>
                    <span>📂 {p.category}</span>
                    <span>📏 {p.size}</span>
                    <span>🎨 {p.color}</span>
                  </div>
                  <div className={styles.cardPrice}>${p.price}</div>
                  {p.tags && (
                    <div className={styles.cardTags}>
                      🏷️ {Array.isArray(p.tags) ? p.tags.join(", ") : p.tags}
                    </div>
                  )}
                  <div className={styles.cardActions}>
                    <button
                      onClick={() => startEdit(p)}
                      className={styles.editButton}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      disabled={busyId === p.id}
                      onClick={() => remove(p.id)}
                      className={styles.deleteButton}
                    >
                      {busyId === p.id ? "🗑️ Deleting…" : "🗑️ Delete"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
