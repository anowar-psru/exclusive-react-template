import signup_img from '../../assets/img/login/login_img.png'
import google_img from '../../assets/img/login/Icon-Google.png'
import { Link } from 'react-router'
const Signup = () => {
    return (
        <>
            <section className='pt-[107px] pb-[248px]'>
                <div className="container">
                    <div className='flex items-center'>
                        <div className='w-[57%]'>
                            <img src= {signup_img} alt="" />
                        </div>
                        <div className='w-[43%] pl-30'>
                            <form>
                                <h2 className='text-4xl text-black leading-[30px] font-inter font-medium mb-6'>Create an account</h2>
                                <p className='text-base leading-6 text-black'>Enter your details below</p>
                                <div className='mt-12'>
                                    <input type="text" name='text' placeholder='Name' className='text-base leading-6 text-black border-b border-b-[rgba(0,0,0,0.5)] outline-0 w-full pb-2' />
                                    <input type="text" name='text' placeholder='Email or Phone Number' className='text-base leading-6 text-black border-b border-b-[rgba(0,0,0,0.5)] outline-0 w-full pb-2 mt-10' />
                                    <input type="password" name='password' placeholder='Password' className='text-base leading-6 text-black border-b border-b-[rgba(0,0,0,0.5)] outline-0 w-full pb-2 mt-10' />
                                </div>
                                {/* Button Here */}
                                <div className='mt-10 flex items-center justify-center'>
                                    <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300 w-full text-center' href="#">Create Account</a>
                                </div>
                                {/* Sign up with Google button here */}
                                <div className='mt-10 flex items-center justify-center'>
                                    <a className='text-base font-medium text-black  hover:before:w-full leading-6 z-1 border py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:text-white transition duration-300 hover:before:transition-all hover:before:duration-300 w-full text-center flex items-center justify-center gap-4' href="#">
                                        <img src= {google_img} alt="" />
                                        <span>Sign up with Google</span>
                                    </a>
                                </div>
                                {/* Log in here */}
                                <div className='flex items-center justify-center gap-4 mt-8'>
                                    <p>Already have account?</p>
                                    <Link to="login" className='relative before:absolute before:left-0 before:-bottom-1 before:w-0 before:h-0.5 before:bg-black before:rounded-full before:opacity-0 before:invisible hover:before:w-full hover:before:opacity-100 hover:before:visible hover:before:duration-500 hover:before:transition-all'>Log in</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Signup