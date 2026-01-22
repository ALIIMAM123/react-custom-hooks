import React from "react";
import "./index.css";
import { FaShoppingCart } from "react-icons/fa";

import { MdDelete } from "react-icons/md";
import Cart from "./components/Cart";
import Card from "./components/Card";
import { products } from "./data/data.js";
import { useCart } from "./hooks/useCart.js";
import { IoBagCheckOutline } from "react-icons/io5";
import CreateProduct from "./components/CreateProduct.jsx";

const App = () => {
  const { cart, addToCart, removeFromCart, updateCart, totalAmount } = useCart();

  return (
    <div className="bg-black min-h-screen flex  flex-col md:flex-row">
      <div className=" w-full md:max-w-[450px] bg-gray-800  mx-auto my-2">
        <CreateProduct/>
      </div>
      <div className="max-w-[1024px] bg-gray-800 w-full mx-auto my-2">
        <h1 className="font-bold text-white text-center mb-6 text-2xl">
          Shopping Cart
        </h1>

        <div className=" flex flex-col md:flex-row justify-start flex-wrap gap-4 px-10 ">
         
          <section className=" no-scrollbar  max-h-[450px]  overflow-auto  flex-1 md:basis-[70%] lg:flex-[0.7] text-white  rounded  relative flex flex-start flex-wrap gap-x-4 gap-y-2">
            {products.map((item) => (
              <Card key={item?.id} addToCart={addToCart} product={item} />
            ))}
          </section>

          
          <section className=" no-scrollbar flex-[1] md:basis-[30%] lg:flex-[0.7] bg-gray-700 text-white  flex  flex-col  flex-start rounded max-h-[450px] overflow-auto  ">
            <h1 className="px-4 py-2 font-bold text-white  mb-1">
              Shopping Cart
            </h1>
            <div className="bg-gray-600 w-full h-px "></div>
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateCart={updateCart}
              totalAmount={totalAmount}
            />
           { totalAmount >0 && <div className="  sticky  bottom-0 right-0 left-0  text-center bg-amber-50 text-black  font-bold px-2 w-full py-2 rounded mr-0">
              <h1>Total - ${totalAmount}</h1>
            </div>}
           {cart.length > 0 ?  <div className="w-full bg-green-400 rounded py-2 mt-3 font-bold text-black text-center  cursor-pointer flex items-center justify-center gap-2">
              <div>
                <IoBagCheckOutline size={20} color="white" />
              </div>
              <div className="text-white font">Proceed to Checkout</div>
            </div>
           : null  
          }
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;
