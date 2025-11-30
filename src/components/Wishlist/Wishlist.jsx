import product_1 from '../../assets/img/wishlist/product_1.png'
import product_2 from '../../assets/img/wishlist/product_2.png'
import product_3 from '../../assets/img/wishlist/product_3.png'
import product_4 from '../../assets/img/wishlist/product_4.png'
import { FaRegTrashCan } from "react-icons/fa6"
const products = [
    {
        id: 1,
        product_img: product_1,
        discount: '-40%',
        title: 'Gucci duffle bag',
        price: '$960',
        old_price: '$1160'
    },
    {
        id: 2,
        product_img: product_2,
        discount: '-35%',
        title: 'RGB liquid CPU Cooler',
        price: '$1960',
    },
    {
        id: 3,
        product_img: product_3,
        discount: '-30%',
        title: 'GP11 Shooter USB Gamepad',
        price: '$550'
    },
    {
        id: 4,
        product_img: product_4,
        discount: '-25%',
        title: 'Quilted Satin Jacket',
        price: '$750'
    },
]
const Wishlist = () => {
    return (
        <>
            <section className='pt-20 pb-25'>
                <div className="container">
                    <h3 className="text-xl leading-[26px] text-black pb-15">Wishlist(4)</h3>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5'>
                        {
                            products.map((product) => {
                                return(
                                    <div key={product.id}>
                                        <div className='bg-[#F5F5F5] p-12 rounded relative'>
                                            <img className='mx-auto' src= {product.product_img} alt="" />
                                            <span className='text-[12px] text-[#FAFAFA] text-center bg-[#DB4444] py-1 px-3 rounded absolute top-3 left-3'> {product.discount} </span>
                                            <span className='text-[12px] text-[#FAFAFA] text-center bg-white w-10 h-10 flex items-center justify-center rounded-full absolute top-3 right-3 cursor-pointer'> <FaRegTrashCan className='text-black text-xl'/> </span>
                                        </div>
                                        <div className='py-4'>
                                            <h3 className='text-base leading-6 text-black font-medium'> {product.title} </h3>
                                            <div className='flex items-center gap-3 py-2'>
                                                <span className='text-[#DB4444] text-base font-medium leading-6 '> {product.price} </span>
                                                <del className='text-black text-base font-medium leading-6 '> {product.old_price} </del>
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

export default Wishlist