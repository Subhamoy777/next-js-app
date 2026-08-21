import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { notFound } from "next/navigation";
import EditProductForm from "./EditProductForm";

export const metadata = {
  title: "Edit Product | Next.js Training",
};

export default async function EditProductPage({ params }) {
  const { id } = await params;
  
  // Fetch existing product data
  await connectToDatabase();
  const product = await Product.findById(id).lean();

  if (!product) {
    notFound();
  }

  // Convert _id to string to pass to client component safely
  const serializedProduct = {
    ...product,
    _id: product._id.toString(),
    createdAt: product.createdAt?.toISOString(),
    updatedAt: product.updatedAt?.toISOString()
  };

  return <EditProductForm product={serializedProduct} />;
}
