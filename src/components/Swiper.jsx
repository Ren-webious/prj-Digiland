// src/components/Swiper.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import SwiperPic from '../assets/media/img1.png';
import SwiperPic2 from '../assets/media/smallswip3.webp';
import SwiperPic3 from '../assets/media/img3.jpg';
import SwiperPic4 from '../assets/media/pic4.jpg';
import SwiperPic5 from '../assets/media/img5.png';
import SwiperPic6 from '../assets/media/img6.png';
import SwiperPic7 from '../assets/media/img7.jpg';


const BannerSwiper = () => {
  return (
      false && (
     <div className=''>
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 4000 }}
      loop={true}
      className=" w-full h-[300px] md:h-[400px] rounded-xl lg:mt-45 sm:mt-30 "
    >

   {/* slide-1 */}
        
    <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-[#cbb6b5] text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
          <div className="">
            <div className="   rounded-xl  text-center text-base md:text-lg">
               <img className=" scale-110 rounded-xl 
             text-center text-base   ml-24" 
            src={SwiperPic}
            />
            </div>
          </div>
        </div>
      </SwiperSlide>


   {/* slide-2 */}
            <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-gradient-to-r from-black to-[#0b0a01] text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
          <div className="">
            <div className="   rounded-xl shadow-lg text-center text-base md:text-lg">
               <img className="text-black px-4 py-3 rounded-xl 
            shadow-lg text-center text-base md:text-lg  ml-24" 
            src={SwiperPic2}
            />
            </div>
          </div>
        </div>
      </SwiperSlide>

  {/* slide-3 */}

    <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-[#000e71]  text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
        <div className="w-full  flex justify-center ">
  <img
    src={SwiperPic3}
    alt="Banner"
    className=" ml-60 h-auto object-contain"
  />
</div>

        </div>
      </SwiperSlide>




   {/* slide-4 */}
      <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-[#b60030] text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
              <div className="w-full  flex justify-center ">
  <img
    src={SwiperPic4}
    alt="Banner"
    className=" ml-60 h-auto object-contain"
  />
</div>
        </div>
      </SwiperSlide>
      
      
      
      {/* slide-5 */}



      
    <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-red-900 text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
          <div className="">
            <div className="   rounded-xl  text-center text-base md:text-lg">
               <img className=" scale-110 rounded-xl 
             text-center text-base   ml-24" 
            src={SwiperPic5}
            />
            </div>
          </div>
        </div>
      </SwiperSlide>


  {/* slide-6 */}


                  <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-[#e1e3e1] text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
          <div className="">
            <div className="   rounded-xl  text-center text-base md:text-lg">
               <img className=" scale-115    rounded-xl 
             text-center text-base   ml-24" 
            src={SwiperPic6}
            />
            </div>
          </div>
        </div>
      </SwiperSlide>



  {/* slide-7 */}



    <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-between h-full px-6 md:px-20 py-10 bg-[#ddb790] text-white rounded-xl">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">آخر هفته‌های زمستون</h2>
            <p className="text-xl font-semibold mb-6">پر از جایزه‌ستا!</p>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-full text-lg">
              خرید
            </button>
          </div>
          <div className="">
            <div className="   rounded-xl  text-center text-base md:text-lg">
               <img className="  rounded-xl 
             text-center text-base   ml-24" 
            src={SwiperPic7}
            />
            </div>
          </div>
        </div>
      </SwiperSlide>

    </Swiper>
    </div>
      )
  );
};

export default BannerSwiper;
