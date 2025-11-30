import { FaAngleDown } from "react-icons/fa6"
import { GoHeart } from "react-icons/go"
import { IoCartOutline } from "react-icons/io5"
import { FiUser } from "react-icons/fi"
import { IoSearch } from "react-icons/io5"
import { Link } from "react-router"
const Navbar = () => {
    return (
        <>
            <header>
                <div className="topbar bg-black py-3 hidden lg:block">
                    <div className="container flex items-center text-end">
                        <div className="w-[78%]">
                            <p className="text-[#FAFAFA] text-sm leading-[21px]">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <a className="text-[#FAFAFA] font-semibold font-poppins underline pl-1" href="#"> ShopNow</a></p>
                        </div>
                        <div className="w-[22%] relative">
                            <select className="text-[#FAFAFA] text-sm cursor-pointer appearance-none pr-8 py-2 pl-2 custom-select" name="" id="">
                                <option value="English">English</option>
                                <option value="Bangla">Bangla</option>
                            </select>
                            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2">
                                <FaAngleDown className="text-lg text-[#FAFAFA]" />
                            </span>
                        </div>
                        <div></div>
                    </div>
                </div>
                <div className="navbar pt-10 pb-4 border-b border-b-[rgba(0,0,0,0.30)]">
                    <div className="container">
                        <div className="flex items-center justify-between">
                            <div className="w-full lg:w-[15%] text-2xl leading-6 font-bold font-inter text-black"><Link to="/">Exclusive</Link></div>
                            <div className="main-menu xl:w-[51%] xl:pl-[95px] lg:pr-[130px] hidden lg:block">
                                <ul className="flex items-center gap-10 xl:gap-12">
                                    <li className="group"><Link to="/">Home</Link></li>
                                    <li className="group"><Link to="contact">Contact</Link></li>
                                    <li className="group"><Link to="/">About</Link></li>
                                    <li className="group">
                                        <Link to="signup">Sign Up</Link>
                                    </li>
                                </ul>
                            </div>
                            <div className="w-full lg:w-[34%] hidden md:flex items-center ">
                                <div className="w-[61%] relative">
                                    <input className="text-[12px] bg-[#F5F5F5F5] rounded px-3 xl:px-5 py-2.5 w-full" type="text" name="text" placeholder="What are you looking for?" />
                                    <IoSearch className="text-xl absolute top-2.5 xl:right-5 right-3 cursor-pointer" />
                                </div>
                                <div className="w-[39%] flex items-center gap-4 pl-7">
                                    <div className="w-8 h-8 rounded-full hover:bg-[#DB4444] flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out">
                                        <Link to="Wishlist"><GoHeart className="text-xl text-black hover:text-white" /></Link>
                                    </div>
                                    <div className="w-8 h-8 rounded-full hover:bg-[#DB4444] flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out">
                                        <Link to="cart"><IoCartOutline className="text-xl text-black hover:text-white" /></Link>
                                    </div>
                                    <div className="w-8 h-8 rounded-full hover:bg-[#DB4444] flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out">
                                        <Link to="checkout"><FiUser className="text-xl text-black hover:text-white" /></Link>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Navbar