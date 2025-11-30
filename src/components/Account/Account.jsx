import React from 'react'

const Account = () => {
    return (
        <>
            <section className='pt-20 pb-35'>
                <div className="container">
                    <p className='text-sm leading-[21px] text-black text-end'>Welcome! <span className='text-[#DB4444]'>Md Rimel</span></p>
                    <div className='flex justify-between gap-33 mt-20'>
                        <div className='flex flex-col gap-3 w-[170px]'>
                            <a className='text-base leading-6 text-black font-medium' href="#">My Account</a>
                            <a className='text-base leading-6 text-black font-medium' href="#">My Orders</a>
                            <a className='text-base leading-6 text-black font-medium' href="#">My WishList</a>
                        </div>
                        <div className=' py-10 px-20 shadow-cart w-[1000px]'>
                            <h3 className='text-[#DB4444] text-xl leading-7 font-medium mb-4'>Edit Your Profile</h3>
                            <form>
                                <div className='flex gap-[50px]'>
                                    <div className='w-[50%]'>
                                        <label className='text-base leading-6 text-black'>First Name</label>
                                        <input type="text" name='text' placeholder='Md' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-2' />
                                    </div>
                                    <div className='w-[50%]'>
                                        <label className='text-base leading-6 text-black'>Last Name</label>
                                        <input type="text" name='text' placeholder='Rimel' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-2' />
                                    </div>
                                </div>
                                {/* email and address here */}
                                <div className='flex gap-[50px] mt-6'>
                                    <div className='w-[50%]'>
                                        <label className='text-base leading-6 text-black'>Email</label>
                                        <input type="email" name='email' placeholder='rimel1111@gmail.com' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-2' />
                                    </div>
                                    <div className='w-[50%]'>
                                        <label className='text-base leading-6 text-black'>Address</label>
                                        <input type="text" name='text' placeholder='Kingston, 5236, United State' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-2' />
                                    </div>
                                </div>
                                {/* password here */}
                                <div className='w-full mt-6'>
                                    <label className='text-base leading-6 text-black'>Password Changes</label>
                                    <input type="password" name='password' placeholder='Current Passwod' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-4' />
                                    <input type="password" name='password' placeholder='New Passwod' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-4' />
                                    <input type="password" name='password' placeholder='Confirm New Passwod' className='w-full bg-[#F5F5F5] outline-0 rounded py-[13px] px-4  mt-4' />
                                </div>
                                {/* Account Button Here */}
                                <div className='flex items-center justify-end gap-8 mt-10'>
                                    <div><a className='text-base leading-6 text-black' href="#">Cancel</a></div>
                                    <div>
                                        <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300' href="#">Procees to checkout</a>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Account