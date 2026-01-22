import React from 'react'
import { FaShoppingCart } from "react-icons/fa";

const  Card = ({addToCart,product})  => {
  return (
        <div className="bg-gray-700 w-full h-50   md:max-w-45.5  flex flex-col gap-y-2 rounded relative  ">
                 <h1 className="text-white font-bold wrap-break-word text-center mt-16">
                   {product?.name}
                 </h1>
                 <h1 className="text-blue-700  font-bold  text-center">$99</h1>
                 <button
                  onClick={()=>addToCart(product)}
                   className="bg-blue-700 rounded px-3 py-2 cursor-pointer gap-2 
                  absolute bottom-0 right-0 left-0 flex items-center justify-center
                 "
                 >
                   <div>
                     <FaShoppingCart color="white " />
                   </div>
                   <div>Add to Cart</div>
                 </button>
         </div>
  )
}

export default Card
