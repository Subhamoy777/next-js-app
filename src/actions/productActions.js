"use server";

import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Create a new product
export async function addProduct(formData) {
  await connectToDatabase();
  
  const name = formData.get("name");
  const description = formData.get("description");
  const price = parseFloat(formData.get("price"));
  const image = formData.get("image") || "";

  await Product.create({
    name,
    description,
    price,
    image,
  });

  revalidatePath("/products");
  redirect("/products");
}

// Update an existing product
export async function updateProduct(id, formData) {
  await connectToDatabase();
  
  const name = formData.get("name");
  const description = formData.get("description");
  const price = parseFloat(formData.get("price"));
  const image = formData.get("image");

  await Product.findByIdAndUpdate(id, {
    name,
    description,
    price,
    image
  });

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  redirect(`/products/${id}`);
}

// Delete a product
export async function deleteProduct(formData) {
  // We can extract id from a hidden input field in the form
  const id = formData.get("id");
  
  await connectToDatabase();
  await Product.findByIdAndDelete(id);

  revalidatePath("/products");
  redirect("/products");
}
