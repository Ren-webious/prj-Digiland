// filterpages/SmallSwiper.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

// image assets properly or use public folder
import product1 from '../assets/media/swiper2-1.gif';
import product2 from '../assets/media/swiper2-2.gif';
import product3 from '../assets/media/s2.gif';
import product4 from '../assets/media/swiper2-4.jpeg';
import product5 from '../assets/media/s3.jpeg';
import product6 from '../assets/media/spiker.gif';
import product7 from '../assets/media/s3.gif';
import product8 from '../assets/media/swiper2-7.jpeg';
import product9 from '../assets/media/hard4.jpeg';
import product10 from '../assets/media/honor.webp';
import product11 from '../assets/media/swiper2-10.jpeg';
import left from '../assets/media/arrowLeft.webp';
import right from '../assets/media/arrowRight.webp';
import svg from '../assets/media/golden.svg'
import wingIcon from '../assets/media/red_title_wing.svg';

const products = [
  {
    id: 1,
    title: 'کیبورد و ماوس بی‌سیم لاجیتک مدل MK270',
    oldPrice: '2,200,000',
    newPrice: '1,990,000',
    discount: '10%',
    image: product1,
  },
  {
    id: 2,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product2,
  },
  {
    id: 3,
    title: 'کیبورد و ماوس بی‌سیم لاجیتک مدل MK270',
    oldPrice: '2,200,000',
    newPrice: '1,990,000',
    discount: '10%',
    image: product3,
  },
  {
    id: 4,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product4,
  },
  {
    id: 5,
    title: 'کیبورد و ماوس بی‌سیم لاجیتک مدل MK270',
    oldPrice: '2,200,000',
    newPrice: '1,990,000',
    discount: '10%',
    image: product5,
  },
  {
    id: 6,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product6,
  },
  {
    id: 7,
    title: 'کیبورد و ماوس بی‌سیم لاجیتک مدل MK270',
    oldPrice: '2,200,000',
    newPrice: '1,990,000',
    discount: '10%',
    image: product7,
  },
  {
    id: 8,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product8,
  },
  {
    id: 9,
    title: 'کیبورد و ماوس بی‌سیم لاجیتک مدل MK270',
    oldPrice: '2,200,000',
    newPrice: '1,990,000',
    discount: '10%',
    image: product9,
  },
  {
    id: 10,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product10,
  },
  {
    id: 11,
    title: 'ماوس بی سیم لاجیتک مدل M720 RF',
    oldPrice: '3,612,500',
    newPrice: '3,412,500',
    discount: '6%',
    image: product11,
  },
];

const SmallSwiper = () => {
  return (
    <section className="w-full mt-10 lg:mt-[30px] block sm:visible lg:hidden">
      <div className="flex items-center gap-2 lg:text-[20px] lg:h-[60px] text-bold justify-center mx-4">
        <div className="flex h-[40px] items-center justify-center gap-[10px]">
          <img
            src={wingIcon}
            alt=""
            width={48}
            height={5}
            style={{ color: 'transparent', width: 'auto', height: 'auto' }}
            loading="lazy"
            decoding="async"
          />
    محصولات مشابه
          <img
            src={wingIcon}
            alt=""
            width={48}
            height={5}
            style={{ color: 'transparent', width: 'auto', height: 'auto' }}
            loading="lazy"
            decoding="async"
          />
        </div>
        <img src={svg} alt="golden off" width={35} height={35} />
      </div>

      <section className="flex w-full flex-col items-center bg-[#f6f5f5]">
        <div className="w-full bg-gray-100">
          <div className="flex justify-center py-[20px] px-[10px]">
            <div className="container mx-auto relative">
              {/* Custom Buttons */}
              <button className="swiper-button-prev-custom absolute top-1/2 right-0 z-10 -translate-y-1/2">
                <img src={right} alt="prev" className="w-8 h-8" />
              </button>
              <button className="swiper-button-next-custom absolute top-1/2 left-0 z-10 -translate-y-1/2">
                <img src={left} alt="next" className="w-8 h-8" />
              </button>
              
              <Swiper
                modules={[Navigation]}
                navigation={{
                  nextEl: '.swiper-button-next-custom',
                  prevEl: '.swiper-button-prev-custom',
                }}
                spaceBetween={12}
                breakpoints={{
                  0: { slidesPerView: 2 },
                  480: { slidesPerView: 1.5 },
                  640: { slidesPerView: 3 },
                }}
                dir="rtl"
              >
                {products.map((product) => (
                  <SwiperSlide key={product.id}>
                    <a href="#">
                      <div className="group relative flex h-[302px] w-full flex-col items-center justify-start px-3">
                        <div className="absolute h-full w-full rounded-[8px] bg-white duration-500 group-hover:h-[282px]" />
                        <div className="z-10 flex h-full w-full flex-col items-center">
                          <div className="relative h-[219px] w-[200px] overflow-hidden rounded-[16px] p-5">
                            <div className="relative h-full w-full rounded-[16px] duration-500 group-hover:-mt-5 group-hover:-rotate-1 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.title}
                                className="duration-500 group-hover:scale-110 overflow-hidden"
                              />
                              <div className="flex justify-center">
                                <div className="shadow-product h-0 w-[180px] duration-500 group-hover:mt-[18px] group-hover:h-[16px] group-hover:rotate-1"></div>
                              </div>
                            </div>
                          </div>
                          <div className='pb-[14px]'>
                            <div className="min-h-[37px] text-sm font-medium text-black text-center line-clamp-2">
                              {product.title}
                            </div>
                            <div className="mt-2 flex w-full items-center justify-between gap-1 px-2">
                              <div className="flex items-center justify-center rounded-full bg-red-600 p-1 text-[12px] font-bold text-white group-hover:bg-white group-hover:text-red-600">
                                {product.discount}
                              </div>
                              <div className="flex flex-col items-end text-right">
                                <div className="flex gap-1 text-[13px] text-gray-400 line-through">
                                  <span>{product.oldPrice}</span>
                                  <span className="text-[10px]">تومان</span>
                                </div>
                                <div className="mt-2 flex items-center gap-1 text-[16px] font-bold text-red-600 group-hover:text-white">
                                  <span>{product.newPrice}</span>
                                  <span className="text-[12px]">تومان</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default SmallSwiper;
