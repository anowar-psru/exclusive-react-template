import { useState } from 'react'
import cart_product_1 from '../../assets/img/cart/cart_product_01.png'
import cart_product_2 from '../../assets/img/cart/cart_product_02.png'
import { MdOutlineKeyboardArrowUp } from "react-icons/md"
import { MdOutlineKeyboardArrowDown } from "react-icons/md"
const Cart = () => {
    const [qty1, setQty1] = useState(1)
    const [qty2, setQty2] = useState(1)
    // Price
    const price1 = 650
    const price2 = 550
    // Quantity Fomate Function
    const formatQty = (qty) => qty < 10 ? `0${qty}` : qty
    return (
        <>
            <section className='py-20'>
                <div className="container">
                    {/* Cart Titel Here */}
                    <div class="grid grid-cols-12 shadow-cart px-10 py-6 mb-10">
                        <div class="col-span-3"><h3 className='text-base leading-6 text-black'>Product</h3></div>
                        <div class="col-span-3 pl-[74px]"><h3 className='text-base leading-6 text-black'>Price</h3></div>
                        <div class="col-span-3 pl-[124px]"><h3 className='text-base leading-6 text-black'>Quantity</h3></div>
                        <div class="col-span-3 text-end"><h3 className='text-base leading-6 text-black'>Subtotal</h3></div>
                    </div>
                    {/* Cart Products Here */}
                    <div class="grid grid-cols-12 shadow-cart px-10 py-6 mb-10">
                        <div class="col-span-3">
                            <div className='flex items-center gap-5'>
                                <img src= {cart_product_1} alt="" />
                                <h3 className='text-base leading-6 text-black'>LCD Monitor</h3>
                            </div>
                        </div>
                        <div class="col-span-3 pl-[74px]"><span className='text-base leading-6 text-black'>$650</span></div>
                        <div class="col-span-3 pl-[124px]">
                            <div className='w-20 border border-[rgba(0,0,0,0.3)] flex items-center justify-center gap-2 py-1 rounded'>
                                <div><span className='text-base leading-6 text-black'>{formatQty(qty1)}</span></div>
                                <div className='flex flex-col gap-2'>
                                    <MdOutlineKeyboardArrowUp onClick={() => setQty1(qty1 + 1)} className='cursor-pointer' />
                                    <MdOutlineKeyboardArrowDown onClick={() => (qty1 > 1) && setQty1(qty1 - 1 )} className='cursor-pointer' />
                                </div> 
                            </div>

                        </div>
                        <div class="col-span-3 text-end"><span className='text-base leading-6 text-black'>{price1 * qty1}</span></div>
                    </div>
                    {/* Cart Products Here */}
                    <div class="grid grid-cols-12 shadow-cart px-10 py-6">
                        <div class="col-span-3">
                            <div className='flex items-center gap-5'>
                                <img src= {cart_product_2} alt="" />
                                <h3 className='text-base leading-6 text-black'>H1 Gamepad</h3>
                            </div>
                        </div>
                        <div class="col-span-3 pl-[74px]"><span className='text-base leading-6 text-black'>${price2}</span></div>
                        <div class="col-span-3 pl-[124px]">
                            <div className='w-20 border border-[rgba(0,0,0,0.3)] flex items-center justify-center gap-2 py-1 rounded'>
                                <div><span className='text-base leading-6 text-black'>{formatQty(qty2)}</span></div>
                                <div className='flex flex-col gap-2'>
                                    <MdOutlineKeyboardArrowUp onClick={() => setQty2(qty2 + 1)} className='cursor-pointer' />
                                    <MdOutlineKeyboardArrowDown onClick={() => (qty2 > 1 && setQty2(qty2 - 1))} className='cursor-pointer' />
                                </div> 
                            </div>

                        </div>
                        <div class="col-span-3 text-end"><span className='text-base leading-6 text-black'>${price2 * qty2}</span></div>
                    </div>
                    {/* Button Here */}
                    <div className='mt-10 flex items-center justify-between'>
                        {/* Return to shop button */}
                        <div>
                            <a className='text-base  leading-6 font-medium border border-black text-black px-12 py-4 rounded relative z-1 before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-[#DB4444] before:rounded before:-z-10 hover:text-white transition duration-300 hover:before:w-full hover:before:transition-all hover:before:duration-300' href="#">Return To Shop</a>
                        </div>
                        {/* Update Cart button */}
                        <div>
                            <a className='text-base  leading-6 font-medium border border-black text-black px-12 py-4 rounded relative z-1 before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-[#DB4444] before:rounded before:-z-10 hover:text-white transition duration-300 hover:before:w-full hover:before:transition-all hover:before:duration-300' href="#">Update Cart</a>
                        </div>
                    </div>
                    {/* Cart Total Here */}
                    <div className='container flex justify-end mt-28'>
                        <div className='w-[470px] px-6 py-8 border border-black cart-box'>
                            <h3 className='text-xl leading-7 text-black font-medium mb-6'>Cart Total</h3>
                            <div className='flex justify-between border-b border-b-[rgba(0,0,0,0.40)] pb-4'>
                                <p className='text-base leading-6 text-black'>Subtotal:</p>
                                <span className='text-base leading-6 text-black'>$1750</span>
                            </div>
                            <div className='flex justify-between border-b border-b-[rgba(0,0,0,0.40)] pb-4 mt-4'>
                                <p className='text-base leading-6 text-black'>Shipping:</p>
                                <span className='text-base leading-6 text-black'>Free</span>
                            </div>
                            <div className='flex justify-between mt-4'>
                                <p className='text-base leading-6 text-black'>Total:</p>
                                <span className='text-base leading-6 text-black'>$1750</span>
                            </div>
                            {/* Cart utton */}
                            <div className='mt-4'>
                                <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300' href="#">Procees to checkout</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Cart