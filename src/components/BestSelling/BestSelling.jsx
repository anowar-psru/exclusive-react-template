import product_1 from '../../assets/img/best_selling_products/best_selling_p1.png'
import product_2 from '../../assets/img/best_selling_products/best_selling_p2.png'
import product_3 from '../../assets/img/best_selling_products/best_selling_p3.png'
import product_4 from '../../assets/img/best_selling_products/best_selling_p4.png'
import { FaStar } from "react-icons/fa"
const products = [
    {
        id: 1,
        product_img: product_1,
        title: 'The north coat',
        price: '$260',
        old_price: '$360',
        review: '(65)'
    },
    {
        id: 2,
        product_img: product_2,
        title: 'Gucci duffle bag',
        price: '$960',
        old_price: '$1160',
        review: '(65)'
    },
    {
        id: 3,
        product_img: product_3,
        title: 'RGB liquid CPU Cooler',
        price: '$160',
        old_price: '$170',
        review: '(65)'
    },
    {
        id: 4,
        product_img: product_4,
        title: 'Small BookSelf',
        price: '$360',
        review: '(65)'
    },
]
const BestSelling = () => {
    return (
        <>
            <section className=' pb-20'>
                <div className="container">
                    <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-10 sm:gap-0 pb-16'>
                        <div><h2 className='text-4xl leading-12 text-black font-inter font-semibold'>Best Selling Products</h2></div>
                        {/* View All Button */}
                        <div>
                            <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300' href="#">View All</a>
                        </div>
                    </div>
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

export default BestSelling