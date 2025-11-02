import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { useState } from "react";
import ThreePhoto from "../assets/media/threephones.jpeg";
import phone1 from '../assets/media/A16.webp'
import phone2 from '../assets/media/A16-side-1.webp'
import phone3 from '../assets/media/A16-side-2.webp'
import phone4 from '../assets/media/colorA16.webp'
import phone5 from '../assets/media/A16-battery.webp'
import phone6 from '../assets/media/A16-screen.webp'

export default function ProductSwiper({ images }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  return (
    <div className="product-swiper hidden lg:block">
      {/* Main big Image Swiper */}
      <Swiper
        style={{
          "--swiper-navigation-color": "#e10a0a",
          "--swiper-pagination-color": "#e10a0a",
        }}
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true }}
        thumbs={{ swiper: thumbsSwiper }}
        className="mb-4 rounded-lg overflow-hidden "
      >
        {images.map((src, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={src}
              alt={`product-${idx}`}
              className="w-full h-full object-cover cursor-pointer "
            />
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Main big Image Swiper */}
    
      {/* Thumbnails + Trigger Box */}
      <div className="thumb flex items-center gap-2 mt-3  flex-row">
        {/* Thumbnail Swiper */}
          {/* More Images Trigger Box */}
        <div
          className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all "
          onClick={() => setIsModalOpen(true)}
        >
          <span className="absolute inset-0 mb-5 flex items-center justify-center text-[24px] font-semibold text-gray-700">
            ...
          </span>
          <img
            src={ThreePhoto}
            alt="more images"
            className="w-full h-full object-cover opacity-50 blur-xs"
          />
        </div>
        <div className="flex flex-row gap-2 overflow-x-auto">
 <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
      <img
            src={phone1}
            alt="more images"
            className="w-full h-full object-cover"
          />
 </div>
  <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
         <img
            src={phone2}
            alt="more images"
            className="w-full h-full object-cover"
          />
  </div>
   <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
         <img
            src={phone3}
            alt="more images"
            className="w-full h-full object-cover"
          />
   </div>
    <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
           <img
            src={phone4}
            alt="more images"
            className="w-full h-full object-cover"
          />
    </div>
     <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
           <img
            src={phone5}
            alt="more images"
            className="w-full h-full object-cover"
          />
     </div>
      <div className="cursor-pointer border border-gray-300 rounded-md overflow-hidden !w-[60px] !h-[60px] flex-shrink-0 relative hover:shadow-md transition-all ">
             <img
            src={phone5}
            alt="more images"
            className="w-full h-full object-cover"
          />
      </div>
        </div>


      
      </div>

      {/* Modal Gallery */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" dir="rtl">
          <div className="relative bg-white rounded-[16px] shadow-xl w-[90%] max-w-[960px] p-4 mt-[200px]">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-1 right-3 text-gray-600 hover:text-red-500 text-xl font-bold"
            >
              ✕
            </button>

            <Swiper
              initialSlide={slideIndex}
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              className="rounded-lg"
            >
              {images.map((src, idx) => (
                <SwiperSlide key={`modal-${idx}`}>
                  <img
                    src={src}
                    alt={`preview-${idx}`}
                    className="w-full h-[500px] object-contain"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}
