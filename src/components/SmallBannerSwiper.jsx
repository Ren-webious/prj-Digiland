import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// Replace these with your real image paths
import img1 from '../assets/mobile_banner1.jpg';
import img2 from '../assets/mobile_banner2.jpg';
import img3 from '../assets/mobile_banner3.jpg';

export default function SmallBannerSwiper() {
  return (
    <div className="block sm:hidden"> {/* shows only on <640px */}
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500 }}
        loop={true}
        className="w-full h-[180px] rounded-lg overflow-hidden"
      >
        {[img1, img2, img3].map((pic, index) => (
          <SwiperSlide key={index}>
            <img
              src={pic}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
