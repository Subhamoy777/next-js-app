import Link from "next/link";
import Image from "next/image";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import styles from "./page.module.css";
import { deleteProduct } from "@/actions/productActions";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

// Generate metadata dynamically
export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    await connectToDatabase();
    const product = await Product.findById(id).lean();
    if (!product) {
      return { title: "Product Not Found" };
    }
    return {
      title: `${product.name} | Next.js Training`,
      description: product.description,
    };
  } catch (error) {
    return { title: "Product | Next.js Training" };
  }
}

async function getProduct(id) {
  try {
    await connectToDatabase();
    const product = await Product.findById(id).lean();
    if (!product) return null;

    return {
      ...product,
      _id: product._id.toString(),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return null;
  }
}

export default async function SingleProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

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

  if (!product) {
    return (
      <div className={styles.container}>
        <h2>Product Not Found</h2>
        <Link href="/products" className="btn-primary" style={{ display: "inline-block", marginTop: "1rem" }}>
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link href="/products" className={styles.backLink}>
        &larr; Back to Products
      </Link>

      <div className={`glass-panel ${styles.productWrapper}`}>
        <div className={styles.imageColumn}>
          {product.image ? (
            <div className={styles.imageContainer}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                style={{ objectFit: "cover", borderRadius: "12px" }}
              />
            </div>
          ) : (
            <div className={styles.noImage}>No Image Available</div>
          )}
        </div>

        <div className={styles.detailsColumn}>
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.price}>${product.price.toFixed(2)}</div>
          <p className={styles.description}>{product.description}</p>

          {isAdmin && <div className={styles.actions} style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <Link href={`/products/${product._id}/edit`} className="btn-primary" style={{ backgroundColor: '#f39c12' }}>
              Edit Product
            </Link>

            <form action={deleteProduct}>
              <input type="hidden" name="id" value={product._id} />
              <button type="submit" className="btn-primary" style={{ backgroundColor: '#e74c3c' }}>
                Delete Product
              </button>
            </form>
          </div>}
        </div>
      </div>
    </div>
  );
}
