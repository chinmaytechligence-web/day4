import ProductCard from "./ProductCard";
import { useProducts } from "../hooks/useProducts";

export default function ProductList() {
  
  const { products, loading } = useProducts();

  if (loading){
    return <h1>Loading...</h1>
  }

  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}