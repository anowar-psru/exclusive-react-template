const Error = () => {
  return (
    <>
        <section className='pt-[241px] pb-35'>
            <div className="container">
                <div className='mx-auto text-center'>
                    <h2 className='text-[110px] leading-[115px] text-black font-inter font-semibold'>404 Not Found</h2>
                    <p className='text-base leading-6 text-black mt-10 mb-20'>Your visited page not found. You may go home page.</p>
                    {/* Button Here */}
                    <div className='my-4'>
                        <a className='text-base font-medium  hover:before:w-full leading-6 text-[#FAFAFA] z-1 bg-[#DB4444] py-4 px-12 rounded relative before:absolute before:left-0 before:top-0 before:bottom-0 before:right-0 before:w-0 before:bg-black before:rounded before:-z-10 hover:before:transition-all hover:before:duration-300' href="#">Back to home page</a>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Error