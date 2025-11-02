// src/components/BannerRow.jsx

import banner1 from '../assets/media/banner1.jpeg';
import banner2 from '../assets/media/banner2.jpeg';
import smban1 from'../assets/media/smallban.jpeg';
import smban2 from'../assets/media/smallban2.jpeg';

const BannerRow = () => {
  return (
    <section className="container-3  flex w-full flex-col  sm:flex-row lg:flex-row items-center gap-[16px] px-3 sm:px-10 mt-4 lg:mt-16 lg:px-14">
      
      <a
        href="/stores"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full overflow-hidden rounded-[10px] lg:h-[100px] h-[104px]"
      >
        <img
          src={banner1}
          alt="banner"
          loading="lazy"
          decoding="async"
          className=" h-full w-full object-cover rounded-[10px] lg:block hidden "
          
        />

        
            <img
          src={smban1}
          alt="banner"
          loading="lazy"
          decoding="async"
          className=" h-full w-full object-cover rounded-[10px] lg:hidden"
        />
      </a>

      <a
        href="/installment"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full overflow-hidden rounded-[10px] lg:h-[100px] ultra:h-[104px] h-[104px]"
      >
        <img
          src={banner2}
          alt="banner"
          loading="lazy"
          decoding="async"
          className=" h-full w-full object-cover rounded-[10px] lg:block hidden "
        />
        
            <img
          src={smban2}
          alt="banner"
          loading="lazy"
          decoding="async"
          className=" h-full w-full object-cover rounded-[10px] lg:hidden"
        />

      </a>

    </section>
  );
};

export default BannerRow;
