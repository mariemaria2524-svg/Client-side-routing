import { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "./ProductCard";
import Filter from "./Filter";

function ProductList() {
  const products = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("all");

  if (!products) return <h2>Loading...</h2>;

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <>
      <Filter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
};

export default ProductList;