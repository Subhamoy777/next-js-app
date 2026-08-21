"use client";

import { useState } from "react";
import { updateProduct } from "@/actions/productActions";
import Link from "next/link";
import toast from "react-hot-toast";
import styles from "../../page.module.css"; 

export default function EditProductForm({ product }) {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState(product.image || "");

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const uploadData = await uploadRes.json();
      
      if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");

      setImageUrl(uploadData.url);
      toast.success("Image uploaded to Cloudinary!");
    } catch (error) {
      toast.error(error.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (formData) => {
    // Attach the Cloudinary URL to the form data
    formData.append("image", imageUrl);
    
    try {
      await updateProduct(product._id, formData);
    } catch (error) {
      if (error?.message === "NEXT_REDIRECT" || error?.digest?.includes("NEXT_REDIRECT")) {
        throw error;
      }
      toast.error("Failed to update product");
    }
  };

  return (
    <div className={styles.container}>
      <Link href={`/products/${product._id}`} className={styles.backLink}>
        &larr; Back to Product
      </Link>
      
      <div className={`glass-panel`} style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem' }}>
        <h1 className={styles.title} style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Edit Product</h1>
        
        <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem' }}>Product Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              defaultValue={product.name}
              required 
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} 
            />
          </div>
          
          <div>
            <label htmlFor="price" style={{ display: 'block', marginBottom: '0.5rem' }}>Price ($)</label>
            <input 
              type="number" 
              id="price" 
              name="price" 
              step="0.01" 
              defaultValue={product.price}
              required 
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} 
            />
          </div>

          <div>
            <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
            <textarea 
              id="description" 
              name="description" 
              rows="4" 
              defaultValue={product.description}
              required 
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} 
            />
          </div>

          <div>
            <label htmlFor="imageFile" style={{ display: 'block', marginBottom: '0.5rem' }}>Image</label>
            <input 
              type="file" 
              id="imageFile" 
              name="imageFile" 
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }} 
            />
            {imageUrl && (
              <div style={{ marginTop: '1rem' }}>
                <p style={{ color: 'green', marginBottom: '0.5rem', fontSize: '0.9rem' }}>✓ Image Preview:</p>
                <img 
                  src={imageUrl} 
                  alt="Product Preview" 
                  style={{ width: '100%', maxHeight: '250px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ddd' }} 
                />
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={uploading} style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f39c12' }}>
            {uploading ? "Uploading Image..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
