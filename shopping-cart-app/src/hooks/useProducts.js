import { useEffect, useState } from "react";

export function useProducts() {
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    async function fetchProducts(){
      
      const response = await fetch("https://fakestoreapi.com/products");

      const data = await response.json();

      setProducts(data)

      setLoading(false);
    }

    fetchProducts();
  }, [])
  
  return {products,loading}
}
