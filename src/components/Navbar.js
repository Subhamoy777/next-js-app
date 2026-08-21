"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import styles from "./Navbar.module.css";

export default function Navbar({ isLoggedIn }) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        toast.success("Logged out successfully");
        router.push("/login");
        router.refresh();
      }
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          Next<span className="gradient-text">App</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="/fakestoreproducts" className={styles.link}>
            Fake Store Products
          </Link>
          <Link href="/products" className={styles.link}>
            Products
          </Link>
          {isLoggedIn ? (
            <>
              <Link href="/profile" className={styles.link}>
                My Profile
              </Link>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.link}>
                Login
              </Link>
              <Link href="/register" className={`btn-primary`}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
