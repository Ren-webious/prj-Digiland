import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import SwiperPic from '../assets/media/bigswiper.webp';
import SwiperPic2 from '../assets/media/big2.jpg';
import SwiperPic3 from '../assets/media/big3.webp';
import SwiperPic4 from '../assets/media/big4.webp';

export default function BigSwiper() {
  const slides = [
    { id: 1, img: SwiperPic },
    { id: 2, img: SwiperPic2 },
    { id: 3, img: SwiperPic3 },
    { id: 3, img: SwiperPic4 },
  ];

  return (
    <div dir="rtl" className="w-full hidden lg:block mt-48 ">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        spaceBetween={0}
        slidesPerView={1}
        loop
        className="rounded-md overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <a href="" className='pointed'>
            <img
              src={slide.img}
              alt={`slide-${slide.id}`}
              className="w-full h-[380px] sm:h-[420px] object-cover"
            />
            </a>
          </SwiperSlide>

          
        ))}
      </Swiper>
    </div>
  );
}
