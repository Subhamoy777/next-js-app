import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Next.js Training Application",
  description: "A comprehensive application built with Next.js App Router, covering routing, APIs, and Authentication.",
};

import { cookies } from "next/headers";

export default async function RootLayout({ children }) {
  // Check auth state securely on the server
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const isLoggedIn = !!token;

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar isLoggedIn={isLoggedIn} />
        <Toaster position="top-right" />
        <main className="container fade-in" style={{ padding: "2rem 1rem", minHeight: "calc(100vh - 70px)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
