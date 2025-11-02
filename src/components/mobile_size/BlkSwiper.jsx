import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';
import { useState, useEffect } from 'react';



import product1 from '../../assets/media/swiper2-1.gif';
import product2 from '../../assets/media/swiper2-2.gif';
import product3 from '../../assets/media/s2.gif';
import product4 from '../../assets/media/swiper2-4.jpeg';
import product5 from '../../assets/media/s3.jpeg';
import product6 from '../../assets/media/spiker.gif';
import product7 from '../../assets/media/s3.gif';
import product8 from '../../assets/media/swiper2-7.jpeg';
import product9 from '../../assets/media/hard4.jpeg';
import product10 from '../../assets/media/honor.webp';
import product11 from '../../assets/media/swiper2-10.jpeg';
import left from '../../assets/media/arrowLeft.webp';
import right from '../../assets/media/arrowRight.webp';
import svg from '../../assets/media/black.svg';
import RedBn from '../../assets/media/redsmall.png';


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



const BlkSwiper = () => {
  const [slidesPerView, setSlidesPerView] = useState(2);
  const [spaceBetween, setSpaceBetween] = useState(15);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 768) {
        // Large tablets
        setSlidesPerView(3.5);
        setSpaceBetween(10);
      } else if (width >= 640) {
        // Medium tablets
        setSlidesPerView(3);
        setSpaceBetween(12);
      } else if (width >= 480) {
        // Small tablets
        setSlidesPerView(2.5);
        setSpaceBetween(15);
      } else {
        // Mobile
        setSlidesPerView(2);
        setSpaceBetween(15);
      }
    };

    handleResize(); // Set initial values
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="flex min-h-[540px] w-full flex-col items-center bg-gradient-to-t from-black to-[#2c2c2c] lg:hidden">
      {/* Banner */}
      <div className="mt-[20px] flex w-full flex-col items-center justify-center">
        <div className="relative h-[52px] w-full">
          <img
            alt="banner-dgland-best-sells"
            loading="lazy"
            decoding="async"
            style={{
              position: 'absolute',
              height: '100%',
              width: '100%',
              inset: 0,
              objectFit: 'cover',
              color: 'transparent',
            }}
            sizes="100vw"
            src={RedBn}
          />
        </div>

        {/* Decorative lines */}
        <div className="relative flex w-full justify-center">
          <div className="absolute flex w-full flex-col items-center gap-[80px] pt-[26px]">
            <div className="h-[28px] w-full bg-line_Product" />
            <div className="h-[26px] w-full bg-line_Product opacity-90" />
            <div className="h-[24px] w-full bg-line_Product opacity-80" />
          </div>

          {/* Swiper */}
          <div className="z-50 flex w-full items-center justify-start px-[10px] py-[27px]">
            <Swiper
              modules={[Navigation, FreeMode]}
              freeMode
              slidesPerView={slidesPerView}  // Changed from fixed value
              spaceBetween={spaceBetween}    // Changed from fixed value
              navigation={{
                prevEl: '.swiper-button-next',
                nextEl: '.swiper-button-prev',
              }}
              dir="rtl"
              className="mySwiper-primary-small"
            >
              {products.map((p, index) => (
                <SwiperSlide key={p.id} style={{ width: 181, marginLeft: '10px' }}>
                  <div className="h-[318px] pt-[16px]">
                    <div className="relative flex h-[278px] w-[181px] flex-col items-center justify-between rounded-[21px] bg-white">
                      {/* Pin icon */}
                      <div className="absolute z-50 -mt-[20px] scale-75">
                        <img alt="pin" loading="lazy" width="36" height="36" src={svg} />
                      </div>

                      {/* Product image */}
                      <article className="relative mt-[10px] h-[146px] w-[146px]">
                        <img
                          alt={p.title}
                          loading="lazy"
                          width="146"
                          height="146"
                          style={{ objectFit: 'contain' }}
                          src={p.image}
                        />
                      </article>

                      {/* Title */}
                      <h4 className="line-clamp-2 w-full px-[10px] font-mainEn !text-[14px] font-medium">
                        {p.title}
                      </h4>

                      {/* Prices */}
                      <article className="flex w-full items-center justify-between gap-[4px] px-[14px] pb-[10px]">
                        {p.discount && (
                          <span className="flex rounded-full bg-red-500 p-1 text-[12px] font-bold text-white">
                            {p.discount}
                          </span>
                        )}
                        <div className="flex flex-col items-end gap-1 leading-none">
                          {p.oldPrice && (
                            <span className="text-[13px] text-gray-300 line-through">
                              {p.oldPrice}
                              <span className="text-[9px]">تومان</span>
                            </span>
                          )}
                          <span className="flex flex-row items-center gap-[3px] text-[17px] font-bold text-red-500">
                            <span>{p.newPrice}</span>
                            <span className="text-[12px]">تومان</span>
                          </span>
                        </div>
                      </article>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Nav buttons */}
            <div className="swiper-button-prev">
              <img src={left} alt="prev" />
            </div>
            <div className="swiper-button-next">
              <img src={right} alt="next" />
            </div>
          </div>
        </div>
      </div>

      {/* View all button */}
      <div className="mt-[20px]">
        <a href="/best-sells-products">
          <button className="h-[48px] w-[252px] rounded-[12px] border border-red-500 bg-red-500 px-[22px] py-[10px] text-[14px] font-medium text-white">
            مشاهده همه
          </button>
        </a>
      </div>
    </div>
  );
};

export default BlkSwiper;