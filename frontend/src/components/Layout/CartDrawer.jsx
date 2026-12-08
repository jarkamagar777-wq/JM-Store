import React, { useState } from 'react'
import { IoMdClose } from 'react-icons/io';
import CartContent from '../Cart/CartContent';

const CartDrawer = ({drawerOpen,toggleCartDrawer}) => {
  return (
    <div className={`top-0 h-full fixed right-0 w-3/4 md:w-[30rem] sm:w-1/2 bg-white shadow-lg transform transition-transform duration-300 z-50 flex flex-col ${drawerOpen ? "translate-x-0": "translate-x-full"}`}>

        {/* close button */}
        <div className="flex p-4 justify-end">
            <button onClick={toggleCartDrawer}>
                <IoMdClose className='h-6 w-6 text-gray-600'/>
            </button>
        </div>

        {/* cart content with scrollable area */}
        <div className='grow p-4 overflow-y-auto '>
          <h2 className='text-xl font-semibold mb-4'>Your Cart</h2>
          <CartContent />
          {/* component for cart contents */}
        </div>
        {/* checkout button fixed at the bottom */}
        <div className='sticky bottom-0 p-4 bg-white'>
          <button className='w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition'>Check Out</button>
          <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>shipping, taxes, and discount calculated at checkout.</p>
        </div>
        
    </div>
  )
}

export default CartDrawer;