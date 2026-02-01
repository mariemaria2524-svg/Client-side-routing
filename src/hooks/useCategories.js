import { useEffect, useState } from "react";
import axios from "axios";

export default function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products/categories")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  return categories;
};
