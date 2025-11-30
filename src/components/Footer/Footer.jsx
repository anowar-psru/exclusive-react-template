import qr_code from '../../assets/img/footer/Qrcode 1.png'
import google_play from '../../assets/img/footer/google-play-store.png'
import app_store from '../../assets/img/footer/appstore.png'
import { FaFacebookF } from "react-icons/fa"
import { FaTwitter } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaLinkedinIn } from "react-icons/fa"
import { FaRegCopyright } from "react-icons/fa6"
import { Link } from 'react-router'
const Footer = () => {
    return (
        <>
            <footer className='bg-black pt-20'>
                <div className="container">
                    <div className='grid grid-cols-2 md:grid-cols-3 gap-5 lg:flex justify-between pb-25'>
                        {/* Footer Logo Area */}
                        <div className='flex flex-col gap-6 w-full lg:w-[206px]'>
                            <a className='text-2xl leading-6 font-bold font-inter text-[#FAFAFA]' href="#">Exclusive</a>
                            <a className='text-xl leading-7 font-medium text-[#FAFAFA]' href="#">Subscibe</a>
                            <a className='text-base leading-6 text-[#FAFAFA]' href="#">Get 10% off your first order</a>
                        </div>
                        {/* Footer Support Area */}
                        <div className='flex flex-col w-full lg:w-[175px]'>
                            <h3 className='text-xl leading-7 font-medium text-[#FAFAFA] pb-6'>Support</h3>
                            <p className='text-base leading-6 text-[#FAFAFA] mb-4 '>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</p>
                            <a className='text-sm sm:text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="mailto:exclusive@gmail.com">exclusive@gmail.com</a>
                            <a className='text-base leading-6 text-[#FAFAFA] hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="tel:+88015888889999">+88015-88888-9999</a>
                        </div>
                        {/* Footer ACcount Area */}
                        <div className='flex flex-col w-full lg:w-[129px]'>
                            <h3 className='text-xl leading-7 font-medium text-[#FAFAFA] pb-6'>Account</h3>
                            <Link to="account" className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300'>My Account</Link>
                            <Link to="signup" className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300'>Login / Register</Link>
                            <Link to="cart" className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="#">Cart</Link>
                            <Link to="wishlist" className='text-base leading-6 text-[#FAFAFA]  hover:text-[#DB4444] hover:ml-1 transition-all duration-300'>Wishlist</Link>
                        </div>
                        {/* Footer Quick Link Area */}
                        <div className='flex flex-col w-full lg:w-[115px]'>
                            <h3 className='text-xl leading-7 font-medium text-[#FAFAFA] pb-6'>Quick Link</h3>
                            <a className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="#">Privacy Policy</a>
                            <a className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="#">Terms Of Use</a>
                            <a className='text-base leading-6 text-[#FAFAFA] mb-4 hover:text-[#DB4444] hover:ml-1 transition-all duration-300' href="#">FAQ</a>
                            <Link to="signup" className='text-base leading-6 text-[#FAFAFA]  hover:text-[#DB4444] hover:ml-1 transition-all duration-300'>Contact</Link>
                        </div>
                        {/* Footer Download App Area */}
                        <div className='flex flex-col w-full lg:w-[198px]'>
                            <h3 className='text-xl leading-7 font-medium text-[#FAFAFA] pb-6'>Download App</h3>
                            <div className='flex items-center gap-2.5'>
                                <div><img src= {qr_code} alt="" /></div>
                                <div className='flex flex-col gap-2'>
                                    <div><img src= {google_play} alt="" /></div>
                                    <div><img src= {app_store} alt="" /></div>
                                </div>
                            </div>
                            <div className='flex mt-6'>
                                <a className='w-10 h-10 bg-transparent flex items-center justify-center rounded-full hover:bg-[#DB4444] transition-all duration-300' href="#"><FaFacebookF className='text-white' /></a>
                                <a className='w-10 h-10 bg-transparent flex items-center justify-center rounded-full hover:bg-[#DB4444] transition-all duration-300' href="#"><FaTwitter className='text-white' /></a>
                                <a className='w-10 h-10 bg-transparent flex items-center justify-center rounded-full hover:bg-[#DB4444] transition-all duration-300' href="#"><FaInstagram className='text-white' /></a>
                                <a className='w-10 h-10 bg-transparent flex items-center justify-center rounded-full hover:bg-[#DB4444] transition-all duration-300' href="#"><FaLinkedinIn className='text-white' /></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='border-t border-t-[rgba(255,255,255,0.30)]'>
                    <div className="container">
                        <p className='text-[rgba(255,255,255,0.40)] flex items-center gap-1 justify-center py-5'><FaRegCopyright /> Copyright Rimel 2022. All right reserved</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer