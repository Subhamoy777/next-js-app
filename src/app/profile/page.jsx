"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import styles from "./page.module.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (error) {
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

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
      // 1. Upload to Cloudinary
      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const uploadData = await uploadRes.json();
      
      if (!uploadRes.ok) throw new Error(uploadData.error || "Upload failed");

      // 2. Update User Profile
      const updateRes = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileImage: uploadData.url }),
      });

      if (updateRes.ok) {
        const updatedData = await updateRes.json();
        setUser(updatedData.user);
        toast.success("Profile image updated!");
      }
    } catch (error) {
      toast.error(error.message || "Failed to update profile image");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={`glass-panel ${styles.card}`}>
          <h2 className={styles.title}>Loading Profile...</h2>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.container}>
        <div className={`glass-panel ${styles.card}`}>
          <h2 className={styles.title}>Error Loading Profile</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={`glass-panel ${styles.card}`}>
        <h1 className={styles.title}>My Profile</h1>
        
        <div className={styles.profileSection}>
          <div className={styles.imageUploadWrapper}>
            <div className={styles.avatarContainer}>
              {user.profileImage ? (
                <Image
                  src={user.profileImage}
                  alt={user.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <span className={styles.noAvatar}>No Image</span>
              )}
            </div>
            
            <label className={styles.uploadLabel}>
              {uploading ? "Uploading..." : "Change Image"}
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload} 
                className={styles.uploadInput}
                disabled={uploading}
              />
            </label>
          </div>

          <div className={styles.userInfo}>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Name</span>
              <span className={styles.value}>{user.name}</span>
            </div>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{user.email}</span>
            </div>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Member Since</span>
              <span className={styles.value}>
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
