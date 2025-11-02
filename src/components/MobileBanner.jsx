import { Link } from 'react-router-dom';
import Mobile1 from '../assets/media/mob1.jpeg';
import Mobile2 from '../assets/media/mob2.jpeg';
import Mobile3 from '../assets/media/mob3.jpeg';

const MobileBanner = () => {
  const images = [Mobile1, Mobile2, Mobile3];
  const links = ['/flagship', '/midrange', '/budget'];

  return (
    <section className="container mx-auto px-4 my-8">
       
      {/* Title with underline */}
      <div className="flex h-[60px] flex-col items-center justify-center gap-[6.5px] lg:h-[94px] lg:text-[22px]">
      گوشی موبایل
        <svg width="46" height="4" viewBox="0 0 46 4" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="46" y1="1.99609" y2="1.99609" stroke="#E10A0A" strokeWidth="3" />
        </svg>
      </div>

      <div className=" mobbanner flex justify-between gap-4 overflow-x-auto">
        {images.map((src, idx) => (
          <Link to={links[idx]} key={idx}>
            <div className="relative lg:h-[255px] lg:w-[355px] w-[286px] h-[190px] overflow-hidden rounded-[15px]">
              <img
                src={src}
                alt={`Mobile ${idx + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default MobileBanner;
