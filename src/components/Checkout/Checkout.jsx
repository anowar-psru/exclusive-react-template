import product_img_1 from '../../assets/img/checkout/product_1.png'
import product_img_2 from '../../assets/img/checkout/product_2.png'
const Checkout = () => {
    return (
        <>
            <section className='py-35'>
                <div className="container">
                    <h2 className='font-inter text-4xl leading-8 font-medium text-black'>Billing Details</h2>
                    <div className='flex mt-12'>
                        {/* Checkout form here */}
                        <div className='w-full lg:w-[50%] pr-4'>
                            <form className='pr-25'>
                                <div>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>First Name <span className='text-[rgba(219,68,68,0.4)]'>*</span></label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="text" name='text' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Company Name</label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="text" name='text' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Street Address <span className='text-[rgba(219,68,68,0.4)]'>*</span></label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="text" name='text' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Apartment, floor, etc. (optional)</label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="text" name='text' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Town/City <span className='text-[rgba(219,68,68,0.4)]'>*</span></label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="text" name='text' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Phone Number <span className='text-[rgba(219,68,68,0.4)]'>*</span></label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="number" name='number' />
                                </div>
                                <div className='mt-8'>
                                    <label className='text-base leading-6 text-[rgba(0,0,0,0.40)]'>Email Address <span className='text-[rgba(219,68,68,0.4)]'>*</span></label>
                                    <input className='bg-[#f5f5f5] rounded w-full h-[50px] mt-2' type="email" name='email' />
                                </div>
                            </form>
                        </div>
                        <div className='w-full lg:w-[50%] pl-[57px]'>
                            <div className='pr-25'>
                                {/* Checkout Product 01 */}
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-6' >
                                        <img src= {product_img_1} alt="" />
                                        <h3 className='text-base text-black leading-6'>LCD Monitor</h3>
                                    </div>
                                    <div><span className='text-base text-black leading-6'>$650</span></div>
                                </div>
                                {/* Checkout Product 02 */}
                                <div className='flex items-center justify-between mt-8'>
                                    <div className='flex items-center gap-6' >
                                        <img src= {product_img_2} alt="" />
                                        <h3 className='text-base text-black leading-6'>H1 Gamepad</h3>
                                    </div>
                                    <div><span className='text-base text-black leading-6'>$1100</span></div>
                                </div>
                                {/* Checkout product total price here */}
                                <div className='my-8'>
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
                                </div>
                                {/* Checkbox here */}
                                <div className='flex flex-col gap-8'>
                                    {/* Stripe Here */}
                                    <div className='flex items-center gap-4 cursor-pointer'>
                                        <input type="radio" name='payment' class="h-6 w-6 border border-black rounded-full text-black focus:ring-black" />
                                        <span class="text-base leading-6 text-black">Stripe</span>
                                    </div>
                                    {/* Cash on delivery Here */}
                                    <div className='flex items-center gap-4 cursor-pointer'>
                                        <input type="radio" name='payment' checked class="h-6 w-6 border border-black rounded-full text-black" />
                                        <span class="text-base leading-6 text-black">Stripe</span>
                                    </div>
                                </div>
                            </div>
                            {/* Checkout Coupon Here */}
                            <div className='flex items-center gap-4 my-8'>
                                <div className='w-[250px]'>
                                    <input className='text-base text-black leading-6 border py-4 pl-6 outline-0 w-full' type="text" placeholder='Coupon Code' />
                                </div>
                                <div>
                                    <a href="#" className='text-base font-medium hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300'>Apply Coupon</a>
                                </div>
                            </div>
                            {/* Place Order Button Here */}
                            <div>
                                <a href="#" className='text-base font-medium hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300'>Place Order</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Checkout