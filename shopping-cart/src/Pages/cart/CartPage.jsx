import React from "react";
import { useCartContext } from "./CartContext1";

const CartPage = () => {
  const { cart, totalAmount } = useCartContext();

  if (cart.length === 0) {
    return <h2>Your cart is empty 🛒</h2>;
  }

  return (
    <div className="cartPage">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cartItem">
          <img src={item.image} alt={item.title} width="80" />
          <h4>{item.title}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>
    </div>
  );
};

export default CartPage;
