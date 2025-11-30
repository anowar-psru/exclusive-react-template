import product_1 from '../../assets/img/explore_products/product_1.png'
import product_2 from '../../assets/img/explore_products/product_2.png'
import product_3 from '../../assets/img/explore_products/product_3.png'
import product_4 from '../../assets/img/explore_products/product_4.png'
import product_5 from '../../assets/img/explore_products/product_5.png'
import product_6 from '../../assets/img/explore_products/product_6.png'
import product_7 from '../../assets/img/explore_products/product_7.png'
import product_8 from '../../assets/img/explore_products/product_8.png'
import { FaStar } from "react-icons/fa"
const products = [
    {
        id: 1,
        product_img: product_1,
        title: 'Breed Dry Dog Food',
        price: '$100',
        review: '(35)'
    },
    {
        id: 2,
        product_img: product_2,
        title: 'CANON EOS DSLR Camera',
        price: '$360',
        review: '(95)'
    },
    {
        id: 3,
        product_img: product_3,
        title: 'ASUS FHD Gaming Laptop',
        price: '$700',
        review: '(325)'
    },
    {
        id: 4,
        product_img: product_4,
        title: 'Curology Product Set',
        price: '$500',
        review: '(145)'
    },
    {
        id: 5,
        product_img: product_5,
        title: 'Kids Electric Car',
        price: '$960',
        review: '(65)'
    },
    {
        id: 6,
        product_img: product_6,
        title: 'Jr. Zoom Soccer Cleats',
        price: '$1160',
        review: '(35)'
    },
    {
        id: 7,
        product_img: product_7,
        title: 'GP11 Shooter USB Gamepad',
        price: '$660',
        review: '(65)'
    },
    {
        id: 8,
        product_img: product_8,
        title: 'Quilted Satin Jacket',
        price: '$660',
        review: '(55)'
    },
]
const Explore = () => {
    return (
        <>
            <section className='pt-16 pb-20'>
                <div className="container">
                    <h2 className='text-4xl leading-12 text-black text-center font-inter font-semibold pb-22'>Explore Our Products</h2>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5'>
                        {
                            products.map((product) => {
                                return(
                                    <div key={product.id}>
                                        <div className='bg-[#F5F5F5] p-12 rounded relative'>
                                            <img className='mx-auto' src= {product.product_img} alt="" />
                                        </div>
                                        <div className='py-4'>
                                            <h3 className='text-base leading-6 text-black font-medium'> {product.title} </h3>
                                            <div className='flex items-center gap-3 py-2'>
                                                <div><span className='text-[#DB4444] text-base font-medium leading-6 '> {product.price} </span></div>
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
                                    </div>
                                )
                            })
                        }
                    </div>
                    {/* View All Button */}
                    <div className='flex justify-center mt-15'>
                        <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300' href="#">View All Products</a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Explore