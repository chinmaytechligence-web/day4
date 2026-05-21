import React from "react";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";

function App() {
  return (
    <div className="container">

      <div className="products">
        <ProductList />
      </div>

      <div className="sidebar">
        <CartSidebar/>
      </div>
      
    </div>
  );
}

export default App;