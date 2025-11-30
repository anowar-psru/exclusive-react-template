import banner_img from '../../assets/img/banner/banner_img_1.jpg'
import apple_icon from '../../assets/img/banner/Apple_gray_logo.png'
import { IoArrowForwardSharp } from "react-icons/io5"
const Banner = () => {
    return (
        <>
            <section>
                <div className="container">
                    <div className="flex flex-col md:flex-row justify-between">
                        <div className="w-full md:w-3/12 lg:w-2/12 flex flex-col gap-4 pt-10 relative lg:before:absolute lg:before:right-[-45px] lg:before:top-0 lg:before:w-px lg:before:h-full lg:before:bg-[rgba(0,0,0,0.30)]">
                            <a className="text-base leading-6 text-black" href="#">Woman’s Fashion</a>
                            <a className="text-base leading-6 text-black" href="#">Men’s Fashion</a>
                            <a className="text-base leading-6 text-black" href="#">Electronics</a>
                            <a className="text-base leading-6 text-black" href="#">Home & Lifestyle</a>
                            <a className="text-base leading-6 text-black" href="#">Medicine</a>
                            <a className="text-base leading-6 text-black" href="#">Sports & Outdoor</a>
                            <a className="text-base leading-6 text-black" href="#">Baby’s & Toys</a>
                            <a className="text-base leading-6 text-black" href="#">Groceries & Pets</a>
                            <a className="text-base leading-6 text-black" href="#">Health & Beauty</a>
                        </div>
                        <div className="w-full md:w-9/12 lg:w-10/12 bg-black lg:ml-[108px] mt-10 pt-5 pl-5 md:pt-20 lg:pt-0 md:pb-6 lg:pb-0 lg:pl-16">
                            <div className='flex flex-col md:flex-row items-center'>
                                <div className="w-full md:w-[44%] xl:pr-20">
                                    <div className='flex items-center gap-6'>
                                        <img src= {apple_icon} alt="" />
                                        <h4 className="text-base text-white leading-6">iPhone 14 Series</h4>
                                    </div>
                                    <h1 className="text-4xl leading-12 sm:text-5xl sm:leading-15 md:text-4xl md:leading-12 text-white font-semibold font-inter py-5">Up to 10%  <br /> off Voucher</h1>
                                    <div className='text-white flex items-center gap-5'>
                                        <a className='text-base font-medium leading-6 relative before:absolute before:left-0 before:right-0 before:bottom-[-5px] before:w-full before:h-px before:bg-white' href="#">Shop Now</a>
                                        <IoArrowForwardSharp className='text-xl' />
                                    </div>
                                </div>
                                <div className="w-full md:w-[56%] pt-10 sm:pt-0">
                                    <img src= {banner_img} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Banner