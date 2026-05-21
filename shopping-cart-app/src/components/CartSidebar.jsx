import { useCart } from "../hooks/useCart";

export default function CartSidebar() {
  
  const { cart,total,increaseQuantity,decreaseQuantity } = useCart();

  return (
    <div>

      <h2>Cart</h2>

      {cart.length === 0 ? (
        <h3>Cart is Empty</h3>
      ) :
        (
          cart.map((item) => (
            <div key={item.id} style={{ borderBottom: "1px black solid" }}>
              
              <p>{item.title}</p>
              <p>${item.price}</p>
              <p>Quantity:{item.quantity}</p>
              <div style={{display:"flex",gap:"10px"}}>
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <button onClick={()=> increaseQuantity(item.id)}>+</button>
              </div>

              <h2>Total :${total.toFixed(2)}</h2>

            </div>

          ))
        )
      }

    </div>
  );
}