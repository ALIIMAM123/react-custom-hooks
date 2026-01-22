import React from "react";
import CartItem from "./CartItem";

const Cart = ({cart, removeFromCart, updateCart,totalAmount}) => {
  console.log("cart items in cart component",cart);
  return (
    <div className="flex  flex-col items-center justify-between px-4 py-2">
      {
        cart.length==0 ? (
        <p>Your Cart is Empty </p>
        ):
        (
          cart.map((item) => (
            <CartItem 
              key={item.id}
              product = {item}
              removeFromCart={removeFromCart}
              updateCart={updateCart}
              totalAmount={totalAmount}
            />
          ))
        )
      }
    </div>
  );
};

export default Cart;
