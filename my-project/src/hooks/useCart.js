import React, { useState, useEffect,useMemo } from "react";

export const useCart = () => {
  const [cart, setCart] = useState(() => {
    try {
      const cartList = localStorage.getItem("cart");
    //   if (cartList  !== undefined  && cartList !== null) {
    //     const parsedList = JSON.parse(cartList);
    //     return parsedList ;
    //   }else {
    //     return [];
    //   }
     return JSON.parse(cartList) || [];
    } catch (err) {
      console.log("unable to load cart");
      return [];
    }
  });

  //  persist cart to local storage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart)  || '[]');
  }, [cart]);

  // tabs to manage cart items

  useEffect(() => {
    const handleStorage = (e) => {
      try {
        if (e.key === "cart") {
          const newCart = JSON.parse(e.newValue || "[]");
          setCart(newCart);
        }
      } catch (err) {
        console.error("Failed to parse cart from local storage", err);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // add cart
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingCart = currentCart?.find((item) => item.id == product.id);
      if (existingCart) {
        return currentCart.map((item) =>
          item.id == product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

//   remove from cart
  const removeFromCart = (productId) => {
    console.log("removing product with id",productId);
     setCart((currentCart) => {
        return currentCart.filter((item) => item.id !== productId);
     })
  }
 
//   update cart

const updateCart  = (productId,quantity) => {
       if(quantity < 1) return
    setCart((currentCart) => {
        return currentCart.map((item) => item?.id === productId   ?  {...item , quantity:quantity} : item) 
    })
}

// total amount 

const totalAmount = useMemo(() => {
      const totalSum = cart?.reduce((sum,item) => {
           return  sum + ((item?.price || 0 ) * (item?.quantity || 0)) 
      } ,0)

      return totalSum.toFixed(2)
}, [cart])



return {
  cart,
  addToCart,
  removeFromCart,
  updateCart,
  totalAmount
}


};
