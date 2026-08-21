import Link from "next/link";
import Image from "next/image";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import styles from "./page.module.css";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export const metadata = {
  title: "Products | Next.js Training",
  description: "View our list of available products.",
};

// Next.js Server Component to fetch data directly
async function getProducts() {
  try {
    await connectToDatabase();
    // Use lean() to convert mongoose document to plain javascript object
    const products = await Product.find({}).sort({ createdAt: -1 }).lean();

    // Convert _id to string for serialization
    return products.map(product => ({
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}


export default async function ProductsPage() {
  const products = await getProducts();
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  let isAdmin = false;
  
  if (token) {
    try {
      const decoded = jwt.decode(token.value);
      if (decoded && decoded.userType === 'Admin') {
        isAdmin = true;
      }
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className={styles.title}>Our Products</h1>
        {isAdmin && (
          <Link href="/products/new" className="btn-primary">
            + Add New Product
          </Link>
        )}
      </div>

      <div className={styles.grid}>
        {products.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>No products available yet.</h2>
            <p>Check back later or use the API to add some!</p>
          </div>
        ) : (
          products.map((product) => (
            <div key={product._id} className={`glass-panel ${styles.card}`}>
              <div className={styles.imagePlaceholder}>
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={200}
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <span>No Image</span>
                )}
              </div>
              <h2 className={styles.productName}>{product.name}</h2>
              <div className={styles.productPrice}>${product.price.toFixed(2)}</div>
              <Link href={`/products/${product._id}`} className={`btn-primary ${styles.viewBtn}`}>
                View Details
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
