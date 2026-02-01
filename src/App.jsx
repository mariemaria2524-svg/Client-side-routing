import { useState } from "react";
import useProducts from "./hooks/useProducts";
import useCategories from "./hooks/useCategories";
import ProductList from "./components/ProductList";
import Filter from "./components/Filter";
import Categories from "./components/Categories";

function App() {
  const { products, loading } = useProducts();
  const categories = useCategories();

  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  let filteredProducts = category
    ? products.filter(p => p.category === category)
    : products;

  filteredProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  });

  if (loading) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>Fake Store</h1>

      <Categories
        categories={categories}
        selected={category}
        setSelected={setCategory}
      />

      <Filter setSort={setSort} />

      <ProductList products={filteredProducts} />
    </div>
  )
};

export default App;
