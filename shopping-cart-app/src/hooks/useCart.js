import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export function useCart() {
  const { state, dispatch } = useContext(CartContext);
  
  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product
    });
  };
  // increase quantity
  const increaseQuantity = (id) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: id,
    });
  };

  // decrease quantity
  const decreaseQuantity = (id) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: id,
    });
  };

  const total = state.cart.reduce(
  (acc, item) =>
    acc + item.price * item.quantity,
  0
  );

  return {
    cart:state.cart,
    total,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
  };

}
