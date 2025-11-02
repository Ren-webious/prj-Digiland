import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import SwiperPic from '../../assets/media/mobswiper.jpg';
import SwiperPic2 from '../../assets/media/jblbanner.jpg';
import SwiperPic3 from '../../assets/media/wachbanner.webp';
import SwiperPic4 from '../../assets/media/bitbanner.webp';
import SwiperPic5 from '../../assets/media/airbanner.jpg';

export default function SwiperMobile() {
  const slides = [
    { id: 1, img: SwiperPic },
    { id: 2, img: SwiperPic2 },
    { id: 3, img: SwiperPic3 },
    { id: 4, img: SwiperPic4 },
    { id: 5, img: SwiperPic5 },
  ];

  return (
    <div dir="rtl" className="w-full lg:hidden visible">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        spaceBetween={0}
        slidesPerView={1}
        loop
        className="rounded-md overflow-hidden mt-18"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <a href="pointed"> 
              <img
              src={slide.img}
              alt={`slide-${slide.id}`}
              className="w-full h-[380px] sm:h-[820px] object-cover"
            />
            </a>
           
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

