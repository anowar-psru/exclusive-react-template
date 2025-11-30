import product_thumb_1 from '../../assets/img/product_details/product_thumb_1.png'
import product_thumb_2 from '../../assets/img/product_details/product_thumb_2.png'
import product_thumb_3 from '../../assets/img/product_details/product_thumb_3.png'
import product_img_1 from '../../assets/img/product_details/product_img_1.png'
import keyword_icon from '../../assets/img/product_details/icon.png'
import product_1 from '../../assets/img/new_arrival/new_product_1.png'
import product_2 from '../../assets/img/new_arrival/new_product_2.png'
import product_3 from '../../assets/img/new_arrival/new_product_3.png'
import product_4 from '../../assets/img/new_arrival/new_product_4.png'
import { GoHeart } from "react-icons/go"
import { FaStar } from "react-icons/fa"
import { useState } from 'react'
import { Link } from 'react-router'
const products = [
    {
        id: 1,
        product_img: product_1,
        discount: '-40%',
        title: 'HAVIT HV-G92 Gamepad',
        price: '$120',
        old_price: '$160',
        review: '(88)'
    },
    {
        id: 2,
        product_img: product_2,
        discount: '-35%',
        title: 'AK-900 Wired Keyboard',
        price: '$960',
        old_price: '$1160',
        review: '(75)'
    },
    {
        id: 3,
        product_img: product_3,
        discount: '-30%',
        title: 'IPS LCD Gaming Monitor',
        price: '$370',
        old_price: '$400',
        review: '(99)'
    },
    {
        id: 4,
        product_img: product_4,
        discount: '-25%',
        title: 'S-Series Comfort Chair ',
        price: '$375',
        old_price: '$400',
        review: '(99)'
    },
]



const ProductDetails = () => {
    const [color, setColor] = useState(null)
    const [size, setSize] = useState(null)
    const [count, setCount] = useState(1)
    const increment = () => {
        setCount(count + 1)
    }
    const decrement = () => {
        if(count > 1) {
            setCount(count - 1)
        }
    }
    return (
        <>
            <section className='pt-[109px] pb-[58px]'>
                <div className="container">
                    <div className='flex'>
                        <div className='w-[15%] flex flex-col gap-4'>
                            <img className='cursor-pointer' src= {product_thumb_1} alt="" />
                            <img className='cursor-pointer' src= {product_thumb_2} alt="" />
                            <img className='cursor-pointer' src= {product_thumb_3} alt="" />
                        </div>
                        <div className='w-[45%] ml-7.5 mr-17'>
                            <img src= {product_img_1} alt="" />
                        </div>
                        <div className='w-[40%]'>
                            {/* Product Title Here */}
                            <h2 className='text-2xl leading-6 font-semibold font-inter text-black'>Havic HV G-92 Gamepad</h2>
                            {/* Product Reviews Here */}
                            <div className='flex items-center gap-2 my-4'>
                                <div className='flex items-center gap-px'>
                                    <FaStar className='text-[#FFAD33] text-xl' />
                                    <FaStar className='text-[#FFAD33] text-xl' />
                                    <FaStar className='text-[#FFAD33] text-xl' />
                                    <FaStar className='text-[#FFAD33] text-xl' />
                                    <FaStar className='text-[rgba(0,0,0,0.25)] text-xl' />
                                </div>
                                <div>
                                    <p className='text-sm leading-[21px] text-black'>(150 Reviews)</p>
                                </div>
                            </div>
                            {/* Product Price Here */}
                            <span className='text-2xl text-black leading-6 font-inter'>$192.00</span>
                            <p className='text-sm leading-[21px] text-black pt-6 '>PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.</p>
                            <span className='border-b border-b-[rgba(0,0,0,0.5)] w-full h-px inline-block'></span>
                            {/* Product Color Here */}
                            <div className='flex items-center gap-6 mt-6'>
                                <div>
                                    <p className='text-base text-black leading-6 font-medium'>Colours:</p>
                                </div>
                                <div className='flex items-center gap-3'>
                                    <div onClick={() => setColor('blue')} className={`cursor-pointer 
                                        ${color === 'blue' ? 'ring-3 ring-offset-4 w-4 h-4 bg-[#A0BCE0] rounded-full ring-black' : 'w-5 h-5 bg-[#A0BCE0] rounded-full'}`}>
                                    </div>
                                    <div onClick={() => setColor('red')} className={`cursor-pointer 
                                        ${color === 'red' ? 'ring-3 ring-offset-4 w-4 h-4 bg-[#E07575] rounded-full ring-black' : 'w-5 h-5 bg-[#E07575] rounded-full'}`}>
                                    </div>
                                </div>
                            </div>
                            {/* Product Size Here */}
                            <div className='flex items-center gap-6 mt-6'>
                                <div><p className='text-black text-base font-inter leading-6 font-medium'>Size:</p></div>
                                <div className='flex items-center gap-4'>
                                    <div onClick={() => setSize('xs')} className={`flex items-center justify-center cursor-pointer ${size === 'xs' ? 'bg-[#DB4444] rounded w-8 h-8' : 'w-8 h-8 border border-[rgba(0,0,0,0.5)] rounded'}`}>
                                        <p className={`text-base font-inter leading-6 font-medium ${size === 'xs' ? 'text-white' : 'text-black'}`}>XS</p>
                                    </div>
                                    <div onClick={() => setSize('s')} className={`flex items-center justify-center cursor-pointer ${size === 's' ? 'bg-[#DB4444] rounded w-8 h-8' : 'w-8 h-8 border border-[rgba(0,0,0,0.5)] rounded'}`}>
                                        <p className={`text-base font-inter leading-6 font-medium ${size === 's' ? 'text-white' : 'text-black'}`}>S</p>
                                    </div>
                                    <div onClick={() => setSize('m')} className={`flex items-center justify-center cursor-pointer ${size === 'm' ? 'bg-[#DB4444] rounded w-8 h-8' : 'w-8 h-8 border border-[rgba(0,0,0,0.5)] rounded'}`}>
                                        <p className={`text-base font-inter leading-6 font-medium ${size === 'm' ? 'text-white' : 'text-black'}`}>M</p>
                                    </div>
                                    <div onClick={() => setSize('l')} className={`flex items-center justify-center cursor-pointer ${size === 'l' ? 'bg-[#DB4444] rounded w-8 h-8' : 'w-8 h-8 border border-[rgba(0,0,0,0.5)] rounded'}`}>
                                        <p className={`text-base font-inter leading-6 font-medium ${size === 'l' ? 'text-white' : 'text-black'}`}>L</p>
                                    </div>
                                    <div onClick={() => setSize('xl')} className={`flex items-center justify-center cursor-pointer ${size === 'xl' ? 'bg-[#DB4444] rounded w-8 h-8' : 'w-8 h-8 border border-[rgba(0,0,0,0.5)] rounded'}`}>
                                        <p className={`text-base font-inter leading-6 font-medium ${size === 'xl' ? 'text-white' : 'text-black'}`}>XL</p>
                                    </div>
                                </div>
                            </div>
                            {/* Add to Cart Button Here */}
                            <div className='mt-6 flex items-center'>
                                {/* Quantity Here */}
                                <div className='flex mr-4'>
                                    <div onClick={decrement} className='w-10 h-11 border border-[rgba(0,0,0,0.50)] border-r-0 rounded flex items-center justify-center text-base cursor-pointer hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300'>-</div>
                                    <div className='w-20 h-11 border border-[rgba(0,0,0,0.50)] flex items-center justify-center text-base cursor-pointer -ml-px'>{count}</div>
                                      <div onClick={increment} className='w-10 h-11 border border-[rgba(0,0,0,0.50)] rounded flex items-center justify-center text-base cursor-pointer -ml-px  hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] transition-all duration-300'>+</div>
                                </div>
                                {/* Add Cart Button Here */}
                                <div className='mr-3'>
                                    <Link to="/cart" className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-2.5 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300'>Add Cart</Link>
                                </div>
                                {/* Wishlist Here */}
                                <div className='w-10 h-10 border border-[rgba(0,0,0,0.5)] rounded flex items-center justify-center hover:bg-[#DB4444] hover:border-[#DB4444] transition-all duration-300 text-black hover:text-white cursor-pointer'>
                                    <Link to="/wishlist"><GoHeart className='text-xl' /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Product name and Detail */}
                    <div className='w-full md:w-[65%] pt-23'>
                        <h2 className='text-4xl leading-10 font-semibold text-[#111827]'>Havic HV G-92 Gamepad</h2>
                        <p className='text-[#4B5563] text-base leading-6 pt-4'>The St. Louis Meramec Canoe Company was founded by Alfred Wickett in 1922. Wickett had previously worked for the Old Town Canoe Co from 1900 to 1914. Manufacturing of the classic wooden canoes in Valley Park, Missouri ceased in 1978.</p>
                    </div>
                    {/* Feature Text Here */}
                    <div className='w-full md:w-[65%] pt-10'>
                        <h2 className='text-2xl leading-8 font-semibold text-[#111827]'>Features</h2>
                        <p className='text-[#4B5563] text-base leading-6 pt-4'>The St. Louis Meramec Canoe Company was founded by Alfred Wickett in 1922. Wickett had previously worked for the Old Town Canoe Co from 1900 to 1914. Manufacturing of the classic wooden canoes in Valley Park, Missouri ceased in 1978.</p>
                    </div>
                    {/* Keywords Text Here */}
                    <div className='w-full md:w-[65%] pt-10'>
                        <h2 className='text-2xl leading-8 font-semibold text-[#111827]'>Keywords</h2>
                        <div className='flex items-center gap-2 mt-4'>
                            <Link to= "#" className='text-[14px] leading-4 text-[#4B5563] flex items-center justify-center gap-1 border border-[#E5E7EB] rounded-full py-3 px-4 cursor-pointer'> <img src= {keyword_icon} alt="" /> men's fashion</Link>
                            <Link to= "#" className='text-[14px] leading-4 text-[#4B5563] flex items-center justify-center gap-1 border border-[#E5E7EB] rounded-full py-3 px-4 cursor-pointer'> <img src= {keyword_icon} alt="" /> winter hat</Link>
                            <Link to= "#" className='text-[14px] leading-4 text-[#4B5563] flex items-center justify-center gap-1 border border-[#E5E7EB] rounded-full py-3 px-4 cursor-pointer'> <img src= {keyword_icon} alt="" /> colorful accessory</Link>
                            <Link to= "#" className='text-[14px] leading-4 text-[#4B5563] flex items-center justify-center gap-1 border border-[#E5E7EB] rounded-full py-3 px-4 cursor-pointer'> <img src= {keyword_icon} alt="" /> warm headwear</Link>
                        </div>
                    </div>
                    {/* Product List Here */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5 mt-15'>
                        {
                            products.map((product) => {
                                return(
                                    <div key={product.id}>
                                        <div className='bg-[#F5F5F5] p-12 rounded relative'>
                                            <img className='mx-auto' src= {product.product_img} alt="" />
                                            <span className='text-[12px] text-[#FAFAFA] text-center bg-[#DB4444] py-1 px-3 rounded absolute top-3 left-3'> {product.discount} </span>
                                        </div>
                                        <div className='py-4'>
                                            <h3 className='text-base leading-6 text-black font-medium'> {product.title} </h3>
                                            <div className='flex items-center gap-3 py-2'>
                                                <span className='text-[#DB4444] text-base font-medium leading-6 '> {product.price} </span>
                                                <del className='text-black text-base font-medium leading-6 '> {product.old_price} </del>
                                            </div>
                                            <div className='flex items-center gap-2'>
                                                <div className='flex gap-1'>
                                                    <FaStar className='text-xl text-[#FFAD33]' />
                                                    <FaStar className='text-xl text-[#FFAD33]' />
                                                    <FaStar className='text-xl text-[#FFAD33]' />
                                                    <FaStar className='text-xl text-[#FFAD33]' />
                                                    <FaStar className='text-xl text-[#FFAD33]' />
                                                </div>
                                                <div className='text-sm leading-[21px] font-semibold text-black'> {product.review} </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>

                </div>
            </section>
        </>
    )
}

export default ProductDetails