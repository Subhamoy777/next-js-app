import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Welcome to Next.js Training",
  description:
    "Learn Next.js App Router, API Routes, Authentication, and Database Integration.",
};

export default function Home() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>
        Master <span className="gradient-text">Next.js 14</span>
      </h1>
      <p className={styles.description}>
        This is a practical training application covering all the essential
        concepts of modern Next.js development.
      </p>

      <div className={styles.grid}>
        <div className={`glass-panel ${styles.card}`}>
          <h3>Routing & Layouts &rarr;</h3>
          <p>
            Experience the power of the App Router with nested layouts and
            server components.
          </p>
        </div>
        <div className={`glass-panel ${styles.card}`}>
          <h3>Authentication &rarr;</h3>
          <p>
            Secure JWT-based authentication with protected routes and HTTP-only
            cookies.
          </p>
        </div>
        <div className={`glass-panel ${styles.card}`}>
          <h3>Data Fetching &rarr;</h3>
          <p>
            Server-side rendering, API routes, and seamless MongoDB integration
            for CRUD operations.
          </p>
        </div>
        <div className={`glass-panel ${styles.card}`}>
          <h3>Cloudinary Uploads &rarr;</h3>
          <p>
            Upload profile images directly to Cloudinary using Next.js Route
            Handlers.
          </p>
        </div>
      </div>

      <div className={styles.actions}>
        <Link href="/products" className="btn-primary">
          Explore Products
        </Link>
      </div>
    </div>
  );
}
