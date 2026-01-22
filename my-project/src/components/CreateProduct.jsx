import React from 'react'

const CreateProduct = () => {
  return (
    <div className='p-4 w-full'>
      <h1 className='font-bold text-white text-center mb-6 text-2xl'>Create Product</h1>
      <div className='field-container  flex flex-col  items-center border  h-[450px] bg-gray-700 w-full rounded p-4 gap-4 border-dashed border-gray-500'>
        <input type = "text" placeholder = 'Product Name ' className='w-full  p-3  border border-gray-400 bg-gray-800 rounded-lg'   />
      </div>
    </div>
  )
}

export default CreateProduct
