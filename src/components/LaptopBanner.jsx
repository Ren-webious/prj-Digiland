
import laptop1 from '../assets/media/laptob1.jpeg';
import laptop2 from '../assets/media/labtop2.jpeg';
import laptop3 from '../assets/media/labtop3.jpeg';

const LaptopBanner = () => {
  return (
    <section className="container mx-auto flex w-full flex-col items-center px-4">
      
      {/* Title with underline */}
      <div className="flex h-[60px] flex-col items-center justify-center gap-[6.5px] lg:h-[94px] lg:text-[22px]">
        کامپیوتر و لپ‌تاپ
        <svg width="46" height="4" viewBox="0 0 46 4" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="46" y1="1.99609" y2="1.99609" stroke="#E10A0A" strokeWidth="3" />
        </svg>
      </div>

      {/* Images Section */}
      <div className="mobbanner flex w-full justify-between gap-[16px] overflow-x-auto">
        {[laptop1, laptop2, laptop3].map((src, idx) => (
          <a href="#" key={idx}>
            <div className=" relative lg:h-[255px] lg:w-[355px] w-[286px] h-[190px] overflow-hidden rounded-[15px] ">
              <img
                src={src}
                alt={`لپ‌تاپ ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="absolute left-0 right-0 top-0 bottom-0 h-full w-full object-cover bg-transparent"
              />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default LaptopBanner;
