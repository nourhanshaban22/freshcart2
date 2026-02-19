'use client'
import {Swiper, SwiperSlide} from 'swiper/react'
import {Pagination, Navigation,Autoplay} from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import img from '../../../assets/images/home-slider-1.png'
export default function Slider() {
  return <>
    <section>
     <Swiper
     modules={[Pagination , Navigation , Autoplay]}
     slidesPerView={1}
      loop={true}
      pagination={{clickable:true}}
      navigation={true}
      autoplay={{delay:5000}}
     >
        <SwiperSlide>
            <div className='' style={{backgroundImage: `url('${img.src}')`,
                backgroundPosition:"center",
                backgroundSize: 'cover' }}>
             <div className='overlay py-24 text-white bg-gradient-to-r from-primary-600/90 to-primary-600/20'>
                <div className='container space-y-3'>
                    <h2 className='text-2xl font-bold'>Fresh Product Deliverd <br/> to Your Door </h2>
                    <p className=''> Get 20% off for Your First Order </p>
                    <div className=' flex items-center space-x-3'>
                        <button className='btn px-8 hover:bg-primary-600/80 hover:text-white text-primary-600 bg-white border-2 border-white'>Shop Now</button>
                        <button className='btn px-8 text-white hover:bg-white hover:text-primary-600 bg-transparent border-2  border-white'> View Deals</button>

                        </div>     
                </div>
             </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='' style={{backgroundImage: `url('${img.src}')`,
                backgroundPosition:"center",
                backgroundSize: 'cover' }}>
             <div className='overlay py-24 text-white bg-gradient-to-r from-primary-600/90 to-primary-600/20'>
                <div className='container space-y-3'>
                    <h2 className='text-2xl font-bold'>Premium Quality <br/> Guaranteed </h2>
                    <p className=''> Fresh From fram to Your Table </p>
                    <div className=' flex items-center space-x-3'>
                        <button className='btn px-8 hover:bg-primary-600/80 hover:text-white text-primary-600 bg-white border-2 border-white'>Shop Now</button>
                        <button className='btn px-8 text-white hover:bg-white hover:text-primary-600 bg-transparent border-2  border-white'> Learn More</button>

                        </div>     
                </div>
             </div>
            </div>
        </SwiperSlide>
        <SwiperSlide>
            <div className='' style={{backgroundImage: `url('${img.src}')`,
                backgroundPosition:"center",
                backgroundSize: 'cover' }}>
             <div className='overlay py-24 text-white bg-gradient-to-r from-primary-600/90 to-primary-600/20'>
                <div className='container space-y-3'>
                    <h2 className='text-2xl font-bold'>Fast and Free Delivery </h2>
                    <p className=''> Same Day Delivery Avilabale </p>
                    <div className=' flex items-center space-x-3'>
                        <button className='btn px-8 hover:bg-primary-600/80 hover:text-white text-primary-600 bg-white border-2 border-white'>Order Now</button>
                        <button className='btn px-8 text-white hover:bg-white hover:text-primary-600 bg-transparent border-2  border-white'>Free Delivery</button>

                        </div>     
                </div>
             </div>
            </div>
        </SwiperSlide>
     </Swiper>
    </section>
  </>
}
