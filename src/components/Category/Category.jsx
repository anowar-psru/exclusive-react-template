import category_icon_1 from '../../assets/img/category_products/Category-CellPhone.png'
import category_icon_2 from '../../assets/img/category_products/Category-Computer.png'
import category_icon_3 from '../../assets/img/category_products/Category-SmartWatch.png'
import category_icon_4 from '../../assets/img/category_products/Category-Camera.png'
import category_icon_5 from '../../assets/img/category_products/Category-Headphone.png'
import category_icon_6 from '../../assets/img/category_products/Category-Gamepad.png'
const Category = () => {
    const categories = [
        {
            id: 1,
            category_icon: category_icon_1,
            title: 'Phones'
        },
        {
            id: 2,
            category_icon: category_icon_2,
            title: 'Computers'
        },
        {
            id: 3,
            category_icon: category_icon_3,
            title: 'SmartWatch'
        },
        {
            id: 4,
            category_icon: category_icon_4,
            title: 'Camera'
        },
        {
            id: 5,
            category_icon: category_icon_5,
            title: 'HeadPhones'
        },
        {
            id: 6,
            category_icon: category_icon_6,
            title: 'Gaming'
        },
    ]
    return (
        <>
            <section className='pb-[70px]'>
                <div className="container border-b border-b-[rgba(0,0,0,0.30)]">
                    <h2 className='text-4xl leading-12 text-black font-inter font-semibold pb-15'>Browse By Category</h2>
                    <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-7.5 pb-[130px]'>
                        {
                            categories.map((category) =>{
                                return(
                                    <div className='border border-[rgba(0,0,0,0.30)] rounded text-center pt-8 pb-4 cursor-pointer hover:shadow-2xl'>
                                        <img className='mx-auto pb-4' src= {category.category_icon} alt="" />
                                        <p>{category.title}</p>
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

export default Category