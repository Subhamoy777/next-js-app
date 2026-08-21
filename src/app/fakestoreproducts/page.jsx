import Image from "next/image";
import React from "react";
export const metadata = {
  title: "Fake Store Products",
  description: "View our list of available products in fake store  .",
};

async function getProducts() {
  try {
    const products = await fetch("https://fakestoreapi.com/products");
    const data = await products.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }
}

const Fakestoreproducts = async () => {
  const products = await getProducts();

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <Image
            src={product?.image}
            alt={product?.title}
            width={200}
            height={200}
          />
          <h2>{product.title}</h2>
          <p>${product.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
};

export default Fakestoreproducts;
