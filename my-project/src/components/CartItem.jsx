import React from "react";
import { MdDelete } from "react-icons/md";
import { useCart } from "../hooks/useCart";

const CartItem = ({product, removeFromCart, updateCart}) => {
  console.log("product in cart item",product);
  return (
    <div className="w-full">
      <div className="flex items-center justify-between px-4 py-2">
        <div>
          <h1 className="font-semibold text-white text-md">
           {product?.name}
          </h1>
          <h1 className="font-semibold text-blue-700 text-md">{product?.price}</h1>
          <div className="flex justify-between items-center max-w-[120px] gap-3 mt-2">
            <div className="bg-gray-800 text-md flex items-center justify-center text-center w-[35px] h-[35px] rounded-[50%] cursor-pointer font-bold"
             onClick={()=>updateCart(product?.id,product?.quantity+1)}
            >
              +
            </div>
            <div className="text-white font-bold">{product?.quantity}</div>
            <div className="bg-gray-800 text-md flex items-center justify-center text-center w-[35px] h-[35px] rounded-[50%] cursor-pointer font-bold"
               onClick={()=>updateCart(product?.id,product?.quantity-1)}
            >
              -
            </div>
          </div>
        </div>

        <div className="cursor-pointer" onClick={()=> removeFromCart(product?.id)}>
          <MdDelete color="red" size={22} />
        </div>
      </div>
      <div className="bg-gray-600 w-full  flex justify-center items-center h-px px-4 mt-3 "></div>
    </div>
  );
};

export default CartItem;
