import React from "react";
import { useCart } from "../hooks/useCart";

function ProductCard({ product }) {
  
  const { addToCart } = useCart();

  console.log("Rendering Product:", product.title);
  
  return (
    <div>

      <img src={product.image} width="100" alt="" />

      <h3>{product.title}</h3>

      <p>${product.price}</p>

      <button onClick={() => { console.log("ADDING"); addToCart(product); }}>Add to Cart</button>

    </div>
  );
}

export default React.memo(ProductCard);



