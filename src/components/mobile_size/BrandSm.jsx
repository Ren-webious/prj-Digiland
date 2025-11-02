import React, { useRef } from "react";

const brands = [
  "smbrand.png", "Apl.png", "samsung.png", "brand.png", "jbl.png", "nokia.png",
  "sandisk.png", "anker.png", "promate.png", "harman-kardon.png", "sony.png",
];

const BrandScroll = () => {
  const marqueeRef = useRef(null);

  // Pause animation on hover
  const handleMouseEnter = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "paused";
    }
  };

  // Resume animation on mouse leave
  const handleMouseLeave = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "running";
    }
  };

  return (
    <div className="overflow-hidden w-full  lg:hidden ">
      {/* Title */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <img src="/media/linered.svg" width={32} height={3} alt="" />
        <span className="text-semi_dark text-lg font-bold">برندهای برتر</span>
        <img src="/media/linered.svg" width={32} height={3} alt="" />
      </div>

      {/* Scrolling container */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex animate-scroll whitespace-nowrap gap-16"
          ref={marqueeRef}
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="modbra flex-shrink-0 w-[100px] h-[26px] flex items-center justify-center border border-transparent rounded-xl transition  ease-in-out hover:border-black hover:rounded-xl hover:bg-white "
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
                <div className=" w-[70px]">
                         <img
                src={`${brand}`}
                alt={brand}
                className="brandmg  object-contain max-w-[100px] max-h-[26px] grayscale hover:grayscale-0 transition  ease-in-out "
              />
                </div>
             
            </div>
          ))}

          
        </div>
      </div>
    </div>
  );
};

export default BrandScroll;
 